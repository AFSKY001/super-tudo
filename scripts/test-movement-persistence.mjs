import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=await fs.readFile(path.join(root,'index.html'),'utf8');

function extractFunction(name){
 const start=html.indexOf('function '+name+'(');
 assert.notEqual(start,-1,'Missing function '+name);
 const brace=html.indexOf('{',start);
 let depth=0,quote=null,escaped=false;
 for(let i=brace;i<html.length;i++){
  const char=html[i];
  if(quote){
   if(escaped)escaped=false;
   else if(char==='\\')escaped=true;
   else if(char===quote)quote=null;
   continue;
  }
  if(char==='"'||char==="'"||char==='\x60'){quote=char;continue;}
  if(char==='{')depth++;
  else if(char==='}'&&--depth===0)return html.slice(start,i+1);
 }
 throw new Error('Unclosed function '+name);
}

const importStart=html.indexOf('async function movImport(){');
const importEnd=html.indexOf('function movClassifyItem(',importStart);
assert.ok(importStart>=0&&importEnd>importStart,'Movement importer source must be present.');
assert.match(html,/function movCommitImport\(items,file,signature,fileMeta\)/);
assert.match(html,/function stableImportSignature\(rows,fields\)/);
assert.match(html,/stableImportSignature\(_0x20816f,\['c','mot','preco','loja'\]\)/);
assert.match(html,/normalizeImportSignature\(/);
assert.match(html,/movCommitImport\(_0x20816f,_0x142e9d,_0x3d15cb,_0x176d9a\)/,'Universal import must delegate its commit.');
assert.match(html,/function movClass\(itemId,queue\)\{return movClassifyItem\(itemId,queue\);\}/);
assert.match(html,/movRestoreState\(snapshot\)/);

const names=['stableImportSignature','normalizeImportSignature','movStateSnapshot','movRestoreState','movCommitImport','movClassifyItem','movEntSave'];
const source=names.map(extractFunction).join(String.fromCharCode(10))+String.fromCharCode(10)+'globalThis.api={signature:stableImportSignature,normalizeSignature:normalizeImportSignature,snapshot:movStateSnapshot,restore:movRestoreState,commitImport:movCommitImport,classify:movClassifyItem,saveManualLabel:movEntSave};';

function baseState(){
 return {
  log:{etiq:[{id:'label-old',n:'Ana',q:'2'}]},
  movB:[{id:'manual-old',arq:'old.xlsx',items:[{id:'old-item',c:'OLD',fila:'MAN'}]}],
  conf:[{id:'conf-old',src:'mov_ent',items:[{id:'old-conf-item',c:'OLD'}]}]
 };
}
function harness({state=baseState(),saveResult=true}={}){
 const alerts=[];
 let saves=0,renders=0,uid=0;
 const formValues={d:'2026-12-06',n:'Ana',r:'assinatura-data',m:'Reposição',q:'12'};
 const order=[],afterNewCalls=[];
 const sandbox={
  S:structuredClone(state),
  V:{me:{id:'user-1',n:'Operador'},movEnt:1,reg:'mov',add:1,ed:'editing',regTab:'form',rs:'mov'},
  FS:{etiq:{F:[{k:'d'},{k:'n'},{k:'r'},{k:'m'},{k:'q'}]}},
  $:id=>({value:formValues[id.slice(2)]??''}),
  ownBy:()=>({by:'user-1',sent:false}),
  afterNew:(type,record)=>{order.push('afterNew');afterNewCalls.push({type,record:structuredClone(record)});},
  scrollTo:()=>order.push('scroll'),
  uid:()=> 'generated-'+(++uid),
  today:()=> '2026-12-06',
  save:()=>{saves++;order.push('save');return saveResult;},
  R:()=>{renders++;order.push('render');},
  window:{stAlert:message=>alerts.push(message)},
  movConfImport:(items,type,src,file,label,signature)=>({id:'new-'+src,t:type,src,nome:label,file:file.name,sig:signature,items:items.map(item=>({id:item.id,c:item.c}))}),
  movConf:(items,type,src,label,signature)=>({id:'classified-'+src,t:type,src,nome:label,sig:signature,items:items.map(item=>({id:item.id,c:item.c}))})
 };
 vm.createContext(sandbox);
 vm.runInContext(source,sandbox);
 return {sandbox,alerts,formValues,order,afterNewCalls,get saves(){return saves;},get renders(){return renders;}};
}
const asJson=value=>JSON.stringify(value);
const items=[
 {id:'entry-1',c:'100',fila:'ENT',p:'Produto entrada'},
 {id:'price-1',c:'200',fila:'PRE',p:'Produto preço'},
 {id:'manual-1',c:'300',fila:'MAN',p:'Produto manual'}
];
const file={name:'movimentacao.xlsx'};
const meta={rem:false,data:'2026-12-06'};

{
 const h=harness({saveResult:false}),before=asJson(h.sandbox.S);
 const ok=h.sandbox.api.commitImport(items,file,'signature-1',meta);
 assert.equal(ok,false);
 assert.equal(asJson(h.sandbox.S),before,'failed import must restore both conference and manual queues');
 assert.equal(h.saves,1);
 assert.ok(h.alerts.some(message=>message.includes('Nenhuma movimentação foi alterada')));
 console.log('PASS - falha na importação restaura conferências e fila manual');
}
{
 const h=harness({saveResult:true});
 const ok=h.sandbox.api.commitImport(items,file,'signature-1',meta);
 assert.equal(ok,true);
 assert.equal(h.sandbox.S.conf.length,3,'ENT and PRE must become separate conference lists');
 assert.deepEqual(h.sandbox.S.conf.slice(1).map(item=>item.src),['mov_ent','mov_pre']);
 assert.equal(h.sandbox.S.movB.length,2);
 assert.deepEqual(h.sandbox.S.movB[1].items.map(item=>item.id),['manual-1'],'unknown reasons remain in the manual classification queue');
 assert.equal(h.sandbox.S.movB[1].sig,'signature-1');
 assert.ok(h.alerts.some(message=>message.includes('3 linha(s) importada(s)')));
 console.log('PASS - importação bem-sucedida separa Entrada, Preço e classificação manual');
}
{
 const state=baseState();
 state.movB=[{id:'remarcacao',arq:'remarcacao.xlsx',arqRem:true,dataArquivo:'2026-12-01',arquivoOriginal:'origem.xlsx',items:[{id:'item-1',c:'400',fila:'MAN'}]}];
 const h=harness({state,saveResult:false}),before=asJson(h.sandbox.S);
 const ok=h.sandbox.api.classify('item-1','ENT');
 assert.equal(ok,false);
 assert.equal(asJson(h.sandbox.S),before,'failed classification must restore the source batch and conference queue');
 assert.ok(h.alerts.some(message=>message.includes('Nenhuma movimentação foi alterada')));
 console.log('PASS - falha ao classificar restaura item e lote de origem');
}
{
 const state=baseState();
 state.movB=[{id:'remarcacao',arq:'remarcacao.xlsx',arqRem:true,dataArquivo:'2026-12-01',arquivoOriginal:'origem.xlsx',items:[{id:'item-1',c:'400',fila:'MAN'}]}];
 const h=harness({state,saveResult:true});
 const ok=h.sandbox.api.classify('item-1','ENT');
 assert.equal(ok,true);
 assert.equal(h.sandbox.S.movB.length,0);
 assert.equal(h.sandbox.S.conf.length,2);
 const created=h.sandbox.S.conf[1];
 assert.equal(created.src,'mov_ent');
 assert.equal(created.arqRem,true);
 assert.equal(created.dataArquivo,'2026-12-01');
 assert.equal(created.arquivoOriginal,'origem.xlsx');
 console.log('PASS - classificação bem-sucedida move item e preserva metadados de remarcação');
}
{
 const h=harness({saveResult:true}),before=asJson(h.sandbox.S);
 const ok=h.sandbox.api.classify('missing','ENT');
 assert.equal(ok,false);
 assert.equal(asJson(h.sandbox.S),before);
 assert.equal(h.saves,0,'missing item must not persist a no-op');
 console.log('PASS - item inexistente não altera nem salva dados');
}
{
 const h=harness({saveResult:false}),before=asJson(h.sandbox.S.log.etiq);
 const ok=h.sandbox.api.saveManualLabel();
 assert.equal(ok,false);
 assert.equal(asJson(h.sandbox.S.log.etiq),before,'failed manual label save must restore the previous log');
 assert.equal(h.sandbox.V.movEnt,1,'the form must remain open after a failed save');
 assert.equal(h.renders,0,'the form must not rerender and discard typed values after a failed save');
 assert.equal(h.afterNewCalls.length,0,'notifications must not be emitted for an uncommitted label');
 assert.equal(h.saves,1);
 console.log('PASS - falha na entrega manual preserva registro anterior, formulário e não notifica');
}
{
 const h=harness({saveResult:true});
 const ok=h.sandbox.api.saveManualLabel();
 assert.equal(ok,true);
 assert.equal(h.sandbox.S.log.etiq.length,2);
 const saved=h.sandbox.S.log.etiq[1];
 assert.deepEqual({d:saved.d,n:saved.n,r:saved.r,m:saved.m,q:saved.q,by:saved.by,sent:saved.sent},{d:'2026-12-06',n:'Ana',r:'assinatura-data',m:'Reposição',q:'12',by:'user-1',sent:false});
 assert.equal(h.afterNewCalls.length,1,'notification hook must run only after persistence succeeds');
 assert.deepEqual(h.order.slice(0,2),['save','afterNew'],'the record must be persisted before notifications are created');
 assert.equal(h.sandbox.V.movEnt,0);
 assert.equal(h.sandbox.V.ed,null);
 assert.equal(h.renders,1);
 console.log('PASS - entrega manual salva campos e só então dispara notificação e fecha formulário');
}
{
 const h=harness({state:{log:{},movB:[],conf:[]},saveResult:false});
 const ok=h.sandbox.api.saveManualLabel();
 assert.equal(ok,false);
 assert.equal(Object.hasOwn(h.sandbox.S.log,'etiq'),false,'failed first save must not leave an empty or phantom log');
 console.log('PASS - falha no primeiro lançamento não deixa lista fantasma de etiquetas');
}
{
 const h=harness();
 const rows=[{c:'100',mot:'Entrada',preco:null,loja:'A'},{c:'200',mot:'Preço',preco:3.5,loja:'B'},{c:'100',mot:'Entrada',preco:null,loja:'A'}];
 const fields=['c','mot','preco','loja'];
 const signature=h.sandbox.api.signature(rows,fields);
 assert.equal(signature,h.sandbox.api.signature([rows[1],rows[2],rows[0]],fields),'row order must not affect the import signature');
 assert.equal(signature.split(';').length,3,'duplicate rows must remain represented');
 assert.notEqual(signature,h.sandbox.api.signature(rows.slice(0,2),fields),'removing a repeated row must change the signature');
 const legacy=rows.map(row=>[row.c,row.mot,row.preco,row.loja].join('|')).join(';');
 assert.equal(h.sandbox.api.normalizeSignature(legacy),signature,'legacy order-dependent signatures must normalize to the same identity');
 assert.equal(h.sandbox.api.normalizeSignature(signature),signature,'canonical signatures must remain stable when normalized again');
 assert.notEqual(signature,h.sandbox.api.signature([{...rows[0],preco:9},rows[1],rows[2]],fields),'different row values must remain distinct');
 console.log('PASS - assinatura de Movimentação ignora ordem, preserva repetidos e reconhece histórico legado');
}
console.log('PASS - persistência de Movimentação: 9 cenários + assinatura estável.');
