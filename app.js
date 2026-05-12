/* ════════════════════════════════════════════════
   KATAKANA DATA — mnemotecnias y ejemplos incluidos
════════════════════════════════════════════════ */
const KATAKANA = [
  {
    kana: 'ア', romaji: 'a',
    mnemotecnia: 'Parece la letra "A" con las patas abiertas, lista para decir ¡Ahh!',
    ejemplos: [
      { palabra: 'アイス', significado: 'helado (ice)' },
      { palabra: 'アニメ', significado: 'anime' },
      { palabra: 'アップル', significado: 'manzana (apple)' },
    ]
  },
  {
    kana: 'イ', romaji: 'i',
    mnemotecnia: 'Dos palitos inclinados como dos personas diciendo "¡Eee!" juntas.',
    ejemplos: [
      { palabra: 'イチゴ', significado: 'fresa' },
      { palabra: 'インク', significado: 'tinta (ink)' },
      { palabra: 'イギリス', significado: 'Inglaterra' },
    ]
  },
  {
    kana: 'ウ', romaji: 'u',
    mnemotecnia: 'Una "U" con sombrero. El sombrero le dice "¡Uuu!" de frío.',
    ejemplos: [
      { palabra: 'ウール', significado: 'lana (wool)' },
      { palabra: 'ウイルス', significado: 'virus' },
      { palabra: 'ウサギ', significado: 'conejo' },
    ]
  },
  {
    kana: 'エ', romaji: 'e',
    mnemotecnia: 'Una "E" girada: dos líneas horizontales unidas por una barra, como una escalera.',
    ejemplos: [
      { palabra: 'エアコン', significado: 'aire acondicionado' },
      { palabra: 'エレベーター', significado: 'elevador' },
      { palabra: 'エコ', significado: 'eco, ecológico' },
    ]
  },
  {
    kana: 'オ', romaji: 'o',
    mnemotecnia: 'Una persona con los brazos abiertos diciendo "¡Oh!" de sorpresa.',
    ejemplos: [
      { palabra: 'オレンジ', significado: 'naranja (orange)' },
      { palabra: 'オフィス', significado: 'oficina' },
      { palabra: 'オーブン', significado: 'horno' },
    ]
  },
  {
    kana: 'カ', romaji: 'ka',
    mnemotecnia: 'Parece un cuchillo (KAtana) cortando hacia abajo. ¡Kaaa!',
    ejemplos: [
      { palabra: 'カメラ', significado: 'cámara' },
      { palabra: 'カフェ', significado: 'café' },
      { palabra: 'カード', significado: 'tarjeta (card)' },
    ]
  },
  {
    kana: 'キ', romaji: 'ki',
    mnemotecnia: 'Una llave (KEY en inglés → ki) con dientes. ¡Es la llave maestra!',
    ejemplos: [
      { palabra: 'キッチン', significado: 'cocina (kitchen)' },
      { palabra: 'キャット', significado: 'gato (cat)' },
      { palabra: 'キャンプ', significado: 'campamento' },
    ]
  },
  {
    kana: 'ク', romaji: 'ku',
    mnemotecnia: 'Un pico de pájaro abierto diciendo "¡Cuuu!" como el cuco del reloj.',
    ejemplos: [
      { palabra: 'クラス', significado: 'clase' },
      { palabra: 'クッキー', significado: 'galleta (cookie)' },
      { palabra: 'クリーム', significado: 'crema (cream)' },
    ]
  },
  {
    kana: 'ケ', romaji: 'ke',
    mnemotecnia: 'Un poste con dos brazos extendidos, como una "K" que dice "¡Keh!"',
    ejemplos: [
      { palabra: 'ケーキ', significado: 'pastel (cake)' },
      { palabra: 'ケータイ', significado: 'teléfono celular' },
      { palabra: 'ケチャップ', significado: 'catsup' },
    ]
  },
  {
    kana: 'コ', romaji: 'ko',
    mnemotecnia: 'Dos líneas en ángulo recto, como una esquina (COrner). ¡Ko!',
    ejemplos: [
      { palabra: 'コーヒー', significado: 'café (coffee)' },
      { palabra: 'コート', significado: 'abrigo (coat)' },
      { palabra: 'コンピューター', significado: 'computadora' },
    ]
  },
  {
    kana: 'サ', romaji: 'sa',
    mnemotecnia: 'Como la letra "S" con un sombrero y una pata. ¡SAludos!',
    ejemplos: [
      { palabra: 'サッカー', significado: 'fútbol (soccer)' },
      { palabra: 'サラダ', significado: 'ensalada' },
      { palabra: 'サンドイッチ', significado: 'sándwich' },
    ]
  },
  {
    kana: 'シ', romaji: 'shi',
    mnemotecnia: 'Una cara sonriente de lado con tres pecas. ¡SHI-shí, qué feliz!',
    ejemplos: [
      { palabra: 'シャツ', significado: 'camisa (shirt)' },
      { palabra: 'シアター', significado: 'teatro (theater)' },
      { palabra: 'シュークリーム', significado: 'profiteroles' },
    ]
  },
  {
    kana: 'ス', romaji: 'su',
    mnemotecnia: 'Un gancho colgado hacia abajo como el asta de un SUbmarino que emerge.',
    ejemplos: [
      { palabra: 'スーパー', significado: 'supermercado' },
      { palabra: 'スポーツ', significado: 'deporte (sport)' },
      { palabra: 'スマホ', significado: 'smartphone' },
    ]
  },
  {
    kana: 'セ', romaji: 'se',
    mnemotecnia: 'Un poste con un brazo extendido hacia adelante. ¡SElecciona el camino!',
    ejemplos: [
      { palabra: 'セーター', significado: 'suéter' },
      { palabra: 'セール', significado: 'venta, oferta (sale)' },
      { palabra: 'センター', significado: 'centro (center)' },
    ]
  },
  {
    kana: 'ソ', romaji: 'so',
    mnemotecnia: 'Una coma grande inclinada. ¡SOlo una línea y ya! Tan simple como "so".',
    ejemplos: [
      { palabra: 'ソファ', significado: 'sofá' },
      { palabra: 'ソース', significado: 'salsa (sauce)' },
      { palabra: 'ソロ', significado: 'solo' },
    ]
  },
  {
    kana: 'タ', romaji: 'ta',
    mnemotecnia: 'Una figura con los brazos en cruz, como TA-ta dando un abrazo.',
    ejemplos: [
      { palabra: 'タクシー', significado: 'taxi' },
      { palabra: 'タワー', significado: 'torre (tower)' },
      { palabra: 'タブレット', significado: 'tableta' },
    ]
  },
  {
    kana: 'チ', romaji: 'chi',
    mnemotecnia: 'Un número "5" al revés con el sonido CHEE. ¡CHIco!',
    ejemplos: [
      { palabra: 'チーズ', significado: 'queso (cheese)' },
      { palabra: 'チケット', significado: 'boleto (ticket)' },
      { palabra: 'チョコレート', significado: 'chocolate' },
    ]
  },
  {
    kana: 'ツ', romaji: 'tsu',
    mnemotecnia: 'Como シ (shi) pero inclinado hacia otro lado. ¡TSUnami de parecidos!',
    ejemplos: [
      { palabra: 'ツアー', significado: 'tour' },
      { palabra: 'ツナ', significado: 'atún (tuna)' },
      { palabra: 'ツール', significado: 'herramienta (tool)' },
    ]
  },
  {
    kana: 'テ', romaji: 'te',
    mnemotecnia: 'Una antena de TElevisión: línea horizontal arriba y una antena al centro.',
    ejemplos: [
      { palabra: 'テレビ', significado: 'televisión (TV)' },
      { palabra: 'テスト', significado: 'examen (test)' },
      { palabra: 'テーブル', significado: 'mesa (table)' },
    ]
  },
  {
    kana: 'ト', romaji: 'to',
    mnemotecnia: 'Un poste con una astilla apuntando hacia afuera. ¡TOca el poste!',
    ejemplos: [
      { palabra: 'トマト', significado: 'tomate' },
      { palabra: 'トースト', significado: 'tostada (toast)' },
      { palabra: 'トレーニング', significado: 'entrenamiento' },
    ]
  },
  {
    kana: 'ナ', romaji: 'na',
    mnemotecnia: 'Una cruz con rabito, como el nudo de un lazo. ¡NA nudo!',
    ejemplos: [
      { palabra: 'ナイフ', significado: 'cuchillo (knife)' },
      { palabra: 'ナッツ', significado: 'nueces (nuts)' },
      { palabra: 'ナンバー', significado: 'número (number)' },
    ]
  },
  {
    kana: 'ニ', romaji: 'ni',
    mnemotecnia: 'Dos líneas horizontales paralelas. Como el número "2" en japonés. ¡NI = 2!',
    ejemplos: [
      { palabra: 'ニュース', significado: 'noticias (news)' },
      { palabra: 'ニット', significado: 'tejido (knit)' },
      { palabra: 'ニコチン', significado: 'nicotina' },
    ]
  },
  {
    kana: 'ヌ', romaji: 'nu',
    mnemotecnia: 'Una "X" con una cola que cuelga, como fideos (NUdles → noodles) enredados.',
    ejemplos: [
      { palabra: 'ヌードル', significado: 'fideos (noodle)' },
      { palabra: 'ヌード', significado: 'desnudo (nude)' },
      { palabra: 'ヌエボ', significado: 'nuevo (del español)' },
    ]
  },
  {
    kana: 'ネ', romaji: 'ne',
    mnemotecnia: 'Como una persona con bufanda atada al cuello. ¡NE, qué frío!',
    ejemplos: [
      { palabra: 'ネット', significado: 'internet, red (net)' },
      { palabra: 'ネコ', significado: 'gato' },
      { palabra: 'ネクタイ', significado: 'corbata (necktie)' },
    ]
  },
  {
    kana: 'ノ', romaji: 'no',
    mnemotecnia: 'Una diagonal simple, como la barra de "NO" en las señales de prohibición.',
    ejemplos: [
      { palabra: 'ノート', significado: 'cuaderno (note)' },
      { palabra: 'ノック', significado: 'golpe, knock' },
      { palabra: 'ノイズ', significado: 'ruido (noise)' },
    ]
  },
  {
    kana: 'ハ', romaji: 'ha',
    mnemotecnia: 'Dos piernas abiertas, como alguien riendo: ¡HA HA HA!',
    ejemplos: [
      { palabra: 'ハンバーガー', significado: 'hamburguesa' },
      { palabra: 'ハート', significado: 'corazón (heart)' },
      { palabra: 'ハウス', significado: 'casa (house)' },
    ]
  },
  {
    kana: 'ヒ', romaji: 'hi',
    mnemotecnia: 'Una "H" acostada con una sonrisa debajo. ¡HI! dice al saludar.',
    ejemplos: [
      { palabra: 'ヒーロー', significado: 'héroe (hero)' },
      { palabra: 'ヒント', significado: 'pista (hint)' },
      { palabra: 'ヒーター', significado: 'calentador (heater)' },
    ]
  },
  {
    kana: 'フ', romaji: 'fu',
    mnemotecnia: 'Un gancho al revés, como soplar FUerte con los labios fruncidos. ¡Fuuu!',
    ejemplos: [
      { palabra: 'フルーツ', significado: 'fruta (fruit)' },
      { palabra: 'フォーク', significado: 'tenedor (fork)' },
      { palabra: 'フィルム', significado: 'película (film)' },
    ]
  },
  {
    kana: 'ヘ', romaji: 'he',
    mnemotecnia: 'Una montaña pequeña con una sola curva. ¡HElo ahí, tan sencillo!',
    ejemplos: [
      { palabra: 'ヘルメット', significado: 'casco (helmet)' },
      { palabra: 'ヘアー', significado: 'cabello (hair)' },
      { palabra: 'ヘッドホン', significado: 'audífonos (headphones)' },
    ]
  },
  {
    kana: 'ホ', romaji: 'ho',
    mnemotecnia: 'Una cruz con dos palitos al final. ¡HO ho ho! Como Santa Claus con brazos.',
    ejemplos: [
      { palabra: 'ホテル', significado: 'hotel' },
      { palabra: 'ホットドッグ', significado: 'hot dog' },
      { palabra: 'ホーム', significado: 'hogar, home' },
    ]
  },
  {
    kana: 'マ', romaji: 'ma',
    mnemotecnia: 'Un anzuelo con una línea encima. MAMá pesca con cariño.',
    ejemplos: [
      { palabra: 'マップ', significado: 'mapa (map)' },
      { palabra: 'マスク', significado: 'mascarilla (mask)' },
      { palabra: 'マラソン', significado: 'maratón' },
    ]
  },
  {
    kana: 'ミ', romaji: 'mi',
    mnemotecnia: 'Tres líneas cortas como las notas musicales de MI. ¡Do re MI!',
    ejemplos: [
      { palabra: 'ミルク', significado: 'leche (milk)' },
      { palabra: 'ミュージック', significado: 'música (music)' },
      { palabra: 'ミス', significado: 'error, señorita (miss)' },
    ]
  },
  {
    kana: 'ム', romaji: 'mu',
    mnemotecnia: 'Una vaca con la cabeza gacha diciendo "¡MUuu!" como la vaca del campo.',
    ejemplos: [
      { palabra: 'ムービー', significado: 'película (movie)' },
      { palabra: 'ムード', significado: 'ambiente (mood)' },
      { palabra: 'ムーン', significado: 'luna (moon)' },
    ]
  },
  {
    kana: 'メ', romaji: 'me',
    mnemotecnia: 'Una "X" con una rayita arriba, como un ojo que ME mira fijamente.',
    ejemplos: [
      { palabra: 'メール', significado: 'correo electrónico (mail)' },
      { palabra: 'メニュー', significado: 'menú (menu)' },
      { palabra: 'メダル', significado: 'medalla (medal)' },
    ]
  },
  {
    kana: 'モ', romaji: 'mo',
    mnemotecnia: 'Tres líneas como las raíces de un árbol MO-numental. ¡Mo, qué robusto!',
    ejemplos: [
      { palabra: 'モデル', significado: 'modelo (model)' },
      { palabra: 'モンスター', significado: 'monstruo (monster)' },
      { palabra: 'モバイル', significado: 'móvil (mobile)' },
    ]
  },
  {
    kana: 'ヤ', romaji: 'ya',
    mnemotecnia: 'Una "Y" con actitud: patas abiertas y cuerpo firme. ¡YA está lista!',
    ejemplos: [
      { palabra: 'ヤード', significado: 'yarda (yard)' },
      { palabra: 'ヤクルト', significado: 'Yakult (la bebida)' },
      { palabra: 'ヤング', significado: 'joven (young)' },
    ]
  },
  {
    kana: 'ユ', romaji: 'yu',
    mnemotecnia: 'Una "U" con gancho, como un tubo en U por donde corre el YUgo.',
    ejemplos: [
      { palabra: 'ユーザー', significado: 'usuario (user)' },
      { palabra: 'ユニフォーム', significado: 'uniforme (uniform)' },
      { palabra: 'ユーモア', significado: 'humor (humor)' },
    ]
  },
  {
    kana: 'ヨ', romaji: 'yo',
    mnemotecnia: 'Como la letra "E" pero sin el palito de abajo. YO me quedé sin un palo.',
    ejemplos: [
      { palabra: 'ヨガ', significado: 'yoga' },
      { palabra: 'ヨーグルト', significado: 'yogurt' },
      { palabra: 'ヨット', significado: 'yate (yacht)' },
    ]
  },
  {
    kana: 'ラ', romaji: 'ra',
    mnemotecnia: 'Un "7" con un brazo extra. ¡RA-yo que cae del cielo en ángulo!',
    ejemplos: [
      { palabra: 'ラーメン', significado: 'ramen' },
      { palabra: 'ラジオ', significado: 'radio' },
      { palabra: 'ランチ', significado: 'almuerzo (lunch)' },
    ]
  },
  {
    kana: 'リ', romaji: 'ri',
    mnemotecnia: 'Dos palitos, uno con cola. Dos amigos: uno alto, uno con colita. ¡RI-sa!',
    ejemplos: [
      { palabra: 'リモコン', significado: 'control remoto (remote control)' },
      { palabra: 'リスト', significado: 'lista (list)' },
      { palabra: 'リボン', significado: 'listón (ribbon)' },
    ]
  },
  {
    kana: 'ル', romaji: 'ru',
    mnemotecnia: 'Una "L" con una patita curva al fondo, como un río (RUta) que gira.',
    ejemplos: [
      { palabra: 'ルーム', significado: 'habitación (room)' },
      { palabra: 'ルール', significado: 'regla (rule)' },
      { palabra: 'ルーター', significado: 'router (enrutador)' },
    ]
  },
  {
    kana: 'レ', romaji: 're',
    mnemotecnia: 'Una sola línea en ángulo, como el techo de una REcaída. Diagonal limpia.',
    ejemplos: [
      { palabra: 'レストラン', significado: 'restaurante (restaurant)' },
      { palabra: 'レモン', significado: 'limón (lemon)' },
      { palabra: 'レポート', significado: 'reporte (report)' },
    ]
  },
  {
    kana: 'ロ', romaji: 'ro',
    mnemotecnia: 'Un cuadrado abierto, como las ventanas ROmanas en un castillo antiguo.',
    ejemplos: [
      { palabra: 'ロボット', significado: 'robot' },
      { palabra: 'ロッカー', significado: 'casillero (locker)' },
      { palabra: 'ロマンス', significado: 'romance' },
    ]
  },
  {
    kana: 'ワ', romaji: 'wa',
    mnemotecnia: 'Una "W" elegante con un solo arco. ¡WAo! dice al verla tan simplificada.',
    ejemplos: [
      { palabra: 'ワイン', significado: 'vino (wine)' },
      { palabra: 'ワッフル', significado: 'waffle' },
      { palabra: 'ワールド', significado: 'mundo (world)' },
    ]
  },
  {
    kana: 'ヲ', romaji: 'wo',
    mnemotecnia: 'Como オ (o) con un sombrero extra. Solo se usa como partícula gramatical.',
    ejemplos: [
      { palabra: 'パンをたべる', significado: 'comer pan (ヲ como partícula)' },
      { palabra: 'みずをのむ', significado: 'beber agua (ヲ como partícula)' },
      { palabra: 'ほんをよむ', significado: 'leer un libro (ヲ como partícula)' },
    ]
  },
  {
    kana: 'ン', romaji: 'n',
    mnemotecnia: 'Un gancho hacia arriba, como una "n" que terminó de pronunciarse. ¡El último!',
    ejemplos: [
      { palabra: 'パン', significado: 'pan (del portugués)' },
      { palabra: 'レモン', significado: 'limón (lemon)' },
      { palabra: 'ペン', significado: 'bolígrafo (pen)' },
    ]
  },
];

