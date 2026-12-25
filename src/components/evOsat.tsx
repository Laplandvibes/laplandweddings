import type { CSSProperties, ReactNode } from 'react';
import { johdantoPitka } from '../shared/uusiIlme/johdanto';

export const VARIT = {
  lumi: 'var(--ev-lumi)',
  jaa: 'var(--ev-jaa)',
  sini: 'var(--ev-sini)',
  pinkki: 'var(--ev-pinkki)',
} as const;
export type Vari = keyof typeof VARIT;

/** Osion taustan liuku: jokaisen osion alaväri on seuraavan osion yläväri (shared/uusiIlme/osat.css). */
export const taustat = (yla: Vari, ala: Vari): CSSProperties =>
  ({
    '--yla': VARIT[yla],
    '--ala': VARIT[ala],
    ...(yla === ala ? { '--keski': VARIT[ala] } : {}),
  }) as CSSProperties;

const NUOLI = {
  oikea: 'M5 12h14M13 6l6 6-6 6',
  ulos: 'M7 17 17 7M8 7h9v9',
  alas: 'M12 5v14M6 13l6 6 6-6',
} as const;

export function Nuoli({ suunta = 'oikea' }: { suunta?: keyof typeof NUOLI }) {
  return (
    <svg className="ev-nuoli" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={NUOLI[suunta]} />
    </svg>
  );
}

/** Linkin teksti ja nuoli tekstin seassa: nuoli pysyy viimeisen sanan kanssa samalla rivillä. */
export function TekstiJaNuoli({ teksti, suunta }: { teksti: string; suunta?: keyof typeof NUOLI }) {
  const siisti = ilmanNuolta(teksti);
  const i = /[぀-ヿ一-鿿]/.test(siisti) ? siisti.length : siisti.lastIndexOf(' ') + 1;
  return (
    <>
      {siisti.slice(0, i)}
      <span className="whitespace-nowrap">{siisti.slice(i)}<Nuoli suunta={suunta} /></span>
    </>
  );
}

/** Teksteissä on vielä vanhan ilmeen kirjoitettu nuoli ("Avaa tarkistuslista →"). Nuoli piirretään aina samalla kuvalla. */
export const ilmanNuolta = (s: string): string => s.replace(/\s*[→←➔➜↓]\s*$/u, '').trim();

export function OsionOtsikko({ otsikko, johdanto, id, children }: { otsikko: ReactNode; johdanto?: string; id?: string; children?: ReactNode }) {
  return (
    <header className={johdantoPitka(johdanto) ? 'ev-ots ev-ots--vasen' : 'ev-ots'}>
      <div>
        <h2 id={id}>{otsikko}</h2>
        {johdanto && <p className="ev-ots-johdanto">{johdanto}</p>}
      </div>
      {children && <div className="ev-ots-oikea">{children}</div>}
    </header>
  );
}

/** Yksi osio: tausta liukuu osiosta toiseen, sisältö on samassa 1472 px:n palstassa kuin yläpalkki (sääntö 119). */
export function Osio({ id, yla = 'lumi', ala = 'lumi', className = '', children, otsikko, johdanto, oikea }: {
  id?: string; yla?: Vari; ala?: Vari; className?: string; children: ReactNode; otsikko?: ReactNode; johdanto?: string; oikea?: ReactNode;
}) {
  return (
    <section id={id} className={`ev-osio ${className}`} style={taustat(yla, ala)}>
      <div className="ev-sisus">
        {otsikko && <OsionOtsikko otsikko={otsikko} johdanto={johdanto}>{oikea}</OsionOtsikko>}
        {children}
      </div>
    </section>
  );
}

/** Kysymykset kahdessa palstassa tietokoneella. Parittoman määrän ensimmäinen on koko rivin levyinen ja auki. */
export function Kysymykset({ items }: { items: readonly { q: string; a: ReactNode }[] }) {
  const pariton = items.length % 2 === 1;
  return (
    <div className="wd-ukk">
      {items.map((f, i) => (
        <details key={f.q} className={pariton && i === 0 ? 'wd-ukk-leve' : undefined} open={pariton && i === 0 ? true : undefined}>
          <summary>
            <span>{f.q}</span>
            <i aria-hidden="true" />
          </summary>
          <div>{typeof f.a === 'string' ? <p>{f.a}</p> : f.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Luettelo pinkeillä palloilla (sääntö 38), ei väkäsiä. */
export function Pallot({ rivit, className = '' }: { rivit: readonly string[]; className?: string }) {
  return <ul className={`wd-pallot ${className}`}>{rivit.map((r) => <li key={r}>{r}</li>)}</ul>;
}
