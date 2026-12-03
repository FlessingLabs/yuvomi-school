import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = new URL('../module/', import.meta.url).pathname;

// Since Yuvomi 2.88 every other app file lives inside the bundle; importing one stops the module from loading.
const STABLE_IMPORTS = new Set(['/api.js', '/i18n.js', '/utils/html.js']);

test('the module imports only /api.js, /i18n.js and /utils/html.js from Yuvomi', () => {
  const files = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.js'));
  assert.ok(files.includes('index.js'));
  for (const f of files) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const [, staticSpec, dynamicSpec] of src.matchAll(/^\s*(?:import\s*(?:[\w$*{}\s,]+\bfrom\s*)?|export\s+[\w$*{}\s,]+\bfrom\s*)['"]([^'"]+)['"]|\bimport\s*\(\s*['"]([^'"]+)['"]/gm)) {
      const spec = staticSpec ?? dynamicSpec;
      if (spec.startsWith('./') || spec.startsWith('../')) continue;
      assert.ok(STABLE_IMPORTS.has(spec), `${f}: import ${spec}`);
    }
  }
});
