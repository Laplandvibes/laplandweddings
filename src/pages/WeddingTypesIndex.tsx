import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import L from '../components/L';
import Kuva, { KORTTI_3 } from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import { VIERAITA } from '../components/VenueCard';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { cardBlurb } from '../lib/cardBlurb';
import { weddingTypes } from '../data/weddingTypes';
import { ylakuva } from '../data/ylakuvat';
import { pickLocalized } from '../data/localized';

export default function WeddingTypesIndex() {
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot('/wedding-types');
  const hero = ylakuva('/wedding-types');
  return (
    <div className="wd-sivu">
      <SEO title={o.title} description={o.description} path="/wedding-types" />
      <PageHero title={o.h1} lead={tr.types.indexIntro} photo={hero.src} photoAlt={pickLocalized(hero.alt, lang)} position={hero.position}>
        <div className="wd-teko">
          <L to="/venues" className="ev-nappi ev-nappi--teko">{tr.cta.seeVenues}<Nuoli /></L>
          <L to="/contact" className="ev-nappi wd-nappi-reuna">{tr.cta.getThreeQuotes}<Nuoli /></L>
        </div>
      </PageHero>
      <Osio>
        <div className="ev-kortit ev-kortit--3">
          {weddingTypes.map((wt) => (
            <L key={wt.slug} to={`/wedding-types/${wt.slug}`} className="ev-kortti">
              <div className="ev-kortti-kuva"><Kuva src={wt.heroImage} alt={wt.heroAlt[dataLang]} sizes={KORTTI_3} /></div>
              <div className="ev-kortti-sisus">
                <h2>{wt.name[dataLang]}</h2>
                <p className="ev-kortti-teksti">{cardBlurb(wt.description[dataLang], 170)}</p>
                <dl className="wd-rivit">
                  <div><dt>{pickLocalized(VIERAITA, lang)}</dt><dd>{pickLocalized(wt.capacity, lang)}</dd></div>
                  <div><dt>{tr.sections.season}</dt><dd>{wt.bestSeason[dataLang]}</dd></div>
                </dl>
                <span className="ev-linkki">{tr.cta.learnMore}<Nuoli /></span>
              </div>
            </L>
          ))}
        </div>
      </Osio>
      <KuvienTekijat
        pohja="#E4EDF8"
        kuvat={[
          { nimi: pickLocalized(hero.alt, lang), credit: hero.credit },
          ...weddingTypes.map((w) => ({ nimi: w.heroAlt[dataLang], credit: w.heroCredit })),
        ]}
      />
    </div>
  );
}
