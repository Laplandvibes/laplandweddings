// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { CSSProperties } from 'react';
import { MAINOS, PREMIUM, type Kieli } from './sanat';
import './mainos.css';

export interface MainosKuva {
  src: string;
  srcSet?: string;
  w: number;
  h: number;
  alt: string;
  tuote?: string;
  kohta?: string;
}
export interface MainosLogo { src?: string; nimi: string; w: number; h: number; k: number; reuna?: readonly [number, number, number, number] }
export interface MainosLinkki { teksti: string; href: string; avain?: string; sid?: string; oma?: boolean; juttu?: boolean }
export type MainosTieto = readonly [string, string] | null;
export interface MainosTuote extends MainosLinkki { kuva: { src: string; w: number; h: number }; arvo?: string; rajaa?: boolean }

export interface MainosTiedot {
  nimi: string;
  merkki?: string;
  kuva: MainosKuva;
  otsikko: string;
  lause?: string;
  edut?: readonly string[];
  tiedot?: readonly [MainosTieto, MainosTieto, MainosTieto];
  tuotteet?: readonly MainosTuote[];
  kohteet?: readonly (MainosTuote | null)[];
  nappi: MainosLinkki;
  logoLinkkina?: boolean;
  logot?: readonly MainosLogo[];
  premium?: boolean;
  pieni?: string;
  pienetLinkit?: readonly MainosLinkki[];
  pienenAlku?: string;
  kuvaLinkkina?: boolean;
  rivinTieto?: MainosTieto;
}

export interface MainosProps extends MainosTiedot {
  koko: 'levea' | 'kortti' | 'rivi';
  lang: Kieli;
  taso?: 'h2' | 'h3';
  sizes?: string;
  heti?: boolean;
  klikki?: (avain: string, sid: string, href: string) => void;
  className?: string;
}

const REL = 'sponsored nofollow noopener';
const SIZES = { levea: '(min-width: 1536px) 700px, (min-width: 1000px) 46vw, 94vw', kortti: '(min-width: 1536px) 726px, (min-width: 900px) 46vw, 94vw', rivi: '176px' } as const;
const leveys = (t: string): number => [...t].reduce((s, c) => s + (/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(c) ? 16 : 8), 44);

