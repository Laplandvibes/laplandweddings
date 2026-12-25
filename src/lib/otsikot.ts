import { use } from 'react';
import type { Lang } from '../i18n/translations';
import { useLang } from '../i18n/LangContext';

/**
 * Sivun title, kuvaus ja pääotsikko 12 kielellä yhdestä lähteestä: src/locales/otsikot/<kieli>.json (SEO-asiantuntijan lista, OpenSEO-data
 * 25.12.2026). Rakennuksen esirenderöinti (scripts/prerender-meta.mjs) lukee samat tiedostot, joten Google ja selain näyttävät saman tekstin.
 * Paikkakunnan, häätyypin ja hääpaikan pääotsikko on täällä, ja lyhyt nimi valikoihin ja kortteihin tulee datasta (locations.ts, weddingTypes.ts).
 */
export interface SivunOtsikot { title: string; description: string; h1: string }
type Kielitiedosto = Record<string, SivunOtsikot>;

const LATAAJAT: Record<Lang, () => Promise<{ default: Kielitiedosto }>> = {
  en: () => import('../locales/otsikot/en.json'),
  fi: () => import('../locales/otsikot/fi.json'),
  de: () => import('../locales/otsikot/de.json'),
  ja: () => import('../locales/otsikot/ja.json'),
  es: () => import('../locales/otsikot/es.json'),
  'pt-BR': () => import('../locales/otsikot/pt-BR.json'),
  'zh-CN': () => import('../locales/otsikot/zh-CN.json'),
  ko: () => import('../locales/otsikot/ko.json'),
  fr: () => import('../locales/otsikot/fr.json'),
  it: () => import('../locales/otsikot/it.json'),
  nl: () => import('../locales/otsikot/nl.json'),
  sv: () => import('../locales/otsikot/sv.json'),
};
const muisti = new Map<Lang, Promise<Kielitiedosto>>();
function lataa(lang: Lang): Promise<Kielitiedosto> {
  let p = muisti.get(lang);
  if (!p) {
    p = LATAAJAT[lang]().then((m) => m.default);
    muisti.set(lang, p);
  }
  return p;
}

/** Sivun otsikot lukijan kielellä. Polku ilman kieltä ja ilman loppukauttaviivaa, esimerkiksi '/locations/levi'. */
export function useOtsikot(polku: string): SivunOtsikot {
  const { lang } = useLang();
  return use(lataa(lang))[polku];
}
