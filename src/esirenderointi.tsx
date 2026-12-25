import type { ReactNode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import { LangProvider } from './i18n/LangContext';
import Home from './pages/Home';
import Locations from './pages/Locations';
import LocationPage from './pages/LocationPage';
import WeddingTypesIndex from './pages/WeddingTypesIndex';
import WeddingTypePage from './pages/WeddingTypePage';
import Venues from './pages/Venues';
import VenuePage from './pages/VenuePage';
import Photographers from './pages/Photographers';
import Checklist from './pages/Checklist';
import PracticalGuide from './pages/PracticalGuide';
import Pricing from './pages/Pricing';
import Traditions from './pages/Traditions';
import Contact from './pages/Contact';
import PartnerWithUs from './pages/PartnerWithUs';
import Privacy from './pages/legal/Privacy';
import Terms from './pages/legal/Terms';
import CookiePolicy from './pages/legal/CookiePolicy';

/**
 * Rakennuksen aikana ajettava osa (scripts/prerender-meta.mjs): piirtää sivun samoilla komponenteilla kuin selain, jotta staattiseen HTML:ään
 * tulee täsmälleen sama teksti kuin lukijalle. Tätä tiedostoa ei ladata selaimeen.
 */
export { locations, locationImage } from './data/locations';
export { weddingTypes } from './data/weddingTypes';
export { venues } from './data/venues';
export { KUVAT } from './data/kuvat';
export { ylakuva } from './data/ylakuvat';
export { HERO_IMAGE } from './data/traditions';

const KIELET = ['', '/fi', '/de', '/ja', '/es', '/br', '/cn', '/kr', '/fr', '/it', '/nl', '/sv'] as const;

const SIVUT: [string, ReactNode][] = [
  ['/', <Home />],
  ['/locations', <Locations />],
  ['/locations/:slug', <LocationPage />],
  ['/wedding-types', <WeddingTypesIndex />],
  ['/wedding-types/:slug', <WeddingTypePage />],
  ['/venues', <Venues />],
  ['/venues/:slug', <VenuePage />],
  ['/photographers', <Photographers />],
  ['/checklist/dvv-foreign-couples', <Checklist />],
  ['/practical-guide', <PracticalGuide />],
  ['/pricing', <Pricing />],
  ['/traditions', <Traditions />],
  ['/contact', <Contact />],
  ['/partner-with-us', <PartnerWithUs />],
  ['/privacy', <Privacy />],
  ['/terms', <Terms />],
  ['/cookie-policy', <CookiePolicy />],
];

/** Sivun HTML ilman yläpalkkia ja alaosaa, esimerkiksi sivunHtml('/fi/venues'). */
export async function sivunHtml(osoite: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={osoite}>
      <LangProvider>
        <Routes>
          {KIELET.flatMap((k) => SIVUT.map(([polku, sivu]) => (
            <Route key={k + polku} path={polku === '/' ? k || '/' : k + polku} element={sivu} />
          )))}
        </Routes>
      </LangProvider>
    </StaticRouter>,
  );
  const purku = new TextDecoder();
  let html = '';
  for await (const pala of prelude as unknown as AsyncIterable<Uint8Array | string>) {
    html += typeof pala === 'string' ? pala : purku.decode(pala, { stream: true });
  }
  return html + purku.decode();
}
