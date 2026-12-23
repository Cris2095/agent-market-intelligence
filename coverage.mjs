import assert from 'node:assert/strict';
const root='https://agent-market-intelligence.cpcastro.chatgpt.site';
async function get(path){
 const response=await fetch(root+path,{redirect:'error',signal:AbortSignal.timeout(20000)});
 assert.equal(response.status,200,path+' returned '+response.status);
 return response;
}
const state=await (await get('/health')).json();
const data=await (await get('/v1/coverage')).json();
assert.equal(data.network,'Base');
assert.equal(data.license,'CC BY 4.0');
assert.match(data.sha256,/^[a-f0-9]{64}$/);
assert.equal(data.fresh,true);
assert.equal(state.as_of,data.dates[0]);
assert.equal(state.payments,false);
assert.equal(state.spendLimit,0);
assert.ok((await (await get('/openapi.json')).json()).paths['/v1/coverage']);
assert.match(await (await get('/demo')).text(),/Laevitas/);
assert.match(await (await get('/')).text(),/Competitive Brief/);
console.log(new Date().toISOString(),data.dates,data.sha256);
assert.match(await (await get('/request')).text(),/Choose three providers/);


await get('/methodology')
const endpoint='/v1/providers/compare'
const probe=await fetch(root+endpoint,{redirect:'error',signal:AbortSignal.timeout(15000)})
if(probe.status===503){
 assert.equal((await probe.json()).insufficient,true)
 console.log('Devnet on hold: insufficient comparable data')
}else{
 assert.equal(probe.status,402)
 const quote=JSON.parse(Buffer.from(probe.headers.get('payment-required'),'base64'))
 assert.equal(quote.x402Version,2)
 assert.equal(quote.resource.url,root+endpoint)
 assert.equal(quote.accepts.length,1)
 const a=quote.accepts[0]
 assert.deepEqual([a.scheme,a.network,a.amount,a.asset],['exact','solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1','100000','4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU'])
 assert.equal(quote.extensions.bazaar.info.input.method,'GET')
 console.log('External x402 Devnet quote verified. No settlement.')
}
