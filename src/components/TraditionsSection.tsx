import { use } from 'react';
import L from './L';
import Kuva, { RIVI_4 } from './Kuva';
import { Nuoli, Osio } from './evOsat';
import { useLang } from '../i18n/LangContext';
import { HOME_SLUGS, TRADITION_IMAGES, loadTraditions } from '../data/traditions';

/**
 * Etusivun hääperinteet: neljä oikeaa tapaa, joista jokainen vie omaan kohtaansa perinnesivulla. Tekstit ladataan vain lukijan
 * kielellä, joten osa piirretään <Suspense>-kehyksen sisällä. Kuvien tekijät ovat sivun lopussa (KuvienTekijat).
 */
export default function TraditionsSection() {
  const { lang, dataLang } = useLang();
  const { home } = use(loadTraditions(lang));

  return (
    <Osio
      yla="jaa" ala="lumi"
      otsikko={home.title}
      johdanto={home.intro}
      oikea={<L to="/traditions" data-umami-event="cta_traditions_all" className="ev-nappi ev-nappi--toinen">{home.allTraditions}<Nuoli /></L>}
    >
      <div className="ev-kortit ev-kortit--rivit">
        {HOME_SLUGS.map((slug) => {
          const item = home.items[slug];
          const kuva = TRADITION_IMAGES[slug];
          if (!item || !kuva) return null;
          return (
            <L key={slug} to={`/traditions#${slug}`} data-umami-event="traditions_card" data-umami-event-tradition={slug} className="ev-kortti">
              <div className="ev-kortti-kuva"><Kuva src={kuva.src} alt={kuva.alt[dataLang]} sizes={RIVI_4} position={kuva.position} /></div>
              <div className="ev-kortti-sisus">
                <h3>{item.title}</h3>
                <p className="ev-kortti-teksti">{item.teaser}</p>
                <span className="ev-linkki">{home.readMore}<Nuoli /></span>
              </div>
            </L>
          );
        })}
      </div>
    </Osio>
  );
}
