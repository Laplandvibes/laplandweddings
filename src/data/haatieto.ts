import type { Localized } from './localized';

/** Rivin nimi kortissa ja hotellisivulla. */
export const HAAT: Localized<string> = {
  fi: 'Häät',
  en: 'Weddings',
  de: 'Hochzeiten',
  ja: '結婚式',
  es: 'Bodas',
  'pt-BR': 'Casamentos',
  'zh-CN': '婚礼',
  ko: '결혼식',
  fr: 'Mariages',
  it: 'Matrimoni',
  nl: 'Bruiloften',
  sv: 'Bröllop',
};

/** Järjestääkö hotelli häitä itse vai kysymmekö sitä (venues.ts, kenttä haat). */
export const HAAT_ARVO: Record<'jarjestaa' | 'kysymme', Localized<string>> = {
  jarjestaa: {
    fi: 'Hotelli järjestää',
    en: 'Arranged by the hotel',
    de: 'Das Hotel richtet sie aus',
    ja: 'ホテルが手配',
    es: 'Las organiza el hotel',
    'pt-BR': 'O hotel organiza',
    'zh-CN': '由酒店承办',
    ko: '호텔에서 진행',
    fr: 'Organisés par l’hôtel',
    it: 'Li organizza l’hotel',
    nl: 'Het hotel verzorgt ze',
    sv: 'Ordnas av hotellet',
  },
  kysymme: {
    fi: 'Kysymme hotellilta',
    en: 'We ask the hotel',
    de: 'Wir fragen das Hotel',
    ja: 'ホテルに確認します',
    es: 'Preguntamos al hotel',
    'pt-BR': 'Perguntamos ao hotel',
    'zh-CN': '我们向酒店询问',
    ko: '호텔에 문의해 드립니다',
    fr: 'Nous demandons à l’hôtel',
    it: 'Chiediamo all’hotel',
    nl: 'Wij vragen het hotel',
    sv: 'Vi frågar hotellet',
  },
};

/** Etusivun ja hääpaikkalistan johdanto. Luvut tarkistetaan rakennuksessa (scripts/prerender-meta.mjs). */
export const HAAJOHDANTO: Localized<string> = {
  fi: '18 hotellia ja paikkaa. Kuusi järjestää häitä itse. Muilta kysymme puolestanne, onnistuvatko häät.',
  en: '18 hotels and places. Six of them arrange weddings themselves. At the others, we ask on your behalf whether a wedding is possible.',
  de: '18 Hotels und Orte. Sechs richten selbst Hochzeiten aus. Bei den anderen fragen wir für Sie nach, ob eine Hochzeit möglich ist.',
  ja: '18のホテルと会場。6か所は自ら結婚式を手配しています。ほかの施設には、結婚式ができるかどうかを私たちが代わりに確認します。',
  es: '18 hoteles y lugares. Seis organizan bodas ellos mismos. En los demás, consultamos en su nombre si es posible celebrar una boda.',
  'pt-BR': '18 hotéis e lugares. Seis organizam casamentos por conta própria. Nos demais, consultamos para vocês se é possível fazer um casamento.',
  'zh-CN': '18家酒店和场地。其中6家自己承办婚礼。其他酒店能否举行婚礼，由我们替你们询问。',
  ko: '호텔과 장소 18곳입니다. 6곳은 직접 결혼식을 진행합니다. 나머지는 결혼식이 가능한지 저희가 대신 문의해 드립니다.',
  fr: '18 hôtels et lieux. Six organisent eux-mêmes des mariages. Pour les autres, nous demandons à votre place si un mariage est possible.',
  it: '18 hotel e luoghi. Sei organizzano matrimoni in proprio. Per gli altri chiediamo noi per voi se è possibile celebrare un matrimonio.',
  nl: '18 hotels en locaties. Zes verzorgen zelf bruiloften. Bij de andere vragen wij voor u na of een bruiloft mogelijk is.',
  sv: '18 hotell och platser. Sex ordnar bröllop själva. De andra frågar vi åt er om ett bröllop är möjligt.',
};

/** Hotellisivulla, kun hotelli ei kerro järjestävänsä häitä. */
export const KYSYMME_LAUSE: Localized<string> = {
  fi: 'Kysymme hotellilta puolestanne, onnistuvatko häät.',
  en: 'We ask the hotel on your behalf whether a wedding is possible.',
  de: 'Wir fragen für Sie beim Hotel nach, ob eine Hochzeit möglich ist.',
  ja: '結婚式ができるかどうか、私たちが代わりにホテルに確認します。',
  es: 'Consultamos al hotel en su nombre si es posible celebrar una boda.',
  'pt-BR': 'Em nome de vocês, consultamos o hotel para saber se é possível fazer um casamento.',
  'zh-CN': '能否举行婚礼，由我们替你们向酒店询问。',
  ko: '결혼식이 가능한지 저희가 대신 호텔에 문의해 드립니다.',
  fr: 'Nous demandons pour vous à l’hôtel si un mariage est possible.',
  it: 'Chiediamo noi all’hotel per voi se un matrimonio è possibile.',
  nl: 'Wij vragen voor u bij het hotel na of een bruiloft mogelijk is.',
  sv: 'Vi frågar hotellet åt er om ett bröllop är möjligt.',
};

/** Mitä me emme tee. Etusivu ja hääpaikkalista. */
export const OMA_ROOLI: Localized<string> = {
  fi: 'Emme edusta hotelleja emmekä järjestä häitä itse. Jos teillä on jo paikka mielessä, kertokaa se lomakkeella.',
  en: 'We do not represent the hotels and we do not organise weddings ourselves. If you already have a place in mind, tell us in the form.',
  de: 'Wir vertreten die Hotels nicht und organisieren selbst keine Hochzeiten. Wenn Sie schon einen Ort im Sinn haben, schreiben Sie ihn ins Formular.',
  ja: '私たちはホテルの代理ではなく、結婚式の手配も行いません。すでに考えている会場があれば、フォームで教えてください。',
  es: 'No representamos a los hoteles ni organizamos bodas nosotros mismos. Si ya tienen un lugar en mente, indíquenlo en el formulario.',
  'pt-BR': 'Não representamos os hotéis e não organizamos casamentos. Se vocês já têm um lugar em mente, informem no formulário.',
  'zh-CN': '我们不代表酒店，自己也不承办婚礼。如果你们心里已经有场地，请在表单里告诉我们。',
  ko: '저희는 호텔을 대리하지 않으며 직접 결혼식을 주관하지도 않습니다. 이미 생각해 둔 장소가 있으면 양식에 적어 주세요.',
  fr: 'Nous ne représentons pas les hôtels et n’organisons pas nous-mêmes de mariages. Si vous avez déjà un lieu en tête, indiquez-le dans le formulaire.',
  it: 'Non rappresentiamo gli hotel e non organizziamo matrimoni in proprio. Se avete già in mente un luogo, indicatelo nel modulo.',
  nl: 'We vertegenwoordigen de hotels niet en organiseren zelf geen bruiloften. Hebt u al een locatie in gedachten, vertel het ons dan in het formulier.',
  sv: 'Vi representerar inte hotellen och ordnar inte bröllop själva. Om ni redan har en plats i tankarna, berätta det i formuläret.',
};

/** Kappaleet peräkkäin. Japanissa ja kiinassa ei välilyöntiä virkkeiden väliin. */
export const perakkain = (lang: string, ...osat: string[]): string => osat.join(lang === 'ja' || lang === 'zh-CN' ? '' : ' ');
