// @ts-check
import { defineConfig } from 'astro/config';
import { isIP } from 'node:net';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import privacyAssets from './scripts/privacy-assets.mjs';

const productionOrigin = 'https://genesismorales.dev/';

const reservedDomains = [
  'example', 'example.com', 'example.net', 'example.org', 'invalid',
  'test', 'localhost', 'local', 'internal', 'home.arpa',
];

/** @param {string} [input] */
export function resolvePublicSite(input) {
  const value = input?.trim();
  if (!value) return undefined;

  const error = new Error('PORTFOLIO_SITE_URL debe ser un origen HTTPS público, sin puerto, ruta, credenciales, consulta ni fragmento.');
  if (!/^https:\/\/[^:/?#\\@\s]+\/?$/i.test(value)) throw error;

  let url;
  try {
    url = new URL(value);
  } catch {
    throw error;
  }

  const { hostname } = url;
  const labels = hostname.split('.');
  const validLabels = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  if (
    labels.length < 2 || hostname.length > 253 || isIP(hostname) ||
    !labels.every((label) => validLabels.test(label)) ||
    reservedDomains.some((domain) => hostname === domain || hostname.endsWith('.' + domain))
  ) throw error;

  return url.origin + '/';
}

/** @param {string} [site] */
export function createPortfolioConfig(site) {
  return defineConfig({
    site,
    vite: {
      plugins: [tailwindcss()],
    },
    integrations: [...(site ? [sitemap()] : []), privacyAssets()],
  });
}

function siteForEnvironment() {
  const environment = process.env.VERCEL_ENV;
  if (environment && environment !== 'production') return undefined;

  const site = resolvePublicSite(process.env.PORTFOLIO_SITE_URL);
  if (environment === 'production' && site !== productionOrigin) {
    throw new Error(`PORTFOLIO_SITE_URL en Vercel Production debe ser ${productionOrigin}`);
  }

  return site;
}

export default createPortfolioConfig(siteForEnvironment());
