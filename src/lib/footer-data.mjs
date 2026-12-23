import { selectFooterServices } from './footer-services.mjs';

/** Prepare display props from YAML collection entries before rendering SiteFooter. */
export function prepareFooterData({ site, pageEntries, serviceEntries, currentServiceId = null, relatedServiceIds = [] }) {
  const pageItems = pageEntries
    .filter(({ data }) => data.draft === false && typeof data.menuLabel === 'string' && typeof data.path === 'string')
    .sort((a, b) => (a.data.menuOrder ?? Number.MAX_SAFE_INTEGER) - (b.data.menuOrder ?? Number.MAX_SAFE_INTEGER))
    .map(({ data }) => ({ id: data.id, path: data.path, menuLabel: data.menuLabel }));
  const relatedIds = [currentServiceId, ...relatedServiceIds].filter((id) => Number.isSafeInteger(id) && id > 0);
  const serviceItems = selectFooterServices(serviceEntries, relatedIds)
    .map(({ data }) => ({ id: data.id, path: data.path, title: data.blocks.find((block) => block.type === 'hero').title }));

  return {
    brandLabel: site.brandName,
    companyName: site.legalName,
    brandDescription: site.brandDescription ?? null,
    contact: site.contact,
    labels: site.footer,
    pages: pageItems,
    services: serviceItems,
  };
}
