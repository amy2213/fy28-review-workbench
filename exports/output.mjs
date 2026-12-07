export const IDS=["ELIG-005G","ELIG-005H","ELIG-005I","RISK-011","RISK-012","RISK-013"];
export const HEADERS=["Excess Organizational Funding","Unallowable Expenses","Proposed Project","Risk 11 – Experience","Risk 12 – Contracted Client Services","Risk 13 – Similar Services"];
export function issueKey(i){return JSON.stringify([i.code,i.rule,i.message,i.refs||[]])}
export function approvalGate(data,resolutions,reviewer,attested){
 const errors=[],qa=data.qa,findings=qa.findings||[];
 if(qa.blockers!==0||qa.issues.some(i=>i.severity==="BLOCK"))errors.push("Resolve all blocking QA issues.");
 if(findings.length!==6||IDS.some(id=>findings.filter(f=>f.rule===id&&["TRUE","FALSE"].includes(f.result)).length!==1))errors.push("All six scoped findings must be resolved and unique.");
 if(qa.issues.filter(i=>i.severity==="REVIEW").some(i=>typeof resolutions[issueKey(i)]!=="string"||!resolutions[issueKey(i)].trim()))errors.push("Document resolution of every QA review concern.");
 if(data.recommendationOpen)errors.push("Review or explicitly discard pending/stale AI recommendations.");
 if(typeof reviewer!=="string"||!reviewer.trim()||!attested)errors.push("Reviewer name and scope attestation required.");
 return {ok:!errors.length,errors};
}
export function approve(data,resolutions,reviewer,attested,now){
 const gate=approvalGate(data,resolutions,reviewer,attested);
 if(!gate.ok)throw Error(gate.errors.join("\n"));
 const selected=Object.fromEntries(data.qa.issues.filter(i=>i.severity==="REVIEW").map(i=>[issueKey(i),resolutions[issueKey(i)].trim()]));
 return {status:"REVIEWER APPROVED — SCOPED FINDINGS ONLY",reviewer:reviewer.trim(),at:now,resolutions:selected,snapshot:JSON.stringify(data),scope:"Synthetic prototype; six scoped findings only; not an official eligibility or award decision."};
}
export function approvedBundle(data,approval){
 if(!approval||approval.snapshot!==JSON.stringify(data)||!approvalGate(data,approval.resolutions,approval.reviewer,true).ok)throw Error("Approval missing or stale; rerun QA and approve current review.");
 const {snapshot,...record}=approval;
 return {...data,approval:record};
}
export function csv(bundle,headers=HEADERS){
 if(headers.length!==6||new Set(headers.map(h=>String(h).trim().toLowerCase())).size!==6||headers.some(h=>!String(h).trim()))throw Error("Six distinct nonempty destination headers required.");
 const cell=value=>{let s=String(value??"");if(/^[\s\u0000-\u001f]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const result=IDS.map(id=>bundle.qa.findings.find(f=>f.rule===id).result);
 return "\uFEFF"+[["Request ID","Grant category","Service category",...headers], [bundle.record.requestId,bundle.record.category,bundle.record.serviceCategory,...result]].map(row=>row.map(cell).join(",")).join("\r\n")+"\r\n";
}
export function reportLines(b){
 const money=n=>n==null?"Unavailable":"$"+(n/100).toFixed(2), pct=n=>n==null?"Unavailable":(n*100).toFixed(4)+"%";
 const lines=[["title","FY28 Grant Review | Scoped Findings"],["text","SYNTHETIC PROTOTYPE · Not an official agency review or eligibility decision."],["h","Review identification"],["text","Request: "+b.record.requestId+" | "+b.record.category+" | "+b.record.serviceCategory],["text","Reviewer: "+b.approval.reviewer+" | Approved: "+b.approval.at],["text","Requested funding: "+money(b.record.requestedAmountCents)],["h","Six determinations"]];
 IDS.forEach((id,i)=>lines.push(["text",id+" | "+HEADERS[i]+": "+b.qa.findings.find(f=>f.rule===id).result]));
 const g=b.record.objectiveResult,h=b.expenseReview;
 lines.push(["h","Excess organizational funding | RFA §5.5(g)"],["text","Reconciled budget: "+money(g.sum)+" | Included: "+money(g.included)+" | Percentage: "+pct(g.ratio)+" | Threshold: ≥20%"]);
 for(const r of b.rows.filter(r=>!r.excluded&&r.included))lines.push(["text",r.id+" | "+r.category+" | "+r.item+" | "+money(r.amount)+" | Source: "+r.source]);
 lines.push(["h","Unallowable expenses | RFA §5.5(h)"],["text","Confirmed: "+money(h.confirmed)+" | Unresolved: "+money(h.unresolved)+" | Maximum: "+money(h.maximum)+" | Threshold: >25%"],["text","Supported reduction candidate: "+money(h.potentialReduction)+" (not an award determination)."]);
 for(const d of h.detail||[]){const a=d.assessment||{};lines.push(["text",d.id+" | "+(a.status||"unresolved")+" | Confirmed "+money(d.confirmed)+" | Unresolved "+money(d.unresolved)+" | "+(a.authority||"")+" | "+(a.rationale||"")+" | Evidence: "+(a.evidence||"")]);}
 lines.push(["h","Proposed project | RFA §5.5(i)"]);
 for(const s of b.projectFit.services||[])lines.push(["text",s.id+" | "+s.name+" | "+s.status+" | "+s.authority+" | "+s.rationale+" | "+s.evidenceId+": "+s.quote]);
 for(const f of b.risks.findings){lines.push(["h",f.rule+" | "+f.result+" | RFA Table B, p.17"]);for(const d of f.detail||[]){const a=d.assessment||d;lines.push(["text",[d.id||[d.left,d.right].join(" / "),d.name||d.item||"",d.status,a.rationale||"",...(a.evidence||[]).map(e=>e.id+": "+e.quote)].join(" | ")])}}
 lines.push(["h","QA and reviewer resolutions"],["text",b.qa.status+" | "+b.qa.blockers+" blockers | "+b.qa.review+" review concerns"]);
 for(const i of b.qa.issues)lines.push(["text",i.code+" | "+i.rule+" | "+i.message+" | Resolution: "+(b.approval.resolutions[issueKey(i)]||"Not applicable")]);
 lines.push(["h","Original narrative evidence"]);for(const e of b.record.evidence.filter(e=>e.type!=="budget-source"))lines.push(["text",e.id+": "+e.text]);
 lines.push(["h","Scope limitation"],["text",b.approval.scope+" Full source budget, AI recommendations and detailed audit are in the companion evidence JSON."]);
 return lines;
}
export function xml(s){return String(s??"").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
export function wordParts(b){
 const p=reportLines(b).flatMap(([style,text])=>String(text).split(/\r?\n/).map(line=>{const size=style==="title"?36:style==="h"?25:21;const strong=style!=="text";return '<w:p><w:pPr><w:spacing w:after="100"/>'+(strong?'<w:keepNext/>':'')+'</w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="'+size+'"/>'+(strong?'<w:b/><w:color w:val="245B45"/>':'')+'</w:rPr><w:t xml:space="preserve">'+xml(line)+'</w:t></w:r></w:p>'})).join("");
 return {"[Content_Types].xml":'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',"_rels/.rels":'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',"word/document.xml":'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+p+'<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080"/></w:sectPr></w:body></w:document>'};
}
export function utf8(s){const a=[];for(const ch of s){let c=ch.codePointAt(0);if(c>=0xD800&&c<=0xDFFF)c=0xFFFD;if(c<128)a.push(c);else if(c<2048)a.push(192|(c>>6),128|(c&63));else if(c<65536)a.push(224|(c>>12),128|((c>>6)&63),128|(c&63));else a.push(240|(c>>18),128|((c>>12)&63),128|((c>>6)&63),128|(c&63))}return Uint8Array.from(a)}
export function crc32(data){let c=0xffffffff;for(const x of data){c^=x;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
export function zipStore(parts){
 const locals=[],central=[];let offset=0,centralSize=0;
 const header=(size)=>{const a=new Uint8Array(size),d=new DataView(a.buffer);return {a,u16:(o,n)=>d.setUint16(o,n,true),u32:(o,n)=>d.setUint32(o,n,true)}};
 for(const [path,text] of Object.entries(parts)){
 const name=utf8(path),data=utf8(text),crc=crc32(data);
 const l=header(30);l.u32(0,0x04034b50);l.u16(4,20);l.u16(6,0x800);l.u16(12,33);l.u32(14,crc);l.u32(18,data.length);l.u32(22,data.length);l.u16(26,name.length);locals.push(l.a,name,data);
 const c=header(46);c.u32(0,0x02014b50);c.u16(4,20);c.u16(6,20);c.u16(8,0x800);c.u16(14,33);c.u32(16,crc);c.u32(20,data.length);c.u32(24,data.length);c.u16(28,name.length);c.u32(42,offset);central.push(c.a,name);centralSize+=46+name.length;offset+=30+name.length+data.length;
 }
 const e=header(22),n=Object.keys(parts).length;e.u32(0,0x06054b50);e.u16(8,n);e.u16(10,n);e.u32(12,centralSize);e.u32(16,offset);
 const out=new Uint8Array(offset+centralSize+22);let i=0;for(const chunk of [...locals,...central,e.a]){out.set(chunk,i);i+=chunk.length}return out;
}
export function docx(bundle){return zipStore(wordParts(bundle))}