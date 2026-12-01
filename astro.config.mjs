// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import articleIds from './src/lib/markdown/article-ids.mjs';

export default defineConfig({
  site: 'https://endurowintertrophy.it',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // Legacy URLs from the previous Aruba SuperSite → new structure (preserves inbound links & SEO).
  redirects: {
    '/home': '/',
    '/rd5sestri': '/gare/rd5-riva-trigoso/',
    '/sestri-levante': '/gare/rd1-sestri-levante/',
    '/sestri-levante2': '/gare/rd1-sestri-levante/',
    '/programma-e-procedure-di-garaprogramma-varese': '/gare/rd5-riva-trigoso/#programma',
    '/iscrizioni-e-promo': '/iscrizioni/',
    '/info-importanti': '/info/',
    '/ebike': '/info/#ebike',
    '/spazi-gazebo': '/info/#gazebo',
    '/report-tappa': '/news/rd4-varese-ligure-report/',
    '/it/home': '/',
    '/it/calendario': '/calendario/',
    '/it/regolamento': '/regolamento/',
    '/it/faq': '/faq/',
    '/it/contatti': '/contatti/',
    '/it/iscrizioni-e-promo': '/iscrizioni/',
    '/it/sestri-levante': '/gare/rd1-sestri-levante/',
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'it', locales: { it: 'it-IT', en: 'en-GB' } },
    }),
  ],
  markdown: {
    // Astro 7 Markdown engine; short #art-N anchors for the regulations.
    processor: satteri({ hastPlugins: [articleIds] }),
  },
  image: {
    responsiveStyles: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
