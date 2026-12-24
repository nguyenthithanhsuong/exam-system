import { randomBytes } from "node:crypto";
import { performance } from "node:perf_hooks";
import { deflateRawSync, crc32 } from "node:zlib";
import { zipOffice, unzipOffice } from "../shared/office-xlsx.mjs";
const files = Object.fromEntries(
  Array.from({ length: 20 }, (_, i) => [
    `package-${i}.json`,
    JSON.stringify({
      format: "exam-transfer-v1",
      kind: "exam-package",
      ciphertext: randomBytes(200000).toString("base64"),
    }),
  ]),
);
const buffers = Object.values(files).map((s) => Buffer.from(s));
function legacyCrc32(b) {
  let c = ~0;
  for (const v of b) {
    c ^= v;
    for (let j = 0; j < 8; j++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return ~c >>> 0;
}
const median = (values) =>
  values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
function bench(fn) {
  fn();
  let out,
    times = [];
  for (let i = 0; i < 5; i++) {
    const start = performance.now();
    out = fn();
    times.push(performance.now() - start);
  }
  return {
    ms: Number(median(times).toFixed(2)),
    bytes: typeof out === "number" ? out : out.length,
  };
}
function compress(crc, level) {
  let bytes = 0;
  for (const b of buffers) {
    crc(b);
    bytes += deflateRawSync(b, { level }).length;
  }
  return bytes;
}
const legacy = bench(() => compress(legacyCrc32, 6)),
  optimized = bench(() => compress(crc32, 1));
const zip = zipOffice(files, { level: 1 });
const fullZip = bench(() => zipOffice(files, { level: 1 }));
const start = performance.now();
const decoded = unzipOffice(zip);
const unzipMs = performance.now() - start;
if (
  decoded.size !== Object.keys(files).length ||
  [...decoded].some(([k, v]) => files[k] !== v)
)
  throw Error("ZIP roundtrip mismatch");
console.log(
  JSON.stringify(
    {
      node: process.version,
      entries: buffers.length,
      rawBytes: buffers.reduce((s, b) => s + b.length, 0),
      medianOfRuns: 5,
      legacyCrcAndDeflate: legacy,
      optimizedCrcAndDeflate: optimized,
      fullZip,
      unzipMs: Number(unzipMs.toFixed(2)),
      cpuOnly: true,
    },
    null,
    2,
  ),
);
