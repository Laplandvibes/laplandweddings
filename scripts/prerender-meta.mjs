/**
 * Rakennuksen viimeinen vaihe: jokaisesta sivusta oma HTML-tiedosto 12 kielellä (vite build tekee vain yhden tyhjän kuoren).
 *
 * Joka tiedostossa on sivun oma title, kuvaus, canonical, hreflang, jakotiedot ja rakenteinen data, sekä sivun koko teksti niille, jotka
 * eivät aja JavaScriptiä (hakukoneet, tekoälyhaut). Kaikki tulee samasta lähteestä kuin selaimessa:
 *   otsikot   src/locales/otsikot/<kieli>.json (title, kuvaus ja pääotsikko, samat kuin useOtsikot)
 *   teksti    src/esirenderointi.tsx piirtää sivun samoilla komponenteilla, ja teksti poimitaan siitä
 *   tiedot    src/data/*.ts (paikkakunnat, häätyypit, hääpaikat, kuvat)
 * Uusi ilme 25.12.2026. Ennen sitä otsikot olivat seitsemässä src/lib/*Meta.mjs-tiedostossa ja runkoteksti oli kuvauksen mittainen.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, '..', 'dist');
const SITE = 'https://laplandweddings.fi';
/** Jokaisen sivun jakokuva vaihdetaan rakennuksen lopussa sivun omaan kuvaan (scripts/og-jako.mjs). Tämä on vara. */
const OLETUSKUVA = '/og.jpg';

if (!existsSync(resolve(DIST, 'index.html'))) {
  console.error('dist/index.html not found — run vite build first');
  process.exit(1);
}

// Vendoroitu kopio ENSIN, monorepon juuri vasta varalle. 23.8.2026 asti tama
// osui vain monorepoon, joten CI-build (plain checkout, `on: push`) sammutti
// crawlable bodyn aanettomasti ja julkaisi 552 reittia joilla oli 8 sanaa
// runkoa. Build vihrea, lokissa yksi NOTE-rivi. Sama muoto kuin laplandgifts f76797a.
let CB = null;
for (const cand of ['./_prerender_crawlable_body.mjs', '../../_prerender_crawlable_body.mjs']) {
  try {
    CB = await import(cand);
    break;
  } catch {
    /* kokeile seuraava kandidaatti */
  }
}
if (!CB) {
  console.warn('[prerender] NOTE: _prerender_crawlable_body.mjs ei loydy — crawlable body pois kaytosta');
}

// __dirname-pohjainen juuri, EI process.cwd(): moduuli osuu weddingsilla vasta
// kolmanteen kandidaattiin (<siteroot>/../shared/Footer.tsx), joten vaarasta
// hakemistosta ajettu build sammuttaisi ominaisuuden aanettomasti.
const SITE_ROOT = resolve(__dirname, '..');
const NETWORK = CB ? CB.readFooterNetwork(SITE_ROOT) : null;
if (!CB || !NETWORK) {
  console.error('');
  console.error('[prerender] CRAWLABLE-BODY -PORTTI: runkoa ei voi rakentaa.');
  if (!CB) console.error('  - _prerender_crawlable_body.mjs ei latautunut (vendoroitu kopio puuttuu?)');
  else console.error('  - shared/Footer.tsx linkkeja/labeleita ei voitu lukea');
  console.error('  23.8.2026 asti tama oli console.warn JA alla oleva savuportti oli kaarittu');
  console.error('  `if (NETWORK)`:iin — eli portti sammui tasan silloin kun sita olisi tarvittu.');
  console.error('  Se paasti CI:n julkaisemaan 552 sivua joilla oli 8 sanaa runkoa: vihrea build,');
  console.error('  yksi rivi lokissa. Moduuli on nyt vendoroitu, joten myos plain checkout loytaa');
  console.error('  sen - jos ei loyda, se on aito vika eika ymparistoero.');
  console.error('');
  process.exit(1);
}

