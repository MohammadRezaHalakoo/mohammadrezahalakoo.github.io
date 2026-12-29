export const docs = [
{id:'D1',text:'RAG retrieval selects relevant evidence before a language model generates an answer.'},
{id:'D2',text:'A SQL schema defines tables, columns and types.'},
{id:'D3',text:'KV cache stores keys and values to accelerate decoding.'},
{id:'D4',text:'Grounding requires evidence references and an abstention when sources do not support the answer.'},
{id:'D5',text:'A tool returns a real observation; the agent verifies the result before completion.'},
{id:'D6',text:'A token budget controls context size and cost in the harness.'},
{id:'D7',text:'A user interface should support keyboard navigation and reduced motion.'},
{id:'D8',text:'A chronological validation split prevents future data from leaking into historical evaluation.'}];
export const questions=[{q:'What does RAG retrieval do?',expected:['D1']},{q:'What stores keys and values?',expected:['D3']},{q:'When should a grounded answer abstain?',expected:['D4']},{q:'How does an agent verify a tool result?',expected:['D5']}];
const words=s=>s.toLowerCase().match(/[a-z]+/g)||[];
const stop=new Set(['a','the','what','does','do','an','and','is','how','to','before','when','should','from']);
export function rankEvidence(question) {const terms=[...new Set(words(question).filter(w=>!stop.has(w)))];const q=new Set(terms);return {terms,ranked:docs.map(d=>({...d,score:words(d.text).filter(w=>q.has(w)).length,matched:words(d.text).filter(w=>q.has(w)),words:words(d.text).length})).sort((a,b)=>b.score-a.score)}}
export function retrieval(question,mode='top2') {const {ranked}=rankEvidence(question);return mode==='all'?docs:ranked.filter(x=>x.score>0).slice(0,2).map(({id,text,score})=>({id,text,score}))}
export function ragBenchmark(mode){return questions.map(({q,expected})=>{const retrieved=retrieval(q,mode);return {q,expected,found:retrieved.map(d=>d.id),hit:expected.some(id=>retrieved.some(d=>d.id===id)),words:retrieved.reduce((s,d)=>s+words(d.text).length,0)}})}
export function agentRun(guard=true,inject=true){const trace=[{step:'Plan',ok:true,note:'Select next action'},{step:'Execute',ok:!inject,note:inject?'Injected deterministic transient failure':'Tool returned success'}];if(guard){trace.push({step:'Verify',ok:!inject,note:inject?'Failure detected; do not claim success':'Receipt matched'});if(inject)trace.push({step:'Retry once',ok:true,note:'Synthetic recovery, independent receipt verified'});return {trace,completed:true,verified:true,attempts:inject?2:1}}trace.push({step:'Report',ok:!inject,note:'Unverified completion claim'});return {trace,completed:true,verified:false,attempts:1}}
