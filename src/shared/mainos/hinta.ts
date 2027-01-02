// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import { HINNAT } from './hinnat';
import { euroa, HINTAPAIVA, HINTAPAIVA_SIVU, hintaTuore, paiva, type Kieli } from './sanat';

export const luettu = (avain: string): string | null => HINNAT[avain]?.luettu ?? null;
export const hinta = (avain: string, sku: string, nyt?: number): number | null => (hintaTuore(luettu(avain), nyt) ? HINNAT[avain]?.tuotteet[sku] ?? null : null);
export const hintaTeksti = (avain: string, sku: string, lang: Kieli, nyt?: number): string | undefined => { const h = hinta(avain, sku, nyt); return h === null ? undefined : euroa(h, lang); };
export const hintaRivi = (avain: string, lang: Kieli, nyt?: number): string | undefined => { const d = luettu(avain); return d && hintaTuore(d, nyt) ? (HINNAT[avain]?.lahde === 'sivu' ? HINTAPAIVA_SIVU : HINTAPAIVA)[lang].replace('{pvm}', paiva(d, lang)) : undefined; };
