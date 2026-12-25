import SharedNotFound from '../shared/NotFound';
import { useLang } from '../i18n/LangContext';

export default function NotFound() {
  const { lang, tr, localePath } = useLang();
  return (
    <SharedNotFound
      lang={lang}
      siteName="LaplandWeddings"
      homeHref={localePath('/')}
      variant="light"
      landmark={false}
      links={[
        { href: localePath('/venues'), label: tr.nav.venues },
        { href: localePath('/wedding-types'), label: tr.nav.types },
        { href: localePath('/locations'), label: tr.nav.locations },
      ]}
    />
  );
}
