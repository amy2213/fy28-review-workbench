export function cents(s){const t=String(s).trim();if(!/^\$?\s*(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(t))return null;const [a,b=""]=t.replace(/[$,\s]/g,"").split(".");const n=Number(a)*100+Number(b.padEnd(2,"0"));return Number.isSafeInteger(n)&&n<=1e12?n:null}

export function classify(category,item){const norm=s=>String(s).toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim();const c=norm(category),i=norm(item);if(["supplies","idc","indirect cost","indirect costs"].includes(c))return true;if(c==="travel")return ["conference","training","conferences"].includes(i)?true:["other travel","client travel","mileage"].includes(i)?false:null;if(["odc","other direct costs","other direct services","other direct cost"].includes(c))return ["marketing and outreach","marketing and outreach media","printing","printing materials","phone service","postage and shipping","professional dues","software","website"].includes(i)?true:i==="other"?false:null;if(["salary and fringe","salary fringe","personnel","direct client services","direct services","dcs"].includes(c))return false;return null}

export function calculate(request,rows,complete){const sum=rows.reduce((s,r)=>s+(r.amount??0),0);const included=rows.filter(r=>r.included===true).reduce((s,r)=>s+(r.amount??0),0);const ready=Number.isSafeInteger(request)&&request>0&&rows.length>0&&rows.every(r=>Number.isSafeInteger(r.amount)&&r.amount>=0&&typeof r.included==="boolean"&&r.verified===true)&&sum===request&&complete===true;return {sum,included,ratio:request>0?included/request:null,result:ready?(included*5>=request?"TRUE":"FALSE"):"UNABLE TO DETERMINE"}}

function csvFields(s){let cells=[],value="",quoted=false,closed=false;for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'){if(s[i+1]==='"'){value+='"';i++}else{quoted=false;closed=true}}else value+=c}else if(c===","){cells.push(value.trim());value="";closed=false}else if(c==='"'&&!closed&&!value.trim()){quoted=true;value=""}else if(closed){if(!/\s/.test(c))return null}else if(c==='"')return null;else value+=c}if(quoted)return null;cells.push(value.trim());return cells}

export function parse(raw){
 const norm=s=>String(s).toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g," ").trim();
 const cats=new Set(["salary and fringe","salary fringe","personnel","travel","supplies","direct client services","direct services","dcs","other direct costs","other direct services","other direct cost","odc","indirect costs","indirect cost","idc"]);
 const aliases={category:["category","budget category","expense category","cost category"],item:["item","line item","description","expense","expense description"],money:["amount","requested amount","grant amount","requested funding","grant funds","requested amount usd","amount usd"]};
 let group="",header=null;
 return String(raw).split(/\r?\n/).filter(s=>s.trim()).map((source,i)=>{
 const row={id:"B"+String(i+1).padStart(3,"0"),source,category:"",item:source,amount:null,included:null,verified:false};
 // A quoted CSV description may contain a pipe or tab. Detect separators only outside quoted fields.
 let quoted=false,tab=false,pipe=false;
 for(let j=0;j<source.length;j++){const ch=source[j];if(ch==='"'){if(quoted&&source[j+1]==='"'){j++;continue}quoted=!quoted}else if(!quoted){if(ch==="\t")tab=true;else if(ch==="|")pipe=true}}
 const delimiter=tab?"tab":pipe?"pipe":"csv";
 const fields=delimiter==="tab"?source.split("\t").map(s=>s.trim()):delimiter==="pipe"?source.split("|").map(s=>s.trim()):csvFields(source);
 if(!fields)return row;
 const nonempty=fields.filter(Boolean),labels=fields.map(norm);
 const indexes=Object.fromEntries(Object.entries(aliases).map(([k,values])=>[k,labels.map((s,j)=>values.includes(s)?j:-1).filter(j=>j!==-1)]));
 const headerLike=indexes.item.length>0&&(indexes.category.length>0||indexes.money.length>0);
 if(headerLike){if(indexes.category.length>0)group="";header=indexes.category.length<=1&&indexes.item.length===1&&indexes.money.length===1?{delimiter,length:fields.length,c:indexes.category[0]??-1,i:indexes.item[0],a:indexes.money[0]}:{blocked:true};return {...row,item:"Column header — verify exclusion",excluded:true}}
 if(nonempty.length===1&&cats.has(norm(nonempty[0]))){group=nonempty[0];if(header?.c>=0)header=null;return {...row,category:group,item:"Category heading — verify exclusion",excluded:true}}
 const totalLabel=nonempty.find(x=>/^(?:grand total|total budget|budget total|subtotal|sub total|total requested|total requested funding|total)$/.test(norm(x))||/^total /.test(norm(x))&&cats.has(norm(x).slice(6)));
 if(totalLabel&&nonempty.every(x=>x===totalLabel||cents(x)!==null||cats.has(norm(x)))){group="";const amounts=nonempty.filter(x=>cents(x)!==null);return {...row,item:totalLabel,amount:amounts.length===1?cents(amounts[0]):null,excluded:true}}
 if(nonempty.length===1){group="";return row}
 let category,item,amount;
 if(header){
  if(header.blocked||header.delimiter!==delimiter||header.length!==fields.length)return row;
  category=header.c>=0?fields[header.c]||group:group;item=fields[header.i];amount=fields[header.a];
 }else if(fields.length===3){[category,item,amount]=fields;category=category||group}
 else if(fields.length===2&&group){category=group;[item,amount]=fields}
 else return row;
 if(!category||!item)return row;
 const value=cents(amount);
 return {...row,category,item,amount:value,included:classify(category,item)};
 });
}
