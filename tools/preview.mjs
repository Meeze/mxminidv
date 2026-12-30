import { readFile, writeFile, readdir } from 'node:fs/promises';
import { build } from 'esbuild';
import { join } from 'node:path';

const browser = 'dist/mxmedia/browser';
const files = await readdir(browser);
function bundle(name) {
  const file = files.find((file) => file.startsWith(name + '-'));
  if (!file) throw new Error('Missing build chunk ' + name);
  return join(browser, file);
}
async function data(file, mime) {
  return 'data:' + mime + ';base64,' + (await readFile(join(browser, file))).toString('base64');
}
const { outputFiles } = await build({
  entryPoints: [bundle('main')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  write: false,
  target: 'es2020',
  minify: true,
  legalComments: 'none',
});
let code = outputFiles[0].text;
let css = await readFile(bundle('styles'), 'utf8');
for (const font of ['manrope', 'space']) {
  const path = 'fonts/' + font + '.woff2';
  css = css.replaceAll('/' + path, await data(path, 'font/woff2'));
}
const logo = await data('mx.svg', 'image/svg+xml');
code = code
  .replaceAll('"mx.svg"', JSON.stringify(logo))
  .replaceAll('"sommer.webp"', JSON.stringify(await data('sommer.webp', 'image/webp')));
const polyfills = await readFile(bundle('polyfills'), 'utf8');
const notices = await readFile(join(browser, '../3rdpartylicenses.txt'), 'utf8');
const credits = await Promise.all(
  ['Lucide-LICENSE.txt', 'fonts/Manrope-LICENSE.txt', 'fonts/SpaceGrotesk-LICENSE.txt'].map((p) =>
    readFile(join(browser, p), 'utf8'),
  ),
);
const safe = (source) => source.replace(/<\/script/gi, '<\\/script');
const html = `<!doctype html>
<html lang="de" data-preview>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; base-uri 'none'; connect-src 'none'">
<title>MxMedia · MiniDV &amp; VHS</title>
<link rel="icon" href="${logo}">
<style>${css}</style></head>
<body><app-root><noscript>Für die interaktive Vorschau bitte JavaScript aktivieren.</noscript></app-root>
<script>${safe(polyfills)}</script><script>${safe(code)}</script>
<script type="text/plain" id="licenses">${safe([notices, ...credits].join('\n'))}</script>
</body></html>`;
await writeFile('dist/mxminidv-demo.html', html);
