import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import { venueTekijat } from '../lib/venueKuva';
import LeadForm from '../components/LeadForm';
import L from '../components/L';
import Kuva, { RIVI_4 } from '../components/Kuva';
import VenueCard from '../components/VenueCard';
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio, Pallot } from '../components/evOsat';
import { kentta, locations, locationImage } from '../data/locations';
import { getVenueBySlug, venueJarjestys } from '../data/venues';
import { KUVAT } from '../data/kuvat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { cardBlurb } from '../lib/cardBlurb';
import { pickLocalized, type Localized } from '../data/localized';
import { ui } from '../data/uiStrings';
import NotFound from './NotFound';

const P: Record<'venuesInRegion' | 'kaikki', Localized<string>> = {
  kaikki: {
    fi: 'Kaikki paikkakunnat', en: 'All regions', de: 'Alle Regionen', ja: 'すべての地域', es: 'Todas las regiones', 'pt-BR': 'Todas as regiões',
    'zh-CN': '所有地区', ko: '모든 지역', fr: 'Toutes les régions', it: 'Tutte le regioni', nl: 'Alle regio’s', sv: 'Alla regioner',
  },
  venuesInRegion: {
    fi: 'Hotellit ja paikat tällä alueella',
    en: 'Hotels and places in this region',
    de: 'Hotels und Orte in dieser Region',
    ja: 'この地域のホテルと会場',
    es: 'Hoteles y lugares en esta región',
    'pt-BR': 'Hotéis e lugares nesta região',
    'zh-CN': '该地区的酒店和场地',
    ko: '이 지역의 호텔과 장소',
    fr: 'Hôtels et lieux dans cette région',
    it: 'Hotel e luoghi in questa regione',
    nl: 'Hotels en locaties in deze regio',
    sv: 'Hotell och platser i den här regionen',
  },
};

export default function LocationPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot(`/locations/${slug}`);
  const loc = locations.find((l) => l.slug === slug);
  if (!loc || !o) return <NotFound />;

  const venues = loc.venueSlugs.map(getVenueBySlug).filter((v): v is NonNullable<ReturnType<typeof getVenueBySlug>> => !!v).sort((a, b) => venueJarjestys(a) - venueJarjestys(b));
  const jarjestavat = venues.filter((v) => v.haat === 'jarjestaa').length;
  const kuva = locationImage(loc);
  // Neljä seuraavaa paikkakuntaa samassa järjestyksessä kuin luettelossa, jotta jokaiselta sivulta pääsee eri paikkoihin.
  const i = locations.indexOf(loc);
  const muut = [1, 2, 3, 4].map((n) => locations[(i + n) % locations.length]);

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
          <div><dt>{tr.sections.airport}</dt><dd>{kentta(loc, dataLang)}</dd></div>
          {jarjestavat > 0 && <div><dt>{ui('eyebrowVenues', lang)}</dt><dd>{jarjestavat}</dd></div>}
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

      <Osio otsikko={ui('eyebrowRegions', lang)} oikea={<L to="/locations" className="ev-nappi ev-nappi--toinen">{pickLocalized(P.kaikki, lang)}<Nuoli /></L>}>
        <div className="ev-kortit ev-kortit--rivit">
          {muut.map((m) => {
            const k = locationImage(m);
            return (
              <L key={m.slug} to={`/locations/${m.slug}`} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={k.src} alt={k.alt[dataLang]} sizes={RIVI_4} /></div>
                <div className="ev-kortti-sisus">
                  <h3>{m.name[dataLang]}</h3>
                  <p className="ev-kortti-teksti">{cardBlurb(m.intro[dataLang], 90)}</p>
                </div>
              </L>
            );
          })}
        </div>
      </Osio>

      <Osio id="quote" otsikko={tr.contact.formTitle} johdanto={tr.contact.formSub}>
        <LeadForm presetLocation={loc.slug} />
      </Osio>

      <KuvienTekijat pohja="#E4EDF8" kuvat={[...[loc, ...muut].map((l) => ({ nimi: locationImage(l).alt[dataLang], credit: locationImage(l).credit })), ...venueTekijat(venues, lang)]} />
    </div>
  );
}
