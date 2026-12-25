import SharedFooter from '../shared/Footer';
import JobNetworkBanner from '../shared/JobNetworkBanner';
import { useLang } from '../i18n/LangContext';
import { perinteidenNimi } from './PageBreadcrumb';

/** Verkoston yhteinen alaosa. Sivusto antaa vain omat pääsivunsa, tekstit ja muu ulkoasu tulevat yhteisestä osasta. */
export default function Footer() {
  const { lang, tr, localePath } = useLang();
  return (
    <>
      <JobNetworkBanner siteId="laplandweddings" />
      <SharedFooter
        pillarLinks={[
          { name: tr.nav.venues, href: localePath('/venues') },
          { name: tr.nav.locations, href: localePath('/locations') },
          { name: tr.nav.types, href: localePath('/wedding-types') },
          { name: tr.nav.practical, href: localePath('/practical-guide') },
          { name: tr.nav.pricing, href: localePath('/pricing') },
          { name: tr.nav.photographers, href: localePath('/photographers') },
          { name: perinteidenNimi(lang), href: localePath('/traditions') },
        ]}
      />
    </>
  );
}
