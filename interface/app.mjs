import {draftCoverage} from '../automation/coverage.mjs';
import {cents,classify,calculate,parse} from '../engine/budget.mjs';
const $=id=>document.getElementById(id);
let rows=[],original="";
const fmt=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100);
function results(){const stale=$('raw').value!==original;const r=calculate(cents($('requested').value),rows.filter(x=>!x.excluded),$('complete').checked&&!stale&&rows.every(x=>x.verified));const resultText='ELIG-005G · FY28 RFA §5.5(g)\nCaptured total: '+fmt(r.sum)+'\nIncluded costs: '+fmt(r.included)+'\nPercentage: '+(r.ratio===null?'Unavailable':(r.ratio*100).toFixed(4)+'%')+'\nDetermination: '+r.result+(stale?'\nBudget source changed: reparse required.':'');if($('result').textContent!==resultText)$('result').textContent=resultText;return r}
function render(){const container=$('rows');container.replaceChildren();for(const row of rows){const div=document.createElement('div');div.className='line';const source=document.createElement('p');source.textContent=row.id+' · '+row.source;div.append(source);const field=(label,val,change)=>{const l=document.createElement('label');l.textContent=label;const e=document.createElement('input');e.value=val;e.addEventListener('input',()=>{change(e.value);row.verified=false;$('complete').checked=false;verify.checked=false;results()});l.append(e);div.append(l);return e};field('Category',row.category,v=>{row.category=v;row.included=classify(v,row.item);select.value=String(row.included)});field('Line item',row.item,v=>{row.item=v;row.included=classify(row.category,v);select.value=String(row.included)});field('Amount ($)',row.amount===null?'':(row.amount/100).toFixed(2),v=>row.amount=cents(v));const select=document.createElement('select');for(const [v,t] of [['null','Unresolved classification'],['true','Included in excess funding'],['false','Excluded from excess funding']]){const o=document.createElement('option');o.value=v;o.textContent=t;select.append(o)}select.value=String(row.included);select.onchange=()=>{row.included=select.value==='null'?null:select.value==='true';row.verified=false;verify.checked=false;$('complete').checked=false;results()};div.append(select);const checkbox=(label,checked,handler)=>{const l=document.createElement('label'),e=document.createElement('input');e.type='checkbox';e.checked=checked;e.onchange=()=>handler(e.checked);l.append(e,document.createTextNode(' '+label));div.append(l);return e};checkbox('Exclude non-expense source row (heading/subtotal)',!!row.excluded,v=>{row.excluded=v;row.verified=false;verify.checked=false;$('complete').checked=false;results()});const verify=checkbox('Verified against source',row.verified,v=>{row.verified=v;$('complete').checked=false;results()});container.append(div)}results()}
$('demo').onclick=()=>{$('rid').value='DEMO-001';$('cat').value='VMH';$('requested').value='190000';$('current').value='Fictional counseling services';$('proposed').value='Fictional clinical counseling';$('raw').value="Salary & Fringe\tCounselor\t150000\nSupplies\tProgram supplies\t5000\nODC\tSoftware\t5000\nODC\tMarketing & Outreach\t10000\nIDC\tAdministrative & Facilities\t20000";read()};
function read(){original=$('raw').value;rows=parse(original);$('complete').checked=false;render()}
$('parse').onclick=read;
$('raw').oninput=$('requested').oninput=()=>{$('complete').checked=false;results()};
$('complete').onchange=results;
$('export').onclick=()=>{const data={version:'0.3-candidate',syntheticOnly:true,requestId:$('rid').value,category:$('cat').value,requestedAmountCents:cents($('requested').value),current:$('current').value,proposed:$('proposed').value,source:original,unparsedSource:$('raw').value,rows,calculation:results(),otherRules:'Not reviewed'};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='review-evidence.json';a.click();URL.revokeObjectURL(u)};results();

