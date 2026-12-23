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
  { data: { id: 3, draft: false, title: 'Pendampingan ISO', path: '/services/pendampingan-iso/' } },
  { data: { id: 4, draft: true, title: 'Draft', path: '/services/draft/' } },
];

test('footer props come from site.yml and published collection entries', () => {
  const props = prepareFooterData({ site: siteIdentity, pageEntries, serviceEntries, currentServiceId: 3 });
  assert.equal(props.companyName, siteIdentity.legalName);
  assert.equal(props.labels.serviceClaimVerb, siteIdentity.footer.serviceClaimVerb);
  assert.equal(props.contact.phone, siteIdentity.contact.phone);
  assert.deepEqual(props.pages.map((item) => item.id), [1]);
  assert.deepEqual(props.services.map((item) => item.id), [3]);
});

test('navigation label and visible items come from YAML', () => {
  const props = prepareNavigationData({ site: siteIdentity, pageEntries });
  assert.equal(props.ariaLabel, siteIdentity.navigation.ariaLabel);
  assert.deepEqual(props.items, [{ key: 'home', label: 'Beranda', href: '/' }]);
});
