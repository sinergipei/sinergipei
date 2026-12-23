import assert from 'node:assert/strict';
import test from 'node:test';
import { siteIdentity } from '../src/site.mjs';
import { prepareFooterData } from '../src/lib/footer-data.mjs';
import { prepareNavigationData } from '../src/lib/navigation-data.mjs';

const pageEntries = [
  { data: { id: 1, draft: false, menuKey: 'home', menuLabel: 'Beranda', menuOrder: 1, path: '/' } },
  { data: { id: 2, draft: true, menuKey: 'services', menuLabel: 'Layanan', menuOrder: 2, path: '/services/' } },
];
const serviceEntries = [
  { data: { id: 3, draft: false, title: 'Pendampingan ISO', path: '/services/pendampingan-iso/', blocks: [{ type: 'hero', title: 'Konsultan ISO' }] } },
  { data: { id: 4, draft: true, title: 'Draft', path: '/services/draft/', blocks: [{ type: 'hero', title: 'Draft' }] } },
];

test('footer props come from site.yml and published collection entries', () => {
  const props = prepareFooterData({ site: siteIdentity, pageEntries, serviceEntries, currentServiceId: 3 });
  assert.equal(props.companyName, siteIdentity.legalName);
  assert.equal(props.labels.serviceClaimVerb, siteIdentity.footer.serviceClaimVerb);
  assert.equal(props.contact.phone, siteIdentity.contact.phone);
  assert.deepEqual(props.pages.map((item) => item.id), [1]);
  assert.deepEqual(props.services.map((item) => item.id), [3]);
  assert.equal(props.services[0].title, 'Konsultan ISO');
});

test('navigation includes the services entry and only published service links by default', () => {
  const props = prepareNavigationData({ site: siteIdentity, pageEntries, serviceEntries });
  assert.equal(props.ariaLabel, siteIdentity.navigation.ariaLabel);
  assert.deepEqual(props.items, [
    { key: 'home', label: 'Beranda', href: '/' },
    {
      key: 'services',
      label: 'Layanan',
      href: '/services/',
      children: [{ label: 'Pendampingan ISO', href: '/services/pendampingan-iso/' }],
    },
  ]);
});

test('navigation can include draft service links in local previews', () => {
  const props = prepareNavigationData({ site: siteIdentity, pageEntries, serviceEntries, includeDraftServices: true });
  const services = props.items.find((item) => item.key === 'services');
  assert.deepEqual(services.children.map((item) => item.href), [
    '/services/draft/',
    '/services/pendampingan-iso/',
  ]);
});
