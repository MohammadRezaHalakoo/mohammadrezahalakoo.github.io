import {defineConfig} from 'vite';
export default defineConfig({build:{ssr:'.english-src/prerender.tsx',outDir:'.prerender-en',emptyOutDir:true}});