/* ════════════════════════════════════════════════
   HELPERS
════════════════════════════════════════════════ */
function getTip(character) {
  return { mnemotecnia: character.mnemotecnia, ejemplos: character.ejemplos };
}

function getEndMessage(score) {
  const total = KATAKANA.length;
  const pct   = score / total;
  if (pct === 1)  return '¡Perfecto! Dominaste todos los caracteres. ¡Eres una estrella del katakana! 🌸';
  if (pct >= 0.8) return `¡Excelente! ${score} de ${total}. Estás muy cerca del dominio total. ¡Sigue así!`;
  if (pct >= 0.5) return `¡Buen trabajo! ${score} de ${total}. Vas por buen camino. ¡La práctica hace al maestro!`;
  if (pct >= 0.3) return `${score} de ${total}. ¡No te rindas! Cada repaso te acerca más al dominio.`;
  return `${score} de ${total}. Los comienzos son difíciles. ¡Vuelve a intentarlo y verás la diferencia!`;
}

/* ════════════════════════════════════════════════
   STATE
════════════════════════════════════════════════ */
let state = {
  mode: null,
  deck: [],
  index: 0,
  score: 0,
  timeLeft: 60,
  timerInterval: null,
};

/* ════════════════════════════════════════════════
   DOM REFS
════════════════════════════════════════════════ */
const $ = (id) => document.getElementById(id);
const views = {
  menu:    $('view-menu'),
  library: $('view-library'),
  game:    $('view-game'),
  end:     $('view-end'),
};