const RAW_SHELL = readFileSync(resolve(DIST, 'index.html'), 'utf-8');
// Riisunta on PAKOLLINEN: tama skripti lukee kuorensa samasta dist/index.html:sta
// jonka se itse ylikirjoittaa EN-etusivulla (pathToFile('/')). Ilman tata
// toinen ajo antaisi jokaiselle 552 reitille ETUSIVUN h1:n, kuvauksen ja navin.
// 🔴 Head-tagit riisutaan samasta syysta kuin crawlable body — ja se puuttui
// 22.8.2026 asti. Riisunta koski vain bodya, joten skriptin ajaminen KAHDESTI
// samaa distia vasten (ilman valissa ajettua `vite build`ia) tuotti jokaiselle
// sivulle KAKSI robots-metaa perakkain seka etusivun canonicalin ja 13
// hreflangia paalle. Se on tasmalleen se sekasignaali jota vastaan alla oleva
// noindex-haara on olemassa, ja se syntyi hiljaa: build ei kaadu, ja vika
// nakyy vain valmiista HTML:sta. Loytyi kattavuusportin itsetestissa.
const HEAD_META_RE = [
  /^[^\S\r\n]*<meta\s+name="robots"[^>]*>\r?\n?/gim,
  /^[^\S\r\n]*<link\s+rel="canonical"[^>]*>\r?\n?/gim,
  /^[^\S\r\n]*<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\r?\n?/gim,
  /^[^\S\r\n]*<meta\s+property="og:[^"]*"[^>]*>\r?\n?/gim,
  /^[^\S\r\n]*<meta\s+name="twitter:[^"]*"[^>]*>\r?\n?/gim,
];
const stripHeadMeta = (html) => HEAD_META_RE.reduce((acc, re) => acc.replace(re, ''), html);

const SHELL = stripHeadMeta(CB ? CB.stripCrawlableBody(RAW_SHELL) : RAW_SHELL);

// hreflang = html lang = tiedoston nimi kansiossa src/locales/otsikot.
const LOCALES = [
  { lang: 'en', prefix: '',    og: 'en_GB', hreflang: 'en' },
  { lang: 'fi', prefix: '/fi', og: 'fi_FI', hreflang: 'fi' },
  { lang: 'de', prefix: '/de', og: 'de_DE', hreflang: 'de' },
  { lang: 'ja', prefix: '/ja', og: 'ja_JP', hreflang: 'ja' },
  { lang: 'es', prefix: '/es', og: 'es_ES', hreflang: 'es' },
  { lang: 'pt-BR', prefix: '/br', og: 'pt_BR', hreflang: 'pt-BR' },
  { lang: 'zh-CN', prefix: '/cn', og: 'zh_CN', hreflang: 'zh-CN' },
  { lang: 'ko', prefix: '/kr', og: 'ko_KR', hreflang: 'ko' },
  { lang: 'fr', prefix: '/fr', og: 'fr_FR', hreflang: 'fr' },
  { lang: 'it', prefix: '/it', og: 'it_IT', hreflang: 'it' },
  { lang: 'nl', prefix: '/nl', og: 'nl_NL', hreflang: 'nl' },
  { lang: 'sv', prefix: '/sv', og: 'sv_SE', hreflang: 'sv' },
];

const OTSIKOT = Object.fromEntries(LOCALES.map((L) => [
  L.lang,
  JSON.parse(readFileSync(resolve(SITE_ROOT, 'src', 'locales', 'otsikot', `${L.lang}.json`), 'utf-8')),
]));
const POLUT = Object.keys(OTSIKOT.en);
for (const L of LOCALES) {
  const puuttuu = POLUT.filter((p) => !OTSIKOT[L.lang][p]?.title || !OTSIKOT[L.lang][p]?.description || !OTSIKOT[L.lang][p]?.h1);
  if (puuttuu.length || Object.keys(OTSIKOT[L.lang]).length !== POLUT.length) {
    console.error(`[prerender] src/locales/otsikot/${L.lang}.json: otsikko puuttuu (${puuttuu.join(', ') || 'eri määrä sivuja'}) — rakennus pysähtyy.`);
    process.exit(1);
  }
}

