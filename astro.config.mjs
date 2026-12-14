import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  // Mantener en sync con `url` en src/config/site.ts
  site: 'https://sergioarmandocruzabrajan.vercel.app',
  integrations: [tailwind()],
  devToolbar: {
    enabled: false,
  },
});