/* ════════════════════════════════════════════════
   VIEW ROUTING
════════════════════════════════════════════════ */
function showView(name) {
  Object.values(views).forEach(v => {
    v.classList.remove('active');
    v.classList.add('hidden');
  });
  views[name].classList.remove('hidden');
  views[name].classList.add('active');
  window.scrollTo(0, 0);
}

/* ════════════════════════════════════════════════
   FEEDBACK
════════════════════════════════════════════════ */
function showFeedback(type) {
  const overlay = $('feedback-overlay');
  const symbol  = $('feedback-symbol');
  symbol.textContent = type === 'correct' ? '✓' : '✗';
  symbol.style.color = type === 'correct' ? '#16a34a' : '#e11d48';
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('hidden'), 600);
}

function shakeElement(el) {
  el.classList.add('shake');
  el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
}

/* ════════════════════════════════════════════════
   TIMER
════════════════════════════════════════════════ */
function startTimer() {
  clearInterval(state.timerInterval);
  state.timeLeft = 60;
  updateTimer();
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimer();
    if (state.timeLeft <= 0) { clearInterval(state.timerInterval); endGame(); }
  }, 1000);
}

function updateTimer() {
  const el = $('timer-display');
  el.textContent = `${state.timeLeft}s`;
  el.classList.toggle('urgent', state.timeLeft < 10);
}

