import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { ylakuva } from '../data/ylakuvat';
import { pickLocalized } from '../data/localized';

/** Hääkysely omalla sivullaan. Yläpalkin nappi, etusivun kyselypaneeli ja muiden sivujen kyselylinkit tulevat tänne. */
export default function Contact() {
  const { lang, tr } = useLang();
  const o = useOtsikot('/contact');
  const hero = ylakuva('/contact');
  return (
    <div className="wd-sivu">
      <SEO title={o.title} description={o.description} path="/contact" />
      <PageHero title={o.h1} lead={tr.contact.subtitle} photo={hero.src} photoAlt={pickLocalized(hero.alt, lang)} position={hero.position}>
        <div className="wd-teko">
          <a href="#quote" className="ev-nappi ev-nappi--teko">{tr.cta.getThreeQuotes}<Nuoli suunta="alas" /></a>
        </div>
      </PageHero>
      <Osio id="quote" otsikko={tr.planners.threeQuotesTitle} johdanto={tr.contact.formSub}>
        <LeadForm />
      </Osio>
      <KuvienTekijat pohja="#E4EDF8" kuvat={[{ nimi: pickLocalized(hero.alt, lang), credit: hero.credit }]} />
    </div>
  );
}
