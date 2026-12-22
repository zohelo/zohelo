import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { CONTAINER } from '../src/components/container';
import { IllustrativeBadge } from '../src/components/IllustrativeBadge';
import { warsawStamp } from '../src/dataAsOf';
import { en } from '../src/i18n/en';
import { pl } from '../src/i18n/pl';
import NotFound, { meta } from '../src/routes/not-found';

const leaves = (value: object, prefix = ''): [string, unknown][] =>
  Object.entries(value).flatMap(([key, v]) =>
    typeof v === 'object' ? leaves(v as object, `${prefix}${key}.`) : [[`${prefix}${key}`, v]],
  );

describe('shell texts', () => {
  test('English and Polish have the same keys and no empty text', () => {
    expect(leaves(en).map(([k]) => k)).toEqual(leaves(pl).map(([k]) => k));
    for (const [key, text] of [...leaves(en), ...leaves(pl)]) expect(`${key}=${text}`).not.toBe(`${key}=`);
  });
});

describe('warsawStamp', () => {
  test('gives Warsaw time, summer and winter', () => {
    expect(warsawStamp('2026-07-01T10:05:00Z', 'pl')).toBe('01.07.2026 12:05');
    expect(warsawStamp('2026-12-31T23:30:00Z', 'en')).toBe('01 Jan 2027, 00:30');
  });

  test('an unreadable date gives an empty string', () => {
    expect(warsawStamp('not a date', 'pl')).toBe('');
  });
});

describe('page shell pieces', () => {
  test('the container keeps the shared width and gutters', () => {
    expect(CONTAINER.split(' ')).toContain('max-w-7xl');
    expect(CONTAINER.split(' ')).toContain('px-4');
  });

  test('the badge says the values are illustrative', () => {
    expect(renderToStaticMarkup(<IllustrativeBadge />)).toContain('Illustrative values');
  });

  test('the not-found page follows the language and is not indexed', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/en/nowhere']}>
        <NotFound />
      </MemoryRouter>,
    );
    expect(html).toContain('Page not found');
    expect(html).toContain('href="/en"');
    expect(meta({ location: { pathname: '/nowhere' } })).toContainEqual({ name: 'robots', content: 'noindex' });
  });
});
