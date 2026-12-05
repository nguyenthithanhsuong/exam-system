// Explicit OpenAPI contracts for auth and the highest-risk student operations.
// Runtime validation remains in the existing business services; do not advertise
// arbitrary properties for these known contracts.
const string = { type: "string" },
  bool = { type: "boolean" },
  integer = { type: "integer" };
const object = (properties, required = Object.keys(properties)) => ({
  type: "object",
  properties,
  required,
});
const tokenResponse = object(
  {
    token: string,
    refreshToken: string,
    expiresAt: { type: "string", format: "date-time" },
  },
  ["token", "refreshToken", "expiresAt"],
);
const subjectSchedule = object(
  {
    subjectId: string,
    plannedStart: { ...string, format: "date-time" },
    plannedEnd: { ...string, format: "date-time" },
    durationMinutes: { ...integer, minimum: 1, maximum: 240 },
  },
  ["subjectId", "plannedStart", "durationMinutes"],
);
const campaignCalendarFields = {
  plannedStartDate: { ...string, format: "date" },
  plannedEndDate: { ...string, format: "date" },
  subjectExams: {
    type: "array",
    items: subjectSchedule,
    minItems: 1,
    maxItems: 50,
  },
  plannedStart: { ...string, format: "date-time", nullable: true },
  durationMinutes: { ...integer, minimum: 1, maximum: 240 },
};
const schemas = {
  "POST /api/campaigns": {
    body: object(
      {
        code: string,
        name: string,
        subjectIds: {
          type: "array",
          items: string,
          minItems: 1,
          uniqueItems: true,
        },
        ...campaignCalendarFields,
      },
      ["code", "name", "subjectIds"],
    ),
  },
  "PATCH /api/campaigns/:id": {
    body: object({ name: string, ...campaignCalendarFields }, []),
  },
  "POST /api/campaigns/:campaignId/subjects/:subjectId/rooms/lock": {
    body: object({
      roomIds: { type: "array", items: string, minItems: 1, uniqueItems: true },
    }),
    response: object({
      subjectId: string,
      count: integer,
      roomIds: { type: "array", items: string },
      lockedAt: { ...string, format: "date-time" },
    }),
  },
  "POST /api/auth/login": {
    body: object({
      username: string,
      password: { ...string, format: "password", maxLength: 256 },
    }),
    response: tokenResponse,
  },
  "POST /api/auth": {
    body: object({
      code: { ...string, maxLength: 50 },
      pin: { ...string, format: "password", maxLength: 200 },
    }),
    response: tokenResponse,
  },
  "POST /api/auth/refresh": {
    body: object({ refreshToken: { ...string, maxLength: 256 } }),
    response: tokenResponse,
  },
  "POST /api/auth/logout": { response: object({ ok: bool }) },
  "POST /api/student/answer": {
    body: object(
      {
        questionId: string,
        choice: { ...integer, minimum: 0, maximum: 3 },
        expectedVersion: { ...integer, minimum: 0 },
      },
      ["questionId", "choice", "expectedVersion"],
    ),
    response: object({ saved: bool, version: integer }),
  },
  "POST /api/student/navigate": { body: object({ questionId: string }) },
  "POST /api/student/mark": {
    body: object({ questionId: string, marked: bool }),
  },
  "POST /api/student/heartbeat": {
    body: object(
      {
        visibility: {
          ...string,
          enum: ["visible", "hidden", "blurred", "unknown"],
        },
      },
      [],
    ),
  },
  "POST /api/admin/release-student-login": {
    body: object({ studentCode: string, reason: string }),
  },
  "POST /api/admin/close": {
    body: object({ reason: string, confirm: string, force: bool }, ["confirm"]),
  },
  "POST /api/reports/:id/rooms/:roomId/students/:studentCode/score-versions": {
    body: object({
      expectedVersion: { ...integer, minimum: 0 },
      score: { type: "number", minimum: 0, maximum: 1000 },
      maxScore: { type: "number", minimum: 0.01, maximum: 1000 },
      reason: { ...string, minLength: 8, maxLength: 1000 },
    }),
  },
  "POST /api/student/submit": {
    body: object({}, []),
    response: object({
      status: string,
      submittedAt: { ...string, format: "date-time" },
      result: object({ correct: integer, answered: integer, total: integer }),
    }),
  },
};
export const contractFor = (r) => schemas[r.method + " " + r.path];
export function groupFor(path) {
  const p = path.split("/")[2];
  if (p === "auth" || p === "me") return "Auth";
  if (["questions", "subjects", "matrices"].includes(p)) return "QuestionBank";
  if (["campaigns", "papers", "students", "proctors", "roster"].includes(p))
    return "ExamPlanning";
  if (p === "student") return "StudentExam";
  if (["admin", "room", "incidents"].includes(p)) return "RoomOperations";
  if (["reports", "results", "export", "secure", "credentials"].includes(p))
    return "ExchangeResults";
  return "System";
}
