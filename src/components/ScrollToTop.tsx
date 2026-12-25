import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Uusi sivu avautuu alusta. Osoite, jossa on #osio, kuuluu shared/OsioonVieritys.tsx:lle (App.tsx, heti tämän jälkeen). */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}
