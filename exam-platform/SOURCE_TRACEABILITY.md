# SOURCE TRACEABILITY — PERF-ROLE-07

Phụ lục SRS: trích từ cây source bàn giao. Các line là điểm neo tìm kiếm, không phải call graph hay chứng nhận quyền runtime. Route role từ registry/policy; các rule scope/resource vẫn phải kiểm tra trong runtime. Các route legacy có thể bị deny hoặc không còn UI.

## 1. REST API (145 route: 88 Khảo thí, 57 Thi LAN)

### khao-thi — `exam-platform/khao-thi/postgres-runtime.mjs`

| Method | Route | Role theo policy | Điểm neo trong runtime |
|---|---|---|---|
| GET | `/api/health` | Public / auth flow | L1540 |
| GET | `/api/state` | Office operator | L1633 |
| GET | `/api/ui-drafts` | Office operator | L1638 |
| GET | `/api/questions/template.docx` | Office operator | L1810 |
| GET | `/api/questions/export.docx` | Office operator | L1748, L1812 |
| GET | `/api/papers/:id.docx` | Office operator | L1958, L3488 |
| GET | `/api/questions/template.xlsx` | Office operator | L1974 |
| GET | `/api/questions/export.xlsx` | Office operator | L1748, L1980 |
| GET | `/api/matrices/template.xlsx` | Office operator | L1986 |
| GET | `/api/matrices/export.xlsx` | Office operator | L1992 |
| GET | `/api/students/template.xlsx` | Office operator | L1998 |
| GET | `/api/proctors/template.xlsx` | Office operator | L2004 |
| GET | `/api/questions/import/draft` | Office operator | L2239 |
| GET | `/api/subjects/template.xlsx` | Office operator | L2294 |
| GET | `/api/subjects/export.xlsx` | Office operator | L2295 |
| GET | `/api/export/:campaignId/:roomId/preview` | Office operator | L2353 |
| GET | `/api/matrices` | Office operator | L2361, L2458 |
| GET | `/api/matrices/:id` | Office operator | L2364, L3374 |
| GET | `/api/demo/cleanup/preview` | Office operator | L2367 |
| GET | `/api/summary` | Office operator | L2373 |
| GET | `/api/campaigns/:id/roster` | Office operator | L3542 |
| GET | `/api/campaigns/:id/public-roster.docx` | Office operator | L3573 |
| GET | `/api/reports/:id/public.docx` | Office operator | L3603 |
| GET | `/api/campaigns/:id/public-roster.xlsx` | Office operator | L3635 |
| GET | `/api/reports/:id/public.xlsx` | Office operator | L3677 |
| GET | `/api/campaigns/:id/roster.xlsx` | Office operator | L3723 |
| GET | `/api/reports/:id.xlsx` | Office operator | L3787, L3899 |
| GET | `/api/reports/:id` | Office operator | L3899 |
| GET | `/api/reports/:id/rooms/:roomId/students/:studentCode` | Office operator | L3884 |
| GET | `/api/reports/:id/score-versions.xlsx` | Office operator | L3838 |
| GET | `/api/incidents/:id/attachment` | Office operator | L4000 |
| GET | `/api/results/receipt/:id` | Office operator | L1606 |
| POST | `/api/questions/export.xlsx` | Office operator | L1748, L1980 |
| POST | `/api/questions/export.docx` | Office operator | L1748, L1812 |
| POST | `/api/auth/login` | Public / auth flow | L1542 |
| POST | `/api/auth/refresh` | Public / auth flow | L1573 |
| POST | `/api/auth/logout` | Public / auth flow | L1584 |
| POST | `/api/secure/exchange.xlsx` | Office operator | L1661 |
| POST | `/api/secure/exchange/decode` | Office operator | L1672 |
| POST | `/api/campaigns/:campaignId/handoff-key` | Office operator | L3004 |
| POST | `/api/campaigns/:campaignId/export.zip` | Office operator | L3012 |
| POST | `/api/campaigns/:campaignId/rooms/:roomId/pins.xlsx` | Office operator | L1684 |
| POST | `/api/credentials/export.xlsx` | Office operator | L1728 |
| POST | `/api/questions/import/batch` | Office operator | L1840 |
| POST | `/api/questions/import/word` | Office operator | L1937 |
| POST | `/api/questions/import/excel` | Office operator | L2010 |
| POST | `/api/matrices/import/excel` | Office operator | L2027 |
| POST | `/api/excel/import/batch` | Office operator | L2059 |
| POST | `/api/roster/import/excel` | Office operator | L2228 |
| POST | `/api/questions/import/draft/commit` | Office operator | L2254 |
| POST | `/api/subjects/import/preview` | Office operator | L2309 |
| POST | `/api/subjects/import/apply` | Office operator | L2310 |
| POST | `/api/demo/seed` | Office operator | L2440 |
| POST | `/api/demo/cleanup` | Office operator | L2441 |
| POST | `/api/subjects` | Office operator | L2443 |
| POST | `/api/matrices` | Office operator | L2361, L2458 |
| POST | `/api/matrices/:id/clone` | Office operator | L2470 |
| POST | `/api/matrices/:id/archive` | Office operator | L2488 |
| POST | `/api/questions` | Office operator | L2388, L2497 |
| POST | `/api/questions/import` | Office operator | L2508 |
| POST | `/api/campaigns` | Office operator | L2537 |
| POST | `/api/campaigns/:id/rooms/reset` | Office operator | L2580, L3126 |
| POST | `/api/campaigns/:id/archive` | Office operator | L2608 |
| POST | `/api/papers/preview` | Office operator | L2631 |
| POST | `/api/papers` | Office operator | L2663 |
| POST | `/api/papers/:id/lock` | Office operator | L2699 |
| POST | `/api/campaigns/:campaignId/rooms/:roomId/lock` | Office operator | L2778 |
| POST | `/api/campaigns/:campaignId/subjects/:subjectId/rooms/lock` | Office operator | L2722 |
| POST | `/api/campaigns/:campaignId/students/:studentId/reissue-pin` | Office operator | L2796 |
| POST | `/api/campaigns/:id/students` | Office operator | L2833 |
| POST | `/api/campaigns/:id/proctors` | Office operator | L2833 |
| POST | `/api/campaigns/:id/rooms/auto` | Office operator | L2833, L3126 |
| POST | `/api/export/:campaignId/:roomId` | Office operator | L3034 |
| POST | `/api/results/import/preview` | Office operator | L2386, L2394, L3043 |
| POST | `/api/results/import` | Office operator | L2386, L2393, L3045 |
| POST | `/api/results/receipt/recover` | Office operator | L1615 |
| POST | `/api/reports/:id/rooms/:roomId/students/:studentCode/score-versions` | Office operator | L2412 |
| PUT | `/api/ui-drafts` | Office operator | L1638 |
| PUT | `/api/questions/import/draft` | Office operator | L2239 |
| PATCH | `/api/campaigns/:campaignId/rooms/:roomId` | Office operator | L3126 |
| PATCH | `/api/questions/:id` | Office operator | L3274, L3531 |
| PATCH | `/api/subjects/:id` | Office operator | L3309 |
| PATCH | `/api/matrices/:id` | Office operator | L2364, L3374 |
| PATCH | `/api/campaigns/:id` | Office operator | L3386 |
| PATCH | `/api/papers/:id` | Office operator | L3488 |
| DELETE | `/api/ui-drafts` | Office operator | L1638 |
| DELETE | `/api/questions/import/draft` | Office operator | L2239 |
| DELETE | `/api/questions/:id` | Office operator | L3274, L3531 |

### thi — `exam-platform/thi/postgres-runtime.mjs`

| Method | Route | Role theo policy | Điểm neo trong runtime |
|---|---|---|---|
| GET | `/api/health` | Public / auth flow | L806, L2183 |
| GET | `/api/public/rooms` | Public / auth flow | L814, L2183 |
| GET | `/api/chair/overview` | CHAIR | L840 |
| GET | `/api/admin/devices` | ADMIN | L888 |
| GET | `/api/admin/system-incidents` | ADMIN | L893 |
| GET | `/api/admin/pending-packages` | DENY | L881 |
| GET | `/api/chair/results` | CHAIR | L877 |
| GET | `/api/me` | ADMIN, CHAIR, PROCTOR, STUDENT | L1056 |
| GET | `/api/room` | CHAIR, PROCTOR | L1064 |
| GET | `/api/admin/package-details` | CHAIR, PROCTOR | L1068 |
| GET | `/api/admin/audit` | CHAIR | L1089 |
| GET | `/api/student/entry` | STUDENT | L1114 |
| GET | `/api/student/attempt` | STUDENT | L1126 |
| GET | `/api/student/incidents` | STUDENT | L1136, L1350 |
| GET | `/api/admin/incidents` | CHAIR, PROCTOR | L1150 |
| GET | `/api/incidents/:id` | CHAIR, PROCTOR | Tra theo registry/dispatch hoặc helper (không khớp literal/matcher) |
| GET | `/api/admin/status` | CHAIR, PROCTOR | L1187 |
| POST | `/api/auth` | Public / auth flow | L818, L898 |
| POST | `/api/auth/refresh` | Public / auth flow | L818, L1011 |
| POST | `/api/auth/logout` | Public / auth flow | L818, L1042 |
| POST | `/api/admin/register-campaign` | ADMIN | L1241 |
| POST | `/api/chair/export-result` | CHAIR | L1293 |
| POST | `/api/chair/receipt` | CHAIR | L1298 |
| POST | `/api/chair/package-batch-preview` | CHAIR | L1235, L1249, L1270 |
| POST | `/api/chair/import-batch` | CHAIR | L1236, L1249 |
| POST | `/api/staff/notify-device` | CHAIR, PROCTOR | L1303 |
| POST | `/api/admin/system-incident` | DENY | Tra theo registry/dispatch hoặc helper (không khớp literal/matcher) |
| POST | `/api/admin/package-preview` | DENY | L1229, L1318 |
| POST | `/api/admin/package-batch-preview` | DENY | L1233 |
| POST | `/api/admin/import-batch` | DENY | L1234 |
| POST | `/api/admin/assign-package` | DENY | Tra theo registry/dispatch hoặc helper (không khớp literal/matcher) |
| POST | `/api/chair/assign-package` | CHAIR | L1279 |
| POST | `/api/admin/release-student-login` | CHAIR | L1322 |
| POST | `/api/student/heartbeat` | STUDENT | L1339 |
| POST | `/api/student/incidents` | STUDENT | L1136, L1350 |
| POST | `/api/incidents/status` | CHAIR | L1382 |
| POST | `/api/admin/import` | DENY | L1231, L1467 |
| POST | `/api/admin/package-preview-xlsx` | DENY | L1230, L1471 |
| POST | `/api/admin/import-xlsx` | DENY | L1232, L1482 |
| POST | `/api/admin/export-results-xlsx` | CHAIR | L1492 |
| POST | `/api/admin/export-results` | CHAIR | L1516 |
| POST | `/api/admin/receipt-xlsx` | CHAIR | L1550 |
| POST | `/api/admin/receipt` | CHAIR | L1560 |
| POST | `/api/admin/cancel-package` | DENY | L1564 |
| POST | `/api/admin/activate-queued` | DENY | L1463 |
| POST | `/api/admin/remove-queued` | DENY | L1465 |
| POST | `/api/admin/purge` | DENY | L1576 |
| POST | `/api/room/start` | CHAIR | L1606 |
| POST | `/api/student/answer` | STUDENT | L1616 |
| POST | `/api/student/mark` | STUDENT | L1655 |
| POST | `/api/student/navigate` | STUDENT | L1677 |
| POST | `/api/student/submit` | STUDENT | L1700 |
| POST | `/api/admin/incident` | CHAIR, PROCTOR | L1719 |
| POST | `/api/admin/extend-room` | CHAIR | L1936 |
| POST | `/api/admin/force-stop` | CHAIR | L1973 |
| POST | `/api/admin/close` | CHAIR | L2020 |
| POST | `/api/admin/extend` | CHAIR | L2055 |

## 2. Prisma models và migrations


### `exam-platform/postgres/khao-thi/schema.prisma`

#### Subject — L14
```prisma
model Subject {
  id String @id
  code String
  name String
  data String
  questions Question[]
  campaigns CampaignSubject[]
}
```

#### Question — L23
```prisma
model Question {
  id String @id
  subjectId String
  outcomeCode String
  difficulty Int
  type String
  stem String
  version Int
  data String
  subject Subject @relation(fields: [subjectId], references: [id], onDelete: Restrict)
  @@index([subjectId], map: "Question_subject_idx")
  @@index([subjectId, outcomeCode, difficulty], map: "Question_subjectId_outcomeCode_difficulty_idx")
}
```

#### ExamMatrix — L37
```prisma
model ExamMatrix {
  id String @id
  code String
  name String
  archivedAt String?
  data String
  @@index([code], map: "ExamMatrix_code_idx")
}
```

#### Campaign — L46
```prisma
model Campaign {
  id String @id
  code String
  name String
  plannedStart String?
  durationMinutes Int?
  exportedAt String?
  data String
  subjects CampaignSubject[]
  students Student[]
  proctors Proctor[]
  operators CampaignOperator[]
  rooms ExamRoom[]
  papers ExamPaper[]
  @@index([code], map: "Campaign_code_idx")
}
```

#### CampaignSubject — L63
```prisma
model CampaignSubject {
  id String @id
  campaignId String
  subjectId String
  position Int
  schedulePosition Int
  plannedStart String?
  durationMinutes Int
  metadata String
  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  subject Subject @relation(fields: [subjectId], references: [id], onDelete: Restrict)
  @@unique([campaignId, subjectId])
  @@index([subjectId])
}
```

#### Student — L78
```prisma
model Student {
  id String @id
  campaignId String
  code String
  name String
  className String?
  data String
  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  assignments RoomStudent[]
  @@unique([campaignId, code])
}
```

#### Proctor — L90
```prisma
model Proctor {
  id String @id
  campaignId String
  code String
  name String
  data String
  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  assignments RoomProctor[]
  @@unique([campaignId, code])
}
```

#### CampaignOperator — L101
```prisma
model CampaignOperator {
  id String @id
  campaignId String
  code String
  name String
  data String
  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  @@index([campaignId], map: "CampaignOperator_campaignId_idx")
}
```

#### ExamRoom — L111
```prisma
model ExamRoom {
  id String @id
  campaignId String
  code String
  physicalCode String
  lockedAt String?
  data String
  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  students RoomStudent[]
  proctors RoomProctor[]
  @@unique([id, campaignId])
  @@index([campaignId], map: "ExamRoom_campaign_idx")
}
```

