// Los titulares usan el formato de Words.astro: *cursiva*, **negrita** (marcar cada palabra) y | para salto.
export const es = {
  meta: {
    title: 'Sergio Cruz — Matemáticas aplicadas a productos reales',
    description:
      'Estudiante de Matemáticas Aplicadas y Computación en la UNAM. Modelo el problema, busco la solución más simple y la convierto en producto. Disponible para prácticas o puesto junior, en CDMX o remoto.',
    role: 'Estudiante de Matemáticas Aplicadas y Computación',
    ogLocale: 'es_MX',
    ogImage: '/og.jpg',
    ogAlt: 'Sergio Cruz: Todo problema tiene estructura. Yo la encuentro.',
  },
  nav: {
    skip: 'Saltar al contenido',
    home: 'Sergio Cruz, ir al inicio',
    main: 'Navegación principal',
    theme: 'Cambiar entre tema claro y oscuro',
    language: 'View this page in English',
    projects: 'Proyectos',
    about: 'Perfil',
    contact: 'Contacto',
  },
  hero: {
    title: 'Todo problema | tiene **estructura.** | Yo la *encuentro.*',
    // HTML
    intro:
      'Soy Sergio Cruz y estudio <em>Matemáticas Aplicadas y Computación</em> en la UNAM. Modelo el problema, busco la solución más simple y compruebo que funcione. <strong>Busco prácticas o un puesto junior</strong>, en CDMX o remoto.',
    projects: 'Ver proyectos',
    contact: 'Escríbeme',
    cv: 'Descargar CV',
  },
  // Cada habilidad se apoya en algo comprobable de un proyecto
  method: {
    title: 'Las matemáticas | son mi *ventaja.*',
    items: [
      {
        verb: 'Modelar',
        text: 'Convierto una situación real en variables, reglas y relaciones que sí se pueden resolver.',
        slug: 'pedidos-bot',
        proof: 'mensajes sueltos convertidos en pedidos con estructura.',
      },
      {
        verb: 'Simplificar',
        text: 'Quito todo lo que sobra hasta que la solución parece obvia.',
        slug: 'gabigurumis',
        proof: 'una tienda completa sin servidor ni pasarela de pago.',
      },
      {
        verb: 'Comprobar',
        text: 'Busco el caso que rompe la idea antes de que lo encuentre alguien más.',
        slug: 'snake-pro',
        proof: 'tiempo en pasos fijos, para que se mueva igual en cualquier equipo.',
      },
    ],
  },
  projects: {
    title: 'De la **matriz** | a la *interfaz.*',
    lead: 'Aquí las matemáticas salen del pizarrón y se convierten en productos.',
    open: 'Ver caso de estudio',
  },
  project: {
    back: 'Todos los proyectos',
    challenge: 'El reto',
    solution: 'La solución',
    highlights: 'Lo que cuidé',
    type: 'Tipo',
    role: 'Mi papel',
    year: 'Año',
    stack: 'Hecho con',
    repo: 'Ver repositorio',
    next: 'Siguiente proyecto',
    ctaTitle: '¿Quieres saber más de este proyecto?',
    ctaBody: 'Puedo explicarte las decisiones en una llamada.',
    cta: 'Escríbeme',
  },
  about: {
    title:
      'Las matemáticas me enseñaron a **descomponer** lo complejo, encontrar *lo* *que* *no* *cambia* y no dar nada por cierto **hasta** **comprobarlo.**',
    text: 'El fondo de esta página es un ejemplo: una sola matriz, aplicada una y otra vez.',
    portrait: 'Retrato de Sergio Cruz',
    rows: [
      ['Busco', 'Prácticas o puesto junior'],
      ['Jornada', 'Medio tiempo, tiempo completo o freelance'],
      ['Modalidad', 'Presencial en CDMX o remoto'],
      ['Horario', 'Disponibilidad de horario'],
      ['Estudios', 'Matemáticas Aplicadas y Computación, FES Acatlán, UNAM'],
      ['Avance', '5.º semestre, en curso'],
      ['Idiomas', 'Español e inglés'],
    ],
  },
  stack: {
    label: 'Herramientas',
    groups: ['Lenguajes', 'Frontend', 'Backend y datos', 'Herramientas'],
    aiApis: 'APIs de IA',
  },
  contact: {
    title: '¿Un problema **difícil?** | *Hablemos.*',
    lead: 'Disponible para prácticas, puesto junior o freelance. Medio tiempo o tiempo completo, en CDMX o remoto.',
    card: 'Correo y redes',
    note: 'Te respondo yo, sin formularios ni intermediarios.',
    emailLabel: 'Enviar correo electrónico a Sergio Cruz',
    copy: 'Copiar',
    copied: '✓ Copiado',
    copyError: 'Error al copiar',
  },
};

export type Dictionary = typeof es;
