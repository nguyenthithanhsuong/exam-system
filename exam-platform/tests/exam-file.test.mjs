import test from "node:test";
import assert from "node:assert/strict";
import { encodeExamFile, decodeExamFile } from "../shared/exam-file.mjs";
import { randomBytes } from "node:crypto";
test("exam file round trip, unique nonce, tamper, wrong kind and key rejection", () => {
  const old = process.env.EXAM_TRANSFER_KEY;
  try {
    process.env.EXAM_TRANSFER_KEY = randomBytes(32).toString("hex");
    const value = { id: "fixture", name: "Kết quả", answers: [1, 2] };
    const a = encodeExamFile("exam-result", value),
      b = encodeExamFile("exam-result", value);
    assert.deepEqual(decodeExamFile("exam-result", a), value);
    assert.notDeepEqual(a, b);
    const damaged = Buffer.from(a);
    damaged[damaged.length - 1] ^= 1;
    for (const bad of [damaged, a.subarray(0, 10)])
      assert.throws(() => decodeExamFile("exam-result", bad));
    assert.throws(() => decodeExamFile("exam-package", a));
    process.env.EXAM_TRANSFER_KEY = randomBytes(32).toString("hex");
    assert.throws(() => decodeExamFile("exam-result", a));
  } finally {
    if (old === undefined) delete process.env.EXAM_TRANSFER_KEY;
    else process.env.EXAM_TRANSFER_KEY = old;
  }
});

import { seal, unseal, digestEnvelope } from "../thi/secure.mjs";
test("result container preserves original envelope checksum used by receipt", () => {
  const old = process.env.EXAM_TRANSFER_KEY;
  try {
    process.env.EXAM_TRANSFER_KEY = randomBytes(32).toString("hex");
    const original = seal("exam-result", { exportId: "fixture" });
    const file = encodeExamFile("exam-result", original);
    const imported = decodeExamFile("exam-result", file);
    assert.equal(digestEnvelope(imported), digestEnvelope(original));
    assert.deepEqual(unseal("exam-result", imported), { exportId: "fixture" });
  } finally {
    if (old === undefined) delete process.env.EXAM_TRANSFER_KEY;
    else process.env.EXAM_TRANSFER_KEY = old;
  }
});

import {
  seal as officeSeal,
  unseal as officeUnseal,
} from "../khao-thi/secure.mjs";
test("cross-app .key / package / receipt envelopes: AES-GCM authentication, wrong key, kind and mutation", () => {
  const old = process.env.EXAM_TRANSFER_KEY;
  try {
    const key = randomBytes(48).toString("hex");
    process.env.EXAM_TRANSFER_KEY = key;
    const value = {
      campaignId: "SECRET-QA-CAMPAIGN",
      rooms: [{ roomId: "R1" }],
    };
    for (const kind of [
      "exam-campaign-key",
      "exam-package",
      "exam-result",
      "exam-receipt",
    ]) {
      const a = officeSeal(kind, value),
        b = seal(kind, value);
      assert(!JSON.stringify(a).includes(value.campaignId));
      assert.notEqual(a.iv, officeSeal(kind, value).iv);
      assert.deepEqual(unseal(kind, JSON.parse(JSON.stringify(a))), value);
      assert.deepEqual(officeUnseal(kind, b), value);
      for (const field of ["iv", "tag", "ciphertext"]) {
        const raw = Buffer.from(a[field], "base64");
        raw[0] ^= 1;
        assert.throws(() =>
          unseal(kind, { ...a, [field]: raw.toString("base64") }),
        );
      }
      assert.throws(() =>
        unseal("different-kind", { ...a, kind: "different-kind" }),
      );
      process.env.EXAM_TRANSFER_KEY = randomBytes(48).toString("hex");
      assert.throws(() => unseal(kind, a));
      assert.throws(() => officeUnseal(kind, b));
      process.env.EXAM_TRANSFER_KEY = key;
    }
    process.env.EXAM_TRANSFER_KEY = "short";
    assert.throws(() => seal("exam-campaign-key", value));
  } finally {
    if (old === undefined) delete process.env.EXAM_TRANSFER_KEY;
    else process.env.EXAM_TRANSFER_KEY = old;
  }
});
