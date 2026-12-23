import {readDashboardState} from './app.mjs';
const $=id=>document.getElementById(id);
const labels=[{"t":"Intake","d":"Application details and source narratives"},{"t":"Analysis","d":"Capture, reconcile and optionally enrich your budget"},{"t":"Review","d":"Verify the six scoped findings"},{"t":"QA & resolution","d":"Investigate issues and run structural checks"},{"t":"Approval & export","d":"Approve the current scoped review and generate files"}];
let active=0;
function navigate(n){if(!Number.isInteger(n)||n<0||n>=labels.length)return;active=n;document.querySelectorAll('[data-stage]').forEach(el=>el.hidden=Number(el.dataset.stage)!==n);document.querySelectorAll('[data-go]').forEach(el=>{if(Number(el.dataset.go)===n)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});$('stageTitle').textContent=labels[n].t;$('stageDescription').textContent=labels[n].d;$('stageKicker').textContent='WORKSPACE 0'+(n+1)+' / 05';$('stagePosition').textContent=(n+1)+' of 5';$('previousStage').disabled=n===0;$('nextStage').disabled=n===labels.length-1;window.scrollTo(0,0);$('stageTitle').focus({preventScroll:true})}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>navigate(Number(el.dataset.go))));
$('previousStage').onclick=()=>navigate(active-1);$('nextStage').onclick=()=>navigate(active+1);
function summary(){
const {input,qa}=readDashboardState(),request=input.record.requestId.trim(),amount=input.record.requestedAmountCents;
$('summaryRequest').textContent=request||'Not entered';$('summaryAmount').textContent=Number.isSafeInteger(amount)&&amount>0?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(amount/100):'—';
const ids=['ELIG-005G','ELIG-005H','ELIG-005I','RISK-011','RISK-012','RISK-013'];let resolved=0;
ids.forEach((id,i)=>{const s=qa.findings.find(f=>f.rule===id)?.result;const el=$('finding'+i);const valid=s==='TRUE'||s==='FALSE';if(valid)resolved++;el.textContent=valid?s:'Not resolved';el.className='finding '+(valid?s.toLowerCase():'pending');el.title=qa.issues.some(x=>x.severity==='BLOCK'&&(x.rule===id||x.rule==='ALL'))?'Blocking QA checks remain':'Draft determination; not approval'});
$('summaryResolved').textContent=resolved+' / 6';$('summaryCount').textContent=resolved+' resolved';$('sessionStatus').textContent=$('finalEvidence').disabled?'Draft review':'Scoped review approved';
}
let summaryQueued=false;
function scheduleSummary(){if(!summaryQueued){summaryQueued=true;queueMicrotask(()=>{summaryQueued=false;summary()})}}
for(const name of ['input','change','click'])document.querySelector('main').addEventListener(name,scheduleSummary);
$('proposalGenerate').addEventListener('click',()=>{if($('proposalPackage').value)$('proposalExchange').open=true});$('makePackage').addEventListener('click',()=>{if($('package').value)$('findingExchange').open=true});
$('demo').addEventListener('click',()=>{if($('cat').value==='VMH'){$('fitBranch').value='VMH-CLINICAL';$('fitBranch').dispatchEvent(new Event('change',{bubbles:true}))}summary()});
summary();


/* Session-local appearance. No application data or preferences persisted. */
const systemTheme=window.matchMedia('(prefers-color-scheme: dark)');
let manualTheme=false;
function setTheme(theme){const dark=theme==='dark';document.documentElement.dataset.theme=dark?'dark':'light';$('themeToggle').setAttribute('aria-pressed',String(dark));$('themeToggle').setAttribute('aria-label',dark?'Switch to light appearance':'Switch to dark appearance');$('themeLabel').textContent=dark?'Light':'Dark';$('themeIcon').textContent=dark?'☀':'◐'}
setTheme(systemTheme.matches?'dark':'light');
$('themeToggle').onclick=()=>{manualTheme=true;setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')};
systemTheme.addEventListener?.('change',e=>{if(!manualTheme)setTheme(e.matches?'dark':'light')});
/* Move existing nodes, never recreate fields or attach new business actions. */
const foldContainers=['expenseRows','fitServices','risk11Rows','risk12Rows','risk13Rows'];
function updateFold(detail){const body=detail.querySelector('.expense');const status=detail.querySelector('.fold-state');const check=body?.querySelector('input[type=checkbox]');if(!status||!check)return;status.textContent=check.checked?'Verified':'Unverified';status.dataset.verified=String(check.checked)}
function foldCards(container){const cards=[...container.children].filter(el=>el.classList.contains('expense'));for(const body of cards){const title=body.querySelector('strong')?.textContent||'Review item';const detail=document.createElement('details');detail.className='review-fold';detail.open=!body.querySelector('input[type=checkbox]')?.checked;const summary=document.createElement('summary');const text=document.createElement('span');text.className='fold-title';text.textContent=title;const status=document.createElement('span');status.className='fold-state';summary.append(text,status);body.before(detail);detail.append(summary,body);updateFold(detail);body.addEventListener('input',()=>updateFold(detail));body.addEventListener('change',()=>updateFold(detail))}}
for(const id of foldContainers){const el=$(id);new MutationObserver(()=>foldCards(el)).observe(el,{childList:true});foldCards(el)}

// Direct links focus useful headings even before assessment rows exist.
for(const el of document.querySelectorAll('[data-jump]'))el.addEventListener('click',()=>{
navigate(Number(el.dataset.jump));const target=$(el.dataset.target);if(!target)return;
const section=target.closest('section')||target;
const heading=target.id.startsWith('risk')&&target.previousElementSibling?.tagName==='H3'?target.previousElementSibling:target.id==='risk13Rows'?section.querySelector('h3:last-of-type'):section.querySelector('h2')||section;
const focus=heading||target;focus.classList.add('jump-highlight');focus.setAttribute('tabindex','-1');focus.scrollIntoView({block:'start',behavior:'auto'});focus.focus({preventScroll:true});focus.addEventListener('blur',()=>focus.classList.remove('jump-highlight'),{once:true});
});
// Preserve a compact first view on phones; users can expand either panel.
const compact=matchMedia('(max-width: 750px)');
if(compact.matches){$('intelligenceDashboard').open=false;document.querySelector('.findings-summary').open=false;}

if (location.protocol === 'file:') document.querySelector('.practice').hidden=true;
else if (new URLSearchParams(location.search).get('practice') === 'vmh') {
 document.querySelector('.practice').hidden=true;
 $('caseGuide').hidden=false;
 $('demo').click();
 $('rid').value='PRACTICE-VMH';
 $('requested').value='100000';
 $('current').value='Previously provided clinical counseling.';
 $('proposed').value='Provide clinical counseling.';
 $('raw').value='Salary & Fringe|Staff counselor|60000\nDCS|Contract counselor|40000';
 $('parse').click();
 $('fitBranch').value='VMH-CLINICAL';
 $('fitBranch').dispatchEvent(new Event('change',{bubbles:true}));
 summary();
 $('demo').addEventListener('click',()=>{$('caseGuide').hidden=true});
}
