import { Suspense } from 'react';
import ProductRail, { type RailLang } from '../shared/ads/ProductRail';
import nordicnestRail from '../shared/ads/rails/nordicnest';
import nordicnestPicks from '../shared/ads/data/nordicnestPicks';
import SEO from '../components/SEO';
import L from '../components/L';
import Kuva, { RIVI_3, RIVI_4 } from '../components/Kuva';
import { Nuoli, Osio, taustat } from '../components/evOsat';
import VenueCard, { VIERAITA } from '../components/VenueCard';
import TraditionsSection from '../components/TraditionsSection';
import RelatedSites, { matkakuvat } from '../components/RelatedSites';
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot';
import NewsletterSignup from '../components/NewsletterSignup';
import KuvienTekijat from '../components/KuvienTekijat';
import { AppPromoHero } from '../components/AppPromo';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { cardBlurb } from '../lib/cardBlurb';
import { locations, locationImage } from '../data/locations';
import { weddingTypes } from '../data/weddingTypes';
import { venues } from '../data/venues';
import { ylakuva } from '../data/ylakuvat';
import { venueTekijat } from '../lib/venueKuva';
import { isSummerNights } from '../data/season';
import { HOME_SLUGS, TRADITION_IMAGES } from '../data/traditions';
import { ui } from '../data/uiStrings';
import { pickLocalized, type Localized } from '../data/localized';

