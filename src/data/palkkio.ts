import type { Localized } from './localized';

/**
 * Parin lupa (31.12.2026). Parin toiveita ei lähetetä hotellille ilman lomakkeen erillistä valintaa.
 * Hotellin maksama palkkio kerrotaan käyttöehdoissa, ei hääpaikan sivulla eikä lomakkeella.
 */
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
