import { selectFooterServices } from './footer-services.mjs';

/** Build the complete display title used by the hero and footer. */
function getServiceDisplayTitle(blocks = []) {
  const hero = blocks.find((block) => block.type === 'hero');
  if (!hero) return '';
  return [hero.title, hero.titleAccent]
    .filter((part) => typeof part === 'string' && part.trim())
    .map((part) => part.trim())
    .join(' ');
}

/** Prepare display props from YAML collection entries before rendering SiteFooter. */
export function prepareFooterData({ site, pageEntries, serviceEntries, currentServiceId = null, relatedServiceIds = [] }) {
  const pageItems = pageEntries
    .filter(({ data }) => data.draft === false && typeof data.menuLabel === 'string' && typeof data.path === 'string')
    .sort((a, b) => (a.data.menuOrder ?? Number.MAX_SAFE_INTEGER) - (b.data.menuOrder ?? Number.MAX_SAFE_INTEGER))
    .map(({ data }) => ({ id: data.id, path: data.path, menuLabel: data.menuLabel }));
  const relatedIds = [currentServiceId, ...relatedServiceIds].filter((id) => Number.isSafeInteger(id) && id > 0);
  const serviceItems = selectFooterServices(serviceEntries, relatedIds)
    .map(({ data }) => ({ id: data.id, path: data.path, title: getServiceDisplayTitle(data.blocks) }));

  return {
    brandLabel: site.brandName,
    brandWordmark:
      typeof site.brandWordmark?.primary === 'string' && typeof site.brandWordmark?.accent === 'string'
        ? { primary: site.brandWordmark.primary, accent: site.brandWordmark.accent }
        : { primary: site.brandName, accent: null },
    companyName: site.legalName,
    brandDescription: site.brandDescription ?? null,
    contact: site.contact,
    labels: site.footer,
    pages: pageItems,
    services: serviceItems,
  };
}
