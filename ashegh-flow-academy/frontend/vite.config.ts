import {defineConfig} from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({plugins:[tailwindcss()],define:{'process.env.NODE_ENV':JSON.stringify('production')},base:'./',build:{outDir:'../frontend-assets',emptyOutDir:false,lib:{entry:'src/main.ts',formats:['es'],fileName:()=> 'loader.js',cssFileName:'ui'},minify:true,cssCodeSplit:true,rollupOptions:{output:{chunkFileNames:'chunks/[name]-[hash].js'}}}});
