/** Breadcrumb trail derived from published pages/*.yml, mirroring TNV's siteCrumb resolution. */
export function prepareBreadcrumbs({ pageEntries = [], trailPaths = [], current }) {
  const published = pageEntries.filter(({ data }) => data.draft === false);
  const crumbFor = (path) => {
    const entry = published.find(({ data }) => data.path === path);
    if (!entry) throw new Error(`Tidak ada halaman terbit untuk breadcrumb "${path}".`);
    return { label: entry.data.menuLabel ?? entry.data.title, href: entry.data.path };
  };
  const items = [...trailPaths.map(crumbFor), { label: current.title }];
  const jsonLd = [
    ...items.slice(0, -1).map((item) => ({ name: item.label, path: item.href })),
    { name: current.title, path: current.path },
  ];
  return { items, jsonLd };
}
