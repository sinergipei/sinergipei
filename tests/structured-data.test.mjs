import assert from 'node:assert/strict';
import test from 'node:test';
import { createPageGraph, serializeJsonLd } from '../src/lib/structured-data.mjs';
import { siteIdentity } from '../src/site.mjs';

const base = {
  siteUrl: 'https://www.example.com',
  siteName: 'Konsultan ISO Contoh',
  siteLanguage: 'id',
  organization: { name: 'PT Contoh Konsultan' },
};
const page = {
  type: 'service', draft: false, id: 2, path: '/services/penerapan-iso/',
  title: 'Pendampingan Penerapan ISO', intro: 'Pendampingan penerapan sistem manajemen.', serviceType: 'konsultansi',
  metaDescription: 'Layanan pendampingan sistem manajemen.',
  pubDate: '2026-01-01T10:00:00Z', updatedDate: '2026-02-01T10:00:00Z',
};

test('service is a peer node, linked from WebPage and Organization', () => {
  const graph = createPageGraph({ ...base, page, breadcrumbs: [
    { name: 'Beranda', path: '/' }, { name: 'Layanan', path: '/services/' },
    { name: page.title, path: page.path },
  ] });
  const byType = Object.fromEntries(graph['@graph'].map((node) => [node['@type'], node]));
  assert.deepEqual(Object.keys(byType), ['Organization', 'WebSite', 'WebPage', 'Service', 'BreadcrumbList']);
  assert.deepEqual(byType.WebPage.mainEntity, { '@id': byType.Service['@id'] });
  assert.deepEqual(byType.Service.provider, { '@id': byType.Organization['@id'] });
  assert.equal(byType.Service.serviceType, 'konsultansi');
  assert.equal(byType.WebPage.dateModified, page.updatedDate);
  assert.equal(byType.WebPage.Service, undefined);
});

test('training, schedule, and article have their own entity types', () => {
  const training = createPageGraph({ ...base, page: { ...page, type: 'training' } });
  const schedule = createPageGraph({ ...base, page: { ...page, type: 'schedule', description: 'Jadwal pelatihan yang telah dikonfirmasi.', startDate: '2026-03-01T09:00:00+07:00', venue: { name: 'Ruang Pelatihan', city: 'Jakarta' } } });
  const article = createPageGraph({ ...base, page: { ...page, type: 'article' } });
  assert.ok(training['@graph'].some((node) => node['@type'] === 'Course'));
  assert.ok(schedule['@graph'].some((node) => node['@type'] === 'Event'));
  assert.ok(article['@graph'].some((node) => node['@type'] === 'Article'));
});

test('index ItemList includes only published entries; draft page is rejected', () => {
  const graph = createPageGraph({ ...base, page: { ...page, type: 'page', path: '/services/' }, listedEntries: [
    { type: 'service', draft: false, title: 'Layanan A', path: '/services/a/' },
    { type: 'service', draft: true, title: 'Layanan B', path: '/services/b/' },
  ] });
  const list = graph['@graph'].find((node) => node['@type'] === 'ItemList');
  assert.equal(list.numberOfItems, 1);
  assert.equal(list.itemListElement[0].item['@id'], 'https://www.example.com/services/a/#service');
  assert.throws(() => createPageGraph({ ...base, page: { ...page, draft: true } }), /hanya untuk entri terbit/);
});

test('serialization escapes script terminators', () => {
  const text = serializeJsonLd(createPageGraph({ ...base, page: { ...page, title: '</script><img>' } }));
  assert.equal(text.includes('</script>'), false);
  assert.ok(text.includes('\\u003c/script>'));
});

test('verified company name and phone appear in Organization node', () => {
  assert.equal(siteIdentity.legalName, 'PT. Pei Sinergi Indonesia');
  assert.equal(siteIdentity.contact.phone, '+62 811-8339-6807');
  assert.equal(siteIdentity.contact.phoneHref, 'tel:+6281183396807');
  assert.equal(siteIdentity.contact.whatsappHref, 'https://wa.me/6281183396807');
  const graph = createPageGraph({ ...base, siteName: siteIdentity.brandName, siteLanguage: siteIdentity.language, organization: siteIdentity.organization, page });
  const company = graph['@graph'].find((node) => node['@type'] === 'Organization');
  assert.equal(company.name, siteIdentity.legalName);
  assert.equal(company.telephone, '+6281183396807');
});
