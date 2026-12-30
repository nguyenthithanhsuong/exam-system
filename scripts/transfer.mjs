#!/usr/bin/env node
// Optional point-to-point transfer over a trusted local network. The normal
// USB/file route remains the default; neither runtime needs the other online.
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { isIP } from "node:net";
const args = process.argv.slice(2);
const command = args[0];
const get = (name) =>
  args.find((x) => x.startsWith(`--${name}=`))?.slice(name.length + 3);
function localTarget(value) {
  if (!value) throw Error("Thiếu --to=http://IP:PORT");
  const u = new URL(value);
  if (
    !["http:", "https:"].includes(u.protocol) ||
    u.username ||
    u.password ||
    u.search ||
    u.hash ||
    u.pathname !== "/"
  )
    throw Error("URL đích chỉ được chứa giao thức, IP và cổng");
  const host = u.hostname.replace(/^\[|\]$/g, "");
  const v4 =
    isIP(host) === 4 &&
    (host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host.startsWith("127."));
  if (!["localhost", "::1"].includes(host) && !v4)
    throw Error(
      "Chỉ cho phép IP private/loopback, không gửi gói thi đến Internet",
    );
  return u.origin;
}
async function req(url, path, token, body) {
  if (!token || token.length < 24)
    throw Error(
      "Thiếu token phù hợp trong biến môi trường; không truyền token trên dòng lệnh",
    );
  const r = await fetch(url + path, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body ?? {}),
    signal: AbortSignal.timeout(30_000),
    redirect: "error",
  });
  const result = await r.json();
  if (!r.ok)
    throw Error(
      `HTTP ${r.status}: ${result.error || "Truyền dữ liệu thất bại"}`,
    );
  return result;
}
async function readEnvelope(path) {
  if (!path) throw Error("Thiếu --file=đường_dẫn_file.json");
  const data = await readFile(resolve(path), "utf8");
  if (Buffer.byteLength(data) > 9_000_000) throw Error("File vượt 9MB");
  const json = JSON.parse(data);
  if (json.format !== "exam-transfer-v1")
    throw Error("Sai định dạng gói mã hóa");
  return json;
}
async function readPackage(path) {
  if (!path) throw Error("Thiếu --file=đường_dẫn_file.exam hoặc .json");
  if (!/\.exam$/i.test(path)) return readEnvelope(path);
  const bytes = await readFile(resolve(path));
  if (!bytes.length || bytes.length > 9_000_000) throw Error("File .exam rỗng hoặc vượt 9MB");
  return {format:"exam",content:bytes.toString("base64")};
}
async function saveOutput(path, data) {
  if (!path) throw Error("Thiếu --output=đường_dẫn_file.json");
  const file = resolve(path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(data, null, 2) + "\n", {
    flag: "wx",
    mode: 0o600,
  });
  console.log("Đã ghi file:", file);
}
async function main() {
  if (
    !["send-package", "get-results", "send-results", "send-receipt"].includes(
      command,
    )
  ) {
    console.log(`Chuyển dữ liệu qua IP:PORT (chỉ LAN; token giữ trong ENV):
  send-package --file=exam-P1.exam --to=http://192.168.1.10:3001 (ROOM_ADMIN_TOKEN)
  get-results  --to=http://192.168.1.10:3001 --output=results-P1.json (ROOM_ADMIN_TOKEN)
  send-results --file=results-P1.json --to=http://127.0.0.1:3000 --output=receipt-P1.json (OFFICE_ADMIN_TOKEN)
  send-receipt --file=receipt-P1.json --to=http://192.168.1.10:3001 (ROOM_ADMIN_TOKEN)
Dùng --file và USB để chuyển offline; HTTP LAN chỉ phù hợp mạng kiểm thử cách ly. HTTPS yêu cầu chứng chỉ tin cậy.`);
    return;
  }
  const url = localTarget(get("to"));
  if (
    url.startsWith("http:") &&
    !["localhost", "127.0.0.1", "[::1]"].includes(new URL(url).hostname)
  )
    console.warn(
      "CẢNH BÁO: HTTP LAN truyền token không mã hóa; chỉ dùng mạng test cách ly. Nên cấu hình HTTPS cho vận hành thật.",
    );
  if (command === "send-package") {
    const data = await req(
      url,
      "/api/admin/import",
      process.env.ROOM_ADMIN_TOKEN,
      await readPackage(get("file")),
    );
    console.log(
      "Gói thi đã nhận tại phòng:",
      data.room?.code,
      "|",
      data.bundleId,
    );
  }
  if (command === "get-results") {
    const data = await req(
      url,
      "/api/admin/export-results",
      process.env.ROOM_ADMIN_TOKEN,
      {},
    );
    await saveOutput(get("output"), data.envelope);
    console.log("Đã xuất kết quả:", data.exportId);
  }
  if (command === "send-results") {
    const data = await req(
      url,
      "/api/results/import",
      process.env.OFFICE_ADMIN_TOKEN,
      await readEnvelope(get("file")),
    );
    await saveOutput(get("output"), data.receipt);
    console.log(
      "Khảo thí đã nhận:",
      data.summary.received,
      "bài |",
      data.summary.room,
    );
  }
  if (command === "send-receipt") {
    const data = await req(
      url,
      "/api/admin/receipt",
      process.env.ROOM_ADMIN_TOKEN,
      await readEnvelope(get("file")),
    );
    console.log("Biên nhận hợp lệ:", data.exportId, "|", data.at);
  }
}
main().catch((e) => {
  console.error("TRANSFER FAILED:", e.message);
  process.exitCode = 1;
});
