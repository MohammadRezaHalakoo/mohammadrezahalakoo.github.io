import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
// Canonical common source is maintained once at repository root; the generated
// local compile projection resolves React against this standalone Vite frontend.
const canonical=fileURLToPath(new URL('../../../../portfolio-src/src/components/',import.meta.url));
const generated=fileURLToPath(new URL('../src/.common-voice/',import.meta.url));
const expected={'VoiceSearch.tsx':'669f869281c1b28bede2e5591c1753736779109c61cf313f9a61e5b5806bde38','voice.worker.ts':'c20327870a2a464395f343327da93485d9a4e4434fdefe6651e8ab8ee02afdda'};
const files=Object.entries(expected).map(([name,hash])=>{const bytes=readFileSync(resolve(canonical,name));const actual=createHash('sha256').update(bytes).digest('hex');if(actual!==hash)throw Error('Common voice source pin mismatch: '+name);return {name,bytes}});
mkdirSync(generated,{recursive:true});for(const {name,bytes} of files)writeFileSync(resolve(generated,name),bytes);console.log('COMMON VOICE SOURCE VERIFIED',files.length,'exact pinned files; generated compile projection only');
