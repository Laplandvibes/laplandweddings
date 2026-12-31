import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { googleReviewsUrl } from '../data/googleReviews';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import L from '../components/L';
import VenueCard, { VIERAITA } from '../components/VenueCard';
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot';
import KuvienTekijat from '../components/KuvienTekijat';
import Kuva, { RIVI_3 } from '../components/Kuva';
import { Nuoli, Osio, Pallot } from '../components/evOsat';
import { getVenueBySlug, venues } from '../data/venues';
import { weddingTypes } from '../data/weddingTypes';
import { priceTierLabel } from '../data/hintataso';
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
  | 'open'
  | 'yearRound'
  | 'winterSeason'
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
  open: {
    en: 'Open', fi: 'Aukiolo', de: 'Geöffnet', ja: '営業',
    es: 'Apertura', 'pt-BR': 'Funcionamento', 'zh-CN': '开放', ko: '운영',
    fr: 'Ouverture', it: 'Apertura', nl: 'Geopend', sv: 'Öppet',
  },
  yearRound: {
    en: 'Year-round', fi: 'Ympäri vuoden', de: 'Ganzjährig', ja: '通年',
    es: 'Todo el año', 'pt-BR': 'O ano todo', 'zh-CN': '全年', ko: '연중',
    fr: 'Toute l’année', it: 'Tutto l’anno', nl: 'Het hele jaar', sv: 'Året runt',
  },
  winterSeason: {
    en: 'winter season', fi: 'talvikausi', de: 'Wintersaison', ja: '冬季',
    es: 'temporada de invierno', 'pt-BR': 'temporada de inverno', 'zh-CN': '冬季', ko: '겨울 시즌',
    fr: 'saison hivernale', it: 'stagione invernale', nl: 'winterseizoen', sv: 'vintersäsong',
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
    en: 'We do not represent this venue and cannot book it for you. We answer questions and tell you who to contact.',
    fi: 'Emme edusta tätä paikkaa emmekä voi varata sitä. Vastaamme kysymyksiin ja kerromme, keneen otatte yhteyttä.',
    de: 'Wir vertreten diesen Ort nicht und können ihn nicht buchen. Wir beantworten Fragen und sagen Ihnen, an wen Sie sich wenden können.',
    ja: '私たちはこの会場の代理ではなく、予約もできません。ご質問に答え、誰に連絡すればよいかをお伝えします。',
    es: 'No representamos a este lugar ni podemos reservarlo. Respondemos a sus preguntas y les decimos con quién ponerse en contacto.',
    'pt-BR': 'Não representamos este local e não podemos reservá-lo. Respondemos às suas perguntas e dizemos com quem entrar em contato.',
    'zh-CN': '我们不代表这个场地，也不能预订它。我们会回答问题，并告诉你们该联系谁。',
    ko: '저희는 이 장소를 대리하지 않으며 예약해 드릴 수 없습니다. 질문에 답변드리고 어디에 연락하면 되는지 알려 드립니다.',
    fr: 'Nous ne représentons pas ce lieu et ne pouvons pas le réserver. Nous répondons aux questions et vous disons qui contacter.',
    it: 'Non rappresentiamo questo luogo e non possiamo prenotarlo. Rispondiamo alle domande e vi diciamo chi contattare.',
    nl: 'We vertegenwoordigen deze locatie niet en kunnen die niet boeken. We beantwoorden vragen en vertellen met wie u contact opneemt.',
    sv: 'Vi representerar inte den här platsen och kan inte boka den. Vi svarar på frågor och berättar vem ni ska kontakta.',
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
  const muut = venues.filter((x) => x.locationSlug === v.locationSlug && x.slug !== v.slug).slice(0, 3);

  return (
    <div className="wd-sivu">
      <SEO
        title={o.title}
        description={o.description}
        path={`/venues/${v.slug}`}
        image={KUVAT[v.image]?.src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'EventVenue',
          name: v.name,
          description: v.description[dataLang],
          url: `https://laplandweddings.fi/venues/${v.slug}`,
          address: { '@type': 'PostalAddress', addressLocality: v.region[dataLang], addressCountry: 'FI' },
          maximumAttendeeCapacity: v.capacity.max,
        }}
      />
      <PageHero title={o.h1} lead={v.description[dataLang]} photo={v.image} photoAlt={v.imageAlt[dataLang]} crumb={nimi}>
        <dl className="wd-tiedot">
          <div><dt>{pickLocalized(VIERAITA, lang)}</dt><dd>{v.capacity.min}–{v.capacity.max}</dd></div>
          <div><dt>{tr.sections.priceRange}</dt><dd>{priceTierLabel(v.priceTier, lang)}</dd></div>
          {!v.aukiKuvauksessa && <div><dt>{vt('open')}</dt><dd>{v.yearRound ? vt('yearRound') : vt('winterSeason')}</dd></div>}
        </dl>
        <div className="wd-teko">
          <a href="#quote" className="ev-nappi ev-nappi--teko" data-umami-event="cta_quote_venue">{vt('tailoredProposal')}<Nuoli suunta="alas" /></a>
          {/* Linkki vie juuri tämän hotellin omalle varaussivulle. Jos kumppanilla ei ole hotellia, nappi lupaa vain paikkakunnan majoitukset. */}
          <a href={venueLodgingLink({ slug: v.slug, ...VENUE_BOOKING[v.slug], town: paikka }, lang)} target="_blank" rel={AFFILIATE_REL} className="ev-nappi wd-nappi-reuna">
            {venueIsBookable(v.slug, lang) ? vt('checkPrices') : vt('seeStaysIn').replace('{town}', lang === 'fi' ? PAIKASSA[paikka] ?? paikka : paikka)}
            <Nuoli suunta="ulos" />
          </a>
        </div>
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
          {weddingTypes.filter((w) => v.weddingTypeSlugs.includes(w.slug)).map((w) => (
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

      {muut.length > 0 && (
        <Osio otsikko={vt('compareNearby')} oikea={<L to="/venues" className="ev-nappi ev-nappi--toinen">{tr.cta.seeAllVenues}<Nuoli /></L>}>
          <FeaturedPartnerSlot placement="venue_related" locale={lang} />
          <div className="ev-kortit ev-kortit--3">
            {muut.map((x) => <VenueCard key={x.slug} venue={x} sid="venue_related" />)}
          </div>
        </Osio>
      )}

      <Osio id="quote" otsikko={vt('getQuoteFor')} johdanto={vt('leadIntro')}>
        <LeadForm presetVenue={v.name} presetLocation={v.locationSlug} />
      </Osio>

      <KuvienTekijat pohja="#E4EDF8" kumppanit kuvat={weddingTypes.filter((w) => v.weddingTypeSlugs.includes(w.slug)).map((w) => ({ nimi: w.heroAlt[dataLang], credit: w.heroCredit }))} />
    </div>
  );
}
