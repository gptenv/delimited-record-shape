import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

function prepare(context, content, ...args) {
  const directory = mkdtempSync(join(tmpdir(), 'record-shape-'));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  const input = join(directory, 'upload.txt');
  writeFileSync(input, content);
  const script = fileURLToPath(new URL('./examples/prepare-request.mjs', import.meta.url));
  return spawnSync(process.execPath, [script, ...args, input], { encoding: 'utf8' });
}

test('prepares TSV without changing CRLF or quoted newlines', (context) => {
  const content = 'name\tnote\r\nAda\t"line one\nline two"\r\n';
  const result = prepare(context, content, '--delimiter', 'tab', '--expected-columns', '2');
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), {
    content, delimiter: '\t', expected_columns: 2,
  });
});

test('rejects input beyond the service limit without emitting request JSON', (context) => {
  const result = prepare(context, 'x'.repeat(24_001));
  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /24000/);
});

test('rejects invalid UTF-8 without substituting replacement characters', (context) => {
  const result = prepare(context, Buffer.from([0x61, 0xff]));
  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /UTF-8/);
});
