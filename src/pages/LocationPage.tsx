import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import L from '../components/L';
import VenueCard from '../components/VenueCard';
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio, Pallot } from '../components/evOsat';
import { locations, locationImage } from '../data/locations';
import { getVenueBySlug } from '../data/venues';
import { KUVAT } from '../data/kuvat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { pickLocalized, type Localized } from '../data/localized';
import { ui } from '../data/uiStrings';
import NotFound from './NotFound';

const P: Record<'venuesInRegion', Localized<string>> = {
  venuesInRegion: {
    en: 'Wedding venues in this region',
    fi: 'Hääpaikat tällä alueella',
    de: 'Hochzeitslocations in dieser Region',
    ja: 'この地域の結婚式会場',
    es: 'Lugares para bodas en esta región',
    'pt-BR': 'Locais para casamento nesta região',
    'zh-CN': '该地区的婚礼场地',
    ko: '이 지역의 웨딩 장소',
    fr: 'Lieux de mariage dans cette région',
    it: 'Location per matrimoni in questa regione',
    nl: 'Trouwlocaties in deze regio', sv: 'Bröllopsplatser i den här regionen',
  },
};

export default function LocationPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot(`/locations/${slug}`);
  const loc = locations.find((l) => l.slug === slug);
  if (!loc || !o) return <NotFound />;

  const venues = loc.venueSlugs.map(getVenueBySlug).filter((v): v is NonNullable<ReturnType<typeof getVenueBySlug>> => !!v);
  const kuva = locationImage(loc);

  return (
    <div className="wd-sivu">
      <SEO
        title={o.title}
        description={o.description}
        path={`/locations/${loc.slug}`}
        image={KUVAT[kuva.src]?.src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Place',
          name: loc.name[dataLang],
          description: loc.intro[dataLang],
          address: { '@type': 'PostalAddress', addressLocality: loc.name.fi, addressCountry: 'FI' },
        }}
      />
      <PageHero title={o.h1} lead={loc.intro[dataLang]} photo={kuva.src} photoAlt={kuva.alt[dataLang]} crumb={loc.name[dataLang]}>
        <dl className="wd-tiedot">
          <div><dt>{tr.sections.airport}</dt><dd>{loc.airport}, {loc.airportDistanceKm} km</dd></div>
          {venues.length > 0 && <div><dt>{ui('eyebrowVenues', lang)}</dt><dd>{venues.length}</dd></div>}
        </dl>
        <div className="wd-teko">
          <a href="#quote" className="ev-nappi ev-nappi--teko" data-umami-event="cta_quote_location">{tr.cta.getThreeQuotes}<Nuoli suunta="alas" /></a>
          {venues.length > 0
            ? <a href="#venues" className="ev-nappi wd-nappi-reuna">{tr.cta.seeVenues}<Nuoli suunta="alas" /></a>
            : <L to="/venues" className="ev-nappi wd-nappi-reuna">{tr.cta.seeAllVenues}<Nuoli /></L>}
        </div>
      </PageHero>

      <Osio>
        <div className="wd-kolme">
          <section className="wd-paneeli">
            <h2>{tr.sections.bestFor}</h2>
            <Pallot rivit={loc.bestFor[dataLang]} />
          </section>
          <section className="wd-paneeli">
            <h2>{tr.sections.season}</h2>
            <p>{loc.seasonNote[dataLang]}</p>
          </section>
          <section className="wd-paneeli">
            <h2>{ui('highlight', lang)}</h2>
            <p>{loc.highlight[dataLang]}</p>
          </section>
        </div>
      </Osio>

      {venues.length > 0 && (
        <Osio id="venues" otsikko={pickLocalized(P.venuesInRegion, lang)}>
          <FeaturedPartnerSlot placement="location_venues" locale={lang} />
          <div className="ev-kortit ev-kortit--3">
            {venues.map((v) => <VenueCard key={v.slug} venue={v} sid="location" />)}
          </div>
        </Osio>
      )}

      <Osio id="quote" otsikko={tr.contact.formTitle} johdanto={tr.contact.formSub}>
        <LeadForm presetLocation={loc.slug} />
      </Osio>

      <KuvienTekijat pohja="#E4EDF8" kuvat={[{ nimi: kuva.alt[dataLang], credit: kuva.credit }]} />
    </div>
  );
}
