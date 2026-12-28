import {defineConfig} from 'vite';
import base from './vite.config';
export default defineConfig({...base,build:{...base.build,outDir:'../frontend-assets-en',lib:{...base.build?.lib,entry:'.english-src/main.ts',formats:['es'],fileName:()=> 'loader.js',cssFileName:'ui'}}});
