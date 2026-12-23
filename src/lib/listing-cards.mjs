/** Map published collection entries to ContentCard / BlockRenderer listing props. */
export function toListingCards(entries, kind) {
  return entries
    .filter((entry) => entry.data.draft === false)
    .map(({ data }) => ({
      id: data.id,
      kind,
      path: data.path,
      title: data.title,
      description: data.excerpt ?? data.description ?? data.intro ?? null,
      eyebrow: data.standard?.code ?? data.serviceType ?? data.programType ?? null,
      meta: data.dateLabel ?? data.duration ?? null,
      image: data.featuredImage?.src
        ? { src: data.featuredImage.src, alt: data.featuredImage.alt ?? '' }
        : null,
    }));
}
