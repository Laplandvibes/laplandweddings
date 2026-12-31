import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import L from '../components/L';
import KuvienTekijat from '../components/KuvienTekijat';
import CostRangeChart, { type CostRangeRow } from '../components/CostRangeChart';
import { GuestScale, PriceSeasonBand, NightsSplit } from '../components/PriceDrivers';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { DIAG } from '../data/diagramText';
import { ylakuva } from '../data/ylakuvat';
import { pickLocalized, type Localized } from '../data/localized';

/**
 * What the parts cost, read 2026-07-29, re-read 2026-10-19 and 2026-12-25.
 *
 * Every figure below is read off the operator's OWN published price page, and
 * every row carries the link so a reader can check it. Prices were verified on
 * 2026-07-29 and again on 2026-10-19 (photography 450 → 490 €, the old page was gone; reindeer
 * 129 → 145 €, child 99 → 75 €; the officiant fee is 150 € away from the office during office hours,
 * avioliittoasetus 16 §). The husky and reindeer rows used to say "arrival": they are guest
 * outings, and no Lapland operator publishes a price for a wedding arrival, so that is quote-only.
 * Operators change prices, so re-check before quoting them elsewhere.
 *
 * The previous version of this table was eight invented ranges. They were
 * removed rather than adjusted, because a plausible-looking invented price is
 * indistinguishable from a real one and there is no way for a reader to tell.
 *
 * Note what is NOT here: the wedding-planner fee, the venue's own ceremony fee,
 * flowers and catering. Nobody in Lapland publishes those. Arctic SnowHotel,
 * for example, answers "we will be happy to give you a quotation for your
 * wedding" and prints no number at all. Those four are listed separately below
 * as quotation-only, which is itself useful: it tells a couple which parts they
 * have to ask about instead of budgeting from a web page.
 */
/** The check date as each locale writes it (the ISO form read as a code in prose). */
const PRICE_VERIFIED_DISPLAY: Localized<string> = {
  fi: '25.12.2026',
  en: '25 December 2026',
  de: '25.12.2026',
  ja: '2026年12月25日',
  es: '25/12/2026',
  'pt-BR': '25/12/2026',
  'zh-CN': '2026年12月25日',
  ko: '2026년 12월 25일',
  fr: '25/12/2026',
  it: '25/12/2026',
  nl: '25-12-2026',
  sv: '2026-12-25',
};
/** Keeps "1 960" and "490 €" on one line: a thousands space or the space before €/km
 *  becomes a no-break space (seen 19.10.2026: "1" at a line end, "960–2 600 €" on the next). */