#### RoomStudent — L125
```prisma
model RoomStudent {
  id String @id
  roomId String
  campaignId String
  studentCode String
  position Int
  room ExamRoom @relation(fields: [roomId, campaignId], references: [id, campaignId], onDelete: Cascade)
  student Student @relation(fields: [campaignId, studentCode], references: [campaignId, code], onDelete: Restrict)
  @@unique([roomId, studentCode])
  @@index([roomId], map: "RoomStudent_roomId_idx")
  @@index([campaignId, studentCode], map: "RoomStudent_campaignId_studentCode_idx")
}
```

#### RoomProctor — L138
```prisma
model RoomProctor {
  id String @id
  roomId String
  campaignId String
  proctorCode String
  position Int
  room ExamRoom @relation(fields: [roomId, campaignId], references: [id, campaignId], onDelete: Cascade)
  proctor Proctor @relation(fields: [campaignId, proctorCode], references: [campaignId, code], onDelete: Restrict)
  @@unique([roomId, proctorCode])
  @@index([roomId], map: "RoomProctor_roomId_idx")
  @@index([campaignId, proctorCode], map: "RoomProctor_campaignId_proctorCode_idx")
}
```

#### ExamPaper — L151
```prisma
model ExamPaper {
  id String @id
  campaignId String
  title String
  status String
  data String
  campaign Campaign @relation(fields: [campaignId], references: [id], onDelete: Cascade)
  @@index([campaignId, status], map: "ExamPaper_campaignId_status_idx")
}
```

#### ResultImport — L161
```prisma
model ResultImport {
  id String @id
  campaignId String
  roomId String?
  exportId String?
  receivedAt String?
  data String
  scoreVersions ResultVersion[]
  @@index([campaignId], map: "ResultImport_campaign_idx")
  @@index([roomId], map: "ResultImport_roomId_idx")
  @@index([exportId], map: "ResultImport_exportId_idx")
}
```

#### AuditLog — L174
```prisma
model AuditLog {
  id String @id
  at String?
  action String?
  data String
  @@index([at], map: "AuditLog_at_idx")
}
```

#### AppMeta — L182
```prisma
model AppMeta {
  key String @id
  value String
}
```

#### AuthSession — L188
```prisma
model AuthSession {
  id String @id
  code String
  role String
  bundleId String?
  expiresAt DateTime
  refreshHash String
  credentialTag String
  @@index([expiresAt])
  @@index([role, code])
}
```

#### EvidenceFile — L201
```prisma
model EvidenceFile {
  id String @id
  base64 String
  byteLength Int
}
```

#### StoreRevision — L208
```prisma
model StoreRevision {
  id Int @id
  revision BigInt @default(0)
}
```

#### ResultVersion — L214
```prisma
model ResultVersion {
  id String @id
  resultImportId String
  studentCode String
  version Int
  scoreHundredths Int
  maxScoreHundredths Int
  kind String
  reason String
  actor String
  createdAt String
  resultImport ResultImport @relation(fields: [resultImportId], references: [id], onDelete: Restrict)
  @@unique([resultImportId, studentCode, version])
}
```

Migrations (theo tên thư mục):

- `exam-platform/postgres/khao-thi/migrations/20261127000000_initial/migration.sql`
- `exam-platform/postgres/khao-thi/migrations/20261127010000_auth_sessions/migration.sql`
- `exam-platform/postgres/khao-thi/migrations/20261127020000_evidence_files/migration.sql`
- `exam-platform/postgres/khao-thi/migrations/20261202000000_store_revision_indexes/migration.sql`
- `exam-platform/postgres/khao-thi/migrations/20261203000000_assignment_integrity_score_versions/migration.sql`
- `exam-platform/postgres/khao-thi/migrations/20261203010000_campaign_subject_schedule/migration.sql`

### `exam-platform/postgres/thi/schema.prisma`

#### RoomSession — L13
```prisma
model RoomSession {
  id Int @id
  bundleId String?
  campaignId String?
  roomCode String?
  startedAt String?
  data String
}
```

#### StudentAttempt — L22
```prisma
model StudentAttempt {
  id String @id
  status String
  enteredAt String?
  submittedAt String?
  data String
  answers AttemptAnswer[]
  @@index([status], map: "StudentAttempt_status_idx")
}
```

#### RoomIncident — L32
```prisma
model RoomIncident {
  id String @id
  at String
  category String?
  studentCode String?
  reportedBy String?
  data String
  @@index([studentCode, at], map: "RoomIncident_studentCode_at_idx")
}
```

#### RoomAudit — L42
```prisma
model RoomAudit {
  id String @id
  at String?
  action String?
  data String
  @@index([action, at], map: "RoomAudit_action_at_idx")
}
```

#### ResultExport — L50
```prisma
model ResultExport {
  id String @id
  exportId String
  createdAt String?
  checksum String?
  data String
  @@index([exportId], map: "ResultExport_exportId_idx")
}
```

#### CanceledPackage — L59
```prisma
model CanceledPackage {
  id String @id
  bundleId String
  campaignId String?
  roomCode String?
  canceledAt String
  reason String
  startedAt String?
  attemptCount Int
  resultExportCount Int
  data String
  @@index([campaignId], map: "CanceledPackage_campaignId_idx")
  @@index([bundleId], map: "CanceledPackage_bundleId_idx")
  @@index([canceledAt], map: "CanceledPackage_canceledAt_idx")
}
```

#### AppMeta — L75
```prisma
model AppMeta {
  key String @id
  value String
}
```

#### AuthSession — L81
```prisma
model AuthSession {
  id String @id
  code String
  role String
  bundleId String?
  campaignId String?
  expiresAt DateTime
  refreshHash String
  credentialTag String
  @@index([expiresAt])
  @@index([role, code])
}
```

#### EvidenceFile — L95
```prisma
model EvidenceFile {
  id String @id
  base64 String
  byteLength Int
}
```

#### StoreRevision — L102
```prisma
model StoreRevision {
  id Int @id
  revision BigInt @default(0)
}
```

#### AttemptAnswer — L108
```prisma
model AttemptAnswer {
  id String @id
  attemptId String
  questionId String
  choice Int
  version Int @default(0)
  attempt StudentAttempt @relation(fields: [attemptId], references: [id], onDelete: Cascade)
  @@unique([attemptId, questionId])
}
```

#### StudentPresence — L119
```prisma
model StudentPresence {
  id String @id
  hasPresence Boolean
  hasLogin Boolean
  lastSeenAt String?
  firstSeenAt String?
  visibility String?
  visibilityChanges Int?
  loginHash String?
  loginBundleId String?
  loginExpiresAt Float?
  loginAt String?
  loginLastSeenAt String?
}
```

Migrations (theo tên thư mục):

- `exam-platform/postgres/thi/migrations/20261127000000_initial/migration.sql`
- `exam-platform/postgres/thi/migrations/20261127010000_auth_sessions/migration.sql`
- `exam-platform/postgres/thi/migrations/20261127020000_evidence_files/migration.sql`
- `exam-platform/postgres/thi/migrations/20261202000000_store_revision_indexes/migration.sql`
- `exam-platform/postgres/thi/migrations/20261202010000_normalize_attempt_answers/migration.sql`
- `exam-platform/postgres/thi/migrations/20261203000000_answer_versions_presence/migration.sql`
- `exam-platform/postgres/thi/migrations/20261203020000_student_delta_transaction/migration.sql`
- `exam-platform/postgres/thi/migrations/20261206000000_session_campaign_scope/migration.sql`

## 3. Npm scripts / dependencies theo manifest

### `exam-platform/frontend/package.json`

Package: `exam-platform-web` · version: `0.1.0`

| Script | Command |
|---|---|
| `build` | `next build` |
| `typecheck` | `tsc --noEmit` |

**dependencies:** `next: 16.4.6`, `react: 19.3.1`, `react-dom: 19.3.1`, `socket.io-client: 4.8.4`

**devDependencies:** `@tailwindcss/postcss: 4.3.5`, `tailwindcss: 4.3.5`, `typescript: 5.9.3`, `@types/node: ^24.0.0`, `@types/react: ^19.0.0`, `@types/react-dom: ^19.0.0`

**engines:** `node: >=24.15.0 <25`

### `exam-platform/khao-thi/package.json`

Package: `khao-thi` · version: `0.1.0`

| Script | Command |
|---|---|
| `dev` | `node ../postgres/launch.mjs khao-thi` |
| `start` | `node ../postgres/launch.mjs khao-thi` |
| `check` | `node --check postgres-runtime.mjs && node --check public/app.js` |
| `studio` | `npm --prefix ../postgres run studio:khao-thi` |
| `test` | `npm --prefix .. run test:khaothi --` |
| `test:frontend` | `npm --prefix .. run test:frontend:khaothi --` |
| `test:backend` | `npm --prefix .. run test:backend:khaothi --` |
| `test:database` | `npm --prefix .. run test:database:khaothi --` |

**engines:** `node: >=24.15.0 <25`

### `exam-platform/package.json`

Package: `exam-platform` · version: `-`

| Script | Command |
|---|---|
| `setup` | `node scripts/setup-env.mjs` |
| `examples:templates:generate` | `node scripts/generate-templates.mjs` |
| `dev:khao-thi` | `npm --prefix postgres run dev:khao-thi --` |
| `dev:thi` | `npm --prefix postgres run dev:thi --` |
| `seed:list` | `node --env-file=khao-thi/.env scripts/demo-office.mjs --list` |
| `simulate:lan:preview` | `npm --prefix postgres run simulate:lan:preview --` |
| `simulate:lan:apply` | `npm --prefix postgres run simulate:lan:apply --` |
| `seed:preview` | `node --env-file=khao-thi/.env scripts/demo-office.mjs --preview` |
| `seed:apply` | `node --env-file=khao-thi/.env scripts/demo-office.mjs --apply --confirm=SEED_OFFICE_DEMO` |
| `test` | `node scripts/run-tests.mjs all all` |
| `check` | `npm run test` |
| `transfer` | `node scripts/transfer.mjs` |
| `seed:admin` | `npm --prefix postgres run seed:admin --` |
| `seed:admin:apply` | `npm --prefix postgres run seed:admin:apply --` |
| `docker:prepare` | `npm --prefix postgres run setup:env` |
| `docker:up` | `npm --prefix postgres run docker:apps:up` |
| `docker:status` | `npm --prefix postgres run docker:status` |
| `docker:logs` | `npm --prefix postgres run docker:logs` |
| `docker:down` | `npm --prefix postgres run db:down` |
| `examples:faculty:generate` | `node scripts/generate-faculty-7500.mjs` |
| `seed:faculty:preview` | `node scripts/seed-faculty-7500.mjs --preview` |
| `seed:faculty:apply` | `node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --apply --confirm=SEED_FACULTY_7500` |
| `seed:faculty:verify` | `node --env-file=khao-thi/.env scripts/seed-faculty-7500.mjs --verify` |
| `examples:operations:generate` | `node scripts/generate-operations-examples.mjs` |
| `seed:operations:preview` | `node scripts/seed-operations-examples.mjs --preview` |
| `seed:operations:apply` | `node --env-file=khao-thi/.env scripts/seed-operations-examples.mjs --apply --confirm=SEED_OPERATIONS_EXAMPLES` |
| `seed:operations:verify` | `node --env-file=khao-thi/.env scripts/seed-operations-examples.mjs --verify` |
| `seed:historical:preview` | `node scripts/seed-historical-exams.mjs --preview` |
| `seed:historical:apply` | `node --env-file=khao-thi/.env scripts/seed-historical-exams.mjs --apply --confirm=SEED_HISTORICAL_UHS` |
| `seed:historical:verify` | `node --env-file=khao-thi/.env scripts/seed-historical-exams.mjs --verify` |
| `studio:khao-thi` | `npm --prefix postgres run studio:khao-thi --` |
| `studio:thi` | `npm --prefix postgres run studio:thi --` |
| `db:status` | `npm --prefix postgres run db:status --` |
| `db:snapshot` | `npm --prefix postgres run db:snapshot --` |
| `db:clean` | `npm --prefix postgres run db:clean --` |
| `db:seed` | `npm --prefix postgres run db:seed --` |
| `seed:examples:preview` | `node scripts/seed-examples.mjs --preview` |
| `seed:examples:apply` | `node --env-file=khao-thi/.env scripts/seed-examples.mjs --apply --confirm=IMPORT_EXAMPLES` |
| `seed:examples:verify` | `node --env-file=khao-thi/.env scripts/seed-examples.mjs --verify` |
| `examples:varied:generate` | `node scripts/generate-varied-examples.mjs` |
| `test:ui` | `npm run test:frontend --` |
| `test:ui:followup` | `npm run test:frontend --` |
| `test:security` | `npm --prefix postgres run test:real` |
| `test:database` | `node scripts/run-tests.mjs database all` |
| `pg:prepare` | `npm --prefix postgres run setup:env && npm --prefix postgres ci && npm --prefix postgres run db:up && npm --prefix postgres run db:generate && npm --prefix postgres run db:migrate` |
| `db:cascade:preview` | `npm --prefix postgres run db:cascade:preview --` |
| `db:cascade:apply` | `npm --prefix postgres run db:cascade:apply --` |
| `db:up` | `npm --prefix postgres run db:up` |
| `db:migrate` | `npm --prefix postgres run db:migrate` |
| `test:load` | `npm --prefix postgres run test:load` |
| `test:load:exam` | `npm --prefix postgres run test:load:exam` |
| `db:inspect` | `npm --prefix postgres run db:inspect` |
| `test:source` | `node --test tests/*.test.mjs` |
| `test:roles` | `npm --prefix postgres run test:real -- --app=thi --roles` |
| `test:khaothi` | `node scripts/run-tests.mjs all khaothi` |
| `test:thi` | `node scripts/run-tests.mjs all thi` |
| `test:frontend` | `node scripts/run-tests.mjs frontend all` |
| `test:frontend:khaothi` | `node scripts/run-tests.mjs frontend khaothi` |
| `test:frontend:thi` | `node scripts/run-tests.mjs frontend thi` |
| `test:backend` | `node scripts/run-tests.mjs backend all` |
| `test:backend:khaothi` | `node scripts/run-tests.mjs backend khaothi` |
| `test:backend:thi` | `node scripts/run-tests.mjs backend thi` |
| `test:database:khaothi` | `node scripts/run-tests.mjs database khaothi` |
| `test:database:thi` | `node scripts/run-tests.mjs database thi` |
| `test:static` | `node scripts/run-tests.mjs all all --static` |
| `test:cross` | `npm --prefix postgres run test:real --` |
| `test:exchange` | `npm --prefix postgres run test:real -- --exchange` |

**devDependencies:** `playwright-core: 1.57.0`, `prisma: ^7.10.0`

**engines:** `node: >=24.15.0 <25`

### `exam-platform/postgres/package.json`

Package: `exam-platform-postgres` · version: `-`

