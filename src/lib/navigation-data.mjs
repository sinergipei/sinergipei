const menuKeys = new Set(['home', 'services', 'trainings', 'schedules', 'articles']);

/** Build SiteNavigation props from pages.yml, site.yml, and service entries. */
export function prepareNavigationData({ site, pageEntries, serviceEntries = [], includeDraftServices = false }) {
  const pages = pageEntries
    .filter(({ data }) => data.draft === false && menuKeys.has(data.menuKey)
      && typeof data.menuLabel === 'string' && typeof data.path === 'string')
    .sort((a, b) => (a.data.menuOrder ?? Number.MAX_SAFE_INTEGER) - (b.data.menuOrder ?? Number.MAX_SAFE_INTEGER))
    .map(({ data }) => ({ key: data.menuKey, label: data.menuLabel, href: data.path }));

  // Keep the services entry discoverable while its landing-page copy is still draft.
  if (!pages.some((item) => item.key === 'services')) {
    const servicesPage = pageEntries.find(({ data }) => data.menuKey === 'services'
      && typeof data.menuLabel === 'string' && typeof data.path === 'string');
    pages.push({
      key: 'services',
      label: servicesPage?.data.menuLabel ?? 'Layanan',
      href: servicesPage?.data.path ?? '/services/',
    });
  }

  const serviceLinks = serviceEntries
    .filter(({ data }) => (includeDraftServices || data.draft === false)
      && typeof data.title === 'string' && typeof data.path === 'string')
    .sort((a, b) => a.data.title.localeCompare(b.data.title, 'id'))
    .map(({ data }) => ({ label: data.menuLabel ?? (data.standard?.code ? `Konsultan ${data.standard.code}` : data.title), href: data.path }));

  const servicesItem = pages.find((item) => item.key === 'services');
  if (servicesItem) servicesItem.children = serviceLinks;

  return { items: pages, ariaLabel: site.navigation.ariaLabel };
}
