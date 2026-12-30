import { createServer } from 'node:http';
import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { resolve, extname, join, sep } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
};
const limit = 16384;
const folder = fileURLToPath(new URL('.', import.meta.url));
const root = join(folder, 'dist/mxmedia/browser');

function valid(item) {
  return (
    item &&
    typeof item.name === 'string' &&
    item.name.trim() &&
    item.name.length <= 100 &&
    typeof item.email === 'string' &&
    item.email.length <= 254 &&
    /^[^\s@]+@[^\s@]+$/.test(item.email) &&
    Number.isInteger(item.quantity) &&
    item.quantity >= 1 &&
    item.quantity <= 999 &&
    ['minidv', 'vhs', 'other'].includes(item.medium) &&
    ['download', 'usb', 'undecided'].includes(item.delivery) &&
    ['de', 'en'].includes(item.language) &&
    typeof item.message === 'string' &&
    item.message.length <= 2000
  );
}
async function receive(req, res, inbox) {
  const reply = (status) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ accepted: status === 201 }));
  };
  if (!inbox) return reply(503);
  if (req.method !== 'POST') return reply(405);
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return reply(415);
  if (req.headers['sec-fetch-site'] === 'cross-site') return reply(403);
  const chunks = [];
  let bytes = 0;
  for await (const part of req) {
    bytes += part.length;
    if (bytes > limit) return reply(413);
    chunks.push(part);
  }
  let data;
  try {
    data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return reply(400);
  }
  if (!valid(data)) return reply(422);
  const { name, email, medium, quantity, delivery, message, language } = data;
  const record = {
    created: new Date().toISOString(),
    name: name.trim(),
    email,
    medium,
    quantity,
    delivery,
    message,
    language,
  };
  await writeFile(join(inbox, randomUUID() + '.json'), JSON.stringify(record, null, 2), {
    flag: 'wx',
    mode: 0o600,
  });
  return reply(201);
}

export async function makeServer({ inbox, webRoot = root } = {}) {
  const base = await realpath(webRoot);
  if (inbox) {
    await mkdir(inbox, { recursive: true, mode: 0o700 });
    inbox = await realpath(inbox);
    if (inbox === base || inbox.startsWith(base + sep))
      throw new Error('Choose a private inbox outside the static directory.');
  }
  const index = (await readFile(join(base, 'index.html'), 'utf8')).replace(
    '<html ',
    inbox ? '<html data-inbox ' : '<html ',
  );
  return createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    try {
      const path = new URL(req.url, 'http://localhost').pathname;
      if (path === '/api/inquiries') return await receive(req, res, inbox);
      if (path.startsWith('/api/') || !['GET', 'HEAD'].includes(req.method)) {
        res.writeHead(404);
        res.end();
        return;
      }
      if (path === '/index.html' || !extname(path)) {
        res.writeHead(200, { 'Content-Type': mime['.html'], 'Cache-Control': 'no-store' });
        res.end(index);
        return;
      }
      const type = mime[extname(path)];
      if (!type || !/^\/(?:fonts\/)?[a-zA-Z0-9._-]+$/.test(path)) {
        res.writeHead(404);
        res.end();
        return;
      }
      const body = await readFile(join(base, path));
      res.writeHead(200, { 'Content-Type': type });
      res.end(body);
    } catch (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500);
      res.end();
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const server = await makeServer({ inbox: process.env.MX_INBOX });
  server.listen(Number(process.env.PORT || 4200), '127.0.0.1', () =>
    console.log('MxMedia http://127.0.0.1:' + server.address().port),
  );
}
