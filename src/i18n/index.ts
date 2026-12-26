import { es } from './es';
import { en } from './en';

export type Lang = 'es' | 'en';
export type { Dictionary } from './es';

const dictionaries = { es, en };

export const useText = (lang: Lang) => dictionaries[lang];
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const projectPath = (lang: Lang, slug: string) =>
  lang === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;
