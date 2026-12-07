import {RULE_VERSION} from '../rules/core.mjs';
export function makeEvidence(input){
const evidence=[{id:"E-CURRENT",type:"current-services",text:String(input.current||"")},{id:"E-PROPOSED",type:"proposed-services",text:String(input.proposed||"")},{id:"E-ADDITIONAL",type:"additional",text:String(input.additional||"")}];
for(const r of input.rows||[])if(!r.excluded)evidence.push({id:r.id,type:"budget-source",text:r.source,category:r.category,item:r.item,amountCents:r.amount,verified:r.verified===true});
return {schemaVersion:1,ruleVersion:RULE_VERSION,requestId:String(input.requestId||""),category:input.category,serviceCategory:String(input.serviceCategory||""),requestedAmountCents:input.requestedAmountCents,evidence,objectiveResult:input.calculation,coverage:{budgetVerified:input.calculation?.result==="TRUE"||input.calculation?.result==="FALSE",currentPresent:!!String(input.current||"").trim(),proposedPresent:!!String(input.proposed||"").trim()}};
}
