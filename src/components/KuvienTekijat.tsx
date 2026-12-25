import type { CSSProperties } from 'react';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';
import { CROPPED, EDITED, licenseHref, licenseLabel, type ImageCredit } from './ImgCredit';
import AffiliateDisclosure from './AffiliateDisclosure';

/** Kuvien tekijät yhtenä avattavana rivinä sivun lopussa ennen uutiskirjekorttia (SAANNOT 15, 83 c, 121). */
const OTSIKKO: Localized<string> = {
  en: 'Photo credits', fi: 'Kuvien tekijät', de: 'Bildnachweise', ja: '写真のクレジット', es: 'Créditos de las fotos', 'pt-BR': 'Créditos das fotos',
  'zh-CN': '图片来源', ko: '사진 출처', fr: 'Crédits photo', it: 'Crediti fotografici', nl: 'Fotocredits', sv: 'Fotografer',
};

export type TekijaRivi = { nimi: string; credit?: ImageCredit } | undefined | null | false;

export default function KuvienTekijat({ kuvat, pohja = '#DCE9F7', kumppanit = false }: {
  kuvat: TekijaRivi[];
  pohja?: string;
  /** Sivulla on kumppanilinkkejä: niistä kertova lause on sivun lopussa samassa reunassa (SAANNOT 63). */
  kumppanit?: boolean;
}) {
  const { lang } = useLang();
  const vali = lang === 'ja' || lang === 'zh-CN' ? '、' : ', ';
  const nahty = new Set<string>();
  const rivit = kuvat.flatMap((k) => {
    if (!k || !k.credit || nahty.has(k.credit.url)) return [];
    nahty.add(k.credit.url);
    return [{ nimi: k.credit.caption ? pickLocalized(k.credit.caption, lang) : k.nimi, c: k.credit }];
  });
  if (!rivit.length && !kumppanit) return null;

  return (
    <div className="wd-loppu" style={{ '--wd-loppu-pohja': pohja } as CSSProperties} data-print-hide>
      <div className="ev-sisus">
        {kumppanit && <div className="wd-kumppanit"><AffiliateDisclosure /></div>}
        {rivit.length > 0 && (
          <details className="wd-tekijat">
            <summary>{OTSIKKO[lang]} ({rivit.length})</summary>
            <ul>
              {rivit.map(({ nimi, c }) => {
                const lisenssi = c.license ? licenseLabel(c.license, lang) : '';
                const osoite = licenseHref(c);
                const muutos = [c.cropped && pickLocalized(CROPPED, lang), c.edited && pickLocalized(EDITED, lang)].filter(Boolean).join(vali);
                return (
                  <li key={c.url}>
                    {nimi}{vali}
                    <a href={c.url} target="_blank" rel="noopener" translate="no">{c.name}</a>
                    {lisenssi && <>{vali}{osoite ? <a href={osoite} target="_blank" rel="license noopener">{lisenssi}</a> : lisenssi}</>}
                    {muutos && `${vali}${muutos}`}
                  </li>
                );
              })}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
