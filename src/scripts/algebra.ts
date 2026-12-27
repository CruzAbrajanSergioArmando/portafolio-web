// Tres animaciones de álgebra lineal para la portada (prototipo).
// Cada escena dibuja en coordenadas propias: origen al centro, radio útil = 1.
export type Scene = 'flujo' | 'orbita' | 'estructura';
type Frame = {
  ctx: CanvasRenderingContext2D;
  t: number; // segundos
  scale: number; // px por unidad
  px: number; // puntero suavizado, −1…1
  py: number;
  ink: string; // "r g b"
  accent: string;
  progress?: number; // 0…1; si falta, la escena sigue su propio ciclo
  calm?: boolean; // giro constante, sin puntero, y bordes que se funden con el fondo
};

const TAU = Math.PI * 2;
const smooth = (x: number) => {
  const v = Math.min(1, Math.max(0, x));
  return v * v * v * (v * (v * 6 - 15) + 10);
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
// Secuencia R2: puntos repartidos sin rejilla ni cúmulos
const r2 = (i: number): [number, number] => [(0.5 + i * 0.7548776662) % 1, (0.5 + i * 0.569840291) % 1];

/* 1 · Flujo: soluciones de x′ = Ax. Al cambiar A pasan de espiral a centro y a silla. */
const SYSTEMS = [
  [-0.32, -1.25, 1.25, -0.32],
  [0.1, -1.7, 0.75, -0.1],
  [0.95, 0.35, 0.35, -0.95],
  [-0.1, 1.0, -1.7, -0.2],
];
const SEEDS = Array.from({ length: 420 }, (_, i) => {
  const [u, v] = r2(i);
  const radius = Math.sqrt(u) * 1.15;
  return [radius * Math.cos(v * TAU), radius * Math.sin(v * TAU), (i * 0.618034) % 1];
});
function flujo({ ctx, t, scale, px, py, ink, accent }: Frame) {
  const phase = t / 7;
  const from = SYSTEMS[Math.floor(phase) % SYSTEMS.length];
  const to = SYSTEMS[(Math.floor(phase) + 1) % SYSTEMS.length];
  const k = smooth(((phase % 1) - 0.35) / 0.65);
  const [a, b, c, d] = from.map((value, i) => mix(value, to[i], k));
  const cx = px * 0.12;
  const cy = py * 0.12;
  const STEPS = 30;
  const dt = 0.034;
  SEEDS.forEach(([sx, sy, offset], i) => {
    let x = sx;
    let y = sy;
    const path: number[] = [];
    for (let s = 0; s <= STEPS; s++) {
      path.push((x + cx) * scale, (y + cy) * scale);
      // Punto medio (RK2)
      const mx = x + (a * x + b * y) * dt * 0.5;
      const my = y + (c * x + d * y) * dt * 0.5;
      x += (a * mx + b * my) * dt;
      y += (c * mx + d * my) * dt;
    }
    const edge = 1 - smooth((Math.hypot(sx, sy) - 0.6) / 0.55);
    const blue = i % 5 === 0;
    const color = blue ? accent : ink;
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgb(${color} / ${(blue ? 0.34 : 0.17) * edge})`;
    ctx.beginPath();
    for (let s = 0; s < path.length; s += 2) ctx.lineTo(path[s], path[s + 1]);
    ctx.stroke();
    // Tramo brillante que recorre la curva
    const life = (t * 0.22 + offset) % 1;
    const head = Math.floor(life * (STEPS + 7));
    const start = Math.max(0, head - 7);
    const end = Math.min(STEPS, head);
    if (end <= start) return;
    ctx.lineWidth = blue ? 2.2 : 1.5;
    ctx.strokeStyle = `rgb(${color} / ${(blue ? 1 : 0.75) * edge})`;
    ctx.beginPath();
    for (let s = start; s <= end; s++) ctx.lineTo(path[s * 2], path[s * 2 + 1]);
    ctx.stroke();
  });
}

/* 2 · Órbita: una sola matriz A (giro + contracción) aplicada k veces a una elipse. */
function orbita({ ctx, t, scale, px, py, ink, accent, calm }: Frame) {
  const COUNT = calm ? 150 : 84; // en calma llega hasta el centro, sin dejar hueco
  const turn = calm ? 0.045 : 0.034 + 0.022 * Math.sin(t * 0.21) + px * 0.018;
  const shrink = 0.9705;
  const ratio = calm ? 0.62 : 0.5 + 0.16 * Math.sin(t * 0.17 + 1) + py * 0.12;
  const [i1, i2, i3] = ink.split(' ').map(Number);
  const [a1, a2, a3] = accent.split(' ').map(Number);
  ctx.lineWidth = 1.15;
  for (let k = COUNT - 1; k >= 0; k--) {
    const size = 1.12 * shrink ** k;
    const mixK = smooth(k / 46);
    const pulse = calm ? 0.45 : 0.5 + 0.5 * Math.cos(k * 0.16 - t * 0.9);
    const fade = calm ? smooth(k / 40) * (1 - 0.75 * smooth((k - 70) / 60)) : 1;
    const rgb = [mix(a1, i1, mixK), mix(a2, i2, mixK), mix(a3, i3, mixK)].map(Math.round).join(' ');
    ctx.strokeStyle = `rgb(${rgb} / ${(0.28 + 0.62 * pulse) * fade})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * scale, size * ratio * scale, t * 0.05 + k * turn * 1.6, 0, TAU);
    ctx.stroke();
  }
}

/* 3 · Estructura: los puntos de una matriz se reordenan hasta formar una interfaz. */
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
function estructura({ ctx, t, scale, px, py, ink, accent, progress }: Frame) {
  const cycle = t % 14;
  const go = (delay: number) =>
    progress === undefined
      ? smooth((cycle - 1.2 - delay) / 2.4) - smooth((cycle - 10 - delay) / 2.4)
      : smooth(progress * 1.5 - delay * 0.6);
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

const SCENES = { flujo, orbita, estructura };
// Instante representativo para móvil y movimiento reducido (sin bucle)
const STILL = { flujo: 1.5, orbita: 9, estructura: 7 };

type Options = { progress?: () => number; calm?: boolean };

export function mountAlgebra(canvas: HTMLCanvasElement, initial: Scene, { progress, calm }: Options = {}) {
  const ctx = canvas.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce), (max-width: 768px)');
  let scene = initial;
  let started = performance.now();
  let raf = 0;
  let visible = true;
  let [px, py, tx, ty] = [0, 0, 0, 0];

  function draw(t: number) {
    const styles = getComputedStyle(canvas);
    const { width, height } = canvas;
    const dpr = width / canvas.clientWidth;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.setTransform(dpr, 0, 0, dpr, width / 2, height / 2);
    ctx.lineCap = ctx.lineJoin = 'round';
    const scale = Math.min(canvas.clientWidth * 0.43, canvas.clientHeight * 0.44);
    const color = (name: string) => styles.getPropertyValue(name).trim();
    SCENES[scene]({
      ctx,
      t,
      scale,
      px,
      py,
      ink: color('--line-ink'),
      accent: color('--line-accent'),
      calm,
      progress: still.matches ? undefined : progress?.(),
    });
  }
  function loop(now: number) {
    px += (tx - px) * 0.05;
    py += (ty - py) * 0.05;
    // El primer fotograma puede llevar una marca anterior a `started`
    draw(Math.max(0, now - started) / 1000);
    raf = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(raf);
    if (still.matches) draw(STILL[scene]);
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

  return (next: Scene) => {
    scene = next;
    started = performance.now();
    update();
  };
}
