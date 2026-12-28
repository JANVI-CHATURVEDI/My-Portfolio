import assert from 'node:assert/strict';
import test from 'node:test';
import { readJsonObject } from '../src/lib/request-body.ts';

function requestWithBody(body) {
  return new Request('https://example.com/api/admin/notes', { method: 'POST', body });
}

test('reads object payloads and preserves false values', async () => {
  const request = requestWithBody('{"publicEnabled":false,"password":"sample"}');
  assert.deepEqual(await readJsonObject(request), { publicEnabled: false, password: 'sample' });
});

test('rejects malformed, empty, and non-object JSON', async () => {
  for (const body of ['', '{', 'null', '[]', 'true', '42', '"text"']) {
    assert.equal(await readJsonObject(requestWithBody(body)), null, body);
  }
});
