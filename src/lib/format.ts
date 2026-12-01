import type { Lang } from '../i18n/ui';

/** Price in euro, locale-correct: "55 €" (it) / "€55" (en). */
export function eur(n: number, lang: Lang): string {
  return lang === 'it' ? `${n} €` : `€${n}`;
}
