import { defineConfig } from 'astro/config';

// Dirección provisional: cambiarla cuando Manuel confirme el dominio.
// De aquí sale el enlace de la imagen para compartir (public/compartir.jpg).
export default defineConfig({
  site: 'https://mecato.vercel.app',
  // Los estilos pesan poco: van dentro del HTML para que la página se pinte antes.
  build: { inlineStylesheets: 'always' },
});
