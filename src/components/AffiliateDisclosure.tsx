import { useLang } from '../i18n/LangContext';

/**
 * FTC / DSA-compliant affiliate disclosure. Render once on any page that
 * contains affiliate CTAs (venue cards with lodging bookings, Trip.com
 * flights, etc.).
 */
const TEXT: Record<string, string> = {
  en: 'This site has partner links. When you book through them, we earn a small commission and you pay the same price.',
  fi: 'Sivulla on kumppanilinkkejä. Kun varaat niiden kautta, saamme pienen palkkion, ja sinä maksat saman hinnan.',
  de: 'Diese Seite enthält Partnerlinks. Wenn Sie darüber buchen, erhalten wir eine kleine Provision, und Sie zahlen denselben Preis.',
  ja: '当サイトには提携リンクがあります。リンクから予約されると、当サイトが少額の手数料を受け取りますが、お支払いいただく料金は変わりません。',
  es: 'Esta página tiene enlaces de afiliados. Si reserva a través de ellos, recibimos una pequeña comisión y usted paga el mismo precio.',
  'pt-BR': 'Esta página tem links de afiliados. Quando você reserva por eles, recebemos uma pequena comissão, e você paga o mesmo preço.',
  'zh-CN': '本网站有合作伙伴链接。您通过这些链接预订时，我们会收取少量佣金，您支付的价格不变。',
  ko: '이 페이지에는 제휴 링크가 있습니다. 이 링크로 예약하시면 저희가 소액의 수수료를 받으며, 내시는 가격은 같습니다.',
  fr: "Ce site contient des liens partenaires. Quand vous réservez par ces liens, nous touchons une petite commission et vous payez le même prix.",
  it: 'In questa pagina ci sono link di partner. Se prenota tramite questi link, riceviamo una piccola commissione e Lei paga lo stesso prezzo.',
  nl: 'Op deze pagina staan partnerlinks. Als u via die links boekt, krijgen wij een kleine commissie en betaalt u dezelfde prijs.',
  sv: 'Sidan innehåller partnerlänkar. När du bokar via dem får vi en liten provision, och du betalar samma pris.',
};

export default function AffiliateDisclosure() {
  const { lang } = useLang();
  const text = TEXT[lang] ?? TEXT.en;
  return (
    <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed max-w-3xl mx-auto px-4 text-center">
      {text}
    </p>
  );
}
