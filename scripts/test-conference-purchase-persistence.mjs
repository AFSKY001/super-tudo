import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const helperStart=html.indexOf('function confStateSnapshot(');
const helperEnd=html.indexOf('function cfRupDirect(',helperStart);
const start=html.indexOf('function pdcPurchaseSave(');
const end=html.indexOf('function rCompraConf(',start);
const deleteStart=html.indexOf('async function pdcDelete(');
const deleteEnd=html.indexOf('function rConf(',deleteStart);
assert.notEqual(start,-1,'purchase-linked conference handlers must exist');
assert.notEqual(end,-1,'purchase renderer must follow handlers');
assert.notEqual(deleteStart,-1,'purchase delete handler must exist');
assert.notEqual(deleteEnd,-1,'conference renderer must follow delete handler');
assert.notEqual(helperStart,-1,'conference snapshot helper must exist');
assert.notEqual(helperEnd,-1,'conference snapshot helper boundary must exist');
const source=html.slice(helperStart,helperEnd)+'\n'+html.slice(start,end)+'\n'+html.slice(deleteStart,deleteEnd)+'\nthis.handlers={pdcPurchaseSave,pdcConfSet,pdcConfSave,pdcPurchaseSet,pdcDelete};';

const createSandbox=saveResult=>{
 const conference={id:'conf-1',pedId:'order-1',cb:'old',u:1,sent:true,items:[{id:'conf-item',iid:'order-item',p:'Produto',ps:'',ok:null}]};
 const order={id:'order-1',confId:'conf-1',n:'42',by:'owner-1',rp:'manager-1',items:[{id:'order-item',ps:'',buyer:''}],dirty:false};
 const values={'cps_conf-1_0':{value:'Comprado'},'cpq_conf-1_0':{value:'3'},'cpm_conf-1_0':{value:'motivo'},'cdv_conf-1_0':{value:'Quantidade'},'cqc_conf-1_0':{value:'2'},'cob_conf-1_0':{value:'observação'}};
 const sandbox={
  S:{conf:[conference],pdc:[order],log:{rup:[],etna:[],dl:[]}},
  V:{cfO:'conf-1',pdcO:'order-1',me:{id:'buyer-1',n:'Comprador'}},
  $:id=>values[id]||null,
  pdcRecalc:target=>{target.recalculated=true;},
  save:()=>saveResult,
  notify:(...args)=>{sandbox.notifications=(sandbox.notifications||[]).concat([args]);},
  R:()=>{sandbox.renders=(sandbox.renders||0)+1;},
  window:{stConfirm:async()=>true,stAlert:()=>{}},
  JSON,
  Date
 };
 vm.runInNewContext(source,sandbox,{timeout:1000});
 return sandbox;
};

{
 const x=createSandbox(false),before=JSON.stringify({conf:x.S.conf,pdc:x.S.pdc});
 x.handlers.pdcPurchaseSave('conf-1',0);
 assert.equal(JSON.stringify({conf:x.S.conf,pdc:x.S.pdc}),before,'failed purchase save must restore both linked records');
}
{
 const x=createSandbox(false),before=JSON.stringify({conf:x.S.conf,pdc:x.S.pdc});
 x.handlers.pdcPurchaseSet('conf-1',0,'Parcial');
 assert.equal(JSON.stringify({conf:x.S.conf,pdc:x.S.pdc}),before,'failed purchase status must restore both linked records');
}
{
 const x=createSandbox(false),before=JSON.stringify(x.S.conf);
 assert.equal(x.handlers.pdcConfSet('conf-1',0,{ok:false,dv:'Quantidade'}),false);
 assert.equal(JSON.stringify(x.S.conf),before,'failed divergence save must restore conference item');
}
{
 const x=createSandbox(false);
 x.handlers.pdcConfSave('conf-1',0);
 assert.equal((x.notifications||[]).length,0,'divergence notification must not be sent before persistence');
}
{
 const x=createSandbox(true);
 x.handlers.pdcConfSave('conf-1',0);
 assert.equal(x.S.conf[0].items[0].dv,'Quantidade');
 assert.equal((x.notifications||[]).length,1,'divergence notification follows successful persistence');
}
{
 const x=createSandbox(false),before=JSON.stringify({conf:x.S.conf,pdc:x.S.pdc});
 await x.handlers.pdcDelete('order-1');
 assert.equal(JSON.stringify({conf:x.S.conf,pdc:x.S.pdc}),before,'failed order deletion must restore both records');
 assert.equal(x.V.cfO,'conf-1');
 assert.equal(x.V.pdcO,'order-1');
}
{
 const x=createSandbox(true);
 await x.handlers.pdcDelete('order-1');
 assert.equal(x.S.conf.length,0);
 assert.equal(x.S.pdc.length,0);
 assert.equal(x.V.cfO,null);
 assert.equal(x.V.pdcO,null);
}
console.log('Purchase-linked conference tests passed: linked-record rollback, deferred divergence notification and delete rollback.');
