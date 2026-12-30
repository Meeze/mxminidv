import test from 'node:test';
import assert from 'node:assert/strict';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { mkdtemp, readFile, writeFile, readdir, rm, mkdir } from 'node:fs/promises';
import { makeServer } from './server.mjs';

const sample = {
  name: 'Nora',
  email: 'test@example.invalid',
  quantity: 1,
  medium: 'vhs',
  delivery: 'download',
  message: '',
  language: 'de',
};
async function run(t, enabled = true) {
  const temp = await mkdtemp(join(tmpdir(), 'mx-test-'));
  const webRoot = join(temp, 'static');
  const inbox = enabled ? join(temp, 'inbox') : undefined;
  await mkdir(webRoot);
  await writeFile(join(webRoot, 'index.html'), '<html lang="de">');
  const server = await makeServer({ webRoot, inbox });
  t.after(async () => {
    server.close();
    await rm(temp, { recursive: true, force: true });
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const send = (data) =>
    fetch(base + '/api/inquiries', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(data),
    });
  return { base, send, inbox };
}
test('persists exactly one inquiry outside the static directory', async (t) => {
  const { base, inbox, send } = await run(t);
  const res = await send({ ...sample, extra: 'discard' });
  assert.equal(res.status, 201);
  assert.deepEqual(await res.json(), { accepted: true });
  const files = await readdir(inbox);
  assert.equal(files.length, 1);
  const record = JSON.parse(await readFile(join(inbox, files[0]), 'utf8'));
  assert.equal(record.email, sample.email);
  assert.ok(!('extra' in record));
  assert.equal((await fetch(base + '/' + files[0])).status, 404);
  assert.match(await (await fetch(base + '/contact')).text(), /data-inbox/);
});
test('rejects invalid and oversized submissions without writing', async (t) => {
  const { inbox, send } = await run(t);
  for (const data of [
    { quantity: 0 },
    { email: 'bad' },
    { medium: 'bad' },
    { name: '  ' },
    { message: 'x'.repeat(2001) },
  ]) {
    assert.equal((await send({ ...sample, ...data })).status, 422);
  }
  assert.equal((await send({ message: 'x'.repeat(17000) })).status, 413);
  assert.deepEqual(await readdir(inbox), []);
});
test('disables delivery by default', async (t) => {
  const { base, send } = await run(t, false);
  assert.equal((await send(sample)).status, 503);
  assert.doesNotMatch(await (await fetch(base + '/')).text(), /data-inbox/);
});
