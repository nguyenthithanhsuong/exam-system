import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("Docker installs dependencies and generates Prisma as node without recursive ownership changes", () => {
  const dockerfile = readFileSync(
    new URL("../postgres/Dockerfile", import.meta.url),
    "utf8",
  );
  assert.match(
    dockerfile,
    /install -d -o node -g node \/srv\/exam-platform\/postgres/,
  );
  assert.match(dockerfile, /COPY --chown=node:node postgres\/package\*\.json/);
  const user = dockerfile.indexOf("\nUSER node"),
    install = dockerfile.indexOf("\nRUN npm ci"),
    generate = dockerfile.indexOf("npm run db:generate");
  assert.ok(user >= 0 && install > user && generate > install);
  assert.doesNotMatch(dockerfile, /\bchown\s+-[^\s]*R/);
  assert.doesNotMatch(dockerfile, /\nUSER root\b/);
});
