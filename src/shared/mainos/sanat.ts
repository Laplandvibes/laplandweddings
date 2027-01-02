// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
export type Kieli = 'en' | 'fi' | 'sv' | 'de' | 'nl' | 'fr' | 'it' | 'es' | 'pt-BR' | 'ja' | 'ko' | 'zh-CN';
export type Kielilla<T = string> = Record<Kieli, T>;

export const MAINOS: Kielilla = { en: 'Ad', fi: 'Mainos', sv: 'Annons', de: 'Anzeige', nl: 'Advertentie', fr: 'Publicité', it: 'Pubblicità', es: 'Anuncio', 'pt-BR': 'Anúncio', ja: '広告', ko: '광고', 'zh-CN': '广告' };

export const PREMIUM: Kielilla = { en: 'Premium partner', fi: 'Premium-kumppani', sv: 'Premiumpartner', de: 'Premium-Partner', nl: 'Premiumpartner', fr: 'Partenaire premium', it: 'Partner premium', es: 'Socio premium', 'pt-BR': 'Parceiro premium', ja: 'プレミアムパートナー', ko: '프리미엄 파트너', 'zh-CN': '高级合作伙伴' };

export const LUE_JUTTU: Kielilla = { en: 'Read the article', fi: 'Lue juttu', sv: 'Läs artikeln', de: 'Artikel lesen', nl: 'Lees het artikel', fr: 'Lire l’article', it: 'Leggi l’articolo', es: 'Leer el artículo', 'pt-BR': 'Ler o artigo', ja: '記事を読む', ko: '기사 읽기', 'zh-CN': '阅读文章' };
export const HUBIN_ALKU: Kielilla = { en: '', fi: 'fi/', sv: 'sv/', de: 'de/', nl: 'nl/', fr: 'fr/', it: 'it/', es: 'es/', 'pt-BR': 'br/', ja: 'ja/', ko: 'kr/', 'zh-CN': 'cn/' };

export const HINTAPAIVA: Kielilla = {
  en: 'Prices from the shop’s product data on {pvm}.', fi: 'Hinnat kaupan tuotetiedoista {pvm}.', sv: 'Priser enligt butikens produktdata den {pvm}.', de: 'Preise aus den Produktdaten des Shops vom {pvm}.',
  nl: 'Prijzen uit de productgegevens van de winkel op {pvm}.', fr: 'Prix relevés le {pvm} dans les données produits de la boutique.', it: 'Prezzi dai dati prodotto del negozio ({pvm}).', es: 'Precios consultados el {pvm} en los datos de producto de la tienda.',
  'pt-BR': 'Preços consultados em {pvm} nos dados de produtos da loja.', ja: '価格は{pvm}時点のショップの商品データによるものです。', ko: '가격은 {pvm} 기준 쇼핑몰 상품 정보입니다.', 'zh-CN': '价格来自商店{pvm}的商品数据。',
};

export const HINTAPAIVA_SIVU: Kielilla = {
  en: 'Prices taken from the shop’s website on {pvm}.',
  fi: 'Hinnat on luettu kaupan sivuilta {pvm}.',
  sv: 'Priserna är hämtade från butikens webbplats {pvm}.',
  de: 'Preise von der Website des Shops, abgerufen am {pvm}.',
  nl: 'Prijzen van de website van de winkel, bekeken op {pvm}.',
  fr: 'Prix relevés sur le site de la boutique le {pvm}.',
  it: 'Prezzi rilevati sul sito del negozio il {pvm}.',
  es: 'Precios consultados en la web de la tienda el {pvm}.',
  'pt-BR': 'Preços consultados no site da loja em {pvm}.',
  ja: '価格は{pvm}にショップのサイトで確認したものです。',
  ko: '가격은 {pvm}에 매장 웹사이트에서 확인했습니다.',
  'zh-CN': '价格于{pvm}查自商店网站。',
};

export const euroa = (n: number, lang: Kieli): string => new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 === 0 ? 0 : 2, minimumFractionDigits: n % 1 === 0 ? 0 : 2 }).format(n);

export const paiva = (iso: string, lang: Kieli): string => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, lang === 'fi' || lang === 'de' ? { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

export const HINTA_TUORE_PV = 7;
export const hintaTuore = (iso: string | null, nyt: number = Date.now()): boolean => { if (!iso) return false; const t = Date.parse(`${iso}T00:00:00Z`); return Number.isFinite(t) && nyt - t <= HINTA_TUORE_PV * 86_400_000; };

export const kuva = (nimi: string, h: number, alt: string, kohta?: string) => ({ src: `/images/mainos/${nimi}-900.webp`, srcSet: [560, 900, 1480].map((w) => `/images/mainos/${nimi}-${w}.webp ${w}w`).join(', '), w: 1480, h, alt, kohta });

export const kauppalinkki = (avain: string, sid: string, kohde: string): string => `https://go.laplandvibes.com/go/${avain}?sid=${encodeURIComponent(sid)}&dest=${encodeURIComponent(kohde)}`;
