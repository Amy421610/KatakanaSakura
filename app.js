/* ════════════════════════════════════════════════
   KATAKANA DATA
════════════════════════════════════════════════ */
const KATAKANA = [
  { kana: 'ア', romaji: 'a' },   { kana: 'イ', romaji: 'i' },   { kana: 'ウ', romaji: 'u' },
  { kana: 'エ', romaji: 'e' },   { kana: 'オ', romaji: 'o' },
  { kana: 'カ', romaji: 'ka' },  { kana: 'キ', romaji: 'ki' },  { kana: 'ク', romaji: 'ku' },
  { kana: 'ケ', romaji: 'ke' },  { kana: 'コ', romaji: 'ko' },
  { kana: 'サ', romaji: 'sa' },  { kana: 'シ', romaji: 'shi' }, { kana: 'ス', romaji: 'su' },
  { kana: 'セ', romaji: 'se' },  { kana: 'ソ', romaji: 'so' },
  { kana: 'タ', romaji: 'ta' },  { kana: 'チ', romaji: 'chi' }, { kana: 'ツ', romaji: 'tsu' },
  { kana: 'テ', romaji: 'te' },  { kana: 'ト', romaji: 'to' },
  { kana: 'ナ', romaji: 'na' },  { kana: 'ニ', romaji: 'ni' },  { kana: 'ヌ', romaji: 'nu' },
  { kana: 'ネ', romaji: 'ne' },  { kana: 'ノ', romaji: 'no' },
  { kana: 'ハ', romaji: 'ha' },  { kana: 'ヒ', romaji: 'hi' },  { kana: 'フ', romaji: 'fu' },
  { kana: 'ヘ', romaji: 'he' },  { kana: 'ホ', romaji: 'ho' },
  { kana: 'マ', romaji: 'ma' },  { kana: 'ミ', romaji: 'mi' },  { kana: 'ム', romaji: 'mu' },
  { kana: 'メ', romaji: 'me' },  { kana: 'モ', romaji: 'mo' },
  { kana: 'ヤ', romaji: 'ya' },  { kana: 'ユ', romaji: 'yu' },  { kana: 'ヨ', romaji: 'yo' },
  { kana: 'ラ', romaji: 'ra' },  { kana: 'リ', romaji: 'ri' },  { kana: 'ル', romaji: 'ru' },
  { kana: 'レ', romaji: 're' },  { kana: 'ロ', romaji: 'ro' },
  { kana: 'ワ', romaji: 'wa' },  { kana: 'ヲ', romaji: 'wo' },  { kana: 'ン', romaji: 'n' }
];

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
  apiKey: '',
  aiEnabled: false,
  isDrawing: false,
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
   API KEY MANAGEMENT
════════════════════════════════════════════════ */
function loadApiKey() {
  const stored = localStorage.getItem('sakura_api_key');
  if (stored) {
    state.apiKey = stored;
    state.aiEnabled = true;
  }
}

function showApiModal() {
  $('api-modal').classList.remove('hidden');
  $('api-key-input').value = state.apiKey || '';
  $('api-key-input').focus();
}

function hideApiModal() {
  $('api-modal').classList.add('hidden');
}

$('api-key-save').addEventListener('click', () => {
  const key = $('api-key-input').value.trim();
  if (key) {
    state.apiKey = key;
    state.aiEnabled = true;
    localStorage.setItem('sakura_api_key', key);
  }
  hideApiModal();
});

$('api-key-skip').addEventListener('click', () => {
  state.aiEnabled = false;
  hideApiModal();
});

$('btn-api-settings').addEventListener('click', showApiModal);

/* ════════════════════════════════════════════════
   CLAUDE API
════════════════════════════════════════════════ */
async function callClaude(userPrompt, systemPrompt = '') {
  if (!state.aiEnabled || !state.apiKey) return null;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': state.apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    const data = await res.json();
    if (data.error) { console.error('Claude error:', data.error); return null; }

    const text = data.content[0].text.trim();
    const clean = text.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch (err) {
    console.error('Claude API error:', err);
    return null;
  }
}

