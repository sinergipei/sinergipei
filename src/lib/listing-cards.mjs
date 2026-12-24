/** Map collection entries to ContentCard / BlockRenderer listing props. */
export function toListingCards(entries, kind, { includeDraft = false } = {}) {
  return entries
    .filter((entry) => includeDraft || entry.data.draft === false)
    .map(({ data }) => ({
      id: data.id,
      categoryIds: data.categoryIds ?? [],
      kind,
      path: data.path,
      title: data.title,
      description: data.excerpt ?? data.description ?? data.intro ?? null,
      eyebrow: data.standard?.code ?? data.serviceType ?? data.programType ?? null,
      meta: data.dateLabel ?? data.duration ?? null,
      image: data.featuredImage?.src
        ? { src: data.featuredImage.src, alt: data.featuredImage.alt?.trim() || data.title }
        : null,
    }));
}
