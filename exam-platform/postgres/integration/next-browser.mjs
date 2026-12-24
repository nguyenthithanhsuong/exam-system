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
    async function lanLogin(code, pin) {
      await p.locator("#room-login").waitFor({state:"visible"});
      await p.locator("#room-login-code").fill(code);
      await p.locator("#room-login-pin").fill(pin);
      await p.locator("#room-login [type=submit]").click();
      await p.locator("#role-gate").waitFor({state:"hidden"});
    }
    async function lanLogout() {
      await p.locator("#switch-role").click();
      await p.locator("#role-gate").waitFor({state:"visible"});
    }
    assert.equal((await p.request.get(office + "/student/")).status(), 404);
    assert.equal((await p.request.get(lan + "/office/")).status(), 404);
    await open(office, "/office/");
    await p.locator("#office-user").fill(officeUsername);
    await p.locator("#office-password").fill(officePassword);
    await p.locator("#connect").click();
    await p.locator("#auth-gate").waitFor({state:"hidden"});
    assert.equal(await p.locator("#nav [data-view]").count(),11);
    for (const view of ["dashboard","subjects","questions","matrices","campaigns","papers","rooms","handoff","results","incidents","help"]) {
      await p.locator('#nav [data-view="'+view+'"]').click();
      await p.locator('[data-page="'+view+'"]').waitFor({state:"visible"});
      assert.equal(new URL(p.url()).searchParams.get("view"),view);
    }
    await p.reload();
    await p.locator('[data-page="help"]').waitFor({state:"visible"});
    await p.locator("#office-logout").click();
    await p.locator("#auth-gate").waitFor({state:"visible"});
    await open(lan, "/");
    await p.locator(".lan-room-card").first().waitFor();
    assert.equal(await p.locator(".lan-room-card").count(),5);
    await open(lan, "/admin/");
    await lanLogin("ADMIN",adminPin);
    await p.locator('[data-page="admin"]').waitFor({state:"visible"});
    assert.equal(await p.locator("#role-brand").textContent(), "Admin");
    assert.equal(await p.locator("#role-nav button").count(),3);
    await lanLogout();
    await open(lan, "/student/?room=M1");
    await lanLogin(student[1],student[5]);
    await p.locator("#student-exam-status").filter({hasText:"Số câu đúng"}).waitFor();
    assert.equal(await p.locator("#questions input[type=radio]").count(),0);
    await lanLogout();
    if (activeStudent) {
      await open(lan, "/student/?room=M1");
      await lanLogin(activeStudent[1],activeStudent[5]);
      await p.locator("#load-attempt").click();
      const radio=p.locator("#questions input[type=radio]").first();
      await radio.waitFor();
      const ack=p.waitForResponse(r=>r.url().endsWith("/api/student/answer")&&r.request().method()==="POST");
      await radio.check();
      assert.equal((await ack).status(),200);
      await p.getByText("Đã lưu câu trả lời",{exact:true}).waitFor();
      await p.locator("[data-mark-question]").first().click();
      await p.getByText("★ Bỏ đánh dấu",{exact:true}).waitFor();
      await p.reload();
      await p.locator("#questions input[type=radio]").first().waitFor();
      assert(await p.locator("#questions input[type=radio]").first().isChecked(),"Saved answer must survive reload");
      await p.locator("#submit-exam").click();
      await p.locator("dialog[open]").getByRole("button",{name:"Xác nhận",exact:true}).click();
      await p.locator("#student-exam-status").filter({hasText:"Số câu đúng"}).waitFor();
      assert.equal(await p.locator("#questions input[type=radio]").count(),0);
      await p.reload();
      await p.locator("#student-exam-status").filter({hasText:"Số câu đúng"}).waitFor();
      await lanLogout();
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