async function getAiTip(character) {
  const prompt = `Proporciona una mnemotecnia creativa y 3 palabras de ejemplo en Katakana para el carácter "${character.kana}" (${character.romaji}).

Responde SOLO con JSON válido, sin texto adicional, en este formato exacto:
{"mnemotecnia": "string", "ejemplos": [{"palabra": "string", "significado": "string"}, {"palabra": "string", "significado": "string"}, {"palabra": "string", "significado": "string"}]}`;

  const system = 'Eres Sakura Sensei, experta en enseñanza de japonés. Tono dulce y motivador. Responde SIEMPRE solo con JSON puro, sin markdown ni texto extra.';
  return await callClaude(prompt, system);
}

async function getAiEndMessage(finalScore) {
  const prompt = `El estudiante terminó su práctica con ${finalScore} puntos de ${KATAKANA.length} posibles. Genera un mensaje corto de aliento en español.

Responde SOLO con JSON válido:
{"mensaje": "string"}`;

  const data = await callClaude(prompt, 'Eres Sakura Sensei. Responde SIEMPRE solo con JSON puro, sin markdown ni texto extra.');
  return data ? data.mensaje : null;
}

/* ════════════════════════════════════════════════
   FEEDBACK
════════════════════════════════════════════════ */
function showFeedback(type) {
  const overlay = $('feedback-overlay');
  const symbol = $('feedback-symbol');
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
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      endGame();
    }
  }, 1000);
}

function updateTimer() {
  const el = $('timer-display');
  el.textContent = `${state.timeLeft}s`;
  el.classList.toggle('urgent', state.timeLeft < 10);
}

function stopTimer() {
  clearInterval(state.timerInterval);
}

/* ════════════════════════════════════════════════
   GAME LOGIC
════════════════════════════════════════════════ */
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function initGame(mode) {
  stopTimer();
  state.mode = mode;
  state.deck = shuffle(KATAKANA);
  state.index = 0;
  state.score = 0;
  $('score-display').textContent = 'Puntos: 0';

  // Hide all mode panels
  ['mode-learn', 'mode-choice', 'mode-romaji', 'mode-draw'].forEach(id => {
    $(id).classList.add('hidden');
  });

  // Hide AI section
  $('btn-ask-sensei').classList.add('hidden');
  $('ai-tip-panel').classList.add('hidden');
  $('ai-loading-game').classList.add('hidden');

  // Timer visibility
  $('timer-display').style.display = mode === 'learn' ? 'none' : '';

  showView('game');

  if (mode !== 'learn') startTimer();
  renderCurrentCard();
}

