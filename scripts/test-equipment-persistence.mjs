import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf('function saveEq(){');
const end=html.indexOf('function rEqp(){',start);
assert.ok(start>=0&&end>start,'Equipment save/delete handlers must remain extractable');
const source=html.slice(start,end)+'\nthis.handlers={saveEq,delEq};';

function harness({equipment=[{id:'eq-1',n:'Freezer antigo',num:'01',k:'freezer',ideal:-18,tol:-12}],editor='eq-1',saveResult=true,confirmResult=true}={}){
 const alerts=[];
 const controls={
  'eq-n':{value:'Freezer novo'},
  eq_i:{value:'-20'},
  eq_t:{value:'-15'},
  eq_num:{value:'02'},
  eq_k:{value:'freezer'}
 };
 const context={
  S:{equip:JSON.parse(JSON.stringify(equipment))},
  V:{eqe:editor},
  $:id=>controls[id],
  _0x2c2823(code){return ({0x3a3:'eq-n',0x446:'value',0x207:'equip',0x4d0:'Informe o nome do equipamento.'})[code]??String(code);},
  uid:()=> 'eq-new',
  save:()=>saveResult,
  R:()=>{context.renders=(context.renders||0)+1},
  window:{
   stAlert:message=>alerts.push(message),
   stConfirm:async()=>confirmResult
  },
  JSON,Array,parseFloat,isNaN
 };
 vm.runInNewContext(source,context,{timeout:1000});
 return {context,alerts,controls};
}

{
 const h=harness({saveResult:false}),before=JSON.stringify(h.context.S);
 h.context.handlers.saveEq();
 assert.equal(JSON.stringify(h.context.S),before,'failed edit must restore the previous equipment');
 assert.equal(h.context.V.eqe,'eq-1','failed edit must keep the editor open');
 assert.equal(h.context.renders||0,0,'failed edit must not rerender as success');
}
{
 const h=harness({equipment:[],editor:'new',saveResult:false});
 h.context.handlers.saveEq();
 assert.deepEqual(JSON.parse(JSON.stringify(h.context.S.equip)),[],'failed creation must remove the unsaved equipment');
 assert.equal(h.context.V.eqe,'new','failed creation must keep the creation form open');
 assert.equal(h.context.renders||0,0);
}
{
 const h=harness({saveResult:false}),before=JSON.stringify(h.context.S);
 await h.context.handlers.delEq('eq-1');
 assert.equal(JSON.stringify(h.context.S),before,'failed deletion must restore the equipment');
 assert.equal(h.context.renders||0,0,'failed deletion must not rerender as success');
}
{
 const h=harness({saveResult:true});
 h.context.handlers.saveEq();
 assert.equal(h.context.S.equip[0].n,'Freezer novo');
 assert.equal(h.context.V.eqe,null);
 assert.equal(h.context.renders,1);
}
{
 const h=harness({equipment:[],editor:'new',saveResult:true});
 h.context.handlers.saveEq();
 assert.equal(h.context.S.equip.length,1);
 assert.equal(h.context.S.equip[0].id,'eq-new');
 assert.equal(h.context.renders,1);
}
{
 const h=harness({saveResult:true});
 await h.context.handlers.delEq('eq-1');
 assert.equal(h.context.S.equip.length,0);
 assert.equal(h.context.renders,1);
}
{
 const h=harness({saveResult:true,confirmResult:false});
 await h.context.handlers.delEq('eq-1');
 assert.equal(h.context.S.equip.length,1,'cancelled deletion must preserve the equipment');
 assert.equal(h.context.renders||0,0);
}

console.log('Equipment persistence tests passed: rollback on failed save/delete, successful create/edit/delete and cancellation.');
