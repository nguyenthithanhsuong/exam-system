import "reflect-metadata";
import {
  Controller,
  Module,
  Inject,
  All,
  Get,
  Post,
  Patch,
  Put,
  Delete,
  Req,
  Res,
} from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import {
  SwaggerModule,
  DocumentBuilder,
  ApiExcludeEndpoint,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { routes } from "./routes.mjs";
import { contractFor, groupFor } from "./api-contracts.mjs";
import { ExamDispatchService } from "./dispatch-service.ts";
import { createFrontendHandler } from "./frontend-static.mjs";
import { Server as SocketServer } from "socket.io";
const appName = process.argv[2];
if (!["khao-thi", "thi"].includes(appName))
  throw Error("Specify khao-thi or thi");
if (process.env.NODE_ENV === "production")
  throw Error(
    "PostgreSQL cutover development build is not yet certified for production",
  );
config({ path: fileURLToPath(new URL(`../${appName}/.env`, import.meta.url)) });
const runtime =
  appName === "khao-thi"
    ? await import("../khao-thi/postgres-runtime.mjs")
    : await import("../thi/postgres-runtime.mjs");
// Legacy logic owns its shared state. Serialize requests while persistence is async;
// repository additionally uses a serializable compare-and-swap transaction.
let io = null,
  noticeTimer = null,
  closing = false,
  notifyStudents = false,
  notifyPending = false,
  notifying = false;
const socketIdentity = async (token) =>
  runtime.socketIdentity
    ? runtime.socketIdentity(token)
    : (await runtime.socketAdmin(token))
      ? { role: "ADMIN" }
      : null;
// A student write notifies administrators only. Room changes/expiry notify students
// too, without broadcasting answer keys, other identities or any exam content.
function invalidate(path) {
  if (!io || closing) return;
  notifyPending = true;
  if (!path || !path.startsWith("/api/student/")) notifyStudents = true;
  if (noticeTimer || notifying) return;
  noticeTimer = setTimeout(async () => {
    noticeTimer = null;
    notifying = true;
    notifyPending = false;
    const students = notifyStudents;
    notifyStudents = false;
    try {
      for (const socket of io.sockets.sockets.values()) {
        if (appName === "thi" && socket.data.role === "ADMIN") continue;
        if (socket.data.role === "STUDENT" && !students) continue;
        try {
          const identity = await socketIdentity(socket.handshake.auth?.token);
          if (identity?.role === socket.data.role) socket.emit("exam:changed");
          else socket.disconnect(true);
        } catch {
          socket.disconnect(true);
        }
      }
    } finally {
      notifying = false;
      if (notifyPending)
        invalidate(notifyStudents ? undefined : "/api/student/update");
    }
  }, 250);
  noticeTimer.unref();
}
const dispatcher = new ExamDispatchService(runtime, appName, invalidate);
const frontend = createFrontendHandler(appName);
const methods = {
  GET: Get,
  POST: Post,
  PATCH: Patch,
  PUT: Put,
  DELETE: Delete,
};
const endpoints = routes[appName].filter((r) => r.path !== "/api/health");
endpoints.sort(
  (a, b) =>
    (a.path.match(/:/g) || []).length - (b.path.match(/:/g) || []).length ||
    b.path.length - a.path.length,
);
function controllerFor(group, entries) {
  class DomainController {
    constructor(service) {
      this.service = service;
    }
  }
  Object.defineProperty(DomainController, "name", {
    value: group + "Controller",
  });
  Inject(ExamDispatchService)(DomainController, undefined, 0);
  Controller()(DomainController);
  ApiTags(group)(DomainController);
  const proto = DomainController.prototype;
  for (const [i, r] of entries.entries()) {
    const name = `endpoint_${i}`;
    Object.defineProperty(proto, name, {
      value: async function (req, res) {
        return this.service.route(req, res);
      },
      configurable: true,
    });
    const d = Object.getOwnPropertyDescriptor(proto, name);
    methods[r.method](r.path.slice(1))(proto, name, d);
    Req()(proto, name, 0);
    Res()(proto, name, 1);
    ApiOperation({
      summary: `${r.method} ${r.path}`,
      description:
        "Existing examination contract; validation is performed by the business service.",
    })(proto, name, d);
    if (!["/api/auth", "/api/auth/login", "/api/auth/refresh"].includes(r.path))
      ApiBearerAuth()(proto, name, d);
    for (const m of r.path.matchAll(/:([A-Za-z]+)(?=\.|\/|$)/g))
      ApiParam({ name: m[1], type: String })(proto, name, d);
    const c = contractFor(r);
    if (c?.body) ApiBody({ required: true, schema: c.body })(proto, name, d);
    else if (["POST", "PUT", "PATCH"].includes(r.method))
      ApiBody({
        required: false,
        schema: { type: "object", additionalProperties: true },
      })(proto, name, d);
    ApiResponse({
      status: 200,
      description: "Successful response",
      ...(c?.response ? { schema: c.response } : {}),
    })(proto, name, d);
    for (const [status, description] of [
      [400, "Invalid request"],
      [401, "Authentication required"],
      [403, "Forbidden"],
      [409, "Business conflict"],
      [429, "Rate limited"],
    ])
      ApiResponse({ status, description })(proto, name, d);
  }
  return DomainController;
}
class HealthController {
  constructor(service) {
    this.service = service;
  }
  async health() {
    return this.service.health();
  }
}
Inject(ExamDispatchService)(HealthController, undefined, 0);
Controller()(HealthController);
Get("api/health")(
  HealthController.prototype,
  "health",
  Object.getOwnPropertyDescriptor(HealthController.prototype, "health"),
);
ApiTags("System")(HealthController);
class StaticController {
  constructor(service) {
    this.service = service;
  }
  async fallback(req, res) {
    if (frontend(req, res)) return;
    return this.service.route(req, res);
  }
}
Inject(ExamDispatchService)(StaticController, undefined, 0);
Controller()(StaticController);
const fd = Object.getOwnPropertyDescriptor(
  StaticController.prototype,
  "fallback",
);
All("{*path}")(StaticController.prototype, "fallback", fd);
Req()(StaticController.prototype, "fallback", 0);
Res()(StaticController.prototype, "fallback", 1);
ApiExcludeEndpoint()(StaticController.prototype, "fallback", fd);
const groups = Object.groupBy(endpoints, (r) => groupFor(r.path));
const controllers = Object.entries(groups).map(([group, entries]) =>
  controllerFor(group, entries),
);
class RuntimeModule {}
Module({
  providers: [{ provide: ExamDispatchService, useValue: dispatcher }],
  exports: [ExamDispatchService],
})(RuntimeModule);
const domainModules = controllers.map((ControllerType) => {
  class DomainModule {}
  Object.defineProperty(DomainModule, "name", {
    value: ControllerType.name.replace(/Controller$/, "Module"),
  });
  Module({ imports: [RuntimeModule], controllers: [ControllerType] })(
    DomainModule,
  );
  return DomainModule;
});
class ExamModule {}
Module({
  imports: [RuntimeModule, ...domainModules],
  controllers: [HealthController, StaticController],
})(ExamModule);
const tls =
  appName === "thi" && process.env.THI_TLS_CERT && process.env.THI_TLS_KEY;
const app = await NestFactory.create(ExamModule, {
  bodyParser: false,
  ...(tls
    ? {
        httpsOptions: {
          cert: readFileSync(process.env.THI_TLS_CERT),
          key: readFileSync(process.env.THI_TLS_KEY),
        },
      }
    : {}),
});
// Document route inventory explicitly; full schema/DTO migration remains outstanding.
SwaggerModule.setup(
  "docs",
  app,
  SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle(`${appName} PostgreSQL API`)
      .setDescription(
        "Legacy route inventory; request and response DTOs are not fully typed.",
      )
      .addBearerAuth()
      .setVersion("0.2")
      .build(),
  ),
);
const port = Number(
  process.env[
    appName === "khao-thi" ? "OFFICE_PG_APP_PORT" : "LAN_PG_APP_PORT"
  ] ||
    process.env[appName === "khao-thi" ? "KHAO_THI_PORT" : "THI_PORT"] ||
    (appName === "khao-thi" ? 3000 : 3001),
);
const server = await app.listen(
  port,
  process.env.PG_CANDIDATE_HOST ||
    process.env[appName === "khao-thi" ? "KHAO_THI_HOST" : "THI_HOST"] ||
    "127.0.0.1",
);
io = new SocketServer(server, {
  serveClient: true,
  maxHttpBufferSize: 8192,
  transports: ["polling", "websocket"],
  allowRequest: (req, callback) => {
    const origin = req.headers.origin;
    try {
      if (origin && new URL(origin).host !== req.headers.host)
        return callback("Cross-origin socket denied", false);
    } catch {
      return callback("Invalid origin", false);
    }
    callback(null, true);
  },
});
io.use(async (socket, next) => {
  try {
    const identity = await socketIdentity(socket.handshake.auth?.token);
    if (!identity) return next(Error("Unauthorized"));
    socket.data.role = identity.role;
    next();
  } catch {
    next(Error("Unauthorized"));
  }
});
// No data is broadcast, only an invalidation event after a successful API mutation.
const tick = runtime.tick
  ? setInterval(() => {
      void dispatcher
        .maintenance()
        .catch((e) => console.error("Scheduled expiry failed", e));
    }, 5000)
  : null;
tick?.unref();
server.requestTimeout = 60000;
server.headersTimeout = 15000;
async function shutdown() {
  if (closing) return;
  closing = true;
  clearTimeout(noticeTimer);
  clearInterval(tick);
  try {
    io?.disconnectSockets(true);
    io?.engine?.close();
    await dispatcher.stop();
    await app.close();
    await runtime.closeStore();
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  }
}
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
