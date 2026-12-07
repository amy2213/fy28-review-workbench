export function bucket(value){
 const s=String(value??"").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim();
 const aliases={"salary and fringe":"SALARY","salary fringe":"SALARY","personnel":"SALARY","travel":"TRAVEL","supplies":"SUPPLIES","direct client services":"DCS","direct services":"DCS","dcs":"DCS","other direct costs":"ODC","other direct services":"ODC","other direct cost":"ODC","odc":"ODC","indirect costs":"IDC","indirect cost":"IDC","idc":"IDC"};
 return Object.hasOwn(aliases,s)?aliases[s]:null;
}
export function riskReview(record,fit,inputs){
 const rows=record.evidence.filter(e=>e.type==="budget-source");
 const source=new Map(record.evidence.map(e=>[e.id,e.text]));
 const validQuote=e=>e&&source.has(e.id)&&typeof e.quote==="string"&&e.quote.trim()&&source.get(e.id).includes(e.quote);
 const valid=a=>a&&a.verified===true&&typeof a.rationale==="string"&&a.rationale.trim()&&Array.isArray(a.evidence)&&a.evidence.length>0&&a.evidence.every(validQuote);
 const out=(rule,result,issues,detail)=>({rule,authority:"RFA Table B, p.17",result,issues,detail});
 const services=fit.services.filter(s=>s.valid&&["within","outside"].includes(s.status));
 const x11=services.map(s=>{const a=inputs.experience[s.id];const ok=valid(a)&&a.evidence.some(e=>e.id==="E-CURRENT"||e.id==="E-ADDITIONAL")&&["demonstrated","none","unresolved"].includes(a.status);return {id:s.id,name:s.name,assessment:a||null,status:ok?a.status:"unresolved"}});
 const complete11=inputs.completeExperience===true&&record.coverage.currentPresent&&record.coverage.proposedPresent&&fit.result!=="UNABLE TO DETERMINE"&&inputs.completeServices===true&&fit.services.every(s=>s.valid&&s.status!=="unresolved")&&services.length>0;
 const r11=out("RISK-011",complete11&&x11.some(x=>x.status==="none")?"TRUE":complete11&&x11.every(x=>x.status==="demonstrated")?"FALSE":"UNABLE TO DETERMINE",[...(!complete11?["Full service and experience review must be confirmed; absence of captured evidence alone is not proof of no experience."]:[]),...x11.filter(x=>x.status==="unresolved").map(x=>x.id+": experience unresolved")],x11);
 const budgetReady=record.coverage.budgetVerified===true&&rows.length>0&&rows.every(r=>r.verified===true)&&new Set(rows.map(r=>r.id)).size===rows.length;
 const x12=rows.map(r=>{const a=inputs.delivery[r.id];const ok=valid(a)&&["purchased","not-purchased","unresolved"].includes(a.status);return {id:r.id,item:r.item,assessment:a||null,status:ok?a.status:"unresolved"}});
 const r12=out("RISK-012",budgetReady&&x12.some(x=>x.status==="purchased")?"TRUE":budgetReady&&inputs.completeDelivery===true&&x12.every(x=>x.status==="not-purchased")?"FALSE":"UNABLE TO DETERMINE",[...(!budgetReady?["Verified reconciled budget required."]:[]),...(!inputs.completeDelivery?["Full budget and narratives not confirmed reviewed for delivery."]:[]),...x12.filter(x=>x.status==="unresolved").map(x=>x.id+": delivery unresolved")],x12);
 const byId=new Map(rows.map(r=>[r.id,r]));const seen=new Set();
 const x13=inputs.pairs.map(p=>{const left=byId.get(p.left),right=byId.get(p.right),a=bucket(left?.category),b=bucket(right?.category),key=[p.left,p.right].sort().join("|");const duplicate=seen.has(key);seen.add(key);const ok=!duplicate&&p.left!==p.right&&a&&b&&a!==b&&valid(p)&&p.evidence.some(e=>e.id===p.left)&&p.evidence.some(e=>e.id===p.right)&&["similar","distinct","unresolved"].includes(p.status);return {...p,leftBucket:a,rightBucket:b,status:ok?p.status:"unresolved"}});
 const complete13=budgetReady&&rows.every(r=>bucket(r.category))&&inputs.completePairs===true;
 const r13=out("RISK-013",budgetReady&&x13.some(x=>x.status==="similar")?"TRUE":complete13&&x13.every(x=>x.status==="distinct")?"FALSE":"UNABLE TO DETERMINE",[...(!complete13?["Verify recognized budget categories and confirm all cross-category service comparisons, including unlisted candidates."]:[]),...x13.filter(x=>x.status==="unresolved").map(x=>x.left+" / "+x.right+": pair unresolved or invalid")],x13);
 return {findings:[r11,r12,r13],scope:"Three of fifteen Table B risks only; no overall risk eligibility conclusion.",positiveCount:[r11,r12,r13].filter(r=>r.result==="TRUE").length};
}
