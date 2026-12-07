
import {contextModel} from './context-model.mjs';
import {readContextState} from './app.mjs';
const $=id=>document.getElementById(id);
const targetRules={result:'ELIG-005G',rows:'ELIG-005G',expenseResult:'ELIG-005H',fitResult:'ELIG-005I',risk11Rows:'RISK-011',risk12Rows:'RISK-012',risk13Rows:'RISK-013'};
const rulesByStage=['ELIG-005I','ELIG-005G','ELIG-005H',null,null];
let queued=false,last='',manual=false;
const media=matchMedia('(min-width:1350px)');$('contextPanel').open=media.matches;media.addEventListener?.('change',e=>{$('contextPanel').open=e.matches});
const money=n=>n==null?'Unavailable':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100);
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
function block(parent,title){const b=el('div',undefined,'context-block');b.append(el('h3',title));parent.append(b);return b}
function note(parent,text,cls){if(text)parent.append(el('p',text,cls))}
function fold(parent,title,text,tag){const d=el('details'),s=el('summary',title);if(tag)s.append(el('span',tag,'context-tag'));d.append(s,el('div',text,'source-text'));parent.append(d)}
function render(){queued=false;const m=contextModel(readContextState(),$('contextRule').value);if(!m)return;const key=JSON.stringify(m);if(key===last)return;last=key;
$('contextStatus').textContent=m.ruleId+' · '+m.result+' · '+m.issues.filter(i=>i.severity==='BLOCK').length+' blocking QA checks';
const root=$('contextContent');const openKeys=new Set([...root.querySelectorAll('details[open]')].map(x=>x.dataset.key).filter(Boolean));root.replaceChildren();
if(m.stale)note(root,'Budget source changed. Prior budget evidence and financial amounts are hidden.','context-alert');
let b=block(root,'Governing authority');note(b,m.authority,'context-amount');note(b,m.test);for(const n of m.notes)note(b,n);
if(m.branch){fold(b,m.branch.name,[m.branch.authority,...m.branch.questions,...m.branch.exclusions.map(x=>'Exclusion: '+x),...m.branch.stageNotes].join('\n\n'),'Selected appendix screening guide')}
if(m.financial){b=block(root,'Current financial calculation');for(const [k,v] of Object.entries(m.financial)){note(b,k==='ratio'?'Percentage: '+(v*100).toFixed(4)+'%':k[0].toUpperCase()+k.slice(1)+': '+money(v),'context-amount')}}
b=block(root,'Reviewer assessments · '+m.detail.length);if(!m.detail.length)note(b,'No current assessment details.');for(const d of m.detail)fold(b,d.id+' · '+d.classification,[d.text,d.authority,d.rationale,d.basis,d.amount!=null?'Amount: '+money(d.amount):''].filter(Boolean).join('\n'),d.verified===true?'Verified reviewer entry':undefined);
b=block(root,'Source evidence · '+m.selected.length);if(!m.selected.length)note(b,'No relevant captured source yet.');for(const e of m.selected){fold(b,e.id+' · '+(e.item||e.type),e.text,e.relation);const d=b.lastElementChild;d.dataset.key=m.ruleId+'|'+e.id;d.open=openKeys.has(d.dataset.key)}
b=block(root,'AI recommendations · '+m.proposals.length);if(!m.proposals.length)note(b,'No current validated suggestions for this finding.');for(const p of m.proposals)fold(b,p.id+' · '+(p.name||p.target||[p.left,p.right].filter(Boolean).join(' / '))+' · '+(p.disposition||'pending'),[p.status,p.rationale,p.authority,...p.evidence.map(e=>e.id+' | '+e.quote)].filter(Boolean).join('\n'),'AI suggestion — not approval');
if(m.crossCheck)fold(b,'AI cross-check · '+m.crossCheck.determination,[m.crossCheck.rationale,m.crossCheck.gap,...(m.crossCheck.evidence||[]).map(e=>e.id+' | '+e.quote)].filter(Boolean).join('\n'),'Validated structure only');
b=block(root,'Open questions & QA');if(!m.issues.length&&!m.aiQuestions.length)note(b,'No current automated issues for this finding.');for(const i of m.issues)note(b,i.severity+' · '+i.message+(i.refs?.length?' ['+i.refs.join(', ')+']':''),'context-alert '+(i.severity==='BLOCK'?'block':''));for(const q of m.aiQuestions)note(b,'AI clarification: '+q.text,'context-alert');
}
function schedule(){if(!queued){queued=true;queueMicrotask(render)}}
function select(rule){if(rule){$('contextRule').value=rule;schedule()}}
$('contextRule').addEventListener('change',schedule);$('contextPanel').addEventListener('toggle',schedule);
document.querySelectorAll('[data-jump]').forEach(n=>n.addEventListener('click',()=>{if(targetRules[n.dataset.target])select(targetRules[n.dataset.target])}));
document.querySelectorAll('[data-go]').forEach(n=>n.addEventListener('click',()=>select(rulesByStage[Number(n.dataset.go)])));
for(const id of ['previousStage','nextStage'])$(id).addEventListener('click',()=>{const current=document.querySelector('[data-go][aria-current="step"]');select(rulesByStage[Number(current?.dataset.go)])});
const main=$('workspaces');
function follow(e){const t=e.target;if(!t.closest)return;for(const [id,rule] of Object.entries(targetRules)){if(t.closest('#'+id)){select(rule);return}}
const s=t.closest('section');if(s){for(const id of ['expenseResult','fitResult','result'])if(s.querySelector('#'+id)){select(targetRules[id]);return}}}
main.addEventListener('focusin',follow);for(const name of ['input','change','click'])main.addEventListener(name,schedule);
select('ELIG-005I');render();
