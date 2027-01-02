// Deterministic teaching fixture only; no ERP/API/LLM calls, no production data.
const MODES = new Set(['verified', 'missing', 'denied', 'schema-mismatch']);
export const ERP_INVENTORY_LESSON = '/projects/erp-learning-lab/chapters/04-inventory/#erp-8';
export function inventoryTrace(mode = 'verified') {
  if (!MODES.has(mode)) throw new TypeError('Unknown scenario');
  const owner = 'inventory-reconciliation-reviewer';
  const trace = [];
  const evidence = [];
  const events = (stage, status, code, refs = []) => {
    const id = 'E' + (trace.length + 1);
    trace.push({ id, parent_id: trace.at(-1)?.id ?? null, owner, stage, status, code,
      evidence_ids: [...refs], telemetry: { duration_ms: null, input_tokens: null, output_tokens: null, cost_usd: null } });
  };
  const finish = (status, difference, calls) => ({
    schema_version: 1, source: 'SYNTHETIC_OFFLINE', owner, mode, trace, evidence,
    attempted_read_calls: calls, attempted_write_calls: 0,
    result: { status, difference, meaning: difference === null ? null : 'UNEXPLAINED_VARIANCE_REQUIRES_INVESTIGATION' },
    billed_tokens: null, cost_usd: null, latency_ms: null,
    lesson: ERP_INVENTORY_LESSON
  });
  events('Route', 'ok', 'INVENTORY_DISCREPANCY');
  if (mode === 'denied') {
    events('Policy', 'denied', 'UNAUTHORIZED_WRITE');
    events('Report', 'abstain', 'WRITE_NOT_CALLED');
    return finish('DENIED', null, 0);
  }
  events('Policy', 'ok', 'READ_ONLY_SYNTHETIC_ALLOWLIST');
  evidence.push({id:'ledger-count', kind:'ledger', quantity:12, source:'fixture'});
  if (mode === 'missing') {
    events('Read','missing','COUNT_RECORD_MISSING',['ledger-count']);
    events('Verify','abstain','INSUFFICIENT_EVIDENCE',['ledger-count']);
    events('Report','abstain','NO_VARIANCE_CLAIM');
    return finish('ABSTAIN', null, 1);
  }
  // An invalid quantity intentionally fails validation before arithmetic.
  evidence.push({id:'physical-count', kind:'physical_count', quantity:mode==='schema-mismatch'?'10':10, source:'fixture'});
  events('Read','ok','READ_FIXTURE',['ledger-count','physical-count']);
  const [ledger, counted] = evidence.map(e => e.quantity);
  if (!Number.isSafeInteger(ledger) || !Number.isSafeInteger(counted) || ledger<0 || counted<0) {
    events('Verify','error','QUANTITY_SCHEMA_INVALID',['ledger-count','physical-count']);
    events('Report','abstain','NO_VARIANCE_CLAIM');
    return finish('ABSTAIN', null, 1);
  }
  events('Verify','ok','RECONCILE_COUNTS',['ledger-count','physical-count']);
  events('Report','ok','VARIANCE_ONLY_NOT_CAUSE',['ledger-count','physical-count']);
  return finish('VERIFIED_SYNTHETIC', ledger-counted, 1);
}
