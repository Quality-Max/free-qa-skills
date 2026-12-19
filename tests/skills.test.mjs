import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test('validate skill structure, catalog entries and read-only security rules', () => {
  execFileSync(process.execPath, ['scripts/validate-skills.mjs'], {
    cwd: fileURLToPath(new URL('../', import.meta.url)),
    timeout: 15000,
  });
});
