import type { Lang } from '../i18n/translations';
import { pickLocalized, type Localized } from './localized';

/** Lomakkeiden virheilmoitukset ja yhteiset sanat lukijan kielellä. Selaimen omat ilmoitukset tulevat selaimen kielellä, joten niitä ei käytetä. */
const TEKSTIT = {
  pakollinen: {
    fi: 'Täyttäkää tämä kenttä.', en: 'Please fill in this field.', de: 'Bitte füllen Sie dieses Feld aus.', ja: 'この項目を入力してください。',
    es: 'Rellenen este campo.', 'pt-BR': 'Preencham este campo.', 'zh-CN': '请填写此项。', ko: '이 항목을 입력해 주세요.',
    fr: 'Veuillez remplir ce champ.', it: 'Compilate questo campo.', nl: 'Vul dit veld in.', sv: 'Fyll i det här fältet.',
  },
  sahkoposti: {
    fi: 'Tarkistakaa sähköpostiosoite.', en: 'Please check the email address.', de: 'Bitte prüfen Sie die E-Mail-Adresse.', ja: 'メールアドレスを確認してください。',
    es: 'Revisen la dirección de correo electrónico.', 'pt-BR': 'Verifiquem o endereço de e-mail.', 'zh-CN': '请检查邮箱地址。', ko: '이메일 주소를 확인해 주세요.',
    fr: 'Vérifiez l’adresse e-mail.', it: 'Controllate l’indirizzo email.', nl: 'Controleer het e-mailadres.', sv: 'Kontrollera e-postadressen.',
  },
  suostumus: {
    fi: 'Rastittakaa ruutu, jotta voimme vastata.', en: 'Please tick the box so we can reply.', de: 'Bitte setzen Sie das Häkchen, damit wir antworten können.', ja: 'お返事するために、チェックを入れてください。',
    es: 'Marquen la casilla para que podamos responder.', 'pt-BR': 'Marquem a caixa para que possamos responder.', 'zh-CN': '请勾选此框，这样我们才能回复。', ko: '답변드릴 수 있도록 체크해 주세요.',
    fr: 'Cochez la case pour que nous puissions répondre.', it: 'Spuntate la casella, così possiamo rispondere.', nl: 'Vink het vakje aan, dan kunnen wij antwoorden.', sv: 'Kryssa i rutan så att vi kan svara.',
  },
  eiTiedossa: {
    fi: 'Ei vielä tiedossa',
    en: 'Not decided yet',
    de: 'Noch nicht entschieden',
    ja: 'まだ決まっていない',
    es: 'Aún no lo sabemos',
    'pt-BR': 'Ainda não sabemos',
    'zh-CN': '还没决定',
    ko: '아직 정하지 않음',
    fr: 'Pas encore décidé',
    it: 'Non ancora deciso',
    nl: 'Nog niet beslist',
    sv: 'Inte bestämt än',
  },
  valitseTiedostot: {
    fi: 'Valitkaa tiedostot', en: 'Choose files', de: 'Dateien auswählen', ja: 'ファイルを選ぶ', es: 'Elijan los archivos', 'pt-BR': 'Escolham os arquivos',
    'zh-CN': '选择文件', ko: '파일 선택', fr: 'Choisir des fichiers', it: 'Scegliete i file', nl: 'Bestanden kiezen', sv: 'Välj filer',
  },
} satisfies Record<string, Localized<string>>;

export const lomakeTeksti = (avain: keyof typeof TEKSTIT, lang: Lang): string => pickLocalized(TEKSTIT[avain], lang);

export const onSahkoposti = (s: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
