import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { googleReviewsUrl } from '../data/googleReviews';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import L from '../components/L';
import VenueCard, { AUKI, VIERAITA } from '../components/VenueCard';
import PageBreadcrumb from '../components/PageBreadcrumb';
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot';
import KuvienTekijat from '../components/KuvienTekijat';
import Kuva, { RIVI_3 } from '../components/Kuva';
import { Nuoli, Osio, Pallot } from '../components/evOsat';
import { getVenueBySlug, venues } from '../data/venues';
import { PALKKIOLAUSE } from '../data/palkkio';
import { HAAT, HAAT_ARVO, KYSYMME_LAUSE, perakkain } from '../data/haatieto';
import { venueAuki, venueKuva, venueTekijat } from '../lib/venueKuva';
import { weddingTypes } from '../data/weddingTypes';
import { kentta, locations } from '../data/locations';
import { VENUE_BOOKING, venueIsBookable, venueTown } from '../data/venueBooking';
import { KUVAT } from '../data/kuvat';
import { venueLodgingLink, AFFILIATE_REL } from '../lib/affiliate';
import { useOtsikot } from '../lib/otsikot';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';
import NotFound from './NotFound';

type VKey =
  | 'checkPrices'
  | 'seeStaysIn'
  | 'tailoredProposal'
  | 'venueOffers'
  | 'weddingSpaces'
  | 'leadIntro'
  | 'whatMakesSpecial'
  | 'stylesItFits'
  | 'compareNearby'
  | 'getQuoteFor';

