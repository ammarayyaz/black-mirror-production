// After `vite build`:
// 1. Write a copy of the app shell per real page (dist/services.html, …) with
//    that page's title, description and canonical URL already in the HTML, so
//    crawlers and link previews see the right values without running
//    JavaScript. vercel.json rewrites each route to its file.
// 2. Serve the app shell as Vercel's 404 page, so unknown URLs show the site's
//    own "not found" screen but with a real 404 status (not a soft 404).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const ORIGIN = 'https://www.blackmirrorpro.com';
const shell = readFileSync('dist/index.html', 'utf8');
const pages = JSON.parse(readFileSync('src/data/pageMeta.json', 'utf8'));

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

for (const [path, meta] of Object.entries(pages)) {
  const html = withMeta(shell, path, meta);
  if (path === '/') {
    writeFileSync('dist/index.html', html);
    console.log('dist/index.html meta checked');
  } else {
    const file = `dist${path}.html`;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    console.log(`${file} written`);
  }
}

// The 404 page must not claim to be the homepage.
writeFileSync('dist/404.html', shell.replace(/\s*<link rel="canonical"[^>]*>/, ''));
console.log('dist/404.html written');
