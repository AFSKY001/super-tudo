import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf('function cfSave(');
const end=html.indexOf('function cfCancel(',start);
assert.notEqual(start,-1,'cfSave must exist');
assert.notEqual(end,-1,'cfCancel must follow cfSave');
const source=html.slice(start,end)+'\nthis.saveConference=cfSave;';

const createSandbox=saveResult=>{
 const sandbox={
  S:{conf:[{id:'conf-1',t:'ruptura',d:'2026-12-01',u:1,sent:true,items:[{id:'item-1',p:'Produto',ok:null,fu:'',rp:false}]}],team:[{id:'person-1',n:'Responsável'}],pdc:[],log:{rup:[],etna:[],dl:[],nt:[]}},
  V:{cfO:'conf-1',cfD:{id:'conf-1',ops:[{k:'fu',i:0,v:'Responsável'}]}},
  confNotificationBuffer:null,
  sends:[],
  confStateSnapshot(){return JSON.parse(JSON.stringify({conf:this.S.conf,rup:this.S.log.rup,etna:this.S.log.etna,dl:this.S.log.dl}));},
  confStateRestore(snapshot){this.S.conf=snapshot.conf;this.S.log.rup=snapshot.rup;this.S.log.etna=snapshot.etna;this.S.log.dl=snapshot.dl;},
  cfApply:()=>{},
  mkRup(conference,item){this.S.log.rup.push({id:'rup-1'});item.rp=true;},
  dd0:()=>3,
  etqCheck(){notify(['person-1'],'aviso-etiqueta');},
  save:()=>saveResult,
  notify(...args){if(confNotificationBuffer){confNotificationBuffer.push(args);return;}this.sends.push(args);},
  R:()=>{sandbox.renders=(sandbox.renders||0)+1;},
  window:{stAlert:()=>{}},
  console,
  Date,
  JSON
 };
 const prelude=`let confNotificationBuffer=null;
function confStateSnapshot(){return {conf:JSON.parse(JSON.stringify(S['conf']||[])),rup:JSON.parse(JSON.stringify(S['log']['rup']||[])),etna:JSON.parse(JSON.stringify(S['log']['etna']||[])),dl:JSON.parse(JSON.stringify(S['log']['dl']||[]))};}
function confStateRestore(snapshot){S['conf']=snapshot.conf;S['log']['rup']=snapshot.rup;S['log']['etna']=snapshot.etna;S['log']['dl']=snapshot.dl;}
function cfApply(){}
function mkRup(conference,item){S.log.rup.push({id:'rup-1'});item.rp=true;}
function dd0(){return 3;}
function etqCheck(){notify(['person-1'],'aviso-etiqueta');}
function save(){return SAVE_RESULT;}
function notify(...args){if(confNotificationBuffer){confNotificationBuffer.push(args);return;}S.log.nt.push({message:args[1]});}
function R(){}
const SAVE_RESULT=${saveResult};
`;
 const context={...sandbox};
 vm.runInNewContext(prelude+source+'\nthis.saveConference=cfSave;',context,{timeout:1000});
 return context;
};

{
 const x=createSandbox(false),before=JSON.stringify(x.S),draft=x.V.cfD;
 x.saveConference();
 assert.equal(JSON.stringify(x.S),before,'failed batch save must restore conference and auxiliary logs');
 assert.equal(x.V.cfD,draft,'failed batch save must preserve the editable draft');
 assert.equal(x.S.log.nt.length,0,'failed batch save must not create notification records');
}
{
 const x=createSandbox(true);
 x.saveConference();
 assert.equal(x.S.conf[0].items[0].fu,'Responsável');
 assert.equal(x.S.log.rup.length,1);
 assert.equal(x.S.log.nt.length,2,'deferred notifications are created only after successful persistence');
 assert.equal(x.V.cfD,null);
}
console.log('Conference batch-save tests passed: rollback, draft retention and deferred notifications.');
