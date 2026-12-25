import L from './L';
import { Nuoli, Pallot } from './evOsat';
import type { Localized } from '../data/localized';
import { pickLocalized } from '../data/localized';
import { DIAG } from '../data/diagramText';

/** Oppaan ensimmäinen kysymys ja sen kaksi vastausta: symboliset häät ilman papereita tai virallinen avioliitto Suomessa. */
export default function RouteFork({ lang, symbolicTitle, symbolicBody, legalTitle, legalBody, seeVenues }: {
  lang: keyof Localized<string>;
  symbolicTitle: string;
  symbolicBody: string;
  legalTitle: string;
  legalBody: string;
  seeVenues: string;
}) {
  const p = (k: keyof typeof DIAG) => pickLocalized(DIAG[k], lang);
  return (
    <div className="wd-haara">
      <p className="wd-haara-kysymys">{p('forkQuestion')}</p>
      <section className="wd-paneeli">
        <p className="wd-vastaus">{p('no')}</p>
        <h3>{symbolicTitle}</h3>
        <p>{symbolicBody}</p>
        <Pallot rivit={[p('symNoPapers'), p('symDate'), p('symHome')]} />
        <L to="/venues" className="ev-linkki">{seeVenues}<Nuoli /></L>
      </section>
      <section className="wd-paneeli">
        <p className="wd-vastaus">{p('yes')}</p>
        <h3>{legalTitle}</h3>
        <p>{legalBody}</p>
        <Pallot rivit={[p('legExam'), p('legCert'), p('legWeeks')]} />
        <a href="#steps" className="ev-linkki">{p('legSteps')}<Nuoli suunta="alas" /></a>
      </section>
    </div>
  );
}
