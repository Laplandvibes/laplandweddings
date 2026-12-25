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
    fi: 'Lapin tunnetuimmat hääpaikat',
    en: 'Lapland’s best-known wedding venues',
    de: 'Die bekanntesten Hochzeitsorte Lapplands',
    ja: 'ラップランドでよく知られた結婚式会場',
    es: 'Los lugares de boda más conocidos de Laponia',
    'pt-BR': 'Os locais de casamento mais conhecidos da Lapônia',
    'zh-CN': '拉普兰最知名的婚礼场地',
    ko: '라플란드에서 잘 알려진 결혼식 장소',
    fr: 'Les lieux de mariage les plus connus de Laponie',
    it: 'Le location per matrimoni più note della Lapponia',
    nl: 'De bekendste trouwlocaties van Lapland',
    sv: 'Lapplands mest kända bröllopsplatser',
  },
  paikatJohdanto: {
    fi: 'Nämä ovat Lapin tunnetuimmat paikat, joissa häitä vietetään. Emme edusta niitä emmekä järjestä häitä. Jos jokin paikka on jo mielessänne, kirjoittakaa se lomakkeeseen, niin otamme sen vastauksessa huomioon sellaisenaan.',
    en: 'These are the best-known places in Lapland where weddings are held. We do not represent them and we do not organise weddings. If you already have a venue in mind, write it in the form and we take it into account in our reply exactly as you gave it.',
    de: 'Das sind die bekanntesten Orte Lapplands, an denen Hochzeiten gefeiert werden. Wir vertreten sie nicht und richten keine Hochzeiten aus. Wenn Sie bereits einen Ort im Sinn haben, tragen Sie ihn ins Formular ein, dann berücksichtigen wir ihn in unserer Antwort genau so, wie Sie ihn angegeben haben.',
    ja: 'ラップランドで結婚式が行われている、よく知られた場所を集めました。当サイトはこれらの会場の代理店ではなく、結婚式の運営も行いません。すでに希望の会場がある場合はフォームにご記入ください。お返事では、ご記入いただいた会場をそのまま前提にご案内します。',
    es: 'Estos son los lugares más conocidos de Laponia donde se celebran bodas. No los representamos y no organizamos bodas. Si ya tiene un lugar en mente, escríbalo en el formulario y lo tendremos en cuenta en nuestra respuesta tal y como usted lo escribió.',
    'pt-BR': 'Estes são os locais mais conhecidos da Lapônia onde se realizam casamentos. Não os representamos nem organizamos casamentos. Se vocês já têm um local em mente, escrevam no formulário e vamos levá-lo em conta na resposta exatamente como foi informado.',
    'zh-CN': '这些是拉普兰最知名的婚礼举办地。我们不代理这些场地，也不承办婚礼。如果您心中已有中意的场地，请填写在表单中，我们回复时会以您写下的场地为准。',
    ko: '라플란드에서 결혼식이 열리는 잘 알려진 장소들입니다. 저희는 이곳들을 대리하지 않으며 결혼식을 직접 주최하지도 않습니다. 이미 마음에 둔 장소가 있다면 양식에 적어 주세요. 적어 주신 장소를 그대로 반영해 답변드립니다.',
    fr: 'Voici les lieux les plus connus de Laponie où l’on célèbre des mariages. Nous ne les représentons pas et nous n’organisons pas de mariages. Si un lieu vous tient déjà à cœur, indiquez-le dans le formulaire : nous en tiendrons compte dans notre réponse, tel que vous l’avez indiqué.',
    it: 'Questi sono i luoghi più noti della Lapponia in cui si celebrano matrimoni. Non li rappresentiamo e non organizziamo matrimoni. Se ha già una location in mente, la scriva nel modulo: ne terremo conto nella nostra risposta esattamente come l’ha indicata.',
    nl: 'Dit zijn de bekendste plekken in Lapland waar bruiloften worden gevierd. Wij vertegenwoordigen ze niet en organiseren geen bruiloften. Heeft u al een locatie op het oog, zet die dan in het formulier: wij houden er in ons antwoord rekening mee, precies zoals u die opgaf.',
    sv: 'Det här är de mest kända platserna i Lappland där bröllop hålls. Vi företräder dem inte och vi arrangerar inga bröllop. Har ni redan en plats i tankarna, skriv in den i formuläret så tar vi hänsyn till den i vårt svar, precis som ni angav den.',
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
        <section className="wd-hero wd-hero--iso">
          <div className="wd-hero-kuva">
            <Kuva src={hero.src} alt={pickLocalized(hero.alt, lang)} sizes="(min-width: 1680px) 126vw, (min-width: 1024px) 134vw, 100vw" eager />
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
          ...locations.map((l) => ({ nimi: locationImage(l).alt[dataLang], credit: locationImage(l).credit })),
          ...HOME_SLUGS.map((s) => { const k = TRADITION_IMAGES[s]; return k && { nimi: k.alt[dataLang], credit: k.credit }; }),
          ...matkakuvat().map((k) => ({ nimi: k.alt[lang], credit: k.credit })),
        ]}
      />
      <NewsletterSignup />
    </>
  );
}
