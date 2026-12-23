export function selectFooterServices(entries, relatedIds = [], limit = 6) {
  if (limit <= 0) return [];
  const published = entries.filter(({ data }) =>
    data.draft === false
    && Number.isSafeInteger(data.id)
    && data.id > 0
    && typeof data.path === 'string'
    && data.path.startsWith('/services/')
    && typeof data.blocks?.find((block) => block.type === 'hero')?.title === 'string'
    && data.blocks.find((block) => block.type === 'hero').title.length > 0
  );

  const byId = new Map(published.map((entry) => [entry.data.id, entry]));
  const related = relatedIds.map((id) => byId.get(id)).filter(Boolean);
  const byPriority = (a, b) =>
    (a.data.footerOrder ?? Number.MAX_SAFE_INTEGER) - (b.data.footerOrder ?? Number.MAX_SAFE_INTEGER)
    || a.data.title.localeCompare(b.data.title, 'id');
  const featured = published.filter(({ data }) => data.footerFeatured === true).sort(byPriority);
  const fallback = [...published].sort(byPriority);

  const selected = [];
  const seen = new Set();
  for (const entry of [...related, ...featured, ...fallback]) {
    if (seen.has(entry.data.id)) continue;
    selected.push(entry);
    seen.add(entry.data.id);
    if (selected.length >= limit) break;
  }
  return selected;
}