const T = {
  kaikkiPaikkakunnat: {
    fi: 'Kaikki paikkakunnat', en: 'All regions', de: 'Alle Regionen', ja: 'すべての地域', es: 'Todas las regiones', 'pt-BR': 'Todas as regiões',
    'zh-CN': '所有地区', ko: '모든 지역', fr: 'Toutes les régions', it: 'Tutte le regioni', nl: 'Alle regio’s', sv: 'Alla regioner',
  },
  tyypitLinkki: {
    fi: 'Katso häätyypit ja kaudet',
    en: 'See wedding types and seasons',
    de: 'Hochzeitsarten und Saisons ansehen',
    ja: '結婚式のタイプと季節を見る',
    es: 'Ver tipos de boda y temporadas',
    'pt-BR': 'Ver tipos de casamento e estações',
    'zh-CN': '查看婚礼类型与季节',
    ko: '결혼식 유형과 시즌 보기',
    fr: 'Voir les types de mariage et les saisons',
    it: 'Vedete i tipi di matrimonio e le stagioni',
    nl: 'Bekijk soorten bruiloften en seizoenen',
    sv: 'Se bröllopstyper och säsonger',
  },
  paikatOtsikko: {
    fi: 'Hääpaikkoja Lapissa',
    en: 'Wedding venues in Lapland',
    de: 'Hochzeitslocations in Lappland',
    ja: 'ラップランドの結婚式会場',
    es: 'Lugares para bodas en Laponia',
    'pt-BR': 'Locais para casamento na Lapônia',
    'zh-CN': '拉普兰婚礼场地',
    ko: '라플란드 결혼식 장소',
    fr: 'Lieux de mariage en Laponie',
    it: 'Location per matrimoni in Lapponia',
    nl: 'Trouwlocaties in Lapland',
    sv: 'Bröllopsplatser i Lappland',
  },
  paikatJohdanto: {
    fi: 'Näissä paikoissa Lapissa pidetään häitä. Emme edusta niitä emmekä järjestä häitä. Jos teillä on jo paikka mielessä, kertokaa se lomakkeella.',
    en: 'Weddings are held at these places in Lapland. We do not represent them and we do not organise weddings. If you already have a place in mind, tell us in the form.',
    de: 'An diesen Orten in Lappland werden Hochzeiten gefeiert. Wir vertreten sie nicht und organisieren keine Hochzeiten. Wenn Sie schon einen Ort im Sinn haben, schreiben Sie ihn ins Formular.',
    ja: 'ラップランドで結婚式が行われている場所です。私たちは会場の代理ではなく、結婚式の手配も行いません。すでに考えている会場があれば、フォームで教えてください。',
    es: 'En estos lugares de Laponia se celebran bodas. No los representamos ni organizamos bodas. Si ya tienen un lugar en mente, indíquenlo en el formulario.',
    'pt-BR': 'Nestes lugares da Lapônia são realizados casamentos. Não os representamos e não organizamos casamentos. Se vocês já têm um lugar em mente, informem no formulário.',
    'zh-CN': '人们在拉普兰的这些地方举行婚礼。我们不代表它们，也不承办婚礼。如果你们心里已经有场地，请在表单里告诉我们。',
    ko: '라플란드에서 결혼식이 열리는 장소들입니다. 저희는 이 장소들을 대리하지 않으며 결혼식을 주관하지도 않습니다. 이미 생각해 둔 장소가 있으면 양식에 적어 주세요.',
    fr: 'Des mariages ont lieu dans ces endroits en Laponie. Nous ne les représentons pas et nous n’organisons pas de mariages. Si vous avez déjà un lieu en tête, indiquez-le dans le formulaire.',
    it: 'In questi luoghi della Lapponia si celebrano matrimoni. Non li rappresentiamo e non organizziamo matrimoni. Se avete già in mente un luogo, indicatelo nel modulo.',
    nl: 'Op deze plekken in Lapland worden bruiloften gehouden. We vertegenwoordigen ze niet en organiseren geen bruiloften. Hebt u al een locatie in gedachten, vertel het ons dan in het formulier.',
    sv: 'På de här platserna i Lappland hålls det bröllop. Vi representerar dem inte och ordnar inte bröllop. Om ni redan har en plats i tankarna, berätta det i formuläret.',
  },
  miksiPaikat: {
    fi: 'Emme edusta paikkoja, eivätkä ne maksa näkyvyydestä.',
    en: 'We do not represent the venues, and they do not pay to be here.',
    de: 'Wir vertreten die Orte nicht, und sie zahlen nicht dafür, hier zu erscheinen.',
    ja: '私たちは会場の代理ではなく、会場から掲載料も受け取っていません。',
    es: 'No representamos a los lugares, y ellos no pagan por aparecer aquí.',
    'pt-BR': 'Não representamos os locais, e eles não pagam para aparecer aqui.',
    'zh-CN': '我们不代表这些场地，它们也不为展示付费。',
    ko: '저희는 장소를 대리하지 않으며, 장소 측도 소개되는 대가로 돈을 내지 않습니다.',
    fr: 'Nous ne représentons pas les lieux, et ils ne paient pas pour figurer ici.',
    it: 'Non rappresentiamo le location, e le location non pagano per la visibilità.',
    nl: 'We vertegenwoordigen de locaties niet, en ze betalen niet om hier te staan.',
    sv: 'Vi representerar inte platserna, och de betalar inte för att synas.',
  },
  miksiPaikatLinkki: {
    fi: 'Katso hääpaikat',
    en: 'See the venues',
    de: 'Locations ansehen',
    ja: '会場を見る',
    es: 'Ver los lugares',
    'pt-BR': 'Ver os locais',
    'zh-CN': '查看婚礼场地',
    ko: '예식장 보기',
    fr: 'Voir les lieux',
    it: 'Vedete le location',
    nl: 'Bekijk de locaties',
    sv: 'Se vigselplatserna',
  },
  symboliset: {
    fi: 'Symboliset häät',
    en: 'A symbolic wedding',
    de: 'Symbolische Hochzeit',
    ja: 'シンボリックな結婚式',
    es: 'Boda simbólica',
    'pt-BR': 'Casamento simbólico',
    'zh-CN': '象征性婚礼',
    ko: '상징적 결혼식',
    fr: 'Mariage symbolique',
    it: 'Matrimonio simbolico',
    nl: 'Symbolische bruiloft',
    sv: 'Symboliskt bröllop',
  },
  miksiPaperit: {
    fi: 'Symboliset häät voi pitää ilman papereita. Silloin menette virallisesti naimisiin kotimaassa.',
    en: 'A symbolic wedding needs no paperwork. You then marry officially at home.',
    de: 'Eine symbolische Hochzeit geht ohne Papiere. Offiziell heiraten Sie dann zu Hause.',
    ja: 'シンボリックな結婚式は、書類なしでできます。その場合、正式な結婚は母国で行います。',
    es: 'Una boda simbólica se puede celebrar sin papeles. En ese caso se casan oficialmente en su país.',
    'pt-BR': 'Um casamento simbólico pode ser feito sem papéis. Nesse caso, vocês se casam oficialmente no seu país.',
    'zh-CN': '象征性婚礼不需要文件。这种情况下，你们在本国正式结婚。',
    ko: '상징적 결혼식은 서류 없이 할 수 있습니다. 이 경우 공식 결혼은 본국에서 합니다.',
    fr: 'Un mariage symbolique ne demande aucun papier. Vous vous mariez alors officiellement dans votre pays.',
    it: 'Un matrimonio simbolico si può fare senza documenti. In quel caso vi sposate ufficialmente nel vostro Paese.',
    nl: 'Een symbolische bruiloft kan zonder papieren. U trouwt dan officieel in uw thuisland.',
    sv: 'Ett symboliskt bröllop kan hållas utan papper. Då gifter ni er officiellt i hemlandet.',
  },
  miksiPaperitLinkki: {
    fi: 'Lue, mitä papereita tarvitsette',
    en: 'Read which papers you need',
    de: 'Lesen Sie, welche Papiere Sie brauchen',
    ja: '必要な書類を見る',
    es: 'Ver qué papeles necesitan',
    'pt-BR': 'Ver quais papéis são necessários',
    'zh-CN': '看看需要哪些文件',
    ko: '필요한 서류 알아보기',
    fr: 'Voir quels papiers il vous faut',
    it: 'Vedete quali documenti servono',
    nl: 'Lees welke papieren u nodig hebt',
    sv: 'Läs vilka papper ni behöver',
  },
  talvi: {
    fi: 'Talvi joulukuusta maaliskuuhun',
    en: 'Winter from December to March',
    de: 'Winter von Dezember bis März',
    ja: '冬は12月から3月まで',
    es: 'Invierno de diciembre a marzo',
    'pt-BR': 'Inverno de dezembro a março',
    'zh-CN': '冬季为12月至3月',
    ko: '겨울은 12월부터 3월까지',
    fr: 'L’hiver de décembre à mars',
    it: 'Inverno da dicembre a marzo',
    nl: 'Winter van december tot en met maart',
    sv: 'Vintern från december till mars',
  },
  miksiTalvi: {
    fi: 'Silloin on lunta ja pimeitä iltoja revontulille. Kesällä aurinko ei laske.',
    en: 'There is snow then, and dark evenings for the northern lights. In summer the sun does not set.',
    de: 'Dann gibt es Schnee und dunkle Abende für Polarlichter. Im Sommer geht die Sonne nicht unter.',
    ja: 'この時期は雪があり、オーロラを待てる暗い夜があります。夏は太陽が沈みません。',
    es: 'En esa época hay nieve y noches oscuras para las auroras boreales. En verano el sol no se pone.',
    'pt-BR': 'É quando há neve e noites escuras para a aurora boreal. No verão o sol não se põe.',
    'zh-CN': '那时有雪，也有适合等极光的黑暗夜晚。夏天太阳不落。',
    ko: '이때는 눈이 있고, 오로라를 볼 수 있는 어두운 저녁이 있습니다. 여름에는 해가 지지 않습니다.',
    fr: 'Il y a alors de la neige et des soirées sombres pour les aurores boréales. En été, le soleil ne se couche pas.',
    it: 'In quel periodo ci sono la neve e serate buie per l’aurora boreale. In estate il sole non tramonta.',
    nl: 'Dan ligt er sneeuw en zijn er donkere avonden voor het noorderlicht. In de zomer gaat de zon niet onder.',
    sv: 'Då finns det snö och mörka kvällar för norrsken. På sommaren går solen inte ner.',
  },
} satisfies Record<string, Localized<string>>;

