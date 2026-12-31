import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import L from '../components/L';
import VenueCard, { VIERAITA } from '../components/VenueCard';
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio, Pallot } from '../components/evOsat';
import { weddingTypes } from '../data/weddingTypes';
import { getVenueBySlug, venueJarjestys } from '../data/venues';
import { KUVAT } from '../data/kuvat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { venueTekijat } from '../lib/venueKuva';
import { pickLocalized, type Localized } from '../data/localized';
import NotFound from './NotFound';

const P: Record<'suitableVenues', Localized<string>> = {
  suitableVenues: {
    en: 'Suitable venues',
    fi: 'Sopivat paikat',
    de: 'Passende Locations',
    ja: '適した会場',
    es: 'Lugares adecuados',
    'pt-BR': 'Locais adequados',
    'zh-CN': '合适的场地',
    ko: '어울리는 웨딩 장소',
    fr: 'Lieux adaptés',
    it: 'Location adatte',
    nl: 'Geschikte locaties', sv: 'Lämpliga platser',
  },
};

/** Mihin kohtaan kuvan aihe jää, kun kuva rajautuu kapeaksi (object-position). Tiedostoihin ei kosketa. */
const KOHTA: Record<string, string> = {
  'northern-lights': '50% 40%', 'snow-chapel': '50% 62%', 'glass-igloo': '62% 50%', 'midnight-sun': '50% 62%', elopement: '50% 30%', 'vow-renewal': '50% 70%',
};

export default function WeddingTypePage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot(`/wedding-types/${slug}`);
  const wt = weddingTypes.find((w) => w.slug === slug);
  if (!wt || !o) return <NotFound />;

  const venues = wt.venueSlugs.map(getVenueBySlug).filter((v): v is NonNullable<ReturnType<typeof getVenueBySlug>> => !!v).sort((a, b) => venueJarjestys(a) - venueJarjestys(b));

  return (
    <div className="wd-sivu">
      <SEO title={o.title} description={o.description} path={`/wedding-types/${wt.slug}`} image={KUVAT[wt.heroImage]?.src} />
      <PageHero title={o.h1} lead={wt.description[dataLang]} photo={wt.heroImage} photoAlt={wt.heroAlt[dataLang]} position={KOHTA[wt.slug]} caption={wt.heroCaption?.[dataLang]} crumb={wt.name[dataLang]}>
        <dl className="wd-tiedot">
          <div><dt>{pickLocalized(VIERAITA, lang)}</dt><dd>{pickLocalized(wt.capacity, lang)}</dd></div>
          <div><dt>{tr.sections.season}</dt><dd>{wt.bestSeason[dataLang]}</dd></div>
        </dl>
        <div className="wd-teko">
          <a href="#quote" className="ev-nappi ev-nappi--teko" data-umami-event="cta_quote_type">{tr.cta.getThreeQuotes}<Nuoli suunta="alas" /></a>
          <a href="#venues" className="ev-nappi wd-nappi-reuna">{tr.cta.seeVenues}<Nuoli suunta="alas" /></a>
        </div>
      </PageHero>

      <Osio>
        <div className="wd-kaksi">
          <section className="wd-paneeli">
            <h2>{tr.sections.features}</h2>
            <Pallot rivit={wt.highlights[dataLang]} />
          </section>
          <section className="wd-paneeli">
            <h2>{tr.sections.considerations}</h2>
            <Pallot rivit={wt.considerations[dataLang]} />
            <L to="/pricing" className="ev-linkki wd-osan-nappi">{tr.nav.pricing}<Nuoli /></L>
          </section>
        </div>
      </Osio>

      {venues.length > 0 && (
        <Osio id="venues" otsikko={pickLocalized(P.suitableVenues, lang)} oikea={<L to="/venues" className="ev-nappi ev-nappi--toinen">{tr.cta.seeAllVenues}<Nuoli /></L>}>
          <FeaturedPartnerSlot placement="wedding_type_venues" locale={lang} />
          <div className="ev-kortit ev-kortit--3">
            {venues.map((v) => <VenueCard key={v.slug} venue={v} sid="wedding_type" />)}
          </div>
        </Osio>
      )}

      <Osio id="quote" otsikko={tr.contact.formTitle} johdanto={tr.contact.formSub}>
        <LeadForm presetWeddingType={wt.slug} />
      </Osio>

      <KuvienTekijat pohja="#E4EDF8" kuvat={[{ nimi: wt.heroAlt[dataLang], credit: wt.heroCredit }, ...venueTekijat(venues, lang)]} />
    </div>
  );
}
