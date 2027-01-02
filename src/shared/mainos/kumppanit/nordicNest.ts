// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
import type { MainosTiedot } from '../Mainos';
import { hintaRivi, hintaTeksti } from '../hinta';
import { kauppalinkki, kuva, type Kieli, type Kielilla } from '../sanat';

const AVAIN = 'nordicnest';
export const NORDIC_NEST_KIELET: readonly Kieli[] = ['fi', 'en'];
const P = 'https://www.nordicnest.fi/tuotemerkit/';
const TUOTTEET = [
  { sku: '510684-01', i: 0, url: `${P}iittala/alvar-aalto-maljakko-kupari/?variantId=510684-01` },
  { sku: '46929-01', i: 2, url: 'https://www.nordicnest.fi/tuotemerkit/kosta-boda/limelight-viinilasi-xl-2-pakkaus/?variantId=46929-01' },
  { sku: '666234-01', i: 1, url: 'https://www.nordicnest.fi/tuotemerkit/marimekko/unikko-tarjoiluvati/?variantId=666234-01' },
] as const;

interface Teksti { otsikko: string; lause: string; tuotteet: readonly [string, string, string]; nappi: string; alt: string }
const TEKSTI: Kielilla<Teksti> = {
  fi: { otsikko: 'Häälahja, joka tulee käyttöön', lause: 'Iittalaa, Marimekkoa ja Kosta Bodaa samasta kaupasta.', tuotteet: ['Maljakko', 'Tarjoiluvati', '2 viinilasia'], nappi: 'Katso valikoima', alt: 'Iittalan Aalto-maljakko kuparin sävyssä ja kaksi Kosta Bodan viinilasia' },
  en: { otsikko: 'A wedding gift they will actually use', lause: 'Iittala, Marimekko and Kosta Boda in one shop.', tuotteet: ['Vase', 'Serving plate', '2 wine glasses'], nappi: 'See the range', alt: 'An Iittala Aalto vase in a copper tone and two Kosta Boda wine glasses' },
  sv: { otsikko: 'En bröllopsgåva som kommer till användning', lause: 'Iittala, Marimekko och Kosta Boda i samma butik.', tuotteet: ['Vas', 'Serveringsfat', '2 vinglas'], nappi: 'Se sortimentet', alt: 'Iittalas Aalto-vas i kopparton och två vinglas från Kosta Boda' },
  de: { otsikko: 'Ein Hochzeitsgeschenk, das benutzt wird', lause: 'Iittala, Marimekko und Kosta Boda in einem Shop.', tuotteet: ['Vase', 'Servierplatte', '2 Weingläser'], nappi: 'Sortiment ansehen', alt: 'Aalto-Vase von Iittala in Kupferton und zwei Weingläser von Kosta Boda' },
  nl: { otsikko: 'Een huwelijkscadeau dat echt gebruikt wordt', lause: 'Iittala, Marimekko en Kosta Boda in één winkel.', tuotteet: ['Vaas', 'Serveerschaal', '2 wijnglazen'], nappi: 'Bekijk het aanbod', alt: 'Aalto-vaas van Iittala in een koperen tint en twee wijnglazen van Kosta Boda' },
  fr: { otsikko: 'Un cadeau de mariage qui servira vraiment', lause: 'Iittala, Marimekko et Kosta Boda dans une même boutique.', tuotteet: ['Vase', 'Plat de service', '2 verres à vin'], nappi: 'Voir la sélection', alt: 'Un vase Aalto d’Iittala couleur cuivre et deux verres à vin Kosta Boda' },
  it: { otsikko: 'Un regalo di nozze che si usa davvero', lause: 'Iittala, Marimekko e Kosta Boda in un unico negozio.', tuotteet: ['Vaso', 'Piatto portata', '2 calici'], nappi: 'Scopra l’assortimento', alt: 'Un vaso Aalto di Iittala color rame e due calici Kosta Boda' },
  es: { otsikko: 'Un regalo de boda que se usa de verdad', lause: 'Iittala, Marimekko y Kosta Boda en una misma tienda.', tuotteet: ['Jarrón', 'Fuente', '2 copas de vino'], nappi: 'Ver la selección', alt: 'Un jarrón Aalto de Iittala en tono cobre y dos copas de vino Kosta Boda' },
  'pt-BR': { otsikko: 'Um presente de casamento para usar sempre', lause: 'Iittala, Marimekko e Kosta Boda em uma só loja.', tuotteet: ['Vaso', 'Prato de servir', '2 taças'], nappi: 'Ver a seleção', alt: 'Um vaso Aalto da Iittala em tom de cobre e duas taças de vinho Kosta Boda' },
  ja: { otsikko: 'ずっと使ってもらえる結婚祝い', lause: 'Iittala、Marimekko、Kosta Bodaが一つの店で揃います。', tuotteet: ['花瓶', '大皿', 'ワイングラス2脚'], nappi: '商品を見る', alt: 'Iittalaのアアルトベース（銅色）とKosta Bodaのワイングラス2脚' },
  ko: { otsikko: '오래 쓰게 될 결혼 선물', lause: 'Iittala, Marimekko, Kosta Boda를 한 매장에서 만나보세요.', tuotteet: ['꽃병', '서빙 접시', '와인잔 2개'], nappi: '상품 보기', alt: '구리색 이딸라 알토 꽃병과 Kosta Boda 와인잔 2개' },
  'zh-CN': { otsikko: '真正用得上的结婚礼物', lause: 'Iittala、Marimekko 和 Kosta Boda，一家店都有。', tuotteet: ['花瓶', '大盘', '葡萄酒杯两只'], nappi: '查看商品', alt: 'Iittala 铜色 Aalto 花瓶和两只 Kosta Boda 葡萄酒杯' },
};

export function nordicNest(sid: string, lang: Kieli, nyt?: number): MainosTiedot {
  const t = TEKSTI[lang];
  return {
    nimi: 'Nordic Nest',
    // Kuvan tuotteet ovat hintarivillä ensin. Ne ovat samassa mittakaavassa: maljakko 25,1 cm ja lasi 15,7 cm (nordicnest.fi 2.1.2027).
    kuva: kuva('nordicnest-ryhma', 925, t.alt, '50% 62%'),
    otsikko: t.otsikko, lause: t.lause,
    tuotteet: TUOTTEET.map((x) => ({ teksti: t.tuotteet[x.i], href: kauppalinkki(AVAIN, `${sid}_${x.sku}`, x.url), avain: AVAIN, sid: `${sid}_${x.sku}`, arvo: hintaTeksti(AVAIN, x.sku, lang, nyt), kuva: { src: `/images/partners/nordicnest/${x.sku}.webp`, w: 640, h: 640 } })),
    nappi: { teksti: t.nappi, href: kauppalinkki(AVAIN, `${sid}_all`, 'https://www.nordicnest.fi/'), avain: AVAIN, sid: `${sid}_all` },
    logot: [{ src: '/images/partners/nordicnest/logo.png', nimi: 'Nordic Nest', w: 210, h: 88, k: 36 }],
    pieni: hintaRivi(AVAIN, lang, nyt),
  };
}
