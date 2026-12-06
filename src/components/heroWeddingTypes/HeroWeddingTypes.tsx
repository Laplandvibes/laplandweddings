import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { CalendarDays, Heart, Users } from 'lucide-react';
import L from '../L';
import ImgCredit, { type ImageCredit } from '../ImgCredit';
import { useLang } from '../../i18n/LangContext';
import { t as translations } from '../../i18n/translations';
import { weddingTypes, type WeddingType } from '../../data/weddingTypes';
import { getVenueBySlug } from '../../data/venues';
import { pickLocalized, type Localized } from '../../data/localized';
import { ui } from '../../data/uiStrings';
import { Erotinrivi, erotinOsat } from '../../shared/Erotin';
import { fraasit } from '../../shared/cjk/fraasit';
import { fraasiLapset } from '../../shared/cjk/otsikko';
import './heroWeddingTypes.css';

/**
 * Front-page hero: the site's own wedding types ARE the hero.
 *
 * Same structure as the network hub's approved hero (laplandvibes HeroKohteet) and the
 * laplandhoteldeals hero of 6.12.2026 (HeroDeals): the photograph, a reader's question as the
 * headline, a list the reader can pick from, and one cream card that answers for the picked
 * item with one primary button.
 *
 *  - Desktop (1024 px+): photo behind everything with one gradient on the text side, headline
 *    and the type list on the left, the card on the right.
 *  - Narrower: the photo is its own clean band on top (no text on it), then the headline, the
 *    types as a swipeable row with arrows, then the same card with the button first.
 *
 * Nothing here is new data: names, taglines, guest counts, seasons, photos and credits come from
 * data/weddingTypes.ts, and the venue count is the number of that type's venueSlugs that exist in
 * data/venues.ts (the same list the type's own page prints under "Suitable venues").
 */

const CJK = /[぀-ヿ㐀-鿿가-힯＀-￯]/;
const NBSP = ' ';
const SHY = '­';

/** Line width in em: a Bebas Neue capital is about 0.4 em, a CJK glyph about 1.05 em. */
const emWidth = (s: string): number =>
  [...s].reduce((w, ch) => w + (ch === SHY ? 0 : CJK.test(ch) ? 1.05 : ch === ' ' || ch === NBSP ? 0.25 : 0.4), 0);

/**
 * Widest line when `s` is set on at most two lines. A line may break at a space, after a hyphen
 * ("Mitternachtssonnen-" / "Hochzeit") and, in Chinese and Japanese, at the phrase boundaries the site's own
 * heading splitter finds (shared/cjk: "オーロラ" / "ウェディング", never inside a word).
 */
function twoLineEm(s: string): number {
  const cuts: number[] = [];
  for (let i = 1; i < s.length; i++) if (s[i] === ' ' || s[i] === NBSP || s[i - 1] === '-') cuts.push(i);
  if (CJK.test(s)) {
    let at = 0;
    for (const phrase of fraasit(s).slice(0, -1)) { at += phrase.length; cuts.push(at); }
  }
  let least = emWidth(s);
  for (const i of cuts) least = Math.min(least, Math.max(emWidth(s.slice(0, i).trim()), emWidth(s.slice(i).trim())));
  // No line can be narrower than the widest piece that cannot break.
  const edges = [0, ...[...new Set(cuts)].sort((x, y) => x - y), s.length];
  const widestPiece = Math.max(...edges.slice(1).map((e, k) => emWidth(s.slice(edges[k], e).trim())));
  return Math.max(least, widestPiece);
}

/** One line when it fits the desktop column, otherwise two lines split at the most even space. */
const ONE_LINE_EM = 5.8;
function titleLines(s: string, cjk: boolean): string[] {
  if (cjk) {
    const i = s.search(/[、，,]\s*/);
    return i > 0 ? [s.slice(0, i + 1), s.slice(i + 1).trim()] : [s];
  }
  if (emWidth(s) <= ONE_LINE_EM) return [s];
  let best: string[] = [s];
  let least = Infinity;
  for (let i = s.indexOf(' '); i > 0; i = s.indexOf(' ', i + 1)) {
    const r = [s.slice(0, i), s.slice(i + 1)];
    const m = Math.max(...r.map(emWidth));
    if (m < least) { least = m; best = r; }
  }
  return best;
}

