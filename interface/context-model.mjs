import {RULES} from '../rules/core.mjs';
const KINDS={"ELIG-005G":null,"ELIG-005H":"expense","ELIG-005I":"service","RISK-011":"experience","RISK-012":"delivery","RISK-013":"pair"};
export function contextModel(state,ruleId){
 const {input,qa,branch,recommendations=[],recommendationCurrent=false}=state;
 const {record,rows,expense,fit,risks}=input;
 const rule=RULES.find(r=>r.id===ruleId);
 if(!rule)return null;
 const stale=input.raw!==input.original;
 const finding=qa.findings.find(f=>f.rule===ruleId);
 const issues=qa.issues.filter(i=>i.rule===ruleId||i.rule==="ALL");
 const evidence=record.evidence.filter(e=>!stale||e.type!=="budget-source");
 const source=new Map(evidence.map(e=>[e.id,e]));
 const linked=new Set(),candidates=new Set(),notes=[];
 const add=(id,quote)=>{if(source.has(id)&&typeof quote==="string"&&quote.trim()&&source.get(id).text.includes(quote))linked.add(id)};
 const candidate=id=>{if(source.has(id)&&source.get(id).text.trim())candidates.add(id)};
 const budget=rows.filter(r=>!r.excluded&&!stale);
 const money=n=>Number.isSafeInteger(n)&&n>=0?n:null;
 let financial=null,detail=[];
 const risk=risks.findings.find(r=>r.rule===ruleId);
 if(ruleId==="ELIG-005G"){
  for(const r of budget){candidate(r.id);if(r.verified&&r.included===true&&record.coverage.budgetVerified)linked.add(r.id)}
  const o=record.objectiveResult||{};
  if(!stale&&record.coverage.budgetVerified&&["TRUE","FALSE"].includes(o.result)&&!issues.some(i=>i.severity==="BLOCK"))financial={requested:money(record.requestedAmountCents),included:money(o.included),ratio:o.ratio};
  detail=budget.filter(r=>r.included===true).map(r=>({id:r.id,text:r.item,classification:r.verified?"Verified included row":"Provisional included row",amount:money(r.amount)}));
  notes.push("All supplies and IDC; specified travel and other direct cost items. Threshold is at least 20% of requested funding.");
 }else if(ruleId==="ELIG-005H"){
  for(const r of budget)candidate(r.id);
  if(!stale&&record.coverage.budgetVerified&&money(expense.confirmed)!==null&&money(expense.unresolved)!==null&&expense.maximum===expense.confirmed+expense.unresolved&&!issues.some(i=>i.severity==="BLOCK"&&i.code!=="Q-UNRESOLVED"))financial={requested:money(record.requestedAmountCents),confirmed:money(expense.confirmed),unresolved:money(expense.unresolved),maximum:money(expense.maximum)};
  detail=stale?[]:(expense.detail||[]).map(d=>{const a=d.assessment||{};return {id:d.id,text:a.rationale||"Awaiting expense assessment",classification:a.status||"unresolved",amount:money(d.confirmed),authority:a.authority||"",basis:a.evidence||"",verified:a.verified===true}});
  notes.push("Expense evidence notes are reviewer-entered; their substantive authority is not independently validated. The threshold is strictly greater than 25%.");
 }else if(ruleId==="ELIG-005I"){
  for(const id of ["E-PROPOSED","E-ADDITIONAL"])candidate(id);
  detail=(fit.services||[]).map(s=>{candidate(s.evidenceId);if(s.valid&&s.verified)add(s.evidenceId,s.quote);return {id:s.id,text:s.name,classification:s.status,authority:s.authority,rationale:s.rationale,verified:s.valid===true&&s.verified===true}});
  notes.push("Supporting activities are not automatically out-of-scope client services.");
 }else{
  if(ruleId==="RISK-011"){for(const id of ["E-CURRENT","E-PROPOSED","E-ADDITIONAL"])candidate(id)}
  else{for(const r of budget)candidate(r.id);candidate("E-PROPOSED");candidate("E-ADDITIONAL")}
  detail=(risk?.detail||[]).map(d=>{const a=d.assessment||d;for(const e of a.evidence||[]){candidate(e.id);if(a.verified&&d.status!=="unresolved")add(e.id,e.quote)}return {id:d.id||[d.left,d.right].join(" / "),text:d.name||d.item||"Budget comparison",classification:d.status,rationale:a.rationale||"",verified:a.verified===true&&d.status!=="unresolved"}});
  notes.push(ruleId==="RISK-011"?"Missing intake is not proof of absent experience.":ruleId==="RISK-012"?"Contracting may be allowable and still constitute a risk.":"Similar services do not by themselves prove duplicate reimbursement.");
 }
 const proposals=(recommendationCurrent?recommendations:[]).filter(p=>p.disposition!=="rejected"&&p.kind!=="question"&&p.kind===KINDS[ruleId]&&(p.evidence||[]).every(e=>source.has(e.id)&&source.get(e.id).text.includes(e.quote)));
 const aiQuestions=(recommendationCurrent?recommendations:[]).filter(p=>p.kind==="question"&&p.rule===ruleId&&p.disposition!=="rejected").map(p=>({id:p.id,text:p.question,rationale:p.rationale}));
 const crossCheck=input.aiCurrent?input.aiDraft?.findings?.find(f=>f.ruleId===ruleId):null;
 for(const p of proposals)for(const e of p.evidence||[])candidate(e.id);
 for(const i of issues)for(const id of i.refs||[])candidate(id);
 const selected=[...new Set([...linked,...candidates])].map(id=>({...source.get(id),relation:linked.has(id)?"Linked by verified review":"Candidate source — inspect"}));
 return {ruleId,authority:rule.authority,test:rule.test,result:finding?.result||"UNABLE TO DETERMINE",issues,branch:branch?{name:branch.name,authority:branch.authority,questions:branch.questions||[],exclusions:branch.exclusions||[],stageNotes:branch.stageNotes||[]}:null,financial,detail,selected,proposals,aiQuestions,crossCheck,notes,stale};
}
