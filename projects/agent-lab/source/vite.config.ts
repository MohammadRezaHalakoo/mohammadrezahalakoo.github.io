import {defineConfig} from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig(({isSsrBuild})=>({base:'./',plugins:[tailwindcss()],...(isSsrBuild?{build:{ssr:'src/prerender.tsx',outDir:'.prerender',emptyOutDir:true,rollupOptions:{output:{entryFileNames:'page.mjs'}}}}:{})}));
