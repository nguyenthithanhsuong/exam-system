import { chromium } from "playwright-core";
import { spawn } from "node:child_process";
import { join } from "node:path";
import { existsSync } from "node:fs";
import net from "node:net";
import assert from "node:assert/strict";
async function freePort() {
  const s = net.createServer();
  await new Promise((r) => s.listen(0, "127.0.0.1", r));
  const p = s.address().port;
  await new Promise((r) => s.close(r));
  return p;
}
export async function browserSmoke({
  pgRoot,
  office,
  lan,
  officeUsername,
  officePassword,
  adminPin,
  children,
}) {
  const frontend = [office, lan];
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
    const p = await browser.newPage({ viewport: { width: 1366, height: 768 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(frontend[0] + "/subject");
    assert(await p.locator("#auth-gate").isVisible());
    await p.locator("#office-user").fill(officeUsername);
    await p.locator("#office-password").fill(officePassword);
    await p.locator("#connect").click();
    await p.locator("#auth-gate").waitFor({ state: "hidden", timeout: 30000 });
    assert.equal(new URL(p.url()).pathname, "/subjects");
    assert(await p.locator("[data-page=subjects]").isVisible());
    await p.locator("[data-view=questions]").click();
    assert.equal(new URL(p.url()).pathname, "/questions");
    await p.goBack();
    assert.equal(new URL(p.url()).pathname, "/subjects");
    assert(await p.locator("[data-page=subjects]").isVisible());
    await p.goForward();
    assert.equal(new URL(p.url()).pathname, "/questions");
    await p.reload();
    await p.locator("#auth-gate").waitFor({ state: "hidden", timeout: 30000 });
    assert(await p.locator("[data-page=questions]").isVisible());
    for (const view of [
      "subjects",
      "questions",
      "matrices",
      "campaigns",
      "papers",
      "rooms",
      "handoff",
      "results",
    ]) {
      await p.locator(`[data-view="${view}"]`).click();
      assert(await p.locator(`[data-page="${view}"]`).isVisible());
      assert.equal(new URL(p.url()).pathname, "/" + view);
    } // Schedule editor: dates have no clock, each subject has independent time fields.
    await p.locator('[data-view="campaigns"]').click();
    const editor = p.locator('[data-page="campaigns"] .editor-fold');
    if (!(await editor.evaluate((e) => e.open)))
      await editor.locator(":scope > summary.editor-summary").click();
    assert.equal(
      await p.locator("#campaign-planned-start").getAttribute("type"),
      "date",
    );
    assert.equal(
      await p.locator("#campaign-planned-end").getAttribute("type"),
      "date",
    );
    assert.equal(
      await p.locator('#form-campaign [name="durationMinutes"]').count(),
      0,
    );
    await p.locator("#campaign-planned-start-display").fill("04-12-2026");
    await p.locator("#campaign-planned-end-display").fill("09-12-2026");
    await p.locator(".subject-pick-dropdown > summary").click();
    const subjects = p.locator("#campaign-subject-checkboxes input");
    await subjects.nth(0).check();
    await subjects.nth(1).check();
    const schedule = p.locator("[data-session-subject]");
    await schedule
      .nth(0)
      .locator("[data-session-start-display]")
      .fill("05-12-2026 08:00");
    await schedule.nth(0).locator("[data-session-duration]").fill("45");
    await schedule
      .nth(1)
      .locator("[data-session-start-display]")
      .fill("08-12-2026 13:30");
    await schedule.nth(1).locator("[data-session-duration]").fill("75");
    assert.equal(
      await schedule.nth(0).locator("[data-session-end]").inputValue(),
      "2026-12-05T08:45",
    );
    assert.equal(
      await schedule.nth(1).locator("[data-session-end]").inputValue(),
      "2026-12-08T14:45",
    );
    await schedule
      .nth(1)
      .locator("[data-session-end-display]")
      .fill("08-12-2026 15:00");
    assert.equal(
      await schedule.nth(1).locator("[data-session-duration]").inputValue(),
      "90",
    );
    assert.equal(
      await schedule.nth(0).locator("[data-session-duration]").inputValue(),
      "45",
    );
    await p.locator("#campaign-new").click();
    await p.locator('[data-view="results"]').click();
    // Results filter: seeded campaign contains multiple subjects and rooms.
    const subjectPicker = p.locator("#result-subject");
    assert(await subjectPicker.isEnabled());
    const subjectIds = await subjectPicker
      .locator("option")
      .evaluateAll((opts) => opts.map((x) => x.value).filter(Boolean));
    assert(subjectIds.length >= 2);
    await p.locator("#show-results").click();
    const cards = p.locator(
      ".result-room-table tbody tr:has([data-view-result-room])",
    );
    await cards.first().waitFor();
    const allCount = await cards.count();
    assert(allCount >= 3);
    for (const id of subjectIds) {
      await subjectPicker.selectOption(id);
      assert((await cards.count()) > 0);
      assert(
        (
          await cards
            .locator("[data-view-result-room]")
            .evaluateAll((nodes) => nodes.map((e) => e.dataset.resultSubject))
        ).every((s) => s === id),
      );
      assert((await cards.count()) < allCount);
    }
    await subjectPicker.selectOption("");
    assert.equal(await cards.count(), allCount);
    await cards.first().locator("[data-view-result-room]").click();
    await p.locator("#result-room-dialog").waitFor({ state: "visible" });
    assert.match(
      await p.locator("#result-room-body").textContent(),
      /Tổng số câu:/,
    );
    assert.equal(
      await p
        .locator("#result-room-body th")
        .filter({ hasText: "Tổng số câu" })
        .count(),
      0,
    );
    await p.locator("#result-room-close").click();
    await p.locator('[data-view="rooms"]').click();
    const assignedGroups = p.locator("#list-rooms .assigned-room-fold");
    assert((await assignedGroups.count()) >= 2);
    const roomPicker = p.locator("#room-subject");
    assert(
      await roomPicker.isDisabled(),
      "All seeded subjects already have rooms",
    );
    assert(await p.locator("#auto-rooms").isDisabled());
    const firstKey = await assignedGroups
      .first()
      .getAttribute("data-room-fold");
    const firstGroup = assignedGroups.first();
    await firstGroup.locator("summary").click();
    assert.equal(await firstGroup.evaluate((e) => e.open), false);
    assert(
      !(await firstGroup.locator("[data-room-detail]").first().isVisible()),
    );
    await p.locator("#sort-rooms").selectOption("old");
    const preserved = await assignedGroups.evaluateAll(
      (nodes, key) => nodes.find((n) => n.dataset.roomFold === key)?.open,
      firstKey,
    );
    assert.equal(preserved, false);
    await assignedGroups.evaluateAll(
      (nodes, key) =>
        nodes
          .find((n) => n.dataset.roomFold === key)
          ?.querySelector("summary")
          .click(),
      firstKey,
    );
    await p.locator('[data-view="handoff"]').click();
    const packageRows = p.locator("#export-rooms tbody tr:has([data-export])");
    assert((await packageRows.count()) >= 3);
    assert.equal(await p.locator("#export-rooms th").count(), 8);
    assert.equal(
      await p.locator("#export-rooms .export-campaign-fold").count(),
      0,
    );
    assert(await p.locator("#result-file").isVisible());
    await p.locator("#handoff-search").fill("NO_SUCH_ROOM_ABC");
    assert.equal(await packageRows.count(), 0);
    await p.locator("#handoff-search").fill("");
    assert((await packageRows.count()) >= 3);
    await p.locator("#sort-export").selectOption("time");
    const group = p.locator("[data-handoff-fold]").first();
    const before = await packageRows.count();
    await group.click();
    assert.equal(await group.getAttribute("aria-expanded"), "false");
    assert((await packageRows.count()) < before);
    await group.click();
    assert.equal(await packageRows.count(), before);
    await p.locator('[data-view="rooms"]').click();
    const detail = p.locator("[data-room-detail]").first();
    await detail.click();
    const drawer = p.locator("#room-detail-dialog");
    await drawer.waitFor({ state: "visible" });
    await drawer.evaluate(async (e) => {
      await Promise.all(e.getAnimations().map((a) => a.finished));
    });
    const box = await drawer.boundingBox();
    assert.equal(
      Math.round(box.x + box.width),
      1366,
      "Room drawer must align to right",
    );
    assert.equal(Math.round(box.height), 768);
    await p.locator("#room-detail-close").click();
    const batch = p.locator("[data-lock-subject-rooms]").first();
    assert(await batch.isEnabled());
    await batch.click();
    await p.locator("#handoff-confirm-dialog").waitFor({ state: "visible" });
    assert.match(
      await p.locator("#handoff-heading").textContent(),
      /khóa nhanh/i,
    );
    await p.locator("#handoff-cancel").click();
    await batch.waitFor({ state: "visible" });
    await p.goto(frontend[1] + "/timeline");
    assert(await p.locator("#role-gate").isVisible());
    await p.locator("#room-login-code").fill("ADMIN");
    await p.locator("#room-login-pin").fill(adminPin);
    await p.locator('#room-login [type="submit"]').click();
    await p.locator("#role-gate").waitFor({ state: "hidden", timeout: 30000 });
    assert.equal(new URL(p.url()).pathname, "/timeline");
    assert(await p.locator("[data-page=timeline]").isVisible());
    await p.locator("[data-view=monitor]").click();
    assert.equal(new URL(p.url()).pathname, "/monitor");
    await p.goBack();
    assert(await p.locator("[data-page=timeline]").isVisible());
    await p.goForward();
    assert(await p.locator("[data-page=monitor]").isVisible());
    assert.deepEqual(errors, []);
    console.log(
      "Original UI through NestJS + Playwright basic real UI flow passed",
    );
  } finally {
    await browser.close();
  }
}
