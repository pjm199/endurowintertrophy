import { ui, routes, defaultLang, type Lang, type RouteKey, type UIKey } from '../i18n/ui';

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Pick a localised string. Falls back to Italian (the source of truth). */
export function l(value: { it: string; en?: string } | undefined, lang: Lang): string {
  if (!value) return '';
  return (lang === 'en' ? value.en : value.it) ?? value.it;
}

/** True when the requested language had to fall back to Italian. */
export function isFallback(value: { it: string; en?: string } | undefined, lang: Lang): boolean {
  return lang !== 'it' && !!value && !value[lang as 'en'];
}

export function path(key: RouteKey, lang: Lang, params: Record<string, string> = {}): string | null {
  const pattern = routes[key][lang];
  if (pattern === null) return null;
  return pattern.replace(/\{(\w+)\}/g, (_, p: string) => params[p] ?? '');
}

/** Like `path` but always returns a URL: falls back to the language home. */
export function href(key: RouteKey, lang: Lang, params: Record<string, string> = {}): string {
  return path(key, lang, params) ?? routes.home[lang];
}

export function htmlLang(lang: Lang) {
  return lang === 'it' ? 'it-IT' : 'en-GB';
}
