import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import type { Lang } from '../i18n/translations';
import Section from './Section';
import ImgCredit, { type ImageCredit } from './ImgCredit';
import { isWinterSeason } from '../data/season';
import { sisterHref } from '../lib/sisterHref';

/**
 * Contextual sibling links into the LaplandVibes network for couples planning a
 * Lapland wedding. These are editorial cross-links (NOT monetised affiliate
 * CTAs), so they use rel="noopener" only — never the affiliate `sponsored
 * nofollow` rel. Canonical sibling URLs come from the shared Footer / SITE-MAP.md.
 * Anchors use descriptive KEYWORD text, not bare brand names.
 *
 * Each href is a DEEP page that delivers the card's promise, NOT the sibling
 * homepage (Vesa 2026-07-08). Verified live 200 + matching title:
 *  → laplandstays.com/property-types/ — where the couple + guests will stay
 *  → laplandvisit.com/itineraries/    — planning the wider Lapland trip
 *  → laplandtransport.com/lapland-guide/ — getting everyone to Lapland (flights, transfers)
 *
 * All 12 locales carry native copy (matches the project's i18n bar).
 */
type Card = { href: string; label: string; body: string };

/** One own photograph per card (Vesa 19.9.: "jättää tosi kylmäksi … kuvat voisivat nostaa tämän arvoa").
    July 2026 road trip, masters in D:\_puhelin_staging\kuvat; receipts in public/images/KUVALAHTEET.json. */
