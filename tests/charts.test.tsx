import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { MapChoropleth } from '../src/components/MapChoropleth.client';
import { SampleChart } from '../src/components/SampleChart.client';
import { SeriesChart } from '../src/components/SeriesChart.client';

// The charts draw in the browser; what can be checked here is that each renders its labelled shell.
// The shell reads design tokens from the document, so the test stands in an empty one.
const globals = globalThis as Record<string, unknown>;
const before = { document: globals.document, getComputedStyle: globals.getComputedStyle };
beforeAll(() => {
  globals.document = { documentElement: {} };
  globals.getComputedStyle = () => ({ getPropertyValue: () => '' });
});
afterAll(() => Object.assign(globals, before));

describe('chart components', () => {
  test('the series chart carries its takeaway sentence as the label', () => {
    const html = renderToStaticMarkup(
      <SeriesChart points={[]} unit="%" frequency="A" label="Unemployment fell" locale="en" />,
    );
    expect(html).toContain('Unemployment fell');
  });

  test('the map carries its label', () => {
    const html = renderToStaticMarkup(
      <MapChoropleth geo={{}} rows={[]} valueTitle="%" label="Unemployment by voivodeship" locale="en" />,
    );
    expect(html).toContain('Unemployment by voivodeship');
  });

  test('the sample chart says it is a sample', () => {
    expect(renderToStaticMarkup(<SampleChart />)).toContain('Sample line chart');
  });
});
