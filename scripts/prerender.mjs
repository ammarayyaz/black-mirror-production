// After `vite build` (browser bundle) and `vite build --ssr` (dist-server/):
// 1. For each real page, write its HTML file (dist/index.html,
//    dist/services.html, …) with the page already rendered inside
//    <div id="root"> and its own title, description and canonical URL, so
//    crawlers and link previews get real content without running JavaScript.
//    The browser then hydrates that HTML. vercel.json rewrites each route to
//    its file.
// 2. Write dist/404.html the same way with the "not found" page and no
//    canonical, so unknown URLs get a real 404 status (not a soft 404).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const ORIGIN = 'https://www.blackmirrorpro.com';
const shell = readFileSync('dist/index.html', 'utf8');
const pages = JSON.parse(readFileSync('src/data/pageMeta.json', 'utf8'));
const { render } = await import(pathToFileURL('dist-server/entry-server.js').href);

const ROOT = '<div id="root"></div>';
if (!shell.includes(ROOT)) throw new Error('prerender: empty <div id="root"></div> not found in dist/index.html');

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const swap = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`prerender: pattern not found in index.html: ${pattern}`);
  return html.replace(pattern, replacement);
};

const withMeta = (html, path, { title, description }) => {
  const url = ORIGIN + path;
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = swap(html, /(<meta name="description" content=")[^"]*/, `$1${d}`);
  html = swap(html, /(<meta property="og:title" content=")[^"]*/, `$1${t}`);
  html = swap(html, /(<meta property="og:description" content=")[^"]*/, `$1${d}`);
  html = swap(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  html = swap(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  return html;
};

// A function replacement, so "$" in the rendered page is never treated as a
// regex replacement pattern.
const withBody = async (html, path) => {
  const body = await render(path);
  return html.replace(ROOT, () => `<div id="root">${body}</div>`);
};

const write = (file, html) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log(`${file} pre-rendered`);
};

for (const [path, meta] of Object.entries(pages)) {
  const html = await withBody(withMeta(shell, path, meta), path);
  write(path === '/' ? 'dist/index.html' : `dist${path}.html`, html);
}

// Any path that matches no route renders the "not found" page.
const notFound = shell.replace(/\s*<link rel="canonical"[^>]*>/, '');
write('dist/404.html', await withBody(notFound, '/__not-found__'));