// ── Sivujen teksti ja tiedot samoista komponenteista kuin selaimessa ─────────
process.env.NODE_ENV = 'production';
const { build } = await import('vite');
const { default: react } = await import('@vitejs/plugin-react');
const TYO = resolve(SITE_ROOT, 'node_modules', '.lv-esirenderointi');
await build({
  root: SITE_ROOT,
  configFile: false,
  publicDir: false,
  logLevel: 'warn',
  plugins: [react()],
  build: { ssr: 'src/esirenderointi.tsx', outDir: TYO, emptyOutDir: true, minify: false, rollupOptions: { output: { entryFileNames: 'esirenderointi.mjs', chunkFileNames: '[name]-[hash].mjs' } } },
});
const D = await import(pathToFileURL(resolve(TYO, 'esirenderointi.mjs')).href);

const MERKIT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const pura = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&([a-z]+);/gi, (m, n) => MERKIT[n.toLowerCase()] ?? m);

/**
 * Sivun näkyvä teksti kappaleina: ilman kuvioita, nappeja ja ruudunlukijan apusanoja. Lomakkeen kenttien nimet ja ohjeet ovat mukana vain
 * sivuilla, joiden pääasia on lomake, jotta sama teksti ei toistu kaikilla paikkakunta-, häätyyppi- ja hääpaikkasivuilla.
 */
function kappaleet(html, h1, lomake) {
  const rivit = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(lomake ? /<(script|style|svg|select|nav|figure)\b[\s\S]*?<\/\1>/g : /<(script|style|form|svg|select|nav|figure)\b[\s\S]*?<\/\1>/g, '\n')
    .replace(/<span aria-hidden="true">[\s\S]*?<\/span>/g, '')
    .replace(/<\/(?:label|legend)>/g, '\n')
    .replace(/<(button|a|span)\b[^>]*class="[^"]*(?:ev-nappi|ev-linkki|sr-only)[^"]*"[^>]*>[\s\S]*?<\/\1>/g, '\n')
    .replace(/<\/dt>/g, ' ')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<\/(?:h[1-6]|p|li|dd|summary|div|section|article|figcaption|small|b)>/g, '\n')
    .replace(/<[^>]+>/g, '');
  const nahty = new Set([h1]);
  return pura(rivit).split('\n').map((r) => r.replace(/\s+/g, ' ').trim()).filter((r) => {
    if (r.length < 3 || nahty.has(r)) return false;
    nahty.add(r);
    return true;
  });
}

function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;'); }

function urlFor(prefix, canonical) {
  // Kauttaviiva lopussa: tiedosto on /polku/index.html, ja Cloudflare Pages antaa sen osoitteessa /polku/ (ilman kauttaviivaa tulee 308).
  if (canonical === '/') return SITE + (prefix || '') + '/';
  return (SITE + prefix + canonical).replace(/\/?$/, '/');
}

// Taytetaan ennen ensimmaista kirjoitusta: jokainen sivu linkittaa kaikkiin sisariinsa samalla kielella.
const INTERNAL_BY_LANG = {};

function patchHtml({ lang, title, h1, description, image, canonical, ogLocaleStr, noindex, schema, paragraphs }) {
  const enUrl = urlFor('', canonical);
  const currentLoc = LOCALES.find((L) => L.lang === lang);
  const currentUrl = urlFor(currentLoc.prefix, canonical);

  let out = SHELL;
  out = out.replace(/<html\s+lang="[^"]*">/, `<html lang="${lang}">`);
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escapeAttr(description)}" />`);

  const og = /^https?:/.test(image) ? image : SITE + image;
  const altOgLocales = LOCALES.filter((L) => L.lang !== lang).map((L) => `<meta property="og:locale:alternate" content="${L.og}" />`);
  const hreflangTags = LOCALES.map((L) => `<link rel="alternate" hreflang="${L.hreflang}" href="${urlFor(L.prefix, canonical)}" />`);
  hreflangTags.push(`<link rel="alternate" hreflang="x-default" href="${enUrl}" />`);

  // 🔴 noindex-sivu EI saa hreflangeja eika self-canonicalia mainostamaan itseaan: ne ovat indeksointisignaaleja, ja pari
  // "noindex + hreflang-joukko" on ristiriitainen. Kumppanisivu on tarkoituksella indeksoimaton (sen oma <SEO noindex>).
  const extra = [
    `<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}" />`,
    ...(noindex ? [] : [`<link rel="canonical" href="${currentUrl}" />`]),
    ...(noindex ? [] : hreflangTags),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="LaplandWeddings" />`,
    `<meta property="og:url" content="${currentUrl}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:secure_url" content="${og}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="${ogLocaleStr}" />`,
    ...altOgLocales,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
  ].map((l) => '    ' + l).join('\n');

  // Rakenteinen data staattisena, koska tekoalyhaut eivat aja JavaScriptia. `</` suojataan, jotta arvo ei voi sulkea skriptia.
  const ld = (schema || [])
    .filter(Boolean)
    .map((o) => `    <script type="application/ld+json">${JSON.stringify(o).replace(/<\//g, '<\\/')}</script>`)
    .join('\n');
  out = out.replace(/<\/head>/, `${extra}\n${ld ? ld + '\n' : ''}  </head>`);

  // Runko koskee VAIN tyhjaa #rootia. React (createRoot, src/main.tsx) korvaa lapset ensirenderissa, joten hydraatioristiriitaa ei synny.
  out = CB.injectCrawlableBody(
    out,
    CB.buildCrawlableBody(NETWORK, {
      title: h1, description, lang, siteOrigin: SITE, siteName: 'LaplandWeddings', internalLinks: INTERNAL_BY_LANG[lang], selfUrl: currentUrl, paragraphs,
    }),
  );
  return out;
}

