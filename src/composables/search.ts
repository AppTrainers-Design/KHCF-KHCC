/** Arabic-aware matching: ignore case, diacritics, tatweel, quotes and the common letter variants. */
export const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[«»“”"'’]/g, '')
