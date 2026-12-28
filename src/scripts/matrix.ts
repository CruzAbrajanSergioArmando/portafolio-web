// Los puntos de una matriz se reordenan hasta formar una interfaz, según el avance del scroll.
// Coordenadas propias: origen al centro, radio útil = 1.
import { clamp, mix } from './vortex';

const TAU = Math.PI * 2;
const smooth = (x: number) => {
  const v = clamp(x);
  return v * v * v * (v * (v * 6 - 15) + 10);
};

type Dot = { x: number; y: number; blue: boolean };
const INTERFACE: Dot[] = (() => {
  const dots: Dot[] = [];
  const line = (x1: number, y1: number, x2: number, y2: number, blue = false, gap = 0.024) => {
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / gap));
    for (let i = 0; i < n; i++) dots.push({ x: mix(x1, x2, i / n), y: mix(y1, y2, i / n), blue });
  };
  const box = (x: number, y: number, w: number, h: number, blue = false) => {
    line(x, y, x + w, y, blue);
    line(x + w, y, x + w, y + h, blue);
    line(x + w, y + h, x, y + h, blue);
    line(x, y + h, x, y, blue);
  };
  const fill = (x: number, y: number, w: number, h: number, gap = 0.024) => {
    for (let yy = y; yy <= y + h + 1e-6; yy += gap) line(x, yy, x + w, yy, true, gap);
  };
  box(-0.98, -0.7, 1.96, 1.4); // ventana
  line(-0.98, -0.54, 0.98, -0.54);
  fill(-0.9, -0.645, 0.05, 0.05);
  line(0.36, -0.62, 0.52, -0.62);
  line(0.6, -0.62, 0.76, -0.62);
  line(-0.86, -0.34, -0.14, -0.34); // titular y texto
  line(-0.86, -0.315, -0.14, -0.315);
  line(-0.86, -0.22, -0.32, -0.22);
  line(-0.86, -0.195, -0.32, -0.195);
  line(-0.86, -0.06, -0.2, -0.06);
  line(-0.86, 0.0, -0.28, 0.0);
  fill(-0.86, 0.1, 0.32, 0.12); // botón
  box(0.08, -0.4, 0.76, 0.62); // gráfica
  for (let i = 0; i < 6; i++) {
    const h = [0.14, 0.22, 0.18, 0.32, 0.38, 0.48][i];
    fill(0.15 + i * 0.112, 0.17 - h, 0.048, h);
  }
  for (let i = 0; i < 3; i++) {
    const x = -0.86 + i * 0.6;
    box(x, 0.34, 0.5, 0.25);
    line(x + 0.06, 0.42, x + 0.3, 0.42);
    line(x + 0.06, 0.5, x + 0.4, 0.5);
  }
  return dots;
})();
const LATTICE = (() => {
  const side = Math.ceil(Math.sqrt(INTERFACE.length));
  const cells = INTERFACE.map((_, i) => ({
    x: ((i % side) / (side - 1) - 0.5) * 1.7,
    y: (Math.floor(i / side) / (side - 1) - 0.5) * 1.7,
  }));
  // Empareja por franjas para que los recorridos sean cortos y ordenados
  const byColumn = (list: { x: number; y: number }[]) =>
    list
      .map((p, i) => ({ i, p }))
      .sort((m, n) => Math.round(m.p.x * 14) - Math.round(n.p.x * 14) || m.p.y - n.p.y)
      .map(({ i }) => i);
  const target = byColumn(INTERFACE);
  const source = byColumn(cells);
  const out: { x: number; y: number }[] = [];
  target.forEach((dot, rank) => (out[dot] = cells[source[rank]]));
  return out;
})();

export function mountMatrix(canvas: HTMLCanvasElement, getProgress: () => number) {
  const ctx = canvas.getContext('2d')!;
  // Móvil y movimiento reducido: un solo fotograma, con la interfaz ya formada
  const still = matchMedia('(prefers-reduced-motion: reduce), (max-width: 768px)');
  let raf = 0;
  let visible = true;
  let [px, py, tx, ty] = [0, 0, 0, 0]; // puntero suavizado, −1…1

  function draw(t: number, progress: number) {
    const css = getComputedStyle(canvas);
    const [ink, accent] = ['--line-ink', '--line-accent'].map((name) => css.getPropertyValue(name).trim());
    const { width, height, clientWidth, clientHeight } = canvas;
    const dpr = width / clientWidth;
    const scale = Math.min(clientWidth * 0.43, clientHeight * 0.44);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.setTransform(dpr, 0, 0, dpr, width / 2, height / 2);
    const go = (delay: number) => smooth(progress * 1.5 - delay * 0.6);
    const settled = go(0.4);
    // Rotación 3D que se acerca a la identidad cuando aparece la interfaz
    const ax = mix(0.95 + 0.12 * Math.sin(t * 0.5), 0.06, settled) + py * 0.18;
    const ay = mix(0.5 + 0.25 * Math.sin(t * 0.35), -0.1, settled) + px * 0.25;
    const az = mix(-0.55, 0, settled);
    const [cx, sx, cy, sy, cz, sz] = [ax, ay, az].flatMap((r) => [Math.cos(r), Math.sin(r)]);
    INTERFACE.forEach((dot, i) => {
      const start = LATTICE[i];
      const k = go((dot.x + 1) * 0.4);
      const wave = Math.sin(start.x * 4 + t * 1.3) * Math.cos(start.y * 4 + t) * 0.13;
      const x0 = mix(start.x, dot.x, k);
      const y0 = mix(start.y, dot.y, k);
      const z0 = wave * (1 - k) + Math.sin(k * Math.PI) * 0.35 * Math.sin(i * 2.4);
      const x1 = cz * x0 - sz * y0;
      const y1 = sz * x0 + cz * y0;
      const y2 = cx * y1 - sx * z0;
      const z2 = sx * y1 + cx * z0;
      const x3 = cy * x1 + sy * z2;
      const z3 = -sy * x1 + cy * z2;
      const depth = 1 / (1 + z3 * 0.32);
      const size = Math.max(0.7, scale * 0.0062 * depth);
      ctx.fillStyle = `rgb(${dot.blue ? accent : ink} / ${Math.min(1, 0.35 + depth ** 3 * 0.45)})`;
      ctx.beginPath();
      ctx.arc(x3 * depth * scale, y2 * depth * scale, size, 0, TAU);
      ctx.fill();
    });
  }
  function loop(now: number) {
    px += (tx - px) * 0.05;
    py += (ty - py) * 0.05;
    draw(now / 1000, getProgress());
    raf = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(raf);
    if (still.matches) draw(7, 1);
    else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * dpr);
    const height = Math.round(canvas.clientHeight * dpr);
    if (width === canvas.width && height === canvas.height) return;
    canvas.width = width;
    canvas.height = height;
    update();
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  still.addEventListener('change', update);
  new MutationObserver(update).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  addEventListener(
    'pointermove',
    (event) => {
      tx = (event.clientX / innerWidth) * 2 - 1;
      ty = (event.clientY / innerHeight) * 2 - 1;
    },
    { passive: true },
  );
  resize();
}
