import { readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';
import { yamlFiles } from './sitemap-lastmod.mjs';

const collections = ['pages', 'services', 'trainings', 'schedules', 'articles'];

/** Validate one global positive-integer ID namespace, including draft entries. */
export async function validateContentIds(contentRoot) {
  const root = contentRoot instanceof URL ? fileURLToPath(contentRoot) : contentRoot;
  const ids = new Map();
  let homeFound = false;

  for (const collection of collections) {
    for (const file of await yamlFiles(join(root, collection))) {
      const document = parseDocument(await readFile(file, 'utf8'), { uniqueKeys: true });
      if (document.errors.length) throw new Error(`${file}: ${document.errors[0].message}`);
      const data = document.toJS();
      const id = data?.id;
      if (!Number.isSafeInteger(id) || id <= 0) {
        throw new Error(`${file}: id harus integer positif yang aman.`);
      }
      if (ids.has(id)) throw new Error(`ID global duplikat ${id}: ${ids.get(id)} dan ${file}`);
      ids.set(id, file);

      if (collection === 'pages' && basename(file) === 'home.yml') {
        homeFound = true;
        if (id !== 1) throw new Error(`${file}: ID beranda harus 1.`);
      }
    }
  }
  if (!homeFound) throw new Error('src/content/pages/home.yml wajib ada dengan id: 1.');
  return ids;
}