const IMAGES: Array<{ src: string; alt: Record<Lang, string>; winter: { src: string; alt: Record<Lang, string>; credit: ImageCredit } }> = [
  { src: '/images/own/kemijarvi-lake-terrace-summer.webp', winter: {
    src: '/images/winter/cabin-lakeside-winter.webp',
    credit: { name: 'Tadeáš Gregor', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Ailakkaj%C3%A4rvi_wilderness_hut.jpg' },
    alt: {
      en: 'A small wooden cabin half-buried in snow on open fell tundra at sunset',
      fi: 'Pieni puinen mökki puoliksi lumen peitossa avotunturissa auringonlaskun aikaan',
      de: 'Eine kleine Holzhütte halb im Schnee auf offener Fjälltundra bei Sonnenuntergang',
      ja: '夕暮れの開けた山の雪原で、半ば雪に埋もれた小さな木の小屋',
      es: 'Una pequeña cabaña de madera medio enterrada en la nieve en la tundra abierta al atardecer',
      'pt-BR': 'Uma pequena cabana de madeira meio enterrada na neve na tundra aberta ao pôr do sol',
      'zh-CN': '日落时分，空旷雪原上半埋于积雪中的小木屋',
      ko: '해질 녘, 탁 트인 설원에 눈에 반쯤 묻힌 작은 나무 오두막',
      fr: 'Un petit chalet en bois à demi enseveli sous la neige sur la toundra, au coucher du soleil',
      it: 'Una piccola baita di legno mezza sepolta dalla neve nella tundra aperta al tramonto',
      nl: 'Een klein houten hutje half bedolven onder de sneeuw op open toendra bij zonsondergang',
      sv: 'En liten trästuga halvt begravd i snö på öppen fjällhed i solnedgången',
    },
  }, alt: {
    en: 'A lakeside terrace with a jetty among birches on Lake Kemijärvi in summer',
    fi: 'Järviterassi ja laituri koivujen keskellä Kemijärven rannalla kesällä',
    de: 'Eine Seeterrasse mit Steg zwischen Birken am Kemijärvi im Sommer',
    ja: '夏のケミヤルヴィ湖畔、白樺に囲まれた桟橋付きのテラス',
    es: 'Una terraza con embarcadero entre abedules junto al lago Kemijärvi en verano',
    'pt-BR': 'Um terraço com píer entre bétulas à beira do lago Kemijärvi no verão',
    'zh-CN': '夏日凯米耶尔维湖畔白桦间带码头的湖景露台',
    ko: '여름 케미야르비 호숫가, 자작나무 사이 선착장이 있는 테라스',
    fr: 'Une terrasse au bord du lac avec un ponton parmi les bouleaux, lac Kemijärvi en été',
    it: 'Una terrazza con pontile tra le betulle sul lago Kemijärvi d’estate',
    nl: 'Een terras met een steiger tussen berken aan het Kemijärvi-meer in de zomer',
    sv: 'En sjöterrass med brygga bland björkar vid Kemijärvi på sommaren',
  } },
  { src: '/images/own/road-to-the-fells-kittila-pyha.webp', winter: {
    src: '/images/winter/road-955-winter-sun.webp',
    // 25.9.2026: the previous winter photo (Finnish national road 21 & Saana, Ala-Kilpisjärvi) was the same
    // Commons file as on laplandtransport (19.9.) and the hub (23.9.), and laplandcarrental shows the same view
    // (-tele, 18.9.). Resized only, not cropped (CC BY-SA 4.0); receipt in public/images/KUVALAHTEET.json.
    credit: { name: 'Kolbkorr', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Road_955_and_the_sun_in_Finland._November_2007.jpg' },
    alt: {
      en: 'A snow-covered road through spruce forest under a low November sun, road 955 south-west of Inari',
      fi: 'Luminen tie kuusimetsän läpi matalan marraskuun auringon alla, maantie 955 Inarin lounaispuolella',
      de: 'Eine verschneite Straße durch Fichtenwald unter tiefer Novembersonne, Straße 955 südwestlich von Inari',
      ja: '11月の低い太陽の下、トウヒの森を抜ける雪の道。イナリ南西の955号線',
      es: 'Una carretera nevada entre abetos bajo el sol rasante de noviembre, la 955 al suroeste de Inari',
      'pt-BR': 'Uma estrada coberta de neve entre abetos sob o sol baixo de novembro, a rodovia 955 a sudoeste de Inari',
      'zh-CN': '十一月低垂的太阳下，穿过云杉林的积雪道路，伊纳里西南的955号公路',
      ko: '11월 낮게 뜬 해 아래 가문비나무 숲을 지나는 눈 덮인 도로, 이나리 남서쪽 955번 도로',
      fr: 'Une route enneigée à travers une forêt d’épicéas sous le soleil bas de novembre, la route 955 au sud-ouest d’Inari',
      it: 'Una strada innevata tra gli abeti rossi sotto il sole basso di novembre, la strada 955 a sud-ovest di Inari',
      nl: 'Een besneeuwde weg door sparrenbos onder de lage novemberzon, weg 955 ten zuidwesten van Inari',
      sv: 'En snötäckt väg genom granskog under den låga novembersolen, väg 955 sydväst om Enare',
    },
  }, alt: {
    en: 'A straight summer road towards the fells between Kittilä and Pyhä',
    fi: 'Suora kesäinen tie kohti tuntureita Kittilän ja Pyhän välillä',
    de: 'Eine gerade Sommerstraße Richtung Fjälls zwischen Kittilä und Pyhä',
    ja: 'キッティラとピュハの間、フェルへまっすぐ続く夏の道',
    es: 'Una carretera recta de verano hacia los fells entre Kittilä y Pyhä',
    'pt-BR': 'Uma estrada reta de verão rumo às montanhas entre Kittilä e Pyhä',
    'zh-CN': '基蒂莱与皮哈之间笔直通向山丘的夏日公路',
    ko: '키틸래와 퓌해 사이, 산으로 곧게 뻗은 여름 도로',
    fr: 'Une route d’été rectiligne vers les fjälls entre Kittilä et Pyhä',
    it: 'Una strada estiva dritta verso i fjäll tra Kittilä e Pyhä',
    nl: 'Een rechte zomerweg richting de fjälls tussen Kittilä en Pyhä',
    sv: 'En rak sommarväg mot fjällen mellan Kittilä och Pyhä',
  } },
  { src: '/images/own/kittila-airport-terminal-summer.webp', winter: {
    src: '/images/winter/airport-terminal-winter.webp',
    credit: { name: 'flightlog', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:EFRO_terminal_20120209_01.jpg', cropped: true },
    alt: {
      en: 'The terminal and snow-covered apron of Rovaniemi Airport on a winter day',
      fi: 'Rovaniemen lentoaseman terminaali ja luminen asemataso talvipäivänä',
      de: 'Terminal und schneebedecktes Vorfeld des Flughafens Rovaniemi an einem Wintertag',
      ja: '冬の日、ロヴァニエミ空港のターミナルと雪に覆われたエプロン',
      es: 'La terminal y la plataforma nevada del aeropuerto de Rovaniemi en un día de invierno',
      'pt-BR': 'O terminal e o pátio coberto de neve do aeroporto de Rovaniemi num dia de inverno',
      'zh-CN': '冬日的罗瓦涅米机场航站楼与积雪的停机坪',
      ko: '겨울날 로바니에미 공항의 터미널과 눈 덮인 주기장',
      fr: 'L’aérogare et l’aire de trafic enneigée de l’aéroport de Rovaniemi un jour d’hiver',
      it: 'Il terminal e il piazzale innevato dell’aeroporto di Rovaniemi in una giornata d’inverno',
      nl: 'De terminal en het besneeuwde platform van Rovaniemi Airport op een winterse dag',
      sv: 'Terminalen och den snötäckta plattan vid Rovaniemi flygplats en vinterdag',
    },
  }, alt: {
    en: 'The terminal building and car park of Kittilä Airport on a summer day',
    fi: 'Kittilän lentoaseman terminaali ja pysäköintialue kesäpäivänä',
    de: 'Terminal und Parkplatz des Flughafens Kittilä an einem Sommertag',
    ja: '夏の日のキッティラ空港ターミナルと駐車場',
    es: 'La terminal y el aparcamiento del aeropuerto de Kittilä un día de verano',
    'pt-BR': 'O terminal e o estacionamento do aeroporto de Kittilä em um dia de verão',
    'zh-CN': '夏日的基蒂莱机场航站楼与停车场',
    ko: '여름날 키틸래 공항 터미널과 주차장',
    fr: 'L’aérogare et le parking de l’aéroport de Kittilä par une journée d’été',
    it: 'Il terminal e il parcheggio dell’aeroporto di Kittilä in un giorno d’estate',
    nl: 'Het terminalgebouw en de parkeerplaats van de luchthaven Kittilä op een zomerdag',
    sv: 'Terminalbyggnaden och parkeringen vid Kittilä flygplats en sommardag',
  } },
];
type Block = { eyebrow: string; title: string; subtitle: string; cards: Card[] };

const COPY: Record<Lang, Block> = {
  en: {
    eyebrow: 'Planning your Lapland wedding',
    title: 'Get everyone there, and somewhere to stay',
    subtitle: 'These guides help when your guests book their trip.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Where your guests can stay', body: 'Cabins, hotels and glass igloos across Lapland.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'What to do in Lapland', body: 'Ideas for the days before and after the wedding.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Getting to Lapland', body: 'Flights, trains and transfers to Rovaniemi, Kittilä and Ivalo.' },
    ],
  },
  fi: {
    eyebrow: 'Lapin-häidesi suunnittelu',
    title: 'Tuo kaikki paikalle ja järjestä majoitus',
    subtitle: 'Näistä oppaista on apua, kun vieraat varaavat matkaa.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Missä vieraat yöpyvät', body: 'Mökkejä, hotelleja ja lasi-igluja eri puolilla Lappia.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'Mitä tehdä Lapissa', body: 'Ideoita päiviin ennen häitä ja niiden jälkeen.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Näin pääset Lappiin', body: 'Lennot, junat ja kyydit Rovaniemelle, Kittilään ja Ivaloon.' },
    ],
  },
  de: {
    eyebrow: 'Ihre Hochzeit in Lappland planen',
    title: 'Alle hinbringen und unterbringen',
    subtitle: 'Diese Ratgeber helfen, wenn Ihre Gäste die Reise buchen.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Wo die Gäste übernachten', body: 'Hütten, Hotels und Glasiglus in ganz Lappland.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'Was man in Lappland unternehmen kann', body: 'Ideen für die Tage vor und nach der Hochzeit.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Anreise nach Lappland', body: 'Flüge, Züge und Transfers nach Rovaniemi, Kittilä und Ivalo.' },
    ],
  },
  ja: {
    eyebrow: 'ラップランドの結婚式を計画する',
    title: '全員を呼び、泊まる場所も用意',
    subtitle: 'ゲストが旅行を予約するときに役立つガイドです。',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'ゲストの宿泊先', body: 'ラップランド各地のコテージ、ホテル、ガラスイグルー。' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'ラップランドでの過ごし方', body: '結婚式の前後の日を楽しむためのアイデア。' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'ラップランドへの行き方', body: 'ロヴァニエミ、キッティラ、イヴァロへの飛行機、列車、送迎。' },
    ],
  },
  es: {
    eyebrow: 'Cómo planear su boda en Laponia',
    title: 'Lleve a todos, y dónde alojarse',
    subtitle: 'Estas guías ayudan cuando los invitados reservan el viaje.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Dónde se alojan los invitados', body: 'Cabañas, hoteles e iglús de cristal en distintos puntos de Laponia.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'Qué hacer en Laponia', body: 'Ideas para los días antes y después de la boda.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Cómo llegar a Laponia', body: 'Vuelos, trenes y traslados a Rovaniemi, Kittilä e Ivalo.' },
    ],
  },
  'pt-BR': {
    eyebrow: 'Planejando seu casamento na Lapônia',
    title: 'Leve todos até lá, e onde se hospedar',
    subtitle: 'Estes guias ajudam quando os convidados reservam a viagem.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Onde os convidados ficam', body: 'Cabanas, hotéis e iglus de vidro em várias partes da Lapônia.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'O que fazer na Lapônia', body: 'Ideias para os dias antes e depois do casamento.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Como chegar à Lapônia', body: 'Voos, trens e transporte para Rovaniemi, Kittilä e Ivalo.' },
    ],
  },
  'zh-CN': {
    eyebrow: '筹备你的拉普兰婚礼',
    title: '让所有人抵达，并安排住宿',
    subtitle: '宾客预订行程时，这些指南能帮上忙。',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: '宾客住在哪里', body: '拉普兰各地的木屋、酒店和玻璃冰屋。' },
      { href: 'https://laplandvisit.com/itineraries/', label: '在拉普兰做什么', body: '为婚礼前后几天准备的活动建议。' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: '如何前往拉普兰', body: '前往罗瓦涅米、基蒂莱和伊瓦洛的航班、火车和接送。' },
    ],
  },
  ko: {
    eyebrow: '라플란드 결혼식 준비하기',
    title: '모두를 데려오고, 머물 곳도 마련하세요',
    subtitle: '하객이 여행을 예약할 때 도움이 되는 가이드입니다.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: '하객이 묵을 곳', body: '라플란드 곳곳의 오두막, 호텔, 글래스 이글루.' },
      { href: 'https://laplandvisit.com/itineraries/', label: '라플란드에서 할 수 있는 것', body: '결혼식 전과 후의 날들을 위한 아이디어.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: '라플란드 가는 법', body: '로바니에미, 키틸래, 이발로로 가는 항공편, 기차, 차편.' },
    ],
  },
  fr: {
    eyebrow: 'Organiser votre mariage en Laponie',
    title: 'Faites venir tout le monde, et où loger',
    subtitle: 'Ces guides sont utiles quand vos invités réservent leur voyage.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Où dorment les invités', body: 'Chalets, hôtels et igloos de verre dans toute la Laponie.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'Que faire en Laponie', body: 'Des idées pour les jours avant et après le mariage.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Se rendre en Laponie', body: 'Vols, trains et transferts vers Rovaniemi, Kittilä et Ivalo.' },
    ],
  },
  it: {
    eyebrow: 'Organizzare il Suo matrimonio in Lapponia',
    title: 'Porti tutti, e dove alloggiare',
    subtitle: 'Queste guide sono utili quando gli invitati prenotano il viaggio.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Dove dormono gli invitati', body: 'Baite, hotel e igloo di vetro in varie zone della Lapponia.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'Cosa fare in Lapponia', body: 'Idee per i giorni prima e dopo le nozze.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Come arrivare in Lapponia', body: 'Voli, treni e trasferimenti per Rovaniemi, Kittilä e Ivalo.' },
    ],
  },
  nl: {
    eyebrow: 'Uw bruiloft in Lapland plannen',
    title: 'Breng iedereen erheen, en een plek om te slapen',
    subtitle: 'Deze gidsen helpen als uw gasten hun reis boeken.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Waar gasten overnachten', body: 'Huisjes, hotels en glazen iglo’s in heel Lapland.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'Wat te doen in Lapland', body: 'Ideeën voor de dagen voor en na de bruiloft.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Naar Lapland reizen', body: 'Vluchten, treinen en vervoer naar Rovaniemi, Kittilä en Ivalo.' },
    ],
  },
  /* sv was a verbatim copy of the English block until 19.9.2026 — found by the reviewer of
     the new alt texts, not by any gate (a Swedish reader saw English here on every visit). */
  sv: {
    eyebrow: 'Planera ert Lapplandsbröllop',
    title: 'Ta dit alla, och någonstans att bo',
    subtitle: 'De här guiderna är till hjälp när gästerna bokar sin resa.',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Var gästerna kan övernatta', body: 'Stugor, hotell och glasigloor på olika håll i Lappland.' },
      { href: 'https://laplandvisit.com/itineraries/', label: 'Vad man kan göra i Lappland', body: 'Idéer för dagarna före och efter bröllopet.' },
      { href: 'https://laplandtransport.com/lapland-guide/', label: 'Så kommer ni till Lappland', body: 'Flyg, tåg och transfer till Rovaniemi, Kittilä och Ivalo.' },
    ],
  },
};

