import { describe, expect, test } from 'bun:test';
import { readHeadlineSeries } from '../src/indicators/readHeadline';

const dir = 'fixtures/published';

describe('readHeadlineSeries', () => {
  test('gives the points and source of a published KPI', async () => {
    const series = (await readHeadlineSeries(dir, 'unemployment_rate', 'eurostat', [], 'en'))!;
    expect(series.sourceKey).toBe('eurostat');
    expect(series.points.map((p) => p.period)).toEqual(['2023', '2024', '2025']);
  });

  test('a KPI without a series file gives null', async () => {
    expect(await readHeadlineSeries(dir, 'no_such_kpi', 'eurostat', [], 'pl')).toBeNull();
  });
});
