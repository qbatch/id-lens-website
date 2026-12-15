/**
 * Website text for the photo size pages, in the languages the site is published in.
 * Document names, uses and tips come from the app's catalog (`spec_catalog.json`), and short
 * labels such as background colours from the app's own translations (`app_strings.json`).
 * Placeholders in braces are filled in `specs.ts`.
 */
export const langs = ['en', 'ja', 'ko', 'de', 'fr', 'it', 'es', 'zh'] as const;
export type Lang = (typeof langs)[number];

export const htmlLang: Record<Lang, string> = {
  en: 'en', ja: 'ja', ko: 'ko', de: 'de', fr: 'fr', it: 'it', es: 'es', zh: 'zh-Hans',
};

export const ogLocale: Record<Lang, string> = {
  en: 'en_US', ja: 'ja_JP', ko: 'ko_KR', de: 'de_DE', fr: 'fr_FR', it: 'it_IT', es: 'es_ES', zh: 'zh_CN',
};

export const langNames: Record<Lang, string> = {
  en: 'English', ja: '日本語', ko: '한국어', de: 'Deutsch', fr: 'Français', it: 'Italiano', es: 'Español', zh: '简体中文',
};

/** App Store storefront each language links to. */
export const storefront: Record<Lang, string> = {
  en: 'us', ja: 'jp', ko: 'kr', de: 'de', fr: 'fr', it: 'it', es: 'es', zh: 'cn',
};

export interface Strings {
  /** Site section name, used in breadcrumbs and navigation. */
  photoSizes: string;
  home: string;
  /** {name} */
  h1: string;
  /** {name} {size} */
  title: string;
  /** {name} {size} {bg} */
  description: string;
  /** {name} {size} {bg} */
  intro: string;
  requirements: string;
  usedFor: string;
  countries: string;
  printSize: string;
  digitalOnly: string;
  resolution: string;
  eyeLine: string;
  /** {percent} */
  ofHeight: string;
  /** {percent} */
  fromTop: string;
  expression: string;
  mouthClosed: string;
  glasses: string;
  noGlare: string;
  /** {kb} */
  fileMax: string;
  /** {min} {max} */
  fileRange: string;
  tips: string;
  howTo: string;
  /** {name} */
  step1: string;
  step2: string;
  step3: string;
  questions: string;
  /** {name} */
  q1: string;
  q2: string;
  /** {bg} */
  a2: string;
  /** {name} */
  q3: string;
  /** {size} */
  a3: string;
  a3Restricted: string;
  source: string;
  /** {date} */
  checked: string;
  disclaimer: string;
  related: string;
  download: string;
  freeLine: string;
  language: string;
  directoryTitle: string;
  directoryIntro: string;
  landingTitle: string;
  landingLead: string;
  features: [string, string, string, string];
  allSizes: string;
  /** Joins the last two background colours, with its own spacing. */
  or: string;
}