function stopTimer() { clearInterval(state.timerInterval); }

/* ════════════════════════════════════════════════
   GAME LOGIC
════════════════════════════════════════════════ */
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

function initGame(mode) {
  stopTimer();
  state.mode  = mode;
  state.deck  = shuffle(KATAKANA);
  state.index = 0;
  state.score = 0;
  $('score-display').textContent = 'Puntos: 0';

  ['mode-learn', 'mode-choice', 'mode-romaji', 'mode-draw'].forEach(id =>
    $(id).classList.add('hidden')
  );
  $('ai-tip-panel').classList.add('hidden');
  $('timer-display').style.display = mode === 'learn' ? 'none' : '';

  showView('game');
  if (mode !== 'learn') startTimer();
  renderCurrentCard();
}

function renderCurrentCard() {
  if (state.index >= state.deck.length) { endGame(); return; }
  const item = state.deck[state.index];

  $('ai-tip-panel').classList.add('hidden');
  $('btn-ask-sensei').classList.remove('hidden');

  if (state.mode === 'learn') {
    $('game-subprompt').textContent = 'Estudiando carácter';
    $('game-prompt').textContent    = item.kana;
    $('learn-romaji').textContent   = item.romaji.toUpperCase();
    $('mode-learn').classList.remove('hidden');

  } else if (state.mode === 'quiz_choice') {
    $('game-subprompt').textContent = '¿Cómo suena?';
    $('game-prompt').textContent    = item.kana;
    renderChoices(item);
    $('mode-choice').classList.remove('hidden');

  } else if (state.mode === 'quiz_romaji') {
    $('game-subprompt').textContent = 'Escribe el sonido';
    $('game-prompt').textContent    = item.kana;
    const inp = $('romaji-input');
    inp.value = '';
    $('mode-romaji').classList.remove('hidden');
    setTimeout(() => inp.focus(), 50);

  } else if (state.mode === 'quiz_draw') {
    $('game-subprompt').textContent = 'Dibuja el trazo Sakura';
    $('game-prompt').textContent    = item.romaji.toUpperCase();
    $('mode-draw').classList.remove('hidden');
    initDrawCanvas(item.kana);
  }
}

