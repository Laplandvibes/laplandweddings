import SEO from '../../components/SEO';
import { useTr, useLang } from '../../i18n/LangContext';
import { useOtsikot } from '../../lib/otsikot';

/** Peruutussivu on koko verkostossa vain hubilla, koska uutiskirjelista on yksi. Loppukauttaviiva säästää lukijalta turhan uudelleenohjauksen. */
const HUBIN_KIELI: Record<string, string> = {
  en: '', fi: 'fi/', de: 'de/', ja: 'ja/', es: 'es/', 'pt-BR': 'br/', 'zh-CN': 'cn/', ko: 'kr/', fr: 'fr/', it: 'it/', nl: 'nl/', sv: 'sv/',
};

export default function Privacy() {
  const tr = useTr();
  const { lang } = useLang();
  const o = useOtsikot('/privacy');
  const {
    updated, controllerLabel, paragraphs, newsletterBefore, unsubLabel, newsletterAfter, turnstileBefore, turnstileLabel, turnstileAfter,
  } = tr.legal.privacy;
  return (
    <section className="wd-ehdot">
      <SEO title={o.title} description={o.description} path="/privacy" />
      <div className="ev-sisus">
        <div className="wd-ehdot-kortti">
          <h1>{o.h1}</h1>
          <p className="wd-pieni">{updated}</p>
          <p><strong>{controllerLabel}</strong><br />LaPeso Oy, <a href="mailto:info@laplandvibes.com">info@laplandvibes.com</a></p>
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
          {/* Cloudflare Turnstile (yhteydenottolomakkeen ihmistarkistus): Cloudflaren ehto on, että seloste viittaa tähän asiakirjaan. */}
          <p>
            {turnstileBefore}
            <a href="https://www.cloudflare.com/turnstile-privacy-policy/" target="_blank" rel="noopener">{turnstileLabel}</a>
            {turnstileAfter}
          </p>
          {/* Uutiskirje: käsittely ja peruutustapa (tietosuoja-asetuksen 13 artikla). Linkki on oikea linkki, jotta peruutus onnistuu heti. */}
          <p>
            {newsletterBefore}
            <a href={`https://laplandvibes.com/${HUBIN_KIELI[lang] ?? ''}unsubscribe/`} target="_blank" rel="noopener">{unsubLabel}</a>
            {newsletterAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