| Script | Command |
|---|---|
| `db:up` | `docker compose up -d --wait office-db lan-db` |
| `db:down` | `docker compose down` |
| `db:generate` | `prisma generate --config khao-thi/prisma.config.ts && prisma generate --config thi/prisma.config.ts` |
| `db:migrate` | `prisma migrate deploy --config khao-thi/prisma.config.ts && prisma migrate deploy --config thi/prisma.config.ts` |
| `studio:khao-thi` | `prisma studio --config khao-thi/prisma.config.ts --port 5555 --browser none` |
| `studio:thi` | `prisma studio --config thi/prisma.config.ts --port 5556 --browser none` |
| `dev:khao-thi` | `node launch.mjs khao-thi` |
| `dev:thi` | `node launch.mjs thi` |
| `test:static` | `node --test tests/*.test.mjs` |
| `simulate:lan:preview` | `tsx simulate-lan.mjs --preview` |
| `simulate:lan:apply` | `tsx simulate-lan.mjs --apply` |
| `setup:env` | `node setup-env.mjs` |
| `docker:apps:up` | `docker compose --profile apps up -d --build --wait` |
| `api:khao-thi` | `tsx start.mjs khao-thi` |
| `api:thi` | `tsx start.mjs thi` |
| `db:status` | `tsx db-operations.mjs status` |
| `db:snapshot` | `tsx db-operations.mjs snapshot` |
| `db:clean` | `tsx db-operations.mjs clean` |
| `db:seed` | `tsx db-operations.mjs seed` |
| `db:cascade:preview` | `tsx db-operations.mjs cascade-preview` |
| `db:cascade:apply` | `tsx db-operations.mjs cascade-apply` |
| `seed:admin` | `node seed-office-admin.mjs` |
| `seed:admin:apply` | `node seed-office-admin.mjs --apply --confirm=SEED_OFFICE_ADMIN` |
| `test:jest` | `node --experimental-vm-modules node_modules/jest/bin/jest.js --config jest.config.cjs --runInBand` |
| `test:real` | `node run-real-tests.mjs` |
| `test:load` | `docker compose --profile load run --rm k6` |
| `docker:status` | `docker compose --profile apps ps` |
| `docker:logs` | `docker compose --profile apps logs --tail=80 office-app lan-app` |
| `db:validate` | `prisma validate --config khao-thi/prisma.config.ts && prisma validate --config thi/prisma.config.ts` |
| `typecheck:backend` | `tsc -p tsconfig.backend.json` |
| `test:load:exam` | `docker compose --profile load run --rm -e DEMO_ONLY -e SUBMIT k6 run /scripts/exam.js` |
| `db:inspect` | `tsx inspect-db.mjs` |
| `db:validate:khaothi` | `prisma validate --config khao-thi/prisma.config.ts` |
| `db:validate:thi` | `prisma validate --config thi/prisma.config.ts` |

**dependencies:** `@nestjs/common: 12.6.3`, `@nestjs/core: 12.6.3`, `@nestjs/platform-express: 12.6.3`, `@nestjs/swagger: 12.0.2`, `@prisma/adapter-pg: 7.10.1`, `@prisma/client: 7.10.1`, `argon2: 0.45.2`, `dotenv: 18.0.8`, `pg: 8.23.1`, `reflect-metadata: 0.2.2`, `rxjs: 7.8.2`, `socket.io: ^4.8.1`

**devDependencies:** `@nestjs/testing: 12.6.3`, `@types/node: ^24.0.0`, `jest: 30.5.2`, `playwright-core: 1.57.0`, `prisma: 7.10.1`, `socket.io-client: ^4.8.1`, `supertest: 7.3.1`, `tsx: 4.23.15`, `typescript: 5.9.3`

**engines:** `node: >=24.15.0 <25`

### `exam-platform/thi/package.json`

Package: `thi` · version: `0.1.0`

| Script | Command |
|---|---|
| `dev` | `node ../postgres/launch.mjs thi` |
| `start` | `node ../postgres/launch.mjs thi` |
| `check` | `node --check postgres-runtime.mjs && node --check public/app.js` |
| `studio` | `npm --prefix ../postgres run studio:thi` |
| `test` | `npm --prefix .. run test:thi --` |
| `test:frontend` | `npm --prefix .. run test:frontend:thi --` |
| `test:backend` | `npm --prefix .. run test:backend:thi --` |
| `test:database` | `npm --prefix .. run test:database:thi --` |

**engines:** `node: >=24.15.0 <25`

### `package.json`

Package: `exam-system` · version: `1.0.0`

| Script | Command |
|---|---|
| `setup:system` | `npm --prefix exam-platform run setup` |
| `check:system` | `npm --prefix exam-platform run check` |
| `check:khao-thi` | `npm --prefix exam-platform/khao-thi run check` |
| `check:thi` | `npm --prefix exam-platform/thi run check` |
| `test:system` | `npm run test --` |
| `check:all` | `npm run test:repository && npm run check:system` |
| `ports:sync` | `node scripts/sync-ports.mjs` |
| `dev:all` | `npm run all` |
| `dev:system` | `npm run all` |
| `dev:faculty` | `npm run dev:khaothi` |
| `dev:testing` | `npm run dev:thi` |
| `docker:system:up` | `npm --prefix exam-platform run docker:up` |
| `docker:system:status` | `npm --prefix exam-platform run docker:status` |
| `docker:system:down` | `npm --prefix exam-platform run docker:down` |
| `seed:system:preview` | `npm --prefix exam-platform run seed:preview` |
| `seed:system:apply` | `npm --prefix exam-platform run seed:apply` |
| `seed:system:admin` | `npm --prefix exam-platform run seed:admin` |
| `seed:system:admin:apply` | `npm --prefix exam-platform run seed:admin:apply` |
| `setup:postgres` | `npm --prefix exam-platform run pg:prepare` |
| `db:up` | `npm --prefix exam-platform run db:up` |
| `docker:all:up` | `npm run docker:system:up` |
| `dev:khao-thi` | `npm run dev:khaothi` |
| `dev:thi` | `npm --prefix exam-platform/thi run dev` |
| `dev:plain` | `node scripts/dev.mjs dev` |
| `test:repository` | `node --test tests/*.test.mjs` |
| `test:roles` | `npm --prefix exam-platform run test:roles` |
| `test:ui` | `npm --prefix exam-platform run test:ui` |
| `db:status` | `npm --prefix exam-platform run db:status` |
| `db:inspect` | `npm --prefix exam-platform run db:inspect` |
| `studio:khao-thi` | `npm run studio:khaothi` |
| `studio:thi` | `npm --prefix exam-platform/thi run studio` |
| `install:system` | `npm --prefix exam-platform ci && npm --prefix exam-platform/postgres ci && npm --prefix exam-platform/frontend ci` |
| `all` | `node scripts/dev-tabs.mjs all` |
| `dev` | `node scripts/dev-tabs.mjs dev` |
| `studio` | `node scripts/dev-tabs.mjs studio` |
| `dev:khaothi` | `npm --prefix exam-platform/khao-thi run dev` |
| `studio:khaothi` | `npm --prefix exam-platform/khao-thi run studio` |
| `test` | `npm --prefix exam-platform run test --` |
| `test:khaothi` | `npm --prefix exam-platform run test:khaothi --` |
| `test:thi` | `npm --prefix exam-platform run test:thi --` |
| `test:frontend` | `npm --prefix exam-platform run test:frontend --` |
| `test:frontend:khaothi` | `npm --prefix exam-platform run test:frontend:khaothi --` |
| `test:frontend:thi` | `npm --prefix exam-platform run test:frontend:thi --` |
| `test:backend` | `npm --prefix exam-platform run test:backend --` |
| `test:backend:khaothi` | `npm --prefix exam-platform run test:backend:khaothi --` |
| `test:backend:thi` | `npm --prefix exam-platform run test:backend:thi --` |
| `test:database` | `npm --prefix exam-platform run test:database --` |
| `test:database:khaothi` | `npm --prefix exam-platform run test:database:khaothi --` |
| `test:database:thi` | `npm --prefix exam-platform run test:database:thi --` |
| `test:cross` | `npm --prefix exam-platform run test:cross --` |
| `test:static` | `npm --prefix exam-platform run test:static --` |
| `test:exchange` | `npm --prefix exam-platform run test:exchange --` |

**engines:** `node: >=24.15.0 <25`

## 4. Điểm neo hàm, UI và test

Danh sách được trích bằng mẫu cú pháp; không bao gồm mọi callback ẩn danh hay expression động. Mỗi điểm neo là khai báo hoặc tên test/form/section, không suy ra test đã chạy.

### `exam-platform/frontend/app/lan/page.tsx`

- L5 `Lan`

### `exam-platform/frontend/app/layout.tsx`

- L8 `Layout`

### `exam-platform/frontend/app/office/page.tsx`

- L29 `text`
- L30 `num`
- L31 `id`
- L41 `vnLocal`
- L43 `Office`
- L81 `refresh`
- L90 `subject`
- L92 `names`
- L160 `subjectForm`
- L175 `questionForm`
- L190 `matrixForm`
- L206 `matrixFor`
- L219 `campaignForm`
- L242 `openDetail`
- L248 `getReport`
- L251 `saveScore`

### `exam-platform/frontend/app/page.tsx`

- L4 `Home`

### `exam-platform/frontend/app/student/page.tsx`

- L55 `terminal`
- L57 `Student`
- L73 `updateAttempt`
- L77 `updatePending`
- L81 `timing`
- L93 `loadAttempt`
- L113 `poll`
- L175 `visibility`
- L197 `saveChoice`
- L233 `go`
- L241 `report`

### `exam-platform/frontend/components/common.tsx`

- L6 `date`
- L10 `statusLabel`
- L27 `usePortal`
- L56 `run`
- L85 `Shell`
- L140 `Feedback`
- L169 `Login`
- L180 `submit`
- L230 `Table`

### `exam-platform/frontend/components/imports.tsx`

- L13 `encodeFiles`
- L28 `CatalogImport`
- L130 `QuestionImport`
- L148 `reload`
- L153 `choose`
- L166 `save`

### `exam-platform/frontend/lib/api.ts`

- L13 `ApiError`
- L30 `messageOf`
- L32 `request`
- L62 `ApiClient`
- L182 `downloadBlob`
- L190 `downloadJson`
- L195 `downloadBase64`
- L206 `fileBase64`

### `exam-platform/khao-thi/campaign-export.mjs`

- L8 `eligibleCampaignRooms`
- L25 `safe`
- L30 `buildCampaignExport`

### `exam-platform/khao-thi/campaign-model.mjs`

- L2 `normalizeSessions`
- L13 `upgradeCampaignModel`
- L41 `sessionFor`
- L45 `scheduleError`
- L46 `schoolDate`
- L47 `validDate`
- L51 `campaignCalendar`

### `exam-platform/khao-thi/io.mjs`

- L1 `readJson`
- L11 `respond`
- L15 `fail`

### `exam-platform/khao-thi/office-auth.mjs`

- L4 `encodeOfficePassword`
- L10 `verifyOfficePassword`

### `exam-platform/khao-thi/office-word.mjs`

- L4 `escape`
- L10 `unescape`
- L24 `docx`
- L47 `mcMixKnowledgeCode`
- L51 `appKnowledgeCode`
- L55 `writeQuestionsWord`
- L110 `extractParagraphs`
- L151 `readOldLabeledWord`
- L202 `annotationAttrs`
- L209 `marked`
- L215 `readQuestionsWord`
- L245 `commit`
- L378 `writePaperWord`

### `exam-platform/khao-thi/official-word.mjs`

- L4 `x`
- L13 `para`
- L39 `tc`
- L53 `tr`
- L56 `table`
- L66 `formatDate`
- L77 `formatTime`
- L88 `timeDetails`
- L98 `splitName`
- L105 `head`
- L163 `studentTable`
- L245 `produce`
- L272 `writePublicRosterWord`
- L274 `writePublicResultsWord`

### `exam-platform/khao-thi/postgres-runtime.mjs`

- L108 `persist`
- L118 `removeLegacyAttribution`
- L120 `discard`
- L216 `validateDraftSection`
- L220 `scan`
- L238 `text`
- L242 `required`
- L247 `find`
- L249 `findRoom`
- L251 `mustBeRoomDraft`
- L255 `rosterFrozen`
- L258 `reuseFrozenRoster`
- L284 `jsonRoute`
- L289 `readExcel`
- L306 `sendExcel`
- L317 `readWord`
- L333 `sendWord`
- L344 `subjectsExcelRows`
- L362 `readQuestionWorkbook`
- L393 `splitFullName`
- L400 `field`
- L401 `normalizePerson`
- L432 `readRosterExcel`
- L480 `prepareRoomPins`
- L483 `answerIndex`
- L488 `excelQuestionRows`
- L497 `normalizeExcelQuestionRows`
- L522 `matrixRowsExcel`
- L534 `normalizeExcelMatrices`
- L563 `credentialRows`
- L571 `sheet`
- L574 `previewRoomExport`
- L628 `previewResultImport`
- L708 `subjectActive`
- L710 `questionActive`
- L711 `assertUniqueQuestion`
- L721 `questionIsReferenced`
- L723 `normalizeQuestion`
- L755 `questionContentSignature`
- L765 `checkImportItems`
- L787 `saveQuestionImportStage`
- L798 `validateMatrixRows`
- L822 `validateTemplate`
- L842 `templateForCampaign`
- L848 `resolvePaperMatrix`
- L876 `normalizeOutcomes`
- L887 `outcomeIsReferenced`
- L900 `matrixStats`
- L912 `pickMatrix`
- L916 `shuffle`
- L947 `validateSelected`
- L972 `getCampaign`
- L976 `roomSubject`
- L987 `campaignKeyPlan`
- L992 `sameSitting`
- L995 `sessionsOverlap`
- L1007 `roomsConflict`
- L1015 `assertNoSessionClash`
- L1033 `getPaper`
- L1063 `roomBundle`
- L1164 `exportRoomPackage`
- L1232 `questionsForResult`
- L1248 `validateResult`
- L1260 `matching`
- L1320 `seedDemo`
- L1471 `previewDemoCleanup`
- L1515 `cleanupDemo`
- L1536 `handle`
- L3204 `validateCodes`
- L4055 `socketAdmin`
- L4057 `closeStore`
- L4058 `checkDatabase`
- L4059 `dispatch`

### `exam-platform/khao-thi/public/app.js`

