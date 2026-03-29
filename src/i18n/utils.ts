import ko from './ko';
import en from './en';

const translations = { ko, en } as const;

export type Lang = keyof typeof translations;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in translations) return lang as Lang;
  return 'ko';
}

export function useTranslations(lang: Lang) {
  return translations[lang];
}

export function getOtherLang(lang: Lang): Lang {
  return lang === 'ko' ? 'en' : 'ko';
}

export function getLocalizedPath(lang: Lang, path: string = ''): string {
  return `/${lang}${path ? `/${path}` : '/'}`;
}
