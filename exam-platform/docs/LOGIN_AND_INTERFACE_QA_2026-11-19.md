# Exam Platform · Login and interface refinement

## Scope

The changes affect only **exam-platform/khao-thi** and **exam-platform/thi**. Prototype, its database, and its archived UI are untouched.

### Thi LAN

- A single sign-in form accepts **login code** and **PIN/password**. There is no role-selection screen.
- The room server validates credentials and returns the authenticated role (`STUDENT`, `PROCTOR`, `OPERATOR`, `ADMIN`). The browser does **not** assign a role from a user choice or password prefix.
- After sign-in, navigation contains only the authenticated role and **Trợ giúp**. Other role workspaces remain hidden; all privileged APIs retain server-side authorization.
- Admins sign in using code `ADMIN` and their private `ROOM_ADMIN_TOKEN` as the password. This works **before** a room has imported an exam package. Do not publish or expose the token on student devices.
- Sessions are held in server memory and browser memory only. Logout invalidates the server session. A restart also invalidates active sessions.
- Legacy automation using the static `ROOM_ADMIN_TOKEN` Bearer header remains supported for transfer scripts; it does not show in the web interface.
- Admin status uses a compact four-item summary rather than dumping raw JSON. Export, receipt and purge buttons are disabled until the corresponding workflow state allows them. The irreversible-delete warning stays visible where appropriate.

### Khảo thí

- Login copy shortened and renamed consistently as **Khảo thí**.
- Detailed USB, file transfer, LAN/IP-port and receipt instructions moved to **Trợ giúp**.
- Dashboard test-data caveat moved to **Trợ giúp**; risky actions still have their API-side safeguards.
- Business pages continue to show actions, field labels, statuses and critical confirmations rather than generic instructional prose.

## Run and verify

From the repository root after applying the changes-only ZIP:

```powershell
npm run check:system
npm run dev:system
```

Or, when running the two apps inside Docker (do **not** run both Docker and Node on the same ports):

```powershell
npm run docker:system:up
npm run docker:system:status
```

Test at `http://localhost:3000` (Khảo thí) and `http://localhost:3001` (Thi LAN).

## Acceptance checklist

1. Thi LAN starts at a single login form, with no four-role tiles or role switcher.
2. Wrong login shows an inline error, without revealing which role or identifier is present.
3. Entering a student/proctor/operator's **actual room-issued** code and PIN opens only that role's workspace.
4. `ADMIN` and the private room admin token open administration before importing an exam package.
5. Sidebar has only the current workspace and Trợ giúp. Logout returns to the login form and invalidates the server-side session.
6. The admin cannot export early, import a second active package, or purge without a matching receipt.
7. The Khảo thí business screens no longer contain long file-transfer instructions; Trợ giúp contains the operational procedure.
8. Mobile layouts remain usable at 390px; no horizontal viewport overflow on the Thi LAN login page.
9. Read and verify the local secrets in `.env` privately. Never put `.env`, student PINs or real exam data into a ZIP or commit.

## Verification conducted in authoring environment

- `npm run check` (14 automated tests): PASS.
- Node syntax checks for backend and frontend: PASS.
- HTTP integration tests including role-based authorization, no-package admin login, explicit logout, and complete sealed file flow: PASS.
- Chromium UI with mocked APIs: single login, wrong credential error, ADMIN workspace, role-only navigation, help, logout, mobile 390px and Khảo thí help: PASS.
- Direct Chromium navigation to a local running server was blocked by the sandbox browser environment. Real-browser E2E against the user's Windows/LAN machine and load testing remain unverified.
