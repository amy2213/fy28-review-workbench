import {bucket} from '../engine/risks.mjs';
// Coverage is about draft targets, not a verified review or policy decision.
export function draftCoverage(pkg,recommendations,phase){
 const rows=pkg.record.evidence.filter(e=>e.type==='budget-source'&&e.verified===true);
 const proposals=recommendations.filter(p=>p.kind!=='question');
 const targetIds=kind=>new Set(proposals.filter(p=>p.kind===kind).map(p=>p.target));
 const missing=(kind,items)=>items.filter(x=>!targetIds(kind).has(x.id)).map(x=>x.id);
 const unresolved=proposals.filter(p=>p.status==='unresolved').length;
 const questions=recommendations.length-proposals.length;
 const common={phase,draftCount:proposals.length,questions,unresolved,reviewerVerificationRequired:true};
 if(phase==='initial'){
  const serviceCandidates=proposals.filter(p=>p.kind==='service').length;
  const missingExpenseIds=missing('expense',rows);
  return {...common,status:!proposals.length?'CLARIFICATIONS_ONLY':!serviceCandidates||missingExpenseIds.length||unresolved?'PARTIAL_DRAFT':'TARGETS_PRESENT',serviceCandidates,missingExpenseIds,serviceInventoryCertified:false};
 }
 const missingExperienceIds=missing('experience',pkg.verifiedServices);
 const missingDeliveryIds=missing('delivery',rows);
 let candidatePairs=0;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){const a=bucket(rows[i].category),b=bucket(rows[j].category);if(a&&b&&a!==b)candidatePairs++}
 const comparedPairs=proposals.filter(p=>p.kind==='pair').length;
 const unknownCategoryIds=rows.filter(r=>!bucket(r.category)).map(r=>r.id);
 const unassessedPairs=Math.max(0,candidatePairs-comparedPairs);
 return {...common,status:!proposals.length?'CLARIFICATIONS_ONLY':missingExperienceIds.length||missingDeliveryIds.length||unassessedPairs||unknownCategoryIds.length||unresolved?'PARTIAL_DRAFT':'TARGETS_PRESENT',missingExperienceIds,missingDeliveryIds,candidatePairs,comparedPairs,unassessedPairs,unknownCategoryIds,pairCoverageCertified:false};
}