export default function Mainos({ koko, lang, taso: Otsikko = 'h2', sizes, heti, klikki, className = '', nimi, merkki, kuva, otsikko, lause, edut, tiedot, tuotteet, kohteet, nappi, logoLinkkina, logot, premium, pieni, pienetLinkit, pienenAlku, kuvaLinkkina, rivinTieto }: MainosProps) {
  const merkinta = merkki ?? `${MAINOS[lang]} ${nimi}`;
  const linkki = (l: MainosLinkki) => ({
    href: l.href,
    ...(l.oma ? {} : { target: '_blank', rel: l.juttu ? 'noopener' : REL }),
    ...(klikki && l.sid ? { onClick: () => klikki(l.avain ?? '', l.sid!, l.href) } : {}),
  });
  const kuvan = (
    <>
      {!kohteet && <img className="mo-foto" src={kuva.src} srcSet={kuva.srcSet} sizes={kuva.srcSet ? sizes ?? SIZES[koko] : undefined} alt={kuva.alt} width={kuva.w} height={kuva.h} loading={heti ? 'eager' : 'lazy'} decoding="async" style={kuva.kohta ? ({ '--mo-kohta': kuva.kohta } as CSSProperties) : undefined} />}
      {koko !== 'rivi' && <span className="mo-merkki" data-ad-label="">{merkinta}</span>}
      {koko !== 'rivi' && premium && <span className="mo-kulma"><img src="/images/mainos/laplandvibes.svg" alt="LaplandVibes" width={125} height={16} /><b>{PREMIUM[lang]}</b></span>}
    </>
  );
  const kuvanOsa = kuvaLinkkina ? <a className="mo-kuva" {...linkki(nappi)} tabIndex={-1} aria-hidden="true">{kuvan}</a> : <div className={`mo-kuva${kuva.tuote ? ' mo-kuva--tuote' : ''}`} style={kuva.tuote ? { background: kuva.tuote } : undefined}>{kuvan}</div>;
  const logonOsa = (
    <span className={`mo-logot${(logot?.length ?? 0) > 1 ? ' mo-logot--kaksi' : ''}`} translate="no">
      {logot ? logot.map((l) => l.src ? <img key={l.nimi} src={l.src} alt={l.nimi} width={Math.round((l.k * l.w) / l.h)} height={l.k} className={l.reuna ? 'mo-logo--reuna' : undefined} style={{ '--mo-logo': `${l.k}px`, ...(l.reuna ? Object.fromEntries(l.reuna.map((x, i) => [`--mo-r${i}`, x / l.h])) : {}) } as CSSProperties} loading="lazy" decoding="async" /> : <b key={l.nimi} className="mo-nimi">{l.nimi}</b>) : merkki ? null : <b className="mo-nimi">{nimi}</b>}
    </span>
  );
  const logonLeveys = logot ? logot.reduce((s, l) => s + (l.src ? Math.min((l.k * (l.w - (l.reuna ? l.reuna[1] + l.reuna[3] : 0))) / l.h, logot.length > 1 ? 74 : 126) : l.nimi.length * 11) + 10, -10) : merkki ? 0 : nimi.length * 11;
  const pitka = koko !== 'rivi' && leveys(nappi.teksti) + logonLeveys + 14 > 320;
  const pienet = (pieni || pienetLinkit?.length) ? (
    <p className={`mo-pieni${pienenAlku ? ' mo-pieni--valinnat' : ''}`}>
      {(pieni ?? pienenAlku) && <span>{pieni ?? pienenAlku}</span>}
      {pienetLinkit?.map((l) => <a key={l.href} {...linkki(l)}>{l.teksti}</a>)}
    </p>
  ) : null;
  const teko = (
    <div className={`mo-teko${pitka ? ' mo-teko--pitka' : ''}`}>
      <a className={`mo-nappi${kuvaLinkkina || kohteet ? '' : ' mo-nappi--kuva'}`} {...linkki(nappi)}>{nappi.teksti}</a>
      {logoLinkkina ? <a className="mo-logolinkki" {...linkki(nappi)}>{logonOsa}</a> : logonOsa}
    </div>
  );

  if (koko === 'rivi') {
    const t = rivinTieto ?? tiedot?.[0] ?? null;
    return (
      <div className={`mo-kehys ${className}`.trim()}>
        <aside className="mo mo--rivi" lang={lang} aria-label={merkinta} data-mainos="rivi">
          {kuvanOsa}
          <div className="mo-rivi-teksti"><small data-ad-label="">{merkinta}</small><Otsikko className="mo-otsikko">{otsikko}</Otsikko></div>
          {t && <div className="mo-rivi-tieto"><span>{t[0]}</span><b>{t[1]}</b></div>}
          {teko}
        </aside>
      </div>
    );
  }
  return (
    <div className={`mo-kehys ${className}`.trim()}>
      <aside className={`mo mo--${koko}${kohteet ? ' mo--kohteet' : ''}`} lang={lang} aria-label={merkinta} data-mainos={koko}>
        {kuvanOsa}
        <div className="mo-sis">
          <Otsikko className="mo-otsikko">{otsikko}</Otsikko>
          {lause && <p className="mo-lause">{lause}</p>}
          {edut && <div className="mo-edut"><ul>{edut.map((e) => <li key={e}>{e}</li>)}</ul>{pienet}</div>}
          {tiedot && <dl className="mo-kolme">{tiedot.map((t, i) => <div key={i}>{t && <><dt><span>{t[0]}</span></dt><dd><b>{t[1]}</b></dd></>}</div>)}</dl>}
          {tuotteet && (
            <ul className="mo-kolme mo-tuotteet">
              {tuotteet.slice(0, 3).map((t) => (
                <li key={t.href}><a {...linkki(t)}><i><img src={t.kuva.src} alt="" width={t.kuva.w} height={t.kuva.h} loading="lazy" decoding="async" /></i><span>{t.teksti}</span>{t.arvo && <b>{t.arvo}</b>}</a></li>
              ))}
            </ul>
          )}
          {kohteet && (
            <ul className={`mo-kohteet${kohteet.length === 2 ? ' mo-kohteet--2' : ''}`}>
              {kohteet.map((t, i) => (t ? (
                <li key={t.href}><a {...linkki(t)}><i className={t.rajaa ? 'mo-rajaa' : undefined}><img src={t.kuva.src} alt="" width={t.kuva.w} height={t.kuva.h} loading="lazy" decoding="async" /></i><b translate="no">{t.teksti}</b>{t.arvo && <span>{t.arvo}</span>}</a></li>
              ) : <li key={i} aria-hidden="true" />))}
            </ul>
          )}
          {teko}
          {!edut && pienet}
        </div>
      </aside>
    </div>
  );
}