/** Same switch the old hero used: summer photograph and summer headline from 1 May to 31 Aug. */
const isSummerSeason = (): boolean => { const m = new Date().getMonth() + 1; return m >= 5 && m <= 8; };

/**
 * Card photographs that differ from the type's own heroImage. Network rule: never an AI image in a hero,
 * and a card never ships without a photo. types/glass-igloo.webp is the site's one remaining AI image
 * (public/images/KUVALAHTEET.json, ai_remaining_20260919), so the hero card shows a real photograph of a
 * glass igloo instead: Kakslauttanen under the northern lights, 20 Feb 2014 (Flickr 14027037371, CC BY 2.0,
 * resized only; the photographer's own notice stays in the frame). Receipt in KUVALAHTEET.json.
 */
const CARD_PHOTO: Record<string, { src: string; credit: ImageCredit }> = {
  'glass-igloo': {
    src: '/images/stock/type-glass-igloo-kakslauttanen-lim.webp',
    credit: {
      name: 'Kelvin Lim', license: 'CC BY 2.0', url: 'https://www.flickr.com/photos/kelvinlls/14027037371/',
      caption: {
        en: 'Pictured: Kakslauttanen', fi: 'Kuvassa Kakslauttanen', de: 'Im Bild: Kakslauttanen', ja: '写真：Kakslauttanen',
        es: 'En la imagen: Kakslauttanen', 'pt-BR': 'Na foto: Kakslauttanen', 'zh-CN': '图为 Kakslauttanen', ko: '사진: Kakslauttanen',
        fr: 'Sur la photo : Kakslauttanen', it: 'Nella foto: Kakslauttanen', nl: 'Op de foto: Kakslauttanen', sv: 'På bilden: Kakslauttanen',
      },
    },
  },
};
const cardPhoto = (wt: WeddingType): { src: string; credit?: ImageCredit } => CARD_PHOTO[wt.slug] ?? { src: wt.heroImage, credit: wt.heroCredit };

/**
 * Where the subject sits in each type's photograph (object-position). The card shows the photo as a wide
 * strip on desktop; centred, that strip cut the heads off the couple in the elopement photo and showed only
 * sky in the portrait-format vow-renewal photo. The files themselves are untouched (CSS cover only).
 */
const CARD_FOCUS: Record<string, string> = {
  'northern-lights': '50% 42%',
  'snow-chapel': '50% 60%',
  'glass-igloo': '70% 100%',
  'midnight-sun': '50% 52%',
  elopement: '50% 14%',
  'vow-renewal': '50% 94%',
};

interface HeroPhoto {
  /** Path without extension; .jpg, .webp and .avif exist for every hero photograph. */
  base: string;
  /** Widths of the "-<w>" variants that exist next to the full-size file. */
  variants: number[];
  width: number;
  height: number;
  /** object-position under 1024 px (the clean band) and from 1024 px (the whole hero). */
  focus: string;
  focusWide: string;
  /** Desktop only: how much wider than the hero the picture is drawn, which moves its middle right by half of this. */
  shiftWide: string;
  /** Desktop only: strength of the text-side gradient over this photograph (measured for contrast, see the CSS). */
  gradient: number;
  credit: ImageCredit;
  alt: Localized<string>;
}

/* Licence receipts: public/images/KUVALAHTEET.json. Both files are already in use on this site;
   nothing was downloaded or generated for the hero. */
