import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site:'https://mohammadrezahalakoo.github.io/',
  output:'static',
  trailingSlash:'always',
  build:{format:'directory',assets:'portfolio-astro-assets',inlineStylesheets:'never'},
  integrations:[react()],
  vite:{plugins:[tailwindcss()]},
});
