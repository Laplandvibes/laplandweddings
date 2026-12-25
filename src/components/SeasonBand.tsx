import type { Localized } from '../data/localized';

/** Kahdentoista kuukauden nauha. Kuukausien nimet tulevat selaimelta lukijan kielellä, värit ja selitteet sivulta. */
export interface SeasonSegment {
  /** Kuukaudet nollasta alkaen (0 = tammikuu). */
  months: number[];
  color: string;
  label: string;
}

const INTL: Record<string, string> = {
  fi: 'fi-FI', en: 'en-GB', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR',
  'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

function kuukaudet(lang: string): string[] {
  const numerot = Array.from({ length: 12 }, (_, i) => String(i + 1));
  try {
    const fmt = new Intl.DateTimeFormat(INTL[lang] || 'en', { month: 'short' });
    const lyhyet = Array.from({ length: 12 }, (_, i) => fmt.format(new Date(2026, i, 15)).replace(/\.$/, ''));
    // Suomen "tammik." ei mahdu kahdestoistaosaan kortista. Numero mahtuu joka kielellä.
    if (lyhyet.every((m) => m.length <= 4)) return lyhyet;
  } catch { /* numerot */ }
  return numerot;
}

export default function SeasonBand({ lang, segments }: { lang: keyof Localized<string>; segments: SeasonSegment[] }) {
  return (
    <figure className="wd-kuukaudet">
      <ol aria-hidden="true">
        {kuukaudet(lang).map((nimi, i) => (
          <li key={i}>
            <i style={{ background: segments.find((s) => s.months.includes(i))?.color }} />
            {nimi}
          </li>
        ))}
      </ol>
      <ul>
        {segments.map((s) => <li key={s.label}><i style={{ background: s.color }} />{s.label}</li>)}
      </ul>
    </figure>
  );
}
