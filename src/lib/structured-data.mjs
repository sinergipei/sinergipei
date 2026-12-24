const utcSeconds = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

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

/** One graph with peer entities linked by @id, following TNV's graph structure. */
export function createPageGraph({ siteUrl, siteName, siteLanguage, organization, page, breadcrumbs = [], listedEntries = [] }) {
  const site = new URL(siteUrl);
  if (!['http:', 'https:'].includes(site.protocol)) throw new Error('siteUrl harus HTTP(S).');
  const origin = site.origin;
  const siteRoot = `${origin}/`;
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

  const organizationId = `${siteRoot}#organization`;
  const webpageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;

  const graph = [];

  graph.push({
    '@type': 'Organization',
    '@id': organizationId,
    name: company,
    url: siteRoot,
    ...(telephone ? { telephone } : {}),
    ...(organization?.address ? { address: organization.address } : {}),
  });

  const visibleEntries = listedEntries.filter((entry) => entry.draft === false);
  const isIndex = page.type === 'page' && visibleEntries.length > 0;
  const webpage = {
    '@type': isIndex ? 'CollectionPage' : 'WebPage',
    '@id': webpageId,
    url,
    name: title,
    description,
  };
  graph.push(webpage);

  if (page.type === 'service') {
    const service = {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: title,
      description: requiredText(page.intro || page.description, 'service.intro'),
      url,
      provider: { '@id': organizationId },
    };
    if (page.featuredImage?.src) service.image = new URL(page.featuredImage.src, origin).href;
    if (page.serviceType) service.serviceType = page.serviceType;
    graph.push(service);
  } else if (page.type === 'training') {
    graph.push({
      '@type': 'Course',
      '@id': `${url}#course`,
      name: title,
      description: requiredText(page.intro || page.description, 'training.intro'),
      url,
      provider: { '@id': organizationId },
    });
  } else if (page.type === 'schedule') {
    const startDate = requiredText(page.startDate, 'schedule.startDate');
    if (Number.isNaN(Date.parse(startDate))) throw new Error('schedule.startDate tidak valid.');
    const event = {
      '@type': 'Event',
      '@id': `${url}#event`,
      name: title,
      description: requiredText(page.description, 'schedule.description'),
      url,
      startDate,
    };
    if (page.endDate) event.endDate = page.endDate;
    graph.push(event);
  } else if (page.type === 'article') {
    const article = {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: title,
      description: requiredText(page.intro || page.description, 'article.intro'),
      url,
      datePublished: published,
      dateModified: modified,
      publisher: { '@id': organizationId },
    };
    if (page.featuredImage?.src) article.image = new URL(page.featuredImage.src, origin).href;
    graph.push(article);
  }

  for (const block of page.blocks ?? []) {
    if (block.type === 'faq') {
      const faqItems = (Array.isArray(page.faq) && page.faq.length)
        ? page.faq
        : (Array.isArray(block.items) ? block.items : []);
      if (faqItems.length) graph.push({
        '@type': 'FAQPage',
        '@id': `${url}#${requiredText(block.id, 'faq.id')}`,
        mainEntity: faqItems.map((item, index) => ({
          '@type': 'Question',
          name: requiredText(item.question, `faq.items[${index}].question`),
          acceptedAnswer: {
            '@type': 'Answer',
            text: requiredText(item.answer, `faq.items[${index}].answer`),
          },
        })),
      });
    }
    if (block.type === 'howto' && Array.isArray(block.steps) && block.steps.length) {
      graph.push({
        '@type': 'HowTo',
        '@id': `${url}#${requiredText(block.id, 'howto.id')}`,
        name: requiredText(block.title, 'howto.title'),
        step: block.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: requiredText(step.title, `howto.steps[${index}].title`),
          text: requiredText(step.description ?? step.title, `howto.steps[${index}].description`),
        })),
      });
    }
  }

  if (page.type === 'service') {
    const hero = page.blocks?.find((block) => block.type === 'hero');
    if (hero?.description) {
      const heroName = hero.title + (hero.titleAccent ? ` ${hero.titleAccent}` : '');
      graph.push({
        '@type': 'DefinedTerm',
        '@id': `${url}#defined-term`,
        name: requiredText(heroName, 'service.hero.title'),
        description: requiredText(hero.description, 'service.hero.description'),
        url: `${url}#${requiredText(hero.id, 'service.hero.id')}`,
      });
    }
  }

  if (isIndex) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#itemlist`,
      itemListElement: visibleEntries.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: requiredText(entry.title, 'listedEntry.title'),
        item: canonicalUrl(entry.path, origin),
      })),
    });
  }

  if (breadcrumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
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
