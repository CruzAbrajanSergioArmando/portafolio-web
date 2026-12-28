import type { Lang } from '../i18n';
import { projectsEn } from './projects.en';

export type ProjectLink = {
  label: string;
  href: string;
  kind: 'live' | 'code';
};

// Captura del proyecto. Sin ella, ProjectCover genera una figura.
export type ProjectImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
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
  image?: ProjectImage;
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
      'Bot para una panadería que recibe pedidos por WhatsApp, extrae los datos con IA, comprueba que estén completos y los deja listos para consultar. El personal trabaja sin salir del chat.',
    stack: ['WhatsApp', 'Serverless'],
    links: [],
    note: 'Proyecto privado en producción. El código no es público.',
    caseStudy: {
      challenge:
        'Los pedidos llegaban por WhatsApp y se perdían entre conversaciones. El personal —sin otra app ni capacitación técnica— necesitaba consultarlos por día de entrega y detectar errores antes de confirmar.',
      solution:
        'Convertí la conversación en un modelo claro: qué datos necesita un pedido, qué reglas debe cumplir y en qué orden se resuelve. La IA entiende el mensaje, el código comprueba cada dato y nada se guarda hasta que el cliente lo confirma.',
      highlights: [
        'La IA propone, el código valida. Nunca al revés.',
        'Cada persona ve solo lo que le corresponde.',
        'Las fechas, la anticipación y el catálogo siguen reglas exactas, no interpretaciones.',
        'Un solo lugar para todo: el chat que el personal ya usaba.',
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
    image: {
      src: '/proyectos/gabigurumis-1024.webp',
      srcSet:
        '/proyectos/gabigurumis-640.webp 640w, /proyectos/gabigurumis-1024.webp 1024w, /proyectos/gabigurumis-1600.webp 1600w',
      width: 1600,
      height: 1067,
      alt: 'Página de inicio de Gabigurumis con hero crema, tipografía editorial y una conejita de amigurumi.',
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
    const { imageAlt, linkLabels, ...text } = projectsEn[project.slug];
    return {
      ...project,
      ...text,
      image: project.image && { ...project.image, alt: imageAlt ?? project.image.alt },
      links: project.links.map((link, i) => ({ ...link, label: linkLabels[i] })),
    };
  });
}
