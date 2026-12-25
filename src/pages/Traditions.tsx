import { use } from 'react';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import L from '../components/L';
import Kuva from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import {
  HERO_IMAGE, INTRO_SOURCE, SAMI_SOURCE, TRADITION_IMAGES, TRADITION_KIND, TRADITION_SOURCES, loadTraditions, type TraditionSlug,
} from '../data/traditions';

/**
 * Suomalaiset hääperinteet lähteineen. Kuvalliset tavat ovat omina isoina juttuinaan, ja kolme kuvatonta tapaa on vierekkäin samalla rivillä,
 * jotta sivulle ei jää yksinäistä tekstipalstaa. Tekstit: src/data/traditions/<kieli>.ts.
 */
const RIVIT: TraditionSlug[][] = [
  ['bridal-sauna'], ['wedding-crashers'], ['wedding-waltz'], ['bride-kidnapping', 'maid-of-honour', 'sahti'], ['bridal-crown'], ['fell-chapels'],
];

function Lahteet({ otsikko, lahteet }: { otsikko: string; lahteet: { label: string; url: string }[] }) {
  return (
    <div className="wd-lahteet">
      <b>{otsikko}</b>{' '}
      <ul>{lahteet.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noopener">{l.label}</a></li>)}</ul>
    </div>
  );
}

export default function Traditions() {
  const { lang, dataLang } = useLang();
  const { page } = use(loadTraditions(lang));
  const o = useOtsikot('/traditions');

  const sisus = (slug: TraditionSlug) => {
    const item = page.items[slug];
    return (
      <>
        <p className="wd-ylarivi">{page.kind[TRADITION_KIND[slug]]}</p>
        <h2>{item.title}</h2>
        {item.body.map((p) => <p key={p}>{p}</p>)}
        {item.inLapland && <div className="wd-nosto"><b>{page.inLaplandLabel}</b><p>{item.inLapland}</p></div>}
        <Lahteet otsikko={page.sourcesLabel} lahteet={TRADITION_SOURCES[slug]} />
      </>
    );
  };

  return (
    <div className="wd-sivu">
      <SEO title={o.title} description={o.description} path="/traditions" />
      <PageHero title={o.h1} lead={page.heroSubtitle} photo={HERO_IMAGE.src} photoAlt={HERO_IMAGE.alt[dataLang]} position={HERO_IMAGE.position}>
        <div className="wd-teko">
          <L to="/venues" className="ev-nappi ev-nappi--teko" data-umami-event="cta_traditions_venues">{page.cta.venues}<Nuoli /></L>
          <L to="/contact" className="ev-nappi wd-nappi-reuna" data-umami-event="cta_traditions_enquiry">{page.cta.enquiry}<Nuoli /></L>
        </div>
      </PageHero>

      <Osio>
        <div className="wd-kaksi">
          <div className="wd-paneeli">
            {page.intro.map((p) => <p key={p}>{p}</p>)}
            <Lahteet otsikko={page.sourcesLabel} lahteet={[INTRO_SOURCE]} />
          </div>
          <nav aria-label={page.tocLabel} className="wd-paneeli">
            <h2>{page.tocLabel}</h2>
            <ul className="wd-sisallys">
              {RIVIT.flat().map((slug) => <li key={slug}><a href={`#${slug}`}>{page.items[slug].title}<Nuoli suunta="alas" /></a></li>)}
            </ul>
          </nav>
        </div>
      </Osio>

      <Osio>
        {RIVIT.map((rivi, i) => {
          if (rivi.length > 1) {
            return (
              <div key={rivi[0]} className="wd-kolme wd-jutut">
                {rivi.map((slug) => <article key={slug} id={slug} className="wd-paneeli wd-juttu-pieni">{sisus(slug)}</article>)}
              </div>
            );
          }
          const slug = rivi[0];
          const kuva = TRADITION_IMAGES[slug];
          return (
            <article key={slug} id={slug} className={`wd-juttu${kuva ? ' wd-juttu--kuvalla' : ''}${i % 2 === 1 ? ' wd-juttu--peili' : ''}`}>
              {kuva && <div className="wd-juttu-kuva"><Kuva src={kuva.src} alt={kuva.alt[dataLang]} sizes="(min-width: 1536px) 700px, (min-width: 1024px) 48vw, 94vw" position={kuva.position} /></div>}
              <div className="wd-juttu-teksti">{sisus(slug)}</div>
            </article>
          );
        })}
      </Osio>

      <Osio>
        <section className="wd-paneeli">
          <h2>{page.sami.title}</h2>
          {page.sami.body.map((p) => <p key={p}>{p}</p>)}
          <Lahteet otsikko={page.sourcesLabel} lahteet={[SAMI_SOURCE]} />
        </section>
      </Osio>

      <Osio>
        <section className="wd-paneeli wd-huomio">
          <div>
            <h2 className="wd-paneeli-ots">{page.cta.title}</h2>
            <p>{page.cta.body}</p>
          </div>
          <div className="wd-teko">
            <L to="/contact" className="ev-nappi ev-nappi--teko" data-umami-event="cta_traditions_enquiry">{page.cta.enquiry}<Nuoli /></L>
            <L to="/venues" className="ev-nappi wd-nappi-reuna" data-umami-event="cta_traditions_venues">{page.cta.venues}<Nuoli /></L>
          </div>
        </section>
      </Osio>

      <KuvienTekijat
        pohja="#E4EDF8"
        kuvat={[
          { nimi: HERO_IMAGE.alt[dataLang], credit: HERO_IMAGE.credit },
          ...RIVIT.flat().map((slug) => { const k = TRADITION_IMAGES[slug]; return k && { nimi: k.alt[dataLang], credit: k.credit }; }),
        ]}
      />
    </div>
  );
}