const WINTER_PHOTO: HeroPhoto = {
  // Kemi SnowCastle ice hall: bright carved snow, candles on ice tables. CC BY 2.0, the file is a
  // crop of the original and says so in the credit. Also the /wedding-types hero.
  base: '/images/heroes/kemi-lumilinna-jaasali',
  variants: [],
  width: 2400,
  height: 1350,
  focus: '50% 62%',
  focusWide: '50% 55%',
  shiftWide: '160px',
  gradient: 0.7,
  credit: {
    name: 'Art of Backpacking',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:SnowCastle,_Kemi,_Finland.jpg',
    cropped: true,
    caption: {
      en: 'Pictured: Kemi SnowCastle',
      fi: 'Kuvassa Kemin LumiLinna',
      de: 'Im Bild: SnowCastle Kemi',
      ja: '写真：ケミのスノーキャッスル',
      es: 'En la imagen: SnowCastle de Kemi',
      'pt-BR': 'Na foto: SnowCastle de Kemi',
      'zh-CN': '图为凯米雪堡',
      ko: '사진: 케미 눈성',
      fr: 'Sur la photo : SnowCastle de Kemi',
      it: 'Nella foto: SnowCastle di Kemi',
      nl: 'Op de foto: SnowCastle Kemi',
      sv: 'På bilden: Kemis snöslott',
    },
  },
  alt: {
    en: 'The ice hall of Kemi SnowCastle in blue light',
    fi: 'Kemin LumiLinnan jääsali sinisessä valossa',
    de: 'Der Eissaal des SnowCastle in Kemi in blauem Licht',
    ja: '青い光に照らされたケミのスノーキャッスルの氷のホール',
    es: 'La sala de hielo del SnowCastle de Kemi bajo luz azul',
    'pt-BR': 'O salão de gelo do SnowCastle de Kemi sob luz azul',
    'zh-CN': '蓝光下的凯米雪堡冰厅',
    ko: '푸른 조명 속 케미 눈성의 얼음 홀',
    fr: 'La salle de glace du SnowCastle de Kemi sous une lumière bleue',
    it: 'La sala di ghiaccio dello SnowCastle di Kemi in luce blu',
    nl: 'De ijszaal van het SnowCastle in Kemi in blauw licht',
    sv: 'Issalen i Kemis snöslott i blått ljus',
  },
};

const SUMMER_PHOTO: HeroPhoto = {
  // Unchanged from the old hero: the midnight sun over Lake Inari. CC BY 3.0, cropped.
  base: '/images/heroes/midnight-sun-inari-teker',
  variants: [800, 1200],
  width: 2400,
  height: 1350,
  focus: '50% 60%',
  focusWide: '50% 60%',
  shiftWide: '0px',
  gradient: 0.8,
  credit: {
    name: 'Tevfik Teker',
    license: 'CC BY 3.0',
    url: 'https://commons.wikimedia.org/wiki/File:Midnight_Sun_in_Inari_-_panoramio_(5).jpg',
    cropped: true,
  },
  alt: {
    fi: 'Keskiyön aurinko Inarijärven yllä juhannuksen aikaan',
    en: 'The midnight sun over Lake Inari around midsummer',
    de: 'Die Mitternachtssonne über dem Inarisee um die Mittsommerzeit',
    ja: '夏至の頃、イナリ湖の上に輝く真夜中の太陽',
    es: 'El sol de medianoche sobre el lago Inari en pleno verano',
    'pt-BR': 'O sol da meia-noite sobre o lago Inari no auge do verão',
    'zh-CN': '仲夏时节，伊纳里湖上空的午夜阳光。',
    ko: '한여름 이나리 호수 위의 백야의 태양',
    fr: 'Le soleil de minuit sur le lac Inari autour du solstice d’été',
    it: 'Il sole di mezzanotte sul lago Inari intorno al solstizio d’estate',
    nl: 'De middernachtzon boven het Inarimeer rond midzomer',
    sv: 'Midnattssolen över Enare träsk kring midsommar',
  },
};

const srcSet = (p: HeroPhoto, ext: 'avif' | 'webp'): string =>
  [...p.variants.map((w) => `${p.base}-${w}.${ext} ${w}w`), `${p.base}.${ext} ${p.width}w`].join(', ');

interface TypeRow {
  wt: WeddingType;
  /** Venues of this type that exist in data/venues.ts. */
  venues: number;
}

