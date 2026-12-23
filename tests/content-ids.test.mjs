import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { validateContentIds } from '../scripts/content-ids.mjs';

async function fixture(run) {
  const root = await mkdtemp(join(tmpdir(), 'iso-ids-'));
  const put = async (collection, name, source) => {
    const directory = join(root, collection);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, name), source);
  };
  try { await run(root, put); } finally { await rm(root, { recursive: true, force: true }); }
}

test('IDs are global positive integers, including drafts; templates are skipped', async () => {
  await fixture(async (root, put) => {
    await put('pages', 'home.yml', 'id: 1\ndraft: true\n');
    await put('pages', '_template.yml', 'id: null\n');
    await put('services', 'service.yml', 'id: 2\ndraft: true\n');
    const ids = await validateContentIds(root);
    assert.deepEqual([...ids.keys()], [1, 2]);
    await put('articles', 'article.yml', 'id: 2\ndraft: false\n');
    await assert.rejects(validateContentIds(root), /ID global duplikat 2/);
  });
});

test('invalid IDs and changed home ID fail validation', async () => {
  await fixture(async (root, put) => {
    await put('pages', 'home.yml', 'id: 1\n');
    await put('trainings', 'training.yml', 'id: 0\n');
    await assert.rejects(validateContentIds(root), /integer positif/);
    await put('trainings', 'training.yml', 'id: "2"\n');
    await assert.rejects(validateContentIds(root), /integer positif/);
    await put('trainings', 'training.yml', 'id: 2\n');
    await put('pages', 'home.yml', 'id: 3\n');
    await assert.rejects(validateContentIds(root), /ID beranda harus 1/);
  });
});
