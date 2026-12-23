import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { resolveSiteUrl } from './scripts/site-url.mjs';
import { buildSitemapLastmodMap } from './scripts/sitemap-lastmod.mjs';
import { validateContentIds } from './scripts/content-ids.mjs';

const contentRoot = new URL('./src/content/', import.meta.url);
await validateContentIds(contentRoot);
const lastmodByPath = await buildSitemapLastmodMap(contentRoot);

export default defineConfig({
  site: resolveSiteUrl(),
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({
    filter: (page) => lastmodByPath.has(new URL(page).pathname),
    serialize(item) {
      const lastmod = lastmodByPath.get(new URL(item.url).pathname);
      return lastmod ? { ...item, lastmod } : item;
    },
  })],
  vite: { plugins: [tailwindcss()] },
});
