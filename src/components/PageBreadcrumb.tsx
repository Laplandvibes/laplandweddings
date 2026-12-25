import { useLocation } from 'react-router-dom';
import Breadcrumbs from '../shared/Breadcrumbs';
import { useLang } from '../i18n/LangContext';
import L from './L';
import { ui } from '../data/uiStrings';
import { pickLocalized, type Localized } from '../data/localized';

const TRADITIONS: Localized<string> = {
  fi: 'Hääperinteet', en: 'Wedding traditions', de: 'Hochzeitsbräuche', ja: '結婚式の伝統', es: 'Tradiciones de boda',
  'pt-BR': 'Tradições de casamento', 'zh-CN': '婚礼传统', ko: '결혼 전통', fr: 'Traditions de mariage',
  it: 'Tradizioni nuziali', nl: 'Bruiloftstradities', sv: 'Bröllopstraditioner',
};

const CHECKLIST: Localized<string> = {
  fi: 'DVV:n tarkistuslista', en: 'DVV checklist', de: 'DVV-Checkliste', ja: 'DVVチェックリスト', es: 'Lista de la DVV',
  'pt-BR': 'Lista da DVV', 'zh-CN': 'DVV清单', ko: 'DVV 체크리스트', fr: 'Liste DVV', it: 'Lista DVV', nl: 'DVV-checklist', sv: 'DVV-checklista',
};

const MURUT_ARIA: Localized<string> = {
  en: 'Breadcrumb', fi: 'Murupolku', de: 'Brotkrümelnavigation', ja: 'パンくずリスト', es: 'Ruta de navegación', 'pt-BR': 'Trilha de navegação',
  'zh-CN': '面包屑导航', ko: '탐색 경로', fr: 'Fil d’Ariane', it: 'Percorso di navigazione', nl: 'Kruimelpad', sv: 'Brödsmulor',
};

/** Hääperinteiden lyhyt nimi valikkoon ja murupolkuun. */
/** DVV:n tarkistuslistan lyhyt nimi nappeihin ja murupolkuun. */
export const tarkistuslistanNimi = (lang: keyof Localized<string>): string => pickLocalized(CHECKLIST, lang);
export const perinteidenNimi = (lang: keyof Localized<string>): string => pickLocalized(TRADITIONS, lang);

/**
 * Murupolku yläosan ensimmäisenä rivinä. Ylätason sivuilla se on verkoston yhteinen osa (Etusivu › Sivu). Paikkakunnan, häätyypin ja
 * hääpaikan sivulla välissä on luettelosivu, josta lukija pääsee takaisin muihin vaihtoehtoihin.
 */
export default function PageBreadcrumb({ label }: { label?: string }) {
  const { lang, localePath, tr } = useLang();
  const { pathname } = useLocation();
  const labelMap: Record<string, string> = {
    '/locations': ui('eyebrowRegions', lang),
    '/wedding-types': ui('eyebrowTypes', lang),
    '/venues': ui('eyebrowVenues', lang),
    '/photographers': ui('eyebrowPhotographers', lang),
    '/practical-guide': tr.nav.practical,
    '/pricing': tr.nav.pricing,
    '/traditions': perinteidenNimi(lang),
    '/contact': tr.nav.contact,
    '/checklist/dvv-foreign-couples': pickLocalized(CHECKLIST, lang),
  };
  const ylempi = (['/locations', '/wedding-types', '/venues'] as const).find((p) => new RegExp(`${p}/[^/]+/?$`).test(pathname));
  if (ylempi && label) {
    return (
      <nav aria-label={pickLocalized(MURUT_ARIA, lang)} className="w-full">
        <ol className="flex items-center flex-wrap gap-x-2 gap-y-1 text-sm font-body">
          <li className="flex items-center"><L to="/" className="inline-flex items-center min-h-[44px]">{tr.nav.home}</L></li>
          <li className="flex items-center gap-x-2"><span aria-hidden="true">›</span><L to={ylempi} className="inline-flex items-center min-h-[44px]">{labelMap[ylempi]}</L></li>
          <li className="flex items-center gap-x-2 min-w-0"><span aria-hidden="true">›</span><span aria-current="page" className="font-semibold truncate">{label}</span></li>
        </ol>
      </nav>
    );
  }
  return <Breadcrumbs lang={lang} to={localePath} labelMap={labelMap} className="text-[#334155]" accentClassName="hover:text-[#002F6C]" containerClassName="p-0" />;
}
