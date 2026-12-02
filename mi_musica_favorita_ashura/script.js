const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuBtn.textContent = nav.classList.contains('open') ? '✕' : '☰';
});

document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.textContent = '☰';
  });
});

const phrases = [
  'Que nunca te falte ritmo para seguir tu propio camino. 🔥',
  'Dale play a lo que te hace sentir. 🎤',
  'Una buena rima puede contar una gran historia.',
  'Tu música también expresa quién eres. ♫'
];

document.getElementById('vibeBtn').addEventListener('click', () => {
  const phrase = phrases[Math.floor(Math.random() * phrases.length)];
  document.getElementById('vibeMessage').textContent = phrase;
});


