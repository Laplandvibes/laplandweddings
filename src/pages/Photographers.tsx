import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import LeadForm from '../components/LeadForm';
import SeasonBand from '../components/SeasonBand';
import L from '../components/L';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { useOtsikot } from '../lib/otsikot';
import { ylakuva } from '../data/ylakuvat';
import { pickLocalized, type Localized } from '../data/localized';

/**
 * Hääkuvauksen opas. Sivulla ei nimetä eikä linkitetä yhtään kuvaajaa, koska meillä ei ole sopimusta kenenkään kanssa (Vesa 19.9.2026).
 * Hinnat ovat samat kuin hintasivulla, jossa on niiden lähde ja päivä.
 */

type Bag = Localized<string>;

const P: Record<
  | 'subtitle'
  | 'costTitle' | 'costBody' | 'costLink'
  | 'askTitle' | 'ask1' | 'ask2' | 'ask3' | 'ask4'
  | 'whenTitle' | 'whenBody' | 'whenPeak' | 'whenOff'
  | 'formTitle' | 'formSub' | 'formPreset'
  | 'note',
  Bag
> = {
  subtitle: {
    en: 'What photos cost, what to ask and when to book.',
    fi: 'Mitä kuvaus maksaa, mitä kysyä ja milloin varata.',
    de: 'Was Fotos kosten, was Sie fragen und wann Sie buchen sollten.',
    ja: '撮影の料金、聞いておくこと、予約の時期。',
    es: 'Cuánto cuesta la fotografía, qué preguntar y cuándo reservar.',
    'pt-BR': 'Quanto custa a fotografia, o que perguntar e quando reservar.',
    'zh-CN': '摄影要多少钱、该问什么、什么时候预订。',
    ko: '촬영 비용, 물어볼 것, 예약할 시기를 알려 드립니다.',
    fr: 'Ce que coûtent les photos, ce qu’il faut demander et quand réserver.',
    it: 'Quanto costa il servizio fotografico, cosa chiedere e quando prenotare.',
    nl: 'Wat fotografie kost, wat u moet vragen en wanneer u moet boeken.',
    sv: 'Vad fotograferingen kostar, vad ni ska fråga och när ni ska boka.',
  },
  costTitle: {
    en: 'What wedding photography costs in Lapland',
    fi: 'Mitä hääkuvaus maksaa Lapissa',
    de: 'Was Hochzeitsfotografie in Lappland kostet',
    ja: 'ラップランドの結婚式撮影の費用',
    es: 'Cuánto cuesta la fotografía de boda en Laponia',
    'pt-BR': 'Quanto custa a fotografia de casamento na Lapônia',
    'zh-CN': '拉普兰婚礼摄影的费用',
    ko: '라플란드 웨딩 촬영 비용',
    fr: 'Ce que coûte la photographie de mariage en Laponie',
    it: 'Quanto costa la fotografia di matrimonio in Lapponia',
    nl: 'Wat trouwfotografie in Lapland kost',
    sv: 'Vad bröllopsfotografering kostar i Lappland',
  },
  costBody: {
    fi: 'Yksi rovaniemeläinen kuvaaja veloitti 25.12.2026 pelkästä vihkimisestä 500 €, muotokuvista 500–720 € ja koko päivästä 1 960–2 600 €. Matka Rovaniemen ulkopuolelle maksaa erikseen.',
    en: 'On 25 December 2026 one Rovaniemi photographer charged €500 for the ceremony only, €500–720 for portraits and €1,960–2,600 for a full day. Travel outside Rovaniemi costs extra.',
    de: 'Ein Fotograf aus Rovaniemi berechnete am 25. Dezember 2026 für die Trauung allein 500 €, für Porträts 500–720 € und für den ganzen Tag 1.960–2.600 €. Die Anfahrt zu Orten außerhalb von Rovaniemi kostet extra.',
    ja: 'ロヴァニエミのあるフォトグラファーの料金は、2026年12月25日の時点で、挙式のみ500ユーロ、ポートレート500〜720ユーロ、丸一日1,960〜2,600ユーロでした。ロヴァニエミの外への移動は別料金です。',
    es: 'El 25 de diciembre de 2026, un fotógrafo de Rovaniemi cobraba 500 € solo por la ceremonia, 500–720 € por los retratos y 1.960–2.600 € por el día completo. El viaje fuera de Rovaniemi se paga aparte.',
    'pt-BR': 'Em 25 de dezembro de 2026, um fotógrafo de Rovaniemi cobrava € 500 só pela cerimônia, € 500–720 pelos retratos e € 1.960–2.600 pelo dia inteiro. A viagem para fora de Rovaniemi é paga à parte.',
    'zh-CN': '2026年12月25日，罗瓦涅米一位摄影师只拍仪式收500欧元，拍人像收500–720欧元，拍全天收1,960–2,600欧元。前往罗瓦涅米以外的地方另外收费。',
    ko: '로바니에미의 한 사진작가는 2026년 12월 25일 기준으로 결혼식만 촬영할 때 500유로, 인물 사진에 500~720유로, 하루 종일 촬영에 1,960~2,600유로를 받았습니다. 로바니에미 밖으로 이동하는 비용은 별도입니다.',
    fr: 'Le 25 décembre 2026, un photographe de Rovaniemi demandait 500 € pour la cérémonie seule, 500–720 € pour les portraits et 1 960–2 600 € pour la journée entière. Le déplacement hors de Rovaniemi est en supplément.',
    it: 'Il 25 dicembre 2026 un fotografo di Rovaniemi chiedeva 500 € per la sola cerimonia, 500–720 € per i ritratti e 1.960–2.600 € per l’intera giornata. Il viaggio fuori Rovaniemi si paga a parte.',
    nl: 'Op 25 december 2026 rekende een fotograaf uit Rovaniemi € 500 voor alleen de plechtigheid, € 500–720 voor portretten en € 1.960–2.600 voor een hele dag. Reizen buiten Rovaniemi kost extra.',
    sv: 'Den 25 december 2026 tog en fotograf i Rovaniemi 500 € för enbart vigseln, 500–720 € för porträtt och 1 960–2 600 € för en hel dag. Resor utanför Rovaniemi kostar extra.',
  },
  costLink: {
    en: 'See the price page',
    fi: 'Katso hintasivu',
    de: 'Zur Preisseite',
    ja: '料金ページを見る',
    es: 'Ver la página de precios',
    'pt-BR': 'Ver a página de preços',
    'zh-CN': '查看价格页',
    ko: '요금 페이지 보기',
    fr: 'Voir la page des prix',
    it: 'Vedete la pagina dei prezzi',
    nl: 'Bekijk de prijzenpagina',
    sv: 'Se prissidan',
  },
  askTitle: {
    en: 'Four questions before you book',
    fi: 'Neljä kysymystä ennen varausta',
    de: 'Vier Fragen vor der Buchung',
    ja: '予約前に確認したい4つのこと',
    es: 'Cuatro preguntas antes de reservar',
    'pt-BR': 'Quatro perguntas antes de reservar',
    'zh-CN': '预订前要问的四个问题',
    ko: '예약 전 확인할 네 가지 질문',
    fr: 'Quatre questions avant de réserver',
    it: 'Quattro domande prima di prenotare',
    nl: 'Vier vragen voor u boekt',
    sv: 'Fyra frågor innan ni bokar',
  },
  ask1: {
    en: 'Can I see photos of couples under the northern lights? That is harder than photographing the sky alone.',
    fi: 'Voinko nähdä kuvia pareista revontulien alla? Se on vaikeampaa kuin pelkän taivaan kuvaaminen.',
    de: 'Kann ich Fotos von Paaren unter Polarlichtern sehen? Das ist schwieriger, als nur den Himmel zu fotografieren.',
    ja: 'オーロラの下で撮ったカップルの写真を見せてもらえますか？空だけを撮るより難しい撮影です。',
    es: '¿Puedo ver fotos de parejas bajo las auroras boreales? Es más difícil que fotografiar solo el cielo.',
    'pt-BR': 'Posso ver fotos de casais sob a aurora boreal? Isso é mais difícil do que fotografar só o céu.',
    'zh-CN': '可以看看您在极光下为新人拍的照片吗？这比只拍天空更难。',
    ko: '오로라 아래에서 찍은 커플 사진을 볼 수 있을까요? 하늘만 찍는 것보다 어렵습니다.',
    fr: 'Puis-je voir des photos de couples sous les aurores boréales ? C’est plus difficile que de photographier le ciel seul.',
    it: 'Posso vedere foto di coppie sotto l’aurora boreale? È più difficile che fotografare solo il cielo.',
    nl: 'Kan ik foto’s zien van paren onder het noorderlicht? Dat is moeilijker dan alleen de lucht fotograferen.',
    sv: 'Kan jag få se bilder på par under norrskenet? Det är svårare än att fotografera bara himlen.',
  },
  ask2: {
    en: 'How do you keep the camera and batteries warm? Batteries run down fast in the cold.',
    fi: 'Miten pidät kameran ja akut lämpiminä? Akku tyhjenee pakkasessa nopeasti.',
    de: 'Wie halten Sie Kamera und Akkus warm? Bei Frost ist ein Akku schnell leer.',
    ja: 'カメラとバッテリーをどうやって温かく保っていますか？厳しい寒さの中では、バッテリーがすぐに減ります。',
    es: '¿Cómo mantiene calientes la cámara y las baterías? Con el frío, la batería se agota rápido.',
    'pt-BR': 'Como você mantém a câmera e as baterias aquecidas? A bateria acaba rápido no frio.',
    'zh-CN': '您怎样让相机和电池保持温暖？电池在严寒中耗电很快。',
    ko: '카메라와 배터리를 어떻게 따뜻하게 유지하시나요? 추위 속에서는 배터리가 빨리 닳습니다.',
    fr: 'Comment gardez-vous l’appareil et les batteries au chaud ? Par grand froid, une batterie se vide vite.',
    it: 'Come tiene al caldo la fotocamera e le batterie? Con il gelo la batteria si scarica in fretta.',
    nl: 'Hoe houdt u de camera en de accu’s warm? Een accu loopt in de vrieskou snel leeg.',
    sv: 'Hur håller du kameran och batterierna varma? Ett batteri laddas ur snabbt i kylan.',
  },
  ask3: {
    en: 'Is travel included? Driving to another town often costs extra.',
    fi: 'Kuuluuko matka hintaan? Ajo toiselle paikkakunnalle maksaa usein erikseen.',
    de: 'Ist die Anfahrt im Preis enthalten? Die Fahrt in einen anderen Ort kostet oft extra.',
    ja: '移動費は料金に含まれますか？別の町への移動は、別料金になることが多いです。',
    es: '¿El viaje está incluido en el precio? El desplazamiento a otra localidad suele pagarse aparte.',
    'pt-BR': 'A viagem está incluída no preço? O deslocamento para outra cidade muitas vezes é pago à parte.',
    'zh-CN': '价格包含交通费吗？开车去其他地方往往另外收费。',
    ko: '이동 비용이 가격에 포함되나요? 다른 지역까지 운전하는 비용은 별도인 경우가 많습니다.',
    fr: 'Le déplacement est-il compris dans le prix ? Le trajet vers une autre localité est souvent en supplément.',
    it: 'Il viaggio è compreso nel prezzo? Lo spostamento in auto verso un’altra località si paga spesso a parte.',
    nl: 'Is de reis bij de prijs inbegrepen? Rijden naar een andere plaats kost vaak extra.',
    sv: 'Ingår resan i priset? Körning till en annan ort kostar ofta extra.',
  },
  ask4: {
    en: 'When do we get the photos, and may we publish them? Ask for the answer in writing.',
    fi: 'Milloin saamme kuvat, ja saammeko julkaista ne? Pyytäkää vastaus kirjallisena.',
    de: 'Wann bekommen wir die Fotos, und dürfen wir sie veröffentlichen? Lassen Sie sich die Antwort schriftlich geben.',
    ja: '写真はいつ受け取れますか？公開してもいいですか？返事は書面でもらってください。',
    es: '¿Cuándo recibimos las fotos? ¿Podemos publicarlas? Pidan la respuesta por escrito.',
    'pt-BR': 'Quando recebemos as fotos? Podemos publicá-las? Peçam a resposta por escrito.',
    'zh-CN': '我们什么时候能拿到照片，可以公开发布吗？请对方书面答复。',
    ko: '사진은 언제 받을 수 있고, 저희가 공개해도 되나요? 답변은 서면으로 받으세요.',
    fr: 'Quand aurons-nous les photos, et pouvons-nous les publier ? Demandez une réponse écrite.',
    it: 'Quando riceviamo le foto e possiamo pubblicarle? Chiedete una risposta scritta.',
    nl: 'Wanneer krijgen we de foto’s, en mogen we ze publiceren? Vraag om een schriftelijk antwoord.',
    sv: 'När får vi bilderna, och får vi publicera dem? Be om svaret skriftligt.',
  },
  whenTitle: {
    en: 'When to book',
    fi: 'Milloin varata',
    de: 'Wann buchen',
    ja: '予約のタイミング',
    es: 'Cuándo reservar',
    'pt-BR': 'Quando reservar',
    'zh-CN': '何时预订',
    ko: '예약 시기',
    fr: 'Quand réserver',
    it: 'Quando prenotare',
    nl: 'Wanneer boeken',
    sv: 'När ni bör boka',
  },
  whenBody: {
    en: 'Winter weekends are booked first. If your wedding is symbolic, you can choose the day by when the photographer is free.',
    fi: 'Talven viikonloput varataan ensin. Jos häät ovat symboliset, voitte valita päivän sen mukaan, milloin kuvaaja on vapaa.',
    de: 'Die Wochenenden im Winter werden zuerst gebucht. Wenn Ihre Hochzeit symbolisch ist, können Sie den Tag danach wählen, wann der Fotograf frei ist.',
    ja: '冬の週末から先に予約が埋まります。シンボリックな結婚式なら、フォトグラファーの空いている日に合わせて日にちを選べます。',
    es: 'Los fines de semana de invierno se reservan primero. Si la boda es simbólica, pueden elegir el día según cuándo esté libre el fotógrafo.',
    'pt-BR': 'Os fins de semana de inverno são reservados primeiro. Se o casamento for simbólico, vocês podem escolher o dia de acordo com a agenda do fotógrafo.',
    'zh-CN': '冬天的周末最先被订走。如果是象征性婚礼，你们可以按摄影师有空的日子来选日期。',
    ko: '겨울 주말이 가장 먼저 예약됩니다. 상징적 결혼식이라면 사진작가가 비는 날에 맞춰 날짜를 정할 수 있습니다.',
    fr: 'Les week-ends d’hiver sont réservés en premier. Si le mariage est symbolique, vous pouvez choisir la date selon les disponibilités du photographe.',
    it: 'I fine settimana invernali si prenotano per primi. Se il matrimonio è simbolico, potete scegliere il giorno in base a quando il fotografo è libero.',
    nl: 'De weekenden in de winter worden als eerste geboekt. Is uw bruiloft symbolisch, dan kunt u een dag kiezen waarop de fotograaf vrij is.',
    sv: 'Veckosluten på vintern bokas först. Om bröllopet är symboliskt kan ni välja dag efter när fotografen är ledig.',
  },
  whenPeak: {
    en: 'Busiest time',
    fi: 'Kiireisin aika',
    de: 'Hochsaison',
    ja: '一番混む時期',
    es: 'Época de más demanda',
    'pt-BR': 'Época mais movimentada',
    'zh-CN': '最忙的时期',
    ko: '가장 바쁜 시기',
    fr: 'Période la plus chargée',
    it: 'Periodo più richiesto',
    nl: 'Drukste periode',
    sv: 'Högsäsong',
  },
  whenOff: {
    en: 'Quieter time',
    fi: 'Rauhallisempi aika',
    de: 'Ruhigere Zeit',
    ja: '比較的空いている時期',
    es: 'Época más tranquila',
    'pt-BR': 'Época mais tranquila',
    'zh-CN': '较清闲的时期',
    ko: '더 한가한 시기',
    fr: 'Période plus calme',
    it: 'Periodo più tranquillo',
    nl: 'Rustigere periode',
    sv: 'Lugnare period',
  },
  formTitle: {
    en: 'Ask about wedding photography',
    fi: 'Kysy hääkuvauksesta',
    de: 'Anfrage zur Hochzeitsfotografie',
    ja: 'ウェディングフォトについてのお問い合わせ',
    es: 'Consúltenos sobre la fotografía de boda',
    'pt-BR': 'Pergunte sobre a fotografia de casamento',
    'zh-CN': '咨询婚礼摄影',
    ko: '웨딩 촬영 문의',
    fr: 'Une question sur la photographie de mariage ?',
    it: 'Domande sul servizio fotografico di matrimonio',
    nl: 'Vraag ons naar bruiloftsfotografie',
    sv: 'Fråga oss om bröllopsfotografering',
  },
  formSub: {
    en: 'Add the date and place, and we will reply.',
    fi: 'Lisätkää päivä ja paikka, niin vastaamme teille.',
    de: 'Geben Sie Datum und Ort an, dann antworten wir Ihnen.',
    ja: '日にちと場所を入力してください。お返事します。',
    es: 'Añadan la fecha y el lugar, y les responderemos.',
    'pt-BR': 'Incluam a data e o lugar, e nós respondemos a vocês.',
    'zh-CN': '请填写日期和地点，我们会回复你们。',
    ko: '날짜와 장소를 적어 주시면 답변드립니다.',
    fr: 'Ajoutez la date et le lieu, et nous vous répondrons.',
    it: 'Aggiungete la data e il luogo, e vi rispondiamo.',
    nl: 'Vul de datum en de locatie in, dan antwoorden we u.',
    sv: 'Lägg till datum och plats, så svarar vi er.',
  },
  formPreset: {
    en: 'We are looking for a wedding photographer. The date and place are ',
    fi: 'Etsimme hääkuvaajaa. Päivä ja paikka ovat ',
    de: 'Wir suchen einen Hochzeitsfotografen. Datum und Ort sind ',
    ja: '結婚式のフォトグラファーを探しています。日にちと場所は',
    es: 'Buscamos un fotógrafo para nuestra boda. La fecha y el lugar son ',
    'pt-BR': 'Estamos procurando um fotógrafo de casamento. A data e o local são ',
    'zh-CN': '我们在找婚礼摄影师。日期和地点是',
    ko: '결혼식 사진작가를 찾고 있습니다. 날짜와 장소는 ',
    fr: 'Nous cherchons un photographe pour notre mariage. La date et le lieu sont ',
    it: 'Cerchiamo un fotografo per il nostro matrimonio. La data e il luogo sono ',
    nl: 'Wij zoeken een trouwfotograaf. De datum en plaats zijn ',
    sv: 'Vi söker en bröllopsfotograf. Datum och plats är ',
  },
  note: {
    en: 'We do not represent photographers and get no commission from them.',
    fi: 'Emme edusta kuvaajia emmekä saa heiltä palkkiota.',
    de: 'Wir vertreten keine Fotografen und bekommen keine Provision von ihnen.',
    ja: '私たちはフォトグラファーの代理ではなく、手数料も受け取っていません。',
    es: 'No representamos a fotógrafos ni recibimos comisión de ellos.',
    'pt-BR': 'Não representamos fotógrafos nem recebemos comissão deles.',
    'zh-CN': '我们不代表摄影师，也不从他们那里收取佣金。',
    ko: '저희는 사진작가를 대리하지 않으며 사진작가에게서 수수료를 받지 않습니다.',
    fr: 'Nous ne représentons pas les photographes et ne touchons aucune commission de leur part.',
    it: 'Non rappresentiamo i fotografi e non riceviamo commissioni da loro.',
    nl: 'We vertegenwoordigen de fotografen niet en krijgen geen commissie van hen.',
    sv: 'Vi representerar inte fotograferna och får ingen provision av dem.',
  },
};

