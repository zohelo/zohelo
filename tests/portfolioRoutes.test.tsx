import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { createRoutesStub } from 'react-router';
import Portfolio, { loader as listLoader } from '../src/routes/portfolio';
import PortfolioStudy, { loader as studyLoader, meta as studyMeta } from '../src/routes/portfolio-study';

const study = {
  slug: 'sample',
  title: 'A study',
  summary: 'What it shows',
  dataset: 'Demo data',
  licence: 'CC0',
  skills: ['Power BI'],
  dashboard_url: 'https://bi.zohelo.com/x',
  html: '<h2>Body</h2>',
};

const render = (Component: React.ComponentType, path: string, data: object) => {
  const Stub = createRoutesStub([{ id: 'r', path, Component }]);
  return renderToStaticMarkup(<Stub initialEntries={[path]} hydrationData={{ loaderData: { r: data } }} />);
};

describe('portfolio pages', () => {
  test('the list links to each study', () => {
    expect(render(Portfolio, '/en/portfolio', { studies: [study] })).toContain('href="/en/portfolio/sample"');
  });

  test('a study page shows its text, skills and dashboard link', () => {
    const html = render(PortfolioStudy, '/en/portfolio/sample', { study });
    for (const part of ['A study', 'Power BI', 'https://bi.zohelo.com/x', '<h2>Body</h2>']) expect(html).toContain(part);
  });

  test('the loaders run without case studies: empty list, 404 for a slug', async () => {
    const request = new Request('http://x/portfolio/none');
    expect(await listLoader({ request })).toEqual({ studies: [] });
    const error = await studyLoader({ request, params: { slug: 'none' } }).catch((e) => e);
    expect((error as Response).status).toBe(404);
    expect(studyMeta({ location: { pathname: '/portfolio/none' } })).toEqual([]);
  });
});