/**
 * Etusivu, uusi ilme 25.12.2026. Järjestys: mitä lukija tuli hakemaan ensin (häätyypit, hääpaikat, paikkakunnat), sitten kysely,
 * perustelut ja perinteet, ja vasta lopussa kumppanin tuoterivi, matka-oppaat ja sovellus (sääntö 18.9., Vesa 19.9.2026).
 * Tyhjiä mainospaikkoja ei näytetä. Myyty esittelypaikka näkyy hääpaikkojen yläpuolella (FeaturedPartnerSlot).
 */
export default function Home() {
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot('/');
  const hero = ylakuva('/');
  const kappeli = ylakuva('/practical-guide');
  const p = (k: keyof typeof T) => pickLocalized(T[k], lang);
  const tyhja = lang === 'ja' || lang === 'zh-CN' || lang === 'ko' ? '' : ' ';
  const paikkoja = `${venues.length}${tyhja}${ui('venuesSurveyed', lang)}`;

  return (
    <>
      <SEO
        title={o.title}
        description={o.description}
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'LaplandWeddings',
          url: 'https://laplandweddings.fi',
          description: o.description,
          areaServed: 'Finnish Lapland',
          parentOrganization: { '@type': 'Organization', name: 'LaplandVibes', url: 'https://laplandvibes.com' },
        }}
      />

      <div className="wd-alku">
        <section className={`wd-hero wd-hero--iso${isSummerNights() ? '' : ' wd-hero--talvi'}`}>
          <div className="wd-hero-kuva">
            <Kuva src={hero.src} alt={pickLocalized(hero.alt, lang)} sizes={isSummerNights() ? '(min-width: 1680px) 126vw, (min-width: 1024px) 134vw, 100vw' : '160vw'} eager />
          </div>
          <div className="ev-sisus">
            <div className="wd-levy">
              <h1>{o.h1}</h1>
              <p className="wd-levy-johdanto">{isSummerNights() ? tr.home.heroSubtitleSummer : tr.home.heroSubtitle}</p>
              <div className="wd-teko">
                <L to="/venues" className="ev-nappi ev-nappi--teko">{tr.cta.seeVenues}<Nuoli /></L>
                <L to="/contact" className="ev-nappi wd-nappi-reuna" data-umami-event="cta_quote_home">{tr.cta.getThreeQuotes}<Nuoli /></L>
              </div>
            </div>
          </div>
        </section>

        <Osio
          className="wd-eka-osio" yla="jaa" ala="lumi"
          otsikko={tr.home.typesTitle}
          johdanto={tr.home.heroLead}
          oikea={<L to="/wedding-types" className="ev-nappi ev-nappi--toinen">{p('tyypitLinkki')}<Nuoli /></L>}
        >
          <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
            {weddingTypes.map((wt) => (
              <L key={wt.slug} to={`/wedding-types/${wt.slug}`} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={wt.heroImage} alt={wt.heroAlt[dataLang]} sizes={RIVI_3} /></div>
                <div className="ev-kortti-sisus">
                  <h3>{wt.name[dataLang]}</h3>
                  <p className="ev-kortti-teksti">{wt.tagline[dataLang]}</p>
                  <dl className="wd-rivit">
                    <div><dt>{pickLocalized(VIERAITA, lang)}</dt><dd>{pickLocalized(wt.capacity, lang)}</dd></div>
                    <div><dt>{tr.sections.season}</dt><dd>{pickLocalized(wt.bestSeason, lang)}</dd></div>
                  </dl>
                </div>
              </L>
            ))}
          </div>
        </Osio>
      </div>

      <Osio
        id="venues" yla="lumi" ala="jaa"
        otsikko={p('paikatOtsikko')}
        johdanto={p('paikatJohdanto')}
        oikea={<L to="/venues" className="ev-nappi">{tr.cta.seeAllVenues}<Nuoli /></L>}
      >
        <FeaturedPartnerSlot placement="home_featured" locale={lang} />
        <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
          {venues.slice(0, 6).map((v) => <VenueCard key={v.slug} venue={v} sid="home" rivi />)}
        </div>
      </Osio>

      <Osio
        yla="jaa" ala="lumi"
        otsikko={tr.home.locationsTitle}
        johdanto={tr.locations.indexIntro}
        oikea={<L to="/locations" className="ev-nappi ev-nappi--toinen">{p('kaikkiPaikkakunnat')}<Nuoli /></L>}
      >
        <div className="ev-kortit ev-kortit--rivit">
          {locations.map((loc) => {
            const k = locationImage(loc);
            return (
              <L key={loc.slug} to={`/locations/${loc.slug}`} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={k.src} alt={k.alt[dataLang]} sizes={RIVI_4} /></div>
                <div className="ev-kortti-sisus">
                  <h3>{loc.name[dataLang]}</h3>
                  <p className="ev-kortti-teksti">{cardBlurb(loc.intro[dataLang], 80)}</p>
                </div>
              </L>
            );
          })}
        </div>
      </Osio>

      <section className="ev-osio wd-kutsu" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <div className="ev-paneeli ev-jako">
            <div className="ev-jako-teksti ev-jako-teksti--vasen">
              <h2 className="ev-h2">{tr.planners.threeQuotesTitle}</h2>
              <p>{tr.planners.threeQuotesP}</p>
              <L to="/contact" data-umami-event="cta_quote_home" className="ev-nappi ev-nappi--teko">{tr.cta.getThreeQuotes}<Nuoli /></L>
            </div>
            <div className="ev-jako-kuva"><Kuva src={kappeli.src} alt={pickLocalized(kappeli.alt, lang)} sizes="(min-width: 1536px) 690px, (min-width: 1024px) 47vw, 94vw" /></div>
          </div>
        </div>
      </section>

      <Osio yla="lumi" ala="jaa" otsikko={tr.home.whyTitle} johdanto={tr.home.whyP}>
        <div className="wd-kolme">
          <article className="wd-paneeli wd-paneeli--linkki">
            <h3>{paikkoja}</h3>
            <p>{p('miksiPaikat')}</p>
            <L to="/venues" className="ev-linkki">{p('miksiPaikatLinkki')}<Nuoli /></L>
          </article>
          <article className="wd-paneeli wd-paneeli--linkki">
            <h3>{p('symboliset')}</h3>
            <p>{p('miksiPaperit')}</p>
            <L to="/practical-guide" className="ev-linkki">{p('miksiPaperitLinkki')}<Nuoli /></L>
          </article>
          <article className="wd-paneeli wd-paneeli--linkki">
            <h3>{p('talvi')}</h3>
            <p>{p('miksiTalvi')}</p>
            <L to="/wedding-types" className="ev-linkki">{p('tyypitLinkki')}<Nuoli /></L>
          </article>
        </div>
      </Osio>

      {/* Tekstit ladataan vain lukijan kielellä taitteen alla, joten vara pitää tilan paikallaan. */}
      <Suspense fallback={<div className="ev-osio" style={{ ...taustat('jaa', 'lumi'), minHeight: 640 }} aria-hidden="true" />}>
        <TraditionsSection />
      </Suspense>

      <section className="ev-osio wd-mainos" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <ProductRail partner={nordicnestRail} snapshot={nordicnestPicks} lang={lang as RailLang} sid="home_wedding_gifts" variant="light" />
        </div>
      </section>

      <RelatedSites />

      <section className="ev-osio wd-sovellus" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus"><AppPromoHero /></div>
      </section>

      <KuvienTekijat
        kumppanit
        kuvat={[
          { nimi: pickLocalized(hero.alt, lang), credit: hero.credit },
          ...weddingTypes.map((w) => ({ nimi: w.heroAlt[dataLang], credit: w.heroCredit })),
          ...venueTekijat(venues.slice(0, 6), lang),
          ...locations.map((l) => ({ nimi: locationImage(l).alt[dataLang], credit: locationImage(l).credit })),
          ...HOME_SLUGS.map((s) => { const k = TRADITION_IMAGES[s]; return k && { nimi: k.alt[dataLang], credit: k.credit }; }),
          ...matkakuvat().map((k) => ({ nimi: k.alt[lang], credit: k.credit })),
        ]}
      />
      <NewsletterSignup />
    </>
  );
}
