import test from "node:test";
import assert from "node:assert/strict";
import { encodeOffice, decodeOffice } from "../office-codec.mjs";
import { emptyRoomState, encodeLan, decodeLan } from "../lan-codec.mjs";
import { pruneEvidence } from "../evidence-storage.mjs";
const file = {
  name: "biên bản.txt",
  mime: "text/plain",
  data: Buffer.from("test evidence").toString("base64"),
};
const incident = {
  id: "i",
  at: "2026-11-26T00:00:00Z",
  attachment: file,
  attachments: [file, { ...file, name: "copy.txt" }],
};
test("LAN evidence is deduplicated in a separate table, exact bytes survive export and legacy read", () => {
  const state = emptyRoomState();
  state.incidents = [incident];
  const encoded = encodeLan(state);
  assert.equal(encoded.EvidenceFile.length, 1);
  assert(!JSON.parse(encoded.RoomIncident[0].data).attachment.data);
  assert.deepEqual(
    decodeLan(encoded).incidents[0].attachments,
    incident.attachments,
  );
  const legacy = structuredClone(encoded);
  legacy.RoomIncident[0].data = JSON.stringify(incident);
  legacy.EvidenceFile = [];
  assert.deepEqual(decodeLan(legacy).incidents[0].attachment, file);
  const corrupt = structuredClone(encoded);
  corrupt.EvidenceFile[0].base64 = "YQ==";
  assert.throws(() => decodeLan(corrupt), /Corrupt/);
});
test("Office evidence stays with archived results; cascade removes only unreferenced files", () => {
  const state = {
    subjects: [],
    questions: [],
    matrices: [],
    papers: [],
    campaigns: [],
    imports: [
      { id: "r1", campaignId: "archived", incidents: [incident] },
      {
        id: "r2",
        campaignId: "demo",
        incidents: [
          {
            ...incident,
            attachment: { ...file, data: "YQ==" },
            attachments: [],
          },
        ],
      },
    ],
    audits: [],
  };
  const encoded = encodeOffice(state);
  assert.equal(encoded.EvidenceFile.length, 2);
  encoded.ResultImport = encoded.ResultImport.filter(
    (x) => x.campaignId === "archived",
  );
  pruneEvidence(encoded, "khao-thi");
  assert.equal(encoded.EvidenceFile.length, 1);
  assert.deepEqual(
    decodeOffice(encoded).imports[0].incidents[0].attachment,
    file,
  );
});
