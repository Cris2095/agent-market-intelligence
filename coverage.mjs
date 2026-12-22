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
