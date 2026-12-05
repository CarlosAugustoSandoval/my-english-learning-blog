// ---------- Audio: si todavía no está el archivo, se avisa en vez de mostrar un reproductor roto ----------
const audio = document.getElementById('presentation-audio');
const audioMissing = document.querySelector('.audio-missing');
if (audio && audioMissing) {
  audio.addEventListener('error', () => {
    audio.hidden = true;
    audioMissing.hidden = false;
  });
}

// ---------- Colores de gramática ----------
const body = document.body;
const toggle = document.getElementById('toggle-colors');
const chips = [...document.querySelectorAll('.chip')];

function setColors(on) {
  body.classList.toggle('colors-on', on);
  toggle.setAttribute('aria-pressed', String(on));
  toggle.textContent = on ? '🎨 Hide grammar colors' : '🎨 Show grammar colors';
  if (on) {
    // Al encender los colores se abren los textos originales, para verlos marcados.
    document.querySelectorAll('details.original').forEach(d => { d.open = true; });
  } else {
    setFocus(null);
  }
}

function setFocus(structure) {
  if (structure) body.dataset.focus = structure;
  else delete body.dataset.focus;
  chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.g === structure)));
}

toggle.addEventListener('click', () => setColors(!body.classList.contains('colors-on')));

chips.forEach(chip => {
  chip.setAttribute('aria-pressed', 'false');
  chip.addEventListener('click', () => {
    if (!body.classList.contains('colors-on')) setColors(true);
    setFocus(body.dataset.focus === chip.dataset.g ? null : chip.dataset.g);
  });
});

// ---------- Juego de gramática ----------
const OPTIONS = [
  { g: 'be', label: 'TO BE' },
  { g: 'present', label: 'Simple Present' },
  { g: 'past', label: 'Simple Past' },
  { g: 'future', label: 'Future WILL' },
  { g: 'can', label: 'CAN' },
  { g: 'imperative', label: 'Imperative' },
];

const QUESTIONS = [
  { sentence: 'I saw your job offer on the internet.', answer: 'past' },
  { sentence: 'I am a fast learner.', answer: 'be' },
  { sentence: 'As a graduate, you can work in public or private companies.', answer: 'can' },
  { sentence: 'In the future, I will finish my studies.', answer: 'future' },
  { sentence: 'I study Software Analysis and Development.', answer: 'present' },
  { sentence: 'Check your email for the next steps.', answer: 'imperative' },
  { sentence: 'We ate at different restaurants.', answer: 'past' },
  { sentence: 'It was a wonderful trip.', answer: 'be' },
];

const game = document.querySelector('.game');
const progress = game.querySelector('.game-progress');
const sentence = game.querySelector('.game-sentence');
const optionsBox = game.querySelector('.game-options');
const feedback = game.querySelector('.game-feedback');
const next = game.querySelector('.game-next');

let index = 0;
let score = 0;

function labelOf(g) {
  return OPTIONS.find(o => o.g === g).label;
}

function showQuestion() {
  const q = QUESTIONS[index];
  progress.textContent = `Sentence ${index + 1} of ${QUESTIONS.length} · Score: ${score}`;
  sentence.textContent = `“${q.sentence}”`;
  feedback.textContent = '';
  next.hidden = true;
  optionsBox.replaceChildren(...OPTIONS.map(o => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'option';
    b.dataset.g = o.g;
    b.textContent = o.label;
    b.addEventListener('click', () => answer(o.g, b));
    return b;
  }));
}

function answer(choice, button) {
  const q = QUESTIONS[index];
  const right = choice === q.answer;
  if (right) score++;
  optionsBox.querySelectorAll('.option').forEach(b => {
    b.disabled = true;
    if (b.dataset.g === q.answer) b.classList.add('correct');
  });
  if (!right) button.classList.add('wrong');
  feedback.textContent = right ? '✅ Great job!' : `❌ It is ${labelOf(q.answer)}.`;
  progress.textContent = `Sentence ${index + 1} of ${QUESTIONS.length} · Score: ${score}`;
  next.textContent = index + 1 < QUESTIONS.length ? 'Next ➜' : 'See my score ➜';
  next.hidden = false;
  next.focus();
}

let finished = false;

next.addEventListener('click', () => {
  if (finished) {
    finished = false;
    index = 0;
    score = 0;
    showQuestion();
    return;
  }
  index++;
  if (index < QUESTIONS.length) {
    showQuestion();
    return;
  }
  finished = true;
  progress.textContent = 'Game over!';
  sentence.textContent = `You got ${score} of ${QUESTIONS.length} 🎉`;
  optionsBox.replaceChildren();
  feedback.textContent = score === QUESTIONS.length ? 'Perfect! You know my grammar very well.' : 'Good try! Play again to improve.';
  next.textContent = 'Play again ↺';
});

showQuestion();

// ---------- Aparición suave al bajar ----------
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  revealItems.forEach(el => io.observe(el));
} else {
  revealItems.forEach(el => el.classList.add('visible'));
}
