import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf('function confStateSnapshot(');
const end=html.indexOf('function etqCheck(',start);
assert.notEqual(start,-1,'conference rollback helpers must exist');
assert.notEqual(end,-1,'conference handlers must precede etqCheck');
const source=html.slice(start,end)+'\nthis.handlers={confStateSnapshot,confStateRestore,cfRupDirect,cfAssign,cfSetDirect};';

const createSandbox=(saveResult)=>{
 const conference={id:'conf-1',t:'ruptura',d:'2026-12-03',u:1,sent:true,items:[{id:'item-1',p:'Produto',ok:null,rp:false}]};
 const sandbox={
  S:{conf:[conference],pdc:[],log:{rup:[],etna:[],dl:[]}},
  V:{cfO:'conf-1',cfS:[0]},
  $:id=>id==='cf_fu'?{value:'Responsável'}:null,
  mkRup:(conf,item)=>{sandbox.S.log.rup.push({id:'rup-1'});item.rp=true;},
  dd0:()=>1,
  today:()=> '2026-12-04',
  save:()=>saveResult,
  R:()=>{sandbox.renders=(sandbox.renders||0)+1;},
  scrollY:20,
  scrollTo:()=>{},
  window:{stAlert:message=>{sandbox.alerts=(sandbox.alerts||[]).concat(message);}},
  _0x2c2823:()=> 'cfS',
  Date,
  JSON
 };
 vm.runInNewContext(source,sandbox,{timeout:1000});
 return sandbox;
};

{
 const x=createSandbox(false),before=JSON.stringify(x.S);
 x.handlers.cfSetDirect(0,true);
 assert.equal(JSON.stringify(x.S),before,'failed direct status save must restore conference and rupture log');
}
{
 const x=createSandbox(false),before=JSON.stringify(x.S);
 x.handlers.cfRupDirect(0);
 assert.equal(JSON.stringify(x.S),before,'failed rupture save must restore conference and rupture log');
}
{
 const x=createSandbox(false),before=JSON.stringify(x.S),selection=[...x.V.cfS];
 x.handlers.cfAssign();
 assert.equal(JSON.stringify(x.S),before,'failed assignment save must restore conference');
 assert.deepEqual(Array.from(x.V.cfS),selection,'failed assignment must preserve selected rows for retry');
}
{
 const x=createSandbox(true);
 x.handlers.cfAssign();
 assert.equal(x.S.conf[0].items[0].fu,'Responsável');
 assert.deepEqual(Array.from(x.V.cfS),[]);
}
console.log('Conference persistence tests passed: direct status, rupture creation, assignment rollback and successful assignment.');
