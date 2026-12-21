import type { Language } from './i18n';

export const SITE_URL: string =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://eventium.vercel.app';

export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export interface SeoData {
  title: string;
  description: string;
  path: string; // مثل: /flowers-exhibition
  image?: string;
}

const upsert = (selector: string, create: () => HTMLElement): HTMLElement => {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
};

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  const el = upsert(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  });
  el.setAttribute('content', content);
};

// تحديث العنوان ووسوم البحث والمشاركة عند التنقل داخل الموقع
export function applySeo(seo: SeoData, language: Language) {
  const url = SITE_URL + (seo.path === '/' ? '' : seo.path);
  const image = seo.image || DEFAULT_IMAGE;

  document.title = seo.title;
  document.documentElement.lang = language;

  setMeta('name', 'description', seo.description);
  setMeta('property', 'og:type', 'website');
  setMeta('property', 'og:site_name', language === 'ar' ? 'إيفينتيوم' : 'Eventium');
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:locale', language === 'ar' ? 'ar_AR' : 'en_US');
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setMeta('name', 'twitter:image', image);

  const canonical = upsert('link[rel="canonical"]', () => {
    const l = document.createElement('link');
    l.setAttribute('rel', 'canonical');
    return l;
  });
  canonical.setAttribute('href', url);
}
