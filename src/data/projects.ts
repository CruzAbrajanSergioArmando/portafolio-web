import type { Lang } from '../i18n';
import { projectsEn } from './projects.en';

export type ProjectLink = {
  label: string;
  href: string;
  kind: 'live' | 'code';
};

export type ProjectMedia =
  | {
      kind: 'image';
      src: string;
      srcSet?: string;
      width?: number;
      height?: number;
      alt: string;
      label: string;
    }
  | {
      kind: 'code';
      label: string;
      language: string;
      lines: string[];
      footer: string[];
    }
  | {
      kind: 'diagram';
      label: string;
    };

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  note?: string;
  media: ProjectMedia;
  caseStudy: {
    challenge: string;
    solution: string;
    highlights: string[];
  };
};

const projects: Project[] = [
  {
    slug: 'pedidos-bot',
    index: '01',
    title: 'Pedidos Bot',
    category: 'Automatización · IA aplicada',
    year: '2026',
    role: 'Arquitectura y desarrollo',
    tagline:
      'Un bot de WhatsApp que convierte mensajes sueltos en pedidos validados y consultables.',
    summary:
      'Bot para una panadería que recibe pedidos por WhatsApp, extrae los datos con IA, los valida en código y los guarda en una base serverless. El personal consulta y cancela pedidos sin salir del chat.',
    stack: [
      'Cloudflare Workers',
      'D1 / SQLite',
      'WhatsApp Cloud API',
      'Gemini',
      'Wrangler',
    ],
    links: [],
    note: 'Proyecto privado en producción. El código no es público.',
    media: {
      kind: 'diagram',
      label: 'pedidos-bot / flujo',
    },
    caseStudy: {
      challenge:
        'Los pedidos llegaban por WhatsApp y se perdían entre conversaciones. El personal —sin otra app ni capacitación técnica— necesitaba consultarlos por día de entrega y detectar errores antes de confirmar.',
      solution:
        'Un Worker recibe el webhook de WhatsApp Cloud API, verifica la firma, deduplica mensajes y usa IA solo para extraer datos estructurados. La validación, los permisos y la máquina de estados viven en código; el pedido se guarda en D1 únicamente después de una confirmación explícita.',
      highlights: [
        'Separación estricta: la IA extrae, el código valida. Nunca al revés.',
        'Roles por número: el personal consulta y cancela; cada cliente solo ve lo suyo.',
        'Fechas relativas, anticipación mínima y catálogo validados de forma determinista.',
        'Serverless de punta a punta: Cloudflare Workers, D1 y control de costos de mensajes.',
      ],
    },
  },
  {
    slug: 'gabigurumis',
    index: '02',
    title: 'Gabigurumis',
    category: 'E-commerce artesanal',
    year: '2026',
    role: 'Diseño y desarrollo fullstack',
    tagline:
      'Una tienda cálida y sin fricción para un taller de amigurumis que vende por WhatsApp.',
    summary:
      'Rediseño completo y carrito de compras para un taller de crochet. El pedido se arma en el navegador, se guarda entre visitas y se envía como un mensaje ordenado por WhatsApp.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4'],
    links: [
      {
        label: 'Instagram del taller',
        href: 'https://www.instagram.com/gabigurumis',
        kind: 'live',
      },
    ],
    note: 'Proyecto de cliente. Código privado; disponible para revisión en entrevista.',
    media: {
      kind: 'image',
      src: '/proyectos/gabigurumis-1024.webp',
      srcSet:
        '/proyectos/gabigurumis-640.webp 640w, /proyectos/gabigurumis-1024.webp 1024w, /proyectos/gabigurumis-1600.webp 1600w',
      width: 1600,
      height: 1067,
      alt: 'Página de inicio de Gabigurumis con hero crema, tipografía editorial y una conejita de amigurumi.',
      label: 'gabigurumis / inicio',
    },
    caseStudy: {
      challenge:
        'Vender piezas artesanales sin backend ni pasarela de pago, con un flujo que cualquiera pudiera completar desde el celular y sin sacar a las clientas de WhatsApp.',
      solution:
        'Catálogo estático en Next.js, carrito persistente en localStorage y un panel lateral que arma el resumen del pedido. Al enviarlo, se abre WhatsApp con cantidades, precios, subtotal y una nota de envío ya redactada.',
      highlights: [
        'Carrito con persistencia entre recargas y sincronización entre pestañas.',
        'Mensaje de pedido generado automáticamente: menos idas y vueltas, menos errores.',
        'Diseño accesible: foco visible, navegación por teclado y soporte para reduced motion.',
        'Textura, animaciones y tono artesanal sin sacrificar legibilidad ni rendimiento.',
      ],
    },
  },
  {
    slug: 'snake-pro',
    index: '03',
    title: 'Snake Pro',
    category: 'Juego · Canvas 2D',
    year: '2025',
    role: 'Desarrollo frontend',
    tagline:
      'El clásico Snake, reducido a lo esencial: un tablero, luz y un bucle de tiempo bien resuelto.',
    summary:
      'Reinterpretación minimalista del juego de la serpiente con Canvas API, bucle de tiempo fijo y controles de teclado y gestos. Sin librerías de juego: solo React, TypeScript y matemáticas de movimiento.',
    stack: ['Next.js', 'React', 'TypeScript', 'Canvas API', 'Tailwind CSS'],
    links: [
      { label: 'Ver en vivo', href: 'https://snake-pro.vercel.app/juego', kind: 'live' },
      {
        label: 'Código',
        href: 'https://github.com/CruzAbrajanSergioArmando/snake-pro',
        kind: 'code',
      },
    ],
    media: {
      kind: 'code',
      label: 'snake-pro / bucle de juego',
      language: 'TypeScript',
      lines: [
        'type Dir = { x: number; y: number };',
        '',
        'function loop(now: number) {',
        '  const dt = now - last;',
        '  accumulator += dt;',
        '',
        '  while (accumulator >= TICK) {',
        '    snake = step(snake, dir);',
        '    accumulator -= TICK;',
        '  }',
        '',
        '  draw(ctx, snake);',
        '  requestAnimationFrame(loop);',
        '}',
      ],
      footer: ['Canvas 2D', 'requestAnimationFrame', '60 fps'],
    },
    caseStudy: {
      challenge:
        'Reinterpretar un clásico sin perder su esencia y con una estética limpia que funcionara igual de bien con teclado que con gestos táctiles.',
      solution:
        'Un único canvas con escalado por densidad de píxeles y un bucle con acumulador de tiempo: la lógica avanza en pasos fijos y el dibujo se mantiene fluido. Los controles de teclado y swipe comparten la misma representación de dirección.',
      highlights: [
        'Bucle de tiempo fijo: movimiento consistente sin importar los FPS del equipo.',
        'Canvas nítido en pantallas HiDPI y responsive sin perder proporción.',
        'Controles de teclado y gestos táctiles con la misma máquina de dirección.',
        'Cero dependencias de juego: el estado y el render son código propio.',
      ],
    },
  },
];

export function getProjects(lang: Lang): Project[] {
  if (lang === 'es') return projects;
  return projects.map((project) => {
    const { mediaLabel, mediaAlt, linkLabels, ...text } = projectsEn[project.slug];
    const media = { ...project.media, label: mediaLabel };
    if (media.kind === 'image' && mediaAlt) media.alt = mediaAlt;
    return {
      ...project,
      ...text,
      media,
      links: project.links.map((link, i) => ({ ...link, label: linkLabels[i] })),
    };
  });
}
