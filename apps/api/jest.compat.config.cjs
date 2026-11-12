/**
 * Jest compatibility layer for TS source importing sibling modules with `.js`.
 *
 * Extends the project's original Jest config (if present) instead of replacing
 * its test transforms, setup hooks, module aliases or coverage settings.
 * Used by npm run test:unit, test:watch and test:cov only.
 * Does not affect build, Prisma migration or e2e Jest configuration.
 */
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const ORIGINAL_CONFIGS = [
  'jest.config.cjs',
  'jest.config.mjs',
  'jest.config.js',
  'jest.config.ts',
  'jest.config.mts',
  'jest.config.cts',
];

async function originalConfig() {
  for (const name of ORIGINAL_CONFIGS) {
    const filename = path.join(__dirname, name);
    if (!fs.existsSync(filename)) continue;
    // Dynamic import accepts ESM and CJS configs. Node 24 can load .ts config
    // files using native type stripping; custom syntax may need ts-node.
    const loaded = await import(pathToFileURL(filename).href);
    let value = loaded.default ?? loaded;
    if (typeof value === 'function') value = await value();
    if (value && typeof value === 'object' && !Array.isArray(value)) return value;
    throw new TypeError(`Unexpected Jest configuration export in ${name}`);
  }

  const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
  if (packageJson.jest) return packageJson.jest;

  // Source-only ZIPs omit dev configs. This fallback is used only when the
  // original repository has no Jest config; it mirrors standard Nest ts-jest.
  return {
    testEnvironment: 'node',
    transform: { '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.json' }] },
  };
}

module.exports = async () => {
  const original = await originalConfig();
  return {
    ...original,
    moduleNameMapper: {
      // Prisma 7 generated TS, plus domain TS modules, import relative .js
      // specifiers. Jest resolves compiled .js but unit tests load source .ts.
      '^(\\.{1,2}/.*)\\.js$': '$1',
      ...(original.moduleNameMapper || {}),
    },
  };
};
