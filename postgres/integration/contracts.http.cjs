const request = require("supertest");
const office = process.env.TEST_OFFICE_URL,
  lan = process.env.TEST_LAN_URL;
if (process.env.EXAM_PG_ISOLATED_TEST !== "YES" || !office || !lan)
  throw Error("Use isolated PostgreSQL runner");
test("real health + protected endpoints + actual Swagger paths", async () => {
  for (const [base, app, protectedPath] of [
    [office, "khao-thi", "/api/state"],
    [lan, "thi", "/api/room"],
  ]) {
    const r = await request(base).get("/api/health").expect(200);
    expect(r.body.database).toBe("postgresql");
    expect(r.body.app).toBe(app);
    await request(base).get(protectedPath).expect(401);
    const spec = await request(base).get("/docs-json").expect(200);
    expect(spec.body.paths[protectedPath]).toBeDefined();
    await request(base).get("/.env").expect(404);
  }
});
test("Office Argon2 login, rotating refresh token, logout revocation", async () => {
  const r = await request(office)
    .post("/api/auth/login")
    .send({ username: "pg-test", password: "isolated-test-password-123456" })
    .expect(200);
  expect(r.body.token.split(".")).toHaveLength(3);
  await request(office)
    .get("/api/state")
    .set("Authorization", "Bearer " + r.body.token)
    .expect(200);
  const rotated = await request(office)
    .post("/api/auth/refresh")
    .send({ refreshToken: r.body.refreshToken })
    .expect(200);
  await request(office)
    .post("/api/auth/refresh")
    .send({ refreshToken: r.body.refreshToken })
    .expect(401);
  await request(office)
    .post("/api/auth/logout")
    .set("Authorization", "Bearer " + rotated.body.token)
    .expect(200);
  await request(office)
    .get("/api/state")
    .set("Authorization", "Bearer " + rotated.body.token)
    .expect(401);
});
