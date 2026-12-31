import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import L from '../components/L';
import VenueCard from '../components/VenueCard';
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot';
import KuvienTekijat from '../components/KuvienTekijat';
import { Kentta, Valinta } from '../components/Kentta';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { venues, type PriceTier } from '../data/venues';
import { locations } from '../data/locations';
import { weddingTypes } from '../data/weddingTypes';
import { priceTierLabel } from '../data/hintataso';
import { ylakuva } from '../data/ylakuvat';
import { venueTekijat } from '../lib/venueKuva';
import { ui } from '../data/uiStrings';
import { HAAJOHDANTO, HAAT_ARVO, OMA_ROOLI, perakkain } from '../data/haatieto';
import { pickLocalized, type Localized } from '../data/localized';

const P = {
  tyhjenna: {
    fi: 'Tyhjennä valinnat', en: 'Clear the filters', de: 'Auswahl löschen', ja: '選択を解除', es: 'Borrar la selección', 'pt-BR': 'Limpar a seleção',
    'zh-CN': '清除筛选', ko: '선택 지우기', fr: 'Effacer la sélection', it: 'Cancellate la selezione', nl: 'Keuze wissen', sv: 'Rensa valen',
  },
  yksi: {
    fi: 'paikka', en: 'venue', de: 'Location', ja: '会場', es: 'lugar', 'pt-BR': 'local', 'zh-CN': '个场地', ko: '곳', fr: 'lieu', it: 'location', nl: 'locatie', sv: 'plats',
  },
} satisfies Record<string, Localized<string>>;

/** Hintatasot osoitteessa numeroina (?price=3), jotta linkki toimii eikä siinä ole erikoismerkkejä. */
const TASOT: Record<string, PriceTier> = { 2: '€€', 3: '€€€', 4: '€€€€' };

/**
 * Hääpaikkojen luettelo. Rajaukset ovat osoitteessa (?place=levi&type=snow-chapel&price=3), joten ne säilyvät, kun lukija palaa
 * hääpaikan sivulta takaisin-napilla, ja rajatun listan voi lähettää linkkinä.
 */
export default function Venues() {
  const { lang, dataLang, tr } = useLang();
  const o = useOtsikot('/venues');
  const hero = ylakuva('/venues');
  const [haku, setHaku] = useSearchParams();
  const kelpaa = (k: string, sallitut: string[]) => { const a = haku.get(k) ?? ''; return sallitut.includes(a) ? a : ''; };
  const place = kelpaa('place', locations.map((l) => l.slug));
  const type = kelpaa('type', weddingTypes.map((w) => w.slug));
  const price = kelpaa('price', Object.keys(TASOT));
  const valittu = !!(place || type || price);

  const rajaa = (k: string, arvo: string) => setHaku((vanha) => {
    const uusi = new URLSearchParams(vanha);
    if (arvo) uusi.set(k, arvo); else uusi.delete(k);
    return uusi;
  }, { replace: true, preventScrollReset: true });
  const tyhjenna = () => setHaku((vanha) => {
    const uusi = new URLSearchParams(vanha);
    for (const k of ['place', 'type', 'price']) uusi.delete(k);
    return uusi;
  }, { replace: true, preventScrollReset: true });

  const rajatut = venues.filter((v) =>
    (!place || v.locationSlug === place) && (!type || v.weddingTypeSlugs.includes(type)) && (!price || v.priceTier === TASOT[price]));
  const vali = lang === 'ja' || lang === 'ko' || lang === 'zh-CN' ? '' : ' ';
  const sana = rajatut.length === 1 ? pickLocalized(P.yksi, lang) : ui('venuesLower', lang);

  return (
    <div className="wd-sivu">
      <SEO
        title={o.title}
        description={o.description}
        path="/venues"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: venues.map((v, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `https://laplandweddings.fi/venues/${v.slug}`,
            name: v.name,
            description: pickLocalized(HAAT_ARVO[v.haat], lang),
          })),
        }}
      />
      <PageHero title={o.h1} lead={perakkain(lang, pickLocalized(HAAJOHDANTO, lang), tr.venues.indexIntro)} photo={hero.src} photoAlt={pickLocalized(hero.alt, lang)} position={hero.position}>
        <div className="wd-teko">
          <L to="/contact" className="ev-nappi ev-nappi--teko">{tr.cta.getThreeQuotes}<Nuoli /></L>
          <L to="/pricing" className="ev-nappi wd-nappi-reuna">{tr.nav.pricing}<Nuoli /></L>
        </div>
      </PageHero>

      <Osio>
        <div className="wd-rajaus">
          <Kentta id="rajaa-paikka" nimi={ui('eyebrowRegions', lang)}>
            <Valinta id="rajaa-paikka" arvo={place} onChange={(a) => rajaa('place', a)} rivit={[['', tr.venues.allLocations], ...locations.filter((l) => venues.some((v) => v.locationSlug === l.slug)).map((l) => [l.slug, l.name[dataLang]] as const)]} />
          </Kentta>
          <Kentta id="rajaa-tyyppi" nimi={ui('eyebrowTypes', lang)}>
            <Valinta id="rajaa-tyyppi" arvo={type} onChange={(a) => rajaa('type', a)} rivit={[['', tr.venues.allTypes], ...weddingTypes.map((w) => [w.slug, w.name[dataLang]] as const)]} />
          </Kentta>
          <Kentta id="rajaa-hinta" nimi={tr.sections.priceRange}>
            <Valinta id="rajaa-hinta" arvo={price} onChange={(a) => rajaa('price', a)} rivit={[['', tr.venues.allPrices], ...Object.entries(TASOT).map(([k, t]) => [k, priceTierLabel(t, lang)] as const)]} />
          </Kentta>
        </div>

        <div className="wd-tulos">
          <p role="status">{rajatut.length ? `${rajatut.length}${vali}${sana}` : tr.venues.noResults}</p>
          {valittu && <button type="button" onClick={tyhjenna}>{pickLocalized(P.tyhjenna, lang)}</button>}
        </div>

        <FeaturedPartnerSlot placement="venues_index" locale={lang} />
        {rajatut.length > 0 && (
          <div className="ev-kortit ev-kortit--3">
            {rajatut.map((v) => <VenueCard key={v.slug} venue={v} sid="venues" taso="h2" />)}
          </div>
        )}
      </Osio>

      <Osio>
        <div className="wd-paneeli wd-huomio">
          <p>{pickLocalized(OMA_ROOLI, lang)}</p>
          <L to="/contact" className="ev-nappi">{tr.cta.getThreeQuotes}<Nuoli /></L>
        </div>
      </Osio>
      <KuvienTekijat pohja="#E4EDF8" kuvat={[{ nimi: pickLocalized(hero.alt, lang), credit: hero.credit }, ...venueTekijat(venues, lang)]} />
    </div>
  );
}
