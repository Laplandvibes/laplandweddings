import type { Localized } from './localized';

/**
 * Short labels for the explanatory diagrams (Vesa 19.9.2026, looking at /pricing:
 * "eikö tähän voisi tehdä ihan havainnekuvia, jotain mikä selkeyttäisi?").
 *
 * Every diagram draws only what the page's own copy already states: the price
 * rows and their sources, the three seasons of the practical guide, the
 * "one glass-igloo night, the rest in a cabin" sentence. No new figures live
 * here; when a number appears in a diagram it is read from the same data the
 * text uses. Labels below are the only new strings, kept short on purpose.
 */
export const DIAG = {
  /* Season band, price reading (/pricing) */
  peak: {
    fi: 'Kallein aika', en: 'Most expensive', de: 'Teuerste Zeit',
    ja: '一番高い時期', es: 'Época más cara', 'pt-BR': 'Época mais cara',
    'zh-CN': '最贵的时期', ko: '가장 비싼 시기', fr: 'Période la plus chère',
    it: 'Il periodo più caro', nl: 'Duurste periode', sv: 'Dyraste tiden',
  },
  shoulder: {
    fi: 'Kevät ja syksy, edullisempi', en: 'Spring and autumn, cheaper', de: 'Frühling und Herbst, günstiger',
    ja: '春と秋、より手頃', es: 'Primavera y otoño, más barato', 'pt-BR': 'Primavera e outono, mais barato',
    'zh-CN': '春秋两季，价格更低', ko: '봄과 가을, 더 저렴함', fr: 'Printemps et automne, moins cher',
    it: 'Primavera e autunno, più economica', nl: 'Lente en herfst, goedkoper', sv: 'Vår och höst, billigare',
  },
  summer: {
    fi: 'Yötön yö Inarissa 22.5.–⁠22.7.', en: 'Midnight sun in Inari 22 May – 22 Jul', de: 'Mitternachtssonne in Inari 22.5.–⁠22.7.',
    ja: 'イナリの白夜 5月22日〜7月22日', es: 'Sol de medianoche en Inari 22/5–22/7', 'pt-BR': 'Sol da meia-noite em Inari 22/5–22/7',
    'zh-CN': '伊纳里午夜阳光 5月22日至7月22日', ko: '이나리의 백야 5월 22일~7월 22일', fr: 'Soleil de minuit à Inari, du 22/5 au 22/7',
    it: 'Sole di mezzanotte a Inari, 22/5–22/7', nl: 'Middernachtzon in Inari 22 mei t/m 22 juli', sv: 'Midnattssol i Enare 22 maj till 22 juli',
  },

  /* Guests pictogram (/pricing) */
  perGuest: {
    fi: 'Jokainen vieras tarvitsee ruoan, kyydin ja huoneen', en: 'Every guest needs food, a ride and a room',
    de: 'Jeder Gast braucht Essen, Transport und ein Zimmer', ja: 'ゲスト全員に食事、送迎、部屋が必要',
    es: 'Cada invitado necesita comida, transporte y habitación', 'pt-BR': 'Cada convidado precisa de comida, transporte e quarto',
    'zh-CN': '每位宾客都需要餐食、接送和房间', ko: '하객마다 식사, 교통편, 객실이 필요합니다',
    fr: 'Chaque invité a besoin de repas, de transport et d’une chambre', it: 'Ogni invitato ha bisogno di cibo, trasporto e camera',
    nl: 'Elke gast heeft eten, vervoer en een kamer nodig', sv: 'Varje gäst behöver mat, transport och rum',
  },
  guestsWord: {
    fi: 'vierasta', en: 'guests', de: 'Gäste', ja: '名', es: 'invitados', 'pt-BR': 'convidados',
    'zh-CN': '位宾客', ko: '명', fr: 'invités', it: 'ospiti', nl: 'gasten', sv: 'gäster',
  },

  /* Nights split (/pricing) */
  glassNight: {
    fi: 'lasi-iglu', en: 'glass igloo', de: 'Glasiglu', ja: 'ガラスイグルー', es: 'iglú de cristal',
    'pt-BR': 'iglu de vidro', 'zh-CN': '玻璃冰屋', ko: '글래스 이글루', fr: 'igloo de verre',
    it: 'igloo di vetro', nl: 'glazen iglo', sv: 'glasigloo',
  },
  cabinNight: {
    fi: 'mökki', en: 'cabin', de: 'Hütte', ja: 'コテージ', es: 'cabaña', 'pt-BR': 'cabana',
    'zh-CN': '木屋', ko: '오두막', fr: 'chalet', it: 'baita', nl: 'blokhut', sv: 'stuga',
  },
  cheaper: {
    fi: 'edullisempi', en: 'cheaper', de: 'günstiger', ja: 'より手頃', es: 'más barato', 'pt-BR': 'mais barato',
    'zh-CN': '更便宜', ko: '더 저렴함', fr: 'moins cher', it: 'più economico', nl: 'goedkoper', sv: 'billigare',
  },
  dearer: {
    fi: 'kalliimpi', en: 'more expensive', de: 'teurer', ja: 'より高い', es: 'más caro', 'pt-BR': 'mais caro',
    'zh-CN': '更贵', ko: '더 비쌈', fr: 'plus cher', it: 'più caro', nl: 'duurder', sv: 'dyrare',
  },

  /* Cost range chart (/pricing) */
  rangeTitle: {
    fi: 'Hinnat rinnakkain', en: 'Prices side by side', de: 'Preise im Vergleich',
    ja: '料金を並べて比較', es: 'Comparación de precios', 'pt-BR': 'Preços lado a lado',
    'zh-CN': '价格并排对比', ko: '가격 비교', fr: 'Les prix côte à côte',
    it: 'Prezzi a confronto', nl: 'Prijzen naast elkaar', sv: 'Priserna sida vid sida',
  },

  /* Two-routes fork (/practical-guide) */
  forkQuestion: {
    fi: 'Haluatteko avioliiton, joka on laillinen Suomessa?', en: 'Do you want a marriage that is legal in Finland?',
    de: 'Möchten Sie eine Ehe, die in Finnland rechtsgültig ist?', ja: 'フィンランドで法的に有効な結婚を希望しますか？',
    es: '¿Quieren un matrimonio que sea legal en Finlandia?', 'pt-BR': 'Vocês querem um casamento com validade legal na Finlândia?',
    'zh-CN': '你们希望这段婚姻在芬兰具有法律效力吗？', ko: '핀란드에서 법적으로 유효한 결혼을 원하시나요?',
    fr: 'Voulez-vous un mariage légalement valable en Finlande ?', it: 'Volete un matrimonio legalmente valido in Finlandia?',
    nl: 'Wilt u een huwelijk dat wettig is in Finland?', sv: 'Vill ni ha ett äktenskap som är juridiskt giltigt i Finland?',
  },
  no: { fi: 'Ei', en: 'No', de: 'Nein', ja: 'いいえ', es: 'No', 'pt-BR': 'Não', 'zh-CN': '否', ko: '아니요', fr: 'Non', it: 'No', nl: 'Nee', sv: 'Nej' },
  yes: { fi: 'Kyllä', en: 'Yes', de: 'Ja', ja: 'はい', es: 'Sí', 'pt-BR': 'Sim', 'zh-CN': '是', ko: '예', fr: 'Oui', it: 'Sì', nl: 'Ja', sv: 'Ja' },
  mostCouples: {
    fi: 'Useimmat parit', en: 'Most couples', de: 'Die meisten Paare', ja: 'ほとんどのカップル', es: 'La mayoría de las parejas',
    'pt-BR': 'A maioria dos casais', 'zh-CN': '大多数新人', ko: '대부분의 커플', fr: 'La plupart des couples',
    it: 'La maggior parte delle coppie', nl: 'De meeste stellen', sv: 'De flesta par',
  },
  symNoPapers: {
    fi: 'Ette tarvitse papereita', en: 'You need no paperwork', de: 'Sie brauchen keine Papiere', ja: '書類は不要',
    es: 'No necesitan papeles', 'pt-BR': 'Vocês não precisam de papéis', 'zh-CN': '不需要文件', ko: '서류가 필요 없음',
    fr: 'Vous n’avez besoin d’aucun papier', it: 'Non vi servono documenti', nl: 'U hebt geen papieren nodig', sv: 'Ni behöver inga papper',
  },
  symDate: {
    fi: 'Voitte valita päivän vapaasti', en: 'You can choose any date', de: 'Sie können den Tag frei wählen', ja: '日にちを自由に選べる',
    es: 'Pueden elegir el día libremente', 'pt-BR': 'Vocês podem escolher o dia livremente', 'zh-CN': '可以自由选择日期', ko: '날짜를 자유롭게 고를 수 있음',
    fr: 'Vous pouvez choisir librement la date', it: 'Potete scegliere liberamente la data', nl: 'U kunt de dag vrij kiezen', sv: 'Ni kan välja dag fritt',
  },
  symHome: {
    fi: 'Menette virallisesti naimisiin kotimaassa', en: 'You marry officially at home', de: 'Sie heiraten offiziell zu Hause',
    ja: '正式な結婚は母国で', es: 'Se casan oficialmente en su país', 'pt-BR': 'Vocês se casam oficialmente no seu país',
    'zh-CN': '在本国正式结婚', ko: '공식 결혼은 본국에서 함', fr: 'Vous vous mariez officiellement dans votre pays',
    it: 'Vi sposate ufficialmente nel vostro Paese', nl: 'U trouwt officieel in uw thuisland', sv: 'Ni gifter er officiellt i hemlandet',
  },
  legExam: {
    fi: 'Avioliiton esteiden tutkinta', en: 'Examination of impediments', de: 'Ehefähigkeitsprüfung', ja: '婚姻障害の調査',
    es: 'Examen de impedimentos', 'pt-BR': 'Exame de impedimentos', 'zh-CN': '婚姻障碍审查', ko: '혼인 장애 심사',
    fr: 'Examen des empêchements', it: 'Esame degli impedimenti', nl: 'Onderzoek naar huwelijksbeletselen', sv: 'Hindersprövning',
  },
  legCert: {
    fi: 'Todistus siviilisäädystä kotimaasta', en: 'Certificate of marital status from home', de: 'Bescheinigung über den Familienstand aus der Heimat',
    ja: '母国の婚姻状況の証明書', es: 'Certificado de estado civil de su país', 'pt-BR': 'Certidão de estado civil do seu país',
    'zh-CN': '本国的婚姻状况证明', ko: '본국의 혼인 상태 증명서', fr: 'Certificat d’état civil de votre pays',
    it: 'Certificato di stato civile dal vostro Paese', nl: 'Verklaring van burgerlijke staat uit uw thuisland', sv: 'Intyg om civilstånd från hemlandet',
  },
  legWeeks: {
    fi: 'Varatkaa vähintään 5 viikkoa', en: 'Allow at least 5 weeks', de: 'Planen Sie mindestens 5 Wochen ein', ja: '5週間以上みておいてください',
    es: 'Calculen al menos 5 semanas', 'pt-BR': 'Reservem pelo menos 5 semanas', 'zh-CN': '请至少预留5周', ko: '최소 5주를 잡으세요',
    fr: 'Prévoyez au moins 5 semaines', it: 'Calcolate almeno 5 settimane', nl: 'Reken op minstens 5 weken', sv: 'Räkna med minst 5 veckor',
  },
  legSteps: {
    fi: 'Kuusi vaihetta alla', en: 'Six steps below', de: 'Sechs Schritte, siehe unten', ja: '下の6つのステップ', es: 'Seis pasos a continuación',
    'pt-BR': 'Seis etapas abaixo', 'zh-CN': '下面的六个步骤', ko: '아래 여섯 단계', fr: 'Six étapes ci-dessous',
    it: 'Sei passaggi qui sotto', nl: 'Zes stappen hieronder', sv: 'Sex steg nedan',
  },
} satisfies Record<string, Localized<string>>;

export type DiagKey = keyof typeof DIAG;
