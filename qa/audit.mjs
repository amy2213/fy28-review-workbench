import {bucket} from '../engine/risks.mjs';
import {classify,parse} from '../engine/budget.mjs';
export function audit(input){
const {record,rows,raw,original,complete,expense,fit,risks,aiDraft,aiUsed,aiCurrent}=input;
const U="UNABLE TO DETERMINE",issues=[],add=(code,rule,message,refs=[],severity="BLOCK")=>issues.push({code,rule,message,refs,severity});
const money=n=>Number.isSafeInteger(n)&&n>=0,nonblank=s=>typeof s==="string"&&!!s.trim(),request=record.requestedAmountCents;
const evidence=record.evidence||[],sources=new Map(evidence.map(e=>[e.id,e.text])),quote=(id,q)=>sources.has(id)&&nonblank(q)&&sources.get(id).includes(q);
const active=rows.filter(r=>!r.excluded),byId=new Map(active.map(r=>[r.id,r]));
if(!nonblank(record.requestId)||!record.coverage.currentPresent||!record.coverage.proposedPresent||!nonblank(record.serviceCategory))add("Q-INTAKE","ALL","Complete request ID, service category and both narratives.");
if(raw!==original)add("Q-STALE","ALL","Budget source changed; reparse and reverify.");
const lines=String(raw).split(/\r?\n/).filter(s=>s.trim());
if(lines.length!==rows.length||lines.some((s,i)=>s!==rows[i]?.source))add("Q-SOURCE","ALL","Source rows omitted, altered or reordered.");
if(new Set(rows.map(r=>r.id)).size!==rows.length||rows.some(r=>!nonblank(r.id)))add("Q-DUP-ID","ALL","Budget IDs are not unique and nonempty.");
if(sources.size!==evidence.length)add("Q-EVID-ID","ALL","Duplicate evidence IDs.");
if(!complete||!rows.length||rows.some(r=>r.verified!==true))add("Q-VERIFY","ALL","Confirm all source rows including excluded rows.");
const seenCosts=new Map();
const suggestedExclusions=new Set(parse(original).filter(r=>r.excluded).map(r=>r.id));
for(const r of rows){
 if(r.excluded){if(money(r.amount)&&r.amount>0)add("Q-EXCLUDE","ALL","Positive-dollar row excluded; confirm subtotal or non-expense.",[r.id],"REVIEW");else if(!suggestedExclusions.has(r.id))add("Q-EXCLUDE-UNRECOGNIZED","ALL","Manually excluded source row was not identified as a heading or subtotal; document why it is not a grant expense.",[r.id],"REVIEW");continue}
 if(!money(r.amount)||!bucket(r.category)||typeof r.included!=="boolean")add("Q-CLASS","ELIG-005G","Unresolved amount or classification.",[r.id]);
 const expected=classify(r.category,r.item);
 if(typeof expected==="boolean"&&expected!==r.included)add("Q-OVERRIDE","ELIG-005G","Manual classification differs from screening rule; verify authority.",[r.id],"REVIEW");
 const e=evidence.find(x=>x.id===r.id);
 if(!e||e.type!=="budget-source"||e.text!==r.source||e.amountCents!==r.amount||e.category!==r.category||e.item!==r.item||e.verified!==r.verified)add("Q-EVID-LINK","ALL","Budget record and evidence disagree.",[r.id]);
 const key=JSON.stringify([bucket(r.category),String(r.item).trim().toLowerCase(),r.amount]);
 if(seenCosts.has(key))add("Q-DUP-COST","ALL","Repeated category, description and amount; verify separate expenses.",[seenCosts.get(key),r.id],"REVIEW");else seenCosts.set(key,r.id);
}
if(evidence.some(e=>e.type==="budget-source"&&!byId.has(e.id)))add("Q-ORPHAN","ALL","Evidence refers to an excluded or missing budget row.");
const sum=active.reduce((n,r)=>n+(money(r.amount)?r.amount:0),0),included=active.filter(r=>r.included===true).reduce((n,r)=>n+(money(r.amount)?r.amount:0),0);
const ready=money(request)&&request>0&&Number.isSafeInteger(sum)&&active.length>0&&active.every(r=>money(r.amount)&&typeof r.included==="boolean"&&r.verified===true)&&complete&&rows.every(r=>r.verified===true)&&raw===original&&sum===request;
if(!ready)add("Q-RECON","ALL","Budget not verified and reconciled.");
const g=ready?(included*5>=request?"TRUE":"FALSE"):U,o=record.objectiveResult||{};
if(o.result!==g||o.sum!==sum||o.included!==included)add("Q-EXCESS-MATH","ELIG-005G","Excess funding disagrees with independent recomputation.");
const detail=expense.detail||[];
if(ready&&detail.length){
let c=0,u=0,seen=new Set(),valid=true;
for(const d of detail){
 const r=byId.get(d.id),a=d.assessment;
 if(!r||seen.has(d.id)||!money(d.confirmed)||!money(d.unresolved)||d.confirmed+d.unresolved>r.amount){valid=false;add("Q-ALLOC","ELIG-005H","Invalid or duplicate allocation.",[d.id]);continue}
 seen.add(d.id);c+=d.confirmed;u+=d.unresolved;
 if(d.confirmed>0||d.unresolved<r.amount){
 if(!a||a.verified!==true||!nonblank(a.authority)||!nonblank(a.evidence)||!nonblank(a.rationale)){valid=false;add("Q-ALLOC-EVID","ELIG-005H","Resolved allocation lacks verified support.",[d.id])}
 else {const x=a.status==="allowable"?[0,0]:a.status==="unallowable"?[r.amount,0]:a.status==="partial"&&money(a.confirmed)&&a.confirmed>0&&a.confirmed<r.amount?[a.confirmed,0]:a.status==="mixed"&&money(a.confirmed)&&a.confirmed<=r.amount?[a.confirmed,r.amount-a.confirmed]:null;if(!x||x[0]!==d.confirmed||x[1]!==d.unresolved){valid=false;add("Q-ALLOC-STATUS","ELIG-005H","Allocation conflicts with classification.",[d.id])}}
 }
}
if(seen.size!==active.length){valid=false;add("Q-EXP-COVERAGE","ELIG-005H","Expense review does not cover all lines.")}
const h=c*4>request?"TRUE":(c+u)*4<=request?"FALSE":U;
if(!valid||expense.confirmed!==c||expense.unresolved!==u||expense.maximum!==c+u||expense.result!==h||expense.potentialReduction!==(h==="FALSE"&&u===0?c:null))add("Q-EXP-MATH","ELIG-005H","Expense totals, threshold or reduction disagree with recomputation.");
if(u>0)add("Q-EXP-OPEN","ELIG-005H","Unresolved expense exposure remains.",[],"REVIEW");
}else add("Q-EXP-MISSING","ELIG-005H","No current reconciled expense review.");
const services=fit.services||[];
if(new Set(services.map(s=>s.id)).size!==services.length)add("Q-SERVICE-ID","ELIG-005I","Duplicate service IDs.");
if(services.some(s=>!s.valid||!quote(s.evidenceId,s.quote)||s.status==="unresolved"))add("Q-SERVICE-EVID","ELIG-005I","Service evidence missing, unverified or unresolved.");
const fExpected=services.some(s=>s.valid&&s.status==="outside")?"TRUE":input.completeServices&&services.some(s=>s.valid&&s.status==="within")&&services.every(s=>s.valid&&s.status!=="unresolved")?"FALSE":U;
if(fit.result!==fExpected)add("Q-FIT-LOGIC","ELIG-005I","Project-fit determination contradicts service inventory.");
if(!input.completeServices)add("Q-FIT-COVERAGE","ELIG-005I","Full service inventory not confirmed.",[],"REVIEW");
const ids=["RISK-011","RISK-012","RISK-013"],rm=new Map((risks.findings||[]).map(f=>[f.rule,f]));
if(rm.size!==3||(risks.findings||[]).length!==3||ids.some(id=>!rm.has(id)))add("Q-RISK-SET","ALL","Missing or duplicate risk findings.");
const assessed=a=>a?.verified===true&&nonblank(a.rationale)&&Array.isArray(a.evidence)&&a.evidence.length>0&&a.evidence.every(e=>quote(e.id,e.quote));
const d11=rm.get(ids[0])?.detail||[],d12=rm.get(ids[1])?.detail||[],d13=rm.get(ids[2])?.detail||[],actual=services.filter(s=>s.valid&&["within","outside"].includes(s.status));
const covers=(ds,rs)=>ds.length===rs.length&&new Set(ds.map(d=>d.id)).size===ds.length&&rs.every(r=>ds.some(d=>d.id===r.id));
const c11=input.completeExperience&&input.completeServices&&record.coverage.currentPresent&&record.coverage.proposedPresent&&fit.result!==U&&services.every(s=>s.valid&&s.status!=="unresolved")&&actual.length>0&&covers(d11,actual);
const r11=c11&&d11.some(d=>d.status==="none")?"TRUE":c11&&d11.every(d=>d.status==="demonstrated")?"FALSE":U;
const r12=ready&&covers(d12,active)&&d12.some(d=>d.status==="purchased")?"TRUE":ready&&covers(d12,active)&&input.completeDelivery&&d12.every(d=>d.status==="not-purchased")?"FALSE":U;
const r13=ready&&d13.some(d=>d.status==="similar")?"TRUE":ready&&active.every(r=>bucket(r.category))&&input.completePairs&&d13.every(d=>d.status==="distinct")?"FALSE":U;
for(const [i,r] of [r11,r12,r13].entries())if(rm.get(ids[i])?.result!==r)add("Q-R"+(11+i)+"-LOGIC",ids[i],"Risk determination disagrees with detail or coverage.");
if(d11.some(d=>d.status!=="unresolved"&&(!assessed(d.assessment)||!d.assessment.evidence.some(e=>["E-CURRENT","E-ADDITIONAL"].includes(e.id)))))add("Q-R11-EVID",ids[0],"Experience classification lacks verified source evidence.");
if(d12.some(d=>d.status!=="unresolved"&&!assessed(d.assessment)))add("Q-R12-EVID",ids[1],"Delivery classification lacks verified source evidence.");
for(const d of d12)if(d.status==="purchased"&&byId.get(d.id)?.amount===0)add("Q-ZERO-PURCHASE",ids[1],"Zero-dollar row identified as grant-funded purchase; verify.",[d.id],"REVIEW");
const pairs=new Set();for(const p of d13){const k=[p.left,p.right].sort().join("|"),a=bucket(byId.get(p.left)?.category),b=bucket(byId.get(p.right)?.category);if(pairs.has(k))add("Q-PAIR-DUP",ids[2],"Duplicate comparison.",[p.left,p.right]);pairs.add(k);if(p.status!=="unresolved"&&(!a||!b||a===b||p.left===p.right||!assessed(p)||!p.evidence.some(e=>e.id===p.left)||!p.evidence.some(e=>e.id===p.right)))add("Q-PAIR-EVID",ids[2],"Comparison lacks distinct categories or evidence from both lines.",[p.left,p.right])}
const findings=[{rule:"ELIG-005G",result:o.result},{rule:"ELIG-005H",result:expense.result},{rule:"ELIG-005I",result:fit.result},...ids.map(id=>({rule:id,result:rm.get(id)?.result}))];
for(const f of findings)if(!["TRUE","FALSE"].includes(f.result))add("Q-UNRESOLVED",f.rule,"Unresolved determination cannot be treated as FALSE.");
if(aiUsed&&!aiCurrent)add("Q-AI-STALE","ALL","AI exchange stale or unvalidated; revalidate or explicitly discard.");
for(const f of aiDraft?.findings||[]){if(!Array.isArray(f.evidence)||f.evidence.some(e=>!quote(e.id,e.quote)))add("Q-AI-EVID",f.ruleId,"AI quotation not found in source.");const engine=findings.find(x=>x.rule===f.ruleId);if(engine&&["TRUE","FALSE"].includes(engine.result)&&["TRUE","FALSE"].includes(f.determination)&&engine.result!==f.determination)add("Q-AI-DISAGREE",f.ruleId,"AI and reviewer determination disagree; verify authority and evidence.",[],"REVIEW")}
const blockers=issues.filter(x=>x.severity==="BLOCK").length,review=issues.length-blockers;
return {version:"0.8-candidate",status:blockers?"BLOCKED":review?"REVIEW REQUIRED":"READY FOR HUMAN REVIEW",blockers,review,findings,issues,scope:"Arithmetic and structural QA only; no independent semantic/policy verification, overall eligibility or official approval."};
}