function renderChoices(correctItem) {
  const grid = $('choice-grid');
  grid.innerHTML = '';
  let choices = [correctItem.romaji];
  while (choices.length < 4) {
    const r = KATAKANA[Math.floor(Math.random() * KATAKANA.length)].romaji;
    if (!choices.includes(r)) choices.push(r);
  }
  shuffle(choices).forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = opt.toUpperCase();
    btn.addEventListener('click', () => {
      btn.classList.add(opt === correctItem.romaji ? 'correct' : 'wrong');
      handleAnswer(opt === correctItem.romaji, btn.closest('.choice-grid'));
    });
    grid.appendChild(btn);
  });
}

function handleAnswer(isCorrect, shakeTarget = null) {
  if (isCorrect) {
    state.score++;
    $('score-display').textContent = `Puntos: ${state.score}`;
    showFeedback('correct');
    setTimeout(nextCard, 700);
  } else {
    showFeedback('wrong');
    if (shakeTarget) shakeElement(shakeTarget);
  }
}

function nextCard() {
  state.index++;
  ['mode-learn', 'mode-choice', 'mode-romaji', 'mode-draw'].forEach(id =>
    $(id).classList.add('hidden')
  );
  renderCurrentCard();
}

function endGame() {
  stopTimer();
  $('end-score').textContent  = state.score;
  $('end-ai-msg').textContent = getEndMessage(state.score);
  showView('end');
}

