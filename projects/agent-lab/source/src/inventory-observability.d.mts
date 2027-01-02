export type Mode='verified'|'missing'|'denied'|'schema-mismatch';
export type Stage='Route'|'Policy'|'Read'|'Verify'|'Report';
export type TraceEvent={id:string;parent_id:string|null;owner:string;stage:Stage;status:string;code:string;evidence_ids:string[];telemetry:{duration_ms:null;input_tokens:null;output_tokens:null;cost_usd:null}};
export type Evidence={id:string;kind:string;quantity:number|string;source:'fixture'};
export const ERP_INVENTORY_LESSON:string;
export function inventoryTrace(mode?:Mode):{schema_version:1;source:'SYNTHETIC_OFFLINE';owner:string;mode:Mode;trace:TraceEvent[];evidence:Evidence[];attempted_read_calls:number;attempted_write_calls:0;result:{status:string;difference:number|null;meaning:string|null};billed_tokens:null;cost_usd:null;latency_ms:null;lesson:string};
