import PageHero from '../components/PageHero';
import Section from '../components/Section';
import SEO from '../components/SEO';
import { STATIC_META } from '../lib/staticMeta.mjs';
import LeadForm from '../components/LeadForm';
import { useLang } from '../i18n/LangContext';
import L from '../components/L';
import { pickLocalized, type Localized } from '../data/localized';
import CostRangeChart, { type CostRangeRow } from '../components/CostRangeChart';
import { GuestScale, PriceSeasonBand, NightsSplit } from '../components/PriceDrivers';
import { DIAG } from '../data/diagramText';
import { seasonal, type SeasonalImage } from '../data/season';
/**
 * What the parts cost, read 2026-07-29 and re-read 2026-10-19.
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
  en: '19 October 2026', fi: '19.10.2026', de: '19.10.2026', ja: '2026年10月19日', es: '19/10/2026',
  'pt-BR': '19/10/2026', 'zh-CN': '2026年10月19日', ko: '2026년 10월 19일', fr: '19/10/2026',
  it: '19/10/2026', nl: '19-10-2026', sv: '2026-10-19',
};
/** Keeps "1 960" and "490 €" on one line: a thousands space or the space before €/km
 *  becomes a no-break space (seen 19.10.2026: "1" at a line end, "960–2 600 €" on the next). */
