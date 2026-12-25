// Rule: every link to a page on this site ends with "/".
//
// GitHub Pages serves each prerendered page from a folder (projects/index.html) and
// 301-redirects /projects to /projects/. Google reports links to the redirecting form as
// "Page with redirect" and won't index them. routerLink gets the slash automatically
// (TrailingSlashPathLocationStrategy in app.config.ts); this check catches everything else:
// hand-written href="/…", canonical/hreflang/og:url tags, the sitemap and the RSS feed.
//
// Files (anything whose last segment has an extension, like /resume.pdf) are exempt.
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://m-saeed.dev';
const out = fileURLToPath(new URL('../dist/portfolio/browser/', import.meta.url));

function* files(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* files(p);
    else if (/\.(html|xml)$/.test(e.name)) yield p;
  }
}

/** The site-relative path of a URL on this site, or null for external links, anchors, etc. */
function sitePath(url) {
  let u = url.trim();
  if (u.startsWith(SITE)) u = u.slice(SITE.length) || '/';
  if (!u.startsWith('/') || u.startsWith('//')) return null;
  return u.split(/[?#]/)[0];
}

const isFile = (path) => /\.[a-z0-9]+$/i.test(path.split('/').pop());

// href="…", content="https://m-saeed.dev/…" (og:url), <loc>…</loc> and <link>…</link> (sitemap, RSS).
const patterns = [/\bhref="([^"]*)"/g, /\bcontent="(https:\/\/m-saeed\.dev[^"]*)"/g, /<loc>([^<]*)<\/loc>/g, /<link>([^<]*)<\/link>/g];

const problems = [];
for (const file of files(out)) {
  const text = readFileSync(file, 'utf8');
  for (const re of patterns) {
    for (const [, url] of text.matchAll(re)) {
      const path = sitePath(url);
      if (path && !path.endsWith('/') && !isFile(path)) problems.push(`${relative(out, file)}: ${url}`);
    }
  }
}

if (problems.length) {
  console.error(`check-links: ${problems.length} link(s) to a page without a trailing slash.`);
  console.error('GitHub Pages redirects these to the "/" form, and Google will not index the redirecting URL.');
  console.error('Use [routerLink] (it adds the slash), or write the slash yourself: href="/contact/".\n');
  for (const p of [...new Set(problems)]) console.error('  ' + p);
  process.exit(1);
}
console.log('check-links: every page link ends with "/"');
