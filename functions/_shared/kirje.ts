// LaplandWeddingsin sähköpostien yhteinen vaalea pohja. Sama ilme kuin hubin
// supabase/functions/_shared/viestipohja.ts (Vesan hyväksymä malli 19.12.2026).
//
// Gmailin puhelinsovellus ohittaa @media-säännöt ja omat fontit, joten kaikki tyylit ovat elementeissä.
// Gmail kääntää vaalean viestin tummaksi, kun puhelin on tummassa tilassa. Kuvia se ei käännä, joten
// logolla on oma vaalea pohja kuvassa: vaaleassa viestissä sitä ei näe, tummassa logo pysyy luettavana.

const F = `'Schibsted Grotesk','Google Sans Text','Google Sans',Roboto,'Segoe UI','Helvetica Neue',Arial,sans-serif`;
const RAITA = 'https://laplandvibes.com/brand/email/uusi/raita.png?v=20261220';
const LOGO = 'https://laplandweddings.fi/kirje/logo-vaalea-pohja.png?v=20270101';

export const escapeHtml = (s: string): string =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Tekstikappale. html on valmista HTML:ää, käyttäjän syöte ajetaan ensin escapeHtml:n läpi. */
export const p = (html: string, koko = 16, vari = '#24324A', ala = 16): string =>
  `<p style="margin:0 0 ${ala}px;font-family:${F};font-size:${koko}px;line-height:1.55;color:${vari}">${html}</p>`;

export const otsikko = (html: string, koko = 26, ala = 14): string =>
  `<h1 style="margin:0 0 ${ala}px;font-family:${F};font-size:${koko}px;line-height:1.2;font-weight:700;color:#0F172A">${html}</h1>`;

export const valiotsikko = (html: string, ala = 10): string =>
  `<h2 style="margin:0 0 ${ala}px;font-family:${F};font-size:18px;line-height:1.3;font-weight:700;color:#002F6C">${html}</h2>`;

export const linkki = (teksti: string, url: string): string =>
  `<a href="${url}" style="color:#002F6C;font-weight:600;text-decoration:underline">${teksti}</a>`;

export const nappi = (teksti: string, url: string, ala = 16): string =>
  `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 ${ala}px"><tr><td align="center" bgcolor="#DB2777" style="background:#DB2777;border-radius:999px"><a href="${url}" style="display:block;padding:15px 20px;font-family:${F};font-size:16px;line-height:1.3;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:999px">${teksti}</a></td></tr></table>`;

export const laatikko = (sisalto: string, ala = 22): string =>
  `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 ${ala}px"><tr><td bgcolor="#EAF0F8" style="background:#EAF0F8;border:1px solid #9DB4D2;border-radius:14px;padding:18px 18px 8px">${sisalto}</td></tr></table>`;

/** Numeroitu luettelo taulukkona (Gmail sisentää <ol>-listat eri tavoin). */
export const numerot = (rivit: string[], ala = 8): string =>
  `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 ${ala}px">${rivit
    .map((r, i) => `<tr><td valign="top" width="30" style="width:30px;padding:0 0 12px;font-family:${F};font-size:16px;line-height:1.55;font-weight:700;color:#BE185D">${i + 1}.</td><td valign="top" style="padding:0 0 12px;font-family:${F};font-size:16px;line-height:1.55;color:#24324A">${r}</td></tr>`)
    .join('')}</table>`;

/** Selite ja arvo allekkain riveinä. */
export const tiedot = (rivit: Array<[string, string]>, selite = 104): string =>
  `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 8px">${rivit
    .map(([k, v]) => `<tr><td valign="top" width="${selite}" style="width:${selite}px;padding:0 10px 8px 0;font-family:${F};font-size:15px;line-height:1.45;color:#3F5068">${k}</td><td valign="top" style="padding:0 0 8px;font-family:${F};font-size:15px;line-height:1.45;font-weight:600;color:#0F172A;word-break:break-word">${v}</td></tr>`)
    .join('')}</table>`;

export function kirje(o: { kieli: string; nimi: string; esi: string; sisalto: string; ala: string[]; kuva?: { src: string; alt: string } }): string {
  return `<!doctype html>
<html lang="${o.kieli}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${o.nimi}</title>
<style>@font-face{font-family:'Schibsted Grotesk';src:url(https://laplandvibes.com/fonts/SchibstedGrotesk-latin.woff2) format('woff2');font-weight:400 900}</style></head>
<body style="margin:0;padding:0;background:#E4ECF7;font-family:${F}"><div style="display:none;max-height:0;overflow:hidden">${o.esi}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#E4ECF7" style="background:#E4ECF7"><tr><td align="center" style="padding:20px 8px 26px">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" bgcolor="#FFFDF8" style="width:100%;max-width:600px;background:#FFFDF8;border-radius:20px;overflow:hidden">
<tr><td style="font-size:0;line-height:0"><img src="${RAITA}" width="600" height="10" alt="" style="display:block;width:100%;height:10px;border:0"></td></tr>
<tr><td style="padding:18px 12px 14px"><img src="${LOGO}" width="226" height="42" alt="#LaplandWeddings" style="display:block;border:0;width:226px;height:42px;font-family:${F};font-size:18px;font-weight:700;color:#DB2777"></td></tr>
${o.kuva ? `<tr><td style="padding:0 22px 22px"><img src="${o.kuva.src}" width="556" alt="${o.kuva.alt}" style="display:block;width:100%;height:auto;border:0;border-radius:14px"></td></tr>\n` : ''}<tr><td style="padding:0 22px 14px">${o.sisalto}</td></tr>
</table>
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px"><tr><td align="center" style="padding:18px 22px 0">${o.ala.map((r) => p(r, 14, '#3F5068', 4)).join('')}</td></tr></table>
</td></tr></table></body></html>`;
}
