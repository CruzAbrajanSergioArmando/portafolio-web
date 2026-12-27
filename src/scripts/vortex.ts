// Espiral de fondo del sitio: la misma matriz (giro + escala) aplicada k veces a una elipse.
// Se dibuja una sola vez y el giro lo hace CSS, así que no hay bucle de animación.
// "near" es el centro nítido; "far", el resto a baja resolución, que ya sale difuminado.
const RATIO = 0.62;
const GROWTH = 1 / 0.955;
const TURN = 0.11;
const SEAM = [170, 380]; // radios (px) entre los que "near" cede el paso a "far"
const NEAR_SIDE = 820;

export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// Borde suave: varios trazos superpuestos, cada vez más anchos
export function softStroke(ctx: CanvasRenderingContext2D, width: number, rgb: string, alpha: number, trace: () => void) {
  const layers = width < 2.5 ? 1 : 7;
  ctx.strokeStyle = `rgb(${rgb} / ${1 - (1 - alpha) ** (1 / layers)})`;
  for (let i = 1; i <= layers; i++) {
    ctx.lineWidth = (width * i) / layers;
    ctx.beginPath();
    trace();
    ctx.stroke();
  }
}

export function mountVortex(host: HTMLElement) {
  const area = host.parentElement!;
  const [far, near] = [...host.querySelectorAll('canvas')];

  function paint(canvas: HTMLCanvasElement, side: number, density: number, reach: number, isNear: boolean) {
    canvas.width = canvas.height = Math.round(side * density);
    canvas.style.width = canvas.style.height = `${side}px`;
    const ctx = canvas.getContext('2d')!;
    const css = getComputedStyle(host);
    const color = (name: string) => css.getPropertyValue(name).trim().split(' ').map(Number);
    const [inner, outer] = [color('--vortex-in'), color('--vortex-out')];
    ctx.setTransform(density, 0, 0, density, canvas.width / 2, canvas.height / 2);
    for (let r = 3, k = 0; r * RATIO < reach; r *= GROWTH, k++) {
      const seam = clamp((r - SEAM[0]) / (SEAM[1] - SEAM[0]));
      const share = isNear ? 1 - seam : seam;
      if (!share) continue;
      const u = clamp(Math.log(r / 60) / Math.log(reach / 60)); // 0 en el centro, 1 en la esquina
      const width = 1.3 + 34 * u ** 2.4;
      const alpha = mix(0.95, 0.2, u ** 0.7) * share * clamp(r / 14);
      const rgb = inner.map((value, i) => Math.round(mix(value, outer[i], u))).join(' ');
      softStroke(ctx, width, rgb, alpha, () => ctx.ellipse(0, 0, r, r * RATIO, k * TURN, 0, Math.PI * 2));
    }
  }

  let last = '';
  function render() {
    const { clientWidth: w, clientHeight: h } = area;
    const [x, y] = [host.offsetLeft, host.offsetTop];
    const key = [w, h, x, y, document.documentElement.dataset.theme].join();
    if (key === last) return;
    last = key;
    const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    paint(far, reach * 2, 0.6, reach, false);
    paint(near, NEAR_SIDE, Math.min(devicePixelRatio || 1, 2), reach, true);
  }
  new ResizeObserver(render).observe(area);
  new MutationObserver(render).observe(document.documentElement, { attributeFilter: ['data-theme'] });
}