const NBSP = String.fromCharCode(0xa0);
const keep = (t: string): string =>
  t.replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`).replace(/(\d) (?=€|km|m²)/g, `$1${NBSP}`).replace(/€ (?=\d)/g, `€${NBSP}`);
const SOURCE_LABEL: Localized<string> = {
  en: 'Source', fi: 'Lähde', de: 'Quelle', ja: '出典', es: 'Fuente', 'pt-BR': 'Fonte', 'zh-CN': '来源', ko: '출처', fr: 'Source', it: 'Fonte', nl: 'Bron', sv: 'Källa',
};

type CostRow = {
  title: Localized<string>;
  /** Mitä hinta koskee: kertamaksu, per henkilö, per yö. Vesa 20.9.2026: "hinnat
      leijuu ilman mitään raameja" — luku ilman yksikköä ei ole hinta vaan numero. */
  unit: Localized<string>;
  range: Localized<string>;
  /** Lisät ja alennukset omalla rivillään selitettynä, ei piilotettuna huomautuksen
      loppuun: "0,60 €/km" ilman selitystä oli Vesan esimerkki epäselvästä hinnastosta. */
  changes?: Localized<string>;
  note?: Localized<string>;
  source: { name: string; url: string };
};

const breakdown: CostRow[] = [
  {
    title: {
      en: 'DVV ceremony', fi: 'Vihkiminen DVV:ssä', de: 'Trauung bei der DVV',
      ja: 'DVVでの挙式', es: 'Ceremonia en el DVV', 'pt-BR': 'Cerimônia no DVV',
      'zh-CN': '在DVV举行仪式', ko: 'DVV에서 하는 결혼식', fr: 'Cérémonie au DVV',
      it: 'Cerimonia presso il DVV', nl: 'Trouwen bij het DVV', sv: 'Vigsel hos DVV',
    },
    range: {
      en: '€0–250', fi: '0–250 €', de: '0–250 €', ja: '0〜250ユーロ', es: '0–250 €',
      'pt-BR': '€ 0–250', 'zh-CN': '0–250欧元', ko: '0–250유로', fr: '0–250 €',
      it: '0–250 €', nl: '€ 0–250', sv: '0–250 €',
    },
    unit: {
      en: 'one-off fee', fi: 'kertamaksu', de: 'einmalige Gebühr', ja: '1回の料金', es: 'tarifa única',
      'pt-BR': 'taxa única', 'zh-CN': '一次性费用', ko: '1회 비용', fr: 'forfait unique',
      it: 'tariffa una tantum', nl: 'eenmalig tarief', sv: 'engångsavgift',
    },
    note: {
      fi: 'Maksuton DVV:n palvelupaikassa arkisin klo 9.00–16.15. Vihkipäivät vaihtelevat paikkakunnittain.',
      en: 'Free at a DVV service location on weekdays 9:00–16:15. The wedding days vary by town.',
      de: 'Kostenlos an einem Standort der DVV, montags bis freitags von 9:00 bis 16:15 Uhr. Die Trauungstage sind je nach Ort verschieden.',
      ja: 'DVVの窓口では、平日9:00〜16:15の挙式は無料です。挙式を行う曜日は町によって違います。',
      es: 'Gratuita en una oficina del DVV los días laborables de 9:00 a 16:15. Los días de ceremonia varían según la localidad.',
      'pt-BR': 'Gratuita em um posto do DVV em dias úteis, das 9h às 16h15. Os dias de cerimônia variam conforme a cidade.',
      'zh-CN': '工作日9:00–16:15在DVV服务点免费。举行仪式的日子因城市而异。',
      ko: 'DVV 창구에서는 평일 9:00~16:15에 무료입니다. 결혼식을 하는 요일은 지역마다 다릅니다.',
      fr: 'Gratuite dans un bureau du DVV, en semaine de 9h00 à 16h15. Les jours de cérémonie varient selon la ville.',
      it: 'Gratuita in una sede del DVV nei giorni lavorativi dalle 9:00 alle 16:15. I giorni delle cerimonie variano secondo la località.',
      nl: 'Gratis op een locatie van het DVV op werkdagen van 9.00 tot 16.15 uur. De trouwdagen verschillen per plaats.',
      sv: 'Gratis på DVV:s serviceställe på vardagar kl. 9.00–16.15. Vigseldagarna varierar mellan orterna.',
    },
    changes: {
      fi: 'Hääpaikalla vihitään virka-ajan ulkopuolella. Se maksaa 250 € ja vihkijän matkat.',
      en: 'At your own venue the ceremony is outside office hours. It costs €250 plus the officiant’s travel.',
      de: 'An Ihrem Hochzeitsort findet die Trauung außerhalb der Dienstzeit statt. Das kostet 250 € plus Fahrtkosten des Standesbeamten.',
      ja: 'ご自分たちの会場での挙式は勤務時間外に行われ、250ユーロと司式者の交通費がかかります。',
      es: 'En su propio lugar de boda la ceremonia se celebra fuera del horario de oficina. Cuesta 250 € más los viajes del oficiante.',
      'pt-BR': 'No local de vocês, a cerimônia acontece fora do horário de expediente. Custa € 250 mais as viagens do celebrante.',
      'zh-CN': '在你们自己的婚礼场地，仪式在办公时间以外举行，费用为250欧元，另加证婚人的交通费。',
      ko: '두 분의 결혼식 장소에서는 근무 시간 외에 진행합니다. 250유로에 주례의 이동 비용이 추가됩니다.',
      fr: 'Sur votre lieu de mariage, la cérémonie a lieu en dehors des heures de bureau. Elle coûte 250 € plus les frais de déplacement de l’officiant.',
      it: 'Nel luogo scelto da voi la cerimonia si tiene fuori dall’orario d’ufficio. Costa 250 € più il viaggio del celebrante.',
      nl: 'Op uw eigen trouwlocatie is de plechtigheid buiten kantoortijd. Dat kost € 250 plus de reiskosten van de ambtenaar.',
      sv: 'På er egen plats hålls vigseln utanför kontorstid. Det kostar 250 € plus vigselförrättarens resor.',
    },
    source: { name: 'dvv.fi', url: 'https://dvv.fi/vihkiminen' },
  },
  {
    title: {
      fi: 'Todistus avioliitosta',
      en: 'Marriage certificate',
      de: 'Eheurkunde',
      ja: '婚姻証明書',
      es: 'Certificado de matrimonio',
      'pt-BR': 'Certidão de casamento',
      'zh-CN': '结婚证明',
      ko: '혼인 증명서',
      fr: 'Certificat de mariage',
      it: 'Certificato di matrimonio',
      nl: 'Huwelijksakte',
      sv: 'Intyg om äktenskapet',
    },
    range: {
      fi: '14–85 €',
      en: '€14–85',
      de: '14–85 €',
      ja: '14〜85ユーロ',
      es: '14–85 €',
      'pt-BR': '€ 14–85',
      'zh-CN': '14–85欧元',
      ko: '14~85유로',
      fr: '14–85 €',
      it: '14–85 €',
      nl: '€ 14–85',
      sv: '14–85 €',
    },
    unit: {
      fi: 'per todistus',
      en: 'per certificate',
      de: 'pro Urkunde',
      ja: '1通',
      es: 'por certificado',
      'pt-BR': 'por certidão',
      'zh-CN': '每份',
      ko: '1통',
      fr: 'par certificat',
      it: 'a certificato',
      nl: 'per akte',
      sv: 'per intyg',
    },
    note: {
      fi: 'Sähköinen todistus 14 €, paperinen 33 € ja käsin laadittu 85 €. Hinnat ovat voimassa 1.1.2027–⁠31.12.2028.',
      en: 'Electronic certificate €14, paper €33 and prepared by hand €85. These prices apply from 1 January 2027 to 31 December 2028.',
      de: 'Elektronische Urkunde 14 €, auf Papier 33 € und von Hand erstellt 85 €. Die Preise gelten vom 1. Januar 2027 bis 31. Dezember 2028.',
      ja: '電子証明書14ユーロ、紙33ユーロ、手作業で作成する場合85ユーロ。この料金は2027年1月1日から2028年12月31日まで有効です。',
      es: 'Certificado electrónico 14 €, en papel 33 € y preparado a mano 85 €. Estos precios rigen del 1 de enero de 2027 al 31 de diciembre de 2028.',
      'pt-BR': 'Certidão eletrônica € 14, em papel € 33 e feita à mão € 85. Os preços valem de 1º de janeiro de 2027 a 31 de dezembro de 2028.',
      'zh-CN': '电子证明14欧元，纸质33欧元，人工制作85欧元。价格有效期为2027年1月1日至2028年12月31日。',
      ko: '전자 증명서 14유로, 종이 33유로, 수작업 작성 85유로. 이 가격은 2027년 1월 1일부터 2028년 12월 31일까지 적용됩니다.',
      fr: 'Certificat électronique 14 €, papier 33 € et établi à la main 85 €. Ces prix sont valables du 1er janvier 2027 au 31 décembre 2028.',
      it: 'Certificato elettronico 14 €, cartaceo 33 € e preparato a mano 85 €. I prezzi valgono dal 1° gennaio 2027 al 31 dicembre 2028.',
      nl: 'Elektronische akte € 14, op papier € 33 en met de hand opgemaakt € 85. Deze prijzen gelden van 1 januari 2027 tot en met 31 december 2028.',
      sv: 'Elektroniskt intyg 14 €, på papper 33 € och gjort för hand 85 €. Priserna gäller 1 januari 2027–31 december 2028.',
    },
    changes: {
      fi: 'Apostille maksaa lisäksi 38 €, jos maanne vaatii sen.',
      en: 'An apostille costs €38 more, if your country requires one.',
      de: 'Eine Apostille kostet zusätzlich 38 €, wenn Ihr Land sie verlangt.',
      ja: 'お国で必要な場合は、アポスティーユが別途38ユーロです。',
      es: 'La apostilla cuesta 38 € más, si su país la exige.',
      'pt-BR': 'A apostila custa mais € 38, se o país de vocês exigir.',
      'zh-CN': '如果本国要求，海牙认证另收38欧元。',
      ko: '본국에서 요구하면 아포스티유 비용 38유로가 추가됩니다.',
      fr: 'L’apostille coûte 38 € de plus, si votre pays l’exige.',
      it: 'L’apostille costa altri 38 €, se il vostro Paese la richiede.',
      nl: 'Een apostille kost € 38 extra, als uw land die eist.',
      sv: 'En apostille kostar 38 € till, om ert land kräver den.',
    },
    source: { name: 'Finlex 1268/2026', url: 'https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/1268' },
  },
  {
    title: {
      en: 'Photography', fi: 'Valokuvaus', de: 'Fotografie', ja: '写真撮影', es: 'Fotografía',
      'pt-BR': 'Fotografia', 'zh-CN': '摄影', ko: '사진 촬영', fr: 'Photographie',
      it: 'Fotografia', nl: 'Fotografie', sv: 'Fotografering',
    },
    range: {
      fi: '500–2 600 €',
      en: '€500–2,600',
      de: '500–2.600 €',
      ja: '500〜2,600ユーロ',
      es: '500–2.600 €',
      'pt-BR': '€ 500–2.600',
      'zh-CN': '500–2,600欧元',
      ko: '500~2,600유로',
      fr: '500–2 600 €',
      it: '500–2.600 €',
      nl: '€ 500–2.600',
      sv: '500–2 600 €',
    },
    unit: {
      en: 'per shoot', fi: 'per kuvaus', de: 'pro Shooting', ja: '撮影1回あたり', es: 'por sesión',
      'pt-BR': 'por ensaio', 'zh-CN': '每次拍摄', ko: '촬영 1회', fr: 'par séance',
      it: 'a servizio', nl: 'per reportage', sv: 'per fotografering',
    },
    note: {
      fi: 'Pelkkä vihkiminen 500 €, muotokuvat 500–720 € ja koko päivä 1 960–2 600 €.',
      en: 'Ceremony only €500, portraits €500–720 and a full day €1,960–2,600.',
      de: 'Nur die Trauung 500 €, Porträts 500–720 € und der ganze Tag 1.960–2.600 €.',
      ja: '挙式のみ500ユーロ、ポートレート500〜720ユーロ、丸一日1,960〜2,600ユーロ。',
      es: 'Solo la ceremonia 500 €, retratos 500–720 € y el día completo 1.960–2.600 €.',
      'pt-BR': 'Só a cerimônia € 500, retratos € 500–720 e o dia inteiro € 1.960–2.600.',
      'zh-CN': '只拍仪式500欧元，人像500–720欧元，全天1,960–2,600欧元。',
      ko: '결혼식만 500유로, 인물 사진 500~720유로, 하루 종일 1,960~2,600유로.',
      fr: 'La cérémonie seule 500 €, les portraits 500–720 € et la journée entière 1 960–2 600 €.',
      it: 'Solo la cerimonia 500 €, ritratti 500–720 € e l’intera giornata 1.960–2.600 €.',
      nl: 'Alleen de plechtigheid € 500, portretten € 500–720 en een hele dag € 1.960–2.600.',
      sv: 'Enbart vigseln 500 €, porträtt 500–720 € och en hel dag 1 960–2 600 €.',
    },
    changes: {
      en: 'Travel outside Rovaniemi costs €0.60 per kilometre. The trip to Levi comes to about €200.',
      fi: 'Matka Rovaniemen ulkopuolelle maksaa 0,60 € kilometriltä. Levin matka on yhteensä noin 200 €.',
      de: 'Fahrten außerhalb von Rovaniemi kosten 0,60 € pro Kilometer. Die Fahrt nach Levi kostet insgesamt etwa 200 €.',
      ja: 'ロヴァニエミの外への移動は、1キロあたり0.60ユーロです。レヴィへの移動は、合計で約200ユーロになります。',
      es: 'El viaje fuera de Rovaniemi cuesta 0,60 € por kilómetro. El viaje a Levi sale en total por unos 200 €.',
      'pt-BR': 'A viagem para fora de Rovaniemi custa € 0,60 por quilômetro. A viagem a Levi fica em cerca de € 200 no total.',
      'zh-CN': '前往罗瓦涅米以外的地方，每公里0.60欧元。去莱维的交通费总共约200欧元。',
      ko: '로바니에미 밖으로 이동하는 비용은 킬로미터당 0.60유로입니다. 레비까지는 모두 약 200유로입니다.',
      fr: 'Le déplacement hors de Rovaniemi coûte 0,60 € par kilomètre. Le trajet pour Levi revient à environ 200 € au total.',
      it: 'Il viaggio fuori Rovaniemi costa 0,60 € al chilometro. Per andare a Levi si spendono in tutto circa 200 €.',
      nl: 'Reizen buiten Rovaniemi kost € 0,60 per kilometer. De reis naar Levi komt in totaal op ongeveer € 200.',
      sv: 'Resor utanför Rovaniemi kostar 0,60 € per kilometer. Resan till Levi blir totalt ungefär 200 €.',
    },
    source: { name: 'valokuvaajatina.com', url: 'https://valokuvaajatina.com/haakuvat' },
  },
  {
    title: {
      en: 'A night in a glass igloo or cabin', fi: 'Yö lasi-iglussa tai mökissä',
      de: 'Nacht im Glasiglu oder in der Hütte', ja: 'ガラスイグルーかコテージで一泊',
      es: 'Noche en iglú de cristal o cabaña', 'pt-BR': 'Noite em iglu de vidro ou cabana',
      'zh-CN': '在玻璃冰屋或木屋住一晚', ko: '글래스 이글루나 오두막에서의 하룻밤',
      fr: 'Nuit en igloo de verre ou en chalet', it: 'Una notte in igloo di vetro o in baita',
      nl: 'Een nacht in een glazen iglo of huisje', sv: 'En natt i glasigloo eller stuga',
    },
    unit: {
      en: 'per night', fi: 'per yö', de: 'pro Nacht', ja: '1泊', es: 'por noche', 'pt-BR': 'por noite',
      'zh-CN': '每晚', ko: '1박', fr: 'par nuit', it: 'a notte', nl: 'per nacht', sv: 'per natt',
    },
    range: {
      en: 'from €239', fi: 'alkaen 239 €', de: 'ab 239 €', ja: '239ユーロ〜', es: 'desde 239 €',
      'pt-BR': 'a partir de € 239', 'zh-CN': '239欧元起', ko: '239유로부터',
      fr: 'à partir de 239 €', it: 'da 239 €', nl: 'vanaf € 239', sv: 'från 239 €',
    },
    note: {
      en: 'A glass-roofed cabin at Northern Lights Village Levi for up to four.',
      fi: 'Lasikattoinen mökki Northern Lights Village Levissä enintään neljälle.',
      de: 'Eine Hütte mit Glasdach im Northern Lights Village Levi für bis zu vier Personen.',
      ja: 'Northern Lights Village Leviのガラス屋根のコテージ、最大4名。',
      es: 'Cabaña con techo de cristal en Northern Lights Village Levi para cuatro personas como máximo.',
      'pt-BR': 'Cabana com teto de vidro no Northern Lights Village Levi para até quatro pessoas.',
      'zh-CN': 'Northern Lights Village Levi的玻璃屋顶木屋，最多住四人。',
      ko: '최대 네 명이 묵는 Northern Lights Village Levi의 유리 지붕 오두막입니다.',
      fr: 'Un chalet à toit de verre au Northern Lights Village Levi, pour quatre personnes au maximum.',
      it: 'Baita con tetto di vetro a Northern Lights Village Levi, per un massimo di quattro persone.',
      nl: 'Huisje met een glazen dak in Northern Lights Village Levi voor maximaal vier.',
      sv: 'Stuga med glastak på Northern Lights Village Levi för högst fyra.',
    },
    changes: {
      en: 'Children under 4 stay free, and ages 4–14 pay half.',
      fi: 'Alle 4-vuotias yöpyy ilmaiseksi, ja 4–14-vuotias maksaa puolet.',
      de: 'Kinder unter 4 Jahren übernachten kostenlos, 4- bis 14-Jährige zahlen die Hälfte.',
      ja: '4歳未満は宿泊無料、4〜14歳は半額です。',
      es: 'Los menores de 4 años se alojan gratis, y los niños de 4 a 14 años pagan la mitad.',
      'pt-BR': 'Menores de 4 anos se hospedam de graça, e crianças de 4 a 14 anos pagam metade.',
      'zh-CN': '未满4岁的儿童免费住宿，4–14岁半价。',
      ko: '4세 미만은 무료로 묵고, 4~14세는 반값입니다.',
      fr: 'Les enfants de moins de 4 ans dorment gratuitement, et les 4 à 14 ans paient la moitié.',
      it: 'I bambini sotto i 4 anni dormono gratis, dai 4 ai 14 anni pagano la metà.',
      nl: 'Kinderen onder 4 jaar slapen gratis, en kinderen van 4–14 jaar betalen de helft.',
      sv: 'Barn under 4 år bor gratis, och 4–14-åringar betalar halva priset.',
    },
    source: { name: 'levi.northernlightsvillage.com', url: 'https://levi.northernlightsvillage.com/cabins-and-suites/aurora-cabin' },
  },
  {
    title: {
      en: 'Husky ride for guests', fi: 'Vieraiden huskyretki',
      de: 'Huskytour für die Gäste', ja: 'ゲスト向けハスキーツアー',
      es: 'Excursión con huskies para los invitados', 'pt-BR': 'Passeio de husky para os convidados',
      'zh-CN': '宾客哈士奇雪橇行程', ko: '하객 허스키 투어',
      fr: 'Sortie en chiens de traîneau pour les invités', it: 'Escursione con gli husky per gli ospiti',
      nl: 'Huskytocht voor de gasten', sv: 'Hundspannstur för gästerna',
    },
    unit: {
      en: 'per adult', fi: 'per aikuinen', de: 'pro Erwachsenem', ja: '大人1名', es: 'por adulto',
      'pt-BR': 'por adulto', 'zh-CN': '每位成人', ko: '성인 1인', fr: 'par adulte',
      it: 'per adulto', nl: 'per volwassene', sv: 'per vuxen',
    },
    range: {
      en: '€196–201', fi: '196–201 €', de: '196–201 €', ja: '196〜201ユーロ',
      es: '196–201 €', 'pt-BR': '€ 196–201', 'zh-CN': '196–201欧元',
      ko: '196–201유로', fr: '196–201 €', it: '196–201 €',
      nl: '€ 196–201', sv: '196–201 €',
    },
    note: {
      en: 'The tour takes 2.5 hours. You must be 17 or over to drive the sled.',
      fi: 'Retki kestää 2,5 tuntia. Valjakkoa saa ajaa 17 vuotta täyttänyt.',
      de: 'Die Tour dauert 2,5 Stunden. Den Schlitten darf nur lenken, wer mindestens 17 Jahre alt ist.',
      ja: 'ツアーは2.5時間です。犬ぞりを運転できるのは17歳以上です。',
      es: 'La excursión dura 2,5 horas. Para conducir el trineo hay que tener 17 años cumplidos.',
      'pt-BR': 'O passeio dura 2,5 horas. Para conduzir o trenó é preciso ter 17 anos completos.',
      'zh-CN': '行程时长2.5小时。年满17岁才能驾驶狗拉雪橇。',
      ko: '투어는 2.5시간 걸립니다. 개썰매는 17세 이상만 몰 수 있습니다.',
      fr: 'La sortie dure 2,5 heures. Il faut avoir au moins 17 ans pour conduire l’attelage.',
      it: 'L’escursione dura 2,5 ore. Per guidare la slitta bisogna aver compiuto 17 anni.',
      nl: 'De tocht duurt 2,5 uur. Om de hondenslee te besturen moet u 17 jaar of ouder zijn.',
      sv: 'Turen tar 2,5 timmar. För att få köra hundspannet måste man ha fyllt 17 år.',
    },
    changes: {
      en: 'Over Christmas until 10 January 2027 an adult pays €201. At other times ages 12–16 pay €167 and ages 4–11 €128.',
      fi: 'Jouluaikaan 10.1.2027 asti aikuinen maksaa 201 €. Muulloin 12–16-vuotias maksaa 167 € ja 4–11-vuotias 128 €.',
      de: 'In der Weihnachtszeit bis 10. Januar 2027 zahlen Erwachsene 201 €. Sonst zahlen 12- bis 16-Jährige 167 € und 4- bis 11-Jährige 128 €.',
      ja: 'クリスマスの時期（2027年1月10日まで）は、大人201ユーロです。それ以外の時期は、12〜16歳が167ユーロ、4〜11歳が128ユーロです。',
      es: 'En la época navideña, hasta el 10 de enero de 2027, un adulto paga 201 €. En otras fechas, de 12 a 16 años se pagan 167 € y de 4 a 11 años, 128 €.',
      'pt-BR': 'Na época do Natal, até 10 de janeiro de 2027, um adulto paga € 201. Em outras datas, quem tem de 12 a 16 anos paga € 167 e quem tem de 4 a 11 anos, € 128.',
      'zh-CN': '圣诞期间，到2027年1月10日为止，成人201欧元。其他时间12–16岁167欧元，4–11岁128欧元。',
      ko: '크리스마스 기간인 2027년 1월 10일까지 성인은 201유로입니다. 그 외 기간에는 12~16세가 167유로, 4~11세가 128유로입니다.',
      fr: 'Pendant la période de Noël, jusqu’au 10 janvier 2027, un adulte paie 201 €. Le reste du temps, les 12 à 16 ans paient 167 € et les 4 à 11 ans 128 €.',
      it: 'Nel periodo natalizio, fino al 10 gennaio 2027, un adulto paga 201 €. Negli altri periodi si pagano 167 € dai 12 ai 16 anni e 128 € dai 4 agli 11 anni.',
      nl: 'Rond Kerstmis, tot en met 10 januari 2027, betaalt een volwassene € 201. Daarbuiten betalen kinderen van 12–16 jaar € 167 en kinderen van 4–11 jaar € 128.',
      sv: 'Under jultiden till och med 10 januari 2027 betalar en vuxen 201 €. Övriga tider betalar 12–16-åringar 167 € och 4–11-åringar 128 €.',
    },
    source: { name: 'bearhillhusky.com', url: 'https://bearhillhusky.com/winter-tours/the-happy-trail-tour/' },
  },
  {
    title: {
      en: 'Reindeer farm visit for guests', fi: 'Vieraiden porotilavierailu',
      de: 'Rentierfarm-Besuch für die Gäste', ja: 'ゲスト向けトナカイ牧場訪問',
      es: 'Visita a una granja de renos para los invitados', 'pt-BR': 'Visita a uma fazenda de renas para os convidados',
      'zh-CN': '宾客驯鹿农场参观', ko: '하객 순록 농장 방문',
      fr: 'Visite d’une ferme de rennes pour les invités', it: 'Visita a una fattoria di renne per gli ospiti',
      nl: 'Bezoek aan een rendierboerderij voor de gasten', sv: 'Besök på en rengård för gästerna',
    },
    unit: {
      en: 'per adult', fi: 'per aikuinen', de: 'pro Erwachsenem', ja: '大人1名', es: 'por adulto',
      'pt-BR': 'por adulto', 'zh-CN': '每位成人', ko: '성인 1인', fr: 'par adulte',
      it: 'per adulto', nl: 'per volwassene', sv: 'per vuxen',
    },
    range: {
      en: '€105–145', fi: '105–145 €', de: '105–145 €', ja: '105〜145ユーロ',
      es: '105–145 €', 'pt-BR': '€ 105–145', 'zh-CN': '105–145欧元',
      ko: '105–145유로', fr: '105–145 €', it: '105–145 €',
      nl: '€ 105–145', sv: '105–145 €',
    },
    note: {
      en: 'The visit takes 2 hours and costs €105. With a sled ride it takes 3 hours and costs €145. Transport and winter clothes are included.',
      fi: 'Vierailu kestää 2 tuntia ja maksaa 105 €. Rekiajelun kanssa se kestää 3 tuntia ja maksaa 145 €. Kyyti ja talvivaatteet kuuluvat hintaan.',
      de: 'Der Besuch dauert 2 Stunden und kostet 105 €. Mit Schlittenfahrt dauert er 3 Stunden und kostet 145 €. Transfer und Winterkleidung sind im Preis enthalten.',
      ja: '訪問は2時間で105ユーロです。そり乗り付きは3時間で145ユーロです。送迎と冬服は料金に含まれます。',
      es: 'La visita dura 2 horas y cuesta 105 €. Con paseo en trineo dura 3 horas y cuesta 145 €. El transporte y la ropa de invierno están incluidos en el precio.',
      'pt-BR': 'A visita dura 2 horas e custa € 105. Com passeio de trenó, dura 3 horas e custa € 145. O transporte e a roupa de inverno estão incluídos no preço.',
      'zh-CN': '参观时长2小时，价格105欧元。加上乘雪橇，时长3小时，价格145欧元。接送和冬装包含在价格里。',
      ko: '방문은 2시간이며 105유로입니다. 썰매 타기를 포함하면 3시간이며 145유로입니다. 교통편과 겨울옷이 가격에 포함됩니다.',
      fr: 'La visite dure 2 heures et coûte 105 €. Avec une promenade en traîneau, elle dure 3 heures et coûte 145 €. Le transport et les vêtements d’hiver sont compris dans le prix.',
      it: 'La visita dura 2 ore e costa 105 €. Con il giro in slitta dura 3 ore e costa 145 €. Trasporto e abiti invernali sono compresi nel prezzo.',
      nl: 'Het bezoek duurt 2 uur en kost € 105. Met een sledetocht duurt het 3 uur en kost het € 145. Vervoer en winterkleding zijn bij de prijs inbegrepen.',
      sv: 'Besöket tar 2 timmar och kostar 105 €. Med slädtur tar det 3 timmar och kostar 145 €. Transport och vinterkläder ingår i priset.',
    },
    changes: {
      fi: 'Lapsen hinta on 75 €. Reellä ajetaan joulukuusta maaliskuuhun.',
      en: 'A child pays €75. Sleigh rides run from December to March.',
      de: 'Ein Kind zahlt 75 €. Schlittenfahrten gibt es von Dezember bis März.',
      ja: '子どもは75ユーロです。そりに乗れるのは12月から3月までです。',
      es: 'Un niño paga 75 €. Los paseos en trineo son de diciembre a marzo.',
      'pt-BR': 'Criança paga € 75. Os passeios de trenó são de dezembro a março.',
      'zh-CN': '儿童75欧元。雪橇乘坐时间为12月至3月。',
      ko: '어린이는 75유로입니다. 썰매는 12월부터 3월까지 탑니다.',
      fr: 'Un enfant paie 75 €. Les promenades en traîneau ont lieu de décembre à mars.',
      it: 'Un bambino paga 75 €. I giri in slitta si fanno da dicembre a marzo.',
      nl: 'Een kind betaalt € 75. Sledetochten zijn er van december tot en met maart.',
      sv: 'Ett barn betalar 75 €. Slädturer körs från december till mars.',
    },
    source: { name: 'wildaboutlapland.com', url: 'https://wildaboutlapland.com/authentic-reindeer-farm-visit/' },
  },
];

/**
 * The parts nobody in Lapland puts a number on. Kept visible on purpose: a
 * couple budgeting from this page needs to know which lines they cannot look up
 * and have to request. Checked 2026-07-29 — Arctic SnowHotel's wedding page,
 * for instance, states only "We will be happy to give you a quotation for your
 * wedding".
 */
/** The range chart reads the same rows: "€0 – €250" → 0…250, "from €239" → open-ended. */
function parseRange(en: string): { min: number; max: number | null } | null {
  const nums = en.match(/\d[\d,\s]*/g)?.map((n) => Number(n.replace(/[^\d]/g, ''))) ?? [];
  if (!nums.length) return null;
  return /^from/i.test(en.trim()) ? { min: nums[0], max: null } : { min: nums[0], max: nums[1] ?? nums[0] };
}

const quotationOnly: Array<Localized<string>> = [
  {
    en: 'Wedding planner fee', fi: 'Hääsuunnittelijan palkkio', de: 'Honorar des Hochzeitsplaners',
    ja: 'ウェディングプランナー費用', es: 'Honorarios del organizador', 'pt-BR': 'Honorários do organizador',
    'zh-CN': '婚礼策划费用', ko: '웨딩 플래너 비용', fr: 'Honoraires de l’organisateur',
    it: 'Onorario del wedding planner', nl: 'Honorarium weddingplanner', sv: 'Bröllopsplanerarens arvode',
  },
  {
    en: "The venue's fee for the ceremony", fi: 'Hääpaikan maksu vihkimisestä',
    de: 'Gebühr des Hochzeitsorts für die Trauung', ja: '会場に払う挙式の料金', es: 'Tarifa del lugar por la ceremonia',
    'pt-BR': 'Taxa do local pela cerimônia', 'zh-CN': '场地收取的仪式费用',
    ko: '결혼식 장소의 예식 이용료', fr: 'Frais du lieu de mariage pour la cérémonie',
    it: 'Tariffa della location per la cerimonia', nl: 'Kosten van de trouwlocatie voor de plechtigheid',
    sv: 'Bröllopsplatsens avgift för vigseln',
  },
  {
    en: 'Flowers and bouquet', fi: 'Kukat ja kimppu', de: 'Blumen und Brautstrauß',
    ja: '装花とブーケ', es: 'Flores y ramo', 'pt-BR': 'Flores e buquê',
    'zh-CN': '花艺与捧花', ko: '꽃 장식과 부케', fr: 'Fleurs et bouquet',
    it: 'Fiori e bouquet', nl: 'Bloemen en boeket', sv: 'Blommor och brudbukett',
  },
  {
    en: 'Reindeer or dog sled to the ceremony', fi: 'Poro tai koiravaljakko vihkipaikalle', de: 'Rentier oder Hundeschlitten zur Trauung',
    ja: 'トナカイぞりか犬ぞりで挙式の場所へ', es: 'Reno o trineo de perros hasta la ceremonia', 'pt-BR': 'Rena ou trenó puxado por cães até a cerimônia',
    'zh-CN': '乘驯鹿雪橇或狗拉雪橇到仪式地点', ko: '결혼식 자리까지 가는 순록이나 개썰매', fr: 'Renne ou traîneau à chiens jusqu’à la cérémonie',
    it: 'Renna o slitta trainata da cani per arrivare alla cerimonia', nl: 'Rendier of hondenslee naar de plechtigheid', sv: 'Ren eller hundspann till vigselplatsen',
  },
  {
    en: 'Food for guests', fi: 'Ruoka vieraille', de: 'Essen für die Gäste',
    ja: 'ゲストの食事', es: 'Comida para los invitados', 'pt-BR': 'Comida para os convidados',
    'zh-CN': '宾客的餐食', ko: '하객 식사', fr: 'Repas des invités',
    it: 'Cibo per gli invitati', nl: 'Eten voor de gasten', sv: 'Mat till gästerna',
  },
];

type PKey =
  | 'heroSubtitle' | 's1Title' | 'exampleDisclaimer' | 'elopementCrossRefLink'
  | 'd1Title' | 'd1Body' | 'd2Title' | 'd2Body' | 'd3Title' | 'd3Body'
  | 's2Title' | 's2Subtitle' | 'changesLabel' | 'pricesChecked' | 'quoteOnlyTitle' | 'quoteOnlyBody'
  | 's4Title' | 's4Subtitle';

const P: Record<PKey, Localized<string>> = {
  pricesChecked: { en: "Prices were read on the companies' own websites on {d}. Check them from the link before you set your budget.", fi: 'Hinnat on luettu yritysten omilta sivuilta {d}. Tarkistakaa hinta linkistä ennen kuin laskette budjetin.', de: 'Die Preise haben wir am {d} auf den Websites der Unternehmen abgelesen. Prüfen Sie den Preis über den Link, bevor Sie Ihr Budget berechnen.', ja: '料金は{d}に各社の公式サイトで確認しました。予算を立てる前に、リンク先で料金を確かめてください。', es: 'Los precios se consultaron en las webs de las propias empresas el {d}. Comprueben el precio en el enlace antes de calcular su presupuesto.', 'pt-BR': 'Os preços foram consultados nos sites das próprias empresas em {d}. Confiram o preço no link antes de calcular o orçamento.', 'zh-CN': '价格于{d}查自各公司官网。做预算之前，请通过链接核对价格。', ko: '{d}에 각 업체의 사이트에서 확인한 가격입니다. 예산을 계산하기 전에 링크에서 가격을 확인하세요.', fr: 'Les prix ont été relevés le {d} sur les sites des entreprises. Vérifiez le prix avec le lien avant de calculer votre budget.', it: 'Abbiamo letto i prezzi sui siti delle aziende il {d}. Controllate il prezzo dal link prima di calcolare il budget.', nl: 'De prijzen zijn op {d} overgenomen van de websites van de bedrijven zelf. Controleer de prijs via de link voordat u uw budget berekent.', sv: 'Priserna är hämtade från företagens egna webbplatser {d}. Kontrollera priset via länken innan ni räknar på budgeten.' },
  quoteOnlyTitle: { en: 'You need a quote for these', fi: 'Näistä pitää pyytää tarjous', de: 'Dafür müssen Sie ein Angebot anfordern', ja: '見積もりが必要なもの', es: 'Para esto hay que pedir presupuesto', 'pt-BR': 'Para estes itens é preciso pedir orçamento', 'zh-CN': '这些需要询价', ko: '견적을 요청해야 하는 항목', fr: 'Pour cela, il faut demander un devis', it: 'Per questi va chiesto un preventivo', nl: 'Hiervoor moet u een offerte aanvragen', sv: 'För de här måste ni begära offert' },
  quoteOnlyBody: { en: 'We found no published price for these. Ask the venue or planner directly.', fi: 'Näille emme löytäneet hintaa netistä. Kysykää ne suoraan hääpaikasta tai suunnittelijalta.', de: 'Dafür haben wir im Internet keinen Preis gefunden. Fragen Sie direkt am Hochzeitsort oder bei der Hochzeitsplanung.', ja: 'インターネットでは料金が見つかりませんでした。会場かプランナーに直接聞いてください。', es: 'No encontramos estos precios en internet. Pregunten directamente al lugar de la boda o al organizador.', 'pt-BR': 'Não encontramos esses preços na internet. Perguntem direto ao local de casamento ou ao organizador.', 'zh-CN': '我们在网上没有找到这些项目的价格。请直接询问婚礼场地或策划师。', ko: '이 항목은 온라인에서 가격을 찾지 못했습니다. 결혼식 장소나 플래너에게 직접 물어보세요.', fr: 'Nous n’avons pas trouvé de prix en ligne pour ces points. Demandez-les directement au lieu de mariage ou à l’organisateur.', it: 'Per questi non abbiamo trovato un prezzo online. Chiedetelo direttamente alla location o all’organizzatore.', nl: 'Hiervoor vonden we geen prijs op internet. Vraag het rechtstreeks aan de trouwlocatie of de weddingplanner.', sv: 'För de här hittade vi inget pris på nätet. Fråga direkt hos bröllopsplatsen eller planeraren.' },

  d1Title: { en: 'Number of guests', fi: 'Vieraiden määrä', de: 'Zahl der Gäste', ja: 'ゲストの人数', es: 'Número de invitados', 'pt-BR': 'Número de convidados', 'zh-CN': '宾客人数', ko: '하객 수', fr: 'Nombre d’invités', it: 'Numero di ospiti', nl: 'Aantal gasten', sv: 'Antal gäster' },
  d1Body: { en: 'Every guest needs food, transport and a room. This affects the price most.', fi: 'Jokainen vieras tarvitsee ruoan, kyydin ja huoneen. Tämä vaikuttaa hintaan eniten.', de: 'Jeder Gast braucht Essen, Transport und ein Zimmer. Das beeinflusst den Preis am meisten.', ja: 'ゲスト全員に、食事、送迎、部屋が必要です。料金に一番影響するのはこれです。', es: 'Cada invitado necesita comida, transporte y habitación. Es lo que más influye en el precio.', 'pt-BR': 'Cada convidado precisa de comida, transporte e quarto. É o que mais influencia o preço.', 'zh-CN': '每位宾客都需要餐食、接送和房间。这对价格影响最大。', ko: '하객마다 식사, 교통편, 객실이 필요합니다. 가격에 가장 큰 영향을 줍니다.', fr: 'Chaque invité a besoin de repas, de transport et d’une chambre. C’est ce qui pèse le plus sur le prix.', it: 'Ogni invitato ha bisogno di cibo, trasporto e camera. È quello che incide di più sul prezzo.', nl: 'Elke gast heeft eten, vervoer en een kamer nodig. Dit heeft de meeste invloed op de prijs.', sv: 'Varje gäst behöver mat, transport och rum. Det här påverkar priset mest.' },
  d2Title: { en: 'Time of year', fi: 'Aika', de: 'Zeitpunkt', ja: '時期', es: 'Época', 'pt-BR': 'Época', 'zh-CN': '时间', ko: '시기', fr: 'La période', it: 'Periodo', nl: 'Periode', sv: 'Tidpunkten' },
  d2Body: { en: 'December to March is the most expensive. In spring and autumn rooms are often cheaper.', fi: 'Joulukuusta maaliskuuhun on kalleinta. Keväällä ja syksyllä majoitus on usein halvempaa.', de: 'Von Dezember bis März ist es am teuersten. Im Frühling und Herbst sind Unterkünfte oft günstiger.', ja: '12月から3月までが一番高い時期です。春と秋は、宿泊が安くなることが多いです。', es: 'De diciembre a marzo es la época más cara. En primavera y otoño el alojamiento suele ser más barato.', 'pt-BR': 'De dezembro a março é a época mais cara. Na primavera e no outono a hospedagem muitas vezes é mais barata.', 'zh-CN': '12月至3月最贵。春天和秋天的住宿往往更便宜。', ko: '12월부터 3월까지가 가장 비쌉니다. 봄과 가을에는 숙박비가 더 저렴한 경우가 많습니다.', fr: 'De décembre à mars, c’est le plus cher. Au printemps et en automne, l’hébergement est souvent moins cher.', it: 'Il periodo da dicembre a marzo è il più caro. In primavera e in autunno l’alloggio costa spesso meno.', nl: 'Van december tot en met maart is het duurst. In het voorjaar en het najaar is verblijf vaak goedkoper.', sv: 'December till mars är dyrast. På våren och hösten är boendet ofta billigare.' },
  d3Title: { en: 'Nights and programme', fi: 'Yöt ja ohjelma', de: 'Nächte und Programm', ja: '宿泊数とプログラム', es: 'Noches y programa', 'pt-BR': 'Noites e programação', 'zh-CN': '住宿天数与活动安排', ko: '숙박과 프로그램', fr: 'Nuits et programme', it: 'Notti e programma', nl: 'Nachten en programma', sv: 'Nätter och program' },
  d3Body: { en: 'One night in a glass igloo and the rest in a cabin costs less than every night in an igloo. Tours are priced per person.', fi: 'Yksi yö lasi-iglussa ja muut mökissä on halvempi kuin kaikki yöt iglussa. Retket maksetaan henkeä kohti.', de: 'Eine Nacht im Glasiglu und die übrigen in einer Hütte sind günstiger als alle Nächte im Iglu. Ausflüge werden pro Person bezahlt.', ja: 'ガラスイグルーに一泊し、残りをコテージにすると、全泊イグルーより安くなります。ツアーの料金は一人あたりです。', es: 'Una noche en un iglú de cristal y las demás en una cabaña sale más barato que todas las noches en un iglú. Las excursiones se pagan por persona.', 'pt-BR': 'Uma noite em um iglu de vidro e as outras em uma cabana sai mais barato do que todas as noites em um iglu. Os passeios são cobrados por pessoa.', 'zh-CN': '一晚住玻璃冰屋，其余住木屋，比每晚都住冰屋便宜。活动行程按人收费。', ko: '하룻밤만 글래스 이글루에서 묵고 나머지는 오두막에서 묵으면, 모든 밤을 이글루에서 보내는 것보다 저렴합니다. 투어 요금은 사람 수대로 냅니다.', fr: 'Une nuit en igloo de verre et les autres en chalet coûtent moins cher que toutes les nuits en igloo. Les excursions se paient par personne.', it: 'Una notte in igloo di vetro e le altre in baita costano meno di tutte le notti in igloo. Le escursioni si pagano a persona.', nl: 'Eén nacht in een glazen iglo en de rest in een huisje is goedkoper dan alle nachten in een iglo. Excursies betaalt u per persoon.', sv: 'En natt i glasigloo och resten i stuga är billigare än alla nätter i igloo. Utflykter betalas per person.' },
  heroSubtitle: { en: 'You see the prices companies publish and what raises the total.', fi: 'Näette yritysten julkaisemat hinnat ja sen, mikä nostaa summaa.', de: 'Sie sehen die Preise, die Unternehmen veröffentlichen, und was die Summe erhöht.', ja: '各社が公開している料金と、合計が上がる理由がわかります。', es: 'Ven los precios que publican las empresas y qué sube el total.', 'pt-BR': 'Vocês veem os preços publicados pelas empresas e o que aumenta o total.', 'zh-CN': '你们可以看到各公司公布的价格，以及哪些因素会抬高总价。', ko: '업체가 공개한 가격과 금액을 올리는 요인을 볼 수 있습니다.', fr: 'Vous voyez les prix publiés par les entreprises et ce qui fait monter le total.', it: 'Vedete i prezzi pubblicati dalle aziende e che cosa fa salire il totale.', nl: 'U ziet de prijzen die bedrijven publiceren en wat het bedrag verhoogt.', sv: 'Ni ser de priser som företagen har publicerat och vad som höjer summan.' },
  s1Title: { en: 'Three things matter most', fi: 'Kolme asiaa vaikuttaa eniten', de: 'Drei Dinge zählen am meisten', ja: '費用を左右する三つのこと', es: 'Tres cosas influyen más', 'pt-BR': 'Três coisas pesam mais', 'zh-CN': '影响价格的三件事', ko: '비용에 가장 크게 영향을 주는 세 가지', fr: 'Trois choses comptent le plus', it: 'Tre cose contano di più', nl: 'Drie dingen tellen het meest', sv: 'Tre saker påverkar mest' },
  exampleDisclaimer: { en: 'The number of guests, the time of year and the number of nights affect the price most.', fi: 'Vieraiden määrä, vuodenaika ja öiden määrä vaikuttavat hintaan eniten.', de: 'Die Zahl der Gäste, die Jahreszeit und die Zahl der Nächte beeinflussen den Preis am meisten.', ja: '料金に一番影響するのは、ゲストの人数、季節、宿泊数です。', es: 'El número de invitados, la época del año y el número de noches son lo que más influye en el precio.', 'pt-BR': 'O número de convidados, a época do ano e o número de noites são o que mais influencia o preço.', 'zh-CN': '宾客人数、季节和住宿晚数对价格影响最大。', ko: '하객 수, 계절, 숙박 일수가 가격에 가장 큰 영향을 줍니다.', fr: 'Le nombre d’invités, la saison et le nombre de nuits pèsent le plus sur le prix.', it: 'Il numero di invitati, il periodo dell’anno e il numero di notti sono ciò che incide di più sul prezzo.', nl: 'Het aantal gasten, het seizoen en het aantal nachten hebben de meeste invloed op de prijs.', sv: 'Antalet gäster, årstiden och antalet nätter påverkar priset mest.' },
  elopementCrossRefLink: { en: 'Read about weddings for two', fi: 'Lue häistä kahdestaan', de: 'Mehr zur Hochzeit zu zweit', ja: '二人だけの結婚式について読む', es: 'Leer sobre bodas a solas', 'pt-BR': 'Ler sobre casamentos a dois', 'zh-CN': '了解二人婚礼', ko: '둘만의 결혼식 알아보기', fr: 'En savoir plus sur le mariage à deux', it: 'Leggi dei matrimoni in due', nl: 'Lees over trouwen met z’n tweeën', sv: 'Läs om bröllop på tu man hand' },
  s2Title: {
    en: 'Prices from companies', fi: 'Hintoja yrityksiltä',
    de: 'Preise von Anbietern', ja: '各社の料金',
    es: 'Precios de las empresas', 'pt-BR': 'Preços das empresas',
    'zh-CN': '各公司的价格', ko: '업체별 가격',
    fr: 'Prix des prestataires', it: 'Prezzi delle aziende',
    nl: 'Prijzen van bedrijven', sv: 'Priser från företagen',
  },
  s2Subtitle: { en: "Next to each price is a link to the company's website.", fi: 'Jokaisen hinnan vieressä on linkki yrityksen sivulle.', de: 'Neben jedem Preis steht ein Link zur Website des Unternehmens.', ja: 'それぞれの料金の横に、会社のサイトへのリンクがあります。', es: 'Junto a cada precio hay un enlace a la web de la empresa.', 'pt-BR': 'Ao lado de cada preço há um link para o site da empresa.', 'zh-CN': '每个价格旁边都有该公司网站的链接。', ko: '가격마다 옆에 업체 사이트로 가는 링크가 있습니다.', fr: 'À côté de chaque prix, un lien mène au site de l’entreprise.', it: 'Accanto a ogni prezzo c’è un link al sito dell’azienda.', nl: 'Naast elke prijs staat een link naar de site van het bedrijf.', sv: 'Bredvid varje pris finns en länk till företagets sida.' },
  changesLabel: {
    en: 'What changes the price',
    fi: 'Mikä muuttaa hintaa',
    de: 'Was den Preis verändert',
    ja: '価格が変わる条件',
    es: 'Qué cambia el precio',
    'pt-BR': 'O que muda o preço',
    'zh-CN': '哪些因素会改变价格',
    ko: '가격이 달라지는 요인',
    fr: 'Ce qui fait varier le prix',
    it: 'Cosa fa variare il prezzo',
    nl: 'Wat de prijs verandert',
    sv: 'Vad som ändrar priset',
  },
  s4Title: {
    en: 'Send an enquiry', fi: 'Lähettäkää kysely',
    de: 'Anfrage senden', ja: 'お問い合わせを送る',
    es: 'Envíen su consulta', 'pt-BR': 'Enviem uma solicitação',
    'zh-CN': '发送咨询', ko: '문의 보내기',
    fr: 'Envoyer une demande', it: 'Inviate una richiesta',
    nl: 'Verstuur een aanvraag', sv: 'Skicka en förfrågan',
  },
  s4Subtitle: {
    en: 'Tell us your budget too, so we can give a better answer.',
    fi: 'Kertokaa myös budjetti, niin osaamme vastata paremmin.',
    de: 'Nennen Sie auch Ihr Budget, dann können wir besser antworten.',
    ja: '予算も教えてください。より的確にお答えできます。',
    es: 'Indiquen también su presupuesto, así podremos responder mejor.',
    'pt-BR': 'Informem também o orçamento, assim podemos responder melhor.',
    'zh-CN': '也请告诉我们预算，这样我们能答复得更好。',
    ko: '예산도 알려 주시면 더 잘 답변드릴 수 있습니다.',
    fr: 'Indiquez aussi votre budget, nous pourrons mieux vous répondre.',
    it: 'Indicate anche il budget, così possiamo rispondervi meglio.',
    nl: 'Vertel ook wat uw budget is, dan kunnen we beter antwoorden.', sv: 'Berätta också om budgeten, så kan vi svara bättre.',
  },
};

export default function Pricing() {
  const { lang } = useLang();
  const o = useOtsikot('/pricing');
  const hero = ylakuva('/pricing');
  const p = (k: PKey) => pickLocalized(P[k], lang);

  return (
    <div className="wd-sivu">
      <SEO title={o.title} description={o.description} path="/pricing" />
      <PageHero title={o.h1} lead={p('heroSubtitle')} photo={hero.src} photoAlt={pickLocalized(hero.alt, lang)} position={hero.position}>
        <div className="wd-teko">
          <a href="#quote" className="ev-nappi ev-nappi--teko" data-umami-event="cta_quote_pricing">{p('s4Title')}<Nuoli suunta="alas" /></a>
          <a href="#hinnat" className="ev-nappi wd-nappi-reuna">{p('s2Title')}<Nuoli suunta="alas" /></a>
        </div>
      </PageHero>

      <Osio otsikko={p('s1Title')} johdanto={p('exampleDisclaimer')}>
        <div className="wd-kolme">
          {([['d1Title', 'd1Body', GuestScale], ['d2Title', 'd2Body', PriceSeasonBand], ['d3Title', 'd3Body', NightsSplit]] as const).map(([otsikko, teksti, Kaavio]) => (
            <article key={otsikko} className="wd-paneeli wd-paneeli--kaavio">
              <h3>{p(otsikko)}</h3>
              <p>{p(teksti)}</p>
              <Kaavio lang={lang} />
            </article>
          ))}
        </div>
        <L to="/wedding-types/elopement" className="ev-linkki wd-osan-nappi">{p('elopementCrossRefLink')}<Nuoli /></L>
      </Osio>

      <Osio id="hinnat" otsikko={p('s2Title')} johdanto={`${p('s2Subtitle')}${lang === 'ja' || lang === 'zh-CN' ? '' : ' '}${p('pricesChecked').replace('{d}', PRICE_VERIFIED_DISPLAY[lang])}`}>
        <div className="wd-hinnat">
          {breakdown.map((b) => (
            <article key={b.title.en} className="wd-hinta">
              <h3>{pickLocalized(b.title, lang)}</h3>
              <p className="wd-hinta-luku">{keep(pickLocalized(b.range, lang))}<small>{pickLocalized(b.unit, lang)}</small></p>
              <div>
                {b.note && <p>{keep(pickLocalized(b.note, lang))}</p>}
                {b.changes && <p><b>{p('changesLabel')}</b><br />{keep(pickLocalized(b.changes, lang))}</p>}
                {/* Hinta ilman tietä takaisin lähteeseen näyttää keksityltä, joten jokaisella rivillä on linkki. */}
                <p className="wd-pieni">{pickLocalized(SOURCE_LABEL, lang)} <a href={b.source.url} target="_blank" rel="nofollow noopener" className="wd-linkki">{b.source.name}</a></p>
              </div>
            </article>
          ))}
        </div>
        <CostRangeChart
          title={pickLocalized(DIAG.rangeTitle, lang)}
          rows={breakdown.flatMap((b): CostRangeRow[] => {
            const r = parseRange(b.range.en);
            return r ? [{ label: pickLocalized(b.title, lang), min: r.min, max: r.max, rangeText: keep(pickLocalized(b.range, lang)) }] : [];
          })}
        />
        <section className="wd-paneeli wd-vertailu">
          <h3>{p('quoteOnlyTitle')}</h3>
          <p>{p('quoteOnlyBody')}</p>
          <ul className="wd-merkit wd-merkit--teksti">
            {quotationOnly.map((x) => <li key={x.en}><span>{pickLocalized(x, lang)}</span></li>)}
          </ul>
        </section>
      </Osio>

      <Osio id="quote" otsikko={p('s4Title')} johdanto={p('s4Subtitle')}>
        <LeadForm />
      </Osio>
      <KuvienTekijat pohja="#E4EDF8" kuvat={[{ nimi: pickLocalized(hero.alt, lang), credit: hero.credit }]} />
    </div>
  );
}
