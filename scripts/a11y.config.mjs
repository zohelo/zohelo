// zohelo.com pages for the shared accessibility check of the lab (rutkala-lab/spec-engine-template, accessibility/): the pre-rendered
// build in build/client, every route in Polish and English, the 404 page and the mobile menu.
// Portfolio case studies are taken from the build, so each one is checked as soon as it exists.
import { existsSync, readdirSync } from 'node:fs';

const studies = ['/portfolio', '/en/portfolio'].flatMap((base) => {
  const dir = `build/client${base}`;
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => ({ path: `${base}/${e.name}` }));
});

const routes = [
  '/',
  '/indicators',
  '/indicators/inflation',
  '/regions',
  '/regions/14',
  '/sources',
  '/changes',
  '/portfolio',
  '/design',
];

export default {
  root: 'build/client',
  spa: false,
  ready: 'main',
  failText: ['Something went wrong', 'Nie ma takiej strony', 'Page not found'],
  pages: [
    ...routes.map((path) => ({ path })),
    ...routes.map((path) => ({ path: path === '/' ? '/en' : `/en${path}` })),
    ...studies,
    { path: '/a11y-missing-page', name: '404', status: 404, failText: ['Something went wrong'] },
    { path: '/en/a11y-missing-page', name: '/en 404', status: 404, failText: ['Something went wrong'] },
    { path: '/', name: '/ (menu open)', widths: [390], open: 'header button[aria-label]' },
    { path: '/en', name: '/en (menu open)', widths: [390], open: 'header button[aria-label]' },
  ],
};
