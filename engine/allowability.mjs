export function expenseReview(request,rows,assessments,ready){
 const empty={result:"UNABLE TO DETERMINE",confirmed:null,unresolved:null,maximum:null,confirmedRatio:null,maximumRatio:null,potentialReduction:null,issues:[]};
 if(!ready||!Number.isSafeInteger(request)||request<=0||!rows.length||rows.some(r=>!Number.isSafeInteger(r.amount)||r.amount<0||!r.verified)||rows.reduce((s,r)=>s+r.amount,0)!==request)return {...empty,issues:["Verified reconciled budget required."]};
 const ids=new Set(rows.map(r=>r.id));if(ids.size!==rows.length)return {...empty,issues:["Duplicate budget IDs."]};
 if(Object.keys(assessments).some(id=>!ids.has(id)))return {...empty,issues:["Assessment refers to a missing budget line."]};
 let confirmed=0,unresolved=0;const issues=[],detail=[];
 for(const row of rows){
 const a=assessments[row.id];let c=0,u=row.amount;let reason="";
 if(!a||!a.verified||!String(a.rationale||"").trim()||!String(a.authority||"").trim()||!String(a.evidence||"").trim()){reason="Unreviewed or missing reviewer evidence/authority."}
 else if(a.status==="allowable"){u=0}
 else if(a.status==="unallowable"){c=row.amount;u=0}
 else if(a.status==="partial"||a.status==="mixed"){
 const n=a.confirmed;
 if(!Number.isSafeInteger(n)||n<0||n>row.amount||(a.status==="partial"&&(n===0||n===row.amount))){reason="Invalid supported allocation."}
 else {c=n;u=a.status==="mixed"?row.amount-n:0;if(u)reason="Unresolved portion requires itemization."}
 } else if(a.status==="unresolved"){reason="Unresolved line."}
 else {reason="Invalid classification."}
 if(reason)issues.push(row.id+": "+reason);
 confirmed+=c;unresolved+=u;detail.push({id:row.id,confirmed:c,unresolved:u,assessment:a||null});
 }
 const maximum=confirmed+unresolved,result=confirmed*4>request?"TRUE":maximum*4<=request?"FALSE":"UNABLE TO DETERMINE";
 return {result,confirmed,unresolved,maximum,confirmedRatio:confirmed/request,maximumRatio:maximum/request,potentialReduction:result==="FALSE"&&unresolved===0?confirmed:null,issues,detail};
}
