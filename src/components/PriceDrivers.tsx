import type { Localized } from '../data/localized';
import { pickLocalized } from '../data/localized';
import { DIAG } from '../data/diagramText';
import SeasonBand from './SeasonBand';

type Lang = keyof Localized<string>;

/** Kolme vierasmäärää: isompi joukko, isompi summa. Pylväs kasvaa vieraiden mukaan, kuten viereinen virke sanoo. */
export function GuestScale({ lang }: { lang: Lang }) {
  const p = (k: keyof typeof DIAG) => pickLocalized(DIAG[k], lang);
  const vali = lang === 'ja' || lang === 'ko' ? '' : ' ';
  return (
    <figure className="wd-kaavio">
      <ul className="wd-vieraat">
        {[2, 10, 30].map((n) => <li key={n}><i style={{ height: 14 + n * 2.6 }} />{n}{vali}{p('guestsWord')}</li>)}
      </ul>
    </figure>
  );
}

/** Kallein aika joulukuusta maaliskuuhun, kevät ja syksy edullisempia, kesä- ja heinäkuussa yötön yö. Elokuu on ilman väriä, koska se ei kuulu mihinkään näistä. */
export function PriceSeasonBand({ lang }: { lang: Lang }) {
  const p = (k: keyof typeof DIAG) => pickLocalized(DIAG[k], lang);
  return (
    <div className="wd-kaavio">
      <SeasonBand
        lang={lang}
        segments={[
          { months: [11, 0, 1, 2], color: '#002F6C', label: p('peak') },
          { months: [3, 4, 8, 9, 10], color: '#B9CEE6', label: p('shoulder') },
          { months: [5, 6], color: '#DB2777', label: p('summer') },
        ]}
      />
    </div>
  );
}

/** Yksi yö lasi-iglussa ja loput mökissä on edullisempi kuin kolme yötä lasin alla. */
export function NightsSplit({ lang }: { lang: Lang }) {
  const p = (k: keyof typeof DIAG) => pickLocalized(DIAG[k], lang);
  const rivi = (yot: boolean[], tulos: string) => (
    <li>
      <div aria-hidden="true">{yot.map((lasi, i) => <i key={i} className={lasi ? 'wd-iglu' : undefined} />)}</div>
      {tulos}
    </li>
  );
  return (
    <figure className="wd-kaavio">
      <ul className="wd-yot">
        {rivi([true, false, false], p('cheaper'))}
        {rivi([true, true, true], p('dearer'))}
      </ul>
      <ul className="wd-selite">
        <li><i className="wd-iglu" />{p('glassNight')}</li>
        <li><i />{p('cabinNight')}</li>
      </ul>
    </figure>
  );
}