const V: Record<VKey, Localized<string>> = {
  checkPrices: {
    en: 'See prices and book', fi: 'Katso hinnat ja varaa',
    de: 'Preise ansehen und buchen', ja: '料金を見て予約',
    es: 'Ver precios y reservar', 'pt-BR': 'Ver preços e reservar',
    'zh-CN': '查看价格并预订', ko: '가격 보고 예약하기',
    fr: 'Voir les prix et réserver', it: 'Vedete i prezzi e prenotate',
    nl: 'Bekijk prijzen en boek', sv: 'Se priser och boka',
  },
  /** Kun kumppanilla ei ole juuri tätä hotellia, linkki vie paikkakunnan majoituksiin, ja nappi sanoo sen. */
  seeStaysIn: {
    en: 'See places to stay in {town}', fi: 'Katso majoitus {town}', de: 'Unterkünfte in {town} ansehen', ja: '{town}の宿泊先を見る', es: 'Ver alojamiento en {town}',
    'pt-BR': 'Ver hospedagem em {town}', 'zh-CN': '查看{town}的住宿', ko: '{town} 숙소 보기', fr: 'Voir les hébergements à {town}', it: 'Vedete gli alloggi a {town}',
    nl: 'Bekijk verblijf in {town}', sv: 'Se boende i {town}',
  },
  tailoredProposal: {
    en: 'Send an enquiry', fi: 'Lähettäkää kysely',
    de: 'Anfrage senden', ja: 'お問い合わせを送る',
    es: 'Enviar solicitud', 'pt-BR': 'Enviar solicitação',
    'zh-CN': '发送咨询', ko: '문의 보내기',
    fr: 'Envoyer une demande', it: 'Inviate la vostra richiesta',
    nl: 'Verstuur een aanvraag', sv: 'Skicka en förfrågan',
  },
  venueOffers: {
    en: 'What this venue offers', fi: 'Mitä paikka tarjoaa',
    de: 'Was diese Location bietet', ja: 'この会場で提供されるもの',
    es: 'Lo que ofrece este lugar', 'pt-BR': 'O que este local oferece',
    'zh-CN': '此场地提供的服务', ko: '이 웨딩 장소가 제공하는 것',
    fr: 'Ce que ce lieu propose', it: 'Cosa offre questa location',
    nl: 'Wat deze locatie biedt', sv: 'Vad platsen erbjuder',
  },
  weddingSpaces: {
    en: 'Wedding spaces', fi: 'Tilat häihin',
    de: 'Hochzeitsräume', ja: '結婚式スペース',
    es: 'Espacios para bodas', 'pt-BR': 'Espaços para casamento',
    'zh-CN': '婚礼空间', ko: '웨딩 공간',
    fr: 'Espaces de mariage', it: 'Spazi per matrimoni',
    nl: 'Trouwruimtes', sv: 'Bröllopslokaler',
  },
  leadIntro: {
    fi: 'Kertokaa toiveenne. Vastaamme kysymyksiin, ja jos annatte luvan, pyydämme hotellilta tarjouksen.',
    en: 'Tell us your wishes. We answer your questions, and if you give permission, we ask the hotel for an offer.',
    de: 'Erzählen Sie uns von Ihren Wünschen. Wir beantworten Ihre Fragen, und mit Ihrer Erlaubnis bitten wir das Hotel um ein Angebot.',
    ja: 'ご希望をお聞かせください。ご質問にお答えし、同意をいただければホテルに見積もりを依頼します。',
    es: 'Cuéntennos sus deseos. Respondemos a sus preguntas y, si nos dan permiso, pedimos una oferta al hotel.',
    'pt-BR': 'Contem o que vocês desejam. Respondemos às suas perguntas e, com a permissão de vocês, pedimos uma proposta ao hotel.',
    'zh-CN': '请告诉我们你们的需求。我们会回答问题，经你们同意后，我们会请酒店报价。',
    ko: '원하시는 점을 알려 주세요. 질문에 답변드리고, 허락해 주시면 호텔에 견적을 요청합니다.',
    fr: 'Dites-nous ce que vous souhaitez. Nous répondons à vos questions et, avec votre accord, nous demandons un devis à l’hôtel.',
    it: 'Raccontateci i vostri desideri. Rispondiamo alle domande e, con il vostro permesso, chiediamo un preventivo all’hotel.',
    nl: 'Vertel ons uw wensen. We beantwoorden uw vragen, en met uw toestemming vragen we het hotel om een offerte.',
    sv: 'Berätta om era önskemål. Vi svarar på frågor, och om ni ger tillstånd ber vi hotellet om en offert.',
  },
  whatMakesSpecial: {
    en: 'What makes {name} special', fi: 'Millainen hääpaikka {name} on',
    de: 'Was {name} besonders macht', ja: '{name}が特別な理由',
    es: 'Qué hace especial a {name}', 'pt-BR': 'O que torna {name} especial',
    'zh-CN': '{name} 的特别之处', ko: '{name}이(가) 특별한 이유',
    fr: 'Ce qui rend {name} unique', it: 'Cosa rende speciale {name}',
    nl: 'Wat {name} bijzonder maakt', sv: 'Det här gör {name} speciellt',
  },
  stylesItFits: {
    en: 'Wedding styles {name} fits', fi: 'Millaisiin häihin {name} sopii',
    de: 'Zu welchen Hochzeiten {name} passt', ja: '{name}に合う結婚式のスタイル',
    es: 'Bodas que encajan con {name}', 'pt-BR': 'Casamentos que combinam com {name}',
    'zh-CN': '{name}适合哪些婚礼', ko: '{name}에 어울리는 결혼식',
    fr: 'À quels mariages convient {name}', it: 'Matrimoni adatti a {name}',
    nl: 'Bruiloften die bij {name} passen', sv: 'Bröllop som {name} passar för',
  },
  compareNearby: {
    en: 'Compare nearby alternatives', fi: 'Vertaa lähialueen vaihtoehtoihin',
    de: 'Alternativen in der Nähe vergleichen', ja: '近隣の選択肢を比較',
    es: 'Comparen alternativas cercanas', 'pt-BR': 'Comparem alternativas próximas',
    'zh-CN': '比较附近的选择', ko: '주변 대안 비교하기',
    fr: 'Comparez les alternatives à proximité', it: 'Confrontate le alternative vicine',
    nl: 'Vergelijk alternatieven in de buurt', sv: 'Jämför alternativ i närheten',
  },
  getQuoteFor: {
    en: 'A wedding at this venue?', fi: 'Häät tässä paikassa?',
    de: 'Hochzeit an diesem Ort?', ja: 'この会場での結婚式をお考えですか？',
    es: '¿Una boda en este lugar?', 'pt-BR': 'Um casamento neste local?',
    'zh-CN': '想在这里举办婚礼？', ko: '이곳에서 결혼식을 계획하시나요?',
    fr: 'Un mariage dans ce lieu ?', it: 'Un matrimonio in questa location?',
    nl: 'Trouwen op deze locatie?', sv: 'Bröllop på den här platsen?',
  },
};

