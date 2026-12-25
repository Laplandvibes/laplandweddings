import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import L from './L';
import { useLang } from '../i18n/LangContext';
import type { Localized } from '../data/localized';
import EcosystemMenu from '../shared/EcosystemMenu';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { perinteidenNimi } from './PageBreadcrumb';
import '../shared/uusiIlme/ylapalkki.css';

/* Valkoinen yläpalkki ja sininen vasen pää, sama kuin muilla uuden ilmeen sivustoilla. Sanamerkki on virallinen tiedosto
   (Shared/brandi/sivustot/tummalle), 1518 x 143. Leveys em-yksikköinä niin, että merkin korkeus on sama kuin muilla sivustoilla. */
const SANAMERKKI_SUHDE = 6.13;
const WM_STYLE = { '--lv-wm-k': SANAMERKKI_SUHDE } as CSSProperties;

const AVAA: Localized<string> = {
  en: 'Open menu', fi: 'Avaa valikko', de: 'Menü öffnen', ja: 'メニューを開く', es: 'Abrir el menú', 'pt-BR': 'Abrir o menu',
  'zh-CN': '打开菜单', ko: '메뉴 열기', fr: 'Ouvrir le menu', it: 'Apri il menu', nl: 'Menu openen', sv: 'Öppna menyn',
};
const SULJE: Localized<string> = {
  en: 'Close menu', fi: 'Sulje valikko', de: 'Menü schließen', ja: 'メニューを閉じる', es: 'Cerrar el menú', 'pt-BR': 'Fechar o menu',
  'zh-CN': '关闭菜单', ko: '메뉴 닫기', fr: 'Fermer le menu', it: 'Chiudi il menu', nl: 'Menu sluiten', sv: 'Stäng menyn',
};

/** Osoite voi päättyä kauttaviivaan tai olla ilman sitä (sääntö 60). Alasivulla näkyy valittuna sen luettelosivu. */
const siisti = (p: string) => p.replace(/\/+$/, '') || '/';

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [vieritetty, setVieritetty] = useState(false);
  const { lang, tr, localePath } = useLang();
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setVieritetty(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  // Valikko auki: sivu ei vierity sen takana, ja Esc sulkee.
  useEffect(() => {
    if (!open) return;
    const ennen = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ennen; document.removeEventListener('keydown', onKey); };
  }, [open]);

  const nyt = (to: string) => {
    const oma = siisti(localePath(to)), p = siisti(pathname);
    return p === oma || p.startsWith(`${oma}/`);
  };
  const linkit = [
    { to: '/venues', label: tr.nav.venues },
    { to: '/locations', label: tr.nav.locations },
    { to: '/wedding-types', label: tr.nav.types },
    { to: '/practical-guide', label: tr.nav.practical },
    { to: '/pricing', label: tr.nav.pricing },
    { to: '/photographers', label: tr.nav.photographers },
  ];

  return (
    <header className={`yp${vieritetty ? ' yp--vieritetty' : ''} fixed top-0 inset-x-0 z-50`}>
      <div className="lv-navrivi max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 h-16">
        <div className="lv-navvasen flex items-center gap-2 sm:gap-5 min-w-0">
          <EcosystemMenu lang={lang} currentDomain="laplandweddings.fi" variant="light" />
          <div className="lv-wm-paikka">
            <L to="/" className="flex items-center shrink-0 xl:mr-2 min-h-11" style={{ textDecoration: 'none' }}>
              <span translate="no" className="notranslate lv-wm text-3xl leading-none inline-block" data-lv-sanamerkki="" style={WM_STYLE}>
                <img src="/brand/laplandweddings-tummalle.svg" alt="" width={1518} height={143} style={{ width: `${SANAMERKKI_SUHDE}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
                <span className="sr-only">#LAPLANDWEDDINGS</span>
              </span>
            </L>
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-0.5">
          {linkit.map((l) => (
            <L key={l.to} to={l.to} aria-current={nyt(l.to) ? 'page' : undefined} className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium no-underline transition-colors ${nyt(l.to) ? 'yp-linkki yp-nyt' : 'yp-linkki'}`}>
              {l.label}
            </L>
          ))}
          <div className="ml-1.5 mr-2"><LanguageSwitcher tone="light" /></div>
          <L to="/contact" data-umami-event="cta_quote_nav" className="px-5 py-2 text-sm font-semibold rounded-full transition-colors hover:bg-[#BE185D] bg-[#DB2777] text-white whitespace-nowrap shrink-0 no-underline">
            {tr.cta.getThreeQuotesShort}
          </L>
        </nav>

        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <LanguageSwitcher tone="light" />
          <button
            type="button"
            className="yp-nappi shrink-0 flex h-11 w-11 items-center justify-center rounded-full transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? SULJE[lang] : AVAA[lang]}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Puhelimen ja tabletin valikko koko korkeudelta palkin alla, tabletilla oikeassa reunassa. */}
      {open && createPortal(
        <>
          <button type="button" aria-label={SULJE[lang]} onClick={() => setOpen(false)} className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] hidden bg-[#002F6C]/40 md:block" />
          <nav className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] yp-peite overflow-y-auto overscroll-contain pb-10 md:left-auto md:w-[400px] md:border-l md:border-[#B4C7DD]">
            <div className="p-4">
              <L to="/contact" data-umami-event="cta_quote_nav" className="flex min-h-14 items-center justify-center rounded-xl bg-[#DB2777] px-4 text-center font-body text-[17px] font-bold text-white no-underline">
                {tr.cta.getThreeQuotes}
              </L>
            </div>
            {[{ to: '/', label: tr.nav.home }, ...linkit, { to: '/traditions', label: perinteidenNimi(lang) }].map((l) => {
              const valittu = l.to === '/' ? siisti(pathname) === siisti(localePath('/')) : nyt(l.to);
              return (
                <L key={l.to} to={l.to} aria-current={valittu ? 'page' : undefined} className={`flex min-h-[52px] items-center border-l-[3px] pl-[13px] pr-4 py-2.5 font-body text-[17px] font-semibold text-[#0F172A] no-underline ${valittu ? 'border-[#DB2777] bg-[#EAF2FB]' : 'border-transparent'}`}>
                  {l.label}
                </L>
              );
            })}
          </nav>
        </>,
        document.body,
      )}
    </header>
  );
}
