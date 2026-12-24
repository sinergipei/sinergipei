import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';

function readSiteYml() {
  const candidates = [
    fileURLToPath(new URL('./content/site.yml', import.meta.url)),
    resolve(process.cwd(), 'src/content/site.yml'),
  ];
  for (const file of candidates) {
    try {
      return readFileSync(file, 'utf8');
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
  }
  throw new Error('src/content/site.yml tidak ditemukan.');
}

const source = readSiteYml();
const document = parseDocument(source, { uniqueKeys: true });
if (document.errors.length) throw new Error(`src/content/site.yml: ${document.errors[0].message}`);

const data = document.toJS();
if (typeof data?.legalName !== 'string' || !data.legalName.trim()) throw new Error('site.yml: legalName wajib diisi.');
if (typeof data?.brandName !== 'string' || !data.brandName.trim()) throw new Error('site.yml: brandName wajib diisi.');
if (data.brandWordmark !== undefined && data.brandWordmark !== null) {
  if (typeof data.brandWordmark?.primary !== 'string' || !data.brandWordmark.primary.trim()) throw new Error('site.yml: brandWordmark.primary wajib diisi.');
  if (typeof data.brandWordmark?.accent !== 'string' || !data.brandWordmark.accent.trim()) throw new Error('site.yml: brandWordmark.accent wajib diisi.');
}
if (typeof data?.siteName !== 'string' || !data.siteName.trim()) throw new Error('site.yml: siteName wajib diisi.');
if (typeof data?.language !== 'string' || !data.language.trim()) throw new Error('site.yml: language wajib diisi.');
if (!/^\+[1-9]\d{7,14}$/.test(data?.contact?.phoneE164)) throw new Error('site.yml: contact.phoneE164 tidak valid.');
if (data.contact.phoneHref !== `tel:${data.contact.phoneE164}`) throw new Error('site.yml: phoneHref tidak cocok dengan phoneE164.');
if (data.contact.whatsappHref !== `https://wa.me/${data.contact.phoneE164.slice(1)}`) throw new Error('site.yml: whatsappHref tidak cocok dengan phoneE164.');
for (const [group, keys] of Object.entries({
  navigation: ['ariaLabel', 'skipToContentLabel', 'breadcrumbAriaLabel'],
  footer: ['serviceClaimVerb', 'pagesAriaLabel', 'pagesHeading', 'servicesAriaLabel', 'servicesHeading', 'allServicesLabel', 'allServicesHref', 'contactHeading', 'phoneLabel', 'whatsappLabel', 'copyrightSymbol', 'backToTopLabel', 'backToTopHref'],
  cards: ['detailActionLabel'],
})) {
  for (const key of keys) {
    if (typeof data[group]?.[key] !== 'string' || !data[group][key].trim()) throw new Error(`site.yml: ${group}.${key} wajib diisi.`);
  }
}

const address = data.address
  ? {
      '@type': 'PostalAddress',
      streetAddress: data.address.streetAddress,
      addressLocality: data.address.addressLocality,
      addressRegion: data.address.addressRegion,
      postalCode: data.address.postalCode,
      addressCountry: data.address.addressCountry,
    }
  : null;

/** Global copy and identity come from site.yml; components receive them as props. */
export const siteIdentity = {
  ...data,
  organization: { name: data.legalName, telephone: data.contact.phoneE164, ...(address ? { address } : {}) },
};
