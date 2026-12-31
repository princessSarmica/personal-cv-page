// Little hearts and stars: a small pop where you click or tap, and bigger
// ones that road.js asks for with a "pop" event ({ x, y, count } on the page).

const HEART = 'M0 -5C-4 -14 -17 -12 -15 -1C-14 7 -5 11 0 16C5 11 14 7 15 -1C17 -12 4 -14 0 -5Z';
const STAR = 'M0 -16Q3 -3 16 0Q3 3 0 16Q-3 3 -16 0Q-3 -3 0 -16Z';
const COLORS = ['#ff7fba', '#b68cf5', '#ffffff', '#ffb3d5', '#8fd0f2', '#ffd98a'];
const CALM = matchMedia('(prefers-reduced-motion: reduce)');

// Everything flies inside this layer, which cuts it off at the page's edges.
const layer = document.createElement('div');
layer.className = 'confetti';
layer.setAttribute('aria-hidden', 'true');
(document.querySelector('.world') ?? document.body).append(layer);

function add(html: string, x: number, y: number, frames: Keyframe[], duration: number) {
  layer.insertAdjacentHTML('beforeend', html);
  const el = layer.lastElementChild as HTMLElement;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.animate(frames, { duration, easing: 'ease-out', fill: 'forwards' }).onfinish = () => el.remove();
}

function pop(x: number, y: number, count: number, size: number) {
  const start = Math.random() * Math.PI * 2;
  for (let n = 0; n < count; n++) {
    const a = start + (n / count) * Math.PI * 2;
    const far = (90 + Math.random() * 90) * size;
    const turn = Math.random() * 80 - 40;
    const dx = Math.cos(a) * far;
    const dy = Math.sin(a) * far;
    add(
      `<svg viewBox="-19 -19 38 38"><path d="${n % 3 ? HEART : STAR}" fill="${COLORS[n % COLORS.length]}"/></svg>`,
      x,
      y,
      [
        { transform: `scale(${0.4 * size})` },
        { transform: `translate(${dx}px, ${dy - 40 * size}px) rotate(${turn}deg) scale(${0.45 + 0.75 * size})`, offset: 0.5 },
        { transform: `translate(${dx * 1.2}px, ${dy + 90 * size}px) rotate(${turn * 2}deg) scale(0)` },
      ],
      (1000 + Math.random() * 400) * (0.4 + 0.6 * size),
    );
  }
}

document.addEventListener('pop', (e) => {
  const { x, y, count } = (e as CustomEvent).detail;
  if (!CALM.matches) pop(x, y, count, 1);
});

// Compares where the press starts and ends, so scrolling with a finger and
// selecting text do not count. Not "click", because iPhones only send that
// for links and buttons.
let press: PointerEvent | null = null;
addEventListener('pointerdown', (e) => {
  press = e.isPrimary && e.button === 0 ? e : null;
});
addEventListener('pointercancel', () => {
  press = null;
});
addEventListener('pointerup', (e) => {
  const from = press;
  press = null;
  if (!from || CALM.matches || Math.hypot(e.clientX - from.clientX, e.clientY - from.clientY) > 10) return;
  // The face has a bigger one of its own.
  if ((e.target as Element).closest?.('.buddy')) return;
  const page = layer.getBoundingClientRect();
  const x = e.clientX - page.left;
  const y = e.clientY - page.top;
  add('<i></i>', x, y, [{ transform: 'scale(0.2)' }, { transform: 'scale(1)', opacity: 0 }], 450);
  pop(x, y, 6, 0.4);
});
