# Portafolio — Sergio Armando Cruz Abraján

Portafolio personal de **Sergio Cruz**, desarrollador fullstack con formación en matemáticas aplicadas. El concepto editorial es *del teorema al producto*: una interfaz técnica y cálida que conecta el rigor de las matemáticas con el detalle del software.

**Sitio:** [portafolio-web-ochre.vercel.app](https://portafolio-web-ochre.vercel.app)

---

## ✨ Qué incluye

- **Sistema visual editorial**: tinta, papel y un acento chartreuse; tipografía Instrument Serif, Inter y JetBrains Mono.
- **Hero con atractor de Lorenz** dibujado en Canvas, con pausa fuera de pantalla, pestaña oculta y respeto a `prefers-reduced-motion`.
- **Casos de estudio en `<dialog>` nativo**: reto, solución, decisiones y stack de cada proyecto; el navegador aporta foco atrapado, cierre con `Escape`, backdrop y restauración del foco.
- **Astro puro, sin framework de UI**: las secciones se renderizan en servidor y la interactividad son scripts vanilla pequeños (menú, dialogs, copiar correo, reveals). El JS total del sitio son ~6 KB.
- **Animaciones con propósito**: reveals al hacer scroll, marquee, progreso de lectura, menú móvil y microinteracciones; todas desactivadas o reducidas con `prefers-reduced-motion`.
- **Accesibilidad**: HTML semántico, enlace para saltar al contenido, foco visible, navegación por teclado, textos alternativos y contraste cuidado.
- **Contenido real**: nombre, correo, GitHub, LinkedIn y proyectos verificados. Sin métricas ni experiencia inventadas.
- **Rendimiento**: imágenes WebP responsive con `srcset`, retrato recortado con alfa (~30 KB), HTML con el contenido de los casos ya renderizado (indexable sin JS).
- **Responsive**: composición editorial en desktop y una versión móvil con diagramas simplificados para no sacrificar legibilidad.

## 🧰 Stack

| Área | Herramientas |
| --- | --- |
| Framework | Astro 4 |
| UI interactiva | Componentes Astro + scripts vanilla (sin React) |
| Estilos | Tailwind CSS 3 |
| Animación | CSS + IntersectionObserver + Canvas API |
| Visuales | Canvas API, SVG |
| Tipografía | Instrument Serif, Inter, JetBrains Mono |

## 🗂️ Estructura

```text
/
├── public/
│   ├── og.png                  # Imagen para redes sociales
│   ├── favicon.svg
│   ├── profile-420.webp / profile-700.webp   # Retrato optimizado (srcset)
│   └── proyectos/              # Previews reales de proyectos
├── src/
│   ├── components/
│   │   ├── layout/             # Header y Footer
│   │   ├── project/            # Media y diagramas de proyectos
│   │   ├── sections/           # Hero, About, Method, Projects, Stack, Contact
│   │   ├── ui/                 # SectionHeader, Marquee, iconos
│   │   └── visuals/            # Atractor de Lorenz
│   ├── config/                 # Datos del sitio y navegación
│   ├── data/                   # Proyectos, método y stack
│   ├── layouts/                # BaseLayout con metadatos y JSON-LD
│   ├── pages/                  # Home
│   └── styles/                 # Sistema de diseño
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