/** Paikan nimi suomeksi taivutettuna napin tekstiin ("Katso majoitus Kittilässä"). */
const PAIKASSA: Record<string, string> = {
  Kittilä: 'Kittilässä', Rovaniemi: 'Rovaniemellä', Saariselkä: 'Saariselällä', Levi: 'Levillä', Inari: 'Inarissa', Ylläs: 'Ylläksellä', Kilpisjärvi: 'Kilpisjärvellä', Luosto: 'Luostolla',
};

/** Arvostelut luetaan Googlesta itsestään. Omalla sivulla luku vanhenisi (Hero 25.12.2026: vanhat tähdet pois). */
const ARVOSTELUT: Localized<string> = {
  fi: 'Lue arvostelut Googlessa', en: 'Read the reviews on Google', de: 'Bewertungen auf Google lesen', ja: 'Googleで口コミを読む', es: 'Leer las reseñas en Google',
  'pt-BR': 'Ler as avaliações no Google', 'zh-CN': '在Google上阅读评价', ko: 'Google에서 리뷰 읽기', fr: 'Lire les avis sur Google', it: 'Leggete le recensioni su Google',
  nl: 'Lees de beoordelingen op Google', sv: 'Läs omdömena på Google',
};

const PAIKKA: Localized<string> = {
  fi: 'Paikka', en: 'Place', de: 'Ort', ja: '場所', es: 'Lugar', 'pt-BR': 'Local', 'zh-CN': '地点', ko: '위치', fr: 'Lieu', it: 'Luogo', nl: 'Plaats', sv: 'Plats',
};
const TILAT: Localized<string> = {
  fi: 'Tilat',
  en: 'Spaces',
  de: 'Räume',
  ja: 'スペース',
  es: 'Espacios',
  'pt-BR': 'Espaços',
  'zh-CN': '场地空间',
  ko: '공간',
  fr: 'Espaces',
  it: 'Spazi',
  nl: 'Ruimtes',
  sv: 'Lokaler',
};
/** Merkintä hotellille, jolla on sopimus kanssamme (venues.ts, kenttä kumppani). */
const KUMPPANI: Localized<string> = {
  fi: 'Yhteistyökumppani', en: 'Our partner', de: 'Unser Partner', ja: '提携先', es: 'Colaborador', 'pt-BR': 'Parceiro', 'zh-CN': '合作伙伴', ko: '제휴 업체',
  fr: 'Partenaire', it: 'Partner', nl: 'Partner', sv: 'Samarbetspartner',
};

const PAIKKAKUNTA: Localized<string> = {
  fi: 'Tutustu paikkakuntaan', en: 'About the area', de: 'Mehr über die Region', ja: 'この地域を見る', es: 'Ver la zona', 'pt-BR': 'Ver a região', 'zh-CN': '了解该地区', ko: '지역 보기',
  fr: 'Découvrir la région', it: 'Scoprite la zona', nl: 'Bekijk de regio', sv: 'Läs mer om orten',
};

