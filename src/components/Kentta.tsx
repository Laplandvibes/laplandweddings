import { useState, type ReactNode } from 'react';

/** Lomakkeen kenttä: nimi, kenttä ja sen alla ohje tai virhe. Virhe tulee ohjeen paikalle, joten rivi ei hypi. */
export function Kentta({ id, nimi, pakollinen, ohje, virhe, children }: {
  id: string; nimi: string; pakollinen?: boolean; ohje?: string; virhe?: string; children: ReactNode;
}) {
  return (
    <div className={virhe ? 'wd-kentta wd-kentta--virhe' : 'wd-kentta'}>
      <label htmlFor={id}>{nimi}{pakollinen && ' *'}</label>
      {children}
      {virhe ? <p id={`${id}-virhe`} className="wd-virhe" role="alert">{virhe}</p> : ohje ? <p id={`${id}-ohje`} className="wd-kentta-ohje">{ohje}</p> : null}
    </div>
  );
}

/** Kentän liitos virheeseen tai ohjeeseen ruudunlukijalle. */
export const kuvaus = (id: string, virhe?: string, ohje?: string) => ({
  'aria-invalid': virhe ? true : undefined,
  'aria-describedby': virhe ? `${id}-virhe` : ohje ? `${id}-ohje` : undefined,
});

/**
 * Vetolaatikko (SAANNOT 64). Selaimen oma valikko avautuu läpinäkyvästä kentästä, ja valittu teksti piirretään sen alle tavallisena tekstinä,
 * joten pitkäkin vaihtoehto rivittyy kokonaan näkyviin eikä leikkaudu kentän reunaan.
 */
export function Valinta({ id, name, rivit, oletus = '', arvo, onChange, onFocus, nimi }: {
  id: string;
  name?: string;
  rivit: readonly (readonly [arvo: string, teksti: string])[];
  oletus?: string;
  /** Ohjattu käyttö (hääpaikkojen rajaus). Ilman arvoa kenttä pitää valinnan itse. */
  arvo?: string;
  onChange?: (arvo: string) => void;
  onFocus?: () => void;
  /** Ruudunlukijan nimi, kun kentän vieressä ei ole omaa otsikkoa. */
  nimi?: string;
}) {
  const [oma, setOma] = useState(oletus);
  const nyt = arvo ?? oma;
  return (
    <div className="wd-valinta">
      <span aria-hidden="true">{(rivit.find(([a]) => a === nyt) ?? rivit[0])[1]}</span>
      <select id={id} name={name} value={nyt} aria-label={nimi} onFocus={onFocus} onChange={(e) => { setOma(e.target.value); onChange?.(e.target.value); }}>
        {rivit.map(([a, teksti]) => <option key={a} value={a}>{teksti}</option>)}
      </select>
    </div>
  );
}
