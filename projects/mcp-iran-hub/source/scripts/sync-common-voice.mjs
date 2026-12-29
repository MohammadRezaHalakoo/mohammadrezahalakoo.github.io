import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
// Canonical common source is maintained once at repository root; the generated
// local compile projection resolves React against this standalone Vite frontend.
const canonical=fileURLToPath(new URL('../../../../portfolio-src/src/components/',import.meta.url));
const generated=fileURLToPath(new URL('../src/.common-voice/',import.meta.url));
const expected={'VoiceSearch.tsx':'89a98c9fccf7f73c5bbab91d142970e0540afefddd29b90151c3649daf5e150b','voice.worker.ts':'97cab67dd83f01a360d154369d1b03acb89e3923b7eed2231022d208d3f82f89'};
const files=Object.entries(expected).map(([name,hash])=>{const bytes=readFileSync(resolve(canonical,name));const actual=createHash('sha256').update(bytes).digest('hex');if(actual!==hash)throw Error('Common voice source pin mismatch: '+name);return {name,bytes}});
mkdirSync(generated,{recursive:true});for(const {name,bytes} of files)writeFileSync(resolve(generated,name),bytes);console.log('COMMON VOICE SOURCE VERIFIED',files.length,'exact pinned files; generated compile projection only');