/* ════════════════════════════════════════════════
   ROMAJI INPUT
════════════════════════════════════════════════ */
$('romaji-input').addEventListener('input', (e) => {
  if (state.mode !== 'quiz_romaji') return;
  const val = e.target.value.toLowerCase().trim();
  if (val === state.deck[state.index].romaji) {
    e.target.value = '';
    handleAnswer(true);
  }
});

$('btn-learn-next').addEventListener('click', () => nextCard());

/* ════════════════════════════════════════════════
   DRAWING CANVAS
════════════════════════════════════════════════ */
function initDrawCanvas(targetKana) {
  const canvas = $('draw-canvas');
  const ctx    = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const guide = $('draw-guide');
  guide.textContent = targetKana;
  guide.classList.add('hidden');

  const hCanvas = $('hidden-canvas');
  const hCtx    = hCanvas.getContext('2d');
  const drawHidden = () => {
    hCtx.clearRect(0, 0, hCanvas.width, hCanvas.height);
    hCtx.fillStyle    = 'black';
    hCtx.font         = `bold 200px 'Noto Sans JP', sans-serif`;
    hCtx.textAlign    = 'center';
    hCtx.textBaseline = 'middle';
    hCtx.fillText(targetKana, hCanvas.width / 2, hCanvas.height / 2);
  };
  document.fonts && document.fonts.ready
    ? document.fonts.ready.then(drawHidden)
    : setTimeout(drawHidden, 400);

  const newCanvas = canvas.cloneNode(true);
  canvas.parentNode.replaceChild(newCanvas, canvas);
  setupCanvasListeners(newCanvas);
}

