// Read-only aggregate integrity diagnostics. Historical snapshots are not repaired.
export function localDatabaseUrl(value, app) {
  const u = new URL(value),
    expected =
      app === "khao-thi"
        ? ["5545", "/exam_office"]
        : app === "thi"
          ? ["5546", "/exam_lan"]
          : null;
  if (
    !expected ||
    u.protocol !== "postgresql:" ||
    !["localhost", "127.0.0.1"].includes(u.hostname) ||
    u.port !== expected[0] ||
    u.pathname !== expected[1] ||
    !["", "?schema=public"].includes(u.search) ||
    u.hash
  )
    throw Error("Expected the existing local Exam Platform database");
  return u.toString();
}
export const checks = {
  "khao-thi": [
    {
      level: "error",
      name: "room student belongs to a different campaign",
      sql: 'SELECT count(*)::int AS count FROM "RoomStudent" x JOIN "ExamRoom" r ON r.id=x."roomId" WHERE r."campaignId"<>x."campaignId"',
    },
    {
      level: "error",
      name: "room proctor belongs to a different campaign",
      sql: 'SELECT count(*)::int AS count FROM "RoomProctor" x JOIN "ExamRoom" r ON r.id=x."roomId" WHERE r."campaignId"<>x."campaignId"',
    },
    {
      level: "error",
      name: "duplicate room/student pairs",
      sql: 'SELECT count(*)::int AS count FROM (SELECT "roomId","studentCode" FROM "RoomStudent" GROUP BY 1,2 HAVING count(*)>1) d',
    },
    {
      level: "error",
      name: "duplicate room/proctor pairs",
      sql: 'SELECT count(*)::int AS count FROM (SELECT "roomId","proctorCode" FROM "RoomProctor" GROUP BY 1,2 HAVING count(*)>1) d',
    },
    {
      level: "review",
      name: "question scalar vs legacy payload mismatch",
      sql: `SELECT count(*)::int AS count FROM "Question" WHERE data::jsonb->>'id' IS DISTINCT FROM id OR data::jsonb->>'stem' IS DISTINCT FROM stem OR data::jsonb->>'subjectId' IS DISTINCT FROM "subjectId" OR data::jsonb->>'outcomeCode' IS DISTINCT FROM "outcomeCode" OR data::jsonb->>'difficulty' IS DISTINCT FROM difficulty::text`,
    },
    {
      level: "review",
      name: "duplicate non-null result export IDs",
      sql: 'SELECT count(*)::int AS count FROM (SELECT "exportId" FROM "ResultImport" WHERE "exportId" IS NOT NULL GROUP BY 1 HAVING count(*)>1) d',
    },
    {
      level: "error",
      name: "campaign without normalized subjects",
      sql: 'SELECT count(*)::int AS count FROM "Campaign" c WHERE NOT EXISTS (SELECT 1 FROM "CampaignSubject" s WHERE s."campaignId"=c.id)',
    },
    {
      level: "review",
      name: "campaign still embeds legacy schedules",
      sql: `SELECT count(*)::int AS count FROM "Campaign" WHERE data::jsonb ? 'subjectIds' OR data::jsonb ? 'subjectExams'`,
    },
    {
      level: "error",
      name: "invalid score version range",
      sql: 'SELECT count(*)::int AS count FROM "ResultVersion" WHERE "scoreHundredths"<0 OR "scoreHundredths">"maxScoreHundredths" OR version<1',
    },
    {
      level: "info",
      name: "office audit retained rows",
      sql: 'SELECT count(*)::int AS count FROM "AuditLog"',
    },
  ],
  thi: [
    {
      level: "error",
      name: "more than one RoomSession row",
      sql: 'SELECT greatest(count(*)-1,0)::int AS count FROM "RoomSession"',
    },
    {
      level: "error",
      name: "orphan normalized answers",
      sql: 'SELECT count(*)::int AS count FROM "AttemptAnswer" x LEFT JOIN "StudentAttempt" a ON a.id=x."attemptId" WHERE a.id IS NULL',
    },
    {
      level: "error",
      name: "invalid normalized answer choice",
      sql: 'SELECT count(*)::int AS count FROM "AttemptAnswer" WHERE choice NOT BETWEEN 0 AND 3',
    },
    {
      level: "error",
      name: "duplicate attempt/question pairs",
      sql: 'SELECT count(*)::int AS count FROM (SELECT "attemptId","questionId" FROM "AttemptAnswer" GROUP BY 1,2 HAVING count(*)>1) d',
    },
    {
      level: "error",
      name: "negative answer version",
      sql: 'SELECT count(*)::int AS count FROM "AttemptAnswer" WHERE version<0',
    },
    {
      level: "error",
      name: "duplicate active bundle across LanRoom",
      sql: 'SELECT count(*)::int AS count FROM (SELECT "bundleId" FROM "LanRoom" WHERE "bundleId" IS NOT NULL GROUP BY 1 HAVING count(*)>1) d',
    },
    {
      level: "error",
      name: "bundle present in both LanRoom and LanPendingPackage",
      sql: 'SELECT count(*)::int AS count FROM "LanRoom" r JOIN "LanPendingPackage" p ON p."bundleId"=r."bundleId" WHERE r."bundleId" IS NOT NULL',
    },
    {
      level: "error",
      name: "invalid LanArchive kind",
      sql: `SELECT count(*)::int AS count FROM "LanArchive" WHERE kind NOT IN ('CLOSED','CANCELED')`,
    },
    {
      level: "error",
      name: "negative LanRoom student counters",
      sql: 'SELECT count(*)::int AS count FROM "LanRoom" WHERE "studentCount"<0 OR "submittedCount"<0',
    },
    {
      level: "review",
      name: "legacy AppMeta lan-multi-room-v1 blob still present",
      sql: `SELECT count(*)::int AS count FROM "AppMeta" WHERE key='lan-multi-room-v1'`,
    },
    {
      level: "review",
      name: "room header still embeds live connections",
      sql: `SELECT count(*)::int AS count FROM "RoomSession" WHERE data::jsonb ? 'presence' OR data::jsonb ? 'studentLogins'`,
    },
    {
      level: "review",
      name: "attempt payload still embeds legacy answers",
      sql: `SELECT count(*)::int AS count FROM "StudentAttempt" WHERE data::jsonb ? 'answers'`,
    },
    {
      level: "review",
      name: "submitted attempt without submission time",
      sql: `SELECT count(*)::int AS count FROM "StudentAttempt" WHERE status IN ('SUBMITTED','AUTO_SUBMITTED') AND ("submittedAt" IS NULL OR "submittedAt"='')`,
    },
    {
      level: "info",
      name: "normalized LAN archive rows",
      sql: 'SELECT count(*)::int AS count FROM "LanArchive"',
    },
    {
      level: "info",
      name: "archived packages",
      sql: 'SELECT count(*)::int AS count FROM "CanceledPackage"',
    },
  ],
};
const shared = [
  {
    level: "error",
    name: "missing StoreRevision singleton",
    sql: 'SELECT CASE WHEN count(*)=1 AND min(id)=1 THEN 0 ELSE 1 END AS count FROM "StoreRevision"',
  },
  {
    level: "review",
    name: "evidence size differs from base64 payload",
    sql: `SELECT count(*)::int AS count FROM "EvidenceFile" WHERE CASE WHEN base64 ~ '^[A-Za-z0-9+/]*={0,2}$' AND length(base64)%4=0 THEN octet_length(decode(base64,'base64'))<>"byteLength" ELSE true END`,
  },
];
for (const app of Object.keys(checks)) checks[app].push(...shared);
