// // GitHub Pages serves 404.html for unknown paths. Copy the prerendered home page
// // there so deep links that weren't prerendered still boot the Angular app.
// import { copyFileSync, existsSync, writeFileSync } from 'node:fs';

// const out = new URL('../dist/portfolio/browser/', import.meta.url).pathname;
// const fallback = existsSync(out + 'index.csr.html') ? 'index.csr.html' : 'index.html';
// copyFileSync(out + fallback, out + '404.html');
// writeFileSync(out + '.nojekyll', '');
// console.log(`postbuild: 404.html created from ${fallback}`);



// GitHub Pages serves 404.html for unknown paths. Copy the prerendered home page
// there so deep links that weren't prerendered still boot the Angular app.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../dist/portfolio/browser/', import.meta.url));
const fallback = existsSync(join(out, 'index.csr.html')) ? 'index.csr.html' : 'index.html';
copyFileSync(join(out, fallback), join(out, '404.html'));
writeFileSync(join(out, '.nojekyll'), '');
console.log(`postbuild: 404.html created from ${fallback}`);