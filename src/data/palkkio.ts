import type { Localized } from './localized';

/**
 * Hotellin maksama palkkio ja parin lupa (Vesa 31.12.2026). Sama lause on hääpaikan sivulla, lomakkeella ja käyttöehdoissa, joten se kirjoitetaan
 * vain täällä. Parin toiveita ei lähetetä hotellille ilman lomakkeen erillistä valintaa.
 */
export const PALKKIOLAUSE: Localized<string> = {
  fi: 'Jos varaatte häät kauttamme, hotelli voi maksaa meille palkkion. Sovimme siitä vain, jos hinta on teille sama kuin suoraan hotellilta.',
  en: 'If you book your wedding through us, the hotel may pay us a commission. We only agree to that when your price stays the same as booking directly.',
  de: 'Wenn Sie Ihre Hochzeit über uns buchen, zahlt uns das Hotel möglicherweise eine Provision. Wir vereinbaren das nur, wenn der Preis für Sie derselbe ist wie direkt beim Hotel.',
  ja: '私たちを通して結婚式を予約されると、ホテルから私たちに手数料が支払われることがあります。お二人の料金がホテルに直接予約する場合と同じときにだけ、この取り決めをします。',
  es: 'Si reservan la boda a través de nosotros, es posible que el hotel nos pague una comisión. Solo lo acordamos si el precio para ustedes es el mismo que al reservar directamente en el hotel.',
  'pt-BR': 'Se vocês reservarem o casamento por nosso intermédio, o hotel pode nos pagar uma comissão. Só combinamos isso se o preço para vocês for o mesmo que direto com o hotel.',
  'zh-CN': '如果你们通过我们预订婚礼，酒店可能会向我们支付佣金。只有当你们支付的价格与直接向酒店预订相同时，我们才会这样约定。',
  ko: '저희를 통해 결혼식을 예약하시면 호텔이 저희에게 수수료를 지급할 수 있습니다. 두 분이 내시는 가격이 호텔에 직접 예약할 때와 같은 경우에만 그렇게 합의합니다.',
  fr: 'Si vous réservez votre mariage par notre intermédiaire, l’hôtel peut nous verser une commission. Nous ne l’acceptons que si le prix reste pour vous le même que directement auprès de l’hôtel.',
  it: 'Se prenotate il matrimonio tramite noi, l’hotel può pagarci una commissione. La concordiamo solo se per voi il prezzo resta lo stesso che prenotando direttamente in hotel.',
  nl: 'Als u uw bruiloft via ons boekt, kan het hotel ons een commissie betalen. Dat spreken we alleen af als de prijs voor u dezelfde is als rechtstreeks bij het hotel.',
  sv: 'Om ni bokar bröllopet via oss kan hotellet betala en provision till oss. Det går vi med på bara om priset är detsamma för er som direkt från hotellet.',
};

/** Vapaaehtoinen valinta lomakkeella, ei koskaan valmiiksi rastitettu. */
export const TARJOUSLUPA: Localized<string> = {
  fi: 'Saatte lähettää toiveemme enintään kolmelle hotellille ja pyytää tarjouksen.',
  en: 'You may send our wishes to up to three hotels and ask them for an offer.',
  de: 'Sie dürfen unsere Wünsche an höchstens drei Hotels schicken und ein Angebot anfordern.',
  ja: '私たちの希望を最大3軒のホテルに送り、見積もりを依頼することに同意します。',
  es: 'Pueden enviar nuestros deseos a un máximo de tres hoteles y pedirles una oferta.',
  'pt-BR': 'Vocês podem enviar nossos desejos a no máximo três hotéis e pedir uma proposta.',
  'zh-CN': '你们可以把我们的需求发给最多三家酒店，请酒店报价。',
  ko: '저희의 희망 사항을 최대 세 곳의 호텔에 보내 견적을 요청해도 좋습니다.',
  fr: 'Vous pouvez envoyer nos souhaits à trois hôtels au maximum et leur demander un devis.',
  it: 'Potete inviare i nostri desideri a un massimo di tre hotel e chiedere un preventivo.',
  nl: 'U mag onze wensen naar maximaal drie hotels sturen en een offerte vragen.',
  sv: 'Ni får skicka våra önskemål till högst tre hotell och be om en offert.',
};

export const VAPAAEHTOINEN: Localized<string> = {
  fi: 'Tämä on vapaaehtoista. Ilman lupaa emme lähetä tietojanne kenellekään.',
  en: 'This is optional. Without your permission, we will not send your details to anyone.',
  de: 'Das ist freiwillig. Ohne Ihre Erlaubnis geben wir Ihre Angaben an niemanden weiter.',
  ja: '任意です。同意がない場合、お二人の情報を誰にも送りません。',
  es: 'Es opcional. Sin su permiso no enviamos sus datos a nadie.',
  'pt-BR': 'É opcional. Sem a permissão de vocês, não enviamos seus dados a ninguém.',
  'zh-CN': '此项可选。未经你们同意，我们不会把资料发给任何人。',
  ko: '선택 사항입니다. 허락 없이는 두 분의 정보를 누구에게도 보내지 않습니다.',
  fr: 'C’est facultatif. Sans votre accord, nous n’envoyons vos informations à personne.',
  it: 'È facoltativo. Senza il vostro permesso non inviamo i vostri dati a nessuno.',
  nl: 'Dit is niet verplicht. Zonder uw toestemming sturen we uw gegevens naar niemand.',
  sv: 'Det är frivilligt. Utan ert tillstånd skickar vi inte era uppgifter till någon.',
};
