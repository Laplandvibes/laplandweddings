import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import L from '../components/L';
import Kuva, { KORTTI_4 } from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { cardBlurb } from '../lib/cardBlurb';
import { locations, locationImage } from '../data/locations';
import { ylakuva } from '../data/ylakuvat';
import { pickLocalized } from '../data/localized';

export default function Locations() {
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot('/locations');
  const hero = ylakuva('/locations');
  return (
    <div className="wd-sivu">
      <SEO
        title={o.title}
        description={o.description}
        path="/locations"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: locations.map((l, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `https://laplandweddings.fi/locations/${l.slug}`,
            name: l.name[dataLang],
          })),
        }}
      />
      <PageHero title={o.h1} lead={tr.locations.indexIntro} photo={hero.src} photoAlt={pickLocalized(hero.alt, lang)} position={hero.position}>
        <div className="wd-teko">
          <L to="/venues" className="ev-nappi ev-nappi--teko">{tr.cta.seeAllVenues}<Nuoli /></L>
          <L to="/contact" className="ev-nappi wd-nappi-reuna">{tr.cta.getThreeQuotes}<Nuoli /></L>
        </div>
      </PageHero>
      <Osio>
        <div className="ev-kortit">
          {locations.map((loc) => {
            const k = locationImage(loc);
            return (
              <L key={loc.slug} to={`/locations/${loc.slug}`} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={k.src} alt={k.alt[dataLang]} sizes={KORTTI_4} /></div>
                <div className="ev-kortti-sisus">
                  <p className="wd-kortin-paikka">{loc.region[dataLang]}</p>
                  <h2>{loc.name[dataLang]}</h2>
                  <p className="ev-kortti-teksti">{cardBlurb(loc.intro[dataLang], 130)}</p>
                  <dl className="wd-rivit">
                    <div><dt>{tr.sections.airport}</dt><dd>{loc.airport}, {loc.airportDistanceKm} km</dd></div>
                  </dl>
                  <span className="ev-linkki">{tr.cta.learnMore}<Nuoli /></span>
                </div>
              </L>
            );
          })}
        </div>
      </Osio>
      <KuvienTekijat
        pohja="#E4EDF8"
        kuvat={[
          { nimi: pickLocalized(hero.alt, lang), credit: hero.credit },
          ...locations.map((l) => ({ nimi: locationImage(l).alt[dataLang], credit: locationImage(l).credit })),
        ]}
      />
    </div>
  );
}
