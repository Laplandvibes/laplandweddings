// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosTiedot } from '../Mainos';
import { HINTAPAIVA, euroa, hintaTuore, kauppalinkki, kuva, paiva, type Kieli, type Kielilla } from '../sanat';

const AVAIN = 'nordicnest';
const LUETTU = '2027-01-02';
export const NORDIC_NEST_KIELET: readonly Kieli[] = ['fi', 'en'];
const P = 'https://www.nordicnest.fi/tuotemerkit/';
const TUOTTEET = [
  { sku: '588976-01', hinta: 53.89, url: `${P}stoff/nagel-kynttilanjalka/?variantId=588976-01` },
  { sku: '588687-01', hinta: 28.95, url: `${P}normann-copenhagen/deko-object-s2-maljakko/?variantId=588687-01` },
  { sku: '641335-01', hinta: 63, url: `${P}herstal/vienda-poytavalaisin/?variantId=641335-01` },
] as const;

interface Teksti { otsikko: string; lause: string; tuotteet: readonly [string, string, string]; nappi: string; alt: string }
const TEKSTI: Kielilla<Teksti> = {
  fi: { otsikko: 'Häälahja, joka tulee käyttöön', lause: 'Iittalaa, Marimekkoa ja Kosta Bodaa samasta kaupasta.', tuotteet: ['Kynttilänjalka', 'Maljakko', 'Pöytävalaisin'], nappi: 'Katso valikoima', alt: 'Kynttilä ja viinilaseja katetulla pöydällä' },
  en: { otsikko: 'A wedding gift they will actually use', lause: 'Iittala, Marimekko and Kosta Boda in one shop.', tuotteet: ['Candle holder', 'Vase', 'Table lamp'], nappi: 'See the range', alt: 'A candle and wine glasses on a set table' },
  sv: { otsikko: 'En bröllopsgåva som kommer till användning', lause: 'Iittala, Marimekko och Kosta Boda i samma butik.', tuotteet: ['Ljusstake', 'Vas', 'Bordslampa'], nappi: 'Se sortimentet', alt: 'Ett ljus och vinglas på ett dukat bord' },
  de: { otsikko: 'Ein Hochzeitsgeschenk, das benutzt wird', lause: 'Iittala, Marimekko und Kosta Boda in einem Shop.', tuotteet: ['Kerzenhalter', 'Vase', 'Tischleuchte'], nappi: 'Sortiment ansehen', alt: 'Eine Kerze und Weingläser auf einem gedeckten Tisch' },
  nl: { otsikko: 'Een huwelijkscadeau dat echt gebruikt wordt', lause: 'Iittala, Marimekko en Kosta Boda in één winkel.', tuotteet: ['Kandelaar', 'Vaas', 'Tafellamp'], nappi: 'Bekijk het aanbod', alt: 'Een kaars en wijnglazen op een gedekte tafel' },
  fr: { otsikko: 'Un cadeau de mariage qui servira vraiment', lause: 'Iittala, Marimekko et Kosta Boda dans une même boutique.', tuotteet: ['Bougeoir', 'Vase', 'Lampe de table'], nappi: 'Voir la sélection', alt: 'Une bougie et des verres à vin sur une table dressée' },
  it: { otsikko: 'Un regalo di nozze che si usa davvero', lause: 'Iittala, Marimekko e Kosta Boda in un unico negozio.', tuotteet: ['Portacandele', 'Vaso', 'Lampada'], nappi: 'Scopra l’assortimento', alt: 'Una candela e calici su una tavola apparecchiata' },
  es: { otsikko: 'Un regalo de boda que se usa de verdad', lause: 'Iittala, Marimekko y Kosta Boda en una misma tienda.', tuotteet: ['Portavelas', 'Jarrón', 'Lámpara'], nappi: 'Ver la selección', alt: 'Una vela y copas de vino en una mesa puesta' },
  'pt-BR': { otsikko: 'Um presente de casamento para usar sempre', lause: 'Iittala, Marimekko e Kosta Boda em uma só loja.', tuotteet: ['Castiçal', 'Vaso', 'Luminária'], nappi: 'Ver a seleção', alt: 'Uma vela e taças de vinho em uma mesa posta' },
  ja: { otsikko: 'ずっと使ってもらえる結婚祝い', lause: 'Iittala、Marimekko、Kosta Bodaが一つの店で揃います。', tuotteet: ['キャンドルホルダー', '花瓶', 'テーブルランプ'], nappi: '商品を見る', alt: '食卓のキャンドルとワイングラス' },
  ko: { otsikko: '오래 쓰게 될 결혼 선물', lause: 'Iittala, Marimekko, Kosta Boda를 한 매장에서 만나보세요.', tuotteet: ['촛대', '꽃병', '테이블 램프'], nappi: '상품 보기', alt: '차려진 식탁 위의 촛불과 와인잔' },
  'zh-CN': { otsikko: '真正用得上的结婚礼物', lause: 'Iittala、Marimekko 和 Kosta Boda，一家店都有。', tuotteet: ['烛台', '花瓶', '台灯'], nappi: '查看商品', alt: '餐桌上的蜡烛和酒杯' },
};

export function nordicNest(sid: string, lang: Kieli, nyt?: number): MainosTiedot {
  const t = TEKSTI[lang], tuore = hintaTuore(LUETTU, nyt);
  return {
    nimi: 'Nordic Nest',
    kuva: kuva('nordicnest-kynttila', 987, t.alt, '50% 30%'),
    otsikko: t.otsikko, lause: t.lause,
    tuotteet: TUOTTEET.map((x, i) => ({ teksti: t.tuotteet[i], href: kauppalinkki(AVAIN, `${sid}_${x.sku}`, x.url), avain: AVAIN, sid: `${sid}_${x.sku}`, arvo: tuore ? euroa(x.hinta, lang) : undefined, kuva: { src: `/images/partners/nordicnest/${x.sku}.webp`, w: 640, h: 640 } })),
    nappi: { teksti: t.nappi, href: kauppalinkki(AVAIN, `${sid}_all`, 'https://www.nordicnest.fi/'), avain: AVAIN, sid: `${sid}_all` },
    logot: [{ src: '/images/partners/nordicnest/logo.png', nimi: 'Nordic Nest', w: 210, h: 88, k: 36 }],
    pieni: tuore ? HINTAPAIVA[lang].replace('{pvm}', paiva(LUETTU, lang)) : undefined,
  };
}
