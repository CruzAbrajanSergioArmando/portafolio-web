# Notas del proyecto

Solo lo que no es evidente al leer un archivo suelto. Stack, estructura y comandos: ver `README.md`.

- **Móvil: rendimiento antes que efectos.** El fondo estático (≤768px), los blurs reducidos y la lista de proyectos sin imágenes son decisiones deliberadas. Ya se probó limitar los fps y pausar la animación durante el scroll, y se terminó reemplazando por el fotograma estático: no reintroducir el bucle de animación en móvil.
- **Contenido real.** No inventar métricas, experiencia ni clientes. Gabigurumis y Pedidos Bot tienen código privado: no enlazar sus repositorios.
- **Cambio de dominio.** La URL está repetida en `src/config/site.ts`, `astro.config.mjs`, `public/robots.txt` y `README.md` (`sitemap.xml` se genera solo); actualizar todos a la vez.
