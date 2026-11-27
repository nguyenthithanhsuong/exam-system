import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const read = url => readFileSync(fileURLToPath(new URL(url, import.meta.url)), 'utf8');
test('Prototype and exam platform must use distinct Docker Compose projects', () => {
  const p = read('../../prototype/docker-compose.yml');
  const s = read('../postgres/compose.yaml');
  assert.match(p, /^name:\s*exam-system-prototype\s*$/m);
  assert.match(s, /^name:\s*exam-platform-postgres-candidate\s*$/m);
  assert.match(p, /postgres_data:\s*$/m);
  assert.match(s, /office-app:\s*$/m);
  assert.match(s, /lan-app:\s*$/m);
  assert.doesNotMatch(s,/postgres_data|exam-prototype-db|exam-prototype-pgadmin/);
  assert.match(s,/office_db:\/var\/lib\/postgresql\/data/);
  assert.match(s,/lan_db:\/var\/lib\/postgresql\/data/);
  assert.match(s,/127\.0\.0\.1:3000:3000/);
  assert.match(s,/THI_BIND_IP:-127\.0\.0\.1/);
});
test('Docker images do not contain secrets, private data, or Prototype sources', () => {
  const ignore = read('../.dockerignore');
  for(const pattern of ['**/.env','**/data/','**/outputs/','prototype/']) {
    assert.ok(ignore.includes(pattern),`Missing Docker build exclusion: ${pattern}`);
  }
  {
    const dockerfile=read('../postgres/Dockerfile');
    assert.match(dockerfile,/FROM node:24\.15\.0-bookworm-slim/);
    assert.match(dockerfile,/USER node/);
    assert.doesNotMatch(dockerfile,/COPY \.|COPY prototype/);
  }
});