function pathToFile(distPath) {
  const cleanPath = distPath === '/' ? '' : distPath.replace(/^\//, '');
  const dir = cleanPath ? resolve(DIST, cleanPath) : DIST;
  if (cleanPath) mkdirSync(dir, { recursive: true });
  return resolve(dir, 'index.html');
}

// ── Rakenteinen data ─────────────────────────────────────────────────────────
const SITE_ORG = { '@type': 'Organization', name: 'LaplandVibes', url: 'https://laplandvibes.com' };
const kuvanOsoite = (avain) => (avain ? SITE + (D.KUVAT[avain]?.src ?? avain) : undefined);

/** Sivun lyhyt nimi murupolkuun: paikkakunnan ja häätyypin valikkonimi, hääpaikan nimi, muilla sivun pääotsikko. */
function nimi(polku, lang) {
  const slug = polku.split('/')[2];
  if (polku.startsWith('/locations/')) return D.locations.find((l) => l.slug === slug).name[lang];
  if (polku.startsWith('/wedding-types/')) return D.weddingTypes.find((w) => w.slug === slug).name[lang];
  if (polku.startsWith('/venues/')) return D.venues.find((v) => v.slug === slug).name;
  return OTSIKOT[lang][polku].h1;
}
function breadcrumb(L, canonical) {
  const items = [{ name: 'LaplandWeddings', url: urlFor(L.prefix, '/') }];
  const parent = canonical.split('/').slice(0, -1).join('/');
  if (parent && OTSIKOT[L.lang][parent]) items.push({ name: nimi(parent, L.lang), url: urlFor(L.prefix, parent) });
  items.push({ name: nimi(canonical, L.lang), url: urlFor(L.prefix, canonical) });
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}
// FAQ of the practical guide: q/a pairs × 12 locales, parsed from the TSX source the same way
// longDesc() reads the registries (Node in CI cannot import .ts).
const FAQ_ITEMS = (() => {
  const src = readFileSync(resolve(__dirname, '..', 'src', 'pages', 'PracticalGuide.tsx'), 'utf8').replace(/\r\n/g, '\n');
  const start = src.indexOf('const FAQ:');
  const end = src.indexOf('\n];', start);
  if (start < 0 || end < 0) return [];
  const block = src.slice(start, end);
  const pairs = (b) => {
    const o = {};
    const pairRe = /^\s*'?([\w-]+)'?\s*:\s*'((?:[^'\\]|\\.)*)'\s*,?\s*$/gm;
    let p;
    while ((p = pairRe.exec(b))) o[p[1]] = p[2].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    return o;
  };
  const items = [];
  const itemRe = /q:\s*\{([\s\S]*?)\n\s*\},\s*a:\s*\{([\s\S]*?)\n\s*\},/g;
  let m;
  while ((m = itemRe.exec(block))) items.push({ q: pairs(m[1]), a: pairs(m[2]) });
  return items.filter((it) => it.q.en && it.a.en);
})();
console.log(`[prerender] JSON-LD: ${FAQ_ITEMS.length} kysymystä`);
function faqPage(L) {
  if (FAQ_ITEMS.length < 3) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: L.hreflang,
    mainEntity: FAQ_ITEMS.map((it) => ({
      '@type': 'Question',
      name: it.q[L.lang] || it.q.en,
      acceptedAnswer: { '@type': 'Answer', text: it.a[L.lang] || it.a.en },
    })),
  };
}


