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