import {RULES,CATEGORIES} from '../rules/core.mjs';
import {makeEvidence} from '../data/evidence.mjs';
import {makePackage,validateResponse} from '../ai/exchange.mjs';
let activePackage=null, snapshot="",draft=null;
function currentRecord(){return makeEvidence({requestId:$('rid').value,category:$('cat').value,serviceCategory:$('serviceCategory').value,requestedAmountCents:cents($('requested').value),current:$('current').value,proposed:$('proposed').value,additional:$('additional').value,rows,calculation:results()})}
function renderRules(){const div=$('ruleList');div.replaceChildren();const p=document.createElement('p');p.textContent='Annex B Appendix '+CATEGORIES[$('cat').value].appendix+' · '+CATEGORIES[$('cat').value].scope.join(', ');div.append(p);for(const rule of RULES){const d=document.createElement('p');d.textContent=rule.id+' · '+rule.authority+' · '+rule.test;div.append(d)}}
$('cat').addEventListener('change',renderRules);renderRules();
$('makePackage').onclick=()=>{try{const record=currentRecord();activePackage=makePackage(record,crypto.randomUUID());snapshot=JSON.stringify(record);draft=null;$('package').value=JSON.stringify(activePackage,null,2);$('response').value='';$('aiStatus').textContent='Package generated. Awaiting manual AI response.'}catch(e){activePackage=null;draft=null;$('package').value='';$('aiStatus').textContent=e.message}};
$('validateAI').onclick=()=>{draft=null;if(!activePackage||snapshot!==JSON.stringify(currentRecord())){$('aiStatus').textContent='No current package. Generate a new package after changes.';return}try{const response=JSON.parse($('response').value);const check=validateResponse(activePackage,response);if(!check.ok){$('aiStatus').textContent=check.errors.join('\n');return}draft=response;$('aiStatus').textContent='STRUCTURALLY VALID DRAFT — NOT APPROVED\n'+response.findings.map(f=>f.ruleId+' · '+f.determination+'\n'+f.rationale+'\n'+f.gap).join('\n\n')}catch(e){$('aiStatus').textContent='Invalid JSON: '+e.message}};
document.querySelector('main').addEventListener('input',e=>{if(activePackage&&!['response','package'].includes(e.target.id)){$('aiStatus').textContent='Input changed. Revalidate or regenerate package.';draft=null}});
$('export').onclick=()=>{const record=currentRecord();const data={version:'0.4-candidate',syntheticOnly:true,record,rawSource:original,currentRawSource:$('raw').value,rows,aiDraft:activePackage&&snapshot===JSON.stringify(record)?draft:null,approval:'NOT APPROVED',otherRules:'Contextual drafts only; no final determination'};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='review-evidence.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};


import {SCREEN,APPENDIX,hints} from '../rules/expense-screen.mjs';
import {expenseReview} from '../engine/allowability.mjs';
let expenseSnapshot='', expenseAssessments=Object.create(null);
function expenseKey(){return JSON.stringify({record:currentRecord(),raw:$('raw').value,original,rows})}
function expenseState(){const current=expenseSnapshot!==''&&expenseSnapshot===expenseKey();return expenseReview(cents($('requested').value),rows.filter(r=>!r.excluded),current?expenseAssessments:{},current&&currentRecord().coverage.budgetVerified)}
function showExpense(){const r=expenseState();$('expenseResult').textContent='ELIG-005H · RFA §5.5(h)\nConfirmed unallowable: '+(r.confirmed===null?'Unavailable':fmt(r.confirmed))+'\nUnresolved exposure: '+(r.unresolved===null?'Unavailable':fmt(r.unresolved))+'\nMaximum possible: '+(r.maximum===null?'Unavailable':fmt(r.maximum))+'\nConfirmed / maximum: '+(r.confirmedRatio===null?'Unavailable':(r.confirmedRatio*100).toFixed(4)+'% / '+(r.maximumRatio*100).toFixed(4)+'%')+'\nThreshold result: '+r.result+'\nSupported reduction candidate (only fully resolved and ≤25%): '+(r.potentialReduction===null?'Not finalized':fmt(r.potentialReduction))+'\n'+r.issues.join('\n');return r}
function renderExpenseCatalog(){const d=$('expenseCatalog');d.replaceChildren();const p=document.createElement('p');p.textContent=APPENDIX[$('cat').value];d.append(p);for(const [citation,title,question] of SCREEN){const p=document.createElement('p');p.textContent='RFA §'+citation+' · '+title+': '+question;d.append(p)}}
function renderExpense(){const d=$('expenseRows');d.replaceChildren();for(const row of rows.filter(r=>!r.excluded)){const a=expenseAssessments[row.id]||(expenseAssessments[row.id]={status:'unresolved',confirmed:null,rationale:'',authority:'',evidence:'',verified:false});const box=document.createElement('div');box.className='expense';const title=document.createElement('strong');title.textContent=row.id+' · '+row.item+' · '+fmt(row.amount);box.append(title);const source=document.createElement('p');source.textContent='Source: '+row.source;box.append(source);const suggestions=document.createElement('p');suggestions.textContent=hints(row).map(x=>x.citation+' — '+x.question).join('\n')||'No keyword match. Review the common checklist and appendix.';suggestions.style.whiteSpace='pre-wrap';box.append(suggestions);
const field=(label,element)=>{const l=document.createElement('label');l.textContent=label;l.append(element);box.append(l);return element};
const status=field('Expense classification',document.createElement('select'));for(const [value,label] of [['unresolved','Unresolved'],['allowable','Allowable'],['unallowable','Fully unallowable'],['partial','Partially unallowable — remainder allowable'],['mixed','Mixed — remainder unresolved']]){const o=document.createElement('option');o.value=value;o.textContent=label;status.append(o)}status.value=a.status;
const amount=field('Supported unallowable amount ($), for partial/mixed only',document.createElement('input'));amount.inputMode='decimal';amount.value=a.confirmed===null?'':(a.confirmed/100).toFixed(2);amount.disabled=!['partial','mixed'].includes(a.status);
const authority=field('Governing citation(s)',document.createElement('input'));authority.value=a.authority;
const evidence=field('Evidence and allocation basis (quote or source locator)',document.createElement('textarea'));evidence.value=a.evidence;
const rationale=field('Rationale / unresolved question',document.createElement('textarea'));rationale.value=a.rationale;
const verified=document.createElement('input');verified.type='checkbox';verified.checked=a.verified;field('Reviewer verified classification, evidence and allocation',verified);
function update(){a.status=status.value;a.confirmed=cents(amount.value);a.authority=authority.value;a.evidence=evidence.value;a.rationale=rationale.value;a.verified=false;verified.checked=false;amount.disabled=!['partial','mixed'].includes(a.status);showExpense()}
for(const e of [status,amount,authority,evidence,rationale])e.addEventListener('input',update);
verified.onchange=()=>{a.verified=verified.checked;showExpense()};d.append(box)}showExpense()}
$('startExpense').onclick=()=>{const key=expenseKey();if(!currentRecord().coverage.budgetVerified){$('expenseNotice').textContent='First verify and reconcile the complete budget.';showExpense();return}if(key!==expenseSnapshot){expenseAssessments=Object.create(null);expenseSnapshot=key}$('expenseNotice').textContent='Review all applicable conditions. Findings are draft calculations, not agency approval.';renderExpenseCatalog();renderExpense()};
$('cat').addEventListener('change',renderExpenseCatalog);renderExpenseCatalog();showExpense();
document.querySelector('main').addEventListener('input',e=>{if(!e.target.closest('#expenseRows')){if(expenseSnapshot&&expenseKey()!==expenseSnapshot){$('expenseNotice').textContent='Source changed. Refresh expense review; previous assessments cannot be reused automatically.';$('expenseRows').replaceChildren()}showExpense()}});
for(const id of ['parse','demo'])$(id).addEventListener('click',()=>{expenseSnapshot='';expenseAssessments=Object.create(null);$('expenseRows').replaceChildren();$('expenseNotice').textContent='Start expense review after verifying the budget.';showExpense()});
const priorGenerate=$('makePackage').onclick;
$('makePackage').onclick=()=>{priorGenerate();if(activePackage){activePackage.expenseScreen={common:SCREEN.map(([citation,title,question])=>({citation:'RFA §'+citation,title,question})),appendix:APPENDIX[$('cat').value],calculation:expenseState()};$('package').value=JSON.stringify(activePackage,null,2)}};
const previousValidate=$('validateAI').onclick;
$('validateAI').onclick=()=>{if(activePackage&&JSON.stringify(activePackage.expenseScreen?.calculation)!==JSON.stringify(expenseState())){draft=null;$('aiStatus').textContent='Expense review changed. Generate a new AI package.';return}previousValidate()};
$('response').addEventListener('input',()=>{draft=null;$('aiStatus').textContent='Response edited. Validate again.'});
$('export').onclick=()=>{const record=currentRecord(),expense=expenseState();const currentDraft=activePackage&&snapshot===JSON.stringify(record)&&JSON.stringify(activePackage.expenseScreen?.calculation)===JSON.stringify(expense)?draft:null;const data={version:'0.5-candidate',syntheticOnly:true,record,rawSource:original,currentRawSource:$('raw').value,rows,expenseReview:expense,aiDraft:currentDraft,approval:'NOT APPROVED',otherRules:'Contextual drafts only; no final determination'};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=u;link.download='review-evidence.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};


import {CATALOG,VERSION as CATALOG_VERSION} from '../rules/category-catalog.mjs';
import {fitReview} from '../engine/project-fit.mjs';
let serviceRows=[],serviceCounter=0,fitSnapshot='';
function fitKey(){return JSON.stringify(currentRecord())}
function selectedBranch(){return CATALOG[$('cat').value]?.find(b=>b.id===$('fitBranch').value)}
function fitState(){const record=currentRecord();return fitReview(record,$('fitBranch').value,fitSnapshot===fitKey()?serviceRows:[],$('fitComplete').checked&&fitSnapshot===fitKey())}
function showFit(){const r=fitState();$('fitResult').textContent='ELIG-005I · '+r.authority+'\nProject-fit draft: '+r.result+'\n'+r.issues.join('\n');return r}
function showCatalog(){const d=$('fitCatalog');d.replaceChildren();const b=selectedBranch();if(!b)return;const parts=[['Authority',[b.authority]],['Eligible service scope',b.services],['Review questions',b.questions],['Exclusions / prohibited items',b.exclusions],['Limits — confirm applicable unit and period',b.limits.map(l=>l.item+': '+[l.dollars!==undefined?fmt(l.dollars*100):'',l.months!==undefined?l.months+' months':'',l.maxParticipants!==undefined?l.maxParticipants+' participants':'',l.maxRequestPercent!==undefined?l.maxRequestPercent+'% of request':''].filter(Boolean).join(' / '))],['Stage and interpretation notes',b.stageNotes]];for(const [heading,items] of parts){if(!items.length)continue;const h=document.createElement('h4');h.textContent=heading;d.append(h);const ul=document.createElement('ul');for(const item of items){const li=document.createElement('li');li.textContent=item;ul.append(li)}d.append(ul)}}
function resetFit(){serviceRows=[];serviceCounter=0;fitSnapshot='';$('fitComplete').checked=false;$('fitServices').replaceChildren();showFit()}
function branchOptions(){const select=$('fitBranch');select.replaceChildren();for(const b of CATALOG[$('cat').value]){const o=document.createElement('option');o.value=b.id;o.textContent=b.name;select.append(o)}select.value=CATALOG[$('cat').value].find(b=>b.name===$('serviceCategory').value)?.id||'';if(!select.value){const o=document.createElement('option');o.value='';o.textContent='Select service branch';select.prepend(o);select.value=''}showCatalog();resetFit()}
function renderServiceRows(){const container=$('fitServices');container.replaceChildren();const record=currentRecord();for(const s of serviceRows){const d=document.createElement('div');d.className='expense';const t=document.createElement('strong');t.textContent=s.id;d.append(t);
const field=(name,e)=>{const l=document.createElement('label');l.textContent=name;l.append(e);d.append(l);return e};
const name=field('Proposed service or supporting activity',document.createElement('input'));name.value=s.name;
const ref=field('Source evidence',document.createElement('select'));for(const e of record.evidence){const o=document.createElement('option');o.value=e.id;o.textContent=e.id+' · '+(e.item||e.type);ref.append(o)}ref.value=s.evidenceId;
const quote=field('Exact source quotation',document.createElement('textarea'));quote.value=s.quote;
const status=field('Scope classification',document.createElement('select'));for(const [v,label] of [['unresolved','Unresolved'],['within','Within selected scope'],['outside','Outside selected scope'],['support','Supporting activity / not a stand-alone service']]){const o=document.createElement('option');o.value=v;o.textContent=label;status.append(o)}status.value=s.status;
const authority=field('Governing citation',document.createElement('input'));authority.value=s.authority;
const rationale=field('Reason / clarification needed',document.createElement('textarea'));rationale.value=s.rationale;
const checked=document.createElement('input');checked.type='checkbox';checked.checked=s.verified;field('I verified the service classification against original evidence and authority',checked);
function update(){Object.assign(s,{name:name.value,evidenceId:ref.value,quote:quote.value,status:status.value,authority:authority.value,rationale:rationale.value,verified:false});checked.checked=false;$('fitComplete').checked=false;showFit()}
for(const e of [name,ref,quote,status,authority,rationale])e.addEventListener('input',update);
checked.onchange=()=>{s.verified=checked.checked;$('fitComplete').checked=false;showFit()};
const remove=document.createElement('button');remove.textContent='Remove service';remove.onclick=()=>{serviceRows=serviceRows.filter(x=>x!==s);$('fitComplete').checked=false;renderServiceRows();showFit()};d.append(remove);container.append(d)}}
$('cat').addEventListener('change',branchOptions);
$('serviceCategory').addEventListener('input',branchOptions);
$('fitBranch').onchange=()=>{const b=selectedBranch();$('serviceCategory').value=b?.name||'';resetFit();showCatalog()};
$('addService').onclick=()=>{const b=selectedBranch();if(!b){$('fitResult').textContent='Select the applicable service branch first.';return}if(fitSnapshot!==fitKey()){serviceRows=[];serviceCounter=0;fitSnapshot=fitKey()}serviceRows.push({id:'S'+String(++serviceCounter).padStart(3,'0'),name:'',evidenceId:'E-PROPOSED',quote:'',status:'unresolved',authority:b.authority,rationale:'',verified:false});$('fitComplete').checked=false;renderServiceRows();showFit()};
$('fitComplete').onchange=showFit;
document.querySelector('main').addEventListener('input',e=>{if(!e.target.closest('#fitServices')&&!['fitComplete','fitBranch','package','response'].includes(e.target.id)&&fitSnapshot&&fitSnapshot!==fitKey())resetFit()});
for(const id of ['demo','parse'])$(id).addEventListener('click',()=>{branchOptions();resetFit()});
branchOptions();
const genV05=$('makePackage').onclick;
$('makePackage').onclick=()=>{genV05();if(activePackage){activePackage.categoryScreen={version:CATALOG_VERSION,branches:CATALOG[$('cat').value],selected: selectedBranch()?.id||null,projectFit:fitState()};$('package').value=JSON.stringify(activePackage,null,2)}};
const validateV05=$('validateAI').onclick;
$('validateAI').onclick=()=>{if(activePackage&&JSON.stringify(activePackage.categoryScreen?.projectFit)!==JSON.stringify(fitState())){draft=null;$('aiStatus').textContent='Project-fit evidence changed. Generate a new package.';return}validateV05()};
$('export').onclick=()=>{const record=currentRecord(),expense=expenseState(),projectFit=fitState();const currentDraft=activePackage&&snapshot===JSON.stringify(record)&&JSON.stringify(activePackage.expenseScreen?.calculation)===JSON.stringify(expense)&&JSON.stringify(activePackage.categoryScreen?.projectFit)===JSON.stringify(projectFit)?draft:null;const data={version:'0.6-candidate',syntheticOnly:true,record,rawSource:original,currentRawSource:$('raw').value,rows,expenseReview:expense,categoryCatalogVersion:CATALOG_VERSION,projectFit,aiDraft:currentDraft,approval:'NOT APPROVED',otherRules:'Contextual drafts only; no final determination'};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=u;link.download='review-evidence.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};


import {riskReview,bucket} from '../engine/risks.mjs';
let riskSnapshot='',riskInputs={experience:{},delivery:{},pairs:[]};
function riskKey(){return JSON.stringify({record:currentRecord(),fit:fitState(),completeServices:$('fitComplete').checked})}
function riskState(){const current=riskSnapshot!==''&&riskSnapshot===riskKey();return riskReview(currentRecord(),fitState(),{...(current?riskInputs:{experience:{},delivery:{},pairs:[]}),completeServices:current&&$('fitComplete').checked,completeExperience:current&&$('risk11Complete').checked,completeDelivery:current&&$('risk12Complete').checked,completePairs:current&&$('risk13Complete').checked})}
function showRisk(){const r=riskState();$('riskResult').textContent=r.findings.map(f=>f.rule+' · '+f.result+'\n'+f.issues.join('\n')).join('\n\n')+'\n\n'+r.scope;return r}
function freshAssessment(){return {status:'unresolved',rationale:'',verified:false,evidence:[]}}
function clearRisk(){riskSnapshot='';riskInputs={experience:{},delivery:{},pairs:[]};for(const id of ['risk11Rows','risk12Rows','risk13Rows'])$(id).replaceChildren();for(const id of ['risk11Complete','risk12Complete','risk13Complete'])$(id).checked=false;showRisk()}
function riskCard(parent,title,a,options,completeId,setup){const d=document.createElement('div');d.className='expense';const h=document.createElement('strong');h.textContent=title;d.append(h);const field=(label,e)=>{const l=document.createElement('label');l.textContent=label;e.setAttribute('aria-label',label);l.append(e);d.append(l);return e};
const invalidate=()=>{a.verified=false;verified.checked=false;$(completeId).checked=false;draft=null;showRisk()};
if(setup)setup(d,field,invalidate);
const status=field('Classification',document.createElement('select'));for(const [v,t] of options){const o=document.createElement('option');o.value=v;o.textContent=t;status.append(o)}status.value=a.status;
const rationale=field('Reason and authority (RFA Table B)',document.createElement('textarea'));rationale.value=a.rationale;
const evidence=field('Evidence: one exact source quotation per line, in ID | quotation format',document.createElement('textarea'));evidence.value=a.evidence.map(e=>e.id+' | '+e.quote).join('\n');const refs=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Available original evidence IDs';refs.append(summary);for(const e of currentRecord().evidence){const p=document.createElement('p');p.textContent=e.id+' · '+e.text;refs.append(p)}d.append(refs);
const verified=document.createElement('input');verified.type='checkbox';verified.checked=a.verified;field('I verified this classification against original evidence',verified);
function update(){a.status=status.value;a.rationale=rationale.value;a.evidence=evidence.value.split(/\r?\n/).filter(x=>x.trim()).map(x=>{const i=x.indexOf('|');return i<0?{id:'',quote:x.trim()}:{id:x.slice(0,i).trim(),quote:x.slice(i+1).trim()}});invalidate()}
for(const x of [status,rationale,evidence])x.addEventListener('input',update);
verified.onchange=()=>{a.verified=verified.checked;$(completeId).checked=false;draft=null;showRisk()};parent.append(d);return d}
function renderRisks(){const a=$('risk11Rows'),b=$('risk12Rows'),c=$('risk13Rows');a.replaceChildren();b.replaceChildren();c.replaceChildren();const record=currentRecord(),budget=record.evidence.filter(e=>e.type==='budget-source');
for(const s of fitState().services.filter(s=>s.valid&&['within','outside'].includes(s.status))){const x=riskInputs.experience[s.id]||(riskInputs.experience[s.id]=freshAssessment());riskCard(a,s.id+' · '+s.name,x,[['unresolved','Unresolved'],['demonstrated','Experience demonstrated'],['none','No demonstrated experience after full review']],'risk11Complete')}
for(const r of budget){const x=riskInputs.delivery[r.id]||(riskInputs.delivery[r.id]=freshAssessment());riskCard(b,r.id+' · '+r.item,x,[['unresolved','Unresolved'],['purchased','Grant-funded purchased/contracted client service'],['not-purchased','Not a purchased/contracted client service']],'risk12Complete')}
for(const p of riskInputs.pairs){const d=riskCard(c,'Cross-category service comparison',p,[['unresolved','Unresolved'],['similar','Similar client services'],['distinct','Distinct services / not comparable']],'risk13Complete',(d,field,invalidate)=>{for(const key of ['left','right']){const select=field(key==='left'?'First budget row':'Second budget row',document.createElement('select'));const blank=document.createElement('option');blank.value='';blank.textContent='Select row';select.append(blank);for(const r of budget){const o=document.createElement('option');o.value=r.id;o.textContent=r.id+' · '+r.category+' · '+r.item;select.append(o)}select.value=p[key];select.onchange=()=>{p[key]=select.value;invalidate()}}});const del=document.createElement('button');del.textContent='Remove comparison';del.onclick=()=>{riskInputs.pairs=riskInputs.pairs.filter(x=>x!==p);$('risk13Complete').checked=false;draft=null;renderRisks();showRisk()};d.append(del)}
showRisk()}
$('startRisk').onclick=()=>{if(!currentRecord().coverage.budgetVerified){$('riskNotice').textContent='Verify and reconcile the budget first.';return}const key=riskKey();if(key!==riskSnapshot){clearRisk();riskSnapshot=key}$('riskNotice').textContent='Review each service and budget line. For Risk 13, compare semantic service content, not just labels. Ordinary creditor payments are not automatically classified; resolve unclear interpretations with the reviewer.';renderRisks()};
$('addRiskPair').onclick=()=>{if(!riskSnapshot||riskSnapshot!==riskKey()){$('riskNotice').textContent='Start or refresh risk review first.';return}riskInputs.pairs.push({...freshAssessment(),left:'',right:''});$('risk13Complete').checked=false;draft=null;renderRisks()};
for(const id of ['risk11Complete','risk12Complete','risk13Complete'])$(id).onchange=()=>{draft=null;showRisk()};
document.querySelector('main').addEventListener('input',e=>{if(!e.target.closest('#risk11Rows,#risk12Rows,#risk13Rows')&&riskSnapshot&&riskSnapshot!==riskKey()){clearRisk();$('riskNotice').textContent='Source or service inventory changed. Refresh risk review.'}});
for(const id of ['demo','parse'])$(id).addEventListener('click',clearRisk);
$('fitServices').addEventListener('click',()=>{if(riskSnapshot&&riskSnapshot!==riskKey())clearRisk()});
showRisk();
const genV06=$('makePackage').onclick;
$('makePackage').onclick=()=>{genV06();if(activePackage){activePackage.riskScreen=riskState();$('package').value=JSON.stringify(activePackage,null,2)}};
const validateV06=$('validateAI').onclick;
$('validateAI').onclick=()=>{if(activePackage&&JSON.stringify(activePackage.riskScreen)!==JSON.stringify(riskState())){draft=null;$('aiStatus').textContent='Risk review changed. Generate a new package.';return}validateV06()};
$('export').onclick=()=>{const record=currentRecord(),expense=expenseState(),projectFit=fitState(),risks=riskState();const currentDraft=activePackage&&snapshot===JSON.stringify(record)&&JSON.stringify(activePackage.expenseScreen?.calculation)===JSON.stringify(expense)&&JSON.stringify(activePackage.categoryScreen?.projectFit)===JSON.stringify(projectFit)&&JSON.stringify(activePackage.riskScreen)===JSON.stringify(risks)?draft:null;const data={version:'0.7-candidate',syntheticOnly:true,record,rawSource:original,currentRawSource:$('raw').value,rows,expenseReview:expense,categoryCatalogVersion:CATALOG_VERSION,projectFit,risks,aiDraft:currentDraft,approval:'NOT APPROVED',otherRules:'Three of fifteen risks; no overall eligibility'};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=u;link.download='review-evidence.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};


import {audit} from '../qa/audit.mjs';
function getAuditInput(){const record=currentRecord(),expense=expenseState(),fit=fitState(),risks=riskState();const aiUsed=!!activePackage||!!$('response').value.trim();const aiCurrent=!!draft&&!!activePackage&&snapshot===JSON.stringify(record)&&JSON.stringify(activePackage.expenseScreen?.calculation)===JSON.stringify(expense)&&JSON.stringify(activePackage.categoryScreen?.projectFit)===JSON.stringify(fit)&&JSON.stringify(activePackage.riskScreen)===JSON.stringify(risks);const riskCurrent=!!riskSnapshot&&riskSnapshot===riskKey();return {record,rows,raw:$('raw').value,original,complete:$('complete').checked,expense,fit,risks,completeServices:fitSnapshot===fitKey()&&$('fitComplete').checked,completeExperience:riskCurrent&&$('risk11Complete').checked,completeDelivery:riskCurrent&&$('risk12Complete').checked,completePairs:riskCurrent&&$('risk13Complete').checked,aiUsed,aiCurrent,aiDraft:aiCurrent?draft:null}}
function runQA(){const r=audit(getAuditInput());$('qaStatus').textContent=r.status+' · '+r.blockers+' blocking issue'+(r.blockers===1?'':'s')+' · '+r.review+' review item'+(r.review===1?'':'s');const d=$('qaIssues');d.replaceChildren();for(const i of r.issues){const card=document.createElement('div');card.className='expense';const h=document.createElement('strong');h.textContent=i.severity+' · '+i.code+' · '+i.rule;const p=document.createElement('p');p.textContent=i.message+(i.refs.length?' ['+i.refs.join(', ')+']':'');card.append(h,p);d.append(card)}$('qaFindings').textContent=r.findings.map(f=>f.rule+' · '+(f.result||'UNRESOLVED')).join('\n')+'\n\n'+r.scope;return r}
$('runQA').onclick=runQA;
$('discardAI').onclick=()=>{activePackage=null;snapshot='';draft=null;$('package').value='';$('response').value='';$('aiStatus').textContent='AI exchange discarded; rules mode active.';runQA()};
function markQAStale(){$('qaStatus').textContent='Inputs may have changed. Run quality checks again.';$('qaIssues').replaceChildren();$('qaFindings').textContent=''}
document.querySelector('main').addEventListener('input',markQAStale);
document.querySelector('main').addEventListener('change',markQAStale);
document.querySelector('main').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'&&!['runQA','discardAI','export'].includes(e.target.id))markQAStale()});
$('export').onclick=()=>{const i=getAuditInput(),qa=audit(i);const data={version:'0.8-candidate',syntheticOnly:true,record:i.record,rawSource:i.original,currentRawSource:i.raw,rows:i.rows,expenseReview:i.expense,categoryCatalogVersion:CATALOG_VERSION,projectFit:i.fit,risks:i.risks,aiDraft:i.aiDraft,qa,approval:'NOT APPROVED',otherRules:'Three of fifteen risks; no overall eligibility'};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=u;link.download='review-evidence.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};


import {proposalPackage,validateProposals,applicationPatch,clarificationQueue} from '../ai/recommendations.mjs';
let recommendationPackage=null,recommendationKey='',recommendations=[],recommendationHistory=[];
function proposalKey(){return JSON.stringify({record:currentRecord(),branch:selectedBranch()?.id||null})}
function proposalCurrent(){return !!recommendationPackage&&recommendationKey===proposalKey()}
function verifiedServiceTargets(){return fitState().services.filter(s=>s.valid&&['within','outside'].includes(s.status)).map(s=>({id:s.id,name:s.name,status:s.status,evidenceId:s.evidenceId,quote:s.quote}))}
function showQueue(){const q=clarificationQueue(audit(getAuditInput()),proposalCurrent()?recommendations:[]),d=$('questionQueue');d.replaceChildren();for(const item of q){const p=document.createElement('p');p.textContent=(item.priority===1?'1 · Blocking':item.priority===2?'2 · Review':'3 · AI clarification')+' · '+item.rule+' · '+item.text+(item.refs.length?' ['+item.refs.join(', ')+']':'');d.append(p)}if(!q.length)d.textContent='No automated review questions currently identified.';return q}
function applyProposal(p){
 if(!proposalCurrent())throw Error('Source changed; generate a fresh recommendation package.');
 const patch=applicationPatch(p);if(!patch)throw Error('Questions cannot populate determinations.');
 if(p.kind==='service'){
  if(fitSnapshot!==fitKey()){resetFit();fitSnapshot=fitKey()}
  if(serviceRows.some(s=>s.name.trim().toLowerCase()===p.name.trim().toLowerCase()))throw Error('A service with this name already exists. Edit it manually to avoid overwriting evidence.');
  serviceRows.push({id:'S'+String(++serviceCounter).padStart(3,'0'),...patch});$('fitComplete').checked=false;renderServiceRows();showFit();
  if(riskSnapshot&&riskSnapshot!==riskKey()){clearRisk();$('riskNotice').textContent='Service inventory changed; refresh risk review.'}
 }else if(p.kind==='expense'){
  const k=expenseKey();if(expenseSnapshot!==k){expenseAssessments=Object.create(null);expenseSnapshot=k}
  if(expenseAssessments[p.target]?.verified)throw Error('Verified expense exists; edit it manually if needed.');
  expenseAssessments[p.target]=patch;renderExpenseCatalog();renderExpense();
 }else{
  if(p.kind==='experience'){
   const prior=recommendationPackage.verifiedServices.find(s=>s.id===p.target),now=verifiedServiceTargets().find(s=>s.id===p.target);
   if(!prior||JSON.stringify(prior)!==JSON.stringify(now))throw Error('Service changed or is not verified. Regenerate package after service review.');
  }
  if(riskSnapshot!==riskKey()){clearRisk();riskSnapshot=riskKey()}
  if(p.kind==='experience'){if(riskInputs.experience[p.target]?.verified)throw Error('Verified experience exists; edit it manually.');riskInputs.experience[p.target]=patch;$('risk11Complete').checked=false}
  if(p.kind==='delivery'){if(riskInputs.delivery[p.target]?.verified)throw Error('Verified delivery exists; edit it manually.');riskInputs.delivery[p.target]=patch;$('risk12Complete').checked=false}
  if(p.kind==='pair'){const key=[p.left,p.right].sort().join('|');if(riskInputs.pairs.some(x=>[x.left,x.right].sort().join('|')===key))throw Error('Comparison exists; edit it manually.');riskInputs.pairs.push(patch);$('risk13Complete').checked=false}
  renderRisks();showRisk()
 }
 draft=null;markQAStale()
}
function renderRecommendations(){const d=$('proposalCards');d.replaceChildren();for(const p of recommendations){const card=document.createElement('div');card.className='expense';const title=document.createElement('strong');title.textContent=p.kind.toUpperCase()+' · '+(p.target||p.name||[p.left,p.right].filter(Boolean).join(' / ')||p.rule)+' · '+(p.status||'question')+' · '+(p.disposition||'pending');const body=document.createElement('p');body.textContent=[p.question,p.rationale,p.authority,p.confirmed!==null?'Proposed allocation: '+fmt(p.confirmed):'',...p.evidence.map(e=>e.id+' | '+e.quote)].filter(Boolean).join('\n');body.style.whiteSpace='pre-wrap';card.append(title,body);if(!p.disposition){const accept=document.createElement('button');accept.textContent=p.kind==='question'?'Keep clarification':'Apply as unverified draft';accept.onclick=()=>{try{if(!proposalCurrent())throw Error('Source changed; regenerate package.');if(p.kind!=='question')applyProposal(p);p.disposition=p.kind==='question'?'retained':'applied';recommendationHistory.push({packageId:recommendationPackage.packageId,proposal:p.id,disposition:p.disposition});$('proposalStatus').textContent='Recorded '+p.disposition+'. Verify and correct populated fields in the corresponding review section.';renderRecommendations();showQueue()}catch(e){$('proposalStatus').textContent=e.message}};const reject=document.createElement('button');reject.textContent='Reject';reject.onclick=()=>{p.disposition='rejected';recommendationHistory.push({packageId:recommendationPackage.packageId,proposal:p.id,disposition:'rejected'});renderRecommendations();showQueue()};card.append(accept,reject)}d.append(card)}}
$('proposalGenerate').onclick=()=>{try{const r=currentRecord();recommendationPackage=proposalPackage(r,selectedBranch(),verifiedServiceTargets(),{core:RULES,expense:SCREEN.map(([citation,title,question])=>({citation,title,question})),category:CATALOG[r.category]},crypto.randomUUID());recommendationKey=proposalKey();recommendations=[];$('proposalPackage').value=JSON.stringify(recommendationPackage,null,2);$('proposalResponse').value='';$('proposalStatus').textContent='Package ready. Paste into an authorized AI tool, then import its JSON.';renderRecommendations();showQueue()}catch(e){recommendationPackage=null;recommendations=[];$('proposalPackage').value='';$('proposalStatus').textContent=e.message;renderRecommendations()}};
$('proposalResponse').addEventListener('input',()=>{recommendations=[];renderRecommendations();$('proposalStatus').textContent='Response edited; validate before applying.'});
$('proposalValidate').onclick=()=>{try{if(!proposalCurrent())throw Error('No current recommendation package.');const v=validateProposals(recommendationPackage,JSON.parse($('proposalResponse').value));if(!v.ok)throw Error(v.errors.join('\n'));recommendations=v.recommendations.map(p=>({...p,disposition:recommendationHistory.find(x=>x.packageId===recommendationPackage.packageId&&x.proposal===p.id)?.disposition||null}));$('proposalStatus').textContent=recommendations.length+' validated draft suggestions. No reviewer verification has been set.';renderRecommendations();showQueue()}catch(e){recommendations=[];renderRecommendations();$('proposalStatus').textContent=e.message}};
$('queueRefresh').onclick=showQueue;
document.querySelector('main').addEventListener('input',e=>{if(recommendationPackage&&!proposalCurrent()){$('proposalStatus').textContent='Source changed. Generate a new package before applying recommendations.';$('proposalCards').replaceChildren()}});
const oldExportV08=$('export').onclick;
$('export').onclick=()=>{const i=getAuditInput(),qa=audit(i);const data={version:'0.9-candidate',syntheticOnly:true,record:i.record,rawSource:i.original,currentRawSource:i.raw,rows:i.rows,expenseReview:i.expense,categoryCatalogVersion:CATALOG_VERSION,projectFit:i.fit,risks:i.risks,aiDraft:i.aiDraft,qa,recommendations:proposalCurrent()?recommendations:[],recommendationPackageId:proposalCurrent()?recommendationPackage.packageId:null,recommendationHistory,clarifications:clarificationQueue(qa,proposalCurrent()?recommendations:[]),approval:'NOT APPROVED',otherRules:'Three of fifteen risks; no overall eligibility'};const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=u;link.download='review-evidence.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};


import {HEADERS,issueKey,approve,approvedBundle,csv,docx} from '../exports/output.mjs';
import {RELEASE_VERSION} from '../release/version.mjs';
let approvedReview=null,resolutionSnapshot='',resolutionNotes=Object.create(null);
function outputData(){const i=getAuditInput(),qa=audit(i),rec=proposalCurrent()?recommendations:[];return {version:RELEASE_VERSION,syntheticOnly:true,record:i.record,rawSource:i.original,currentRawSource:i.raw,rows:i.rows,expenseReview:i.expense,categoryCatalogVersion:CATALOG_VERSION,projectFit:i.fit,risks:i.risks,aiDraft:i.aiDraft,qa,recommendations:rec,recommendationPackageId:proposalCurrent()?recommendationPackage.packageId:null,recommendationHistory,clarifications:clarificationQueue(qa,rec),recommendationOpen:!!recommendationPackage&&(!proposalCurrent()||!rec.length||rec.some(p=>!p.disposition||p.disposition==='retained')),otherRules:'Three of fifteen risks; no overall eligibility'} }
function clearApproval(){approvedReview=null;for(const id of ['finalCSV','finalWord','finalEvidence'])$(id).disabled=true;$('approvalStatus').textContent='Not approved or review changed; prepare and approve current findings.'}
function prepareApproval(){const data=outputData(),key=JSON.stringify(data);if(key!==resolutionSnapshot){resolutionSnapshot=key;resolutionNotes=Object.create(null);$('reviewAttest').checked=false;clearApproval()}runQA();const d=$('approvalResolutions');d.replaceChildren();for(const issue of data.qa.issues){const p=document.createElement('p');p.textContent=issue.severity+' · '+issue.rule+' · '+issue.message;d.append(p);if(issue.severity==='REVIEW'){const field=document.createElement('textarea');field.placeholder='Document resolution and supporting evidence';const k=issueKey(issue);field.value=resolutionNotes[k]||'';field.oninput=()=>{resolutionNotes[k]=field.value;clearApproval()};d.append(field)}}if(!data.qa.issues.length)d.textContent='No current structural QA issues.';if(data.recommendationOpen){const p=document.createElement('p');p.textContent='Resolve or explicitly discard pending AI recommendations and retained clarification questions.';d.append(p)}}
$('prepareApproval').onclick=prepareApproval;
$('discardRecommendations').onclick=()=>{if(recommendationPackage){for(const p of recommendations.filter(p=>!p.disposition||p.disposition==='retained'))recommendationHistory.push({packageId:recommendationPackage.packageId,proposal:p.id,disposition:'discarded for approval'});recommendationHistory.push({packageId:recommendationPackage.packageId,disposition:'exchange discarded',priorRecommendations:JSON.parse(JSON.stringify(recommendations))})}recommendationPackage=null;recommendationKey='';recommendations=[];$('proposalPackage').value='';$('proposalResponse').value='';$('proposalStatus').textContent='Remaining suggestions discarded; any applied drafts remain subject to verification.';renderRecommendations();showQueue();prepareApproval()};
$('approveReview').onclick=()=>{try{const d=outputData();if(resolutionSnapshot!==JSON.stringify(d))throw Error('Review changed; prepare approval again.');approvedReview=approve(d,resolutionNotes,$('reviewerName').value,$('reviewAttest').checked,new Date().toISOString());$('approvalStatus').textContent=approvedReview.status+' · '+approvedReview.at;for(const id of ['finalCSV','finalWord','finalEvidence'])$(id).disabled=false}catch(e){clearApproval();$('approvalStatus').textContent=e.message}};
for(const [i,h] of HEADERS.entries()){const l=document.createElement('label');l.textContent='Field '+(i+1);const e=document.createElement('input');e.id='outputHeader'+i;e.value=h;l.append(e);$('outputHeaders').append(l)}
function downloadOutput(content,type,name){const url=URL.createObjectURL(new Blob([content],{type})),link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportApproved(kind){try{const b=approvedBundle(outputData(),approvedReview);if(kind==='csv')downloadOutput(csv(b,HEADERS.map((_,i)=>$('outputHeader'+i).value)),'text/csv;charset=utf-8','review-results.csv');else if(kind==='word')downloadOutput(docx(b),'application/vnd.openxmlformats-officedocument.wordprocessingml.document','review-report.docx');else downloadOutput(JSON.stringify(b,null,2),'application/json','review-evidence-approved.json')}catch(e){$('approvalStatus').textContent=e.message;if(!approvedReview||approvedReview.snapshot!==JSON.stringify(outputData()))clearApproval()}}
$('finalCSV').onclick=()=>exportApproved('csv');$('finalWord').onclick=()=>exportApproved('word');$('finalEvidence').onclick=()=>exportApproved('json');
document.querySelector('main').addEventListener('input',e=>{if(!e.target.id.startsWith('outputHeader'))clearApproval()});
document.querySelector('main').addEventListener('change',e=>{if(!e.target.id.startsWith('outputHeader'))clearApproval()});
document.querySelector('main').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'&&!e.target.closest('#approvalSection')&&!['export','runQA','queueRefresh'].includes(e.target.id))clearApproval()});
$('export').onclick=()=>downloadOutput(JSON.stringify({...outputData(),approval:'NOT APPROVED — DRAFT EVIDENCE'},null,2),'application/json','review-evidence-draft.json');

// Read-only dashboard adapter; no change to review state or approval logic.
export function readDashboardState(){const input=getAuditInput();return {input,qa:audit(input)}}

// Read-only contextual view of current evidence, validated recommendations and QA.
export function readContextState(){const {input,qa}=readDashboardState();const current=proposalCurrent();const targets=verifiedServiceTargets();const rec=current?recommendations.filter(p=>p.kind!=='experience'||JSON.stringify(targets.find(s=>s.id===p.target))===JSON.stringify(recommendationPackage.verifiedServices.find(s=>s.id===p.target))):[];return {input,qa,branch:selectedBranch()||null,recommendationCurrent:current,recommendations:rec}}


import {GATEWAY_ENABLED} from '../automation/config.mjs';
import {requestDraft} from '../automation/client.mjs';
let integratedPackageId=null,integratedPhase=null,integratedBusy=false;
const pendingIntegrated=()=>recommendationPackage&&recommendations.some(p=>!p.disposition||p.disposition==='retained');
function refreshIntegrated(){
 $('runIntegratedAI').disabled=!GATEWAY_ENABLED||integratedBusy;
 $('applyIntegratedAI').disabled=!GATEWAY_ENABLED||integratedBusy||!integratedPackageId||recommendationPackage?.packageId!==integratedPackageId||!proposalCurrent()||!recommendations.some(p=>!p.disposition&&p.kind!=='question');
}
$('gatewayState').textContent=GATEWAY_ENABLED?'Experimental AI · Fictional data only. Enter your demo code for each pass. Check all suggestions against sources.':'Gateway not connected or enabled. Manual exchange remains available.';
$('runIntegratedAI').onclick=async()=>{
 if(integratedBusy||!GATEWAY_ENABLED)return;
 const access=$('gatewayAccess').value;$('gatewayAccess').value='';
 try{
  if(!$('syntheticConsent').checked||!access.trim())throw Error('Confirm fictional data and provide the demo access code.');
  if(pendingIntegrated())throw Error('Resolve or discard the current suggestions before another pass.');
  const r=currentRecord(),targets=verifiedServiceTargets(),phase=$('integratedPhase').value;
  if(phase==='experience'&&(!targets.length||!$('fitComplete').checked||fitSnapshot!==fitKey()))throw Error('Verify the full proposed service inventory before the risk pass.');
  if(!r.coverage.budgetVerified)throw Error('Verify the budget rows and confirm completeness first.');
  const pkg=proposalPackage(r,selectedBranch(),phase==='experience'?targets:[],{core:RULES,expense:SCREEN.map(([citation,title,question])=>({citation,title,question})),category:CATALOG[r.category]},crypto.randomUUID());
  const snapshot=()=>JSON.stringify({audit:getAuditInput(),packageId:recommendationPackage?.packageId||null,targets:verifiedServiceTargets(),history:recommendationHistory,phase:$('integratedPhase').value,consent:$('syntheticConsent').checked});
  const start=snapshot();integratedBusy=true;refreshIntegrated();$('integratedStatus').textContent='Requesting AI draft. No verification or approval will be set.';
  const result=await requestDraft(pkg,{access,phase,confirmed:true});
  if(start!==snapshot())throw Error('Review changed during analysis. Response discarded; run again.');
  const v=validateProposals(pkg,result.response);if(!v.ok)throw Error('AI response failed source validation.');
  if(!v.recommendations.length)throw Error('No suggestions returned. Continue manually or try again.');
  const permitted=phase==='experience'?['experience','delivery','pair','question']:['service','expense','question'];
  if(v.recommendations.some(p=>!permitted.includes(p.kind)))throw Error('AI response contained an out-of-phase suggestion.');
  if(recommendationPackage)recommendationHistory.push({packageId:recommendationPackage.packageId,disposition:'previous exchange archived',priorRecommendations:JSON.parse(JSON.stringify(recommendations))});
  recommendationPackage=pkg;recommendationKey=proposalKey();recommendations=v.recommendations.map(p=>({...p,disposition:null}));integratedPackageId=pkg.packageId;integratedPhase=phase;
  recommendationHistory.push({packageId:pkg.packageId,disposition:'integrated draft received',phase,model:result.model});
  $('proposalPackage').value=JSON.stringify(pkg,null,2);$('proposalResponse').value=JSON.stringify(result.response,null,2);$('proposalStatus').textContent=recommendations.length+' validated draft suggestions. No reviewer verification has been set.';
  renderRecommendations();showQueue();clearApproval();markQAStale();
  const coverage=draftCoverage(pkg,recommendations,phase);
  const gaps=[...(coverage.missingExpenseIds||[]),...(coverage.missingExperienceIds||[]),...(coverage.missingDeliveryIds||[])];
  $('integratedStatus').textContent=recommendations.length+' suggestions from '+result.model+'. '+(coverage.status==='TARGETS_PRESENT'?'Check all evidence and citations.':'Partial coverage. Review manually. ')+(gaps.length?' Missing targets: '+gaps.join(', ')+'. ':'')+(coverage.unassessedPairs?' Unassessed pairs: '+coverage.unassessedPairs+'. ':'')+' No findings verified by AI.';
 }catch(e){$('integratedStatus').textContent=e.message}finally{integratedBusy=false;refreshIntegrated()}
};
$('applyIntegratedAI').onclick=()=>{
 if(integratedBusy||!integratedPackageId||recommendationPackage?.packageId!==integratedPackageId||!proposalCurrent())return;
 if(integratedPhase==='initial'&&(serviceRows.length||Object.keys(expenseAssessments).length)){$('integratedStatus').textContent='Existing review fields detected. Apply individually to avoid overwriting work.';return}
 if(integratedPhase==='experience'&&(riskSnapshot!==riskKey()&&Object.keys(riskInputs.experience).length||riskSnapshot!==riskKey()&&Object.keys(riskInputs.delivery).length||riskInputs.pairs.length)){$('integratedStatus').textContent='Existing risk review detected. Apply individually after checking current evidence.';return}
 let count=0;const skipped=[];
 const proposals=recommendations.filter(p=>!p.disposition&&p.kind!=='question').sort((a,b)=>({service:0,expense:1,experience:2,delivery:3,pair:4}[a.kind]-{service:0,expense:1,experience:2,delivery:3,pair:4}[b.kind]));
 for(const p of proposals){
  try{
   if(p.kind==='experience'&&riskInputs.experience[p.target]?.status&&riskInputs.experience[p.target].status!=='unresolved')throw Error('Existing experience assessment.');
   if(p.kind==='delivery'&&riskInputs.delivery[p.target]?.status&&riskInputs.delivery[p.target].status!=='unresolved')throw Error('Existing delivery assessment.');
   applyProposal(p);p.disposition='applied';recommendationHistory.push({packageId:recommendationPackage.packageId,proposal:p.id,disposition:'applied',mode:'integrated bulk draft'});count++;
  }catch(e){skipped.push(p.id+': '+e.message)}
 }
 renderRecommendations();showQueue();clearApproval();markQAStale();$('integratedStatus').textContent=count+' unverified drafts populated. '+(skipped.length?skipped.join('; ')+'. ':'')+'Verify each field and coverage manually; missing items remain unresolved.';refreshIntegrated();
};
for(const event of ['input','change','click'])document.querySelector('main').addEventListener(event,()=>queueMicrotask(refreshIntegrated));
refreshIntegrated();