function schemat(L, polku, m) {
  if (polku === '/') return undefined;
  const slug = polku.split('/')[2];
  const url = urlFor(L.prefix, polku);
  const ulos = [breadcrumb(L, polku)];
  if (polku === '/practical-guide') ulos.push(faqPage(L));
  if (polku.startsWith('/locations/')) {
    const l = D.locations.find((x) => x.slug === slug);
    ulos.push({
      '@context': 'https://schema.org', '@type': 'TouristDestination', name: l.name[L.lang], description: m.description, url,
      image: kuvanOsoite(D.locationImage(l).src), inLanguage: L.hreflang, containedInPlace: { '@type': 'Country', name: 'Finland' },
    });
  }
  if (polku.startsWith('/wedding-types/')) {
    const w = D.weddingTypes.find((x) => x.slug === slug);
    ulos.push({
      '@context': 'https://schema.org', '@type': 'Article', headline: m.h1, description: m.description, image: kuvanOsoite(w.heroImage),
      inLanguage: L.hreflang, mainEntityOfPage: url, author: SITE_ORG, publisher: SITE_ORG,
    });
  }
  if (polku.startsWith('/venues/')) {
    const v = D.venues.find((x) => x.slug === slug);
    ulos.push({
      '@context': 'https://schema.org', '@type': 'LodgingBusiness', name: v.name, url: v.website || undefined,
      // Paikkakunnan kuva ei ole hotellin kuva, joten kuva kerrotaan vain kumppanista, jolla on lupa omiin kuviinsa.
      image: v.kumppani ? kuvanOsoite(v.kumppani.image) : undefined,
      description: m.description,
      address: { '@type': 'PostalAddress', addressLocality: v.region[L.lang], addressRegion: 'Lapland', addressCountry: 'FI' },
      mainEntityOfPage: url,
    });
  }
  return ulos;
}

// Luvut 19 ja seitsemän ovat teksteissä 12 kielellä (data/haatieto.ts, locales/otsikot). Jos data muuttuu, tekstit pitää korjata samalla.
if (D.venues.length !== 19 || D.venues.filter((v) => v.haat === 'jarjestaa').length !== 7) throw new Error('Hotellien luku muuttui: korjaa luvut 19 ja seitsemän tiedostoihin data/haatieto.ts, locales/otsikot, public/llms.txt, index.html ja functions/api/lead.ts');

// ── Sivut ────────────────────────────────────────────────────────────────────
for (const L of LOCALES) {
  INTERNAL_BY_LANG[L.lang] = POLUT.map((p) => ({ url: urlFor(L.prefix, p), text: nimi(p, L.lang) }));
}
console.log('[prerender] crawlable internal links per locale — ' + Object.entries(INTERNAL_BY_LANG).map(([l, a]) => `${l}:${a.length}`).join(' '));

