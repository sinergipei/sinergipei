/** Extract rendered headings from an HTML document, ignoring non-visible markup. */
export function extractHeadings(html) {
  const visible = String(html).replace(/<(script|style|svg|template)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  return [...visible.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({
    level: Number(match[1]),
    text: match[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(),
  }));
}

/** Validate one H1 first and strictly sequential heading levels (no skipped level). */
export function validateHeadings(html, label = 'halaman') {
  const headings = extractHeadings(html);
  const errors = [];
  const h1Count = headings.filter((heading) => heading.level === 1).length;
  if (h1Count !== 1) errors.push(`${label}: wajib tepat satu H1 (ditemukan ${h1Count}).`);

  let previous = 0;
  for (const heading of headings) {
    if (previous === 0 && heading.level !== 1) {
      errors.push(`${label}: heading pertama harus H1, ditemukan H${heading.level} "${heading.text}".`);
    } else if (previous > 0 && heading.level > previous + 1) {
      errors.push(`${label}: loncat tingkat H${previous} → H${heading.level} pada "${heading.text}".`);
    }
    previous = heading.level;
  }
  return errors;
}
