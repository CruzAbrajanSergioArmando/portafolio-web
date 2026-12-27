// Flujo de contacto: trayectorias de x′ = Ax con A constante (giro + contracción).
// Cada trazo recorre su espiral desde fuera hasta el centro y vuelve a empezar
// fuera de la vista, así que el movimiento es continuo y sin saltos.
import { clamp, mix, softStroke } from './vortex';

const RATIO = 0.68;
const TILT = -0.35;
const TURNS = 2.4; // vueltas desde el borde hasta el centro
const SECONDS = 95; // duración del recorrido
const COUNT = 560;
const INNER = 5;
const TAU = Math.PI * 2;

export function mountStream(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce), (max-width: 768px)');
  const guides = document.createElement('canvas'); // líneas tenues de fondo, fijas
  let [w, h, x, y, reach, raf] = [0, 0, 0, 0, 1, 0];
  let visible = false;

  // Punto de la espiral: s = 0 en el borde, 1 en el centro
  const radiusAt = (s: number) => reach * (INNER / reach) ** s;
  function point(target: CanvasRenderingContext2D, s: number, start: number) {
    const r = radiusAt(s);
    const angle = start + s * TURNS * TAU;
    target.lineTo(Math.cos(angle) * r, Math.sin(angle) * r * RATIO);
  }
  function style(s: number) {
    const u = 1 - s;
    return { width: 1.1 + 30 * u ** 3.2, rgb: [mix(215, 150, u), mix(248, 140, u), 255].map(Math.round).join(' ') };
  }
  function place(target: CanvasRenderingContext2D, dpr: number) {
    target.setTransform(dpr, 0, 0, dpr, x * dpr, y * dpr);
    target.rotate(TILT);
    target.lineCap = target.lineJoin = 'round';
  }

  function paintGuides(dpr: number) {
    guides.width = canvas.width;
    guides.height = canvas.height;
    const g = guides.getContext('2d')!;
    place(g, dpr);
    const PIECES = 40;
    for (let i = 0; i < 44; i++) {
      for (let p = 0; p < PIECES; p++) {
        const { width, rgb } = style((p + 0.5) / PIECES);
        g.lineCap = 'butt';
        softStroke(g, width, rgb, 0.13, () => {
          for (let q = 0; q <= 5; q++) point(g, (p + q / 5) / PIECES, (i / 44) * TAU);
        });
      }
    }
  }

  function draw(t: number) {
    const dpr = canvas.width / w;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(guides, 0, 0);
    place(ctx, dpr);
    for (let i = 0; i < COUNT; i++) {
      const s = (t / SECONDS + i * 0.618034) % 1;
      const start = ((i * 0.754878) % 1) * TAU;
      const length = 0.012 + 0.03 * ((i * 0.569840) % 1);
      const { width, rgb } = style(s);
      const alpha = mix(0.34, 0.95, s ** 0.8) * clamp((1 - s) / 0.05);
      softStroke(ctx, width, rgb, alpha, () => {
        for (let q = 0; q <= 8; q++) point(ctx, s - length * (1 - q / 8), start);
      });
    }
  }
  function loop(now: number) {
    draw(now / 1000);
    raf = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(raf);
    if (!w) return;
    if (still.matches) draw(20);
    else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  }

  new ResizeObserver(() => {
    [w, h] = [canvas.clientWidth, canvas.clientHeight];
    [x, y] = getComputedStyle(canvas).transformOrigin.split(' ').map(parseFloat); // ya en px
    // Holgura para que los trazos nazcan fuera de la vista pese a la elipse
    reach = (Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) / RATIO) * 1.1;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    paintGuides(dpr);
    update();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  still.addEventListener('change', update);
}
