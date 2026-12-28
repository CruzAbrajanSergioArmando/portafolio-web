# Portafolio — Sergio Armando Cruz Abraján

Portafolio profesional de **Sergio Armando Cruz Abraján**, estudiante de la Licenciatura en Matemáticas Aplicadas y Computación en la Facultad de Estudios Superiores Acatlán de la Universidad Nacional Autónoma de México y desarrollador fullstack. El concepto: **todo problema tiene estructura**. Las animaciones son álgebra lineal de verdad (una misma matriz aplicada una y otra vez) y los proyectos muestran a dónde lleva.

**Sitio:** [sergioarmandocruzabrajan.vercel.app](https://sergioarmandocruzabrajan.vercel.app)

---

## ✨ Qué incluye

- **Animaciones matemáticas**: espiral de fondo (`vortex.ts`), una matriz de puntos que se convierte en interfaz con el scroll (`matrix.ts`) y el flujo de un sistema lineal en Contacto (`stream.ts`). En móvil y con `prefers-reduced-motion` se muestra un fotograma estático.
- **Tema claro y oscuro**, con texto en Instrument Sans y acentos en Instrument Serif itálica.
- **Una plantilla para todos los proyectos**: para agregar uno basta con añadirlo en `src/data/projects.ts` y su traducción en `projects.en.ts`. Si no tiene captura (`image`), se genera una figura a partir de su slug.
- **Español e inglés**: los textos viven en `src/i18n/es.ts` y `src/i18n/en.ts`, y los proyectos en `src/data/projects.ts` y `projects.en.ts`. `hreflang` y `sitemap.xml` se generan solos.
- **CV opcional**: el botón aparece al indicar la ruta del PDF en `cv` dentro de `src/config/site.ts`.
- **Astro puro, sin framework de UI**: HTML estático y scripts pequeños sin dependencias.
- **Accesibilidad**: HTML semántico, enlace para saltar al contenido, foco visible, navegación por teclado, textos alternativos y contraste cuidado.
- **Contenido real**: nombre, correo, GitHub, LinkedIn y proyectos verificados. Sin métricas ni experiencia inventadas.
- **Rendimiento**: imágenes WebP con `srcset`, el fondo se dibuja una sola vez y las animaciones se detienen fuera de pantalla.

## 🧰 Stack

| Área | Herramientas |
| --- | --- |
| Framework | Astro 7 |
| Estilos | CSS (`src/styles/site.css`) |
| Animación | Canvas 2D, CSS e IntersectionObserver |
| Tipografía | Instrument Sans, Instrument Serif, JetBrains Mono |

## 🗂️ Estructura

```text
/
├── public/
│   ├── og.jpg / og-en.jpg      # Imagen para redes sociales en cada idioma
│   ├── favicon.svg             # ∫ sobre degradado violeta → cyan
│   ├── profile-420.webp / profile-700.webp   # Retrato optimizado (srcset)
│   └── proyectos/              # Previews reales de proyectos
├── src/
│   ├── components/             # Inicio, página de proyecto, barra y piezas compartidas
│   ├── config/                 # Datos del sitio
│   ├── data/                   # Proyectos y stack
│   ├── i18n/                   # Textos en español e inglés
│   ├── layouts/                # BaseLayout con metadatos y JSON-LD
│   ├── pages/                  # Inicio, proyectos, versión /en, sitemap y 404
│   ├── scripts/                # Animaciones en canvas
│   └── styles/                 # Estilos del sitio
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
- **Pedidos Bot** — bot de WhatsApp que convierte mensajes sueltos en pedidos con estructura. Proyecto privado en producción.
- **Snake Pro** — juego clásico con Canvas 2D, bucle de tiempo fijo y controles de teclado y gesto. [Demo](https://snake-pro.vercel.app/juego) · [Código](https://github.com/CruzAbrajanSergioArmando/snake-pro)

## 📬 Contacto

- **Correo:** [cruz.abrajan.sergio.armando@gmail.com](mailto:cruz.abrajan.sergio.armando@gmail.com)
- **GitHub:** [CruzAbrajanSergioArmando](https://github.com/CruzAbrajanSergioArmando)
- **LinkedIn:** [Sergio Armando Cruz Abraján](https://www.linkedin.com/in/sergio-armando-cruz-abraj%C3%A1n-1910bb234/)

---

Diseñado y programado con intención: lógica, criterio y detalle.
