import type { Localized } from './localized';

/** Linkit viranomaisen omiin ohjeisiin, sama teksti oppaassa ja tarkistuslistalla. */
export const OHJEET = {
  dvv: {
    fi: 'Lue DVV:n ohje',
    en: 'Read the DVV’s instructions',
    de: 'Anleitung der DVV lesen',
    ja: 'DVVの案内を読む',
    es: 'Leer las instrucciones del DVV',
    'pt-BR': 'Ler as orientações do DVV',
    'zh-CN': '阅读DVV的说明',
    ko: 'DVV 안내 읽기',
    fr: 'Lire les consignes du DVV',
    it: 'Leggete le istruzioni del DVV',
    nl: 'Lees de uitleg van het DVV',
    sv: 'Läs DVV:s anvisningar',
  },
  um: {
    fi: 'Lue ulkoministeriön ohje',
    en: 'Read the Foreign Ministry’s instructions',
    de: 'Anleitung des Außenministeriums lesen',
    ja: 'フィンランド外務省の案内を読む',
    es: 'Leer las instrucciones del Ministerio de Asuntos Exteriores',
    'pt-BR': 'Ler as orientações do Ministério das Relações Exteriores',
    'zh-CN': '阅读芬兰外交部的说明',
    ko: '핀란드 외교부 안내 읽기',
    fr: 'Lire les consignes du ministère des Affaires étrangères',
    it: 'Leggete le istruzioni del ministero degli Esteri',
    nl: 'Lees de uitleg van het ministerie van Buitenlandse Zaken',
    sv: 'Läs utrikesministeriets anvisningar',
  },
} satisfies Record<string, Localized<string>>;
