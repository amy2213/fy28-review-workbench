import {GATEWAY_ENABLED,GATEWAY_URL} from './config.mjs';
export async function requestDraft(pkg,{access,phase,confirmed,transport=globalThis.fetch,enabled=GATEWAY_ENABLED}={}){
 if(!enabled)throw Error('AI gateway is not connected. Manual exchange remains available.');
 if(confirmed!==true||typeof access!=='string'||!access.trim())throw Error('Confirm fictional data and enter the gateway access code.');
 if(!['initial','experience'].includes(phase))throw Error('Invalid review phase.');
 const body=JSON.stringify({syntheticOnly:true,phase,packageId:pkg.packageId,record:pkg.record,branchId:pkg.branch.id,verifiedServices:pkg.verifiedServices});
 if(new TextEncoder().encode(body).length>64000)throw Error('Package exceeds 64 KB. Use a smaller fictional example.');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),55000);
 try{const r=await transport(GATEWAY_URL,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+access.trim()},body,signal:controller.signal,cache:'no-store',credentials:'omit',redirect:'error'});
 if(!r.ok)throw Error(r.status===401?'Gateway access denied.':r.status===429?'Gateway usage limit reached.':'Gateway could not complete the draft ('+r.status+'). Manual exchange remains available.');
 const result=await r.json();if(result?.response?.packageId!==pkg.packageId||typeof result.model!=='string')throw Error('Unexpected gateway response or package mismatch.');return result;
 }finally{clearTimeout(timer)}
}