/** The types shown in the hero, in the order of the cards below it; the midnight-sun type leads in summer. */
function heroRows(summer: boolean): TypeRow[] {
  const rows = weddingTypes
    .filter((wt) => !!cardPhoto(wt).src)
    .map((wt) => ({ wt, venues: wt.venueSlugs.filter((s) => !!getVenueBySlug(s)).length }));
  if (!summer) return rows;
  return [...rows.filter((r) => r.wt.slug === 'midnight-sun'), ...rows.filter((r) => r.wt.slug !== 'midnight-sun')];
}

/** The number part of a capacity line ("2–60 vierasta" → "2–60", "ゲスト2〜60名" → "2〜60"); null when it states none. */
function guestNumbers(capacity: string): string | null {
  const m = capacity.match(/\d+(?:\s*[–\-~〜]\s*\d+)?/);
  return m ? m[0].replace(/\s+/g, '') : null;
}

type OptionalHomeCopy = Partial<Record<'heroQuestion' | 'heroLead' | 'heroTitleSummer' | 'heroSubtitleSummer', string>>;

export default function HeroWeddingTypes() {
  const { lang, dataLang, tr } = useLang();

  const summer = isSummerSeason();
  const rows = useMemo(() => heroRows(summer), [summer]);
  const [picked, setPicked] = useState<string | null>(null);
  const [wide, setWide] = useState(false);
  const intent = useRef(0);
  const listRef = useRef<HTMLUListElement | null>(null);
  const scrolled = useRef<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => { mq.removeEventListener('change', on); window.clearTimeout(intent.current); };
  }, []);

  const pick = useCallback((slug: string) => {
    window.clearTimeout(intent.current);
    setPicked(slug);
  }, []);
  /** The pointer picks after a short pause, so crossing the list does not flicker the card. */
  const hover = (slug: string) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => pick(slug), 90);
  };

  const idx = Math.max(0, rows.findIndex((r) => r.wt.slug === picked));
  const row = rows[idx] as TypeRow | undefined;
  const prev = idx > 0 ? rows[idx - 1] : null;
  const next = idx < rows.length - 1 ? rows[idx + 1] : null;

  // Narrow screens: bring the picked type into the middle of the row (the row moves, the page does not).
  useEffect(() => {
    // Not on first paint: the row starts at its beginning so the first type shows whole.
    if (picked === null || scrolled.current === picked || wide) return;
    scrolled.current = picked;
    const ul = listRef.current;
    const li = ul?.querySelector<HTMLElement>('button.hwh-on')?.parentElement;
    if (!ul || !li) return;
    // A pill wider than the row (a long type name) is shown from its beginning, not centred with both ends cut.
    const left = li.offsetWidth > ul.clientWidth - 28 ? li.offsetLeft - 8 : li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2;
    ul.scrollTo({ left: Math.max(0, left), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [wide, picked]);

  // The row fades only on the side that has more types (heroWeddingTypes.css: data-alku-ohi, data-lopussa).
  useEffect(() => {
    const ul = listRef.current;
    if (!ul || wide) return;
    const update = () => {
      const max = ul.scrollWidth - ul.clientWidth;
      ul.toggleAttribute('data-alku-ohi', ul.scrollLeft > 1);
      ul.toggleAttribute('data-lopussa', ul.scrollLeft >= max - 1);
    };
    update();
    ul.addEventListener('scroll', update, { passive: true });
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    if (ro) { ro.observe(ul); ul.querySelectorAll('li').forEach((li) => ro.observe(li)); }
    return () => { ul.removeEventListener('scroll', update); ro?.disconnect(); };
  }, [wide, rows.length]);

  // ── Headline: the site's own h1 words stay as the small line, the question is the large one ──
  // Locales without the new keys keep their current h1 as the large line and their current subtitle as the lead.
  const home = tr.home as typeof tr.home & OptionalHomeCopy;
  const enHome = translations.en.home as typeof tr.home & OptionalHomeCopy;
  const oldH1 = summer ? (home.heroTitleSummer ?? enHome.heroTitleSummer ?? tr.home.heroTitle) : tr.home.heroTitle;
  const oldLead = summer ? (home.heroSubtitleSummer ?? enHome.heroSubtitleSummer ?? tr.home.heroSubtitle) : tr.home.heroSubtitle;
  const title = home.heroQuestion ?? oldH1;
  const small = home.heroQuestion ? oldH1 : null;
  const lead = home.heroQuestion && home.heroLead ? home.heroLead : oldLead;
  const cjk = CJK.test(title);
  const lines = titleLines(title, cjk);
  const em = Math.max(...lines.map(emWidth), 1);

  const photo = summer ? SUMMER_PHOTO : WINTER_PHOTO;

  const name = (r: TypeRow) => r.wt.name[dataLang];
  const capacity = (r: TypeRow) => pickLocalized(r.wt.capacity, lang);
  // The desktop list is set as large as its longest row allows: name in em, plus the icon and the digits beside it.
  const listEm = Math.max(1, ...rows.map((r) => emWidth(name(r)) + 0.3 + (guestNumbers(capacity(r))?.length ?? 0) * 0.27)) * 1.07;
  const cjkJoin = lang === 'ja' || lang === 'zh-CN' || lang === 'ko';

  return (
    <section className={`hwh${rows.length === 0 ? ' hwh-tyhja' : ''}`} aria-labelledby="hwh-h1" style={{ ['--hwh-kohdistus' as string]: photo.focus, ['--hwh-kohdistus-tk' as string]: photo.focusWide, ['--hwh-siirto' as string]: photo.shiftWide, ['--hwh-liuku-a' as string]: photo.gradient } as CSSProperties}>
      <div className="hwh-kehys">
        <div className="hwh-media">
          <picture>
            <source srcSet={srcSet(photo, 'avif')} sizes="100vw" type="image/avif" />
            <source srcSet={srcSet(photo, 'webp')} sizes="100vw" type="image/webp" />
            <img
              src={`${photo.base}.jpg`}
              alt={pickLocalized(photo.alt, lang)}
              className="hwh-kuva"
              fetchPriority="high"
              decoding="async"
              loading="eager"
              width={photo.width}
              height={photo.height}
            />
          </picture>
          <div className="hwh-liuku" aria-hidden="true" />
        </div>
      </div>

      <div className="hwh-in">
        <div className="hwh-vasen">
          <h1 id="hwh-h1" className="hwh-h1">
            {small && <><span className="hwh-yla">{small}</span>{' '}</>}
            <span className="hwh-iso" data-rivit={lines.length} style={{ ['--h1-em' as string]: em.toFixed(2) } as CSSProperties}>
              {lines.map((r, i) => <span key={i} className="hwh-rivi-o">{r}{i < lines.length - 1 ? ' ' : ''}</span>)}
            </span>
          </h1>
          <p className="hwh-lead">{lead}</p>

          {rows.length > 0 ? (
            <div className="hwh-karuselli" style={{ ['--lista-em' as string]: listEm.toFixed(2) } as CSSProperties}>
              <button type="button" className="hwh-nuoli hwh-nuoli-e" disabled={!prev} aria-label={prev ? name(prev) : undefined}
                onClick={() => prev && pick(prev.wt.slug)} data-umami-event="hero_haatyyppi_nuoli" data-umami-event-suunta="edellinen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <ul className="hwh-lista" ref={listRef} aria-label={ui('eyebrowTypes', lang)}>
                {rows.map((r, i) => {
                  const on = i === idx;
                  const guests = guestNumbers(capacity(r));
                  return (
                    <li key={r.wt.slug}>
                      <button
                        type="button"
                        className={on ? 'hwh-on' : undefined}
                        aria-pressed={on}
                        onMouseEnter={() => hover(r.wt.slug)}
                        onMouseLeave={() => window.clearTimeout(intent.current)}
                        onFocus={() => pick(r.wt.slug)}
                        onClick={() => pick(r.wt.slug)}
                        data-umami-event="hero_haatyyppi_valinta"
                        data-umami-event-tyyppi={r.wt.slug}
                      >
                        <span className="hwh-nimi">{name(r)}</span>
                        {/* The guest numbers as the site states them; a type that states none (outdoors, no fixed count) shows the name only. */}
                        {guests && (
                          <span className="hwh-arvo">
                            <Users aria-hidden="true" />
                            <span aria-hidden="true">{guests}</span>
                            <span className="sr-only">{capacity(r)}</span>
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button type="button" className="hwh-nuoli hwh-nuoli-s" disabled={!next} aria-label={next ? name(next) : undefined}
                onClick={() => next && pick(next.wt.slug)} data-umami-event="hero_haatyyppi_nuoli" data-umami-event-suunta="seuraava">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          ) : (
            <div className="hwh-ei">
              <L to="/venues" className="hwh-nappi hwh-varaa" data-umami-event="hero_haapaikat" data-umami-event-tyyppi="kaikki">
                {tr.cta.seeVenues}
              </L>
            </div>
          )}
          {rows.length > 0 && (
            <L to="/venues" className="hwh-linkki hwh-kaikki hwh-kaikki-tk" data-umami-event="hero_kaikki_haapaikat">
              {tr.cta.seeAllVenues}{NBSP}&rarr;
            </L>
          )}
        </div>

        {row && (
          <div className="hwh-tieto" aria-live="polite">
            <div className="hwh-paa">
              <div className="hwh-foto-k">
                <img key={cardPhoto(row.wt).src} className="hwh-foto" src={cardPhoto(row.wt).src} alt={name(row)} width={640} height={427} decoding="async"
                  style={{ objectPosition: CARD_FOCUS[row.wt.slug] ?? '50% 50%' }} />
                <ImgCredit credit={cardPhoto(row.wt).credit} lang={lang} />
              </div>
              <div className="hwh-paa-t" style={{ ['--nimi-em' as string]: (twoLineEm(name(row)) * 1.08).toFixed(2) } as CSSProperties}>
                <p className="hwh-tieto-nimi">{fraasiLapset(name(row))}</p>
                <p className="hwh-meta"><Users aria-hidden="true" /><span className="sr-only">{tr.sections.capacity}: </span>{capacity(row)}</p>
              </div>
            </div>

            {/* What the site already says about this type: its one-line description and its season. */}
            <ul className="hwh-faktat">
              <li><Heart aria-hidden="true" /><span>{row.wt.tagline[dataLang]}</span></li>
              <li><CalendarDays aria-hidden="true" /><span><span className="sr-only">{tr.sections.season}: </span>{row.wt.bestSeason[dataLang]}</span></li>
            </ul>

            <div className="hwh-tieto-ala">
              <div className="hwh-rivi">
                {row.venues > 0 && (
                  <p className="hwh-maara">
                    <span className="hwh-luku">{row.venues}</span>
                    {cjkJoin ? '' : ' '}
                    <span className="hwh-luku-s">{ui('venuesSurveyed', lang)}</span>
                  </p>
                )}
                {/* The button opens this type's own list of venues. We represent none of them, and the label says only "see". */}
                <L
                  to={row.venues > 0 ? `/wedding-types/${row.wt.slug}#venues` : `/wedding-types/${row.wt.slug}`}
                  className="hwh-nappi hwh-varaa"
                  data-umami-event="hero_haapaikat"
                  data-umami-event-tyyppi={row.wt.slug}
                >
                  {row.venues > 0 ? tr.cta.seeVenues : tr.cta.learnMore}
                </L>
              </div>
              <p className="hwh-kysy">
                <L to="/contact" className="hwh-kysy-l" data-umami-event="hero_haakysely" data-umami-event-tyyppi={row.wt.slug}>
                  {tr.cta.getThreeQuotes}{NBSP}&rarr;
                </L>
              </p>
              <Erotinrivi className="hwh-huom" osat={erotinOsat(tr.home.heroReassure)} />
            </div>
          </div>
        )}

        {rows.length > 0 && (
          <L to="/venues" className="hwh-linkki hwh-kaikki hwh-kaikki-kapea" data-umami-event="hero_kaikki_haapaikat">
            {tr.cta.seeAllVenues}{NBSP}&rarr;
          </L>
        )}
      </div>

      {/* The hero photograph's credit sits in the corner of its own photo: under the band's fade on
          narrow screens, bottom right of the hero on desktop. */}
      <ImgCredit credit={photo.credit} lang={lang} className="hwh-kred" />
    </section>
  );
}
