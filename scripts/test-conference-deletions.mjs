import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const helperStart=html.indexOf('function confStateSnapshot(');
const helperEnd=html.indexOf('function etqCheck(',helperStart);
const listStart=html.indexOf('async function confListDel(');
const listEnd=html.indexOf('function cfDraftable(',listStart);
const singleStart=html.indexOf('async function delConf(');
const singleEnd=html.indexOf('function pdcConfText(',singleStart);
for(const [name,start,end] of [['snapshot',helperStart,helperEnd],['list deletes',listStart,listEnd],['single delete',singleStart,singleEnd]]){
 assert.notEqual(start,-1,name+' start must exist');
 assert.notEqual(end,-1,name+' end must exist');
}
const source=html.slice(helperStart,helperEnd)+'\n'+html.slice(listStart,listEnd)+'\n'+html.slice(singleStart,singleEnd)+'\nthis.handlers={confStateSnapshot,confStateRestore,confListDel,confListDelItem,delConf};';

const createSandbox=saveResult=>{
 const conference={id:'conf-1',t:'ruptura',items:[{id:'item-1',p:'Produto'}]};
 const sandbox={
  S:{conf:[conference],pdc:[],log:{rup:[],etna:[],dl:[]}},
  V:{cfO:'conf-1',clo:'conf-1'},
  window:{stConfirm:async()=>true,stAlert:()=>{}},
  tomb:(kind,id)=>sandbox.S.log.dl.push({id:'d_'+id,k:kind,i:id}),
  save:()=>saveResult,
  R:()=>{sandbox.renders=(sandbox.renders||0)+1;},
  JSON
 };
 vm.runInNewContext(source,sandbox,{timeout:1000});
 return sandbox;
};

{
 const x=createSandbox(false),before=JSON.stringify(x.S);
 await x.handlers.confListDel('conf-1');
 assert.equal(JSON.stringify(x.S),before,'failed list deletion must restore conference and tombstone');
 assert.equal(x.V.cfO,'conf-1');
}
{
 const x=createSandbox(false),before=JSON.stringify(x.S);
 await x.handlers.confListDelItem('conf-1','item-1');
 assert.equal(JSON.stringify(x.S),before,'failed item deletion must restore product');
}
{
 const x=createSandbox(false),before=JSON.stringify(x.S);
 await x.handlers.delConf('conf-1');
 assert.equal(JSON.stringify(x.S),before,'failed conference deletion must restore conference and tombstone');
 assert.equal(x.V.cfO,'conf-1');
}
{
 const x=createSandbox(true);
 await x.handlers.confListDel('conf-1');
 assert.equal(x.S.conf.length,0);
 assert.equal(x.S.log.dl.length,1);
 assert.equal(x.V.cfO,null);
}
console.log('Conference deletion tests passed: list, item and standalone deletion rollback plus successful tombstone.');
