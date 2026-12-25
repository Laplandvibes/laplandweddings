import type { CSSProperties } from 'react';

/** Hintaluettelon rivit samalla asteikolla. Jokainen pylväs on rivin oma julkaistu hinta, mitään ei ole arvioitu. */
export interface CostRangeRow {
  label: string;
  min: number;
  /** null = hinta on muotoa "alkaen". */
  max: number | null;
  rangeText: string;
}

export default function CostRangeChart({ rows, title }: { rows: CostRangeRow[]; title: string }) {
  const suurin = Math.max(...rows.map((r) => r.max ?? r.min)) || 1;
  return (
    <figure className="wd-paneeli wd-vertailu">
      <h3>{title}</h3>
      <ul className="wd-pylvaat">
        {rows.map((r) => (
          <li key={r.label}>
            <b>{r.label}</b>
            <i aria-hidden="true" style={{ '--alku': `${(r.min / suurin) * 96}%`, '--pituus': `${r.max == null ? 4 : ((r.max - r.min) / suurin) * 96}%` } as CSSProperties} />
            <span>{r.rangeText}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
