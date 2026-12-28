import {defineConfig} from 'vite';
export default defineConfig({build:{ssr:'src/prerender.tsx',outDir:'.prerender',emptyOutDir:true}});
