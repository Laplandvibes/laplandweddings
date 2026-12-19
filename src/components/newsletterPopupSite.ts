import type { NewsletterPopupLetter } from '../shared/NewsletterPopup';

/**
 * laplandweddings.fi: uutiskirjeikkunan oma kirje (Vesa 19.12.2026). Asettelu, otsikko ja aloitusvirke ovat verkoston yhteiset
 * (shared/NewsletterPopup.tsx), mutta lause, aiheet ja kuvat ovat tämän sivuston omat: tunturihäät, pienet häät ja juhlapaikat.
 * Lause on sama, jonka ikkuna kertoi jo ennen uutta ulkoasua. Kuvat: public/kirje/aihe-1…3.webp, rajattu sivuston omista kuvista type-vow-renewal, type-snow-chapel ja wilderness-hotel-juutua.
 * 🔴 Ei hälytyksiä, ei lähetystahtia, ei "ensimmäisenä" (9.8.2026 lupauspurku). Aiheiden kielet: Kielilokalisoija 19.12.2026.
 */
export const POPUP_LETTER: NewsletterPopupLetter = {
  en: {
    text: 'Weddings on the fells, small ceremonies and venues among the fells. I tell you which paperwork to take care of early and which places suit your day.',
    topics: ['Fell weddings', 'Small weddings', 'Venues'],
  },
  fi: {
    text: 'Tunturihäät, pienet vihkiseremoniat ja juhlapaikat keskellä tuntureita. Kerron, mitä paperiasioista kannattaa hoitaa ajoissa ja mitkä paikat sopivat juuri teidän päiväänne.',
    topics: ['Tunturihäät', 'Pienet häät', 'Juhlapaikat'],
  },
  de: {
    text: 'Hochzeiten auf dem Fjäll, kleine Trauungen und Locations mitten in den Fjälls. Ich erkläre Ihnen, welche Formalitäten Sie frühzeitig erledigen sollten und welche Orte genau zu Ihrem Tag passen.',
    topics: ['Fjäll-Hochzeiten', 'Kleine Hochzeiten', 'Locations'],
  },
  ja: {
    text: 'フェルでの結婚式、小さな挙式、フェルに囲まれた会場。書類の手続きで早めに済ませておきたいことと、おふたりの日にぴったりの場所をお伝えします。',
    topics: ['山での挙式', '少人数挙式', '会場'],
  },
  es: {
    text: 'Bodas en el fell, ceremonias íntimas y espacios para celebrar en plena montaña ártica. Le cuento qué papeleo conviene resolver con tiempo y qué lugares son los indicados para su día.',
    topics: ['Bodas en la montaña', 'Bodas íntimas', 'Espacios'],
  },
  'pt-BR': {
    text: 'Casamentos, pequenas cerimônias e locais de celebração em meio aos montes. Conto o que vale a pena adiantar na papelada e quais lugares têm tudo a ver com o dia de vocês.',
    topics: ['Casamentos na montanha', 'Casamentos íntimos', 'Locais'],
  },
  'zh-CN': {
    text: '山丘婚礼、小型结婚仪式，还有群山环抱的婚宴场地。我会告诉你们哪些文书手续要提前办，以及哪些场地正适合你们的大日子。',
    topics: ['山间婚礼', '小型婚礼', '婚宴场地'],
  },
  ko: {
    text: '펠에서 올리는 결혼식, 소규모 예식, 펠로 둘러싸인 웨딩 장소. 서류는 무엇을 미리 챙겨 두면 좋은지, 두 분의 날에 꼭 맞는 곳은 어디인지 알려드립니다.',
    topics: ['산 위 결혼식', '스몰 웨딩', '예식 장소'],
  },
  fr: {
    text: 'Mariages sur les fjälls, cérémonies intimes et lieux de réception au cœur de la montagne arctique. Je vous indique quelles démarches administratives anticiper et quels endroits sont faits pour votre grand jour.',
    topics: ['Mariages en montagne', 'Petits mariages', 'Lieux de réception'],
  },
  it: {
    text: 'Matrimoni sui fjäll, piccole cerimonie e location circondate dai monti artici. Le spiego quali pratiche conviene sbrigare per tempo e quali luoghi sono giusti proprio per il Suo grande giorno.',
    topics: ['Nozze in montagna', 'Piccole nozze', 'Location'],
  },
  nl: {
    text: 'Bruiloften op de fjäll, kleine trouwceremonies en feestlocaties te midden van de fjälls. Ik vertel u welk papierwerk u beter tijdig regelt en welke locaties precies bij uw dag passen.',
    topics: ['Bruiloften in de bergen', 'Kleine bruiloften', 'Locaties'],
  },
  sv: {
    text: 'Fjällbröllop, små vigslar och festlokaler mitt i fjällvärlden. Jag berättar vilket pappersarbete ni bör sköta i god tid och vilka platser som passar just er dag.',
    topics: ['Fjällbröllop', 'Små bröllop', 'Festlokaler'],
  },
};
