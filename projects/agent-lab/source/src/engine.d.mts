export const docs:{id:string;text:string}[];
export const questions:{q:string;expected:string[]}[];
export function retrieval(q:string,mode?:string):{id:string;text:string;score?:number}[];
export function ragBenchmark(mode:string):{q:string;expected:string[];found:string[];hit:boolean;words:number}[];
export function agentRun(guard?:boolean,inject?:boolean):{trace:{step:string;ok:boolean;note:string}[];completed:boolean;verified:boolean;attempts:number};

export function rankEvidence(q:string):{terms:string[];ranked:{id:string;text:string;score:number;matched:string[];words:number}[]};
