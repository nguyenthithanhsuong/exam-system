import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

type Method = 'get' | 'post' | 'patch' | 'delete';
type Endpoint = {
  method: Method;
  path: string;
  summary: string;
  tag: string;
  role?: 'KT' | 'GT' | 'SV';
  body?: Record<string, unknown>;
  query?: { name: string; description?: string }[];
};

const schema = (properties: Record<string, unknown>, required: string[] = []) => ({
  type: 'object', properties, ...(required.length ? { required } : {}),
});
const str = (description?: string) => ({ type: 'string', ...(description ? { description } : {}) });
const bool = { type: 'boolean' };
const int = { type: 'integer' };
const ids = { type: 'array', items: str() };

const endpoints: Endpoint[] = [
  { method: 'get', path: '/health', summary: 'Check API and database connectivity', tag: 'Health' },
  { method: 'post', path: '/login', summary: 'Log in and get an access token', tag: 'Authentication',
    body: schema({ username: str(), password: str() }, ['username', 'password']) },
  { method: 'get', path: '/me', summary: 'Get authenticated user profile', tag: 'Authentication' },
  { method: 'get', path: '/overview', summary: 'View examination dashboard counters', tag: 'Examination Office', role: 'KT' },
  { method: 'get', path: '/subjects', summary: 'List subjects', tag: 'Questions', role: 'KT' },
  { method: 'get', path: '/questions', summary: 'List questions and latest versions', tag: 'Questions', role: 'KT',
    query: [{ name: 'subjectId', description: 'Optional subject ID filter' }] },
  { method: 'post', path: '/questions', summary: 'Create a question and initial version', tag: 'Questions', role: 'KT',
    body: schema({ subjectId: str(), content: str(), type: { type: 'string', enum: ['MCQ_SINGLE', 'MCQ_MULTI', 'ESSAY'] }, difficulty: int, score: {type: 'number'}, options: { type: 'array', items: schema({ key: str(), text: str(), correct: bool }) }, rubric: { type: 'object', additionalProperties: true } }, ['subjectId', 'content', 'type']) },
  { method: 'patch', path: '/questions/{id}', summary: 'Edit question by creating a new version', tag: 'Questions', role: 'KT',
    body: schema({ content: str(), difficulty: int, score: {type:'number'}, options: { type:'array', items: schema({key:str(),text:str(),correct:bool}) } }, ['content', 'options']) },
  { method: 'delete', path: '/questions/{id}', summary: 'Archive question while preserving exam history', tag: 'Questions', role: 'KT' },
  { method: 'post', path: '/questions/{id}/restore', summary: 'Restore archived question', tag: 'Questions', role: 'KT' },
  { method: 'post', path: '/questions/import-docx/preview', summary: 'Parse a base64 DOCX into question preview (not persisted)', tag: 'DOCX Import', role: 'KT',
    body: schema({ base64: str('Base64-encoded DOCX file, up to the parser limit') }, ['base64']) },
  { method: 'post', path: '/questions/import', summary: 'Save parsed questions to the question bank', tag: 'DOCX Import', role: 'KT',
    body: schema({ subjectId: str(), items: { type: 'array', minItems: 1, maxItems: 100, items: { type:'object', additionalProperties:true } } }, ['subjectId', 'items']) },
  { method: 'get', path: '/students', summary: 'List available students', tag: 'Examination Office', role: 'KT' },
  { method: 'get', path: '/proctors', summary: 'List available proctors', tag: 'Examination Office', role: 'KT' },
  { method: 'get', path: '/campaigns', summary: 'List examination campaigns', tag: 'Campaigns', role: 'KT' },
  { method: 'post', path: '/campaigns', summary: 'Create an examination campaign for a subject', tag: 'Campaigns', role: 'KT',
    body: schema({ subjectId: str(), name: str() }, ['subjectId','name']) },
  { method: 'get', path: '/campaigns/{id}/paper', summary: 'Preview the original examination paper', tag: 'Papers', role: 'KT' },
  { method: 'post', path: '/campaigns/{id}/paper', summary: 'Create and lock an original examination paper', tag: 'Papers', role: 'KT',
    body: schema({ count: int, questionIds: ids, shuffleQuestions: bool, shuffleOptions: bool }) },
  { method: 'post', path: '/campaigns/{id}/schedule', summary: 'Schedule exam and assign students and proctor', tag: 'Campaigns', role: 'KT',
    body: schema({ roomId: str(), minutes: int, studentIds: ids, proctorId: str() }) },
  { method: 'get', path: '/rooms', summary: 'List examination rooms accessible to current user', tag: 'Proctor', role: 'GT' },
  { method: 'post', path: '/rooms/{id}/open', summary: 'Open an assigned examination room', tag: 'Proctor', role: 'GT' },
  { method: 'post', path: '/rooms/{id}/release', summary: 'Release exam questions to students', tag: 'Proctor', role: 'GT' },
  { method: 'get', path: '/rooms/{id}/monitor', summary: 'Monitor attendance and progress without exposing answers or scores', tag: 'Proctor', role: 'GT' },
  { method: 'get', path: '/student/exams', summary: 'List current student examination registrations', tag: 'Student', role: 'SV' },
  { method: 'post', path: '/student/enter/{registrationId}', summary: 'Enter exam and obtain a personalized attempt', tag: 'Student', role: 'SV' },
  { method: 'get', path: '/student/attempt/{attemptId}', summary: 'Get shuffled attempt, current answers and status', tag: 'Student', role: 'SV' },
  { method: 'patch', path: '/student/attempt/{attemptId}/answers/{questionId}', summary: 'Autosave an answer using a monotonic sequence', tag: 'Student', role: 'SV',
    body: schema({ seq: int, selected: ids, flagged: bool, essay: str() }, ['seq']) },
  { method: 'post', path: '/student/attempt/{attemptId}/submit', summary: 'Submit exam and grade eligible MCQs', tag: 'Student', role: 'SV' },
  { method: 'get', path: '/results', summary: 'View graded exam results (office only)', tag: 'Results', role: 'KT' },
];

