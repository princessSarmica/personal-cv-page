// Draws the road through the stops and rolls the face along it.
//
// The road is measured from the real page: it runs straight past each
// stop's content and crosses over in the gap between two stops. It is
// rebuilt when the page changes size.

const WIDE = matchMedia('(min-width: 900px)');
const CALM = matchMedia('(prefers-reduced-motion: reduce)');
const FINE = matchMedia('(hover: hover) and (pointer: fine)');

const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function startRoad() {
  const world = $('.world');
  const wheel = $('.wheel');
  const clouds = $('.clouds');
  const goal = $('.goal');
  const buddy = $<HTMLButtonElement>('.buddy');
  const body = $<SVGGElement>('.buddy .body');
  const ring = $<SVGGElement>('.buddy .ring');
  const ringParts = [...ring.children];
  const eyes = $<SVGGElement>('.buddy .eyes');
  const trail = $<SVGPathElement>('.trail');
  const roadPaths = [...document.querySelectorAll<SVGPathElement>('.road path')];
  const stops = [...document.querySelectorAll<HTMLElement>('.stop')];
  const headings = stops.map((s) => s.querySelector<HTMLElement>('h2')!);
  const chips = [...document.querySelectorAll<HTMLElement>('.chip')];

  const HEART = 'M0 -5C-4 -14 -17 -12 -15 -1C-14 7 -5 11 0 16C5 11 14 7 15 -1C17 -12 4 -14 0 -5Z';
  const hearts = $<SVGGElement>('.road .hearts');
  let heartSpots: number[] = [];

  let length = 0;
  let table: number[] = []; // height on the page at every STEP of road
  const STEP = 12;
  let tops: number[] = [];
  let chipSpots: { x: number; y: number; moved: boolean }[] = [];
  let startY = 0;
  let hubScale = 1;
  let rideScale = 0.5;

  let along = 0; // how far down the road the face is
  let lean = 0;
  let current = -1;
  let lookTarget: Element | null = null;
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;

  // Position on the page, ignoring transforms that move with the pointer.
  function box(el: HTMLElement) {
    let x = 0;
    let y = 0;
    for (let e: HTMLElement | null = el; e && e !== world; e = e.offsetParent as HTMLElement | null) {
      x += e.offsetLeft;
      y += e.offsetTop;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }

  function build() {
    const wide = WIDE.matches;
    const w = world.clientWidth;
    const hub = box(wheel);
    const end = box(goal);
    const start = { x: hub.x + hub.w / 2, y: hub.y + hub.h / 2 };
    startY = start.y;
    hubScale = (hub.w * (160 / 600)) / 200;
    rideScale = wide ? 0.6 : 0.3;
    world.style.setProperty('--road', wide ? '78px' : '30px');

    let d = `M${start.x} ${start.y}`;
    let at = start;
    // Leaves and arrives heading straight down, so the face never
    // has to go back up.
    const curve = (x: number, y: number) => {
      const bend = (y - at.y) * 0.62;
      d += `C${at.x} ${at.y + bend} ${x} ${y - bend} ${x} ${y}`;
      at = { x, y };
    };

    stops.forEach((stop, i) => {
      const s = box(stop);
      const c = box(stop.querySelector<HTMLElement>('.content')!);
      const lane = wide ? w * (i % 2 ? 0.31 : 0.69) : 36;
      if (wide) {
        if (i > 0 || Math.abs(lane - at.x) > 2) curve(lane, c.y + 10);
      } else {
        curve(Math.min(w * 0.4, 300), s.y + 50);
        curve(lane, c.y + 30);
      }
      const bottom = c.y + c.h;
      const sway = wide ? 16 : 5;
      const bends = Math.max(1, Math.round(c.h / 380));
      for (let n = 1; n <= bends; n++) {
        curve(n === bends ? lane : lane + (n % 2 ? sway : -sway), mix(c.y + 30, bottom, n / bends));
      }
    });
    curve(end.x + end.w / 2, end.y + end.h / 2);

    for (const p of roadPaths) p.setAttribute('d', d);
    length = trail.getTotalLength();
    table = [];
    for (let l = 0; l < length; l += STEP) table.push(trail.getPointAtLength(l).y);
    table.push(at.y);
    tops = stops.map((s) => box(s).y);
    chipSpots = chips.map((c) => {
      const b = box(c);
      return { x: b.x + b.w / 2, y: b.y + b.h / 2, moved: false };
    });
    const count = Math.round(length / (wide ? 330 : 260));
    const first = hub.h / 2 + 90;
    heartSpots = Array.from({ length: count }, (_, n) => mix(first, length - 60, n / count));
    hearts.replaceChildren(
      ...heartSpots.map((l) => {
        const spot = trail.getPointAtLength(l);
        // Placed by the group, so the heart can grow without moving.
        const place = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const heart = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        heart.setAttribute('d', HEART);
        place.append(heart);
        place.setAttribute('transform', `translate(${spot.x} ${spot.y}) scale(${wide ? 1.15 : 0.62})`);
        return place;
      }),
    );
    trail.style.strokeDasharray = `${length} ${length}`;
    buddy.style.visibility = 'visible';
  }

  // Road length at a height on the page.
  function lengthAt(y: number) {
    let lo = 0;
    let hi = table.length - 1;
    if (y <= table[0]) return 0;
    if (y >= table[hi]) return length;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (table[mid] <= y) lo = mid;
      else hi = mid;
    }
    return Math.min(length, (lo + (y - table[lo]) / (table[hi] - table[lo] || 1)) * STEP);
  }

  function destination() {
    const room = document.documentElement.scrollHeight - innerHeight;
    if (scrollY >= room - 2) return length;
    // Starts in the middle of the round map, then keeps to mid-screen.
    const focus = mix(startY, innerHeight * 0.52, clamp(scrollY / (innerHeight * 0.7), 0, 1));
    return lengthAt(scrollY + focus);
  }

  function hop() {
    body.classList.remove('hop');
    void buddy.offsetWidth; // restarts the animation
    body.classList.add('hop');
  }

  function arrive(i: number) {
    if (i === current) return;
    current = i;
    stops.forEach((s, n) => s.classList.toggle('here', n === i));
    ringParts.forEach((p, n) => p.classList.toggle('been', n <= i));
    if (i >= 0) {
      hop();
      burst(6);
    }
  }

  function look(x: number, y: number) {
    let tx = x;
    let ty = y + 200;
    if (lookTarget?.isConnected) {
      const r = lookTarget.getBoundingClientRect();
      const w = world.getBoundingClientRect();
      tx = r.left + r.width / 2 - w.left;
      ty = r.top + r.height / 2 - w.top;
    } else if (current < 0 && pointer) {
      tx = pointer.x;
      ty = pointer.y + scrollY;
    } else if (current >= 0 && along < length - 5) {
      const h = box(headings[current]);
      tx = h.x + h.w / 2;
      ty = h.y + h.h / 2;
    }
    const far = Math.hypot(tx - x, ty - y) || 1;
    const reach = Math.min(10, far / 8);
    eyes.style.setProperty('--look-x', `${(((tx - x) / far) * reach).toFixed(1)}px`);
    eyes.style.setProperty('--look-y', `${(((ty - y) / far) * reach).toFixed(1)}px`);
  }

  // Skill chips shuffle out of the pointer's way.
  function shuffle() {
    chips.forEach((chip, i) => {
      const spot = chipSpots[i];
      let x = 0;
      let y = 0;
      if (pointer && FINE.matches && !CALM.matches) {
        const dx = spot.x - pointer.x;
        const dy = spot.y - (pointer.y + scrollY);
        const far = Math.hypot(dx, dy) || 1;
        // The chip you point at stays put, so its links stay clickable.
        if (far < 150 && !chip.matches(':hover')) {
          const push = (1 - far / 150) * 16;
          x = (dx / far) * push;
          y = (dy / far) * push;
        }
      }
      if (x || y || spot.moved) {
        chip.style.translate = x || y ? `${x.toFixed(1)}px ${y.toFixed(1)}px` : '';
        spot.moved = Boolean(x || y);
      }
    });
  }

  function tick() {
    frame = 0;
    const target = destination();
    const before = trail.getPointAtLength(along);
    along = CALM.matches || Math.abs(target - along) < 0.4 ? target : mix(along, target, 0.13);
    const p = trail.getPointAtLength(along);

    const wanted = CALM.matches ? 0 : clamp((p.x - before.x) * 1.1, -20, 20);
    lean = Math.abs(wanted - lean) < 0.05 ? wanted : mix(lean, wanted, 0.2);

    const scale = mix(hubScale, rideScale, clamp((p.y - startY) / 420, 0, 1));
    buddy.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${lean.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    if (!CALM.matches) ring.style.transform = `rotate(${((along / (100 * rideScale)) * 57.3).toFixed(1)}deg)`;
    trail.style.strokeDashoffset = `${length - along}`;

    heartSpots.forEach((l, n) => hearts.children[n].firstElementChild!.classList.toggle('got', along >= l));

    let i = -1;
    tops.forEach((top, n) => {
      if (p.y >= top) i = n;
    });
    arrive(i);
    look(p.x, p.y);
    shuffle();
    if (!CALM.matches) clouds.style.setProperty('--down', `${Math.min(scrollY, innerHeight * 1.5)}px`);

    if (along !== target || lean !== wanted) wake();
  }

  function wake() {
    frame ||= requestAnimationFrame(tick);
  }

  function burst(count: number) {
    if (CALM.matches) return;
    const STAR = 'M0 -16Q3 -3 16 0Q3 3 0 16Q-3 3 -16 0Q-3 -3 0 -16Z';
    const p = trail.getPointAtLength(along);
    const colors = ['#ff7fba', '#b68cf5', '#ffffff', '#ffb3d5', '#8fd0f2', '#ffd98a'];
    for (let n = 0; n < count; n++) {
      const bit = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      bit.setAttribute('class', 'confetti');
      bit.setAttribute('viewBox', '-17 -17 34 34');
      bit.setAttribute('aria-hidden', 'true');
      const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      shape.setAttribute('d', n % 3 ? HEART : STAR);
      shape.setAttribute('fill', colors[n % colors.length]);
      bit.append(shape);
      bit.style.left = `${p.x}px`;
      bit.style.top = `${p.y}px`;
      world.append(bit);
      const a = (n / count) * Math.PI * 2;
      const far = 90 + Math.random() * 90;
      const turn = Math.random() * 80 - 40;
      bit.animate(
        [
          { transform: 'translate(0, 0) scale(0.4)' },
          { transform: `translate(${Math.cos(a) * far}px, ${Math.sin(a) * far - 40}px) rotate(${turn}deg) scale(1.2)`, offset: 0.5 },
          { transform: `translate(${Math.cos(a) * far * 1.2}px, ${Math.sin(a) * far + 90}px) rotate(${turn * 2}deg) scale(0)` },
        ],
        { duration: 1000 + Math.random() * 400, easing: 'ease-out' },
      ).onfinish = () => bit.remove();
    }
  }

  buddy.addEventListener('click', () => {
    hop();
    burst(20);
  });
  addEventListener('scroll', wake, { passive: true });
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pointer = { x: e.clientX - world.getBoundingClientRect().left, y: e.clientY };
    lookTarget = (e.target as Element).closest?.('a, .chip') ?? null;
    if (!CALM.matches) {
      const px = (e.clientX / innerWidth) * 2 - 1;
      const py = (e.clientY / innerHeight) * 2 - 1;
      world.style.setProperty('--px', px.toFixed(3));
      world.style.setProperty('--py', py.toFixed(3));
      wheel.style.setProperty('--tilt-y', `${(px * 9).toFixed(1)}deg`);
      wheel.style.setProperty('--tilt-x', `${(py * -9).toFixed(1)}deg`);
    }
    wake();
  });
  document.addEventListener('focusin', (e) => {
    lookTarget = (e.target as Element).closest('a');
    wake();
  });

  // Fires once at the start, and again when fonts or the window change
  // the size of the page.
  new ResizeObserver(() => {
    const first = !length;
    const share = first ? 0 : along / length;
    build();
    along = first ? destination() : share * length;
    wake();
  }).observe(world);
}