- L22 `el`
- L63 `activeSubjects`
- L64 `activeQuestion`
- L67 `activeQuestions`
- L68 `bankIndex`
- L169 `token`
- L171 `officeAccess`
- L201 `clearOfficeSession`
- L217 `syncFloatingPaperCart`
- L226 `notice`
- L239 `hideQaToast`
- L242 `showQaToastIfNeeded`
- L277 `loading`
- L281 `authenticated`
- L294 `closeNav`
- L319 `api`
- L335 `run`
- L360 `download`
- L369 `excelBase64`
- L376 `readResultExchange`
- L393 `downloadSecureExcel`
- L411 `val`
- L412 `nameOf`
- L413 `options`
- L421 `table`
- L423 `row`
- L424 `byId`
- L425 `newestFirst`
- L437 `sortItems`
- L450 `subjectPaper`
- L454 `subjectFrozen`
- L460 `unfinishedSubjectIds`
- L467 `campaignEnded`
- L488 `activeCampaigns`
- L490 `eligiblePaperCampaigns`
- L494 `statusLabel`
- L501 `foldEditor`
- L508 `fmt`
- L521 `putSelect`
- L524 `render`
- L542 `bars`
- L658 `campaignRow`
- L820 `renderOutcomes`
- L833 `drawQuestions`
- L876 `matrixFormat`
- L887 `renderMatrixOutcome`
- L913 `matrixAvailability`
- L921 `renderMatrixLibrary`
- L958 `drawPapers`
- L976 `campaignLabel`
- L1047 `roomSubjectId`
- L1058 `sittingLabel`
- L1062 `renderRoomSubjects`
- L1107 `rememberRoomFolds`
- L1111 `roomFoldAttributes`
- L1115 `papersForRoom`
- L1121 `canExportCampaignRoom`
- L1135 `paperPicker`
- L1146 `drawRoom`
- L1202 `packageTiming`
- L1226 `roomReceived`
- L1234 `roomLifecycle`
- L1237 `subjectLifecycle`
- L1269 `lifecycleMarkup`
- L1273 `campaignLifecycleMarkup`
- L1285 `drawExport`
- L1333 `cmp`
- L1478 `refresh`
- L1488 `matrixFromInput`
- L1513 `onForm`
- L1803 `persistPaper`
- L1894 `commitPaper`
- L1933 `showView`
- L2026 `importSelectOptions`
- L2034 `importFileGroups`
- L2046 `currentImportRows`
- L2054 `matchBankQuestion`
- L2062 `importDuplicates`
- L2075 `renderQuestionImport`
- L2117 `outcomes`
- L2145 `markImportDirty`
- L2149 `renderImportStatus`
- L2154 `saveImportDraft`
- L2165 `loadQuestionImportStage`
- L2175 `readFileAsBase64`
- L2388 `syncCorrectRadio`
- L2397 `syncQuestionEditor`
- L2420 `showCampaignDetail`
- L2801 `csvLines`
- L2833 `uploadOfficeFile`
- L2857 `downloadCredentials`
- L2882 `renderPinStudentOptions`
- L2940 `syncResultSubjects`
- L2996 `drawResultReport`
- L3060 `openRoomResult`
- L3157 `attemptEventDescription`
- L3175 `attemptEventLabel`
- L3195 `openStudentResult`
- L3305 `formattedNumber`
- L3306 `markDraft`
- L3313 `clearDraft`
- L3330 `renderSubjectRows`
- L3340 `readSubjectRows`
- L3372 `readSubjectRowsLoose`
- L3390 `renderDashboardExtras`
- L3416 `card`
- L3463 `matrixRowsDisplay`
- L3490 `matrixAllocationHint`
- L3495 `renderMatrixEditor`
- L3536 `updateMatrixTotals`
- L3640 `drawOutcomeFilter`
- L3657 `renderCampaignSubjectChoices`
- L3674 `campaignSessions`
- L3683 `localDatetime`
- L3688 `parseSchoolDatetime`
- L3691 `campaignCalendarDates`
- L3716 `campaignDateLabel`
- L3721 `readCampaignSessionRows`
- L3731 `renderCampaignSessionRows`
- L3775 `syncSubjectSchedule`
- L3800 `syncCampaignDates`
- L3823 `recommendPaperTitle`
- L3833 `renderPaperSubjectChoices`
- L3864 `renderMatrixSelect`
- L3897 `matrixForPaper`
- L3903 `renderPaperComparison`
- L3995 `drawManual`
- L4100 `openPaper`
- L4373 `snapshotForm`
- L4385 `captureDraft`
- L4429 `saveDrafts`
- L4461 `applyDraftForm`
- L4468 `restoreDrafts`
- L4625 `closeEvidence`
- L4685 `downloadOfficeWorkbook`
- L4711 `exportQuestionScope`
- L4854 `previewExcelFiles`
- L4887 `renderExcelBatchPreview`
- L5012 `showSubjectDetail`
- L5029 `showRoomDetail`
- L5060 `rosterCells`
- L5105 `proctorSelect`
- L5119 `update`
- L5248 `confirmUi`
- L5255 `confirmHandoff`
- L5264 `finish`
- L5273 `onClose`
- L5280 `detailLine`
- L5282 `prepareExport`
- L5318 `exportRoomStudentPins`
- L5357 `resultPreviewMarkup`
- L5402 `prepareResultImport`
- L5564 `renderOfficeIncidents`
- L5723 `mergedSubjectPreview`
- L5739 `renderResultProgress`
- L5776 `cmp`
- L5777 `compare`
- L5982 `syncPhysicalInputs`
- L6102 `openResultModal`

### `exam-platform/khao-thi/public/index.html`

- L33 UI `office-login`
- L43 UI `connect`
- L52 UI `sidebar`
- L57 UI `nav`
- L93 UI `sidebar-scrim`
- L109 UI `refresh`
- L112 UI `office-logout`
- L157 UI `subject-open-create`
- L163 UI `form-subject`
- L172 UI `subject-add-outcome`
- L195 UI `subject-template`
- L196 UI `subject-export`
- L221 UI `form-matrix`
- L242 UI `matrix-add-row`
- L246 UI `matrix-new`
- L256 UI `matrix-template-excel`
- L269 UI `matrix-export-excel`
- L301 UI `form-question`
- L359 UI `cancel-question-edit`
- L360 UI `question-save`
- L367 UI `question-template-excel`
- L371 UI `question-export-word`
- L382 UI `question-import`
- L427 UI `question-prev`
- L428 UI `question-next`
- L440 UI `form-campaign`
- L484 UI `campaign-detail-dialog`
- L498 UI `form-paper`
- L511 UI `paper-next-unfinished`
- L520 UI `preview`
- L567 UI `manual-prev`
- L568 UI `manual-next`
- L577 UI `save-paper`
- L578 UI `finalize-paper`
- L606 UI `paper-review-open`
- L609 UI `paper-review-dialog`
- L637 UI `students-template`
- L638 UI `load-csv`
- L645 UI `proctors-template`
- L646 UI `load-proctors`
- L662 UI `auto-rooms`
- L666 UI `review-roster-students`
- L667 UI `review-roster-proctors`
- L673 UI `download-roster`
- L674 UI `download-public-roster`
- L694 UI `export-campaign-key`
- L695 UI `export-campaign-zip`
- L701 UI `import-results`
- L760 UI `show-results`
- L764 UI `archive-campaign`
- L867 UI `result-room-dialog`
- L869 UI `result-room-close`
- L874 UI `result-student-dialog`
- L876 UI `result-student-close`
- L881 UI `incident-dialog`
- L887 UI `incident-download`
- L889 UI `subject-detail-dialog`
- L893 UI `subject-detail-close`
- L897 UI `excel-batch-dialog`
- L901 UI `excel-batch-cancel`
- L906 UI `excel-batch-prev`
- L909 UI `excel-batch-apply`
- L912 UI `subject-import-dialog`
- L915 UI `subject-import-cancel`
- L916 UI `subject-import-apply`
- L919 UI `room-detail-dialog`
- L921 UI `room-detail-close`
- L926 UI `handoff-confirm-dialog`
- L929 UI `handoff-cancel`
- L930 UI `handoff-accept`
- L938 UI `question-import-close`
- L940 UI `question-import-all`
- L941 UI `question-import-none`
- L942 UI `question-import-remove-file`
- L948 UI `question-import-prev`
- L951 UI `question-import-clear`
- L952 UI `question-import-commit`

### `exam-platform/khao-thi/receipt-recovery.mjs`

- L4 `conflict`
- L12 `recoverReceiptChecksum`
- L71 `receiptFor`

### `exam-platform/khao-thi/report-subjects.mjs`

- L2 `uniqueIds`
- L5 `reportRoomSubjectId`
- L21 `reportSubjectIds`
- L27 `archivedReportCampaigns`

### `exam-platform/khao-thi/room-pins.mjs`

- L3 `prepareRoomPins`

### `exam-platform/khao-thi/score-versions.mjs`

- L2 `error`
- L5 `scoreHistory`
- L12 `currentScore`
- L22 `scorePublic`
- L29 `hundredths`
- L40 `appendScoreVersion`

### `exam-platform/khao-thi/secure.mjs`

- L3 `createId`
- L4 `cryptoRandomId`
- L5 `makePin`
- L6 `pinHash`
- L10 `verifyPin`
- L16 `isToken`
- L22 `secretKey`
- L27 `seal`
- L34 `unseal`
- L45 `digestEnvelope`

### `exam-platform/khao-thi/store.mjs`

- L2 `stripPrivateFields`
- L8 `cleanCampaign`
- L18 `publicRoom`
- L24 `officePublicState`

### `exam-platform/khao-thi/subject-xlsx.mjs`

- L7 `esc`
- L14 `unesc`
- L31 `writeOfficeWorkbook`
- L39 `cells`
- L63 `xmlText`
- L73 `readOfficeWorkbook`
- L164 `planSubjectsImport`
- L237 `subjectsSha256`
- L240 `writeSubjectsWorkbook`
- L242 `readSubjectsWorkbook`
- L255 `readRoomPinsWorkbook`

### `exam-platform/postgres/api-contracts.mjs`

- L7 `object`
- L140 `contractFor`
- L141 `groupFor`

### `exam-platform/postgres/archive-policy.mjs`

- L2 `campaignSchedule`
- L35 `archiveBlockReason`

### `exam-platform/postgres/auth-session.mjs`

- L10 `b64`
- L11 `digest`
- L12 `safeEqual`
- L17 `invalid`
- L21 `createSessionRegistry`
- L32 `sign`
- L38 `claims`
- L68 `issue`
- L87 `prune`
- L90 `create`
- L102 `access`
- L109 `rotate`
- L123 `revoke`

### `exam-platform/postgres/campaign-subject-codec.mjs`

- L4 `key`
- L8 `campaignSubjectRows`
- L44 `normalizeOfficeSnapshot`
- L62 `hydrateCampaignSubjects`

### `exam-platform/postgres/client.mjs`

- L5 `connect`

### `exam-platform/postgres/db-integrity-contract.mjs`

- L2 `localDatabaseUrl`

### `exam-platform/postgres/db-operations.mjs`

- L36 `count`
- L38 `hash`
- L49 `write`
- L57 `empty`
- L59 `liveRoom`
- L72 `cascadePlan`

### `exam-platform/postgres/db-readiness.mjs`

- L3 `awaitDatabase`

### `exam-platform/postgres/dispatch-service.ts`

- L14 `ExamDispatchService`

### `exam-platform/postgres/evidence-storage.mjs`

- L5 `digest`
- L7 `mapIncident`
- L15 `createEvidenceWriter`
- L17 `convert`
- L31 `createEvidenceReader`
- L51 `pruneEvidence`
- L53 `collect`

### `exam-platform/postgres/frontend-static.mjs`

- L26 `exportFile`
- L45 `htmlPolicy`
- L57 `createFrontendHandler`
- L92 `sendError`

### `exam-platform/postgres/integration/auth.unit.cjs`

- L1 test: Argon2id generates salted hashes and validates without accepting a wrong password

### `exam-platform/postgres/integration/browser-smoke.mjs`

- L7 `freePort`
- L14 `browserSmoke`

### `exam-platform/postgres/integration/contracts.http.cjs`

- L6 test: real health + protected endpoints + actual Swagger paths
- L20 test: Office Argon2 login, rotating refresh token, logout revocation

### `exam-platform/postgres/integration/exchange-roles.mjs`

- L15 `freePort`
- L16 test: Office key -> LAN Admin registers -> Chair stages/assigns and opens -> student submits -> Chair exports .exam -> Office receipt
- L17 `secret`
- L18 `start`
- L19 `api`
- L20 `ok`

### `exam-platform/postgres/integration/flow.mjs`

- L20 `freePort`
- L22 `api`
- L23 test: One LAN package, explicit preview, single login, marked questions, shuffled answer grading, incident files and safe early close
- L26 `start`
- L56 `calendarDay`

### `exam-platform/postgres/integration/lan-role-browser.mjs`

- L5 `lanRoleBrowser`

### `exam-platform/postgres/integration/lan-roles.mjs`

- L15 test: five rooms, two campaigns, four roles and bundle scope
- L20 `api`
- L21 `ok`
- L26 `payload`
- L27 `register`

### `exam-platform/postgres/integration/next-browser.mjs`

- L5 `nextBrowserSmoke`
- L36 `open`
- L40 `login`

### `exam-platform/postgres/integration/scoped-app.mjs`

- L17 test: Office real API: authentication, protected state, seed, refresh rotation, logout and optional original browser
- L21 `api`
- L34 `downloadBatch`

### `exam-platform/postgres/integration/server-ready.mjs`

- L5 `waitForServer`
- L15 `onError`
- L19 `checkChild`

### `exam-platform/postgres/lan-codec.mjs`

- L7 `emptyRoomState`
- L23 `answerId`
- L27 `encodeAnswers`
- L61 `pick`
- L65 `connectionRow`
- L86 `connectionRows`
- L96 `normalizeLanSnapshot`
- L131 `attemptRow`
- L141 `auditRow`
- L147 `lanHeaderRow`
- L168 `encodeStudentDelta`
- L206 `rows`
- L232 `encodeLan`
- L240 `decodeLan`

### `exam-platform/postgres/load/docker-command.mjs`

- L5 `boundedCommand`
- L22 `finish`
- L30 `abort`
- L68 `cleanupChecks`
- L79 `verifyCleanup`

### `exam-platform/postgres/load/exam.js`

- L28 `call`

### `exam-platform/postgres/load/fixture-contract.mjs`

- L2 `codeFor`
- L3 `questionFor`
- L4 `pinFor`
- L5 `choiceFor`
- L6 `boundedInteger`
- L14 `assertIsolatedUrl`
- L24 `verifyRows`

### `exam-platform/postgres/load/fixture.mjs`

- L30 `api`
- L43 `prepare`
- L117 `verify`
- L159 `inspectFailure`

### `exam-platform/postgres/load/isolated-exam.js`

- L39 `call`
- L54 `requireCheck`

### `exam-platform/postgres/load/run-isolated.mjs`

- L53 `interrupt`
- L61 `run`

### `exam-platform/postgres/multi-room-store.mjs`

- L18 `unpack`
- L39 `openMultiRoomStore`
- L87 `refresh`
- L94 `save`
- L106 `select`
- L113 `saveAccountData`
- L123 `persistMetadata`
- L132 `canRelease`

### `exam-platform/postgres/office-codec.mjs`