export default function RelatedSites() {
  const { lang } = useLang();
  /* Talvikuva 1.10.–30.4. (Vesa 20.9.2026). Omat heinäkuun kuvat eivät kelpaa talveen. */
  const pic = (i: number): { src: string; alt: Record<Lang, string>; credit?: ImageCredit } =>
    isWinterSeason() ? IMAGES[i].winter : IMAGES[i];
  const t = COPY[lang] ?? COPY.en;

  return (
    <Section eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} className="bg-night-light/30">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%_-_0.625rem)]">
        {t.cards.map((card, i) => (
          <a
            key={card.href}
            href={sisterHref(card.href, lang)}
            target="_blank"
            rel="noopener"
            className="on-card group bg-night-light border border-white/5 hover:border-rose/40 rounded-2xl overflow-hidden flex flex-col transition-all"
          >
            {IMAGES[i] && (
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={pic(i).src}
                  srcSet={`${pic(i).src.replace('.webp', '-600.webp')} 600w, ${pic(i).src} 1200w`}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  alt={pic(i).alt[lang] ?? pic(i).alt.en}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="750"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <ImgCredit credit={pic(i).credit} lang={lang} plain />
              </div>
            )}
            <div className="p-6 flex flex-col flex-1">
            <h3 className="font-heading text-xl text-charcoal tracking-wide leading-snug mb-2 flex items-start gap-1.5 group-hover:text-rose-deep transition-colors">
              {card.label}
              <ArrowUpRight className="w-4 h-4 mt-1 shrink-0 text-rose-deep transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </h3>
            <p className="text-sm text-stone leading-relaxed">{card.body}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
