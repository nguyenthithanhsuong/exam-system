> **Cập nhật 12/11/2026 — Đề thi nhiều môn, dashboard và quản trị phòng thi**  
> Đọc [đặc tả chức năng](docs/FUNCTIONAL_SPEC.md), [hướng dẫn seed + dọn](docs/SEED_AND_CLEANUP.md), [báo cáo kiểm thử](docs/QA_STATUS_2026-11-12.md) trước khi áp migration và UAT. **Không coi bản thay đổi này là đã được nghiệm thu trên DB thật.**
>
> **Tương thích DB:** Bắt buộc áp migration `20261112020000_paper_owned_by_campaign` và chạy `npm run db:generate` trước khi chạy backend mới. Cột đề thi `campaign_subject_id` được chuyển sang `campaign_id`, giữ liên kết nhiều môn qua `exam_paper_subjects`.
>
> **Kiểm thử kịch bản:** `npm run db:seed:scenarios -- --run-id=demo1112 --offsets=-90,-5,60 --minutes=30` (đặt `ALLOW_EXAM_TEST_SEED=1` trong môi trường test); dọn trước hết bằng `npm run db:cleanup:scenarios -- --run-id=demo1112` (chế độ xem trước).

# Exam System Prototype V3

[![CI](https://github.com/nguyenthithanhsuong/exam-system-prototype/actions/workflows/ci.yml/badge.svg)](https://github.com/nguyenthithanhsuong/exam-system-prototype/actions/workflows/ci.yml)
[![Release](https://github.com/nguyenthithanhsuong/exam-system-prototype/actions/workflows/release.yml/badge.svg)](https://github.com/nguyenthithanhsuong/exam-system-prototype/actions/workflows/release.yml)


A full-stack, local demonstration of a university computer-based examination system (**Hệ thống thi trên máy tính**) for the **Phòng Khảo thí và Đảm bảo chất lượng**.

**Repository:** https://github.com/nguyenthithanhsuong/exam-system-prototype

> **Status:** Prototype / local demonstration. Not suitable for operational, high-stakes examinations or use with real student records. A successful build is not the same as an end-to-end verification. See [SetUP.md](SetUP.md) for installation and first run.

## Overview

The application has three role-specific workflows:

| Role | Main activities |
| --- | --- |
| **Khảo thí (KT)** | Create and manage question banks; import DOCX questions; edit and archive/restore questions; create campaigns; select questions and lock an original paper; assign students, proctors and rooms; view submitted results. |
| **Giám thị (GT)** | View assigned rooms, open/release a paper, and monitor participation, status, saved-answer counts and progress. **Does not receive student answers, answer keys or marks from the intended monitoring API.** |
| **Sinh viên (SV)** | View assigned examinations, wait for release, receive a persistent randomized question/option order, answer and flag questions, autosave, and submit. |

### Implemented prototype features

- **Two MCQ types:** `MCQ_SINGLE` (one correct option) and `MCQ_MULTI` (multiple correct options; exact-match grading, no partial credit).
- **Question management:** manual creation, versioned editing, archive (`ARCHIVED`) and restore (`ACTIVE`) rather than destructive deletion; earlier locked papers keep their pinned question versions.
- **DOCX import:** Word `.docx` file → preview/validation → confirmation → question records in PostgreSQL. Correct answers are detected from **underlined option text**. See [DOCX format](#docx-question-import-format).
- **Exam creation:** campaigns, subject-specific original paper, manual question selection, paper locking, exam session/room setup, student and proctor assignment.
- **Randomized distribution:** the same locked paper is given with a persistent per-student question and option shuffle, rather than choosing an entirely different set of questions per student.
- **Exam delivery:** proctor room opening and release, student waiting room, server-confirmed saves, submission, automatic MCQ grading and results for Khảo thí.
- **Monitoring:** approximately **2.5-second API polling**, not Socket.IO push. Proctor monitoring should expose operational status only.
- **Demo verification:** automated `scripts/smoke-demo.mjs` plus a manual three-role walkthrough.

Features above are **implemented in the supplied V3 source**, but your merged local checkout still needs successful build and live workflow testing before a demonstration.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | NestJS 12, TypeScript, REST API |
| Database | PostgreSQL 16 |
| ORM & Migration | Prisma 7 |
| Authentication | JWT, Argon2 |
| Monorepo | npm Workspaces + Turborepo |
| Development Terminal | Turborepo Interactive TUI |
| Containers | Docker Compose |
| Database Management | pgAdmin 4, Prisma Studio |
| Unit Testing | Jest |
| API Testing | Security, Functional, Smoke and Load Tests |
| CI/CD | GitHub Actions |

The repository uses npm Workspaces for dependency management and
Turborepo for orchestrating development and build tasks.

Turborepo does not replace npm or the existing application frameworks.

## Architecture and repository layout

```text
exam-system-prototype/
├── apps/
│   ├── api/                    # NestJS backend
│   └── web/                    # Next.js frontend
├── docker/
│   └── pgadmin/
├── examples/
├── scripts/
├── .github/
│   └── workflows/             # GitHub Actions CI/CD
├── docker-compose.yml
├── turbo.json                  # Turborepo task configuration
├── package.json                # Root npm scripts/workspaces
├── package-lock.json
├── .env.example
├── README.md
└── SetUP.md
```

The Step 9 schema contains **43 business tables**, including users/roles, faculties/students/lecturers, question banks and versions, campaigns/papers, rooms/registrations, attempts/answers/events, and grading/results. Prisma migrations and PostgreSQL constraints enforce part of the domain model; some cross-table and workflow protections are implemented at the service layer. **Do not confuse the presence of tables with completed business features.**

## Development with Turborepo

This project uses Turborepo to manage the Next.js frontend and NestJS
backend from a single terminal.

### Start development

From the repository root:

```powershell
npm run db:up
npm run dev

### API and local services

| Service | Local address | Notes |
| --- | --- | --- |
| Web | http://localhost:3000 | Next.js |
| API | http://localhost:4000/api | NestJS |
| Health | http://localhost:4000/api/prototype/health | API + database health check |
| PostgreSQL | localhost:5432 | Docker, not a web page |
| pgAdmin | http://localhost:5050 | Only if optional `pgadmin` service is started |
| Prisma Studio | http://localhost:5555 | When `npm run db:studio` is running (default port) |

## DOCX question import format

Import **modern `.docx` files** using a specific paragraph layout. A legacy `.doc` file must first be converted to `.docx`. Each question or answer line must be its **own Word paragraph** (press Enter, not Shift+Enter). Each block must end with the literal paragraph `<end>`.

```text
Câu 1. Thủ đô của Việt Nam là gì?
A. Thành phố Hồ Chí Minh
B. Hà Nội
C. Đà Nẵng
<end>

Câu 2. Những số nào là số nguyên tố?
A. 2
B. 3
C. 4
<end>
```

**Correct answers are designated by actual Word underline formatting**, not by typing underscores or answer markers:

- For **Câu 1**, underline the body text `Hà Nội` → `MCQ_SINGLE`, option B correct.
- For **Câu 2**, underline the body text `2` and `3` → `MCQ_MULTI`, options A and B correct.
- Underline option **body text**, not just the `A.`, `B.`, `C.` labels. One or more underlined runs in the body mark the option as correct.
- No underlined option, missing `<end>`, or a malformed question → preview validation error.

In the Khảo thí interface choose **Import câu hỏi**, select a subject, upload the file, **preview and review** the detected types/correct answers, then **confirm** to persist the questions. Preview alone **does not save questions**. The API routes are `POST /api/prototype/questions/import-docx/preview` and the existing normalized import endpoint `POST /api/prototype/questions/import`.

**Importer boundaries:** up to **4 MB / 100 questions** per file; directly formatted Word underlining is supported, but style-inherited underlines, complex Word tables, images, embedded math, arbitrary McMix Pro documents and general `.doc` files are not fully supported. Use `examples/mau-import-gach-chan.docx` to start.

### Verifying saved questions

Use pgAdmin Query Tool, Prisma Studio, or PostgreSQL CLI. Example SQL:

```sql
SELECT q.id, q.type, q.status, q.current_version,
       v.content, v.options_snapshot
FROM questions AS q
JOIN question_versions AS v
  ON v.question_id = q.id AND v.version = q.current_version
ORDER BY q.created_at DESC
LIMIT 20;
```

`questions` and `question_versions` hold persisted content. The existence of `import_jobs` and other import/audit tables does not guarantee that every V3 import populates those records.

## Local development commands

**All npm commands below are run from the repository root**, not `apps/api`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start FE and BE using Turborepo interactive TUI |
| `npm run dev:web` | Run only the Next.js frontend |
| `npm run dev:api` | Run only the NestJS backend |
| `npm run build` | Build all configured workspaces using Turborepo |
| `npm run build:web` | Build only the frontend |
| `npm run build:api` | Build only the backend |
| `npx turbo run dev --ui=stream` | Start apps with combined terminal logs |
| `npx turbo run dev --filter=web` | Start frontend through Turbo |
| `npx turbo run dev --filter=api` | Start backend through Turbo |
| `npm run check:all` | Run lint, build and the complete test suite |
| `npm run lint` / `npm run lint:fix` | Check code / apply supported fixes |
| `npm run typecheck` | Check TypeScript |
| `npm test` | Run backend unit tests (Jest) |
| `npm run test:e2e` | Run configured NestJS E2E suite (may need starter-test updates) |
| `npm run check` | Prisma validation + lint + build + unit tests |
| `npm run db:up` | Start **PostgreSQL only** |
| `npm run db:down` | Stop Compose services, preserve volumes |
| `npm run db:status` / `npm run db:logs` | Container status / PostgreSQL logs |
| `npm run db:validate` | Validate Prisma schema |
| `npm run db:migrate:status` | Show migration status |
| `npm run db:migrate:deploy` | Apply pending migrations safely |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:seed` | Populate local sample data and demo accounts |
| `npm run db:studio` | Open Prisma database viewer |
| `npm run setup` | Start DB, validate/migrate, generate and seed |
| `npm run clean` | Remove build output and caches; preserve DB |
| `npm run clean:all` | Also remove local dependencies; reinstall afterward |
| `node scripts/smoke-demo.mjs` | **Writes demo data** while testing the API workflow |

To start **pgAdmin as well as PostgreSQL**, use `docker compose up -d` rather than `npm run db:up`; the latter specifically selects the `postgres` service. pgAdmin uses the PostgreSQL credentials configured in `.env`. The pgAdmin web-login credentials are separate.

## Demo users

After seeding a fresh local database with the default `DEMO_PASSWORD=Demo12345!`:

| Role | Username | Password |
| --- | --- | --- |
| Khảo thí | `khaothi` | `Demo12345!` |
| Giám thị | `giamthi` | `Demo12345!` |
| Student 1 | `sv001` | `Demo12345!` |
| Student 2 | `sv002` | `Demo12345!` |

The seed also adds a subject, sample questions and room **A101**. Re-seeding may not replace passwords for users already in the database. These are **demo-only credentials** and must not be reused in production.

## Testing and demo acceptance

1. Verify `npm run lint`, `npm run build`, and `npm test` complete successfully. A passing starter Jest test is **not** proof the exam workflow works.
2. Start the database and applications, then check `GET /api/prototype/health` and the web UI.
3. Run `node scripts/smoke-demo.mjs` against a **disposable local demo database** with the API running. This may create campaigns, registrations, attempts, answers and results; it should not run on a database containing real student data.
4. Use **three independent browser profiles** for Khảo thí, Giám thị and Sinh viên, and manually complete this scenario:
   - Khảo thí imports a DOCX (preview, confirm, verify persistence), creates and edits single/multiple-choice questions, archives/restores one question.
   - Khảo thí creates a campaign, selects questions, locks the original paper, assigns `sv001` and `sv002` to room A101 with a proctor.
   - Giám thị opens the room and releases the paper; students wait until release and then enter.
   - Verify each student has a stable shuffle across refreshes. Answer, navigate, flag, refresh, and check saved state persists.
   - Verify Giám thị sees status/progress but **not choices, keys or grades**, including by inspecting API responses; verify a proctor cannot access the Khảo thí results endpoint.
   - Submit and verify automatic exact-match MCQ grading; Khảo thí sees the result; submitted answers cannot be edited.
5. Negative tests: another student's attempt, double submission, answering after submission, entry before release, malformed DOCX and no-underlined-answer DOCX.

**Demo-ready acceptance is conditional on the tests passing in your actual checkout.** The supplied V3 overlay and later build patches were not independently run as a complete end-to-end deployment in your Windows environment.

## Known limitations

- Native/general-purpose McMix Pro import is **not** supported; only the documented DOCX format is.
- Polling is used for monitoring; no Socket.IO push integration in this prototype.
- No guaranteed background scheduler to auto-submit an inactive attempt exactly at its deadline.
- Full device/IP control, machine-transfer authorization, kiosk/SEB enforcement, offline recovery, audit/incident management, approved time adjustments, essay dual grading and production exports are incomplete or out of scope.
- Demo-grade authentication/authorization, dependency security and operational resilience require additional work before real examinations.

## Common troubleshooting

| Symptom | Check |
| --- | --- |
| `Missing script: db:up` | Run commands in the repository root, not `apps/api`. |
| `EBADENGINE`, Argon2/native build error | Use Node.js **24.15.0+ on 24.x**; reopen terminal and `npm install`. |
| PostgreSQL not ready | `docker compose ps` and `npm run db:logs`; wait for `healthy`. |
| DB authentication fails | Root `.env`, `DATABASE_URL`, and credentials in the **already-initialized** Docker volume must agree. |
| Prisma generated client outside `rootDir` | Output should be `apps/api/src/generated/prisma`; run `npm run db:generate`. |
| `Cannot find module jszip/@xmldom/xmldom` | Install dependencies in the API workspace and rebuild. |
| DOCX preview fails | Check Word paragraphs, `<end>`, underlined answer body, `.docx` format and size limit. |
| Frontend build fails | Review TypeScript errors in `apps/web/src/app/page.tsx`; apply the latest V3 handler fixes. |
| Jest ESM loader error | Check the API workspace's Jest script/config and Node 24 ESM support. |
| Room or paper unavailable | Paper locked, registration/proctor assignment complete, room opened and paper released. |
| pgAdmin unavailable | `docker compose up -d`, verify `pgadmin` container and port 5050. |
| Smoke test fails | Inspect API logs and its failing assertion; check sample DOCX and seeded accounts. |

## Data safety and Git practices

- Store secrets in the **root `.env` only**; copy it from `.env.example`, and **never commit it**. Use a unique JWT secret and appropriate local database/pgAdmin passwords.
- The PostgreSQL Docker named volume persists across `docker compose down` and rebuilds. **Do not use `docker compose down -v` or `prisma migrate reset` on data you intend to keep.**
- Commit the Prisma schema and migrations, source code, `package.json` / lockfile, setup docs, sample DOCX and smoke script. Do not commit node_modules, generated binaries, real exam/student data or local secrets.
- Review `npm audit` warnings and resolve them responsibly; avoid blind `npm audit fix --force` upgrades.

## Getting started

For all prerequisites, **clone → install → configure `.env` → Docker → Prisma → seed → build → run → verify** in one reproducible checklist, see **[SetUP.md](SetUP.md)**.

## Demo Exam Lab và phản hồi theo vai trò (13/11/2026)

Tạo dữ liệu thử với lịch bắt đầu từ **5 phút sau lúc seed**, phòng/giám thị/sinh viên, hai môn, một đề đã khóa, ba Barem (2 published + 1 draft), câu hỏi đủ ba loại và sự cố: xem [hướng dẫn Demo Exam Lab](docs/DEMO_EXAM_LAB_GUIDE.md).

Lịch sử Giám thị và Giảng viên sử dụng modal chỉ đọc. Giảng viên có thể gửi yêu cầu xử lý tới Khảo thí bằng nút nổi, kèm minh chứng PDF/PNG/JPG/TXT tối đa 2 MiB. API lưu metadata vào bảng `files` sẵn có và file vào `EXAM_PRIVATE_UPLOAD_DIR` (mặc định tại `apps/api/.private_uploads/grading-incidents`). Sử dụng volume bền vững và backup khi triển khai. Khảo thí xem và tải file qua API có xác thực, ghi chú phản hồi sẽ hiển thị trong lịch sử giảng viên.

Đọc [báo cáo QA của bản cập nhật](docs/ROLE_FEEDBACK_QA_2026-11-13.md) trước khi chạy trên local/test. Không cần migration mới cho bản này; **full build/Prisma/E2E cần chạy lại trong môi trường có dependencies và PostgreSQL thực tế**.