function setupCanvasListeners(canvas) {
  let isDrawing = false;
  const getPos = (e) => {
    const rect  = canvas.getBoundingClientRect();
    const scaleX = canvas.width  / rect.width;
    const scaleY = canvas.height / rect.height;
    const src = e.touches ? e.touches[0] : e;
    return { x: (src.clientX - rect.left) * scaleX, y: (src.clientY - rect.top) * scaleY };
  };
  const startDraw = (e) => {
    e.preventDefault();
    const ctx = canvas.getContext('2d');
    const { x, y } = getPos(e);
    ctx.beginPath(); ctx.moveTo(x, y);
    isDrawing = true;
  };
  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing) return;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = 14; ctx.strokeStyle = '#e11d48';
    const { x, y } = getPos(e);
    ctx.lineTo(x, y); ctx.stroke();
  };
  const endDraw = () => isDrawing = false;

  canvas.addEventListener('mousedown',  startDraw);
  canvas.addEventListener('mousemove',  draw);
  canvas.addEventListener('mouseup',    endDraw);
  canvas.addEventListener('mouseleave', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove',  draw,      { passive: false });
  canvas.addEventListener('touchend',   endDraw);
}

$('btn-clear').addEventListener('click', () => {
  $('draw-canvas').getContext('2d').clearRect(0, 0, 300, 300);
});

