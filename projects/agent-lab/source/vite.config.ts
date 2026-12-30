import {defineConfig} from 'vite';
import {resolve} from 'node:path';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig(({isSsrBuild})=>({base:'./',plugins:[tailwindcss()],...(isSsrBuild?{build:{ssr:'src/prerender.tsx',outDir:'.prerender',emptyOutDir:true,rollupOptions:{output:{entryFileNames:'page.mjs'}}}}:{build:{rollupOptions:{input:{main:resolve('index.html'),search:resolve('search/index.html')}}}})}));