- L14 `valueRow`
- L16 `encodeOffice`
- L147 `decodeOffice`
- L149 `records`
- L160 `decode`

### `exam-platform/postgres/passwords.mjs`

- L3 `encodeOfficePassword`
- L19 `verifyOfficePassword`
- L37 `hashPin`
- L47 `verifyPin`

### `exam-platform/postgres/persistent-auth.mjs`

- L5 `invalid`
- L9 `fromRow`
- L18 `toRow`
- L31 `createPersistentRegistry`
- L37 `core`
- L38 `load`

### `exam-platform/postgres/rehearse-upgrade.mjs`

- L83 `docker`
- L89 `query`
- L102 `counts`
- L124 `hashFile`
- L129 `save`

### `exam-platform/postgres/routes.mjs`

- L2 `map`

### `exam-platform/postgres/run-real-tests.mjs`

- L28 `run`
- L37 `verifyLanUpgrade`
- L44 `apply`
- L133 `getRev`
- L220 `verifyOfficeUpgrade`
- L227 `apply`
- L258 `rejectSql`
- L279 `insert`

### `exam-platform/postgres/simulate-lan.mjs`

- L8 `has`
- L150 `incident`

### `exam-platform/postgres/start.mjs`

- L55 `socketIdentity`
- L63 `invalidate`
- L109 `controllerFor`
- L110 `DomainController`
- L166 `HealthController`
- L182 `StaticController`
- L205 `RuntimeModule`
- L211 `DomainModule`
- L220 `ExamModule`
- L303 `shutdown`

### `exam-platform/postgres/stores.mjs`

- L18 `metadata`
- L22 `openOfficeStore`
- L26 `refresh`
- L31 `save`
- L66 `metaRead`
- L70 `metaWrite`
- L88 `openLanStore`
- L92 `refresh`
- L101 `save`
- L120 `saveStudent`
- L131 `cancelBundle`
- L176 `closeBundle`

### `exam-platform/postgres/tables.mjs`

- L32 `keyFor`
- L33 `model`
- L39 `canonical`
- L48 `equalRows`
- L51 `readTables`
- L57 `rowEqual`
- L60 `conflict`
- L64 `writeDiff`
- L94 `replaceTables`
- L103 `revision`
- L110 `readRuntimeSnapshot`
- L126 `replaceRuntimeTables`
- L155 `studentDeltaPayload`
- L166 `diff`
- L195 `mergedDelta`
- L205 `replaceRuntimeDelta`

### `exam-platform/postgres/tests/attempt-detail.test.mjs`

- L30 test: validate recorded answer detail, exact question and option permutations
- L45 test: suspended attempt keeps evidence separate from graded answers and filters timeline by student
- L70 test: legacy result preserves final answers without inventing displayed order or timeline

### `exam-platform/postgres/tests/auth-session.test.mjs`

- L3 test: JWT access expiration, rotation, revocation, app isolation and refresh replay
- L8 test: student refresh policy blocks released session and registry does not prolong absolute expiry

### `exam-platform/postgres/tests/campaign-calendar.test.mjs`

- L27 test: calendar range is date-only, validates every independent subject in school time and leaves legacy API accepted
- L79 test: Postgres codec persists the calendar and both subject schedules; archive uses actual subject deadlines
- L115 test: campaign editor shows two date-only fields, subject schedule includes end time and legacy range can be inferred
- L135 `campaignSessions`
- L136 `readCampaignSessionRows`
- L168 test: normalized membership keeps both subject and schedule order, legacy metadata and original timestamp

### `exam-platform/postgres/tests/campaign-export-http.test.mjs`

- L13 test: Khảo thí HTTP runtime: campaign key, ZIP, multi-ca LAN handoff, incidents and receipt (mock Prisma)
- L21 `connect`
- L23 `createPersistentRegistry`
- L31 `req`
- L32 `ok`
- L45 `download`
- L59 `lr`
- L60 `lo`

### `exam-platform/postgres/tests/compatibility.test.mjs`

- L46 `connect`
- L51 `createPersistentRegistry`

### `exam-platform/postgres/tests/cutover-contract.test.mjs`

- L5 `read`
- L6 test: default commands target PostgreSQL launcher and PostgreSQL maintenance
- L20 test: Backend-first launch preserves original static UI and removes Next from runtime
- L31 test: Swagger inventory contains unique declared method/path pairs and critical routes

### `exam-platform/postgres/tests/db-integrity.test.mjs`

- L4 test: database integrity inspection is scoped to the two expected local databases and uses SELECT only

### `exam-platform/postgres/tests/docker-command.test.mjs`

- L9 test: bounded command captures success and reports nonzero exit
- L24 test: bounded command terminates hung CLI even if it ignores SIGTERM
- L40 test: cleanup checks are limited to exact isolated project; all three must be empty

### `exam-platform/postgres/tests/evidence-storage.test.mjs`

- L17 test: LAN evidence is deduplicated in a separate table, exact bytes survive export and legacy read
- L35 test: Office evidence stays with archived results; cascade removes only unreferenced files

### `exam-platform/postgres/tests/fixtures/lan-contract.fixture.mjs`

- L15 `freePort`
- L16 `ready`
- L17 `api`
- L18 test: One LAN package, explicit preview, single login, marked questions, shuffled answer grading, incident files and safe early close
- L21 `start`
- L53 `calendarDay`
- L145 `finishAndExport`

### `exam-platform/postgres/tests/frontend-static.test.mjs`

- L12 test: Next export exposes only approved pages and static assets for each app
- L30 test: Next inline hydration only has exact script hashes; no unsafe-inline/eval script policy
- L45 test: Next serving validates method, app, and missing build; HEAD does not send body
- L52 `invoke`

### `exam-platform/postgres/tests/isolated-load.test.mjs`

- L13 `read`
- L14 test: load config rejects non-isolated database URL and out-of-range sizes
- L30 test: load fixture verifies exact shuffled original answers, submitted status and detects missing/incorrect data
- L108 test: isolated load stack never publishes ports or uses normal environment/volumes; runner cleans only a random explicit project

### `exam-platform/postgres/tests/next-static.test.mjs`

- L7 `fixture`
- L21 `request`
- L43 test: compiled Next export is app-scoped, and old routes are untouched
- L55 test: Next HTML is not cached and inline bootstrap scripts have CSP hashes
- L65 test: compiled asset allowlist rejects traversal, private files and writes
- L84 test: old Next LAN Admin entry redirects to canonical role portal

### `exam-platform/postgres/tests/paper-campaign-filter.test.mjs`

- L13 `fixture`
- L14 `campaign`
- L75 `drawPapers`
- L76 `roomSubjectId`
- L80 `draw`
- L86 test: paper list filters by selected campaign, status and search together and preserves the selection
- L101 test: campaign ordering is natural, preserves original paper order in state and resets a removed campaign selection
- L116 test: paper list has separate labelled campaign picker and sort mode wired to existing list renderer

### `exam-platform/postgres/tests/paper-editor-followup.test.mjs`

- L17 `fixture`
- L48 `matrixFromInput`
- L49 `onForm`
- L52 `matrixForPaper`
- L53 `renderPaperComparison`
- L66 test: new selection, reopened snapshot and explicit template override use matching preview/save matrices
- L93 test: stale saved paper, wrong subject, locked paper and frozen room cannot randomize
- L107 test: composer identity row, editor before bank and toast style preserve intended structure

### `exam-platform/postgres/tests/persistent-auth.test.mjs`

- L5 `fake`
- L7 `matches`
- L47 test: refresh survives registry restart, expires and never persists plaintext
- L68 test: conditional rotation rejects concurrent replay; role revocation preserves admin
- L82 test: credential changes invalidate old access and refresh sessions

### `exam-platform/postgres/tests/receipt-recovery.test.mjs`

- L45 test: legacy recovery verifies original envelope and produces LAN-compatible receipt without rewriting results
- L61 test: legacy recovery rejects wrong room, changed answers, incidents, and corrupted envelope

### `exam-platform/postgres/tests/report-subjects.test.mjs`

- L21 test: report subject IDs distinguish reused physical rooms and include subjects without rooms
- L45 test: archived subjects come from paper snapshots, not live papers or shared room codes

### `exam-platform/postgres/tests/repository.test.mjs`

- L15 `fake`
- L19 `client`
- L55 test: Postgres schema defines every repository table and StoreRevision
- L108 test: office codec retains question answer, Vietnamese text and history
- L142 test: LAN codec keeps submissions, presence, marks, logs and attachments
- L159 test: repository refuses stale data; successful changes do not remove history
- L179 test: failure in second table rolls back first table changes in mock transaction
- L194 test: archive requires complete room results and every subject deadline
- L225 `subject`

### `exam-platform/postgres/tests/revision-cache.test.mjs`

- L19 `fakeRevisionDb`
- L49 `mutate`
- L82 test: revision cache reads table contents once, skips unchanged reads, reloads external edits, rejects stale mutation
- L105 test: LAN hot path never fetches historical archives; close appends archive and clears attempts atomically
- L134 test: answers normalize old snapshot with Unicode identifiers, preserve original indices and reject invalid values
- L166 test: login throttle expires, resets on success, and bounds tracking
- L190 test: scoped student save preserves other attempts, prior audit and archived packages, and rolls back on failure
- L240 test: cache hit uses only the direct revision read, cache miss still uses a transaction
- L262 test: question-scoped save never removes a different saved answer
- L287 test: LAN refresh reuse is explicit; default refresh discards unsaved mutations and external revision always reloads

### `exam-platform/postgres/tests/room-section-ui.test.mjs`

- L5 `read`
- L9 `fixture`
- L10 `room`
- L76 `html`
- L104 `roomSubjectId`
- L107 `drawExport`
- L112 `call`
- L115 test: assigned subjects are hidden from the allocation picker; reset and switching campaigns restore eligible subjects
- L135 test: assigned room sections preserve collapse state and expose reset only for unlocked subject groups
- L161 test: handoff is a flat eight-column table, filters by room and retains export controls
- L183 test: package timing is based on planned subject schedule, including exact start and end boundaries
- L196 test: published campaign keeps unfinished subject allocation enabled and tells admin to reuse shared roster
- L208 test: sort by subject exam date and retain independently collapsed package groups
- L253 test: seven lifecycle stages follow actual room progress, never the clock or another subject
- L258 `rank`

### `exam-platform/postgres/tests/server-ready.test.mjs`

- L5 `child`
- L11 `health`
- L15 test: readiness retries a startup failure and checks the expected app and database
- L32 test: readiness never accepts another app and reports bounded startup timeout
- L44 test: readiness fails immediately on server exit

### `exam-platform/postgres/tests/student-delta.test.mjs`

- L25 test: one-call delta includes only changed rows; no arbitrary tables or audit edits
- L47 test: one SQL call uses bound parameters, preserves untouched cached rows, rejects stale revisions
- L78 test: ${name}: malformed/non-object JSON and oversized request rejected

### `exam-platform/postgres/tests/student-exam-domain.test.mjs`

- L15 `attempt`
- L16 test: answer version CAS accepts retry but rejects stale/out-of-order write without altering saved answer
- L40 test: student summary exposes only aggregate result for terminal submitted attempts
- L59 test: manual score versions preserve original result, require reason, reject stale versions and scale changes
- L134 test: office codec retains more than 1000 audit events and score history
- L151 test: database readiness retries transient connection errors within budget and fails fast for invalid credentials
- L186 test: submitted result authorization is restricted to matching bundle and terminal submission
- L196 test: current recorded score is separate from original grade and has no private reason in summary

### `exam-platform/postgres/tests/ui-qa-policy.test.mjs`

- L19 test: exact wording ignores placement, reordered choices, Unicode composition, case and whitespace
- L34 test: near wording is not exact and unrelated wording produces no warning
- L44 test: school date display keeps canonical ISO date and time including leap-day and rejects invalid calendar
- L53 test: archived result progress exposes subject ID only, not paper snapshot or answers
- L73 test: receipt availability is exposed without returning the checksum or result payload

### `exam-platform/scripts/benchmark-transfer.mjs`

- L8 `legacyCrc32`
- L9 `median`
- L10 `bench`
- L11 `compress`

### `exam-platform/scripts/demo-office.mjs`

- L18 `request`
- L38 `main`

### `exam-platform/scripts/faculty-7500-fixtures.mjs`

- L410 `getConcepts`
- L431 `countsFor`
- L443 `makeChapterQuestions`
- L517 `makeSubjectMatrices`

### `exam-platform/scripts/generate-operations-examples.mjs`

- L37 `write`
- L107 `fictionalName`
- L109 `students`
- L115 `proctors`

### `exam-platform/scripts/generate-varied-examples.mjs`

- L17 `conceptRows`
- L34 `hash`
- L42 `random`
- L46 `shuffle`
- L54 `normalize`

### `exam-platform/scripts/seed-examples.mjs`

- L30 `read`
- L179 `request`
- L193 `main`

### `exam-platform/scripts/seed-faculty-7500.mjs`

- L37 `read`
- L84 `flag`
- L85 `opt`
- L214 `request`
- L231 `main`

### `exam-platform/scripts/seed-historical-exams.mjs`

- L32 `parseCsv`
- L93 `api`
- L113 `main`
- L175 `persist`

### `exam-platform/scripts/seed-operations-examples.mjs`

- L29 `excel`
- L91 `request`
- L108 `main`
- L174 `persist`

### `exam-platform/scripts/setup-env.mjs`

- L8 `extract`

### `exam-platform/scripts/test-plan.mjs`

- L5 `add`
- L24 `makePlan`
- L26 `includes`

### `exam-platform/scripts/transfer.mjs`

- L9 `get`
- L11 `localTarget`
- L36 `req`
- L58 `readEnvelope`
- L67 `saveOutput`
- L77 `main`

### `exam-platform/shared/attempt-detail.mjs`

- L2 `terminalStatus`
- L6 `captureAttemptDetail`
- L26 `validTime`
- L28 `validChoice`
- L29 `plain`
- L30 `unique`
- L31 `validateAttemptDetail`
- L33 `invalid`
- L100 `studentResultDetail`

### `exam-platform/shared/campaign-handoff.mjs`

- L2 `bad`
- L3 `str`
- L4 `physical`
- L5 `validateCampaignKey`
- L14 `assertPackageInKey`
- L21 `isEquipmentNotice`
- L22 `slotIdentity`
- L23 `assertUniquePackages`
- L32 `roomReleaseReady`

### `exam-platform/shared/exam-file.mjs`

- L15 `key`
- L25 `encodeExamFile`
- L39 `decodeExamFile`

### `exam-platform/shared/exam-media.mjs`

- L10 `invalid`
- L14 `signatureMatches`
- L24 `normalizeExamMedia`

### `exam-platform/shared/exchange-xlsx.mjs`

- L10 `encodeExchangeXlsx`
- L22 `decodeExchangeXlsx`

### `exam-platform/shared/login-throttle.mjs`

