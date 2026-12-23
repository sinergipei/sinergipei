import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';

const collections = ['pages', 'services', 'trainings', 'schedules', 'articles'];
const datedTimestamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

export async function yamlFiles(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error?.code === 'ENOENT') return [];
    throw error;
  }
  const nested = await Promise.all(entries.map(async (entry) => {
    if (entry.name.startsWith('_')) return [];
    const file = join(directory, entry.name);
    if (entry.isDirectory()) return yamlFiles(file);
    return entry.isFile() && /\.ya?ml$/.test(entry.name) ? [file] : [];
  }));
  return nested.flat();
}

function timestamp(value, field, file) {
  if (typeof value !== 'string' || !datedTimestamp.test(value)) {
    throw new Error(`${file}: ${field} harus string UTC YYYY-MM-DDTHH:mm:ssZ.`);
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime()) || date.toISOString().replace('.000Z', 'Z') !== value) {
    throw new Error(`${file}: ${field} bukan tanggal UTC yang valid.`);
  }
  return date;
}

function setNewest(map, path, date) {
  const previous = map.get(path);
  if (!previous || date > previous) map.set(path, date);
}

/** Read published YAML and return path -> lastmod ISO string for Astro sitemap. */
export async function buildSitemapLastmodMap(contentRoot) {
  const root = contentRoot instanceof URL ? fileURLToPath(contentRoot) : contentRoot;
  const datesByPath = new Map();
  const ownedPaths = new Map();

  for (const collection of collections) {
    for (const file of await yamlFiles(join(root, collection))) {
      const source = await readFile(file, 'utf8');
      const document = parseDocument(source, { uniqueKeys: true });
      if (document.errors.length) throw new Error(`${file}: ${document.errors[0].message}`);
      const data = document.toJS();
      if (!data || typeof data !== 'object' || data.draft !== false) continue;

      const path = data.path;
      if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')
        || !path.endsWith('/') || /[?#]/.test(path)) {
        throw new Error(`${file}: path terbit harus path absolut root yang berakhir dengan /.`);
      }
      if (ownedPaths.has(path)) {
        throw new Error(`Path terbit duplikat ${path}: ${ownedPaths.get(path)} dan ${file}`);
      }
      ownedPaths.set(path, file);

      const published = timestamp(data.pubDate, 'pubDate', file);
      const updated = data.updatedDate == null ? published : timestamp(data.updatedDate, 'updatedDate', file);
      if (updated < published) throw new Error(`${file}: updatedDate lebih awal dari pubDate.`);
      setNewest(datesByPath, path, updated);

      if (collection !== 'pages') setNewest(datesByPath, `/${collection}/`, updated);
    }
  }

  return new Map([...datesByPath].map(([path, date]) => [path, date.toISOString().replace('.000Z', 'Z')]));
}