const NLCH = String.fromCharCode(10);
// ── /partner-with-us: OLEMASSA OLEVA sivu jota prerender ei kattanut ────────
// 🔴🔴 Sivu on tarkoituksella `noindex` (src/pages/PartnerWithUs.tsx: <SEO
// noindex …>), joten se ei ole sitemapissa — ja juuri siksi se jai huomaamatta.
// Se oli livena 200:lla VAIN `_redirects`-catch-allin ansiosta. Kun catch-all
// poistettiin 22.8.2026, prerenderoimaton polku alkaa antaa aidon 404:n — ja
// tama on se sivu jolla kumppanit hankitaan.
//
// Metat LUETAAN sivun omasta lahdekoodista eika kirjoiteta tanne kasin: kasin
// kopioitu kaannos ajautuu erilleen ensimmaisessa sisaltomuutoksessa, ja taman
// verkoston kallein virheluokka on kohdekielinen teksti joka lukee aitona mutta
// on vaarin. Jos luku epaonnistuu, build KAATUU — hiljainen paluu englantiin 12
// kielella olisi huonompi kuin punainen build.
const ESC = String.fromCharCode(92);
function lueKumppanisivunMetat() {
  const src = readFileSync(resolve(__dirname, '..', 'src', 'pages', 'PartnerWithUs.tsx'), 'utf-8');
  const poimi = (avain) => {
    const alku = src.indexOf(`${NLCH}  ${avain}: {`);
    if (alku === -1) throw new Error(`PartnerWithUs.tsx: lohkoa "${avain}" ei loytynyt`);
    const loppu = src.indexOf(`${NLCH}  },`, alku);
    if (loppu === -1) throw new Error(`PartnerWithUs.tsx: lohko "${avain}" ei paattynyt`);
    const lohko = src.slice(alku, loppu);
    const ulos = {};
    // Avain voi olla lainausmerkeissa ('pt-BR') tai ilman (en, fi). Arvo luetaan
    // merkki kerrallaan eika regexilla, koska se voi sisaltaa suojatun
    // heittomerkin — regex joka ei sita osaa katkaisisi tekstin puolivalista
    // ILMAN virhetta, ja lopputulos olisi vaarin 12 kielella.
    const avainRe = /(?:^|[\s,{])'?([A-Za-z]{2}(?:-[A-Za-z]{2})?)'?:\s*'/g;
    let m;
    while ((m = avainRe.exec(lohko))) {
      let i = avainRe.lastIndex;
      let arvo = '';
      let suljettu = false;
      while (i < lohko.length) {
        const c = lohko[i];
        if (c === ESC) { arvo += lohko[i + 1]; i += 2; continue; }
        if (c === "'") { suljettu = true; break; }
        arvo += c; i += 1;
      }
      if (!suljettu) throw new Error(`PartnerWithUs.tsx: ${avain}.${m[1]} ei paattynyt heittomerkkiin`);
      ulos[m[1]] = arvo;
      avainRe.lastIndex = i + 1;
    }
    return ulos;
  };
  const title = poimi('seoTitle');
  const description = poimi('seoDesc');
  const puuttuu = LOCALES.map((L) => L.lang).filter((l) => !title[l] || !description[l]);
  if (puuttuu.length) throw new Error(`PartnerWithUs.tsx: seoTitle/seoDesc puuttuu kielilta ${puuttuu.join(', ')}`);
  return { title, description };
}
const ROUTES = POLUT.map((canonical) => ({
  canonical,
  byLang: Object.fromEntries(LOCALES.map((L) => [L.lang, OTSIKOT[L.lang][canonical]])),
}));
try {
  const kumppani = lueKumppanisivunMetat();
  ROUTES.push({
    canonical: '/partner-with-us',
    byLang: Object.fromEntries(LOCALES.map((L) => [L.lang, { title: kumppani.title[L.lang], description: kumppani.description[L.lang] }])),
    noindex: true,
  });
} catch (e) {
  console.error(`${NLCH}[prerender] /partner-with-us metojen luku EPAONNISTUI: ${e.message}`);
  console.error('Ilman prerenderia sivu antaa aidon 404:n (catch-all poistettu 22.8.). Build pysahtyy.');
  process.exit(1);
}

let count = 0;
const LYHYET = [];
const SANAT = [];
const LOMAKESIVUT = new Set(['/contact', '/checklist/dvv-foreign-couples', '/partner-with-us']);
const sanoja = (t) => t.split(/\s+/).filter(Boolean).length;
for (const r of ROUTES) {
  for (const L of LOCALES) {
    const m = r.byLang[L.lang];
    const osoite = r.canonical === '/' ? (L.prefix || '/') : L.prefix + r.canonical;
    const html = await D.sivunHtml(osoite);
    const h1 = m.h1 ?? pura((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]?.replace(/<[^>]+>/g, '') || m.title);
    const paragraphs = kappaleet(html, h1, LOMAKESIVUT.has(r.canonical));
    const n = sanoja(paragraphs.join(' '));
    if (!r.noindex && !/^(?:ja|ko|zh)/.test(L.lang) && !/^\/(?:terms|privacy|cookie-policy)$/.test(r.canonical) && n < 80) LYHYET.push(`${osoite} ${n}`);
    if (L.lang === 'fi') SANAT.push(`${r.canonical} ${n}`);
    writeFileSync(pathToFile(osoite), patchHtml({
      lang: L.lang, title: m.title, h1, description: m.description, image: OLETUSKUVA, canonical: r.canonical, ogLocaleStr: L.og,
      noindex: r.noindex, schema: r.noindex ? undefined : schemat(L, r.canonical, m), paragraphs,
    }));
    count++;
  }
}
console.log('[prerender] sanoja suomeksi: ' + SANAT.join(', '));
if (LYHYET.length > 12) {
  // Jos teksti jää pois monelta sivulta, sivun piirtäminen on rikki.
  console.error(`[prerender] sivun teksti jäi alle 80 sanaan ${LYHYET.length} sivulla: ${LYHYET.slice(0, 40).join(', ')} — rakennus pysähtyy.`);
  process.exit(1);
}
console.log(`Prerendered ${count} routes across ${LOCALES.length} locales (${count / LOCALES.length} routes × ${LOCALES.length} languages), lyhyitä ${LYHYET.length}: ${LYHYET.slice(0, 6).join(', ')}`);

// ── SMOKE GATE ───────────────────────────────────────────────────────────────
// The crawlable-body feature is deliberately fail-open: a missing
// `_prerender_crawlable_body.mjs` or an unparseable shared Footer only produces
// a console.warn, because a standalone checkout must still be able to build.
//
// 🔴 That means it can also switch itself off in production without anything
// going red — build-all.sh reads exit 0 as success and the warning scrolls past.
// The network has been bitten by exactly this shape before (wrangler pin,
// 2026-08-11: every build green, the failure visible only in the deploy log).
//
// So assert the finished artefact, not the intent: read back what was actually
// written and fail the build if the block is gone. Checks the LAST file written
// rather than a fixed path, so it cannot pass on a stale dist.
{
  const probe = pathToFile('/');
  const html = readFileSync(probe, 'utf-8');
  const problems = [];
  if (!html.includes('id="lv-prerender"')) problems.push('crawlable body block missing');
  if (!/<div id="root"><!--LV-PRE-->/.test(html)) problems.push('block is not inside #root');

  // Mirrors the shared prerenderer's gate (2026-08-23): the block is now hidden
  // from JS browsers, and the two halves fail in OPPOSITE directions — a missing
  // marker script paints the text at every page load, a hide rule that is not
  // gated on that class hides it from the non-JS crawlers too and silently
  // deletes the whole SEO purpose.
  if (!html.includes("classList.add('lv-js')")) problems.push('lv-js marker script missing — the block would be painted');
  if (!html.includes('.lv-js #lv-prerender{display:none}')) problems.push('class-scoped hide rule missing');
  for (const m of html.matchAll(/([^{}]*)#lv-prerender\s*\{\s*display:\s*none/g)) {
    if (!/\.lv-js\s+$/.test(m[1])) problems.push('hide rule is not class-scoped — non-JS crawlers would lose the block');
  }
  if (!html.includes('id="lv-splash"')) problems.push('branded splash missing');
  const networkLinks = (html.match(/<a\s+href="https:\/\/(?!laplandweddings\.)/g) || []).length;
  // 25.12.2026: raja 27 -> 25. laplandtours.online ja laplandhoteldeals.com suljetaan, joten alaosassa on hubi ja 24 muuta sivustoa.
  // Raja on yhä koko luettelo: yhdenkin linkin katoaminen kaataa rakennuksen.
  if (networkLinks < 25) problems.push(`only ${networkLinks} outbound network links, expected >= 25`);

  if (problems.length) {
    console.error(`\n[prerender] SMOKE GATE FAILED on ${probe}:`);
    for (const p of problems) console.error(`  - ${p}`);
    console.error('Refusing to exit 0 — a green build here would ship pages with no crawlable content.\n');
    process.exit(1);
  }
  console.log(`[prerender] smoke gate OK — block present, inside #root, ${networkLinks} network links`);
}

// ── dist/404.html + KATTAVUUSPORTTI ─────────────────────────────────────────
// Molemmat ovat catch-allin poiston (22.8.2026) ehtoja, eivat koristeita.
//
// 404.html: ilman sita Cloudflare Pages tarjoaa kuolleelle polulle oman
// geneerisen sivunsa. Tama on sivuston oma 404, ja se on `noindex` JO
// STAATTISESSA kuoressa — juuri se mita catch-all esti: aiemmin palvelin
// vastasi 200 ja noindex tuli vasta JS:n jalkeen, joten Googlebot kirjasi
// URLin olemassa olevaksi ja palasi crawlaamaan sita.
//
// Kattavuusportti: catch-all on turvallista poistaa VAIN jos jokainen reitti
// jonka appi osaa renderoida on kirjoitettu levylle. Portti lukee reitit
// src/App.tsx:n taulukosta — EI sitemapista, koska /partner-with-us on
// tarkoituksella noindex eika siksi ole sitemapissa. Juuri sen kaltainen sivu
// jai kiinni vain catch-alliin.
{
  const shell404 = patchHtml({
    lang: 'en',
    title: 'Page not found',
    h1: 'Lost in Lapland',
    description: 'This page does not exist. Browse Lapland wedding venues, locations and planning guides instead.',
    image: OLETUSKUVA,
    canonical: '/',
    ogLocaleStr: 'en_GB',
    noindex: true,
  });
  writeFileSync(resolve(DIST, '404.html'), shell404);

  const ongelmat = [];
  if (!/name="robots" content="noindex/.test(shell404)) ongelmat.push('404.html: noindex puuttuu');
  if (/rel="canonical"/.test(shell404)) ongelmat.push('404.html: canonical lasna (ei saa olla)');
  if ((shell404.match(/name="robots"/g) || []).length !== 1) ongelmat.push('404.html: robots-metoja != 1');

  const appSrc = readFileSync(resolve(__dirname, '..', 'src', 'App.tsx'), 'utf-8');
  const taulukkoAlku = appSrc.indexOf('const routes = [');
  const taulukkoLoppu = appSrc.indexOf('\n];', taulukkoAlku);
  if (taulukkoAlku === -1 || taulukkoLoppu === -1) {
    ongelmat.push('App.tsx: reittitaulukkoa ei voitu lukea — porttia ei voi ajaa');
  } else {
    const taulukko = appSrc.slice(taulukkoAlku, taulukkoLoppu);
    const appPolut = [...taulukko.matchAll(/path:\s*'([^']*)'/g)].map((m) => m[1]);
    // Nama EIVAT tarvitse prerenderia: dynaamiset segmentit kirjoitetaan datasta
    // omina reitteinaan, ja kaksi vanhaa polkua ohjataan palvelintasolla
    // 301:lla (public/_redirects), joten React-reitti ei koskaan aktivoidu
    // suoralla osumalla.
    const eiTarvitse = new Set(['planners', 'contact']);
    const puuttuvat = [];
    for (const polku of appPolut) {
      if (polku.includes(':') || eiTarvitse.has(polku)) continue;
      for (const L of LOCALES) {
        const kanoninen = polku === '' ? '/' : `/${polku}`;
        const distPolku = kanoninen === '/' ? (L.prefix || '/') : (L.prefix + kanoninen);
        if (!existsSync(pathToFile(distPolku))) puuttuvat.push(`${L.lang} ${distPolku}`);
      }
    }
    if (puuttuvat.length) {
      ongelmat.push(
        `${puuttuvat.length} reittia joita appi renderoi mutta prerender ei kirjoittanut: ` +
          puuttuvat.slice(0, 8).join(', ') + (puuttuvat.length > 8 ? ' …' : '')
      );
    }
    console.log(`[prerender] kattavuusportti: ${appPolut.length} app-reittia, ${puuttuvat.length} kattamatta`);
  }

  if (ongelmat.length) {
    console.error('\n[prerender] 404/KATTAVUUSPORTTI EPAONNISTUI:');
    for (const o of ongelmat) console.error(`  - ${o}`);
    console.error('public/_redirects ei sisalla catch-allia, joten kattamaton reitti on LIVENA 404.\n');
    process.exit(1);
  }
  console.log('[prerender] wrote dist/404.html — 404 + kattavuusportti OK');
}
