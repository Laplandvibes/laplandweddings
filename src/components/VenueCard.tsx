import L from './L';
import Kuva, { KORTTI_3, RIVI_3 } from './Kuva';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';
import { cardBlurb } from '../lib/cardBlurb';
import { venueAuki, venueKuva } from '../lib/venueKuva';
import type { Venue } from '../data/venues';
import { ui } from '../data/uiStrings';
import { Nuoli } from './evOsat';

/**
 * Hääpaikan kortti, sama joka sivulla. Koko kortti on yksi linkki hääpaikan omalle sivulle, jossa ovat Google-arvio päiväyksineen ja kysely.
 * Kortissa ei ole merkkejä eikä Pyydä tarjous -nappia (Vesa 19.10.2026): meillä ei ole sopimusta hääpaikkojen kanssa.
 * Perustiedot ovat jokaisessa kortissa samassa kohdassa: paikka, nimi, vieraiden määrä, aukiolo ja mistä kuva on. Kuva on paikkakunnalta,
 * ei hotellista. Kuvaus ja hotellin oma kuva näkyvät vain yhteistyökumppanilla (venues.ts, kenttä kumppani).
 */
const VIEW: Localized<string> = {
  fi: 'Tutustu hääpaikkaan', en: 'View the venue', de: 'Zur Location', ja: '会場を見る', es: 'Ver el lugar', 'pt-BR': 'Ver o local',
  'zh-CN': '查看场地', ko: '웨딩 장소 보기', fr: 'Voir le lieu', it: 'Scopri la location', nl: 'Bekijk de locatie', sv: 'Se platsen',
};
export const VIERAITA: Localized<string> = {
  fi: 'Vieraita', en: 'Guests', de: 'Gäste', ja: 'ゲスト', es: 'Invitados', 'pt-BR': 'Convidados', 'zh-CN': '宾客', ko: '하객',
  fr: 'Invités', it: 'Ospiti', nl: 'Gasten', sv: 'Gäster',
};

export const AUKI: Localized<string> = {
  fi: 'Aukiolo', en: 'Open', de: 'Geöffnet', ja: '営業', es: 'Apertura', 'pt-BR': 'Funcionamento', 'zh-CN': '开放', ko: '운영',
  fr: 'Ouverture', it: 'Apertura', nl: 'Geopend', sv: 'Öppet',
};

export default function VenueCard({ venue: v, sid, rivi = false, taso = 'h3' }: { venue: Venue; sid: string; /** Puhelimella kapea rivikortti. */ rivi?: boolean; taso?: 'h2' | 'h3' }) {
  const { lang, dataLang } = useLang();
  const Otsikko = taso;
  const kuva = venueKuva(v, lang);
  return (
    <L to={`/venues/${v.slug}`} data-umami-event="venue_card" data-umami-event-surface={sid} className="ev-kortti">
      <div className="ev-kortti-kuva">
        <Kuva src={kuva.src} alt={kuva.alt} position={kuva.position} sizes={rivi ? RIVI_3 : KORTTI_3} />
      </div>
      <div className="ev-kortti-sisus">
        <p className="wd-kortin-paikka">{v.region[dataLang]}</p>
        <Otsikko>{v.name}</Otsikko>
        {v.kumppani && <p className="ev-kortti-teksti">{cardBlurb(v.description[dataLang], rivi ? 90 : 130)}</p>}
        <dl className="wd-rivit">
          <div><dt>{pickLocalized(VIERAITA, lang)}</dt><dd>{v.capacity.min}–{v.capacity.max}</dd></div>
          <div><dt>{pickLocalized(AUKI, lang)}</dt><dd>{venueAuki(v, lang)}</dd></div>
        </dl>
        {kuva.teksti && <p className="wd-kuvassa">{kuva.teksti}</p>}
        <span className="ev-linkki">{pickLocalized(VIEW, lang)}<Nuoli /></span>
        <span className="sr-only">{ui('eyebrowVenues', lang)}</span>
      </div>
    </L>
  );
}
