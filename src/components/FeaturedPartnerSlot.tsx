import PartnerSlot from '../shared/PartnerSlot';
import { normalizeAdLocale, type AdLocale } from '../shared/adSlotsCopy';
import { FEATURED_PARTNERS, type FeaturedPlacement } from '../data/adSlots';

/**
 * Myytävä esittelypaikka hääpaikkojen yläpuolella. Sivulla näkyy vain myyty paikka, ja se on merkitty mainokseksi kaikilla 12 kielellä.
 * Tyhjää paikkaa ei näytetä missään (Vesa 2.8.2026 ja uusi ilme 25.12.2026). Paikka täytetään tiedostossa data/adSlots.ts.
 */
const MARKER: Record<AdLocale, { ad: string; featured: string }> = {
  en: { ad: 'Advertisement', featured: 'Featured partner' },
  fi: { ad: 'Mainos', featured: 'Esittelykumppani' },
  sv: { ad: 'Annons', featured: 'Utvald partner' },
  de: { ad: 'Anzeige', featured: 'Vorgestellter Partner' },
  fr: { ad: 'Annonce', featured: 'Partenaire à la une' },
  it: { ad: 'Annuncio', featured: 'Partner in evidenza' },
  es: { ad: 'Anuncio', featured: 'Socio destacado' },
  pt: { ad: 'Anúncio', featured: 'Parceiro em destaque' },
  nl: { ad: 'Advertentie', featured: 'Uitgelichte partner' },
  ja: { ad: '広告', featured: '注目パートナー' },
  ko: { ad: '광고', featured: '추천 파트너' },
  zh: { ad: '广告', featured: '精选合作伙伴' },
};

export default function FeaturedPartnerSlot({ placement, locale }: { placement: FeaturedPlacement; locale: string }) {
  const partner = FEATURED_PARTNERS[placement];
  if (!partner) return null;
  const m = MARKER[normalizeAdLocale(locale)] ?? MARKER.en;
  return (
    <div className="wd-myyty" data-featured-partner={placement}>
      <p><b>{m.ad}</b> {m.featured}</p>
      <PartnerSlot variant="banner" partner={partner} locale={locale} surface="light" />
    </div>
  );
}
