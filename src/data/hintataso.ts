import type { PriceTier } from './venues';
import type { Lang } from '../i18n/translations';
import { pickLocalized, type Localized } from './localized';

const TASOT: Record<PriceTier, Localized<string>> = {
  '€€': {
    fi: 'Edullinen',
    en: 'Low',
    de: 'Niedrig',
    ja: '手頃',
    es: 'Bajo',
    'pt-BR': 'Baixa',
    'zh-CN': '较低',
    ko: '낮음',
    fr: 'Économique',
    it: 'Bassa',
    nl: 'Laag',
    sv: 'Låg',
  },
  '€€€': {
    fi: 'Keskitaso',
    en: 'Medium',
    de: 'Mittel',
    ja: '中くらい',
    es: 'Medio',
    'pt-BR': 'Média',
    'zh-CN': '中等',
    ko: '보통',
    fr: 'Moyenne',
    it: 'Media',
    nl: 'Gemiddeld',
    sv: 'Medel',
  },
  '€€€€': {
    fi: 'Korkea',
    en: 'High',
    de: 'Hoch',
    ja: '高め',
    es: 'Alto',
    'pt-BR': 'Alta',
    'zh-CN': '较高',
    ko: '높음',
    fr: 'Élevée',
    it: 'Alta',
    nl: 'Hoog',
    sv: 'Hög',
  },
};

/** Hintataso sanana. Merkkejä €€ tai €€€ ei näytetä missään (Vesa 28.9.2026), ne ovat vain datassa ja rajauksen arvona. */
export const priceTierLabel = (tier: PriceTier, lang: Lang): string => pickLocalized(TASOT[tier], lang);
