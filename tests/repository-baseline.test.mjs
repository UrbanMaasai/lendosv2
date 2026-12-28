import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (path) => JSON.parse(readFileSync(resolve(root, path), 'utf8'));

test('package exposes development, test, typecheck and build commands', () => {
  const pkg = readJson('package.json');
  for (const command of ['dev', 'test', 'typecheck', 'build']) {
    assert.equal(typeof pkg.scripts?.[command], 'string', `missing npm script: ${command}`);
  }
});

test('core presentation and workflow entry points exist', () => {
  for (const path of [
    'src/main.tsx',
    'src/App.tsx',
    'src/services/dataLayer.ts',
    'src/services/loanLifecycle.ts',
    'src/services/complianceEngine.ts',
    'src/services/seedData.ts',
    'src/pages/ComplaintsManagement.tsx',
    'src/pages/ComplianceIncidentManager.tsx',
  ]) {
    assert.equal(existsSync(resolve(root, path)), true, `missing baseline file: ${path}`);
  }
});

test('architecture and domain mapping records exist', () => {
  for (const path of [
    'README.md',
    '.env.example',
    'docs/ARCHITECTURE.md',
    'docs/DOMAIN_MAPPING.md',
    'docs/MILESTONE_42.md',
    '.github/workflows/ci.yml',
  ]) {
    assert.equal(existsSync(resolve(root, path)), true, `missing baseline artifact: ${path}`);
  }
});