const guideBtn = $('btn-guide');
guideBtn.addEventListener('mousedown',  () => $('draw-guide').classList.remove('hidden'));
guideBtn.addEventListener('mouseup',    () => $('draw-guide').classList.add('hidden'));
guideBtn.addEventListener('mouseleave', () => $('draw-guide').classList.add('hidden'));
guideBtn.addEventListener('touchstart', (e) => { e.preventDefault(); $('draw-guide').classList.remove('hidden'); });
guideBtn.addEventListener('touchend',   () => $('draw-guide').classList.add('hidden'));

$('btn-validate').addEventListener('click', () => {
  const canvas  = $('draw-canvas');
  const hCanvas = $('hidden-canvas');
  const userImg   = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
  const targetImg = hCanvas.getContext('2d').getImageData(0, 0, hCanvas.width, hCanvas.height).data;

  let matches = 0, totalTarget = 0, falsePositives = 0;
  for (let i = 3; i < targetImg.length; i += 4) {
    const isTarget = targetImg[i] > 50;
    const isUser   = userImg[i]   > 50;
    if (isTarget) { totalTarget++; if (isUser) matches++; }
    else if (isUser) falsePositives++;
  }
  if (totalTarget === 0) {
    console.warn('Canvas oculto vacío — fuente no cargada');
    showFeedback('wrong'); shakeElement($('mode-draw')); return;
  }
  const accuracy    = (matches / totalTarget) * 100;
  const cleanFactor = falsePositives / totalTarget;
  if (accuracy > 25 && cleanFactor < 4.0) {
    handleAnswer(true);
  } else {
    showFeedback('wrong'); shakeElement($('mode-draw'));
  }
});

/* ════════════════════════════════════════════════
   TIP PANEL — instantáneo, sin API
════════════════════════════════════════════════ */
$('btn-ask-sensei').addEventListener('click', () => {
  const item = state.deck[state.index];
  const tip  = getTip(item);

  $('btn-ask-sensei').classList.add('hidden');
  $('tip-mnemonic-text').textContent = tip.mnemotecnia;

  const exDiv = $('tip-examples');
  exDiv.innerHTML = '';
  tip.ejemplos.forEach(ex => {
    const el = document.createElement('div');
    el.className = 'tip-example';
    el.innerHTML = `<strong>${ex.palabra}</strong><span>${ex.significado}</span>`;
    exDiv.appendChild(el);
  });
  $('ai-tip-panel').classList.remove('hidden');
});

/* ════════════════════════════════════════════════
   LIBRARY
════════════════════════════════════════════════ */
function renderLibrary() {
  const grid = $('library-grid');
  grid.innerHTML = '';
  KATAKANA.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.className = 'lib-card';
    btn.innerHTML = `<span class="lib-kana">${item.kana}</span><span class="lib-romaji">${item.romaji}</span>`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lib-card').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const tip = getTip(item);
      $('detail-kana').textContent    = item.kana;
      $('detail-romaji').textContent  = item.romaji.toUpperCase();
      $('detail-mnemonic').textContent = `"${tip.mnemotecnia}"`;
      const exDiv = $('detail-examples');
      exDiv.innerHTML = '';
      tip.ejemplos.forEach(ex => {
        const el = document.createElement('div');
        el.className = 'detail-example';
        el.innerHTML = `<strong>${ex.palabra}</strong><span>${ex.significado}</span>`;
        exDiv.appendChild(el);
      });
      $('library-loading').classList.add('hidden');
      $('library-detail').classList.remove('hidden');
    });
    grid.appendChild(btn);
  });
}

/* ════════════════════════════════════════════════
   NAVIGATION
════════════════════════════════════════════════ */
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('click', () => {
    const mode = card.dataset.mode;
    if (mode === 'library') { renderLibrary(); showView('library'); }
    else initGame(mode);
  });
});

document.querySelectorAll('.btn-back').forEach(btn => {
  btn.addEventListener('click', () => { stopTimer(); showView(btn.dataset.target); });
});

document.querySelector('#view-end .btn-primary').addEventListener('click', () => showView('menu'));

/* ════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════ */
showView('menu');
