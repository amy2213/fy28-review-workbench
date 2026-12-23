import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fixtures} from '../fixtures/reviews.mjs';
import {RELEASE_VERSION} from '../../release/version.mjs';
import {crc32} from '../../exports/output.mjs';
const nav=(page,n)=>page.locator('[data-go="'+n+'"]').click();
async function download(page,id){const event=page.waitForEvent('download');await page.locator('#'+id).click();const d=await event;return readFile(await d.path())}
function zipParts(bytes){const parts={};let i=0;while(bytes.readUInt32LE(i)===0x04034b50){const size=bytes.readUInt32LE(i+18),nameLength=bytes.readUInt16LE(i+26),extra=bytes.readUInt16LE(i+28),name=bytes.subarray(i+30,i+30+nameLength).toString(),start=i+30+nameLength+extra,data=bytes.subarray(start,start+size);expect(crc32(data)).toBe(bytes.readUInt32LE(i+14));parts[name]=data.toString();i=start+size}return parts}
for(const f of fixtures)test('complete synthetic '+f.category+' review and exports',async({page})=>{
 const errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/')&&!r.url().startsWith('blob:'))outside.push(r.url())});
 if(f.category==='VMH'){
  await page.goto('/?practice=vmh');
  await expect(page.locator('#caseGuide')).toBeVisible();
  await expect(page.locator('#fitBranch')).toHaveValue(f.branch);
  await expect(page.locator('#requested')).toHaveValue('100000');
  await expect(page.locator('#current')).toHaveValue(f.current);
  await expect(page.locator('#proposed')).toHaveValue(f.proposed);
  await page.locator('#rid').fill('E2E-VMH');
  await nav(page,1);
 }else{
 await page.goto('/');await page.locator('#rid').fill('E2E-'+f.category);await page.locator('#cat').selectOption(f.category);await page.locator('#fitBranch').selectOption(f.branch);await page.locator('#requested').fill('100000');await page.locator('#current').fill(f.current);await page.locator('#proposed').fill(f.proposed);
 await nav(page,1);await page.locator('#raw').fill(f.rows.map(r=>r.slice(0,3).join('|')).join('\n'));await page.locator('#parse').click();
 }
 const lines=page.locator('#rows .line');await expect(lines).toHaveCount(f.rows.length);for(const line of await lines.all())await line.getByLabel('Verified against source').check();await page.locator('#complete').check();
 if(f.ai){
  await page.locator('#proposalGenerate').click();const pkg=JSON.parse(await page.locator('#proposalPackage').inputValue());
  const proposals=[{id:'P1',kind:'service',name:f.service,status:f.scope,authority:'Annex B Appendix 3',rationale:'Fictional proposal',evidence:[{id:'E-PROPOSED',quote:f.proposed}]},{id:'P2',kind:'expense',target:'B001',status:'allowable',authority:'Annex B Appendix 3',rationale:'Fictional expense',evidence:[{id:'B001',quote:'Staff counselor'}]},{id:'P3',kind:'question',rule:'RISK-012',question:'Clarify delivery',rationale:'Fictional question',evidence:[]}];
  await page.locator('#proposalResponse').fill(JSON.stringify({packageId:pkg.packageId,schemaVersion:1,recommendations:proposals}));await page.locator('#proposalValidate').click();await expect(page.locator('#proposalStatus')).toContainText('3 validated');
  for(let i=0;i<2;i++)await page.locator('#proposalCards .expense').nth(i).getByRole('button',{name:'Apply as unverified draft'}).click();
  await page.locator('#proposalCards .expense').nth(2).getByRole('button',{name:'Reject'}).click();
 }
 await nav(page,2);await page.locator('#startExpense').click();const expenses=page.locator('#expenseRows .review-fold');await expect(expenses).toHaveCount(f.rows.length);
 for(let i=0;i<f.rows.length;i++){const card=expenses.nth(i);await card.getByLabel('Expense classification').selectOption(f.rows[i][3]?'unallowable':'allowable');await card.getByLabel('Governing citation(s)').fill('Annex B '+f.branch+' (synthetic)');await card.getByLabel('Evidence and allocation basis').fill(f.rows[i][1]);await card.getByLabel('Rationale / unresolved question').fill('Synthetic verified classification');const check=card.getByLabel('Reviewer verified classification, evidence and allocation');await expect(check).not.toBeChecked();await check.check()}
 if(!f.ai)await page.locator('#addService').click();const service=page.locator('#fitServices .review-fold').first();await expect(service).toBeVisible();await service.getByLabel('Proposed service or supporting activity').fill(f.service);await service.getByLabel('Exact source quotation').fill(f.proposed);await service.getByLabel('Scope classification').selectOption(f.scope);await service.getByLabel('Reason / clarification needed').fill('Synthetic scope classification');const serviceCheck=service.getByLabel('I verified the service classification');await expect(serviceCheck).not.toBeChecked();await serviceCheck.check();await page.locator('#fitComplete').check();
 await expect(page.locator('#fitResult')).toContainText('Project-fit draft: '+f.expected[2]);
 await page.locator('#startRisk').click();await expect(page.locator('#risk11Rows .review-fold'),await page.locator('#riskNotice').textContent()).toHaveCount(1);
 await expect(page.locator('#risk11Rows').getByRole('combobox',{name:'Classification',exact:true})).toHaveCount(1);const experience=page.locator('#risk11Rows .review-fold').first();await experience.getByRole('combobox',{name:'Classification',exact:true}).selectOption(f.experience);await experience.getByLabel('Reason and authority').fill('Fictional experience review');await experience.getByLabel('Evidence: one exact source').fill('E-CURRENT | '+f.current);await experience.getByLabel('I verified this classification').check();await page.locator('#risk11Complete').check();
 const delivery=page.locator('#risk12Rows .review-fold');for(let i=0;i<f.rows.length;i++){const d=delivery.nth(i);await d.getByRole('combobox',{name:'Classification',exact:true}).selectOption(f.rows[i][4]?'purchased':'not-purchased');await d.getByLabel('Reason and authority').fill('Fictional delivery review');await d.getByLabel('Evidence: one exact source').fill('B00'+(i+1)+' | '+f.rows[i][1]);await d.getByLabel('I verified this classification').check()}await page.locator('#risk12Complete').check();
 if(f.pair){await page.locator('#addRiskPair').click();const p=page.locator('#risk13Rows .review-fold').first();await p.getByLabel('First budget row').selectOption('B001');await p.getByLabel('Second budget row').selectOption('B002');await p.getByRole('combobox',{name:'Classification',exact:true}).selectOption('similar');await p.getByLabel('Reason and authority').fill('Fictional comparison');await p.getByLabel('Evidence: one exact source').fill('B001 | '+f.rows[0][1]+'\nB002 | '+f.rows[1][1]);await p.getByLabel('I verified this classification').check()}await page.locator('#risk13Complete').check();
 await nav(page,3);await page.locator('#runQA').click();await expect(page.locator('#qaStatus')).toContainText('0 blocking issues');
 for(let i=0;i<6;i++)await expect(page.locator('#finding'+i)).toHaveText(f.expected[i]);
 await nav(page,4);await page.locator('#prepareApproval').click();for(const field of await page.locator('#approvalResolutions textarea').all())await field.fill('Synthetic reviewer resolution');
 await page.locator('#reviewerName').fill('Fictional Reviewer');await page.locator('#reviewAttest').check();await page.locator('#approveReview').click();await expect(page.locator('#approvalStatus')).toContainText('REVIEWER APPROVED');
 await page.locator('#releaseHelp summary').click();await expect(page.locator('#releaseHelp')).toHaveAttribute('open','');await expect(page.locator('#finalEvidence')).toBeEnabled();await page.locator('#releaseHelp summary').click();await expect(page.locator('#finalEvidence')).toBeEnabled();
 const json=JSON.parse((await download(page,'finalEvidence')).toString());expect(json.version).toBe(RELEASE_VERSION);expect(json.qa.findings.map(x=>x.result)).toEqual(f.expected);expect(json.approval.reviewer).toBe('Fictional Reviewer');expect(json.syntheticOnly).toBe(true);
 const csv=(await download(page,'finalCSV')).toString();expect(csv).toContain('E2E-'+f.category);expect(csv).toContain(f.expected.map(x=>'"'+x+'"').join(','));
 const bytes=await download(page,'finalWord');const parts=zipParts(bytes);expect(Object.keys(parts)).toHaveLength(3);expect(parts['word/document.xml']).toContain('E2E-'+f.category);
 const xmlCheck=spawnSync(process.platform==='win32'?'python':'python3',['-c','import sys,io,zipfile,xml.etree.ElementTree as E; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); assert z.testzip() is None; [E.fromstring(z.read(n)) for n in z.namelist()]'],{input:bytes});expect(xmlCheck.status,xmlCheck.stderr?.toString()).toBe(0);
 await nav(page,0);await page.locator('#proposed').fill(f.proposed+' Edited.');await expect(page.locator('#finalWord')).toBeDisabled();expect(errors).toEqual([]);expect(outside).toEqual([]);
});
