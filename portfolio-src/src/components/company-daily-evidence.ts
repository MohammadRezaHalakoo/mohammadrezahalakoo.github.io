import {historyFor,uniqueEvidenceCount,type PublicEvidenceReceipt} from './company-command-evidence.ts';
export type PublicDailySummary=Readonly<{sourceDate:string;recordCount:number;uniqueReceipts:number;departmentsWithReceipts:number;totalDepartments:number;byDepartment:Readonly<Record<string,number>>;rows:readonly PublicEvidenceReceipt[];liveTaskCount:null;tokens:null;errorRate:null}>;
export function availableSourceDates(events:readonly PublicEvidenceReceipt[],asOf:string){return [...new Set([asOf,...historyFor(events,null).map(r=>r.date)])].sort().reverse()}
export function summarizeSourceDay(events:readonly PublicEvidenceReceipt[],date:string,departments:readonly string[]):PublicDailySummary{
 const rows=historyFor(events,null).filter(r=>r.date===date),byDepartment=Object.fromEntries(departments.map(d=>[d,rows.filter(r=>r.department===d).length]));
 return {sourceDate:date,recordCount:rows.length,uniqueReceipts:uniqueEvidenceCount(rows),departmentsWithReceipts:Object.values(byDepartment).filter(n=>n>0).length,totalDepartments:departments.length,byDepartment,rows,liveTaskCount:null,tokens:null,errorRate:null};
}