export default function Photographers() {
  const { lang } = useLang();
  const o = useOtsikot('/photographers');
  const hero = ylakuva('/photographers');
  const t = (k: keyof typeof P) => pickLocalized(P[k], lang);
  return (
    <div className="wd-sivu">
      <SEO title={o.title} description={o.description} path="/photographers" />
      <PageHero title={o.h1} lead={t('subtitle')} photo={hero.src} photoAlt={pickLocalized(hero.alt, lang)} position={hero.position}>
        <div className="wd-teko">
          <a href="#quote" className="ev-nappi ev-nappi--teko">{t('formTitle')}<Nuoli suunta="alas" /></a>
          <L to="/pricing" className="ev-nappi wd-nappi-reuna">{t('costLink')}<Nuoli /></L>
        </div>
      </PageHero>

      <Osio>
        <div className="wd-kaksi">
          <section className="wd-paneeli">
            <h2>{t('costTitle')}</h2>
            <p>{t('costBody')}</p>
            <L to="/pricing" className="ev-linkki wd-osan-nappi">{t('costLink')}<Nuoli /></L>
          </section>
          <section className="wd-paneeli">
            <h2>{t('whenTitle')}</h2>
            <p>{t('whenBody')}</p>
            <div className="wd-kaavio">
              <SeasonBand
                lang={lang}
                segments={[
                  { months: [11, 0, 1, 2], color: '#002F6C', label: t('whenPeak') },
                  { months: [3, 4, 5, 6, 7, 8, 9, 10], color: '#B9CEE6', label: t('whenOff') },
                ]}
              />
            </div>
          </section>
        </div>
      </Osio>

      <Osio otsikko={t('askTitle')}>
        <ol className="wd-vaiheet">
          {(['ask1', 'ask2', 'ask3', 'ask4'] as const).map((k) => <li key={k}><p>{t(k)}</p></li>)}
        </ol>
      </Osio>

      <Osio id="quote" otsikko={t('formTitle')} johdanto={t('formSub')}>
        <LeadForm presetMessage={t('formPreset')} />
        <p className="wd-pieni wd-huomautus">{t('note')}</p>
      </Osio>
      <KuvienTekijat pohja="#E4EDF8" kuvat={[{ nimi: pickLocalized(hero.alt, lang), credit: hero.credit }]} />
    </div>
  );
}
