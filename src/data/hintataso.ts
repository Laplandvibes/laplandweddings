import type { PriceTier } from './venues';
import type { Lang } from '../i18n/translations';
import { pickLocalized, type Localized } from './localized';

const TASOT: Record<PriceTier, Localized<string>> = {
  '€€': {
    en: 'Affordable',
    fi: 'Edullinen',
    de: 'Günstig',
    ja: '手頃',
    es: 'Económico',
    'pt-BR': 'Acessível',
    'zh-CN': '经济实惠',
    ko: '합리적',
    fr: 'Abordable',
    it: 'Economico',
    nl: 'Betaalbaar',
    sv: 'Prisvärt',
  },
  '€€€': {
    en: 'Mid-range',
    fi: 'Keskihinta',
    de: 'Mittelklasse',
    ja: '中価格帯',
    es: 'Gama media',
    'pt-BR': 'Intermediário',
    'zh-CN': '中档',
    ko: '중급',
    fr: 'Milieu de gamme',
    it: 'Fascia media',
    nl: 'Middensegment',
    sv: 'Mellanklass',
  },
  '€€€€': {
    en: 'Premium',
    fi: 'Premium',
    de: 'Premium',
    ja: 'プレミアム',
    es: 'Premium',
    'pt-BR': 'Premium',
    'zh-CN': '高端',
    ko: '프리미엄',
    fr: 'Premium',
    it: 'Premium',
    nl: 'Premium',
    sv: 'Premium',
  },
};

/** Hintataso sanana. Merkkejä €€ tai €€€ ei näytetä missään (Vesa 28.9.2026), ne ovat vain datassa ja rajauksen arvona. */
export const priceTierLabel = (tier: PriceTier, lang: Lang): string => pickLocalized(TASOT[tier], lang);
