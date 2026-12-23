/** Return the origin used by Astro.site, canonical URLs, metadata, and sitemaps. */
export function resolveSiteUrl(env = process.env) {
  const explicit = env.SITE_URL?.trim();
  const vercelEnvironment = env.VERCEL_ENV?.trim();
  const vercelDeployment = env.VERCEL_URL?.trim();
  const vercelProduction = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

  if (!explicit && vercelEnvironment === 'production'
    && vercelProduction && !vercelProduction.endsWith('.vercel.app')) {
    throw new Error('Domain produksi khusus harus menetapkan SITE_URL=https://www.<domain> agar host kanonik www eksplisit.');
  }

  let candidate = explicit;
  if (!candidate && vercelEnvironment === 'production') {
    candidate = vercelProduction || vercelDeployment;
  } else if (!candidate && vercelEnvironment === 'preview') {
    candidate = vercelDeployment || env.VERCEL_BRANCH_URL?.trim();
  } else if (!candidate && vercelEnvironment === 'development') {
    candidate = vercelDeployment;
  }

  if (!candidate) {
    throw new Error('SITE_URL belum ditetapkan. Isi URL lengkap untuk build lokal/produksi, atau aktifkan system environment variables di Vercel.');
  }
  if (explicit && !explicit.includes('://')) {
    throw new Error('SITE_URL harus diawali http:// atau https://.');
  }

  const withScheme = candidate.includes('://') ? candidate : `https://${candidate}`;
  let url;
  try {
    url = new URL(withScheme);
  } catch {
    throw new Error(`SITE_URL tidak valid: ${candidate}`);
  }
  if (!['http:', 'https:'].includes(url.protocol)
    || !url.hostname
    || url.username
    || url.password
    || url.pathname !== '/'
    || url.search
    || url.hash) {
    throw new Error(`SITE_URL harus berupa origin HTTP(S) tanpa path, query, atau fragmen: ${candidate}`);
  }
  if (vercelEnvironment === 'production'
    && vercelProduction && !vercelProduction.endsWith('.vercel.app')
    && (url.protocol !== 'https:' || !url.hostname.startsWith('www.'))) {
    throw new Error('SITE_URL untuk domain produksi khusus harus memakai https://www.<domain>.');
  }
  return url.origin;
}
