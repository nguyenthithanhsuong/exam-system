#!/usr/bin/env node
import { resolve, dirname } from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
const args = process.argv.slice(2),
  has = (x) => args.includes(x),
  get = (x, d) =>
    args.find((a) => a.startsWith(`--${x}=`))?.slice(x.length + 3) ?? d;
const token = process.env.OFFICE_ADMIN_TOKEN;
if (!token)
  throw Error(
    "Chưa có OFFICE_ADMIN_TOKEN: chạy với node --env-file=khao-thi/.env",
  );
const host = process.env.KHAO_THI_HOST || "127.0.0.1",
  port = process.env.KHAO_THI_PORT || "3000";
if (!["127.0.0.1", "localhost", "::1"].includes(host))
  throw Error("Seed CLI chỉ chạy qua loopback trên máy local");
const base = `http://127.0.0.1:${port}/api`;
const request = async (path, method = "GET", body) => {
  const res = await fetch(base + path, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const parsed = await res.json();
  if (!res.ok)
    throw Error(`${res.status}: ${parsed.error || JSON.stringify(parsed)}`);
  return parsed;
};
const help = `Demo Khảo thí — mặc định chỉ xem trước, không ghi dữ liệu.
  node --env-file=khao-thi/.env scripts/demo-office.mjs --list
  node --env-file=khao-thi/.env scripts/demo-office.mjs --preview
  node --env-file=khao-thi/.env scripts/demo-office.mjs --apply --confirm=SEED_OFFICE_DEMO --output=outputs/demo-office-01.json
  node --env-file=khao-thi/.env scripts/demo-office.mjs --cleanup --campaign-id=UUID
  node --env-file=khao-thi/.env scripts/demo-office.mjs --cleanup --campaign-id=UUID --apply --confirm=DELETE_OFFICE_DEMO`;
async function main() {
  if (has("--help")) {
    console.log(help);
    return;
  }
  const health = await request("/health");
  if (health.app !== "khao-thi") throw Error("Không kết nối đúng app Khảo thí");
  const state = await request("/state");
  if (has("--list")) {
    console.table(
      state.campaigns.map((c) => ({
        id: c.id,
        code: c.code,
        name: c.name,
        rooms: c.rooms.length,
        exported: !!c.exportedAt,
      })),
    );
    return;
  }
  const applying = has("--apply");
  if (has("--cleanup")) {
    const id = get("campaign-id");
    if (!id) throw Error("Thiếu --campaign-id");
    const pre = await request(
      `/demo/cleanup/preview?campaignId=${encodeURIComponent(id)}`,
    );
    console.log("CLEANUP PREVIEW (chưa xóa):", JSON.stringify(pre, null, 2));
    if (!applying) return;
    if (get("confirm") !== "DELETE_OFFICE_DEMO" || !pre.canDelete)
      throw Error("Không đủ điều kiện hoặc sai xác nhận DELETE_OFFICE_DEMO");
    console.log(
      "DELETED:",
      JSON.stringify(
        await request("/demo/cleanup", "POST", {
          campaignId: id,
          confirm: "DELETE_OFFICE_DEMO",
        }),
        null,
        2,
      ),
    );
    return;
  }
  const hasDemo = state.campaigns.some((c) =>
    c.code.startsWith("DEMO-OFFLINE-"),
  );
  console.log(
    "DEMO PREVIEW:",
    JSON.stringify(
      {
        existingDemo: hasDemo,
        subjects: 2,
        expectedOutcomes: 4,
        questions: 36,
        lockedPapers: 1,
        examCampaigns: 1,
        students: 18,
        proctors: 6,
        rooms: 3,
        plannedStart: "5 phút từ khi seed thực tế",
        persisted: false,
      },
      null,
      2,
    ),
  );
  if (!applying) {
    console.log(
      "DRY-RUN: chưa ghi dữ liệu. Dùng --apply --confirm=SEED_OFFICE_DEMO.",
    );
    return;
  }
  if (hasDemo)
    throw Error(
      "Đã có kỳ thi demo. Xem --list hoặc cleanup nếu chưa xuất gói.",
    );
  if (get("confirm") !== "SEED_OFFICE_DEMO")
    throw Error("Cần --confirm=SEED_OFFICE_DEMO");
  const output = resolve(get("output", "outputs/demo-office-run.json"));
  // Reserve an output file before any remote writes to prevent losing generated PINs.
  await mkdir(dirname(output), { recursive: true });
  await writeFile(
    output,
    JSON.stringify(
      {
        status: "RESERVED",
        note: "If seed fails, inspect state before retrying.",
      },
      null,
      2,
    ) + "\n",
    { flag: "wx", mode: 0o600 },
  );
  const result = await request("/demo/seed", "POST", {});
  await writeFile(
    output,
    JSON.stringify(
      { status: "CREATED", createdAt: new Date().toISOString(), ...result },
      null,
      2,
    ) + "\n",
    { mode: 0o600 },
  );
  console.log(
    "CREATED:",
    result.campaignId,
    result.code,
    "| saved private credentials to:",
    output,
  );
  console.log(
    "GIỮ FILE OUTPUT RIÊNG TƯ: chỉ có PIN sinh viên; giám thị không được cấp tài khoản.",
  );
}
try {
  await main();
} catch (e) {
  console.error("ERROR:", e.message);
  process.exitCode = 1;
}
