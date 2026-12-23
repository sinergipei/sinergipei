import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveSiteUrl } from '../scripts/site-url.mjs';

test('SITE_URL overrides platform URLs and accepts local .lan', () => {
  assert.equal(resolveSiteUrl({ SITE_URL: 'http://konsultan-iso.lan', VERCEL_ENV: 'preview', VERCEL_URL: 'preview.vercel.app' }), 'http://konsultan-iso.lan');
  assert.equal(resolveSiteUrl({ SITE_URL: 'https://konsultan-iso.lan/' }), 'https://konsultan-iso.lan');
});

test('Vercel preview uses the preview deployment origin', () => {
  assert.equal(resolveSiteUrl({ VERCEL_ENV: 'preview', VERCEL_URL: 'konsultan-iso-git-main.vercel.app', VERCEL_PROJECT_PRODUCTION_URL: 'example.com' }), 'https://konsultan-iso-git-main.vercel.app');
});

test('Vercel production uses the production domain', () => {
  assert.equal(resolveSiteUrl({ SITE_URL: 'https://www.konsultaniso.co.id', VERCEL_ENV: 'production', VERCEL_URL: 'konsultan-iso-abc.vercel.app', VERCEL_PROJECT_PRODUCTION_URL: 'konsultaniso.co.id' }), 'https://www.konsultaniso.co.id');
  assert.equal(resolveSiteUrl({ VERCEL_ENV: 'production', VERCEL_URL: 'konsultan-iso.vercel.app' }), 'https://konsultan-iso.vercel.app');
  assert.throws(() => resolveSiteUrl({ VERCEL_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'konsultaniso.co.id' }), /host kanonik www/);
  assert.throws(() => resolveSiteUrl({ SITE_URL: 'https://konsultaniso.co.id', VERCEL_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'konsultaniso.co.id' }), /https:\/\/www/);
});

test('missing or malformed origins fail instead of leaking a placeholder', () => {
  assert.throws(() => resolveSiteUrl({}), /SITE_URL belum ditetapkan/);
  assert.throws(() => resolveSiteUrl({ SITE_URL: 'example.com' }), /harus diawali/);
  assert.throws(() => resolveSiteUrl({ SITE_URL: 'https://example.com/subpath' }), /origin HTTP/);
  assert.throws(() => resolveSiteUrl({ SITE_URL: 'javascript:alert(1)' }), /harus diawali/);
});
