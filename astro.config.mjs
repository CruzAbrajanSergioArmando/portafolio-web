import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Mantener en sync con `url` en src/config/site.ts
  site: 'https://sergioarmandocruzabrajan.vercel.app',
  devToolbar: {
    enabled: false,
  },
});
