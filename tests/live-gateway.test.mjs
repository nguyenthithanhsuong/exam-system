import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import { createLiveGateway, liveRoute } from "../scripts/live-gateway.mjs";

const listen = (server) => new Promise(resolve => server.listen(0,"127.0.0.1",() => resolve(server.address().port)));
test("development route selection preserves role isolation and legacy", () => {
  assert.deepEqual(liveRoute("khao-thi","/"),{redirect:"/office/"});
  assert.deepEqual(liveRoute("thi","/"),{target:"next"});
  assert.equal(liveRoute("thi","/?legacy=1").target,"next");
  assert.equal(liveRoute("thi","/office/").denied,true);
  assert.equal(liveRoute("khao-thi","/chair/").denied,true);
  assert.equal(liveRoute("thi","/chair/").target,"next");
  for(const p of ["/api/auth","/ui/assets/InterVariable.woff2","/socket.io/?EIO=4","/docs"]) assert.equal(liveRoute("thi",p).target,"backend");
  assert.equal(liveRoute("thi","/_next/webpack-hmr").target,"next");
  assert.equal(liveRoute("thi","/admin").target,"next");
  assert.equal(liveRoute("thi","/chutich").redirect,"/?route=%2Fchutich");
  assert.equal(liveRoute("khao-thi","/handoff").redirect,"/office/?view=handoff");
  assert.equal(liveRoute("khao-thi","/next/office/").redirect,"/office/");
  assert.equal(liveRoute("thi","/next/office/").denied,true);
});
test("gateway forwards API method, body, original Host and Next paths", async t => {
  const backend = http.createServer(async(req,res)=>{
    let body = ""; for await (const c of req) body += c;
    res.end(JSON.stringify({path:req.url,method:req.method,body,host:req.headers.host,origin:req.headers.origin}));
  });
  const next = http.createServer((req,res)=>res.end("next:"+req.url));
  const backendPort=await listen(backend), nextPort=await listen(next);
  const gateway=createLiveGateway({app:"thi",backendPort,nextPort}), port=await listen(gateway);
  t.after(()=>{gateway.closeLiveConnections();gateway.close();backend.closeAllConnections();backend.close();next.closeAllConnections();next.close();});
  const base="http://127.0.0.1:"+port;
  const r=await fetch(base+"/api/auth",{method:"POST",body:"sample",headers:{Origin:base}});
  assert.deepEqual(await r.json(),{path:"/api/auth",method:"POST",body:"sample",host:"127.0.0.1:"+port,origin:base});
  assert.equal(await (await fetch(base+"/student/?room=M1")).text(),"next:/student/?room=M1");
  const revision=await fetch(base+"/__exam_live_revision");assert.equal(revision.status,200);assert.match(await revision.text(),/\d+.*:\d+/);
  assert.equal((await fetch(base+"/office/")).status,404);
  assert.equal((await fetch(base+"/index.html",{redirect:"manual"})).headers.get("location"),"/");
});
test("gateway forwards WebSocket upgrades on both Next HMR and Socket.IO paths", {timeout:4000}, async t=>{
  const makeServer = label => {
    const server=http.createServer();
    server.on("upgrade",(req,socket)=>{
      socket.write("HTTP/1.1 101 Switching Protocols\r\nConnection: Upgrade\r\nUpgrade: websocket\r\n\r\n"+label);
      socket.on("error",()=>socket.destroy());
    });
    return server;
  };
  const backend=makeServer("backend"), next=makeServer("next");
  const backendPort=await listen(backend),nextPort=await listen(next);
  const gateway=createLiveGateway({app:"thi",backendPort,nextPort}),port=await listen(gateway);
  t.after(()=>{gateway.closeLiveConnections();gateway.close();backend.close();next.close();});
  for (const [path,label] of [["/_next/webpack-hmr","next"],["/socket.io/?EIO=4","backend"]]) {
    await new Promise((resolve,reject)=>{
      const socket=net.connect(port,"127.0.0.1",()=>socket.write("GET "+path+" HTTP/1.1\r\nHost: localhost:"+port+"\r\nConnection: Upgrade\r\nUpgrade: websocket\r\n\r\n"));
      let data="";
      socket.on("data",chunk=>{data+=chunk; if (data.endsWith("\r\n\r\n"+label)) {assert.match(data,/101 Switching Protocols/);socket.destroy();resolve();}});
      socket.on("error",reject);
      socket.setTimeout(1500,()=>{socket.destroy();reject(Error("upgrade timed out"));});
    });
  }
});

test("retired HTML and app.js cannot fall through to an old backend", async t => {
  const { verifyReactOrigin } = await import("../scripts/verify-react-live.mjs");
  let backendRequests = 0;
  const backend = http.createServer((_req, res) => {
    backendRequests++;
    res.end('<script src="/app.js"></script>');
  });
  const next = http.createServer((_req, res) => {
    res.setHeader("Content-Type", "text/html");
    res.end('<meta name="exam-react-parity" content="3">' +
      ["connect", "sort-export-direction", "result-progress-table", "result-display"].map(id => '<div id="' + id + '"></div>').join(""));
  });
  const backendPort = await listen(backend), nextPort = await listen(next);
  const gateway = createLiveGateway({ app: "khao-thi", backendPort, nextPort });
  const port = await listen(gateway);
  t.after(() => { gateway.closeLiveConnections(); gateway.close(); backend.closeAllConnections(); backend.close(); next.closeAllConnections(); next.close(); });
  const base = "http://127.0.0.1:" + port;
  assert.equal((await verifyReactOrigin(base, "khao-thi")).mode, "react-next-live");
  assert.equal(backendRequests, 0);
  assert.equal((await fetch(base + "/app.js?legacy=1", { method: "HEAD" })).status, 404);
  assert.equal((await fetch(base + "/dashboard", { redirect: "manual" })).headers.get("location"), "/office/?view=dashboard");
  await assert.rejects(verifyReactOrigin("http://127.0.0.1:" + backendPort, "khao-thi"), /Old app or wrong port/);
});
