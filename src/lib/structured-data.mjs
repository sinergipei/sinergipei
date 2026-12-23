const utcSeconds = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const entityFragments = {
  service: 'service',
  training: 'course',
  schedule: 'event',
  article: 'article',
};

function requiredText(value, name) {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${name} wajib berupa teks terverifikasi.`);
  return value.trim();
}

function canonicalUrl(path, origin) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')
    || !path.endsWith('/') || /[?#]/.test(path)) {
    throw new Error(`Path kanonik tidak valid: ${path}`);
  }
  return new URL(path, origin).href;
}

function date(value, name) {
  if (typeof value !== 'string' || !utcSeconds.test(value)
    || Number.isNaN(Date.parse(value))
    || new Date(value).toISOString().replace('.000Z', 'Z') !== value) {
    throw new Error(`${name} harus UTC sampai detik.`);
  }
  return value;
}

function reference(id) { return { '@id': id }; }

/** One graph with peer entities linked by @id, following TNV's graph structure. */
export function createPageGraph({ siteUrl, siteName, siteLanguage, organization, page, breadcrumbs = [], listedEntries = [] }) {
  const site = new URL(siteUrl);
  if (!['http:', 'https:'].includes(site.protocol)) throw new Error('siteUrl harus HTTP(S).');
  const origin = `${site.origin}/`;
  const name = requiredText(siteName, 'siteName');
  const company = requiredText(organization?.name, 'organization.name');
  const telephone = organization?.telephone;
  if (telephone != null && !/^\+[1-9]\d{7,14}$/.test(telephone)) {
    throw new Error('organization.telephone harus nomor E.164 yang valid.');
  }
  if (page?.draft !== false) throw new Error('JSON-LD hanya untuk entri terbit.');

  const url = canonicalUrl(page.path, origin);
  const title = requiredText(page.title, 'page.title');
  const description = requiredText(page.metaDescription || page.intro || page.description, 'page.description');
  const published = date(page.pubDate, 'pubDate');
  const modified = date(page.updatedDate ?? page.pubDate, 'updatedDate');
  if (modified < published) throw new Error('updatedDate lebih awal dari pubDate.');

  const organizationId = `${origin}#organization`;
  const websiteId = `${origin}#website`;
  const webpageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;
  const graph = [
    { '@type': 'Organization', '@id': organizationId, name: company, url: origin,
      ...(telephone ? { telephone } : {}) },
    { '@type': 'WebSite', '@id': websiteId, name, url: origin, publisher: reference(organizationId) },
  ];

  const entityFragment = entityFragments[page.type];
  const entityId = entityFragment ? `${url}#${entityFragment}` : null;
  const visibleEntries = listedEntries.filter((entry) => entry.draft === false);
  const isIndex = page.type === 'page' && visibleEntries.length > 0;
  const itemListId = isIndex ? `${url}#itemlist` : null;
  const webpage = {
    '@type': isIndex ? 'CollectionPage' : 'WebPage',
    '@id': webpageId,
    url,
    name: title,
    description,
    inLanguage: requiredText(page.lang || siteLanguage, 'language'),
    datePublished: published,
    dateModified: modified,
    isPartOf: reference(websiteId),
    publisher: reference(organizationId),
    ...(entityId ? { mainEntity: reference(entityId) } : {}),
    ...(itemListId ? { mainEntity: reference(itemListId) } : {}),
    ...(breadcrumbs.length ? { breadcrumb: reference(breadcrumbId) } : {}),
  };
  graph.push(webpage);

  for (const block of page.blocks ?? []) {
    if (block.type !== 'faq' || !Array.isArray(block.items) || block.items.length === 0) continue;
    const faqId = `${url}#faq-${requiredText(block.id, 'faq.id')}`;
    graph.push({
      '@type': 'FAQPage',
      '@id': faqId,
      name: requiredText(block.title, 'faq.title'),
      mainEntity: block.items.map((item, index) => ({
        '@type': 'Question',
        name: requiredText(item.question, `faq.items[${index}].question`),
        acceptedAnswer: {
          '@type': 'Answer',
          text: requiredText(item.answer, `faq.items[${index}].answer`),
        },
      })),
      mainEntityOfPage: reference(webpageId),
      ...(entityId ? { about: reference(entityId) } : {}),
    });
  }

  if (page.type === 'service') {
    graph.push({
      '@type': 'Service', '@id': entityId, name: title,
      description: requiredText(page.intro || page.description, 'service.intro'),
      url, ...(page.serviceType ? { serviceType: page.serviceType } : {}),
      provider: reference(organizationId), mainEntityOfPage: reference(webpageId),
      ...(page.featuredImage?.src ? { image: new URL(page.featuredImage.src, origin).href } : {}),
    });
    const hero = page.blocks?.find((block) => block.type === 'hero');
    if (hero?.description) {
      graph.push({
        '@type': 'DefinedTerm',
        '@id': `${url}#defined-term`,
        name: requiredText(hero.title, 'service.hero.title'),
        description: requiredText(hero.description, 'service.hero.description'),
        url: `${url}#${requiredText(hero.id, 'service.hero.id')}`,
        mainEntityOfPage: reference(webpageId),
      });
    }
    for (const block of page.blocks ?? []) {
      if (block.type !== 'howto' || !Array.isArray(block.steps) || block.steps.length === 0) continue;
      const howToId = `${url}#howto-${requiredText(block.id, 'howto.id')}`;
      graph.push({
        '@type': 'HowTo',
        '@id': howToId,
        name: requiredText(block.title, 'howto.title'),
        step: block.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: requiredText(step.title, `howto.steps[${index}].title`),
          ...(step.description ? { text: requiredText(step.description, `howto.steps[${index}].description`) } : {}),
        })),
        mainEntityOfPage: reference(webpageId),
        about: reference(entityId),
      });
    }
  } else if (page.type === 'training') {
    graph.push({
      '@type': 'Course', '@id': entityId, name: title,
      description: requiredText(page.intro || page.description, 'training.intro'),
      url, provider: reference(organizationId), mainEntityOfPage: reference(webpageId),
    });
  } else if (page.type === 'schedule') {
    const startDate = requiredText(page.startDate, 'schedule.startDate');
    if (Number.isNaN(Date.parse(startDate))) throw new Error('schedule.startDate tidak valid.');
    const venue = page.venue || {};
    const address = venue.address || venue.city || venue.province
      ? { '@type': 'PostalAddress',
          ...(venue.address ? { streetAddress: venue.address } : {}),
          ...(venue.city ? { addressLocality: venue.city } : {}),
          ...(venue.province ? { addressRegion: venue.province } : {}),
          ...(venue.countryCode ? { addressCountry: venue.countryCode } : {}) }
      : null;
    graph.push({
      '@type': 'Event', '@id': entityId, name: title,
      description: requiredText(page.description, 'schedule.description'),
      url, startDate,
      ...(page.endDate ? { endDate: page.endDate } : {}),
      ...(venue.name || address ? { location: { '@type': 'Place', ...(venue.name ? { name: venue.name } : {}), ...(address ? { address } : {}) } } : {}),
      mainEntityOfPage: reference(webpageId),
    });
  } else if (page.type === 'article') {
    graph.push({
      '@type': 'Article', '@id': entityId, headline: title,
      description: requiredText(page.intro || page.description, 'article.intro'),
      url, datePublished: published, dateModified: modified,
      publisher: reference(organizationId), mainEntityOfPage: reference(webpageId),
      ...(page.featuredImage?.src ? { image: new URL(page.featuredImage.src, origin).href } : {}),
    });
  } else if (page.type !== 'page') {
    throw new Error(`Jenis entri JSON-LD tidak dikenal: ${page.type}`);
  }

  if (itemListId) {
    graph.push({
      '@type': 'ItemList', '@id': itemListId,
      numberOfItems: visibleEntries.length,
      itemListElement: visibleEntries.map((entry, index) => {
        const entryUrl = canonicalUrl(entry.path, origin);
        const fragment = entityFragments[entry.type];
        return { '@type': 'ListItem', position: index + 1,
          name: requiredText(entry.title, 'listedEntry.title'),
          item: reference(fragment ? `${entryUrl}#${fragment}` : `${entryUrl}#webpage`) };
      }),
    });
  }

  if (breadcrumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList', '@id': breadcrumbId,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1,
        name: requiredText(crumb.name, 'breadcrumb.name'),
        item: canonicalUrl(crumb.path, origin),
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Keep JSON-LD content from closing its own script element. */
export function serializeJsonLd(graph) {
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
