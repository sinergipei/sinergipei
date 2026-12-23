const menuKeys = new Set(['home', 'services', 'trainings', 'schedules', 'articles']);

/** Build SiteNavigation props entirely from pages YAML and site.yml. */
export function prepareNavigationData({ site, pageEntries }) {
  const items = pageEntries
    .filter(({ data }) => data.draft === false && menuKeys.has(data.menuKey)
      && typeof data.menuLabel === 'string' && typeof data.path === 'string')
    .sort((a, b) => (a.data.menuOrder ?? Number.MAX_SAFE_INTEGER) - (b.data.menuOrder ?? Number.MAX_SAFE_INTEGER))
    .map(({ data }) => ({ key: data.menuKey, label: data.menuLabel, href: data.path }));
  return { items, ariaLabel: site.navigation.ariaLabel };
}