- L2 `createLoginThrottle`
- L9 `get`

### `exam-platform/shared/office-xlsx.mjs`

- L6 `esc`
- L13 `unesc`
- L30 `zipOffice`
- L71 `writeOfficeWorkbook`
- L89 `cells`
- L113 `unzipOffice`
- L180 `xmlText`
- L190 `readOfficeWorkbook`
- L268 `planSubjectsImport`
- L337 `subjectsSha256`
- L340 `writeSubjectsWorkbook`
- L342 `readSubjectsWorkbook`

### `exam-platform/shared/request-limits.mjs`

- L38 `createRequestBudget`
- L77 `createFileRequestLimiter`

### `exam-platform/shared/ui-static.mjs`

- L32 `serveUiAsset`

### `exam-platform/tests/campaign-export.test.mjs`

- L7 `fixture`
- L8 `makePaper`
- L10 `makeRoom`
- L14 `resolvePaper`
- L15 `exportRoom`
- L19 test: only released or eligible locked subject rooms enter campaign ZIP
- L20 test: explicit draft, wrong subject, no schedule, incomplete roster and ambiguous paper are not eligible
- L21 test: ZIP contains separate packages even when room codes repeat; retry preserves envelope and PIN
- L22 test: room failure aborts whole batch without publishing new state or audits
- L23 test: size and count limits never publish packages
- L24 test: persistence failure restores in-memory campaign and audit entries
- L25 test: no eligible room returns conflict, unexpected resolver error is not swallowed
- L26 test: runtime uses tested batch helper and same single-room exporter

### `exam-platform/tests/campaign-handoff.test.mjs`

- L4 `room`
- L5 `key`
- L7 `pkg`
- L9 test: key canonicalizes UTC and physical code, rejects invalid/missing/duplicate ca
- L10 test: package scope checks campaign, ca, subject, room, schedule
- L11 test: rejects duplicate ca even if bundleId changed; supports >5 ca in batch
- L12 test: unimported declared ca and other registered campaign block result release; other physical room does not
- L13 test: only explicit equipment notice by chair/proctor reaches Admin

### `exam-platform/tests/campaign-office-migration.test.mjs`

- L15 test: legacy DRAFT composite paper migrates to subject-owned drafts; preserved published paper stays immutable
- L82 test: offline Excel and Word question files round-trip full Vietnamese labels and answers

### `exam-platform/tests/docker-build-ownership.test.mjs`

- L5 test: Docker installs dependencies and generates Prisma as node without recursive ownership changes

### `exam-platform/tests/docker-isolation-contract.test.mjs`

- L5 `read`
- L7 test: Exam Platform has independent database services, networks and volumes
- L21 test: Docker images do not contain secrets, private data, or Prototype sources

### `exam-platform/tests/exam-file.test.mjs`

- L5 test: exam file round trip, unique nonce, tamper, wrong kind and key rejection
- L17 test: result container preserves original envelope checksum used by receipt

### `exam-platform/tests/lan-role-policy.test.mjs`

- L5 `check`
- L17 test: ${role}: ${method} ${path}
- L18 test: chair cannot access other campaign or missing campaign
- L22 test: unknown routes/methods denied for every role
- L25 test: all registered LAN operations covered by policy or explicitly retired/public

### `exam-platform/tests/lan-role-ui.test.mjs`

- L8 test: LAN UI has ${role} entry and canonical route
- L16 test: LAN lobby exposes room cards and role entry; invalid nested paths are not login routes
- L23 test: Admin workspace is technical only; no legacy import or result controls
- L31 `renderNavigation`
- L35 test: Khảo thí downloads .key ciphertext envelope; LAN accepts .key and server still authenticates envelope
- L43 test: Prisma Studio commands keep ports and disable browser auto-open
- L49 test: role badge uses verified server identity; mismatched cached role or code cannot restore
- L57 `restoreLanSession`
- L63 test: runtime health exposes revision and UI assets use matching cache-busting version

### `exam-platform/tests/mcmix-pro-format.test.mjs`

- L9 `esc`
- L14 `customWord`
- L39 test: McMIX-Pro imports per-question C/D, inline A option and <br> separator without technical question IDs
- L69 test: McMIX-Pro correct answer preference: underline before A tag, colors then default A
- L103 test: McMIX-Pro can read A/B/C/D on one paragraph, and validates missing C/D
- L124 test: generated Word uses McMIX-Pro C and D for every question and roundtrips mixed levels
- L162 test: McMIX-Pro without file subject can use subject selected in the import UI
- L201 test: legacy labeled Word remains readable with or without the former lecturer line

### `exam-platform/tests/official-word-header.test.mjs`

- L29 `extract`
- L31 test: public Word defaults to UHS / VNU-HCM, omits list count, and shows correct subject start/end times

### `exam-platform/tests/page-routes.test.mjs`

- L11 `pages`
- L18 test: each existing page has a canonical URL and only known paths match
- L42 test: initial canonical URL replaces, navigation pushes, history traversal never pushes
- L65 test: LAN role and attempt readiness constrain direct links and back/forward
- L73 test: shared routing module is explicitly public; LAN logo uses the same emblem as Office

### `exam-platform/tests/process-cleanup.mjs`

- L8 `stopServer`
- L15 `finish`
- L25 `onClose`
- L26 `onError`
- L51 `stopTestServersAndRemoveTemp`

### `exam-platform/tests/question-import-startup.test.mjs`

- L11 test: question import startup resets local review without reading or deleting shared staging
- L13 `loadQuestionImportStage`

### `exam-platform/tests/request-limits.test.mjs`

- L7 test: request budget caps bursts, resets at the boundary, isolates clients and bounds memory
- L26 test: file limiter ignores forged proxies, protects uploads and leaves heartbeat/answer/polling unaffected
- L63 test: current campaign ZIP/key and chair import routes use the same bounded file budget

### `exam-platform/tests/room-pins.test.mjs`

- L6 `fixture`
- L10 `work`
- L14 test: same student across rooms verifies once per request, bounded parallelism
- L15 test: new PIN generated once, shared across ca, stable ordering
- L16 test: bad hash aborts without changing any student or leaving KDF jobs active
- L17 test: legacy hash preserved for package but cannot issue Excel PIN if previously published
- L18 test: changed hash is verified again even within same request
- L19 test: fast ZIP preserves exact content and interoperates with default ZIP reader
- L21 test: ZIP reader rejects corrupted CRC and declared-size abuse for every office format

### `exam-platform/tests/uhs-visual-identity.test.mjs`

- L8 `read`
- L11 test: UHS visual identity stays local and keeps the ${app} authentication contract

### `exam-platform/thi/io.mjs`

- L1 `readJson`
- L19 `respond`
- L27 `fail`

### `exam-platform/thi/postgres-runtime.mjs`

- L71 `refreshState`
- L77 `selectRoom`
- L89 `save`
- L100 `sessionHash`
- L103 `studentLogin`
- L104 `isLoginActive`
- L118 `orderFor`
- L122 `digest`
- L129 `arrangedQuestions`
- L136 `digest`
- L144 `text`
- L148 `error`
- L149 `fullPin`
- L150 `now`
- L151 `authHeader`
- L154 `sessionFor`
- L159 `asAdmin`
- L173 `asRoomStaff`
- L196 `asUser`
- L226 `asUserOrAdmin`
- L232 `authorizeLanRoute`
- L238 `ensureBundle`
- L239 `persist`
- L240 `persistStudent`
- L244 `resultFor`
- L246 `event`
- L248 `deadlineFor`
- L256 `isPast`
- L260 `finishExpired`
- L275 `touchStudent`
- L327 `studentMetrics`
- L358 `monitorData`
- L360 `count`
- L385 `currentStatus`
- L400 `publicRoom`
- L425 `ensureAttempt`
- L450 `getAttempt`
- L482 `buildResult`
- L532 `importBundle`
- L601 `onlyRuntimeIdentity`
- L666 `ensureRoleAccounts`
- L742 `decodeBatchPackage`
- L779 `verifyReceipt`
- L802 `handle`
- L865 `configuredRooms`
- L1269 `setBatchTiming`
- L2130 `socketAdmin`
- L2132 `socketIdentity`
- L2169 `tick`
- L2175 `hasBundle`
- L2176 `closeStore`
- L2177 `checkDatabase`
- L2178 `dispatch`

### `exam-platform/thi/public/app.js`

- L3 `el`
- L17 `lanRoute`
- L19 `roomHeader`
- L20 `saveLanSession`
- L25 `readLanSession`
- L43 `newestFirst`
- L56 `notice`
- L64 `hideQaToast`
- L67 `showQaToastIfNeeded`
- L101 `lanConfirm`
- L123 `finish`
- L141 `loading`
- L146 `closeNav`
- L155 `on`
- L176 `adminToken`
- L181 `connectAdminSocket`
- L229 `connectStudentSocket`
- L266 `lanAccess`
- L300 `api`
- L340 `download`
- L349 `fileToBase64`
- L356 `downloadBase64Excel`
- L369 `downloadExam`
- L381 `readSelectedFile`
- L391 `date`
- L404 `formatStatus`
- L414 `integer`
- L415 `countdown`
- L425 `studentVisibility`
- L427 `syncStudentTiming`
- L434 `updateExamClock`
- L468 `renderNavigation`
- L504 `refreshLanView`
- L516 `showView`
- L563 `enterAuthenticatedRole`
- L605 `resetAuthentication`
- L732 `refreshAdminStatus`
- L745 `renderRoom`
- L777 `allStudents`
- L831 `refreshRoom`
- L873 `recordNavigation`
- L890 `loadStudentEntry`
- L906 `showStudentQuestion`
- L937 `renderQuestionMap`
- L951 `renderAttempt`
- L1266 `sendQuickIncident`
- L1287 `submitIncident`
- L1299 `incidentLabel`
- L1303 `incidentBadge`
- L1305 `refreshStudentIncidents`
- L1318 `fetchIncidents`
- L1328 `fetchIncidentData`
- L1352 `focus`
- L1380 `refreshIncidentBadge`
- L1384 `renderIncidentBoard`
- L1388 `count`
- L1399 `refreshIncidents`
- L1405 `eventDetails`
- L1416 `closeIncidentDetail`
- L1424 `openIncidentDetail`
- L1524 `updateIncident`
- L1542 `refreshAuditLog`
- L1624 `renderIssuedCredentials`
- L1629 `renderPendingPackages`
- L1658 `previewChairPackages`
- L1708 `checkServer`
- L1755 `pollStudentHeartbeat`
- L1902 `renderIncidentStudentOptions`
- L1908 `renderIncidentStudentInfo`
- L1926 `restoreLanSession`
- L1991 `configureLanEntry`

### `exam-platform/thi/public/index.html`

- L39 UI `lan-entry`
- L69 UI `room-login`
- L94 UI `sidebar`
- L99 UI `role-nav`
- L102 UI `sidebar-scrim`
- L115 UI `refresh`
- L118 UI `switch-role`
- L130 UI `load-attempt`
- L145 UI `student-incident-form`
- L158 UI `student-report-submit`
- L186 UI `exam-report-incident`
- L187 UI `submit-exam`
- L202 UI `incidents-refresh`
- L209 UI `incident-inline`
- L223 UI `room-start`
- L243 UI `extend-form`
- L259 UI `incident-form`
- L313 UI `extend-room-form`
- L323 UI `force-stop`
- L340 UI `register-campaign-key`
- L357 UI `incident-detail-dialog`
- L361 UI `incident-detail-close`
- L377 UI `lan-import-preview`
- L379 UI `lan-import-cancel`
- L383 UI `lan-import-confirm`
- L386 UI `lan-student-detail`
- L394 UI `lan-student-release`

### `exam-platform/thi/role-policy.mjs`

- L3 `set`
- L17 `lanRouteAllowed`

### `exam-platform/thi/secure.mjs`

- L10 `createId`
- L11 `cryptoRandomId`
- L14 `makePin`
- L15 `pinHash`
- L19 `verifyPin`
- L33 `isToken`
- L39 `secretKey`
- L48 `seal`
- L64 `unseal`
- L89 `digestEnvelope`

### `exam-platform/thi/student-exam-domain.mjs`

- L2 `bad`
- L3 `versionedAnswer`
- L20 `canReadSubmission`
- L23 `submittedResult`

### `exam-platform/ui/components.js`

- L2 `escapeHtml`
- L10 `bar`
- L15 `allocationStatus`
- L31 `mountActionBar`
- L36 `measure`
- L52 `initializeUi`
- L94 `mountSearchableSelect`
- L135 `normalize`
- L142 `labelForValue`
- L143 `refresh`
- L154 `highlight`
- L169 `render`
- L204 `open`
- L212 `close`
- L220 `choose`
- L284 `mountSplitter`
- L307 `apply`
- L348 `stop`

### `exam-platform/ui/local-date.js`

- L2 `displaySchoolDate`
- L8 `parseSchoolDate`
- L27 `syncLocalDates`
- L68 `update`

### `exam-platform/ui/page-routes.js`

- L31 `roomSlug`
- L41 `lanRouteForPath`
- L63 `pathForLanRole`
- L73 `viewForPath`
- L80 `pathForView`
- L85 `syncPagePath`
- L97 `lanViewForRole`
- L106 `verifiedLanActor`
- L115 `lanRoleBadge`

### `exam-platform/ui/question-policy.js`

- L2 `normalizeWording`
- L8 `wordingSignature`
- L13 `words`
- L15 `overlap`
- L21 `choiceWords`
- L24 `createQuestionMatcher`
- L39 `match`
- L40 `isOther`
- L80 `similarQuestion`

### `exam-platform/ui/question-tree.js`

- L7 `keyOf`
- L10 `indexQuestionBank`
- L46 `QuestionTree`
- L87 `make`
- L216 `mountBankExplorer`
- L250 `showQuestionPreview`

### `scripts/dev-tabs.mjs`

- L22 `strip`
- L23 `trimLine`
- L24 `append`
- L25 `connectOutput`
- L33 `launch`
- L46 `killTree`
- L52 `stopService`
- L53 `formatAge`
- L55 `scheduleRender`
- L56 `colorState`
- L57 `render`
- L76 `httpCheck`
- L84 `refreshStatus`
- L90 `shutdown`

### `scripts/dev.mjs`

- L6 `terminate`
- L7 `stop`

### `scripts/service-plan.mjs`

- L9 `servicePlan`
- L14 `npmCommand`

### `tests/repository-contract.test.mjs`

- L10 test: only Exam Platform; every root npm alias points to an existing script
- L21 test: both launchers target the supported PostgreSQL runtime
- L28 test: one root workflow with real role, browser, load and delivery gates
- L36 test: all/dev/studio have exactly 4/2/2 services; canonical scripts are independent
- L43 test: every legacy test file classified exactly once; shared suites deduplicated and cross excluded from single-app runs
- L61 test: real runner preserves random isolated DB safety and scoped migration steps