function renderCurrentCard() {
  if (state.index >= state.deck.length) { endGame(); return; }

  const item = state.deck[state.index];

  // Reset AI panel
  $('ai-tip-panel').classList.add('hidden');
  $('ai-loading-game').classList.add('hidden');
  if (state.aiEnabled) {
    $('btn-ask-sensei').classList.remove('hidden');
  } else {
    $('btn-ask-sensei').classList.add('hidden');
  }

  if (state.mode === 'learn') {
    $('game-subprompt').textContent = 'Estudiando carácter';
    $('game-prompt').textContent = item.kana;
    $('learn-romaji').textContent = item.romaji.toUpperCase();
    $('mode-learn').classList.remove('hidden');

  } else if (state.mode === 'quiz_choice') {
    $('game-subprompt').textContent = '¿Cómo suena?';
    $('game-prompt').textContent = item.kana;
    renderChoices(item);
    $('mode-choice').classList.remove('hidden');

  } else if (state.mode === 'quiz_romaji') {
    $('game-subprompt').textContent = 'Escribe el sonido';
    $('game-prompt').textContent = item.kana;
    const inp = $('romaji-input');
    inp.value = '';
    $('mode-romaji').classList.remove('hidden');
    setTimeout(() => inp.focus(), 50);

  } else if (state.mode === 'quiz_draw') {
    $('game-subprompt').textContent = 'Dibuja el trazo Sakura';
    $('game-prompt').textContent = item.romaji.toUpperCase();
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
  choices = shuffle(choices);

  choices.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = opt.toUpperCase();
    btn.addEventListener('click', () => {
      const isCorrect = opt === correctItem.romaji;
      btn.classList.add(isCorrect ? 'correct' : 'wrong');
      handleAnswer(isCorrect, btn.closest('.choice-grid'));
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
  if (state.index >= state.deck.length) {
    endGame();
  } else {
    // Clear panels before rendering next
    ['mode-learn', 'mode-choice', 'mode-romaji', 'mode-draw'].forEach(id => {
      $(id).classList.add('hidden');
    });
    renderCurrentCard();
  }
}

async function endGame() {
  stopTimer();
  $('end-score').textContent = state.score;
  $('end-ai-msg').innerHTML = '<div class="spinner"></div>';
  showView('end');

  if (state.aiEnabled) {
    const msg = await getAiEndMessage(state.score);
    $('end-ai-msg').textContent = msg ? `"${msg}"` : `¡${state.score} puntos! Sigue practicando con Sakura Sensei. 🌸`;
  } else {
    $('end-ai-msg').textContent = `¡Excelente sesión! Obtuviste ${state.score} puntos.`;
  }
}

/* ════════════════════════════════════════════════
   ROMAJI INPUT HANDLER
════════════════════════════════════════════════ */
$('romaji-input').addEventListener('input', (e) => {
  if (state.mode !== 'quiz_romaji') return;
  const val = e.target.value.toLowerCase().trim();
  const correct = state.deck[state.index].romaji;
  if (val === correct) {
    e.target.value = '';
    handleAnswer(true);
  }
});

/* ════════════════════════════════════════════════
   LEARN NEXT BUTTON
════════════════════════════════════════════════ */
$('btn-learn-next').addEventListener('click', () => nextCard());

/* ════════════════════════════════════════════════
   DRAWING CANVAS
════════════════════════════════════════════════ */
function initDrawCanvas(targetKana) {
  const canvas = $('draw-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#e11d48';

  // Update guide
  const guide = $('draw-guide');
  guide.textContent = targetKana;
  guide.classList.add('hidden');

  // Draw target on hidden canvas (wait for font)
  const hCanvas = $('hidden-canvas');
  const hCtx = hCanvas.getContext('2d');

  const drawHidden = () => {
    hCtx.clearRect(0, 0, hCanvas.width, hCanvas.height);
    hCtx.fillStyle = 'black';
    hCtx.font = `bold 200px 'Noto Sans JP', sans-serif`;
    hCtx.textAlign = 'center';
    hCtx.textBaseline = 'middle';
    hCtx.fillText(targetKana, hCanvas.width / 2, hCanvas.height / 2);
  };

  // Wait for fonts to load before drawing
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(drawHidden);
  } else {
    setTimeout(drawHidden, 400);
  }

  // Remove old listeners to avoid stacking
  const newCanvas = canvas.cloneNode(true);
  canvas.parentNode.replaceChild(newCanvas, canvas);

  setupCanvasListeners(newCanvas);
}

function setupCanvasListeners(canvas) {
  let isDrawing = false;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if (e.touches && e.touches[0]) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    const ctx = canvas.getContext('2d');
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawing = true;
  };

  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing) return;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#e11d48';
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => { isDrawing = false; };

  canvas.addEventListener('mousedown',  startDraw);
  canvas.addEventListener('mousemove',  draw);
  canvas.addEventListener('mouseup',    endDraw);
  canvas.addEventListener('mouseleave', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove',  draw,      { passive: false });
  canvas.addEventListener('touchend',   endDraw);
}

// Clear button
$('btn-clear').addEventListener('click', () => {
  const canvas = $('draw-canvas');
  canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
});

// Guide button (hold to show)
const guideBtn = $('btn-guide');
guideBtn.addEventListener('mousedown',  () => $('draw-guide').classList.remove('hidden'));
guideBtn.addEventListener('mouseup',    () => $('draw-guide').classList.add('hidden'));
guideBtn.addEventListener('mouseleave', () => $('draw-guide').classList.add('hidden'));
guideBtn.addEventListener('touchstart', (e) => { e.preventDefault(); $('draw-guide').classList.remove('hidden'); });
guideBtn.addEventListener('touchend',   () => $('draw-guide').classList.add('hidden'));

// Validate button
$('btn-validate').addEventListener('click', () => {
  const canvas = $('draw-canvas');
  const hCanvas = $('hidden-canvas');
  const userImg    = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
  const targetImg  = hCanvas.getContext('2d').getImageData(0, 0, hCanvas.width, hCanvas.height).data;

  let matches = 0, totalTarget = 0, falsePositives = 0;

  for (let i = 3; i < targetImg.length; i += 4) {
    const isTarget = targetImg[i] > 50;
    const isUser   = userImg[i] > 50;
    if (isTarget) {
      totalTarget++;
      if (isUser) matches++;
    } else if (isUser) {
      falsePositives++;
    }
  }

  // Guard against empty hidden canvas (font not loaded yet)
  if (totalTarget === 0) {
    console.warn('Canvas oculto vacío — la fuente aún no ha cargado');
    showFeedback('wrong');
    shakeElement($('mode-draw'));
    return;
  }

  const accuracy   = (matches / totalTarget) * 100;
  const cleanFactor = falsePositives / totalTarget;

  // Tolerant thresholds for hand-drawn strokes
  if (accuracy > 25 && cleanFactor < 4.0) {
    handleAnswer(true);
  } else {
    showFeedback('wrong');
    shakeElement($('mode-draw'));
  }
});

/* ════════════════════════════════════════════════
   AI SENSEI (in-game)
════════════════════════════════════════════════ */
$('btn-ask-sensei').addEventListener('click', async () => {
  $('btn-ask-sensei').classList.add('hidden');
  $('ai-loading-game').classList.remove('hidden');

  const item = state.deck[state.index];
  const tip = await getAiTip(item);

  $('ai-loading-game').classList.add('hidden');

  if (!tip) {
    $('btn-ask-sensei').classList.remove('hidden');
    return;
  }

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
    btn.dataset.index = i;
    btn.innerHTML = `<span class="lib-kana">${item.kana}</span><span class="lib-romaji">${item.romaji}</span>`;
    btn.addEventListener('click', () => selectLibraryCard(i, btn));
    grid.appendChild(btn);
  });
}

async function selectLibraryCard(index, btn) {
  // Toggle active
  document.querySelectorAll('.lib-card').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');

  $('library-detail').classList.add('hidden');
  $('library-loading').classList.remove('hidden');

  const item = KATAKANA[index];

  if (!state.aiEnabled) {
    $('library-loading').classList.add('hidden');
    showStaticDetail(item);
    return;
  }

  const tip = await getAiTip(item);
  $('library-loading').classList.add('hidden');

  if (!tip) {
    showStaticDetail(item);
    return;
  }

  $('detail-kana').textContent = item.kana;
  $('detail-romaji').textContent = item.romaji.toUpperCase();
  $('detail-mnemonic').textContent = `"${tip.mnemotecnia}"`;

  const exDiv = $('detail-examples');
  exDiv.innerHTML = '';
  tip.ejemplos.forEach(ex => {
    const el = document.createElement('div');
    el.className = 'detail-example';
    el.innerHTML = `<strong>${ex.palabra}</strong><span>${ex.significado}</span>`;
    exDiv.appendChild(el);
  });

  $('library-detail').classList.remove('hidden');
}

function showStaticDetail(item) {
  $('detail-kana').textContent = item.kana;
  $('detail-romaji').textContent = item.romaji.toUpperCase();
  $('detail-mnemonic').textContent = 'Conecta tu API Key de Anthropic para obtener mnemotecnias y ejemplos con IA.';
  $('detail-examples').innerHTML = '';
  $('library-detail').classList.remove('hidden');
}

/* ════════════════════════════════════════════════
   NAVIGATION
════════════════════════════════════════════════ */
// Menu cards
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('click', () => {
    const mode = card.dataset.mode;
    if (mode === 'library') {
      renderLibrary();
      showView('library');
    } else {
      initGame(mode);
    }
  });
});

// Back buttons
document.querySelectorAll('.btn-back').forEach(btn => {
  btn.addEventListener('click', () => {
    stopTimer();
    showView(btn.dataset.target);
  });
});

// End screen back
document.querySelector('#view-end .btn-primary').addEventListener('click', () => {
  showView('menu');
});

/* ════════════════════════════════════════════════
   INIT
════════════════════════════════════════════════ */
loadApiKey();

if (!state.aiEnabled) {
  // Show API modal on first visit
  const hasVisited = localStorage.getItem('sakura_visited');
  if (!hasVisited) {
    localStorage.setItem('sakura_visited', '1');
    setTimeout(showApiModal, 500);
  }
}

showView('menu');
