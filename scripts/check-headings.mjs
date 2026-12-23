import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validateHeadings } from './headings.mjs';

const dist = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(dist)) {
  console.error('Folder dist belum ada; jalankan astro build terlebih dahulu.');
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name === 'index.html' ? [path] : [];
  });
}

const errors = [];
const files = htmlFiles(dist);
for (const file of files) {
  errors.push(...validateHeadings(readFileSync(file, 'utf8'), file.replace(dist, '')));
}

if (errors.length) {
  for (const error of errors) console.error(error);
  process.exit(1);
}
console.log(`Hierarki heading valid: ${files.length} halaman, satu H1 per halaman, tanpa loncat tingkat.`);
