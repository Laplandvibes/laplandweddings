import type { Localized } from '../data/localized';

/**
 * Kuvan tekijätiedot. Kuvan päällä ei koskaan näytetä tekijää, lisenssiä eikä kuvatekstiä (sääntö 121, Vesa 23.12.2026), vaan ne kootaan
 * sivun loppuun avattavaan riviin (KuvienTekijat.tsx). Kuitit jokaisesta tiedostosta: public/images/KUVALAHTEET.json.
 */
export interface ImageCredit {
  /** Author exactly as the source names them (username when that is all the source gives). */
  name: string;
  /** Licence short name, e.g. "CC BY-SA 4.0" or "Pexels". */
  license: string;
  /** Source page (Commons file page or Pexels photo page). */
  url: string;
  /** What the picture actually shows when the card names something else, e.g. "Kemi SnowCastle". */
  caption?: Localized<string>;
  /** Licence deed; derived from `license` when omitted (see licenseHref). */
  licenseUrl?: string;
  /** The file is cropped from the original (receipt: "cover-centre"). Shown as "cropped" in the reader's
   *  language, because the licence asks us to say we changed the work (CC BY 4.0 §3(a)(1)(B)). Only ever on
   *  CC BY / CC0 / PD photos: a CC BY-SA file is never cropped (26.9.2026). */
  cropped?: boolean;
  /** Tone changed (e.g. darkened so the hero text reaches 4.5:1). Shown as "edited", same reason as `cropped`. */
  edited?: boolean;
}

export const EDITED: Localized<string> = {
  en: 'edited', fi: 'muokattu', de: 'bearbeitet', ja: '加工', es: 'editada', 'pt-BR': 'editada',
  'zh-CN': '已调整', ko: '보정', fr: 'retouchée', it: 'modificata', nl: 'bewerkt', sv: 'bearbetad',
};

/** "Public domain" is a description, not a name: translated (gate:a11y-nimet, network
    glossary 24.10.2026). CC licence names are names and stay as they are. */
const PUBLIC_DOMAIN: Localized<string> = {
  en: 'Public domain', fi: 'Tekijänoikeuksista vapaa', de: 'Gemeinfrei', ja: 'パブリックドメイン', es: 'Dominio público',
  'pt-BR': 'Domínio público', 'zh-CN': '公有领域', ko: '퍼블릭 도메인', fr: 'Domaine public', it: 'Pubblico dominio',
  nl: 'Publiek domein', sv: 'Allmän egendom',
};

export function licenseLabel(license: string, lang: keyof Localized<string>): string {
  return /^public domain$/i.test(license.trim()) ? PUBLIC_DOMAIN[lang] || license : license;
}

export const CROPPED: Localized<string> = {
  en: 'cropped', fi: 'rajattu', de: 'zugeschnitten', ja: 'トリミング', es: 'recortada', 'pt-BR': 'recortada',
  'zh-CN': '已裁剪', ko: '자른 이미지', fr: 'recadrée', it: 'ritagliata', nl: 'bijgesneden', sv: 'beskuren',
};

/**
 * The licence itself must be one click away, not only the file page: CC BY-SA 4.0
 * §3(a)(1)(C), CC BY 2.0/2.5 §4(a). Added 2026-09-25; until then the hero credit linked
 * to the Commons file page only. "Public domain" has no deed and stays plain text.
 */
export function licenseHref(credit: ImageCredit): string | undefined {
  if (credit.licenseUrl) return credit.licenseUrl;
  const cc = /^CC (BY(?:-SA)?) (\d\.\d)$/.exec(credit.license.trim());
  if (cc) return `https://creativecommons.org/licenses/${cc[1].toLowerCase()}/${cc[2]}/`;
  if (/^CC0\b/.test(credit.license)) return 'https://creativecommons.org/publicdomain/zero/1.0/';
  if (credit.license === 'Pexels') return 'https://www.pexels.com/license/';
  if (credit.license === 'Unsplash') return 'https://unsplash.com/license';
  return undefined;
}
