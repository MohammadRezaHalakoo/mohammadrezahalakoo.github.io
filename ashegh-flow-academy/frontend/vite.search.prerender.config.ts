import {defineConfig} from 'vite';
export default defineConfig({build:{ssr:'src/search-prerender.tsx',outDir:'.search-prerender',emptyOutDir:true}});