export const strings: Record<Lang, Strings> = {
  en: {
    photoSizes: 'Photo sizes',
    home: 'Home',
    h1: '{name}: photo size and requirements',
    title: '{name}: photo size {size}',
    description: '{name} photo requirements: {size}, {bg} background. Make it at home on your iPhone: free, no watermark, and the photo never leaves your phone.',
    intro: 'The {name} photo is {size}, on a {bg} background.',
    requirements: 'Requirements',
    usedFor: 'Used',
    countries: 'Country',
    printSize: 'Print size',
    digitalOnly: 'Digital photo only',
    resolution: 'Resolution',
    eyeLine: 'Eye line',
    ofHeight: '{percent} of the photo height',
    fromTop: '{percent} from the top',
    expression: 'Expression',
    mouthClosed: 'Neutral, mouth closed',
    glasses: 'Glasses',
    noGlare: 'No glare on the lenses',
    fileMax: 'JPEG, up to {kb}',
    fileRange: 'JPEG, {min} to {max}',
    tips: 'What the rules ask for',
    howTo: 'How to make it on your iPhone',
    step1: 'Open Passport Photo Fit and choose "{name}".',
    step2: 'Take a photo or pick one. The app sets the size, replaces the background and checks head size, eye line and lighting.',
    step3: 'Save the photo or a print sheet with cut marks. Saving is free and adds no watermark.',
    questions: 'Common questions',
    q1: 'What size is a {name} photo?',
    q2: 'What background colour does it need?',
    a2: 'The background must be {bg}.',
    q3: 'Can I take a {name} photo with my phone?',
    a3: 'Yes. Passport Photo Fit sizes the photo to {size}, checks it against these rules on your iPhone and saves it free with no watermark. The photo is processed on your phone and is never uploaded.',
    a3Restricted: 'Check the rules above first: this authority only accepts photos from approved providers. You can still use Passport Photo Fit for other documents that use this size.',
    source: 'Source',
    checked: 'Rules checked on {date}.',
    disclaimer: 'Requirements can change, and the authority that receives the photo makes the final decision. Confirm the official guidance before you submit.',
    related: 'Related photo sizes',
    download: 'Download on the App Store',
    freeLine: 'Free. No account, no ads, no watermark.',
    language: 'Language',
    directoryTitle: 'Passport, visa and ID photo sizes',
    directoryIntro: 'Official photo sizes and rules for passports, visas, ID cards and exams, each checked against the issuing authority.',
    landingTitle: 'Passport, visa and ID photos on your iPhone',
    landingLead: 'Passport Photo Fit sizes your photo for the document you need, checks it against the official rules and saves it free, with no watermark.',
    features: [
      'Free to save and print, with no watermark',
      'Head size, eye line, background and lighting checked before you save',
      'Photos are processed on your iPhone and never uploaded',
      'Print sheets with cut marks for 4 × 6 in, A4 and other paper',
    ],
    allSizes: 'See all photo sizes',
    or: ' or ',
  },
  ja: {
    photoSizes: '写真サイズ一覧',
    home: 'ホーム',
    h1: '{name}：写真のサイズと規格',
    title: '{name}：写真サイズ {size}',
    description: '{name}の写真規格：{size}、背景は{bg}。iPhoneで自宅で作成できます。保存は無料、透かしなし、写真は端末の外に出ません。',
    intro: '{name}の写真は{size}、背景は{bg}です。',
    requirements: '規格',
    usedFor: '用途',
    countries: '国・地域',
    printSize: 'プリントサイズ',
    digitalOnly: 'データ提出のみ',
    resolution: '解像度',
    eyeLine: '目の位置',
    ofHeight: '写真の高さの{percent}',
    fromTop: '上端から{percent}',
    expression: '表情',
    mouthClosed: '無表情で口を閉じる',
    glasses: 'メガネ',
    noGlare: 'レンズの反射なし',
    fileMax: 'JPEG、{kb}以下',
    fileRange: 'JPEG、{min}〜{max}',
    tips: '規則で求められること',
    howTo: 'iPhoneでの作り方',
    step1: '証明写真Fitを開き、「{name}」を選びます。',
    step2: '写真を撮るか、選びます。アプリがサイズを合わせ、背景を変更し、頭の大きさ・目の位置・明るさを確認します。',
    step3: '写真、または切り取り線つきのプリント用シートを保存します。保存は無料で、透かしは入りません。',
    questions: 'よくある質問',
    q1: '{name}の写真サイズは？',
    q2: '背景は何色ですか？',
    a2: '背景は{bg}です。',
    q3: '{name}の写真はスマホで撮れますか？',
    a3: 'はい。証明写真Fitは写真を{size}に合わせ、iPhone上で規格を確認し、無料・透かしなしで保存します。写真は端末内で処理され、アップロードされません。',
    a3Restricted: 'まず上の規則をご確認ください。この機関は認定された事業者の写真のみ受け付けます。同じサイズを使うほかの書類には証明写真Fitをお使いいただけます。',
    source: '出典',
    checked: '規則の確認日：{date}',
    disclaimer: '規格は変更されることがあり、最終的な判断は写真を受け付ける機関が行います。提出前に公式の案内をご確認ください。',
    related: '関連する写真サイズ',
    download: 'App Storeからダウンロード',
    freeLine: '無料。アカウント不要、広告なし、透かしなし。',
    language: '言語',
    directoryTitle: 'パスポート・ビザ・証明写真のサイズ一覧',
    directoryIntro: 'パスポート、ビザ、身分証、試験の写真サイズと規則。発行機関の案内をもとに確認しています。',
    landingTitle: '証明写真をiPhoneで作成',
    landingLead: '証明写真Fitは必要な書類のサイズに写真を合わせ、公式の規格に合うか確認し、無料・透かしなしで保存します。',
    features: [
      '保存もプリントも無料、透かしなし',
      '頭の大きさ、目の位置、背景、明るさを保存前に確認',
      '写真はiPhone内で処理され、アップロードされません',
      'L判やA4などに並べて印刷、切り取り線つき',
    ],
    allSizes: 'すべての写真サイズを見る',
    or: 'または',
  },
  ko: {
    photoSizes: '사진 규격 목록',
    home: '홈',
    h1: '{name}: 사진 크기와 규격',
    title: '{name}: 사진 크기 {size}',
    description: '{name} 사진 규격: {size}, 배경 {bg}. 아이폰으로 집에서 만드세요. 저장 무료, 워터마크 없음, 사진은 기기 밖으로 나가지 않습니다.',
    intro: '{name} 사진은 {size}, 배경은 {bg}입니다.',
    requirements: '규격',
    usedFor: '용도',
    countries: '국가',
    printSize: '인화 크기',
    digitalOnly: '디지털 사진만',
    resolution: '해상도',
    eyeLine: '눈 위치',
    ofHeight: '사진 높이의 {percent}',
    fromTop: '위에서 {percent}',
    expression: '표정',
    mouthClosed: '무표정, 입을 다문 상태',
    glasses: '안경',
    noGlare: '렌즈 반사 없음',
    fileMax: 'JPEG, 최대 {kb}',
    fileRange: 'JPEG, {min}~{max}',
    tips: '규정에서 요구하는 사항',
    howTo: '아이폰으로 만드는 방법',
    step1: '증명사진 Fit을 열고 "{name}"을(를) 선택합니다.',
    step2: '사진을 찍거나 고릅니다. 앱이 크기를 맞추고 배경을 바꾸며 머리 크기, 눈 위치, 밝기를 검사합니다.',
    step3: '사진 또는 재단선이 있는 인화용 시트를 저장합니다. 저장은 무료이며 워터마크가 없습니다.',
    questions: '자주 묻는 질문',
    q1: '{name} 사진 크기는 얼마인가요?',
    q2: '배경은 무슨 색이어야 하나요?',
    a2: '배경은 {bg}이어야 합니다.',
    q3: '{name} 사진을 휴대폰으로 찍어도 되나요?',
    a3: '네. 증명사진 Fit은 사진을 {size}에 맞추고 아이폰에서 규격을 검사한 뒤 무료로, 워터마크 없이 저장합니다. 사진은 기기에서 처리되며 업로드되지 않습니다.',
    a3Restricted: '먼저 위 규정을 확인하세요. 이 기관은 지정된 업체의 사진만 받습니다. 같은 크기를 쓰는 다른 서류에는 증명사진 Fit을 사용할 수 있습니다.',
    source: '출처',
    checked: '규정 확인일: {date}',
    disclaimer: '규격은 바뀔 수 있으며 최종 판단은 사진을 접수하는 기관이 합니다. 제출 전에 공식 안내를 확인하세요.',
    related: '관련 사진 규격',
    download: 'App Store에서 다운로드',
    freeLine: '무료. 계정, 광고, 워터마크 없음.',
    language: '언어',
    directoryTitle: '여권·비자·증명사진 규격 목록',
    directoryIntro: '여권, 비자, 신분증, 시험용 사진의 크기와 규정. 발급 기관의 안내를 기준으로 확인했습니다.',
    landingTitle: '여권·비자·증명사진을 아이폰으로',
    landingLead: '증명사진 Fit은 필요한 서류 규격에 사진을 맞추고 공식 규정에 맞는지 검사한 뒤 무료로, 워터마크 없이 저장합니다.',
    features: [
      '저장과 인화 모두 무료, 워터마크 없음',
      '머리 크기, 눈 위치, 배경, 밝기를 저장 전에 검사',
      '사진은 아이폰에서 처리되며 업로드되지 않습니다',
      '4×6, A4 등 용지에 모아 인쇄, 재단선 포함',
    ],
    allSizes: '모든 사진 규격 보기',
    or: ' 또는 ',
  },
  de: {
    photoSizes: 'Fotoformate',
    home: 'Start',
    h1: '{name}: Fotoformat und Anforderungen',
    title: '{name}: Fotoformat {size}',
    description: 'Anforderungen an das Foto für {name}: {size}, Hintergrund {bg}. Zu Hause mit dem iPhone erstellen: kostenlos, ohne Wasserzeichen, das Foto bleibt auf dem Gerät.',
    intro: 'Das Foto für {name} misst {size}, der Hintergrund ist {bg}.',
    requirements: 'Anforderungen',
    usedFor: 'Verwendung',
    countries: 'Land',
    printSize: 'Druckformat',
    digitalOnly: 'Nur digitales Foto',
    resolution: 'Auflösung',
    eyeLine: 'Augenhöhe',
    ofHeight: '{percent} der Fotohöhe',
    fromTop: '{percent} vom oberen Rand',
    expression: 'Gesichtsausdruck',
    mouthClosed: 'Neutral, Mund geschlossen',
    glasses: 'Brille',
    noGlare: 'Keine Reflexe auf den Gläsern',
    fileMax: 'JPEG, höchstens {kb}',
    fileRange: 'JPEG, {min} bis {max}',
    tips: 'Was die Vorgaben verlangen',
    howTo: 'So geht es mit dem iPhone',
    step1: 'Passbild Fit öffnen und „{name}“ wählen.',
    step2: 'Foto aufnehmen oder auswählen. Die App stellt das Format ein, ersetzt den Hintergrund und prüft Kopfgröße, Augenhöhe und Belichtung.',
    step3: 'Foto oder Druckbogen mit Schnittmarken speichern. Speichern ist kostenlos und ohne Wasserzeichen.',
    questions: 'Häufige Fragen',
    q1: 'Welches Format hat das Foto für {name}?',
    q2: 'Welche Hintergrundfarbe ist nötig?',
    a2: 'Der Hintergrund muss {bg} sein.',
    q3: 'Kann ich das Foto für {name} mit dem Handy machen?',
    a3: 'Ja. Passbild Fit bringt das Foto auf {size}, prüft es auf dem iPhone anhand dieser Vorgaben und speichert es kostenlos und ohne Wasserzeichen. Das Foto wird auf dem Gerät verarbeitet und nie hochgeladen.',
    a3Restricted: 'Bitte zuerst die Vorgaben oben lesen: Diese Behörde nimmt nur Fotos zugelassener Anbieter an. Für andere Dokumente mit diesem Format können Sie Passbild Fit weiterhin nutzen.',
    source: 'Quelle',
    checked: 'Vorgaben geprüft am {date}.',
    disclaimer: 'Anforderungen können sich ändern, und die Stelle, die das Foto annimmt, entscheidet endgültig. Prüfen Sie vor der Abgabe die offiziellen Hinweise.',
    related: 'Verwandte Fotoformate',
    download: 'Im App Store laden',
    freeLine: 'Kostenlos. Kein Konto, keine Werbung, kein Wasserzeichen.',
    language: 'Sprache',
    directoryTitle: 'Fotoformate für Pass, Visum und Ausweis',
    directoryIntro: 'Offizielle Fotoformate und Vorgaben für Pässe, Visa, Ausweise und Prüfungen, jeweils anhand der ausstellenden Behörde geprüft.',
    landingTitle: 'Pass-, Visa- und Bewerbungsfotos mit dem iPhone',
    landingLead: 'Passbild Fit bringt Ihr Foto auf das Format des Dokuments, prüft es anhand der offiziellen Vorgaben und speichert es kostenlos, ohne Wasserzeichen.',
    features: [
      'Speichern und Drucken kostenlos, ohne Wasserzeichen',
      'Kopfgröße, Augenhöhe, Hintergrund und Belichtung vor dem Speichern geprüft',
      'Fotos werden auf dem iPhone verarbeitet und nie hochgeladen',
      'Druckbögen mit Schnittmarken für 10 × 15 cm, A4 und anderes Papier',
    ],
    allSizes: 'Alle Fotoformate ansehen',
    or: ' oder ',
  },
  fr: {
    photoSizes: 'Formats de photo',
    home: 'Accueil',
    h1: '{name} : format de photo et exigences',
    title: '{name} : format de photo {size}',
    description: 'Exigences pour la photo {name} : {size}, fond {bg}. Faites-la chez vous avec votre iPhone : gratuit, sans filigrane, la photo ne quitte pas votre téléphone.',
    intro: 'La photo pour {name} mesure {size}, sur fond {bg}.',
    requirements: 'Exigences',
    usedFor: 'Usage',
    countries: 'Pays',
    printSize: 'Format imprimé',
    digitalOnly: 'Photo numérique uniquement',
    resolution: 'Résolution',
    eyeLine: 'Ligne des yeux',
    ofHeight: '{percent} de la hauteur de la photo',
    fromTop: '{percent} depuis le haut',
    expression: 'Expression',
    mouthClosed: 'Neutre, bouche fermée',
    glasses: 'Lunettes',
    noGlare: 'Aucun reflet sur les verres',
    fileMax: 'JPEG, {kb} au maximum',
    fileRange: 'JPEG, de {min} à {max}',
    tips: 'Ce que demandent les règles',
    howTo: 'Comment la faire avec votre iPhone',
    step1: 'Ouvrez Photo d’identité Fit et choisissez « {name} ».',
    step2: 'Prenez une photo ou choisissez-en une. L’app règle le format, remplace le fond et vérifie la taille de la tête, la ligne des yeux et la lumière.',
    step3: 'Enregistrez la photo ou une planche à imprimer avec repères de coupe. L’enregistrement est gratuit et sans filigrane.',
    questions: 'Questions fréquentes',
    q1: 'Quel est le format de la photo pour {name} ?',
    q2: 'Quelle couleur de fond faut-il ?',
    a2: 'Le fond doit être {bg}.',
    q3: 'Puis-je faire la photo pour {name} avec mon téléphone ?',
    a3: 'Oui. Photo d’identité Fit met la photo au format {size}, la vérifie sur votre iPhone selon ces règles et l’enregistre gratuitement, sans filigrane. La photo est traitée sur votre téléphone et n’est jamais envoyée.',
    a3Restricted: 'Lisez d’abord les règles ci-dessus : cette administration n’accepte que les photos de prestataires agréés. Vous pouvez toujours utiliser Photo d’identité Fit pour d’autres documents au même format.',
    source: 'Source',
    checked: 'Règles vérifiées le {date}.',
    disclaimer: 'Les exigences peuvent changer, et l’administration qui reçoit la photo décide en dernier ressort. Vérifiez les consignes officielles avant de la déposer.',
    related: 'Formats de photo proches',
    download: 'Télécharger dans l’App Store',
    freeLine: 'Gratuit. Sans compte, sans publicité, sans filigrane.',
    language: 'Langue',
    directoryTitle: 'Formats de photo pour passeport, visa et pièce d’identité',
    directoryIntro: 'Formats et règles officiels des photos pour passeports, visas, cartes d’identité et examens, vérifiés auprès de l’autorité qui les délivre.',
    landingTitle: 'Photos de passeport, de visa et d’identité avec votre iPhone',
    landingLead: 'Photo d’identité Fit met votre photo au format du document, la vérifie selon les règles officielles et l’enregistre gratuitement, sans filigrane.',
    features: [
      'Enregistrement et impression gratuits, sans filigrane',
      'Taille de la tête, ligne des yeux, fond et lumière vérifiés avant l’enregistrement',
      'Les photos sont traitées sur votre iPhone et jamais envoyées',
      'Planches avec repères de coupe pour 10 × 15 cm, A4 et d’autres papiers',
    ],
    allSizes: 'Voir tous les formats de photo',
    or: ' ou ',
  },
  it: {
    photoSizes: 'Formati foto',
    home: 'Home',
    h1: '{name}: formato della foto e requisiti',
    title: '{name}: formato foto {size}',
    description: 'Requisiti della foto per {name}: {size}, sfondo {bg}. Falla a casa con l’iPhone: gratis, senza filigrana, la foto non lascia il telefono.',
    intro: 'La foto per {name} misura {size}, su sfondo {bg}.',
    requirements: 'Requisiti',
    usedFor: 'Uso',
    countries: 'Paese',
    printSize: 'Formato di stampa',
    digitalOnly: 'Solo foto digitale',
    resolution: 'Risoluzione',
    eyeLine: 'Linea degli occhi',
    ofHeight: '{percent} dell’altezza della foto',
    fromTop: '{percent} dall’alto',
    expression: 'Espressione',
    mouthClosed: 'Neutra, bocca chiusa',
    glasses: 'Occhiali',
    noGlare: 'Nessun riflesso sulle lenti',
    fileMax: 'JPEG, al massimo {kb}',
    fileRange: 'JPEG, da {min} a {max}',
    tips: 'Che cosa chiedono le regole',
    howTo: 'Come farla con l’iPhone',
    step1: 'Apri Fototessera Fit e scegli “{name}”.',
    step2: 'Scatta una foto o scegline una. L’app imposta il formato, sostituisce lo sfondo e controlla dimensione della testa, linea degli occhi e luce.',
    step3: 'Salva la foto o un foglio di stampa con segni di taglio. Il salvataggio è gratuito e senza filigrana.',
    questions: 'Domande frequenti',
    q1: 'Che formato ha la foto per {name}?',
    q2: 'Di che colore deve essere lo sfondo?',
    a2: 'Lo sfondo deve essere {bg}.',
    q3: 'Posso fare la foto per {name} con il telefono?',
    a3: 'Sì. Fototessera Fit porta la foto a {size}, la controlla sull’iPhone secondo queste regole e la salva gratis, senza filigrana. La foto è elaborata sul telefono e non viene mai caricata.',
    a3Restricted: 'Leggi prima le regole qui sopra: questo ufficio accetta solo foto di fornitori autorizzati. Puoi comunque usare Fototessera Fit per altri documenti con lo stesso formato.',
    source: 'Fonte',
    checked: 'Regole verificate il {date}.',
    disclaimer: 'I requisiti possono cambiare e la decisione finale spetta all’ufficio che riceve la foto. Controlla le indicazioni ufficiali prima di consegnarla.',
    related: 'Formati foto correlati',
    download: 'Scarica dall’App Store',
    freeLine: 'Gratis. Senza account, senza pubblicità, senza filigrana.',
    language: 'Lingua',
    directoryTitle: 'Formati delle foto per passaporto, visto e documenti',
    directoryIntro: 'Formati e regole ufficiali delle foto per passaporti, visti, carte d’identità ed esami, verificati presso l’autorità che li rilascia.',
    landingTitle: 'Foto per passaporto, visto e documenti con l’iPhone',
    landingLead: 'Fototessera Fit porta la tua foto al formato del documento, la controlla secondo le regole ufficiali e la salva gratis, senza filigrana.',
    features: [
      'Salvataggio e stampa gratuiti, senza filigrana',
      'Dimensione della testa, linea degli occhi, sfondo e luce controllati prima di salvare',
      'Le foto sono elaborate sull’iPhone e mai caricate',
      'Fogli con segni di taglio per 10 × 15 cm, A4 e altra carta',
    ],
    allSizes: 'Vedi tutti i formati foto',
    or: ' o ',
  },
  es: {
    photoSizes: 'Tamaños de foto',
    home: 'Inicio',
    h1: '{name}: tamaño de la foto y requisitos',
    title: '{name}: tamaño de foto {size}',
    description: 'Requisitos de la foto para {name}: {size}, fondo {bg}. Hazla en casa con tu iPhone: gratis, sin marca de agua, la foto no sale de tu teléfono.',
    intro: 'La foto para {name} mide {size}, con fondo {bg}.',
    requirements: 'Requisitos',
    usedFor: 'Uso',
    countries: 'País',
    printSize: 'Tamaño impreso',
    digitalOnly: 'Solo foto digital',
    resolution: 'Resolución',
    eyeLine: 'Línea de los ojos',
    ofHeight: '{percent} de la altura de la foto',
    fromTop: '{percent} desde arriba',
    expression: 'Expresión',
    mouthClosed: 'Neutra, boca cerrada',
    glasses: 'Gafas',
    noGlare: 'Sin reflejos en los cristales',
    fileMax: 'JPEG, {kb} como máximo',
    fileRange: 'JPEG, de {min} a {max}',
    tips: 'Lo que piden las normas',
    howTo: 'Cómo hacerla con tu iPhone',
    step1: 'Abre Passport Photo Fit y elige «{name}».',
    step2: 'Toma una foto o elige una. La app ajusta el tamaño, cambia el fondo y comprueba el tamaño de la cabeza, la línea de los ojos y la luz.',
    step3: 'Guarda la foto o una hoja para imprimir con marcas de corte. Guardar es gratis y sin marca de agua.',
    questions: 'Preguntas frecuentes',
    q1: '¿Qué tamaño tiene la foto para {name}?',
    q2: '¿De qué color debe ser el fondo?',
    a2: 'El fondo debe ser {bg}.',
    q3: '¿Puedo hacer la foto para {name} con el móvil?',
    a3: 'Sí. Passport Photo Fit ajusta la foto a {size}, la comprueba en tu iPhone según estas normas y la guarda gratis, sin marca de agua. La foto se procesa en tu teléfono y nunca se sube.',
    a3Restricted: 'Lee primero las normas de arriba: esta administración solo acepta fotos de proveedores autorizados. Puedes seguir usando Passport Photo Fit para otros documentos con el mismo tamaño.',
    source: 'Fuente',
    checked: 'Normas comprobadas el {date}.',
    disclaimer: 'Los requisitos pueden cambiar y la decisión final es de la administración que recibe la foto. Confirma las indicaciones oficiales antes de entregarla.',
    related: 'Tamaños de foto relacionados',
    download: 'Descargar en el App Store',
    freeLine: 'Gratis. Sin cuenta, sin anuncios, sin marca de agua.',
    language: 'Idioma',
    directoryTitle: 'Tamaños de foto para pasaporte, visado y documentos',
    directoryIntro: 'Tamaños y normas oficiales de las fotos para pasaportes, visados, documentos de identidad y exámenes, comprobados con la autoridad que los emite.',
    landingTitle: 'Fotos de pasaporte, visado y carné con tu iPhone',
    landingLead: 'Passport Photo Fit ajusta tu foto al tamaño del documento, la comprueba según las normas oficiales y la guarda gratis, sin marca de agua.',
    features: [
      'Guardar e imprimir es gratis, sin marca de agua',
      'Tamaño de la cabeza, línea de los ojos, fondo y luz comprobados antes de guardar',
      'Las fotos se procesan en tu iPhone y nunca se suben',
      'Hojas con marcas de corte para 10 × 15 cm, A4 y otros papeles',
    ],
    allSizes: 'Ver todos los tamaños de foto',
    or: ' o ',
  },
  zh: {
    photoSizes: '证件照尺寸',
    home: '首页',
    h1: '{name}：照片尺寸与要求',
    title: '{name}：照片尺寸 {size}',
    description: '{name}照片要求：{size}，{bg}背景。用 iPhone 在家制作：免费保存、无水印，照片不会离开手机。',
    intro: '{name}照片的尺寸为{size}，背景为{bg}。',
    requirements: '要求',
    usedFor: '用途',
    countries: '国家或地区',
    printSize: '冲印尺寸',
    digitalOnly: '仅电子照片',
    resolution: '分辨率',
    eyeLine: '眼睛位置',
    ofHeight: '照片高度的{percent}',
    fromTop: '距顶部{percent}',
    expression: '表情',
    mouthClosed: '表情自然，嘴唇闭合',
    glasses: '眼镜',
    noGlare: '镜片不得反光',
    fileMax: 'JPEG，不超过{kb}',
    fileRange: 'JPEG，{min}至{max}',
    tips: '规定的要求',
    howTo: '用 iPhone 制作的方法',
    step1: '打开 Passport Photo Fit，选择“{name}”。',
    step2: '拍照或选择一张照片。应用会调整尺寸、更换背景，并检查头部大小、眼睛位置和光线。',
    step3: '保存照片，或保存带裁切线的排版冲印页。保存免费，没有水印。',
    questions: '常见问题',
    q1: '{name}照片的尺寸是多少？',
    q2: '背景需要什么颜色？',
    a2: '背景必须为{bg}。',
    q3: '可以用手机拍{name}照片吗？',
    a3: '可以。Passport Photo Fit 会把照片调整为{size}，在 iPhone 上按这些规定检查，并免费保存、无水印。照片在手机上处理，不会上传。',
    a3Restricted: '请先阅读上面的规定：该机构只接受指定服务商提供的照片。使用相同尺寸的其他证件仍可使用 Passport Photo Fit。',
    source: '来源',
    checked: '规定核对日期：{date}',
    disclaimer: '要求可能变更，最终由受理照片的机构决定。提交前请确认官方说明。',
    related: '相关照片尺寸',
    download: '在 App Store 下载',
    freeLine: '免费。无需账号，无广告，无水印。',
    language: '语言',
    directoryTitle: '护照、签证和证件照尺寸',
    directoryIntro: '护照、签证、身份证件和考试报名照片的官方尺寸与规定，均按签发机构的说明核对。',
    landingTitle: '用 iPhone 制作护照、签证和证件照',
    landingLead: 'Passport Photo Fit 按所需证件调整照片尺寸，对照官方规定检查，并免费保存、无水印。',
    features: [
      '保存和冲印免费，无水印',
      '保存前检查头部大小、眼睛位置、背景和光线',
      '照片在 iPhone 上处理，不会上传',
      '可排版到 6 寸、A4 等相纸，带裁切线',
    ],
    allSizes: '查看全部照片尺寸',
    or: '或',
  },
};