## 5. Inventory file toàn repository

Bao gồm file ẩn GitHub, tài liệu, source, mẫu, test. Không liệt kê dependency đã cài; generated docs ở cuối.

| File | Byte | Dòng text |
|---|---:|---:|
| `.github/workflows/exam-platform-ci.yml` | 4951 | 118 |
| `.gitignore` | 422 | 28 |
| `HuongDanCaiDat.txt` | 1742 | 35 |
| `README.md` | 8013 | 105 |
| `exam-platform/.dockerignore` | 409 | 31 |
| `exam-platform/.gitignore` | 451 | 26 |
| `exam-platform/AUDIT_BASELINE_20261209.md` | 14524 | 120 |
| `exam-platform/HANDOFF_KEY_05.md` | 8364 | 54 |
| `exam-platform/HuongDanCaiDat.txt` | 4910 | 97 |
| `exam-platform/README.md` | 2881 | 32 |
| `exam-platform/SRS_AS_BUILT.md` | 98260 | 1559 |
| `exam-platform/TRANSFER_PERFORMANCE_07.md` | 4309 | 37 |
| `exam-platform/compose.yaml` | 253 | 6 |
| `exam-platform/examples/HuongDanSuDung.txt` | 8791 | 150 |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH01_Muc1.docx` | 3767 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH01_Muc2.docx` | 3875 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH01_Muc3.docx` | 4888 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH01_Muc4.docx` | 4156 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH01_Muc5.docx` | 4952 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH01_Muc6.docx` | 5478 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH02_Muc1.docx` | 3381 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH02_Muc2.docx` | 3639 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH02_Muc3.docx` | 4685 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH02_Muc4.docx` | 4850 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH02_Muc5.docx` | 4640 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH02_Muc6.docx` | 5523 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH03_Muc1.docx` | 3806 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH03_Muc2.docx` | 3644 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH03_Muc3.docx` | 4056 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH03_Muc4.docx` | 4645 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH03_Muc5.docx` | 5232 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH03_Muc6.docx` | 5146 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH04_Muc1.docx` | 3666 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH04_Muc2.docx` | 3619 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH04_Muc3.docx` | 4051 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH04_Muc4.docx` | 4142 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH04_Muc5.docx` | 5242 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH04_Muc6.docx` | 4823 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH05_Muc1.docx` | 3577 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH05_Muc2.docx` | 3946 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH05_Muc3.docx` | 4534 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH05_Muc4.docx` | 4194 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH05_Muc5.docx` | 4958 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CNPM301/CNPM301_CH05_Muc6.docx` | 4915 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH01_Muc1.docx` | 3635 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH01_Muc2.docx` | 3712 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH01_Muc3.docx` | 4562 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH01_Muc4.docx` | 4544 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH01_Muc5.docx` | 5063 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH01_Muc6.docx` | 4991 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH02_Muc1.docx` | 3383 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH02_Muc2.docx` | 3891 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH02_Muc3.docx` | 4482 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH02_Muc4.docx` | 4011 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH02_Muc5.docx` | 4705 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH02_Muc6.docx` | 4838 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH03_Muc1.docx` | 3294 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH03_Muc2.docx` | 3542 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH03_Muc3.docx` | 4204 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH03_Muc4.docx` | 4327 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH03_Muc5.docx` | 4511 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH03_Muc6.docx` | 4900 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH04_Muc1.docx` | 3588 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH04_Muc2.docx` | 3559 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH04_Muc3.docx` | 4320 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH04_Muc4.docx` | 4371 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH04_Muc5.docx` | 4468 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH04_Muc6.docx` | 5254 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH05_Muc1.docx` | 3723 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH05_Muc2.docx` | 3652 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH05_Muc3.docx` | 4549 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH05_Muc4.docx` | 4448 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH05_Muc5.docx` | 4663 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CSDL201/CSDL201_CH05_Muc6.docx` | 4761 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH01_Muc1.docx` | 3364 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH01_Muc2.docx` | 3858 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH01_Muc3.docx` | 4278 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH01_Muc4.docx` | 4584 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH01_Muc5.docx` | 5082 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH01_Muc6.docx` | 5496 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH02_Muc1.docx` | 3161 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH02_Muc2.docx` | 3718 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH02_Muc3.docx` | 3864 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH02_Muc4.docx` | 3931 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH02_Muc5.docx` | 4386 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH02_Muc6.docx` | 4986 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH03_Muc1.docx` | 3457 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH03_Muc2.docx` | 3696 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH03_Muc3.docx` | 4582 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH03_Muc4.docx` | 4211 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH03_Muc5.docx` | 4430 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH03_Muc6.docx` | 5502 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH04_Muc1.docx` | 3948 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH04_Muc2.docx` | 4033 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH04_Muc3.docx` | 4714 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH04_Muc4.docx` | 4287 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH04_Muc5.docx` | 4500 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH04_Muc6.docx` | 5043 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH05_Muc1.docx` | 3809 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH05_Muc2.docx` | 3488 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH05_Muc3.docx` | 4597 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH05_Muc4.docx` | 4416 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH05_Muc5.docx` | 4761 | binary |
| `exam-platform/examples/Mock Data/CauHoi/CTDL201/CTDL201_CH05_Muc6.docx` | 5499 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH01_Muc1.docx` | 3520 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH01_Muc2.docx` | 3550 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH01_Muc3.docx` | 4541 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH01_Muc4.docx` | 4362 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH01_Muc5.docx` | 4422 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH01_Muc6.docx` | 4630 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH02_Muc1.docx` | 3697 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH02_Muc2.docx` | 3786 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH02_Muc3.docx` | 4181 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH02_Muc4.docx` | 4725 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH02_Muc5.docx` | 5272 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH02_Muc6.docx` | 4725 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH03_Muc1.docx` | 3435 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH03_Muc2.docx` | 3618 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH03_Muc3.docx` | 3952 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH03_Muc4.docx` | 4209 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH03_Muc5.docx` | 5113 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH03_Muc6.docx` | 5154 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH04_Muc1.docx` | 3447 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH04_Muc2.docx` | 3683 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH04_Muc3.docx` | 4101 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH04_Muc4.docx` | 4836 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH04_Muc5.docx` | 4749 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH04_Muc6.docx` | 4848 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH05_Muc1.docx` | 3612 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH05_Muc2.docx` | 3900 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH05_Muc3.docx` | 4013 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH05_Muc4.docx` | 4311 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH05_Muc5.docx` | 4546 | binary |
| `exam-platform/examples/Mock Data/CauHoi/LTP101/LTP101_CH05_Muc6.docx` | 5513 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH01_Muc1.docx` | 3350 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH01_Muc2.docx` | 3868 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH01_Muc3.docx` | 4313 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH01_Muc4.docx` | 4811 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH01_Muc5.docx` | 4628 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH01_Muc6.docx` | 5184 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH02_Muc1.docx` | 3519 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH02_Muc2.docx` | 3522 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH02_Muc3.docx` | 4649 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH02_Muc4.docx` | 4668 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH02_Muc5.docx` | 4836 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH02_Muc6.docx` | 5255 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH03_Muc1.docx` | 3677 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH03_Muc2.docx` | 3947 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH03_Muc3.docx` | 4528 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH03_Muc4.docx` | 4262 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH03_Muc5.docx` | 4766 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH03_Muc6.docx` | 5333 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH04_Muc1.docx` | 3567 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH04_Muc2.docx` | 3835 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH04_Muc3.docx` | 4219 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH04_Muc4.docx` | 4661 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH04_Muc5.docx` | 4458 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH04_Muc6.docx` | 5344 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH05_Muc1.docx` | 3746 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH05_Muc2.docx` | 3744 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH05_Muc3.docx` | 4126 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH05_Muc4.docx` | 4705 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH05_Muc5.docx` | 4900 | binary |
| `exam-platform/examples/Mock Data/CauHoi/MMT301/MMT301_CH05_Muc6.docx` | 4840 | binary |
| `exam-platform/examples/Mock Data/DanhSach/GiamThi_01Phong.xlsx` | 3911 | binary |
| `exam-platform/examples/Mock Data/DanhSach/GiamThi_03Phong.xlsx` | 4105 | binary |
| `exam-platform/examples/Mock Data/DanhSach/GiamThi_05Phong.xlsx` | 4309 | binary |
| `exam-platform/examples/Mock Data/DanhSach/SinhVien_01Phong.xlsx` | 5197 | binary |
| `exam-platform/examples/Mock Data/DanhSach/SinhVien_03Phong.xlsx` | 7670 | binary |
| `exam-platform/examples/Mock Data/DanhSach/SinhVien_05Phong.xlsx` | 10821 | binary |
| `exam-platform/examples/Mock Data/KiemTraDuLieu.txt` | 1438 | 21 |
| `exam-platform/examples/Mock Data/MaTran/MaTran_CNPM301.xlsx` | 4654 | binary |
| `exam-platform/examples/Mock Data/MaTran/MaTran_CSDL201.xlsx` | 4659 | binary |
| `exam-platform/examples/Mock Data/MaTran/MaTran_CTDL201.xlsx` | 4689 | binary |
| `exam-platform/examples/Mock Data/MaTran/MaTran_LTP101.xlsx` | 4654 | binary |
| `exam-platform/examples/Mock Data/MaTran/MaTran_MMT301.xlsx` | 4646 | binary |
| `exam-platform/examples/Mock Data/MonHoc_CDR.xlsx` | 4645 | binary |
| `exam-platform/examples/Mock Data/PhanBoCauHoi.xlsx` | 5258 | binary |
| `exam-platform/examples/Mock Data/PhanBoMaTran.xlsx` | 3503 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/GiamThi_Phong1.xlsx` | 5194 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/GiamThi_Phong2.xlsx` | 5192 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/GiamThi_Phong3.xlsx` | 5202 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/GiamThi_Phong4.xlsx` | 5195 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/GiamThi_Phong5.xlsx` | 5191 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/SinhVien_Phong1.xlsx` | 8246 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/SinhVien_Phong2.xlsx` | 8259 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/SinhVien_Phong3.xlsx` | 8277 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/SinhVien_Phong4.xlsx` | 8276 | binary |
| `exam-platform/examples/Mock Data/SinhVien_GiamThi/SinhVien_Phong5.xlsx` | 8247 | binary |
| `exam-platform/examples/Mẫu Tài liệu/01_NapMonHoc.xlsx` | 3935 | binary |
| `exam-platform/examples/Mẫu Tài liệu/02_NapCauHoi_McMIX.docx` | 1478 | binary |
| `exam-platform/examples/Mẫu Tài liệu/03_NapMaTran.xlsx` | 4069 | binary |
| `exam-platform/examples/Mẫu Tài liệu/04_NapDanhSachSinhVien.xlsx` | 4039 | binary |
| `exam-platform/examples/Mẫu Tài liệu/05_NapDanhSachGiamThi.xlsx` | 3962 | binary |
| `exam-platform/examples/Mẫu Tài liệu/07_DanhSachDuThiCongKhai.docx` | 3922 | binary |
| `exam-platform/examples/Mẫu Tài liệu/09_KetQuaCongKhai.docx` | 4472 | binary |
| `exam-platform/frontend/app/globals.css` | 1757 | 62 |
| `exam-platform/frontend/app/lan/page.tsx` | 375 | 8 |
| `exam-platform/frontend/app/layout.tsx` | 429 | 14 |
| `exam-platform/frontend/app/office/page.tsx` | 56787 | 1637 |
| `exam-platform/frontend/app/page.tsx` | 1666 | 54 |
| `exam-platform/frontend/app/student/page.tsx` | 21907 | 590 |
| `exam-platform/frontend/components/common.tsx` | 7481 | 282 |
| `exam-platform/frontend/components/imports.tsx` | 10797 | 352 |
| `exam-platform/frontend/lib/api.ts` | 6965 | 218 |
| `exam-platform/frontend/lib/office.ts` | 2670 | 129 |
| `exam-platform/frontend/next-env.d.ts` | 295 | 7 |
| `exam-platform/frontend/next.config.ts` | 362 | 5 |
| `exam-platform/frontend/package-lock.json` | 65162 | 1966 |
| `exam-platform/frontend/package.json` | 637 | 30 |
| `exam-platform/frontend/postcss.config.mjs` | 55 | 1 |
| `exam-platform/frontend/tsconfig.json` | 687 | 37 |
| `exam-platform/khao-thi/.env.example` | 315 | 6 |
| `exam-platform/khao-thi/.gitignore` | 114 | 8 |
| `exam-platform/khao-thi/README.md` | 238 | 3 |
| `exam-platform/khao-thi/campaign-export.mjs` | 3499 | 67 |
| `exam-platform/khao-thi/campaign-model.mjs` | 4918 | 63 |
| `exam-platform/khao-thi/io.mjs` | 914 | 17 |
| `exam-platform/khao-thi/office-auth.mjs` | 1047 | 27 |
| `exam-platform/khao-thi/office-word.mjs` | 15588 | 397 |
| `exam-platform/khao-thi/official-word.mjs` | 9901 | 275 |
| `exam-platform/khao-thi/package.json` | 655 | 19 |
| `exam-platform/khao-thi/postgres-runtime.mjs` | 148299 | 4071 |
| `exam-platform/khao-thi/public/app.js` | 238704 | 6119 |
| `exam-platform/khao-thi/public/favicon.svg` | 754 | 8 |
| `exam-platform/khao-thi/public/icons.svg` | 3127 | 26 |
| `exam-platform/khao-thi/public/index.html` | 69871 | 957 |
| `exam-platform/khao-thi/public/styles.css` | 50185 | 478 |
| `exam-platform/khao-thi/receipt-recovery.mjs` | 2403 | 84 |
| `exam-platform/khao-thi/report-subjects.mjs` | 1574 | 42 |
| `exam-platform/khao-thi/room-pins.mjs` | 3159 | 52 |
| `exam-platform/khao-thi/score-versions.mjs` | 2853 | 82 |
| `exam-platform/khao-thi/secure.mjs` | 2808 | 47 |
| `exam-platform/khao-thi/store.mjs` | 2650 | 86 |
| `exam-platform/khao-thi/subject-xlsx.mjs` | 11289 | 256 |
| `exam-platform/package-lock.json` | 35021 | 1391 |
| `exam-platform/package.json` | 5238 | 86 |
| `exam-platform/postgres/.env.example` | 642 | 8 |
| `exam-platform/postgres/.gitignore` | 137 | 9 |
| `exam-platform/postgres/Dockerfile` | 1705 | 32 |
| `exam-platform/postgres/api-contracts.mjs` | 4931 | 152 |
| `exam-platform/postgres/archive-policy.mjs` | 3403 | 98 |
| `exam-platform/postgres/auth-session.mjs` | 4300 | 129 |
| `exam-platform/postgres/campaign-subject-codec.mjs` | 2748 | 77 |
| `exam-platform/postgres/client.mjs` | 871 | 22 |
| `exam-platform/postgres/compose.yaml` | 3194 | 101 |
| `exam-platform/postgres/db-integrity-contract.mjs` | 4600 | 36 |
| `exam-platform/postgres/db-integrity.mjs` | 1765 | 30 |
| `exam-platform/postgres/db-operations.mjs` | 10386 | 307 |
| `exam-platform/postgres/db-readiness.mjs` | 966 | 34 |
| `exam-platform/postgres/dispatch-service.ts` | 3337 | 102 |
| `exam-platform/postgres/evidence-storage.mjs` | 2797 | 68 |
| `exam-platform/postgres/frontend-static.mjs` | 5985 | 164 |
| `exam-platform/postgres/inspect-db.mjs` | 1136 | 20 |
| `exam-platform/postgres/integration/auth.unit.cjs` | 650 | 1 |
| `exam-platform/postgres/integration/browser-smoke.mjs` | 10040 | 262 |
| `exam-platform/postgres/integration/contracts.http.cjs` | 1798 | 46 |
| `exam-platform/postgres/integration/exchange-roles.mjs` | 5516 | 49 |
| `exam-platform/postgres/integration/flow.mjs` | 31752 | 233 |
| `exam-platform/postgres/integration/lan-role-browser.mjs` | 3635 | 43 |
| `exam-platform/postgres/integration/lan-roles.mjs` | 6122 | 51 |
| `exam-platform/postgres/integration/next-browser.mjs` | 5285 | 131 |
| `exam-platform/postgres/integration/scoped-app.mjs` | 5055 | 45 |
| `exam-platform/postgres/integration/server-ready.mjs` | 2202 | 65 |
| `exam-platform/postgres/jest.config.cjs` | 138 | 6 |
| `exam-platform/postgres/jest.http.config.cjs` | 138 | 6 |
| `exam-platform/postgres/khao-thi/migrations/20261127000000_initial/migration.sql` | 3604 | 17 |
| `exam-platform/postgres/khao-thi/migrations/20261127010000_auth_sessions/migration.sql` | 391 | 11 |
| `exam-platform/postgres/khao-thi/migrations/20261127020000_evidence_files/migration.sql` | 155 | 5 |
| `exam-platform/postgres/khao-thi/migrations/20261202000000_store_revision_indexes/migration.sql` | 4013 | 38 |
| `exam-platform/postgres/khao-thi/migrations/20261203000000_assignment_integrity_score_versions/migration.sql` | 1913 | 25 |
| `exam-platform/postgres/khao-thi/migrations/20261203010000_campaign_subject_schedule/migration.sql` | 3954 | 43 |
| `exam-platform/postgres/khao-thi/migrations/migration_lock.toml` | 25 | 1 |
| `exam-platform/postgres/khao-thi/prisma.config.ts` | 449 | 9 |
| `exam-platform/postgres/khao-thi/schema.prisma` | 5883 | 227 |
| `exam-platform/postgres/lan-codec.mjs` | 9866 | 330 |
| `exam-platform/postgres/launch.mjs` | 2490 | 74 |
| `exam-platform/postgres/load/docker-command.mjs` | 2724 | 90 |
| `exam-platform/postgres/load/exam.js` | 2471 | 79 |
| `exam-platform/postgres/load/fixture-contract.mjs` | 2444 | 59 |
| `exam-platform/postgres/load/fixture.mjs` | 6446 | 201 |
| `exam-platform/postgres/load/isolated-exam.js` | 4243 | 141 |
| `exam-platform/postgres/load/isolated.compose.yaml` | 3667 | 94 |
| `exam-platform/postgres/load/run-isolated.mjs` | 6534 | 232 |
| `exam-platform/postgres/load/smoke.js` | 597 | 23 |
| `exam-platform/postgres/multi-room-store.mjs` | 17451 | 399 |
| `exam-platform/postgres/office-codec.mjs` | 6984 | 246 |
| `exam-platform/postgres/package-lock.json` | 316556 | 8658 |
| `exam-platform/postgres/package.json` | 3212 | 75 |
| `exam-platform/postgres/passwords.mjs` | 1864 | 58 |
| `exam-platform/postgres/persistent-auth.mjs` | 3334 | 96 |
| `exam-platform/postgres/rehearse-upgrade.mjs` | 7689 | 277 |
| `exam-platform/postgres/routes.mjs` | 3443 | 35 |
| `exam-platform/postgres/run-real-tests.mjs` | 14409 | 385 |
| `exam-platform/postgres/seed-office-admin.mjs` | 2550 | 63 |
| `exam-platform/postgres/setup-env.mjs` | 869 | 12 |
| `exam-platform/postgres/simulate-lan.mjs` | 10173 | 305 |
| `exam-platform/postgres/start.mjs` | 9837 | 320 |
| `exam-platform/postgres/stores.mjs` | 7887 | 249 |
| `exam-platform/postgres/tables.mjs` | 7940 | 239 |
| `exam-platform/postgres/tests/attempt-detail.test.mjs` | 2918 | 91 |
| `exam-platform/postgres/tests/auth-session.test.mjs` | 1587 | 8 |
| `exam-platform/postgres/tests/campaign-calendar.test.mjs` | 6000 | 205 |
| `exam-platform/postgres/tests/campaign-export-http.test.mjs` | 14584 | 114 |
| `exam-platform/postgres/tests/compatibility.test.mjs` | 5057 | 87 |
| `exam-platform/postgres/tests/cutover-contract.test.mjs` | 1663 | 47 |
| `exam-platform/postgres/tests/db-integrity.test.mjs` | 1117 | 31 |
| `exam-platform/postgres/tests/docker-command.test.mjs` | 1972 | 66 |
| `exam-platform/postgres/tests/evidence-storage.test.mjs` | 2285 | 69 |
| `exam-platform/postgres/tests/fixtures/lan-contract.fixture.mjs` | 39531 | 282 |
| `exam-platform/postgres/tests/frontend-static.test.mjs` | 3229 | 89 |
| `exam-platform/postgres/tests/isolated-load.test.mjs` | 4287 | 132 |
| `exam-platform/postgres/tests/next-static.test.mjs` | 3316 | 89 |
| `exam-platform/postgres/tests/paper-campaign-filter.test.mjs` | 4282 | 126 |
| `exam-platform/postgres/tests/paper-editor-followup.test.mjs` | 4328 | 132 |
| `exam-platform/postgres/tests/persistent-auth.test.mjs` | 3401 | 93 |
| `exam-platform/postgres/tests/receipt-recovery.test.mjs` | 2163 | 72 |
| `exam-platform/postgres/tests/report-subjects.test.mjs` | 2562 | 96 |
| `exam-platform/postgres/tests/repository.test.mjs` | 7424 | 234 |
| `exam-platform/postgres/tests/revision-cache.test.mjs` | 10552 | 307 |
| `exam-platform/postgres/tests/room-section-ui.test.mjs` | 10112 | 313 |
| `exam-platform/postgres/tests/server-ready.test.mjs` | 1818 | 56 |
| `exam-platform/postgres/tests/student-delta.test.mjs` | 3014 | 89 |
| `exam-platform/postgres/tests/student-exam-domain.test.mjs` | 6695 | 223 |
| `exam-platform/postgres/tests/ui-qa-policy.test.mjs` | 3181 | 88 |
| `exam-platform/postgres/thi/migrations/20261127000000_initial/migration.sql` | 1024 | 7 |
| `exam-platform/postgres/thi/migrations/20261127010000_auth_sessions/migration.sql` | 391 | 11 |
| `exam-platform/postgres/thi/migrations/20261127020000_evidence_files/migration.sql` | 155 | 5 |
| `exam-platform/postgres/thi/migrations/20261202000000_store_revision_indexes/migration.sql` | 2438 | 26 |
| `exam-platform/postgres/thi/migrations/20261202010000_normalize_attempt_answers/migration.sql` | 1247 | 18 |
| `exam-platform/postgres/thi/migrations/20261203000000_answer_versions_presence/migration.sql` | 2822 | 24 |
| `exam-platform/postgres/thi/migrations/20261203020000_student_delta_transaction/migration.sql` | 3280 | 45 |
| `exam-platform/postgres/thi/migrations/20261206000000_session_campaign_scope/migration.sql` | 130 | 2 |
| `exam-platform/postgres/thi/migrations/migration_lock.toml` | 25 | 1 |
| `exam-platform/postgres/thi/prisma.config.ts` | 444 | 9 |
| `exam-platform/postgres/thi/schema.prisma` | 2962 | 132 |
| `exam-platform/postgres/tsconfig.backend.json` | 255 | 12 |
| `exam-platform/postgres/wait-for-db.mjs` | 949 | 31 |
| `exam-platform/scripts/benchmark-transfer.mjs` | 1759 | 15 |
| `exam-platform/scripts/demo-office.mjs` | 5037 | 158 |
| `exam-platform/scripts/faculty-7500-fixtures.mjs` | 30369 | 530 |
| `exam-platform/scripts/generate-faculty-7500.mjs` | 3611 | 128 |
| `exam-platform/scripts/generate-operations-examples.mjs` | 5124 | 209 |
| `exam-platform/scripts/generate-templates.mjs` | 1835 | 55 |
| `exam-platform/scripts/generate-varied-examples.mjs` | 10718 | 269 |
| `exam-platform/scripts/package-delivery.ps1` | 6126 | 83 |
| `exam-platform/scripts/run-bounded.mjs` | 321 | 12 |
| `exam-platform/scripts/run-tests.mjs` | 2312 | 24 |
| `exam-platform/scripts/seed-examples.mjs` | 13973 | 398 |
| `exam-platform/scripts/seed-faculty-7500.mjs` | 13581 | 367 |
| `exam-platform/scripts/seed-historical-exams.mjs` | 9395 | 270 |
| `exam-platform/scripts/seed-operations-examples.mjs` | 9624 | 277 |
| `exam-platform/scripts/setup-env.mjs` | 1570 | 43 |
| `exam-platform/scripts/test-plan.mjs` | 3823 | 41 |
| `exam-platform/scripts/transfer.mjs` | 5003 | 151 |
| `exam-platform/shared/attempt-detail.mjs` | 5758 | 157 |
| `exam-platform/shared/campaign-handoff.mjs` | 3298 | 38 |
| `exam-platform/shared/exam-file.mjs` | 2510 | 62 |
| `exam-platform/shared/exam-media.mjs` | 1837 | 42 |
| `exam-platform/shared/exchange-xlsx.mjs` | 1718 | 49 |
| `exam-platform/shared/login-throttle.mjs` | 1034 | 41 |
| `exam-platform/shared/office-xlsx.mjs` | 15236 | 343 |
| `exam-platform/shared/request-limits.mjs` | 3253 | 97 |
| `exam-platform/shared/ui-static.mjs` | 2055 | 50 |
| `exam-platform/tests/campaign-export.test.mjs` | 5435 | 26 |
| `exam-platform/tests/campaign-handoff.test.mjs` | 2869 | 13 |
| `exam-platform/tests/campaign-office-migration.test.mjs` | 3045 | 111 |
| `exam-platform/tests/docker-build-ownership.test.mjs` | 868 | 21 |
| `exam-platform/tests/docker-isolation-contract.test.mjs` | 1396 | 35 |
| `exam-platform/tests/exam-file.test.mjs` | 1710 | 23 |
| `exam-platform/tests/lan-role-policy.test.mjs` | 2761 | 28 |
| `exam-platform/tests/lan-role-ui.test.mjs` | 4888 | 68 |
| `exam-platform/tests/mcmix-pro-format.test.mjs` | 6130 | 220 |
| `exam-platform/tests/official-word-header.test.mjs` | 2250 | 60 |
| `exam-platform/tests/page-routes.test.mjs` | 3317 | 103 |
| `exam-platform/tests/process-cleanup.mjs` | 2734 | 80 |
| `exam-platform/tests/question-import-startup.test.mjs` | 1560 | 43 |
| `exam-platform/tests/request-limits.test.mjs` | 2830 | 74 |
| `exam-platform/tests/room-pins.test.mjs` | 3635 | 27 |
| `exam-platform/tests/uhs-visual-identity.test.mjs` | 2098 | 44 |
| `exam-platform/thi/.env.example` | 368 | 8 |
| `exam-platform/thi/.gitignore` | 114 | 8 |
| `exam-platform/thi/README.md` | 228 | 3 |
| `exam-platform/thi/io.mjs` | 973 | 29 |
| `exam-platform/thi/package.json` | 619 | 19 |
| `exam-platform/thi/postgres-runtime.mjs` | 85357 | 2211 |
| `exam-platform/thi/public/app.js` | 88991 | 2080 |
| `exam-platform/thi/public/favicon.svg` | 754 | 8 |
| `exam-platform/thi/public/icons.svg` | 3127 | 26 |
| `exam-platform/thi/public/index.html` | 28334 | 399 |
| `exam-platform/thi/public/styles.css` | 29880 | 304 |
| `exam-platform/thi/role-policy.mjs` | 1973 | 30 |
| `exam-platform/thi/secure.mjs` | 3025 | 91 |
| `exam-platform/thi/student-exam-domain.mjs` | 2116 | 28 |
| `exam-platform/ui/app-icon.svg` | 437 | 1 |
| `exam-platform/ui/assets/Inter-LICENSE.txt` | 4472 | 92 |
| `exam-platform/ui/assets/InterVariable.woff2` | 352240 | binary |
| `exam-platform/ui/assets/SOURCES.txt` | 453 | 7 |
| `exam-platform/ui/assets/uhs-emblem.png` | 154547 | binary |
| `exam-platform/ui/assets/uhs-wordmark.png` | 1342987 | binary |
| `exam-platform/ui/components.css` | 42284 | 2150 |
| `exam-platform/ui/components.js` | 12984 | 355 |
| `exam-platform/ui/design-system.css` | 146 | 3 |
| `exam-platform/ui/icons.svg` | 3127 | 26 |
| `exam-platform/ui/local-date.js` | 4356 | 116 |
| `exam-platform/ui/page-routes.js` | 4114 | 117 |
| `exam-platform/ui/question-policy.js` | 3097 | 87 |
| `exam-platform/ui/question-tree.js` | 10702 | 259 |
| `exam-platform/ui/tokens.css` | 1003 | 43 |
| `package-lock.json` | 245 | 15 |
| `package.json` | 3525 | 63 |
| `scripts/dev-tabs.mjs` | 7424 | 114 |
| `scripts/dev.mjs` | 1491 | 12 |
| `scripts/service-plan.mjs` | 994 | 17 |
| `scripts/sync-ports.mjs` | 1099 | 19 |
| `tests/repository-contract.test.mjs` | 4794 | 64 |
| `exam-platform/FILE_SYSTEM_MAP.md` | cập nhật cùng bản | — |
| `exam-platform/SOURCE_TRACEABILITY.md` | chính phụ lục này | — |
