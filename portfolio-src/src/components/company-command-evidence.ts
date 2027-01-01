export type EvidenceLang='fa'|'en';
export type EvidenceLabel=Readonly<{fa:string;en:string}>;
export type PublicEvidenceReceipt=Readonly<{id:string;department:string;date:string;timestamp?:string;sourceKind:string;ref:string;title:EvidenceLabel;url:string;note:EvidenceLabel}>;
export type EvidenceDepartment=Readonly<{id:string;fa:string;en:string;code?:string}>;
export function isPublicReceipt(r:PublicEvidenceReceipt):boolean{
 if(r.sourceKind!=='public_release'||!r.id||!r.ref||!/^\d{4}-\d{2}-\d{2}$/.test(r.date))return false;
 try{const u=new URL(r.url);return u.protocol==='https:'&&['github.com','huggingface.co','www.youtube.com'].includes(u.hostname)&&!u.username&&!u.password}catch{return false}
}
export function historyFor(receipts:readonly PublicEvidenceReceipt[],department:string|null){
 const eligible=receipts.filter(e=>isPublicReceipt(e)&&(!department||e.department===department));
 return eligible.slice().sort((a,b)=>{if(a.date!==b.date)return b.date.localeCompare(a.date);
 const aTime=validTimestamp(a),bTime=validTimestamp(b);return (bTime??'').localeCompare(aTime??'')||a.id.localeCompare(b.id)});
}
export function validTimestamp(r:PublicEvidenceReceipt){return r.timestamp&&r.timestamp.startsWith(r.date+'T')&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(r.timestamp)&&Number.isFinite(Date.parse(r.timestamp))?r.timestamp:null}
export function uniqueEvidenceCount(rows:readonly PublicEvidenceReceipt[]){return new Set(rows.map(r=>r.url+'\0'+r.ref)).size}
