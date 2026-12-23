import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { buildSitemapLastmodMap } from '../scripts/sitemap-lastmod.mjs';

async function fixture(run) {
  const root = await mkdtemp(join(tmpdir(), 'iso-sitemap-'));
  const put = async (collection, name, content) => {
    const directory = join(root, collection);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, name), content);
  };
  try { await run(root, put); } finally { await rm(root, { recursive: true, force: true }); }
}

test('published YAML supplies UTC lastmod and archive uses latest content date', async () => {
  await fixture(async (root, put) => {
    await put('pages', 'home.yml', 'path: /\npubDate: "2026-01-01T10:00:00Z"\nupdatedDate: null\ndraft: false\n');
    await put('services', 'one.yml', 'path: /services/one/\npubDate: "2026-01-01T10:00:00Z"\nupdatedDate: "2026-02-01T12:30:45Z"\ndraft: false\n');
    await put('services', 'two.yml', 'path: /services/two/\npubDate: "2026-03-01T01:02:03Z"\nupdatedDate: null\ndraft: false\n');
    await put('services', 'draft.yml', 'path: /services/draft/\npubDate: "2026-12-01T00:00:00Z"\ndraft: true\n');
    await put('services', '_template.yml', 'path: /services/template/\ndraft: false\n');
    const map = await buildSitemapLastmodMap(root);
    assert.equal(map.get('/'), '2026-01-01T10:00:00Z');
    assert.equal(map.get('/services/one/'), '2026-02-01T12:30:45Z');
    assert.equal(map.get('/services/'), '2026-03-01T01:02:03Z');
    assert.equal(map.has('/services/draft/'), false);
    assert.equal(map.has('/services/template/'), false);
  });
});

test('published dates must be UTC seconds and updatedDate cannot precede pubDate', async () => {
  await fixture(async (root, put) => {
    await put('articles', 'bad.yml', 'path: /articles/bad/\npubDate: "2026-01-01T10:00:00+07:00"\ndraft: false\n');
    await assert.rejects(buildSitemapLastmodMap(root), /YYYY-MM-DDTHH:mm:ssZ/);
    await put('articles', 'bad.yml', 'path: /articles/bad/\npubDate: "2026-02-01T10:00:00Z"\nupdatedDate: "2026-01-01T10:00:00Z"\ndraft: false\n');
    await assert.rejects(buildSitemapLastmodMap(root), /lebih awal/);
  });
});