export default function VenuePage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot(`/venues/${slug}`);
  const v = slug ? getVenueBySlug(slug) : undefined;
  if (!v || !o) return <NotFound />;

  const vt = (k: VKey) => pickLocalized(V[k], lang);
  // Otsikoissa käytetään samaa lyhyttä nimeä kuin sivun pääotsikossa ("Kakslauttanen, häät ja hääpaikka Saariselällä").
  const nimi = o.h1.split(/[,，、]/)[0].trim();
  const paikka = venueTown(v.slug);
  const kuva = venueKuva(v, lang);
  const jarjestaa = v.haat === 'jarjestaa';
  const loc = locations.find((l) => l.slug === v.locationSlug);
  const tyypit = weddingTypes.filter((w) => v.weddingTypeSlugs.includes(w.slug));
  const muut = venues.filter((x) => x.locationSlug === v.locationSlug && x.slug !== v.slug).slice(0, 3);

  const napit = (
    <div className="wd-teko">
      <a href="#quote" className="ev-nappi ev-nappi--teko" data-umami-event="cta_quote_venue">{vt('tailoredProposal')}<Nuoli suunta="alas" /></a>
      {/* Linkki vie juuri tämän hotellin omalle varaussivulle. Jos kumppanilla ei ole hotellia, nappi lupaa vain paikkakunnan majoitukset. */}
      <a href={venueLodgingLink({ slug: v.slug, ...VENUE_BOOKING[v.slug], town: paikka }, lang)} target="_blank" rel={AFFILIATE_REL} className="ev-nappi wd-nappi-reuna">
        {venueIsBookable(v.slug, lang) ? vt('checkPrices') : vt('seeStaysIn').replace('{town}', lang === 'fi' ? PAIKASSA[paikka] ?? paikka : paikka)}
        <Nuoli suunta="ulos" />
      </a>
    </div>
  );

  return (
    <div className="wd-sivu">
      <SEO
        title={o.title}
        description={o.description}
        path={`/venues/${v.slug}`}
        image={KUVAT[kuva.src]?.src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': jarjestaa ? 'EventVenue' : 'Hotel',
          name: v.name,
          description: o.description,
          url: `https://laplandweddings.fi/venues/${v.slug}`,
          address: { '@type': 'PostalAddress', addressLocality: v.region[dataLang], addressCountry: 'FI' },
          maximumAttendeeCapacity: v.capacity.max,
        }}
      />
      {v.kumppani ? (
        <>
          <PageHero title={o.h1} lead={v.description[dataLang]} photo={kuva.src} photoAlt={kuva.alt} crumb={nimi}>
            <p className="wd-kumppani">{pickLocalized(KUMPPANI, lang)}</p>
            <dl className="wd-tiedot">
              <div><dt>{pickLocalized(VIERAITA, lang)}</dt><dd>{v.capacity.min}–{v.capacity.max}</dd></div>
              <div><dt>{pickLocalized(AUKI, lang)}</dt><dd>{venueAuki(v, lang)}</dd></div>
            </dl>
            {napit}
          </PageHero>

          <Osio otsikko={vt('whatMakesSpecial').replace('{name}', nimi)}>
            <div className="wd-kaksi">
              <section className="wd-paneeli">
                <h3>{vt('venueOffers')}</h3>
                <Pallot rivit={v.features[dataLang]} />
                {v.googlePlaceId && <p className="wd-arviolinkki"><a href={googleReviewsUrl(v.googlePlaceId)} target="_blank" rel="nofollow noopener" className="wd-linkki">{pickLocalized(ARVOSTELUT, lang)}</a></p>}
              </section>
              <section className="wd-paneeli">
                <h3>{vt('weddingSpaces')}</h3>
                <Pallot rivit={v.weddingSpaces[dataLang]} />
              </section>
            </div>
          </Osio>

          <Osio otsikko={vt('stylesItFits').replace('{name}', nimi)}>
            <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
              {tyypit.map((w) => (
                <L key={w.slug} to={`/wedding-types/${w.slug}`} className="ev-kortti">
                  <div className="ev-kortti-kuva"><Kuva src={w.heroImage} alt={w.heroAlt[dataLang]} sizes={RIVI_3} /></div>
                  <div className="ev-kortti-sisus">
                    <h3>{w.name[dataLang]}</h3>
                    <p className="ev-kortti-teksti">{w.tagline[dataLang]}</p>
                  </div>
                </L>
              ))}
            </div>
          </Osio>
        </>
      ) : (
        /* Hotellilla ei ole sopimusta kanssamme: vain perustiedot ja paikkakunnan kuva, jonka alla lukee, mistä se on. */
        <section className="wd-hero">
          <div className="ev-sisus">
            <div className="wd-perus">
              <div className="wd-perus-tiedot">
                <div className="wd-murut"><PageBreadcrumb label={nimi} /></div>
                <h1>{o.h1}</h1>
                <dl className="wd-tiedot">
                  <div><dt>{pickLocalized(PAIKKA, lang)}</dt><dd>{v.region[dataLang]}</dd></div>
                  <div><dt>{pickLocalized(HAAT, lang)}</dt><dd>{pickLocalized(HAAT_ARVO[v.haat], lang)}</dd></div>
                  <div><dt>{pickLocalized(VIERAITA, lang)}</dt><dd>{v.capacity.min}–{v.capacity.max}</dd></div>
                  <div><dt>{jarjestaa ? vt('weddingSpaces') : pickLocalized(TILAT, lang)}</dt><dd><ul>{v.weddingSpaces[dataLang].map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
                  <div><dt>{pickLocalized(AUKI, lang)}</dt><dd>{venueAuki(v, lang)}</dd></div>
                  {jarjestaa && <div><dt>{tr.nav.types}</dt><dd><ul>{tyypit.map((w) => <li key={w.slug}><L to={`/wedding-types/${w.slug}`} className="wd-linkki">{w.name[dataLang]}</L></li>)}</ul></dd></div>}
                </dl>
                {!jarjestaa && <p className="wd-perus-kysymme">{pickLocalized(KYSYMME_LAUSE, lang)}</p>}
                {v.googlePlaceId && <p className="wd-arviolinkki"><a href={googleReviewsUrl(v.googlePlaceId)} target="_blank" rel="nofollow noopener" className="wd-linkki">{pickLocalized(ARVOSTELUT, lang)}</a></p>}
              </div>
              <div className="wd-perus-toiminta">
                {napit}
                <p className="wd-pieni">{pickLocalized(PALKKIOLAUSE, lang)}</p>
              </div>
              <figure className="wd-perus-kuva">
                <div><Kuva src={kuva.src} alt={kuva.alt} position={kuva.position} sizes="(min-width: 1024px) 480px, 94vw" eager /></div>
                <figcaption>{kuva.teksti}</figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      {loc && (
        <Osio otsikko={loc.name[dataLang]} oikea={<L to={`/locations/${loc.slug}`} className="ev-nappi ev-nappi--toinen">{pickLocalized(PAIKKAKUNTA, lang)}<Nuoli /></L>}>
          <div className="wd-paneeli">
            <p>{loc.intro[dataLang]}</p>
            <p>{loc.seasonNote[dataLang]} {loc.highlight[dataLang]}</p>
            <dl className="wd-tiedot wd-kentta-rivi"><div><dt>{tr.sections.airport}</dt><dd>{kentta(loc, dataLang)}</dd></div></dl>
          </div>
        </Osio>
      )}

      {muut.length > 0 && (
        <Osio otsikko={vt('compareNearby')} oikea={<L to="/venues" className="ev-nappi ev-nappi--toinen">{tr.cta.seeAllVenues}<Nuoli /></L>}>
          <FeaturedPartnerSlot placement="venue_related" locale={lang} />
          <div className="ev-kortit ev-kortit--3">
            {muut.map((x) => <VenueCard key={x.slug} venue={x} sid="venue_related" />)}
          </div>
        </Osio>
      )}

      <Osio id="quote" otsikko={vt('getQuoteFor')} johdanto={perakkain(lang, vt('leadIntro'), tr.contact.formSub)}>
        <LeadForm presetVenue={v.name} presetLocation={v.locationSlug} />
      </Osio>

      <KuvienTekijat pohja="#E4EDF8" kumppanit kuvat={[
        { nimi: kuva.alt, credit: kuva.credit },
        ...venueTekijat(muut, lang),
        ...(v.kumppani ? tyypit.map((w) => ({ nimi: w.heroAlt[dataLang], credit: w.heroCredit })) : []),
      ]} />
    </div>
  );
}