const prefix = '/api/prototype';

/**
 * Registers Swagger UI at /api/docs and enriches the generated OpenAPI document.
 * Actual Nest controller route metadata is authoritative; undocumented/missing
 * routes are NOT added to the runtime API by this module.
 */
export function configureSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('Exam System Prototype API')
    .setDescription('Local V3 prototype: question bank, DOCX import, exam campaigns, invigilation, student attempts, results. Use Login, then Authorize with the returned JWT.')
    .setVersion('3.0.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT', description: 'JWT returned by POST /api/prototype/login' }, 'bearer')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  document.tags = [...new Set(endpoints.map(e => e.tag))].map(name => ({ name }));
  const paths = document.paths as unknown as Record<string, Record<string, unknown>>;

  for (const e of endpoints) {
    const path = `${prefix}${e.path}`;
    // Path names in Nest metadata may use :id; openapi paths use {id}.
    const actual = paths[path] ?? {};
    const existing = (actual as Record<string, unknown>)[e.method] as Record<string, unknown> | undefined;
    // Decorators might not have been added to the original controller. The route
    // definition is known from prototype.controller.ts; describe it explicitly.
    const params = Array.from(path.matchAll(/\{([^}]+)\}/g)).map(m => ({
      name: m[1], in: 'path', required: true, schema: str(),
    }));
    const queryParams = (e.query ?? []).map(q => ({
      name: q.name, in: 'query', required: false, description: q.description, schema: str(),
    }));
    const roleDescription = e.role
      ? `Required role: ${e.role}.`
      : (e.path === '/health' || e.path === '/login' ? 'No authentication required.' : 'Requires an authenticated user.');

    (actual as Record<string, unknown>)[e.method] = {
      ...existing,
      tags: [e.tag],
      summary: e.summary,
      description: roleDescription,
      operationId: `${e.method}_${path.replace(/[^a-zA-Z0-9]+/g, '_')}`,
      ...(params.length || queryParams.length ? { parameters: [...params, ...queryParams] } : {}),
      ...(e.body ? { requestBody: { required: true, content: { 'application/json': { schema: e.body } } } } : {}),
      ...((e.path === '/health' || e.path === '/login') ? { security: [] } : { security: [{ bearer: [] }] }),
      responses: {
        '200': { description: 'Success' },
        ...(e.method === 'post' ? { '201': { description: 'Created or successful request' } } : {}),
        '400': { description: 'Invalid request or exam state' },
        '401': { description: 'Missing or invalid authentication token' },
        '403': { description: 'Insufficient role or forbidden resource' },
        '404': { description: 'Resource not found' },
      },
    };
    paths[path] = actual;
  }
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true, docExpansion: 'list' },
    jsonDocumentUrl: 'api/docs-json',
  });
}
