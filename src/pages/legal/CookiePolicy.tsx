import SEO from '../../components/SEO';
import { useTr } from '../../i18n/LangContext';
import { useOtsikot } from '../../lib/otsikot';

/**
 * Evästekäytäntö. Ryhmien nimet ovat samat kuin evästelipun kytkimissä (src/shared/evasteet/tekstit.ts), ja nappi avaa samat asetukset.
 */
export default function CookiePolicy() {
  const c = useTr().legal.cookies;
  const o = useOtsikot('/cookie-policy');
  return (
    <section className="wd-ehdot">
      <SEO title={o.title} description={o.description} path="/cookie-policy" />
      <div className="ev-sisus">
        <div className="wd-ehdot-kortti">
          <h1>{o.h1}</h1>
          <p className="wd-pieni">{c.updated}</p>
          <h2>{c.essentialTitle}</h2>
          <p>{c.essentialBody}</p>
          <p>{c.storageIntro}</p>
          <p><strong translate="no">laplandweddings_cookie_consent</strong><br />{c.storageConsent}</p>
          <p>{c.storageLang}</p>
          <h2>{c.analyticsTitle}</h2>
          <p>{c.analyticsBody}</p>
          <p><strong translate="no">_ga, _ga_*</strong><br />{c.analyticsDuration}</p>
          <p>{c.analyticsCounters}</p>
          <h2>{c.gygTitle}</h2>
          <p>{c.gygBody}</p>
          <h2>{c.managingTitle}</h2>
          <p>{c.managing}</p>
          <button
            type="button"
            className="ev-nappi wd-osan-nappi"
            onClick={(e) => window.dispatchEvent(new CustomEvent('lv-evasteet-avaa', { cancelable: true, detail: e.currentTarget }))}
          >
            {c.withdrawButton}
          </button>
        </div>
      </div>
    </section>
  );
}
