# Portafolio — Sergio Armando Cruz Abraján

Portafolio profesional de **Sergio Armando Cruz Abraján**, estudiante de la Licenciatura en Matemáticas Aplicadas y Computación en la Facultad de Estudios Superiores Acatlán de la Universidad Nacional Autónoma de México y desarrollador fullstack. El concepto visual es **de la matriz a la interfaz**: un laboratorio matemático oscuro y moderno — papel milimétrico, fondo animado global de álgebra lineal y fórmulas como tipografía — que conecta el rigor de las matemáticas con el detalle del software.

**Sitio:** [sergioarmandocruzabrajan.vercel.app](https://sergioarmandocruzabrajan.vercel.app)

---

## ✨ Qué incluye

- **Sistema visual «laboratorio matemático»**: fondo grafito azulado (`night`), degradado violeta → cyan → menta, paneles *glass* con blur y píldoras redondeadas. Tipografía Inter (titulares), JetBrains Mono (etiquetas y fórmulas) e Instrument Serif itálica para las «variables» del titular.
- **Fondo animado global de álgebra lineal**: una matriz compuesta 3×3 que varía lentamente (rotaciones en los tres ejes, cizalla y escala) transforma en canvas, con torsión suave y proyección perspectívica, la retícula de R³, el cubo y la esfera unidad y los vectores base e₁, e₂ y e₃, detrás de todo el contenido (`BackgroundField`), con pausa ante pestaña oculta y fotograma estático ante `prefers-reduced-motion` o en móvil (≤768px, donde se dibuja una sola vez como imagen de fondo para agilizar la carga y el scroll). El retrato se presenta en la sección Perfil junto con la ficha académica.
- **Tema claro/oscuro**: botón sol/luna en el header; los tokens de color son variables CSS (`--c-night-*`, `--c-paper`, `--c-mist`, `--c-faint`, `--c-white`) y `data-theme="light"` en `<html>` invierte la paleta completa. La preferencia se guarda en `localStorage` y se aplica antes del primer render sin destellos.
- **Animaciones con propósito**: reveals con desenfoque al hacer scroll, entrada escalonada del hero, progreso de lectura y microinteracciones en tarjetas y botones; todo desactivado o reducido con `prefers-reduced-motion`.
- **Una página por proyecto**: reto, solución, decisiones y stack, con enlace propio (`/proyectos/<slug>/` y `/en/projects/<slug>/`). En móvil, la lista de proyectos se muestra solo con texto y la imagen/vista aparece en la página del proyecto. Los enlaces de cada proyecto apuntan a la página publicada (`kind: 'live'`) o al repositorio de Git (`kind: 'code'`).
- **Español e inglés**: los textos viven en `src/i18n/es.ts` y `src/i18n/en.ts`, y los proyectos en `src/data/projects.ts` y `projects.en.ts`. `hreflang` y `sitemap.xml` se generan solos.
- **CV opcional**: el botón aparece al indicar la ruta del PDF en `cv` dentro de `src/config/site.ts`.
- **Astro puro, sin framework de UI**: las secciones se renderizan en servidor y la interactividad son scripts vanilla pequeños (menú móvil con foco atrapado, indicador de sección activa tipo píldora, copiar correo, reveals).
- **Accesibilidad**: HTML semántico, enlace para saltar al contenido, foco visible, navegación por teclado, textos alternativos y contraste cuidado.
- **Contenido real**: nombre, correo, GitHub, LinkedIn y proyectos verificados. Sin métricas ni experiencia inventadas.
- **Rendimiento**: imágenes WebP responsive con `srcset`, retrato recortado con alfa (~30 KB), HTML con el contenido de los casos ya renderizado (indexable sin JS).
- **Responsive**: composición de laboratorio en desktop y versiones simplificadas en móvil para no sacrificar legibilidad.

## 🧰 Stack

| Área | Herramientas |
| --- | --- |
| Framework | Astro 7 |
| UI interactiva | Componentes Astro + scripts vanilla (sin React) |
| Estilos | Tailwind CSS 3 (vía PostCSS) |
| Animación | CSS + IntersectionObserver + Canvas API |
| Visuales | Canvas API (álgebra lineal), SVG (curvas y diagramas) |
| Tipografía | Inter, JetBrains Mono, Instrument Serif (acento) |

## 🗂️ Estructura

```text
/
├── public/
│   ├── og.png                  # Imagen para redes sociales
│   ├── favicon.svg             # ∫ sobre degradado violeta → cyan
│   ├── profile-420.webp / profile-700.webp   # Retrato optimizado (srcset)
│   └── proyectos/              # Previews reales de proyectos
├── src/
│   ├── components/
│   │   ├── layout/             # Header píldora y Footer
│   │   ├── project/            # Media y diagramas de proyectos
│   │   ├── sections/           # Hero, About, Projects, Stack, Contact
│   │   ├── ui/                 # SectionHeader, iconos
│   │   └── visuals/            # Fondo animado global (canvas)
│   ├── config/                 # Datos del sitio
│   ├── data/                   # Proyectos y stack
│   ├── i18n/                   # Textos en español e inglés
│   ├── layouts/                # BaseLayout con metadatos y JSON-LD
│   ├── pages/                  # Inicio, proyectos, versión /en, sitemap y 404
│   └── styles/                 # Sistema de diseño (glass, grafos, degradados)
└── astro.config.mjs
```

## 🧞 Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Servidor de desarrollo en `http://localhost:4321` |
| `npm run build` | Ejecuta `astro check` y genera la build de producción |
| `npm run preview` | Sirve la build localmente |

## 🚀 Despliegue

El sitio está desplegado en Vercel. Para publicar cambios:

```bash
npm run build
```

La salida estática se genera en `dist/`.

## 💼 Proyectos

- **Gabigurumis** — e-commerce artesanal con Next.js y carrito persistente que arma el pedido por WhatsApp. Proyecto de cliente; el código es privado y está disponible para revisión en entrevista.
- **Pedidos Bot** — bot de WhatsApp para una panadería: Cloudflare Workers, D1/SQLite, WhatsApp Cloud API e IA para extraer pedidos. Proyecto privado en producción.
- **Snake Pro** — juego clásico con Canvas 2D, bucle de tiempo fijo y controles de teclado y gesto. [Demo](https://snake-pro.vercel.app/juego) · [Código](https://github.com/CruzAbrajanSergioArmando/snake-pro)

## 📬 Contacto

- **Correo:** [cruz.abrajan.sergio.armando@gmail.com](mailto:cruz.abrajan.sergio.armando@gmail.com)
- **GitHub:** [CruzAbrajanSergioArmando](https://github.com/CruzAbrajanSergioArmando)
- **LinkedIn:** [Sergio Armando Cruz Abraján](https://www.linkedin.com/in/sergio-armando-cruz-abraj%C3%A1n-1910bb234/)

---

Diseñado y programado con intención: lógica, criterio y detalle.
