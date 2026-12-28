const DAY = '0?[1-9]|[12][0-9]|3[01]';
const MONTH = '0?[1-9]|1[0-2]';
const DAY_MONTH_YEAR = new RegExp(`^(${DAY})/(${MONTH})/([0-9]{4})$`);
const YEAR_MONTH_DAY = new RegExp(`^([0-9]{4})([-/])(${MONTH})\\2(${DAY})$`);

const toISO = (year: string, month: string, day: string): string =>
  `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;

/**
 * Normalizes an AI-returned date string to ISO format (YYYY-MM-DD), with zeros, so that ISO dates
 * compare correctly as text. The AI is prompted to return ISO format but occasionally deviates to
 * D/M/YYYY or YYYY/M/D, or leaves the zeros out.
 * @param dateStr - Date string in YYYY-M-D, YYYY/M/D or D/M/YYYY format, with or without the zeros.
 * @returns The date in ISO format, or `dateStr` unchanged when it is in none of these formats.
 */
export const normalizeDateToISO = (dateStr: string): string => {
  const [, day, month, year] = DAY_MONTH_YEAR.exec(dateStr) ?? [];
  if (day && month && year) return toISO(year, month, day);

  const [, isoYear, , isoMonth, isoDay] = YEAR_MONTH_DAY.exec(dateStr) ?? [];
  if (isoYear && isoMonth && isoDay) return toISO(isoYear, isoMonth, isoDay);

  return dateStr;
};
