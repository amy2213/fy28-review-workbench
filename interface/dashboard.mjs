
import {dashboardModel} from './dashboard-model.mjs';
import {readDashboardState} from './app.mjs';
const $=id=>document.getElementById(id);
const colors={SALARY:'#40785d',TRAVEL:'#7399b0',SUPPLIES:'#9dbb87',DCS:'#b78d4d',ODC:'#718e9a',IDC:'#a58ab2',UNKNOWN:'#96958c'};
const dollars=n=>n==null?'—':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100);
const percent=n=>(n*100).toFixed(2)+'%';
let selected=null,latest=null,queued=false,signature='';
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function detail(){const g=latest?.groups.find(x=>x.id===selected&&x.rows.length);const d=$('dashCategoryDetails');d.hidden=!g;if(!g)return;$('dashCategoryTitle').textContent=g.label+' · '+dollars(g.amount);const list=$('dashCategoryRows');list.replaceChildren();for(const r of g.rows){const div=element('div','category-row');div.append(element('span','',r.id+' · '+r.item+(r.verified?'':' (unverified)')),element('strong','',dollars(r.amount)));list.append(div)}}
function render(){queued=false;const {input,qa}=readDashboardState();const m=dashboardModel(input,qa);latest=m;const key=JSON.stringify(m);if(key===signature)return;signature=key;
$('dashVerified').textContent=m.hasBudget?m.verified+' / '+m.totalRows:'—';
$('dashReconcile').textContent=m.stale?'Source changed · reparse':!m.hasBudget?'No budget captured':m.complete?'Reconciled and verified':m.difference===null?'Verification incomplete':m.difference===0?'Totals match · verification pending':(m.difference>0?'Short by ':'Over by ')+dollars(Math.abs(m.difference));
$('dashBlockers').textContent=String(m.blockers);$('dashConcerns').textContent=String(m.review);
$('dashTotal').textContent=m.hasBudget?dollars(m.sum):'—';
$('dashBudgetNote').textContent=m.stale?'Budget changed; previous composition hidden until reparse.':!m.hasBudget?'Paste a budget to explore its composition.':(m.complete?'Verified captured budget.':'Provisional captured amounts; not a verified determination.')+(m.unknownAmounts?' '+m.unknownAmounts+' rows have no valid amount.':'');
const stack=$('dashStack'),cats=$('dashCategories');stack.replaceChildren();cats.replaceChildren();stack.setAttribute('aria-label',m.hasBudget?'Captured budget '+dollars(m.sum)+'; category breakdown follows':'No current budget');
for(const g of m.groups.filter(g=>g.rows.length)){const seg=element('span');seg.style.width=(m.sum>0?g.amount/m.sum*100:0)+'%';seg.style.background=colors[g.id];stack.append(seg);const b=element('button','budget-cat');b.type='button';b.dataset.category=g.id;b.setAttribute('aria-pressed',String(selected===g.id));const dot=element('span','dot');dot.style.background=colors[g.id];b.append(dot,element('span','',g.label),element('strong','',dollars(g.amount)));b.onclick=()=>{selected=selected===g.id?null:g.id;cats.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.category===selected)));detail();if(selected)$('dashCategoryDetails').open=true};cats.append(b)}detail();
$('dashExcessPct').textContent=m.g?percent(m.g.ratio):'—';$('dashExcessAmount').textContent=m.g?dollars(m.g.amount)+' · '+m.g.result:'Awaiting verification';$('dashExcessBar').style.width=(m.g?m.g.ratio*100:0)+'%';$('dashExcessBar').classList.toggle('exceeded',m.g?.result==='TRUE');
$('dashExpensePct').textContent=m.h?percent(m.h.low)+(m.h.unresolved?'–'+percent(m.h.high):''):'—';$('dashExpenseAmount').textContent=m.h?dollars(m.h.confirmed)+' confirmed · '+dollars(m.h.unresolved)+' open':'Awaiting review';$('dashExpenseMin').style.width=(m.h?m.h.low*100:0)+'%';$('dashExpenseMax').style.width=(m.h?m.h.high*100:0)+'%';$('dashExpenseMin').classList.toggle('exceeded',m.h?.result==='TRUE');
}
function schedule(){if(!queued){queued=true;queueMicrotask(render)}}
const main=$('workspaces');for(const name of ['input','change','click'])main.addEventListener(name,schedule);
$('intelligenceDashboard').addEventListener('toggle',schedule);
render();
