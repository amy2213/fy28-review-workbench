import {bucket} from '../engine/risks.mjs';
export const META=[["ELIG-005G","Excess organizational funding","RFA §5.5(g) · ≥20%",1,"result"],["ELIG-005H","Unallowable expenses","RFA §5.5(h) · >25%",2,"expenseResult"],["ELIG-005I","Proposed project fit","RFA §5.5(i)",2,"fitResult"],["RISK-011","Organizational experience","Table B · Risk 11",2,"risk11Rows"],["RISK-012","Contracted client services","Table B · Risk 12",2,"risk12Rows"],["RISK-013","Similar services","Table B · Risk 13",2,"risk13Rows"]];
export const BUCKETS=[["SALARY","Salary & fringe"],["TRAVEL","Travel"],["SUPPLIES","Supplies"],["DCS","Direct client services"],["ODC","Other direct costs"],["IDC","Indirect costs"],["UNKNOWN","Unclassified"]];
export function dashboardModel(input,qa){
 const money=n=>Number.isSafeInteger(n)&&n>=0;
 const request=money(input.record.requestedAmountCents)&&input.record.requestedAmountCents>0?input.record.requestedAmountCents:null;
 const stale=input.raw!==input.original;
 const rows=stale?[]:input.rows.filter(r=>!r.excluded);
 const valid=rows.filter(r=>money(r.amount));
 const sum=valid.reduce((s,r)=>s+r.amount,0),safe=Number.isSafeInteger(sum);
 const complete=!!request&&rows.length>0&&safe&&valid.length===rows.length&&input.rows.every(r=>r.verified===true)&&input.complete===true&&!stale&&sum===request;
 const verified=rows.filter(r=>r.verified===true).length;
 const groups=BUCKETS.map(([id,label])=>({id,label,amount:0,rows:[]}));
 for(const r of valid){const group=groups.find(g=>g.id===(bucket(r.category)||"UNKNOWN"));group.amount+=r.amount;group.rows.push({id:r.id,item:r.item,amount:r.amount,verified:r.verified===true})}
 const objective=input.record.objectiveResult||{},expense=input.expense||{};
 const g=complete&&["TRUE","FALSE"].includes(objective.result)&&!qa.issues.some(i=>["Q-EXCESS-MATH","Q-CLASS","Q-SOURCE","Q-DUP-ID","Q-EVID-LINK"].includes(i.code))&&money(objective.included)&&objective.included<=request?{amount:objective.included,ratio:objective.included/request,result:objective.result}:null;
 const h=complete&&money(expense.confirmed)&&money(expense.unresolved)&&expense.maximum===expense.confirmed+expense.unresolved&&expense.maximum<=request&&!qa.issues.some(i=>["Q-EXP-MATH","Q-ALLOC","Q-ALLOC-EVID","Q-ALLOC-STATUS","Q-EXP-COVERAGE","Q-SOURCE","Q-DUP-ID","Q-EVID-LINK"].includes(i.code))?{confirmed:expense.confirmed,unresolved:expense.unresolved,maximum:expense.maximum,low:expense.confirmed/request,high:expense.maximum/request,result:expense.result}:null;
 const findings=META.map(([id,label,authority,stage,target])=>{const f=qa.findings.find(x=>x.rule===id);const blockers=qa.issues.filter(x=>x.severity==="BLOCK"&&x.rule===id);return {id,label,authority,stage,target,result:["TRUE","FALSE"].includes(f?.result)?f.result:"UNRESOLVED",blockers:blockers.length}});
 return {request,stale,hasBudget:rows.length>0,complete,verified,totalRows:rows.length,unknownAmounts:rows.length-valid.length,sum:safe?sum:null,difference:request!==null&&safe&&rows.length?request-sum:null,groups:safe?groups:[],g,h,findings,resolved:findings.filter(f=>f.result!=="UNRESOLVED").length,blockers:qa.blockers,review:qa.review,status:qa.status};
}
