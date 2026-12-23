import assert from 'node:assert/strict';
import test from 'node:test';
import { extractHeadings, validateHeadings } from '../scripts/headings.mjs';

test('extracts visible headings and ignores scripts, styles, and SVG text', () => {
  const html = `<svg><h9>ikon</h9></svg><script>const x = '<h3>aman</h3>';</script>
    <h1>Judul</h1><h2>Bagian <em>pertama</em></h2><h3>Subbagian</h3><h4>Detail</h4>`;
  assert.deepEqual(extractHeadings(html).map((h) => h.level), [1, 2, 3, 4]);
  assert.deepEqual(extractHeadings(html).map((h) => h.text), ['Judul', 'Bagian pertama', 'Subbagian', 'Detail']);
});

test('accepts one H1 followed by sequential levels without skipping', () => {
  const html = '<h1>Judul</h1><h2>A</h2><h3>A1</h3><h4>A1a</h4><h2>B</h2><h3>B1</h3>';
  assert.deepEqual(validateHeadings(html), []);
});

test('rejects skipped levels, missing H1, duplicate H1, and H2 before H1', () => {
  assert.match(validateHeadings('<h1>A</h1><h3>B</h3>').join('\n'), /H1 → H3/);
  assert.match(validateHeadings('<h1>A</h1><h2>B</h2><h4>C</h4>').join('\n'), /H2 → H4/);
  assert.match(validateHeadings('<h2>A</h2><h3>B</h3>').join('\n'), /heading pertama harus H1/);
  assert.match(validateHeadings('<h1>A</h1><h1>B</h1>').join('\n'), /tepat satu H1/);
});
