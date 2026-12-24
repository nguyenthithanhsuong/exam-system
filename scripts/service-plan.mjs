import { fileURLToPath } from "node:url";
export const root = fileURLToPath(new URL("../", import.meta.url));
const services = [
  {
    id: "office",
    title: "DEV KHAO THI",
    script: "dev:khaothi",
    port: 3000,
    endpoint: "/api/health",
    expected: "khao-thi",
    app: "khao-thi",
  },
  {
    id: "exam",
    title: "DEV THI LAN",
    script: "dev:thi",
    port: 3001,
    endpoint: "/api/health",
    expected: "thi",
    app: "thi",
  },
  {
    id: "office-studio",
    title: "STUDIO KHAO THI",
    script: "studio:khaothi",
    port: 5555,
    endpoint: "/",
    app: "khao-thi",
  },
  {
    id: "exam-studio",
    title: "STUDIO THI LAN",
    script: "studio:thi",
    port: 5556,
    endpoint: "/",
    app: "thi",
  },
];
export function servicePlan(mode) {
  const modes = { all: [0, 1, 2, 3], dev: [0, 1], studio: [2, 3] };
  if (!Object.hasOwn(modes, mode)) throw Error("Choose all, dev or studio");
  return modes[mode].map((i) => ({ ...services[i] }));
}
export function npmCommand(script) {
  if (!process.env.npm_execpath)
    throw Error("Run this launcher through npm run all/dev/studio");
  return {
    cmd: process.execPath,
    args: [process.env.npm_execpath, "run", script],
  };
}
