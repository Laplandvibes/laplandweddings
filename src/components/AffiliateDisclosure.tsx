import { useLang } from '../i18n/LangContext';
import { MAINOSMERKINTA } from '../shared/mainosmerkinta';

/** Lyhyt mainosmerkintä sivun lopussa, samassa reunassa kuin muu sisältö. Palkkio selitetään käyttöehdoissa. Näytetään KuvienTekijat-osan yläpuolella. */
export default function AffiliateDisclosure() {
  const { lang } = useLang();
  return <p>{(MAINOSMERKINTA[lang as keyof typeof MAINOSMERKINTA] ?? MAINOSMERKINTA.en).sivulla}</p>;
}