const NBSP = String.fromCharCode(0xa0);
const keep = (t: string): string =>
  t.replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`).replace(/(\d) (?=€|km|m²)/g, `$1${NBSP}`).replace(/€ (?=\d)/g, `€${NBSP}`);
const SOURCE_LABEL: Localized<string> = {
  en: 'Source:', fi: 'Lähde:', de: 'Quelle:', ja: '出典：', es: 'Fuente:', 'pt-BR': 'Fonte:', 'zh-CN': '来源：',
  ko: '출처:', fr: 'Source :', it: 'Fonte:', nl: 'Bron:', sv: 'Källa:',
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
      en: '€0 – €250', fi: '0 – 250 €', de: '0 – 250 €', ja: '0〜250ユーロ', es: '0 – 250 €',
      'pt-BR': '€ 0 – € 250', 'zh-CN': '0 – 250 欧元', ko: '0 – 250유로', fr: '0 – 250 €',
      it: '0 – 250 €', nl: '€ 0 – € 250', sv: '0 – 250 €',
    },
    unit: {
      en: 'one-off fee', fi: 'kertamaksu', de: 'einmalige Gebühr', ja: '1回の料金', es: 'tarifa única',
      'pt-BR': 'taxa única', 'zh-CN': '一次性费用', ko: '1회 비용', fr: 'forfait unique',
      it: 'tariffa una tantum', nl: 'eenmalig tarief', sv: 'engångsavgift',
    },
    note: {
      en: 'Free at a DVV office on weekdays 9:00–16:15. Elsewhere during office hours it cost €150 on 19 October 2026.',
      fi: 'Maksuton DVV:n toimistossa arkisin klo 9:00–16:15. Muualla virka-aikana vihkiminen maksoi 150 € 19.10.2026.',
      de: 'Kostenlos im Büro der DVV, montags bis freitags von 9:00 bis 16:15 Uhr. An anderen Orten kostete die Trauung am 19. Oktober 2026 während der Dienstzeit 150 €.',
      ja: 'DVVのオフィスでは、平日9:00〜16:15は無料です。勤務時間内にほかの場所で行う挙式は、2026年10月19日の時点で150ユーロでした。',
      es: 'Gratuita en la oficina del DVV los días laborables de 9:00 a 16:15. En otro lugar, dentro del horario de oficina, la ceremonia costaba 150 € el 19 de octubre de 2026.',
      'pt-BR': 'Gratuita no escritório do DVV em dias úteis, das 9h às 16h15. Em outro lugar, dentro do horário de expediente, a cerimônia custava € 150 em 19 de outubro de 2026.',
      'zh-CN': '工作日9:00–16:15在DVV办公室免费。办公时间内在其他地点举行仪式，2026年10月19日的价格为150欧元。',
      ko: 'DVV 사무소에서는 평일 9:00~16:15에 무료입니다. 근무 시간에 다른 장소에서 하는 결혼식은 2026년 10월 19일 기준 150유로였습니다.',
      fr: 'Gratuite dans un bureau du DVV, en semaine de 9h00 à 16h15. Ailleurs, pendant les heures de bureau, la cérémonie coûtait 150 € le 19 octobre 2026.',
      it: 'Gratuita negli uffici del DVV nei giorni lavorativi dalle 9:00 alle 16:15. Altrove, in orario d’ufficio, la cerimonia costava 150 € il 19 ottobre 2026.',
      nl: 'Gratis op een kantoor van het DVV op werkdagen van 9.00 tot 16.15 uur. Op een andere plek kostte de plechtigheid tijdens kantoortijd € 150 op 19 oktober 2026.',
      sv: 'Gratis på DVV:s kontor på vardagar kl. 9.00–16.15. På annan plats under kontorstid kostade vigseln 150 € den 19 oktober 2026.',
    },
    changes: {
      en: "Outside office hours €250 plus the officiant's travel.",
      fi: 'Virka-ajan ulkopuolella 250 € ja vihkijän matkat.',
      de: 'Außerhalb der Dienstzeit 250 € plus Fahrtkosten des Standesbeamten.',
      ja: '勤務時間外は、250ユーロと司式者の交通費。',
      es: 'Fuera del horario de oficina, 250 € más los viajes del oficiante.',
      'pt-BR': 'Fora do horário de expediente, € 250 mais as viagens do celebrante.',
      'zh-CN': '办公时间以外为250欧元，另加证婚人的交通费。',
      ko: '근무 시간 외에는 250유로에 주례의 이동 비용이 추가됩니다.',
      fr: 'En dehors des heures de bureau, 250 € plus les frais de déplacement de l’officiant.',
      it: 'Fuori dall’orario d’ufficio 250 € più il viaggio del celebrante.',
      nl: 'Buiten kantoortijd € 250 plus de reiskosten van de ambtenaar.',
      sv: 'Utanför kontorstid 250 € plus vigselförrättarens resor.',
    },
    source: { name: 'dvv.fi', url: 'https://dvv.fi/vihkiminen' },
  },
  {
    title: {
      en: 'Photography', fi: 'Valokuvaus', de: 'Fotografie', ja: '写真撮影', es: 'Fotografía',
      'pt-BR': 'Fotografia', 'zh-CN': '摄影', ko: '사진 촬영', fr: 'Photographie',
      it: 'Fotografia', nl: 'Fotografie', sv: 'Fotografering',
    },
    range: {
      en: '€490 – €2 600', fi: '490 – 2 600 €', de: '490 – 2.600 €', ja: '490〜2,600ユーロ',
      es: '490 – 2 600 €', 'pt-BR': '€ 490 – € 2.600', 'zh-CN': '490 – 2,600 欧元',
      ko: '490 – 2,600유로', fr: '490 – 2 600 €', it: '490 – 2.600 €',
      nl: '€ 490 – € 2.600', sv: '490 – 2 600 €',
    },
    unit: {
      en: 'per shoot', fi: 'per kuvaus', de: 'pro Shooting', ja: '撮影1回あたり', es: 'por sesión',
      'pt-BR': 'por ensaio', 'zh-CN': '每次拍摄', ko: '촬영 1회', fr: 'par séance',
      it: 'a servizio', nl: 'per reportage', sv: 'per fotografering',
    },
    note: {
      en: 'Ceremony only €490, portraits €680 and a full day €1,960–2,600.',
      fi: 'Pelkkä vihkiminen 490 €, muotokuvat 680 € ja koko päivä 1 960–2 600 €.',
      de: 'Nur Trauung 490 €, Porträts 680 € und ganzer Tag 1.960–2.600 €.',
      ja: '挙式のみ490ユーロ、ポートレート680ユーロ、丸一日1,960〜2,600ユーロ。',
      es: 'Solo la ceremonia, 490 €. Retratos, 680 €. Día completo, entre 1.960 y 2.600 €.',
      'pt-BR': 'Só a cerimônia, € 490. Retratos, € 680. Dia inteiro, de € 1.960 a € 2.600.',
      'zh-CN': '只拍仪式490欧元，人像680欧元，全天1,960–2,600欧元。',
      ko: '결혼식만 촬영하면 490유로, 인물 사진은 680유로, 하루 종일은 1,960~2,600유로입니다.',
      fr: 'Cérémonie seule 490 €, portraits 680 € et journée entière de 1 960 à 2 600 €.',
      it: 'Solo cerimonia 490 €, ritratti 680 € e giornata intera 1.960–2.600 €.',
      nl: 'Alleen de plechtigheid € 490, portretten € 680 en een hele dag € 1.960–2.600.',
      sv: 'Enbart vigsel 490 €, porträtt 680 € och en hel dag 1 960–2 600 €.',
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
      'pt-BR': 'a partir de € 239', 'zh-CN': '239 欧元起', ko: '239유로부터',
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
      en: '€196 – €201', fi: '196 – 201 €', de: '196 – 201 €', ja: '196〜201ユーロ',
      es: '196 – 201 €', 'pt-BR': '€ 196 – € 201', 'zh-CN': '196 – 201 欧元',
      ko: '196 – 201유로', fr: '196 – 201 €', it: '196 – 201 €',
      nl: '€ 196 – € 201', sv: '196 – 201 €',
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
      en: '€105 – €145', fi: '105 – 145 €', de: '105 – 145 €', ja: '105〜145ユーロ',
      es: '105 – 145 €', 'pt-BR': '€ 105 – € 145', 'zh-CN': '105 – 145 欧元',
      ko: '105 – 145유로', fr: '105 – 145 €', it: '105 – 145 €',
      nl: '€ 105 – € 145', sv: '105 – 145 €',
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
      en: 'The visit costs €75 for ages 4–14. Sled rides run from December to March.',
      fi: 'Vierailu maksaa 4–14-vuotiaalta 75 €. Reellä ajetaan joulukuusta maaliskuuhun.',
      de: 'Für 4- bis 14-Jährige kostet der Besuch 75 €. Schlittenfahrten gibt es von Dezember bis März.',
      ja: '4〜14歳の訪問は75ユーロです。そりに乗れるのは、12月から3月までです。',
      es: 'La visita cuesta 75 € para niños de 4 a 14 años. Los paseos en trineo se hacen de diciembre a marzo.',
      'pt-BR': 'A visita custa € 75 para crianças de 4 a 14 anos. Os passeios de trenó são feitos de dezembro a março.',
      'zh-CN': '4–14岁的参观价格为75欧元。乘雪橇的时间是12月至3月。',
      ko: '방문 요금은 4~14세가 75유로입니다. 썰매는 12월부터 3월까지 탈 수 있습니다.',
      fr: 'La visite coûte 75 € pour les 4 à 14 ans. Les promenades en traîneau ont lieu de décembre à mars.',
      it: 'La visita costa 75 € dai 4 ai 14 anni. I giri in slitta si fanno da dicembre a marzo.',
      nl: 'Voor kinderen van 4–14 jaar kost het bezoek € 75. Sledetochten zijn er van december tot en met maart.',
      sv: 'För 4–14-åringar kostar besöket 75 €. Slädturer körs från december till mars.',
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
  | 'heroEyebrow' | 'heroTitle' | 'heroSubtitle' | 'heroImageAlt'
  | 's1Eyebrow' | 's1Title' | 'exampleDisclaimer'
  | 'elopementCrossRef' | 'elopementCrossRefLink'
  | 'floorNote'
  | 'd1Title' | 'd1Body' | 'd2Title' | 'd2Body' | 'd3Title' | 'd3Body'
  | 'pricesChecked' | 'quoteOnlyTitle' | 'quoteOnlyBody'
  | 'whereMoneyGoes' | 'getQuoteLike'
  | 's2Eyebrow' | 's2Title' | 's2Subtitle'
  | 'changesLabel'
  | 'ctaEyebrow' | 'ctaTitle' | 'ctaBody' | 'ctaButton'
  | 's4Eyebrow' | 's4Title' | 's4Subtitle';

const P: Record<PKey, Localized<string>> = {
  pricesChecked: { en: "Prices were read on the companies' own websites on {d}. Check them from the link before you set your budget.", fi: 'Hinnat on luettu yritysten omilta sivuilta {d}. Tarkista hinta linkistä ennen kuin lasket budjetin.', de: 'Die Preise haben wir am {d} auf den Websites der Unternehmen abgelesen. Prüfen Sie den Preis über den Link, bevor Sie Ihr Budget berechnen.', ja: '料金は{d}に各社の公式サイトで確認しました。予算を立てる前に、リンク先で料金を確かめてください。', es: 'Los precios se consultaron en las webs de las propias empresas el {d}. Comprueben el precio en el enlace antes de calcular su presupuesto.', 'pt-BR': 'Os preços foram consultados nos sites das próprias empresas em {d}. Confiram o preço no link antes de calcular o orçamento.', 'zh-CN': '价格于{d}查自各公司官网。做预算之前，请通过链接核对价格。', ko: '{d}에 각 업체의 사이트에서 확인한 가격입니다. 예산을 계산하기 전에 링크에서 가격을 확인하세요.', fr: 'Les prix ont été relevés le {d} sur les sites des entreprises. Vérifiez le prix avec le lien avant de calculer votre budget.', it: 'Abbiamo letto i prezzi sui siti delle aziende il {d}. Controllate il prezzo dal link prima di calcolare il budget.', nl: 'De prijzen zijn op {d} overgenomen van de websites van de bedrijven zelf. Controleer de prijs via de link voordat u uw budget berekent.', sv: 'Priserna är hämtade från företagens egna webbplatser {d}. Kontrollera priset via länken innan ni räknar på budgeten.' },
  quoteOnlyTitle: { en: 'You need a quote for these', fi: 'Näistä pitää pyytää tarjous', de: 'Dafür müssen Sie ein Angebot anfordern', ja: '見積もりが必要なもの', es: 'Para esto hay que pedir presupuesto', 'pt-BR': 'Para estes itens é preciso pedir orçamento', 'zh-CN': '这些需要询价', ko: '견적을 요청해야 하는 항목', fr: 'Pour cela, il faut demander un devis', it: 'Per questi va chiesto un preventivo', nl: 'Hiervoor moet u een offerte aanvragen', sv: 'För de här måste ni begära offert' },
  quoteOnlyBody: { en: 'We found no published price for these. Ask the venue or planner directly.', fi: 'Näille emme löytäneet hintaa netistä. Kysykää ne suoraan hääpaikasta tai suunnittelijalta.', de: 'Dafür haben wir im Internet keinen Preis gefunden. Fragen Sie direkt am Hochzeitsort oder bei der Hochzeitsplanung.', ja: 'インターネットでは料金が見つかりませんでした。会場かプランナーに直接聞いてください。', es: 'No encontramos estos precios en internet. Pregunten directamente al lugar de la boda o al organizador.', 'pt-BR': 'Não encontramos esses preços na internet. Perguntem direto ao local de casamento ou ao organizador.', 'zh-CN': '我们在网上没有找到这些项目的价格。请直接询问婚礼场地或策划师。', ko: '이 항목은 온라인에서 가격을 찾지 못했습니다. 결혼식 장소나 플래너에게 직접 물어보세요.', fr: 'Nous n’avons pas trouvé de prix en ligne pour ces points. Demandez-les directement au lieu de mariage ou à l’organisateur.', it: 'Per questi non abbiamo trovato un prezzo online. Chiedetelo direttamente alla location o all’organizzatore.', nl: 'Hiervoor vonden we geen prijs op internet. Vraag het rechtstreeks aan de trouwlocatie of de weddingplanner.', sv: 'För de här hittade vi inget pris på nätet. Fråga direkt hos bröllopsplatsen eller planeraren.' },

  floorNote: { en: 'What raises the price', fi: 'Mikä nostaa hintaa', de: 'Was den Preis erhöht', ja: '料金が上がる理由', es: 'Qué sube el precio', 'pt-BR': 'O que aumenta o preço', 'zh-CN': '哪些因素会抬高价格', ko: '가격을 올리는 요인', fr: 'Ce qui fait monter le prix', it: 'Cosa fa salire il prezzo', nl: 'Wat de prijs verhoogt', sv: 'Vad som höjer priset' },
  d1Title: { en: 'Number of guests', fi: 'Vieraiden määrä', de: 'Zahl der Gäste', ja: 'ゲストの人数', es: 'Número de invitados', 'pt-BR': 'Número de convidados', 'zh-CN': '宾客人数', ko: '하객 수', fr: 'Nombre d’invités', it: 'Numero di ospiti', nl: 'Aantal gasten', sv: 'Antal gäster' },
  d1Body: { en: 'Every guest needs food, transport and a room. This affects the price most.', fi: 'Jokainen vieras tarvitsee ruoan, kyydin ja huoneen. Tämä vaikuttaa hintaan eniten.', de: 'Jeder Gast braucht Essen, Transport und ein Zimmer. Das beeinflusst den Preis am meisten.', ja: 'ゲスト全員に、食事、送迎、部屋が必要です。料金に一番影響するのはこれです。', es: 'Cada invitado necesita comida, transporte y habitación. Es lo que más influye en el precio.', 'pt-BR': 'Cada convidado precisa de comida, transporte e quarto. É o que mais influencia o preço.', 'zh-CN': '每位宾客都需要餐食、接送和房间。这对价格影响最大。', ko: '하객마다 식사, 교통편, 객실이 필요합니다. 가격에 가장 큰 영향을 줍니다.', fr: 'Chaque invité a besoin de repas, de transport et d’une chambre. C’est ce qui pèse le plus sur le prix.', it: 'Ogni invitato ha bisogno di cibo, trasporto e camera. È quello che incide di più sul prezzo.', nl: 'Elke gast heeft eten, vervoer en een kamer nodig. Dit heeft de meeste invloed op de prijs.', sv: 'Varje gäst behöver mat, transport och rum. Det här påverkar priset mest.' },
  d2Title: { en: 'Time of year', fi: 'Aika', de: 'Zeitpunkt', ja: '時期', es: 'Época', 'pt-BR': 'Época', 'zh-CN': '时间', ko: '시기', fr: 'La période', it: 'Periodo', nl: 'Periode', sv: 'Tidpunkten' },
  d2Body: { en: 'December to March is the most expensive. In spring and autumn rooms are often cheaper.', fi: 'Joulukuusta maaliskuuhun on kalleinta. Keväällä ja syksyllä majoitus on usein halvempaa.', de: 'Von Dezember bis März ist es am teuersten. Im Frühling und Herbst sind Unterkünfte oft günstiger.', ja: '12月から3月までが一番高い時期です。春と秋は、宿泊が安くなることが多いです。', es: 'De diciembre a marzo es la época más cara. En primavera y otoño el alojamiento suele ser más barato.', 'pt-BR': 'De dezembro a março é a época mais cara. Na primavera e no outono a hospedagem muitas vezes é mais barata.', 'zh-CN': '12月至3月最贵。春天和秋天的住宿往往更便宜。', ko: '12월부터 3월까지가 가장 비쌉니다. 봄과 가을에는 숙박비가 더 저렴한 경우가 많습니다.', fr: 'De décembre à mars, c’est le plus cher. Au printemps et en automne, l’hébergement est souvent moins cher.', it: 'Il periodo da dicembre a marzo è il più caro. In primavera e in autunno l’alloggio costa spesso meno.', nl: 'Van december tot en met maart is het duurst. In het voorjaar en het najaar is verblijf vaak goedkoper.', sv: 'December till mars är dyrast. På våren och hösten är boendet ofta billigare.' },
  d3Title: { en: 'Nights and programme', fi: 'Yöt ja ohjelma', de: 'Nächte und Programm', ja: '宿泊数とプログラム', es: 'Noches y programa', 'pt-BR': 'Noites e programação', 'zh-CN': '住宿天数与活动安排', ko: '숙박과 프로그램', fr: 'Nuits et programme', it: 'Notti e programma', nl: 'Nachten en programma', sv: 'Nätter och program' },
  d3Body: { en: 'One night in a glass igloo and the rest in a cabin costs less than every night in an igloo. Tours are priced per person.', fi: 'Yksi yö lasi-iglussa ja muut mökissä on halvempi kuin kaikki yöt iglussa. Retket maksetaan henkeä kohti.', de: 'Eine Nacht im Glasiglu und die übrigen in einer Hütte sind günstiger als alle Nächte im Iglu. Ausflüge werden pro Person bezahlt.', ja: 'ガラスイグルーに一泊し、残りをコテージにすると、全泊イグルーより安くなります。ツアーの料金は一人あたりです。', es: 'Una noche en un iglú de cristal y las demás en una cabaña sale más barato que todas las noches en un iglú. Las excursiones se pagan por persona.', 'pt-BR': 'Uma noite em um iglu de vidro e as outras em uma cabana sai mais barato do que todas as noites em um iglu. Os passeios são cobrados por pessoa.', 'zh-CN': '一晚住玻璃冰屋，其余住木屋，比每晚都住冰屋便宜。活动行程按人收费。', ko: '하룻밤만 글래스 이글루에서 묵고 나머지는 오두막에서 묵으면, 모든 밤을 이글루에서 보내는 것보다 저렴합니다. 투어 요금은 사람 수대로 냅니다.', fr: 'Une nuit en igloo de verre et les autres en chalet coûtent moins cher que toutes les nuits en igloo. Les excursions se paient par personne.', it: 'Una notte in igloo di vetro e le altre in baita costano meno di tutte le notti in igloo. Le escursioni si pagano a persona.', nl: 'Eén nacht in een glazen iglo en de rest in een huisje is goedkoper dan alle nachten in een iglo. Excursies betaalt u per persoon.', sv: 'En natt i glasigloo och resten i stuga är billigare än alla nätter i igloo. Utflykter betalas per person.' },
  heroEyebrow: {
    en: 'Pricing', fi: 'Hinta-arviot', de: 'Preise', ja: '費用',
    es: 'Precios', 'pt-BR': 'Preços', 'zh-CN': '价格', ko: '가격',
    fr: 'Tarifs', it: 'Prezzi', nl: 'Prijzen', sv: 'Priser',
  },
  heroTitle: {
    en: 'What a Lapland wedding costs',
    fi: 'Mitä häät Lapissa maksavat',
    de: 'Was eine Hochzeit in Lappland kostet',
    ja: 'ラップランドの結婚式の費用',
    es: 'Cuánto cuesta una boda en Laponia',
    'pt-BR': 'Quanto custa um casamento na Lapônia',
    'zh-CN': '在拉普兰办婚礼要花多少钱',
    ko: '라플란드 결혼식 비용',
    fr: 'Ce que coûte un mariage en Laponie',
    it: 'Quanto costa un matrimonio in Lapponia',
    nl: 'Wat een bruiloft in Lapland kost', sv: 'Vad ett bröllop i Lappland kostar',
  },
  heroSubtitle: { en: 'You see the prices companies publish and what raises the total.', fi: 'Näette yritysten julkaisemat hinnat ja sen, mikä nostaa summaa.', de: 'Sie sehen die Preise, die Unternehmen veröffentlichen, und was die Summe erhöht.', ja: '各社が公開している料金と、合計が上がる理由がわかります。', es: 'Ven los precios que publican las empresas y qué sube el total.', 'pt-BR': 'Vocês veem os preços publicados pelas empresas e o que aumenta o total.', 'zh-CN': '你们可以看到各公司公布的价格，以及哪些因素会抬高总价。', ko: '업체가 공개한 가격과 금액을 올리는 요인을 볼 수 있습니다.', fr: 'Vous voyez les prix publiés par les entreprises et ce qui fait monter le total.', it: 'Vedete i prezzi pubblicati dalle aziende e che cosa fa salire il totale.', nl: 'U ziet de prijzen die bedrijven publiceren en wat het bedrag verhoogt.', sv: 'Ni ser de priser som företagen har publicerat och vad som höjer summan.' },
  heroImageAlt: {
    en: 'The Luiro river at Savukoski on a summer night, from the air',
    fi: 'Luirojoki Savukoskella kesäyönä ilmasta kuvattuna',
    de: 'Der Fluss Luiro bei Savukoski in einer Sommernacht aus der Luft',
    ja: '夏の夜、空から見たサヴコスキのルイロ川',
    es: 'El río Luiro en Savukoski en una noche de verano, desde el aire',
    'pt-BR': 'O rio Luiro em Savukoski numa noite de verão, visto do ar',
    'zh-CN': '夏夜空中俯瞰萨武科斯基的卢伊罗河',
    ko: '여름밤 하늘에서 본 사부코스키의 루이로강',
    fr: 'La rivière Luiro à Savukoski par une nuit d’été, vue du ciel',
    it: 'Il fiume Luiro a Savukoski in una notte d’estate, dall’alto',
    nl: 'De rivier Luiro bij Savukoski op een zomernacht, vanuit de lucht',
    sv: 'Älven Luiro vid Savukoski en sommarnatt, från luften',
  },
  s1Eyebrow: { en: 'What moves the total', fi: 'Mikä summaa liikuttaa', de: 'Wovon die Summe abhängt', ja: '総額を左右するもの', es: 'De qué depende el total', 'pt-BR': 'Do que depende o total', 'zh-CN': '影响总额的因素', ko: '총액을 좌우하는 요소', fr: 'Ce qui fait varier le total', it: 'Cosa fa variare il totale', nl: 'Waar het totaal van afhangt', sv: 'Vad summan beror på' },
  s1Title: { en: 'Three choices decide the most', fi: 'Kolme valintaa ratkaisee eniten', de: 'Drei Entscheidungen wiegen am schwersten', ja: '金額を大きく左右する三つの選択', es: 'Tres decisiones pesan más que el resto', 'pt-BR': 'Três escolhas pesam mais do que o resto', 'zh-CN': '三项选择影响最大', ko: '가장 크게 좌우하는 세 가지 선택', fr: 'Trois choix pèsent plus que tout le reste', it: 'Tre scelte pesano più di tutto il resto', nl: 'Drie keuzes wegen het zwaarst', sv: 'Tre val avgör mest' },
  whereMoneyGoes: {
    en: 'Where the money goes', fi: 'Mihin raha kuluu', de: 'Wohin das Geld fließt',
    ja: 'お金の使い道', es: 'Adónde va el dinero', 'pt-BR': 'Para onde vai o dinheiro',
    'zh-CN': '钱花在哪里', ko: '돈이 어디에 쓰이는가', fr: 'Où va l’argent',
    it: 'Dove va il denaro', nl: 'Waar het geld naartoe gaat', sv: 'Vart pengarna går',
  },
  exampleDisclaimer: { en: 'The number of guests, the time of year and the number of nights affect the price most.', fi: 'Vieraiden määrä, vuodenaika ja öiden määrä vaikuttavat hintaan eniten.', de: 'Die Zahl der Gäste, die Jahreszeit und die Zahl der Nächte beeinflussen den Preis am meisten.', ja: '料金に一番影響するのは、ゲストの人数、季節、宿泊数です。', es: 'El número de invitados, la época del año y el número de noches son lo que más influye en el precio.', 'pt-BR': 'O número de convidados, a época do ano e o número de noites são o que mais influencia o preço.', 'zh-CN': '宾客人数、季节和住宿晚数对价格影响最大。', ko: '하객 수, 계절, 숙박 일수가 가격에 가장 큰 영향을 줍니다.', fr: 'Le nombre d’invités, la saison et le nombre de nuits pèsent le plus sur le prix.', it: 'Il numero di invitati, il periodo dell’anno e il numero di notti sono ciò che incide di più sul prezzo.', nl: 'Het aantal gasten, het seizoen en het aantal nachten hebben de meeste invloed op de prijs.', sv: 'Antalet gäster, årstiden och antalet nätter påverkar priset mest.' },
  /* The floor and the elopement price measure two different products. Until
     2026-08-31 this page said "from EUR 5,000" while the elopement page said
     "from EUR 1,600", and a reader met two contradictory promises with nothing
     tying them together. Each page now names the other. */
  elopementCrossRef: { en: 'If you marry without guests, a package cost from about €1,600 in October 2026.', fi: 'Jos menette naimisiin kahdestaan, paketti maksoi lokakuussa 2026 alkaen noin 1 600 €.', de: 'Für eine Hochzeit zu zweit kostete ein Paket im Oktober 2026 ab etwa 1.600 €.', ja: '二人だけで結婚する場合、パッケージは2026年10月の時点で約1,600ユーロからでした。', es: 'Para una boda a solas, un paquete costaba desde unos 1.600 € en octubre de 2026.', 'pt-BR': 'Para um casamento a dois, um pacote custava a partir de cerca de € 1.600 em outubro de 2026.', 'zh-CN': '如果只办二人婚礼，2026年10月的套餐价格约为1,600欧元起。', ko: '둘이서만 결혼하는 경우 패키지는 2026년 10월 기준 약 1,600유로부터였습니다.', fr: 'Pour un mariage à deux, un forfait coûtait à partir d’environ 1 600 € en octobre 2026.', it: 'Se vi sposate in due, un pacchetto costava da circa 1.600 € a ottobre 2026.', nl: 'Een pakket om met z’n tweeën te trouwen kostte in oktober 2026 vanaf ongeveer € 1.600.', sv: 'Ett paket för bröllop på tu man hand kostade i oktober 2026 från ungefär 1 600 €.' },
  elopementCrossRefLink: { en: 'Read about weddings for two', fi: 'Lue häistä kahdestaan', de: 'Mehr zur Hochzeit zu zweit', ja: '二人だけの結婚式について読む', es: 'Leer sobre bodas a solas', 'pt-BR': 'Ler sobre casamentos a dois', 'zh-CN': '了解二人婚礼', ko: '둘만의 결혼식 알아보기', fr: 'En savoir plus sur le mariage à deux', it: 'Leggi dei matrimoni in due', nl: 'Lees over trouwen met z’n tweeën', sv: 'Läs om bröllop på tu man hand' },
  getQuoteLike: {
    en: 'Get a quote for a wedding like this',
    fi: 'Pyydä tarjous tällaisille häille',
    de: 'Angebot für eine solche Hochzeit anfordern',
    ja: 'このような結婚式の見積もりを依頼',
    es: 'Solicite un presupuesto para una boda así',
    'pt-BR': 'Peça um orçamento para um casamento como este',
    'zh-CN': '获取类似婚礼的报价',
    ko: '이런 결혼식 견적 받기',
    fr: 'Demander un devis pour un mariage comme celui-ci',
    it: 'Richieda un preventivo per un matrimonio come questo',
    nl: 'Vraag een offerte aan voor zo’n bruiloft', sv: 'Begär offert för ett bröllop som detta',
  },
  s2Eyebrow: {
    en: 'Individual costs', fi: 'Yksittäiset kustannukset', de: 'Einzelkosten',
    ja: '個別の費用', es: 'Costos individuales', 'pt-BR': 'Custos individuais',
    'zh-CN': '单项费用', ko: '개별 비용', fr: 'Coûts individuels',
    it: 'Costi singoli', nl: 'Afzonderlijke kosten', sv: 'Enskilda kostnader',
  },
  s2Title: {
    en: 'What goes into the price', fi: 'Mistä häiden hinta koostuu',
    de: 'Was den Preis ausmacht', ja: '価格の内訳',
    es: 'Qué compone el precio', 'pt-BR': 'O que compõe o preço',
    'zh-CN': '价格由哪些部分组成', ko: '가격을 구성하는 항목',
    fr: 'Ce qui compose le prix', it: 'Cosa compone il prezzo',
    nl: 'Waaruit de prijs bestaat', sv: 'Vad som ingår i priset',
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
  ctaEyebrow: {
    en: 'When you know your budget', fi: 'Kun budjetti on selvillä',
    de: 'Wenn Sie Ihr Budget kennen', ja: '予算が決まったら',
    es: 'Cuando conoce su presupuesto', 'pt-BR': 'Quando você já sabe seu orçamento',
    'zh-CN': '当你确定了预算', ko: '예산이 정해졌다면',
    fr: 'Quand vous connaissez votre budget', it: 'Quando conosce il Suo budget',
    nl: 'Als u uw budget kent', sv: 'När du vet din budget',
  },
  ctaTitle: {
    en: 'Tell us your plans',
    fi: 'Kertokaa toiveenne',
    de: 'Nennen Sie uns Ihre Wünsche',
    ja: 'ご希望をお聞かせください',
    es: 'Cuéntennos sus deseos',
    'pt-BR': 'Contem o que vocês desejam',
    'zh-CN': '说说你们的想法',
    ko: '원하는 것을 알려 주세요',
    fr: 'Dites-nous vos souhaits',
    it: 'Raccontateci i vostri desideri',
    nl: 'Vertel ons uw wensen', sv: 'Berätta om era önskemål',
  },
  ctaBody: {
    en: 'We tell you which venues fit your budget and where to ask for a quote. It is free.',
    fi: 'Kerromme, mitkä paikat sopivat budjettiinne ja mistä kannattaa pyytää tarjous. Se on ilmaista.',
    de: 'Wir sagen Ihnen, welche Orte zu Ihrem Budget passen und wo es sich lohnt, ein Angebot anzufordern. Das ist kostenlos.',
    ja: '予算に合う会場と、見積もりを頼むとよいところをお伝えします。無料です。',
    es: 'Les decimos qué lugares encajan en su presupuesto y a quién conviene pedir una oferta. Es gratis.',
    'pt-BR': 'Dizemos quais locais cabem no seu orçamento e onde vale a pena pedir uma proposta. É grátis.',
    'zh-CN': '我们会告诉你们哪些场地符合预算，以及适合向谁询价。这是免费的。',
    ko: '예산에 맞는 장소와 견적을 요청해 볼 만한 곳을 알려 드립니다. 무료입니다.',
    fr: 'Nous vous disons quels lieux conviennent à votre budget et où demander un devis. C’est gratuit.',
    it: 'Vi diciamo quali luoghi sono adatti al vostro budget e a chi conviene chiedere un preventivo. È gratuito.',
    nl: 'We vertellen welke locaties bij uw budget passen en waar u het best een offerte kunt aanvragen. Het is gratis.', sv: 'Vi berättar vilka platser som passar er budget och var det är bra att begära offert. Det är gratis.',
  },
  ctaButton: {
    en: 'Fill in the form', fi: 'Täyttäkää lomake',
    de: 'Formular ausfüllen', ja: 'フォームに記入',
    es: 'Rellenar el formulario', 'pt-BR': 'Preencher o formulário',
    'zh-CN': '填写表单', ko: '양식 작성하기',
    fr: 'Remplir le formulaire', it: 'Compila il modulo',
    nl: 'Formulier invullen', sv: 'Fyll i formuläret',
  },
  s4Eyebrow: {
    en: 'Direct contact', fi: 'Suora kontakti', de: 'Direkter Kontakt',
    ja: '直接のお問い合わせ', es: 'Contacto directo', 'pt-BR': 'Contato direto',
    'zh-CN': '直接联系', ko: '직접 문의', fr: 'Contact direct',
    it: 'Contatto diretto', nl: 'Direct contact', sv: 'Direktkontakt',
  },
  s4Title: {
    en: 'Or fill in the form right here', fi: 'Tai täytä lomake nyt',
    de: 'Oder füllen Sie das Formular direkt hier aus', ja: 'またはこちらでフォームに記入',
    es: 'O rellene el formulario aquí mismo', 'pt-BR': 'Ou preencha o formulário aqui mesmo',
    'zh-CN': '或在此直接填写表单', ko: '또는 여기에서 바로 양식을 작성하세요',
    fr: 'Ou remplissez le formulaire ici même', it: 'Oppure compili il modulo qui',
    nl: 'Of vul het formulier hier direct in', sv: 'Eller fyll i formuläret här',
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

const HERO_SUMMER: SeasonalImage = {
  src: '/images/heroes/savukoski-luirojoki-rasanen.jpg',
  avifSrcSet: '/images/heroes/savukoski-luirojoki-rasanen-800.avif 800w, /images/heroes/savukoski-luirojoki-rasanen-1200.avif 1200w',
  webpSrcSet: '/images/heroes/savukoski-luirojoki-rasanen-800.webp 800w, /images/heroes/savukoski-luirojoki-rasanen-1200.webp 1200w',
  credit: { name: 'Simo Räsänen', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Luiro_river_at_Tanhua_in_Savukoski,_Lapland,_Finland,_2021_June.jpg' },
  alt: P.heroImageAlt,
};
const HERO_WINTER: SeasonalImage = {
  src: '/images/heroes/pallastunturi-panorama-winter.jpg',
  /* Panoraama rajaamatta (CC BY-SA: vain pienennys, 25.9.2026). object-cover skaalaa korkeuden
     mukaan, joten piirretty leveys ≈ heron korkeus (compact: 68vh) × kuvasuhde. */
  avifSrcSet: '/images/heroes/pallastunturi-panorama-winter-1200.avif 1200w, /images/heroes/pallastunturi-panorama-winter-2400.avif 2400w, /images/heroes/pallastunturi-panorama-winter.avif 4832w',
  webpSrcSet: '/images/heroes/pallastunturi-panorama-winter-1200.webp 1200w, /images/heroes/pallastunturi-panorama-winter-2400.webp 2400w, /images/heroes/pallastunturi-panorama-winter.webp 4832w',
  sizes: '(min-aspect-ratio: 254/100) 100vw, 254vh',
  credit: { name: 'RicHard-59', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Pallas_from_north_30032017.jpg' },
  alt: {
    en: 'The snow-covered summits of the Pallastunturi fells beyond a boreal forest in winter',
    fi: 'Pallastunturin lumiset laet havumetsän takana talvella',
    de: 'Die verschneiten Gipfel der Pallastunturi-Fjälls hinter einem Nadelwald im Winter',
    ja: '冬、針葉樹林の向こうに連なるパッラストゥントゥリの雪の峰々',
    es: 'Las cumbres nevadas de los fells Pallastunturi tras un bosque boreal en invierno',
    'pt-BR': 'Os cumes nevados dos montes de Pallastunturi além da floresta boreal no inverno',
    'zh-CN': '冬季，针叶林之外白雪覆盖的帕拉斯山群峰',
    ko: '겨울, 침엽수림 너머 눈 덮인 팔라스툰투리 산마루',
    fr: 'Les sommets enneigés des fjälls de Pallastunturi derrière une forêt boréale en hiver',
    it: 'Le cime innevate dei fjäll di Pallastunturi oltre la foresta boreale d’inverno',
    nl: 'De besneeuwde toppen van de Pallastunturi-fjälls achter een naaldbos in de winter',
    sv: 'Pallastunturis snötäckta toppar bortom barrskogen på vintern',
  },
};

export default function Pricing() {
  const hero = seasonal(HERO_WINTER, HERO_SUMMER);
  const { lang } = useLang();
  const p = (k: PKey) => pickLocalized(P[k], lang);

  return (
    <>
      <SEO
        title={STATIC_META['/pricing'][lang].title}
        description={STATIC_META['/pricing'][lang].description}
        path="/pricing"
      />
      <PageHero
        compact
        eyebrow={p('heroEyebrow')}
        title={p('heroTitle')}
        subtitle={p('heroSubtitle')}
        image={hero.src}
        avifSrcSet={hero.avifSrcSet}
        webpSrcSet={hero.webpSrcSet}
        sizes={hero.sizes ?? '100vw'}
        objectPosition={hero.objectPosition}
        credit={hero.credit}
        lang={lang}
        imageAlt={pickLocalized(hero.alt, lang)}
      />

      <Section
        eyebrow={p('s1Eyebrow')}
        title={p('s1Title')}
        subtitle={p('exampleDisclaimer')}
      >
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {/* Vesa 19.9.2026: "eikö tähän voisi tehdä ihan havainnekuvia, jotain mikä selkeyttäisi?"
              — and, an hour later, that the separate dark boxes were hard to read. Each card now
              ends with a diagram drawn from its own sentence, on the same ivory, so text and
              picture read as one unit. */}
          {([['d1Title', 'd1Body', GuestScale], ['d2Title', 'd2Body', PriceSeasonBand], ['d3Title', 'd3Body', NightsSplit]] as const).map(
            ([tk, bk, Diagram]) => (
              <div key={tk} className="bg-night-light/60 border border-white/5 rounded-2xl p-6 sm:p-7 flex flex-col">
                <p className="text-xs uppercase tracking-[0.2em] text-aurora-pink font-semibold mb-2.5">
                  {p(tk)}
                </p>
                <p className="text-sm text-gray-300 leading-[1.7]">{p(bk)}</p>
                <div className="mt-5 pt-5 border-t" style={{ borderColor: 'rgba(31,22,18,0.12)' }}>
                  <Diagram lang={lang} />
                </div>
              </div>
            ),
          )}
        </div>
        <p className="text-sm text-gray-400 leading-[1.7] max-w-3xl mx-auto mt-8 text-center max-lg:w-fit max-lg:text-left">
          {p('elopementCrossRef')}{' '}
          <L to="/wedding-types/elopement" className="text-rose underline underline-offset-4">
            {p('elopementCrossRefLink')}
          </L>
        </p>
      </Section>

      <Section
        className="bg-night-light/30"
        eyebrow={p('s2Eyebrow')}
        title={p('s2Title')}
        subtitle={p('s2Subtitle')}
      >
        {/* Vesa 19.10.2026: "todella alaarvoinen eikä millään tavalla tyylikäs osio". The rows were
            one long ivory box of 13 px text with pink inline labels. Now one card per cost: the price
            and its unit large, then what it includes, what moves it and where the figure was read.
            Flex-wrap so the last row's cards are centred, not stretched (5 cards = 3 + 2). */}
        <div className="flex flex-wrap justify-center gap-5 max-w-6xl mx-auto">
          {breakdown.map((b) => (
            <article
              key={b.title.en}
              className="flex flex-col w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] bg-night-light border border-line-light rounded-2xl p-6 sm:p-7"
            >
              <h3 className="font-heading text-2xl tracking-wide leading-tight [text-wrap:balance]" style={{ color: '#1F1612' }}>
                {pickLocalized(b.title, lang)}
              </h3>
              <p className="mt-4 font-heading text-[40px] leading-none tracking-wide whitespace-nowrap" style={{ color: 'var(--color-rose-ink)' }}>
                {pickLocalized(b.range, lang)}
              </p>
              <p className="mt-1.5 text-sm" style={{ color: '#5A4F48' }}>{pickLocalized(b.unit, lang)}</p>
              {b.note && (
                <p className="mt-5 text-base leading-[1.65]" style={{ color: '#1F1612' }}>{keep(pickLocalized(b.note, lang))}</p>
              )}
              {b.changes && (
                <div className="mt-5 pt-4 border-t" style={{ borderColor: 'rgba(31,22,18,0.12)' }}>
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-1.5" style={{ color: 'var(--color-rose-ink)' }}>
                    {p('changesLabel')}
                  </p>
                  <p className="text-base leading-[1.65]" style={{ color: '#5A4F48' }}>{keep(pickLocalized(b.changes, lang))}</p>
                </div>
              )}
              {/* The source is the point: a price with no way back to where it was read is
                  indistinguishable from one we made up. A citation, not a call to action. */}
              <p className="mt-auto pt-5 text-sm" style={{ color: '#5A4F48' }}>
                {pickLocalized(SOURCE_LABEL, lang)}{' '}
                <a href={b.source.url} target="_blank" rel="nofollow noopener" className="underline underline-offset-2" style={{ color: 'var(--color-rose-ink)' }}>
                  {b.source.name}
                </a>
              </p>
            </article>
          ))}
        </div>

        <p className="max-w-3xl mx-auto text-center max-lg:w-fit max-lg:text-left text-base leading-relaxed text-gray-400 mt-6 [text-wrap:pretty]">
          {p('pricesChecked').replace('{d}', PRICE_VERIFIED_DISPLAY[lang])}
        </p>

        <CostRangeChart
          title={pickLocalized(DIAG.rangeTitle, lang)}
          rows={breakdown.flatMap((b): CostRangeRow[] => {
            const r = parseRange(b.range.en);
            return r ? [{ label: pickLocalized(b.title, lang), min: r.min, max: r.max, rangeText: pickLocalized(b.range, lang) }] : [];
          })}
        />

        {/* Deliberately visible: which lines a couple cannot look up anywhere. */}
        <div className="max-w-3xl mx-auto mt-10">
          <p className="text-xs uppercase tracking-[0.2em] text-aurora-pink font-semibold mb-3 text-center">
            {p('quoteOnlyTitle')}
          </p>
          <p className="text-sm text-gray-300 leading-[1.7] text-center max-lg:mx-auto max-lg:w-fit max-lg:text-left mb-5">{p('quoteOnlyBody')}</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {quotationOnly.map((q) => (
              <li
                key={q.en}
                className="text-[13px] font-medium px-3.5 py-1.5 rounded-full bg-night-light border border-rose/30 text-night"
              >
                {pickLocalized(q, lang)}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-gradient-to-br from-aurora-purple/15 via-rose/15 to-aurora-pink/15">
        <div className="max-w-3xl mx-auto bg-night-light/70 border border-rose/30 rounded-3xl p-8 sm:p-10 text-center">
          <p className="uppercase tracking-[0.25em] text-[11px] sm:text-xs text-aurora-pink font-semibold mb-3">
            {p('ctaEyebrow')}
          </p>
          <h3 className="font-heading text-2xl sm:text-3xl text-white tracking-wide mb-3 leading-tight">
            {p('ctaTitle')}
          </h3>
          <p className="text-base text-gray-300 leading-relaxed mb-6 max-w-xl mx-auto max-lg:w-fit max-lg:text-left">
            {p('ctaBody')}
          </p>
          <a
            href="#quote"
            data-umami-event="cta_quote_pricing"
            className="inline-flex items-center px-7 py-3.5 bg-rose hover:bg-pink text-white font-semibold rounded-full shadow-lg shadow-rose/30 transition-colors"
          >
            {p('ctaButton')} ↓
          </a>
        </div>
      </Section>

      <Section
        id="quote"
        eyebrow={p('s4Eyebrow')}
        title={p('s4Title')}
        subtitle={p('s4Subtitle')}
      >
        <LeadForm />
      </Section>
    </>
  );
}
