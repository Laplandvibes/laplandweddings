import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';
import { useLang } from '../i18n/LangContext';
import { NEWSLETTER_SUPABASE_URL as SUPABASE_URL, NEWSLETTER_SUPABASE_PUBLISHABLE_KEY as SUPABASE_ANON_KEY } from '../lib/newsletter';

/**
 * Verkoston yhteinen uutiskirjekortti (Vesa 23.12.2026: sama kaikilla sivustoilla, sääntö 118). Sivusto valitsee vain johdannon aiheen ja yläreunan värin, joka on sama kuin yllä olevassa tummassa osiossa.
 * Otsikko, nappi, kuva, suostumus ja mitat tulevat yhteisestä osasta (lv-ops shared/uutiskirje), eikä niitä muuteta täällä.
 * Lähdetunnus `laplandweddings-inline` pysyy samana, jotta tilausluvut jatkuvat. Kortti on sivun viimeinen osio. Ei lupauksia hälytyksistä.
 */
const JOHDANTO = {
  en: 'Weddings on the fells, small ceremonies and venues among the fells. I tell you which paperwork to take care of early and which places suit your day.',
  fi: 'Tunturihäät, pienet vihkiseremoniat ja juhlapaikat keskellä tuntureita. Kerron, mitä paperiasioista kannattaa hoitaa ajoissa ja mitkä paikat sopivat juuri teidän päiväänne.',
  de: 'Hochzeiten auf dem Fjäll, kleine Trauungen und Locations mitten in den Fjälls. Ich erkläre Ihnen, welche Formalitäten Sie frühzeitig erledigen sollten und welche Orte genau zu Ihrem Tag passen.',
  ja: 'フェルでの結婚式、小さな挙式、フェルに囲まれた会場。書類の手続きで早めに済ませておきたいことと、おふたりの日にぴったりの場所をお伝えします。',
  es: 'Bodas en el fell, ceremonias íntimas y espacios para celebrar en plena montaña ártica. Le cuento qué papeleo conviene resolver con tiempo y qué lugares son los indicados para su día.',
  'pt-BR': 'Casamentos, pequenas cerimônias e locais de celebração em meio aos montes. Conto o que vale a pena adiantar na papelada e quais lugares têm tudo a ver com o dia de vocês.',
  'zh-CN': '山丘婚礼、小型结婚仪式，还有群山环抱的婚宴场地。我会告诉你们哪些文书手续要提前办，以及哪些场地正适合你们的大日子。',
  ko: '펠에서 올리는 결혼식, 소규모 예식, 펠로 둘러싸인 웨딩 장소. 서류는 무엇을 미리 챙겨 두면 좋은지, 두 분의 날에 꼭 맞는 곳은 어디인지 알려드립니다.',
  fr: 'Mariages sur les fjälls, cérémonies intimes et lieux de réception au cœur de la montagne arctique. Je vous indique quelles démarches administratives anticiper et quels endroits sont faits pour votre grand jour.',
  it: 'Matrimoni sui fjäll, piccole cerimonie e location circondate dai monti artici. Le spiego quali pratiche conviene sbrigare per tempo e quali luoghi sono giusti proprio per il Suo grande giorno.',
  nl: 'Bruiloften op de fjäll, kleine trouwceremonies en feestlocaties te midden van de fjälls. Ik vertel u welk papierwerk u beter tijdig regelt en welke locaties precies bij uw dag passen.',
  sv: 'Fjällbröllop, små vigslar och festlokaler mitt i fjällvärlden. Jag berättar vilket pappersarbete ni bör sköta i god tid och vilka platser som passar just er dag.',
};

export default function NewsletterSignup() {
  const { lang } = useLang();
  return (
    <UutiskirjeKortti
      siteId="laplandweddings"
      source="laplandweddings-inline"
      lang={lang}
      intro={JOHDANTO}
      topColor="#2A1F18"
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
    />
  );
}
