import { normalizeDateToISO } from '@/features/ai/domain/utils/normalizeDateToISO';

describe('normalizeDateToISO', () => {
  it.each([
    ['1/2/2026', '2026-02-01'],
    ['10/11/2026', '2026-11-10'],
    ['01/02/2026', '2026-02-01'],
    ['31/12/2026', '2026-12-31'],
  ])('writes the day/month/year date %s as %s', (dateStr, iso) => {
    expect(normalizeDateToISO(dateStr)).toBe(iso);
  });

  it.each([
    ['2026-2-1', '2026-02-01'],
    ['2026-11-5', '2026-11-05'],
    ['2026-5-11', '2026-05-11'],
  ])('adds the missing zeros of %s to give %s', (dateStr, iso) => {
    expect(normalizeDateToISO(dateStr)).toBe(iso);
  });

  it.each([
    ['2026/02/01', '2026-02-01'],
    ['2026/2/1', '2026-02-01'],
    ['2026/11/5', '2026-11-05'],
  ])('writes the year/month/day date %s as %s', (dateStr, iso) => {
    expect(normalizeDateToISO(dateStr)).toBe(iso);
  });

  it('keeps a date already in ISO format', () => {
    expect(normalizeDateToISO('2026-02-01')).toBe('2026-02-01');
  });

  it.each(['', 'next week', 'a/b', '12/2026', '1/2/26', '2026/02-01', '2026-02/01', '2026-2-1T10:00', 'from 1/2/2026'])(
    'keeps the text "%s", which is in none of the formats',
    text => {
      expect(normalizeDateToISO(text)).toBe(text);
    },
  );

  it.each(['12/25/2026', '0/2/2026', '32/1/2026', '2026-13-1', '2026-1-32', '2026/13/1', '2026/1/32'])(
    'keeps %s, whose day or month is out of range',
    text => {
      expect(normalizeDateToISO(text)).toBe(text);
    },
  );
});
