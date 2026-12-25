import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Selaushistorian jokaisen kohdan paikka sivulla, niin kauan kuin välilehti on auki. */
const PAIKAT = new Map<string, number>();

/**
 * Uusi sivu avautuu alusta. Takaisin-napilla lukija palaa samaan kohtaan, josta lähti (esimerkiksi rajattuun hääpaikkojen luetteloon).
 * Osoite, jossa on #osio, kuuluu shared/OsioonVieritys.tsx:lle (App.tsx, heti tämän jälkeen).
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const tapa = useNavigationType();

  // useLayoutEffect, jotta vanhan sivun kuuntelija on poissa ennen kuin uusi sivu vieritetään alkuun.
  useLayoutEffect(() => {
    const muista = () => PAIKAT.set(key, window.scrollY);
    window.addEventListener('scroll', muista, { passive: true });
    return () => window.removeEventListener('scroll', muista);
  }, [key]);

  useLayoutEffect(() => {
    if (hash) return;
    const kohta = tapa === 'POP' ? PAIKAT.get(key) : undefined;
    if (!kohta) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    // Sivun koodi voi vielä latautua: yritetään, kunnes sivu on tarpeeksi pitkä tai sekunti on kulunut.
    const alku = performance.now();
    let id = 0;
    const palaa = () => {
      window.scrollTo({ top: kohta, left: 0, behavior: 'instant' as ScrollBehavior });
      if (Math.abs(window.scrollY - kohta) > 2 && performance.now() - alku < 1000) id = requestAnimationFrame(palaa);
    };
    palaa();
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash]);
  return null;
}
