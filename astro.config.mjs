// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cinerickonline.netlify.app',
  // Gera marvel.html, dc.html... para manter os links antigos funcionando
  build: { format: 'file' },
  trailingSlash: 'never',
});
