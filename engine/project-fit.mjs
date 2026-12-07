import {CATALOG} from '../rules/category-catalog.mjs';
export function fitReview(record,branchId,services,complete){
const rule="ELIG-005I",branch=CATALOG[record.category]?.find(x=>x.id===branchId);
const out={rule,authority:"RFA §5.5(i), p.16",branch:branchId,result:"UNABLE TO DETERMINE",issues:[],services:[]};
if(!branch||!record.coverage.proposedPresent||!record.requestId.trim())return {...out,issues:["Select a valid branch and capture application/proposed services."]};
const evidence=new Map(record.evidence.map(e=>[e.id,e.text]));
let outside=false,unresolved=false;const ids=new Set();
for(const s of services){
const validId=typeof s.id==="string"&&s.id.trim()&&!ids.has(s.id);ids.add(s.id);
const valid=validId&&typeof s.name==="string"&&s.name.trim()&&typeof s.quote==="string"&&s.quote.trim()&&evidence.has(s.evidenceId)&&evidence.get(s.evidenceId).includes(s.quote)&&typeof s.rationale==="string"&&s.rationale.trim()&&typeof s.authority==="string"&&s.authority.trim()&&s.verified===true&&["within","outside","support","unresolved"].includes(s.status);
if(!valid||s.status==="unresolved"){unresolved=true;out.issues.push((s.id||"Service")+": unresolved or missing verified evidence/authority.")}
else if(s.status==="outside")outside=true;
out.services.push({...s,valid:!!valid});
}
if(!complete)out.issues.push("Full proposed-service inventory not confirmed.");
if(!services.length)out.issues.push("No services inventoried.");
if(outside)out.result="TRUE";
else if(complete&&services.length&&services.some(s=>s.status==="within")&&!unresolved)out.result="FALSE";
return out;
}
