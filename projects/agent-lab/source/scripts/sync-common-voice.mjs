import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
// Canonical common source is maintained once at repository root; the generated
// local compile projection resolves React against this standalone Vite frontend.
const canonical=fileURLToPath(new URL('../../../../portfolio-src/src/components/',import.meta.url));
const generated=fileURLToPath(new URL('../src/.common-voice/',import.meta.url));
const expected={'VoiceSearch.tsx': '8fa7e0f41c6446d432f2e6fadea8c2a76a5c32292c87b80f25f952920b4f9714', 'voice.worker.ts': '2e1dfe3ba5293e1c03429e05a6a1470c17ff8c195af2b64aaef03dfd7229ec0a', 'voice-pcm.worklet.js': '3b5231e8e6c10987c0db50078c780cc18211293333a50379692090381bc51853'};
const files=Object.entries(expected).map(([name,hash])=>{const bytes=readFileSync(resolve(canonical,name));const actual=createHash('sha256').update(bytes).digest('hex');if(actual!==hash)throw Error('Common voice source pin mismatch: '+name);return {name,bytes}});
mkdirSync(generated,{recursive:true});for(const {name,bytes} of files)writeFileSync(resolve(generated,name),bytes);console.log('COMMON VOICE SOURCE VERIFIED',files.length,'exact pinned files; generated compile projection only');
