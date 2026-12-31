import type { Lang } from '../i18n/translations';
import type { ImageCredit } from '../components/ImgCredit';
import { pickLocalized, type Localized } from '../data/localized';
import { PAIKKAKUVAT, type Paikkakuva } from '../data/paikkakuvat';
import type { Venue } from '../data/venues';

/** Lause kertoo, mistä paikkakunnan kuva on, jotta sitä ei luulla hotelliksi. */
const KUVASSA: Localized<string> = {
  fi: 'Kuvassa {p}', en: 'The photo shows {p}', de: 'Das Bild zeigt {p}', ja: '写真は{p}の風景です', es: 'La foto muestra {p}', 'pt-BR': 'A foto mostra {p}',
  'zh-CN': '图为{p}', ko: '사진은 {p} 풍경입니다', fr: 'La photo montre {p}', it: 'La foto mostra {p}', nl: 'De foto toont {p}', sv: 'Bilden visar {p}',
};
const YMPARI: Localized<string> = {
  en: 'Year-round', fi: 'Ympäri vuoden', de: 'Ganzjährig', ja: '通年', es: 'Todo el año', 'pt-BR': 'O ano todo', 'zh-CN': '全年', ko: '연중',
  fr: 'Toute l’année', it: 'Tutto l’anno', nl: 'Het hele jaar', sv: 'Året runt',
};
const TALVI: Localized<string> = {
  en: 'Winter season', fi: 'Talvikausi', de: 'Wintersaison', ja: '冬季', es: 'Temporada de invierno', 'pt-BR': 'Temporada de inverno', 'zh-CN': '冬季', ko: '겨울 시즌',
  fr: 'Saison hivernale', it: 'Stagione invernale', nl: 'Winterseizoen', sv: 'Vintersäsong',
};

export const venueAuki = (v: Venue, lang: Lang): string => pickLocalized(v.aukiolo ?? (v.yearRound ? YMPARI : TALVI), lang);

/** Korttien kuvien tekijät sivun loppuun (KuvienTekijat). Lisenssi vaatii ne joka sivulle, jolla kuva näkyy. */
export const venueTekijat = (lista: Venue[], lang: Lang) => lista.map((v) => venueKuva(v, lang)).map((k) => ({ nimi: k.alt, credit: k.credit }));

/** Hääpaikan kuva: kumppanilla hotellin oma kuva luvalla, muilla paikkakunnan kuva ja lause, joka kertoo paikan. */
export function venueKuva(v: Venue, lang: Lang): { src: string; alt: string; position?: string; teksti?: string; credit?: ImageCredit } {
  if (v.kumppani) return { src: v.kumppani.image, alt: pickLocalized(v.kumppani.imageAlt, lang) };
  const k: Paikkakuva = PAIKKAKUVAT[v.paikkakuva];
  return { src: k.src, alt: pickLocalized(k.alt, lang), position: k.position, credit: k.credit, teksti: pickLocalized(KUVASSA, lang).replace('{p}', pickLocalized(k.paikka, lang)) };
}
