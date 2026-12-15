import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { existsSync } from "node:fs";
// Candidate browser gate, on the already isolated databases. Do not use real student credentials.
export async function nextBrowserSmoke({
  office,
  lan,
  officeUsername,
  officePassword,
  adminPin,
  student,
  activeStudent,
}) {
  const executable =
    process.env.CHROME_BIN ||
    [
      "C:/Program Files/Google/Chrome/Application/chrome.exe",
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    ].find(existsSync);
  const browser = await chromium.launch({
    headless: true,
    ...(executable ? { executablePath: executable } : {}),
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    p.setDefaultTimeout(45000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (
        m.type() === "error" &&
        /content security policy|violates.*policy/i.test(m.text())
      )
        errors.push(m.text());
    });
    async function open(base, path) {
      const r = await p.goto(base + path);
      assert.equal(r.status(), 200, path);
    }
    async function login(code, password) {
      if (code) await p.locator("input[name=code]").fill(code);
      await p.locator("input[name=password]").fill(password);
      await p.getByRole("button", { name: "Đăng nhập", exact: true }).click();
      await p.getByRole("button", { name: "Đăng xuất", exact: true }).waitFor();
    }
    assert.equal(
      (await p.request.get(office + "/next/student/")).status(),
      404,
    );
    assert.equal((await p.request.get(lan + "/next/office/")).status(), 404);
    await open(office, "/next/office/");
    await login(officeUsername, officePassword);
    for (const label of [
      "Môn học & CĐR",
      "Ngân hàng câu hỏi",
      "Ma trận",
      "Kỳ thi",
      "Soạn đề",
      "Phân phòng & gói thi",
      "Kết quả & phúc khảo",
    ])
      await p.getByRole("button", { name: label, exact: true }).click();
    await p.getByRole("button", { name: "Đăng xuất", exact: true }).click();
    await p.getByRole("button", { name: "Đăng nhập", exact: true }).waitFor();
    await open(lan, "/next/lan/");
    assert.equal(new URL(p.url()).pathname, "/admin");
    await p.locator("#room-login-code").fill("ADMIN");
    await p.locator("#room-login-pin").fill(adminPin);
    await p.locator("#room-login [type=submit]").click();
    await p.locator('[data-page="admin"]').waitFor({state:"visible"});
    assert.equal(await p.locator("#role-brand").textContent(), "Admin");
    p.once("dialog", d=>d.accept());
    await p.locator("#switch-role").click();
    await p.locator("#role-gate").waitFor({state:"visible"});
    await open(lan, "/next/student/");
    await login(student[1], student[5]);
    await p.getByText("Số câu đúng", { exact: true }).waitFor();
    assert.equal(await p.locator("input[type=radio]").count(), 0);
    await p
      .getByText("Không được xem lại hoặc sửa bài đã kết thúc.", {
        exact: true,
      })
      .waitFor();
    p.once("dialog", (d) => d.accept());
    await p.getByRole("button", { name: "Đăng xuất", exact: true }).click();
    await p.getByRole("button", { name: "Đăng nhập", exact: true }).waitFor();
    if (activeStudent) {
      await login(activeStudent[1], activeStudent[5]);
      p.once("dialog", (d) => d.accept());
      await p.getByRole("button", { name: "Vào bài thi", exact: true }).click();
      await p.getByRole("radio").first().waitFor();
      const ack = p.waitForResponse(
        (r) =>
          r.url().endsWith("/api/student/answer") &&
          r.request().method() === "POST",
      );
      await p.getByRole("radio").first().check();
      assert.equal((await ack).status(), 200);
      await p.getByText("Đã lưu câu trả lời", { exact: true }).waitFor();
      await p.getByRole("button", { name: "☆ Đánh dấu", exact: true }).click();
      await p
        .getByRole("button", { name: "★ Bỏ đánh dấu", exact: true })
        .waitFor();
      await p.reload();
      await p.getByRole("radio").first().waitFor();
      assert(
        await p.getByRole("radio").first().isChecked(),
        "Saved answer must survive reload",
      );
      p.once("dialog", (d) => d.accept());
      await p.getByRole("button", { name: "Nộp bài", exact: true }).click();
      await p.getByText("Số câu đúng", { exact: true }).waitFor();
      assert.equal(await p.getByRole("radio").count(), 0);
      await p.reload();
      await p.getByText("Số câu đúng", { exact: true }).waitFor();
      p.once("dialog", (d) => d.accept());
      await p.getByRole("button", { name: "Đăng xuất", exact: true }).click();
      await p.getByRole("button", { name: "Đăng nhập", exact: true }).waitFor();
    }
    assert.deepEqual(
      errors,
      [],
      "Next candidate must not throw browser exceptions",
    );
    console.log(
      "PASS: Next candidate login, office navigation, LAN administration and terminal student result, active student save and submit when supplied",
    );
  } finally {
    await browser.close();
  }
}
