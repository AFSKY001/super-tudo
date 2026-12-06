import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=await fs.readFile(path.join(root,'index.html'),'utf8');
assert.doesNotMatch(html,/async\s+async\s+function\s+semvDelLista/,'List deletion must have exactly one async modifier.');
assert.match(html,/function semvStateSnapshot\(\)\s*\{/,'Snapshot must be synchronous because callers restore it immediately.');
assert.match(html,/function stableImportSignature\(rows,fields\)/);
assert.match(html,/stableImportSignature\(_0x191f95,\['c','p','te'\]\)/);
assert.match(html,/normalizeImportSignature\(/);

function extractFunction(name){
 const asyncStart=html.indexOf('async function '+name+'(');
 const start=asyncStart>=0?asyncStart:html.indexOf('function '+name+'(');
 assert.notEqual(start,-1,'Missing function '+name);
 const brace=html.indexOf('{',start);
 let depth=0,quote=null,escaped=false;
 for(let i=brace;i<html.length;i++){
  const char=html[i];
  if(quote){
   if(escaped)escaped=false;
   else if(char==='\\\\')escaped=true;
   else if(char===quote)quote=null;
   continue;
  }
  if(char==='"'||char==="'"||char==='\x60'){quote=char;continue;}
  if(char==='{')depth++;
  else if(char==='}'&&--depth===0)return html.slice(start,i+1);
 }
 throw new Error('Unclosed function '+name);
}

const functionNames=['stableImportSignature','normalizeImportSignature','semvStateSnapshot','semvRestoreState','semvApplyImport','semvDelLista','semvDelItem','semvSaveConf'];
const source=functionNames.map(extractFunction).join('\n')+'\nglobalThis.api={signature:stableImportSignature,normalizeSignature:normalizeImportSignature,snapshot:semvStateSnapshot,restore:semvRestoreState,applyImport:semvApplyImport,deleteList:semvDelLista,deleteItem:semvDelItem,saveConference:semvSaveConf};';
const importStart=html.indexOf('function semvImport(){');
const importEnd=html.indexOf('function semvHora(',importStart);
assert.notEqual(importStart,-1);
const importSource=html.slice(importStart,importEnd);
assert.match(importSource,/semvApplyImport\(_0x191f95,_0x11c804\['name'\],_0x481578,_0x23c8e9\)/,'Import must delegate its confirmed mutation to the rollback-safe helper.');
assert.match(importSource,/Esta\\x20planilha\\x20já\\x20foi\\x20importada/,'Duplicate import protection must remain.');

function baseState(){
 return {
  semvB:[{id:'old',conf:'old-conf',itens:[{c:'A',p:'Produto A'},{c:'B',p:'Produto B'}],n:2,total:100}],
  semvH:[{id:'history-old',bid:'old',n:2,total:100}],
  semvCod:['A','B'],
  conf:[{id:'old-conf',items:[{c:'A',ok:true,qf:5},{c:'B',ok:false,qf:null}]}]
 };
}
function harness({state=baseState(),saveResult=true,confirmResult=true}={}){
 const alerts=[];
 let saves=0,renders=0,uidCount=0;
 const sandbox={
  S:structuredClone(state),
  V:{cfO:'old-conf',semvO:'old',semvD:null,me:{id:'user-1'}},
  window:{stConfirm:async()=>confirmResult,stAlert:message=>alerts.push(message)},
  save:()=>{saves++;return saveResult;},
  R:()=>{renders++;},
  uid:()=> 'generated-'+(++uidCount),
  today:()=> '2026-12-06',
  semvCur:()=> (sandbox.S.conf||[]).find(item=>item.id===sandbox.V.cfO)
 };
 vm.createContext(sandbox);
 vm.runInContext(source,sandbox);
 return {sandbox,alerts,get saves(){return saves;},get renders(){return renders;}};
}
const asJson=value=>JSON.stringify(value);
const imported=[{c:'B',p:'Produto B',bar:'222',est:4,ce:2,te:8,novo:false},{c:'C',p:'Produto C',bar:'333',est:3,ce:5,te:15,novo:true}];

{
 const h=harness({saveResult:false}),before=asJson(h.sandbox.S);
 const ok=h.sandbox.api.applyImport(imported,'nova.xlsx',23,'B|Produto B|8;C|Produto C|15');
 assert.equal(ok,false);
 assert.equal(asJson(h.sandbox.S),before,'failed import must restore lists, totals, codes and conferences');
 assert.ok(h.alerts.some(message=>message.includes('Nenhuma lista foi alterada')));
 console.log('PASS - falha na importação restaura listas, totais, códigos e conferências');
}
{
 const h=harness({saveResult:true});
 const ok=h.sandbox.api.applyImport(imported,'nova.xlsx',23,'B|Produto B|8;C|Produto C|15');
 assert.equal(ok,true);
 assert.equal(h.sandbox.S.semvB.length,2);
 assert.deepEqual(h.sandbox.S.semvB[0].itens.map(item=>item.c),['A']);
 assert.equal(h.sandbox.S.semvB[0].n,1);
 assert.deepEqual(h.sandbox.S.conf[0].items.map(item=>item.c),['A'],'superseded product must also leave its previous conference');
 assert.equal(h.sandbox.S.semvB[1].itens.length,2);
 assert.equal(h.sandbox.S.semvH.length,2);
 assert.equal(h.sandbox.S.semvH[0].total,100,'historical import total must remain unchanged');
 assert.ok(h.sandbox.S.semvCod.includes('C'));
 console.log('PASS - importação bem-sucedida atualiza listas/conferências e preserva totais históricos');
}
{
 const h=harness({saveResult:false});
 h.sandbox.V.semvD={id:'draft',v:{0:{ok:true,qf:1}}};
 const before=asJson(h.sandbox.S),view={cfO:h.sandbox.V.cfO,semvO:h.sandbox.V.semvO,semvD:h.sandbox.V.semvD};
 await h.sandbox.api.deleteList('old');
 assert.equal(asJson(h.sandbox.S),before);
 assert.equal(h.sandbox.V.cfO,view.cfO);
 assert.equal(h.sandbox.V.semvO,view.semvO);
 assert.equal(h.sandbox.V.semvD,view.semvD);
 assert.ok(h.alerts.some(message=>message.includes('Nenhum dado foi removido')));
 console.log('PASS - falha ao excluir lista restaura lista, conferência e estado da tela');
}
{
 const h=harness({saveResult:true});
 await h.sandbox.api.deleteList('old');
 assert.equal(h.sandbox.S.semvB.length,0);
 assert.equal(h.sandbox.S.conf.length,0);
 assert.equal(h.sandbox.S.semvH.length,1,'deleting a list must preserve historical totals');
 console.log('PASS - exclusão bem-sucedida remove lista/conferência e mantém totais históricos');
}
{
 const h=harness({saveResult:false}),before=asJson(h.sandbox.S);
 await h.sandbox.api.deleteItem('old','B');
 assert.equal(asJson(h.sandbox.S),before);
 assert.ok(h.alerts.some(message=>message.includes('Nenhum dado foi removido')));
 console.log('PASS - falha ao excluir produto restaura lista e conferência');
}
{
 const h=harness({saveResult:true});
 await h.sandbox.api.deleteItem('old','B');
 assert.deepEqual(h.sandbox.S.semvB[0].itens.map(item=>item.c),['A']);
 assert.deepEqual(h.sandbox.S.conf[0].items.map(item=>item.c),['A']);
 assert.equal(h.sandbox.S.semvB[0].n,1);
 console.log('PASS - exclusão bem-sucedida remove o produto da lista e da conferência');

{
 const state=baseState();
 state.semvB[0].itens[1].c=2024;
 state.conf[0].items[1].c=2024;
 const h=harness({state,saveResult:true});
 await h.sandbox.api.deleteItem('old','2024');
 assert.deepEqual(h.sandbox.S.semvB[0].itens.map(item=>item.c),['A']);
 assert.deepEqual(h.sandbox.S.conf[0].items.map(item=>item.c),['A']);
 console.log('PASS - exclusão compara códigos legados numéricos e códigos importados como texto');
}
}
{
 const h=harness({saveResult:false});
 h.sandbox.V.semvD={id:'old-conf',v:{0:{ok:true,qf:7},1:{ok:false,qf:4}}};
 const draft=h.sandbox.V.semvD,before=asJson(h.sandbox.S.conf);
 h.sandbox.api.saveConference();
 assert.equal(asJson(h.sandbox.S.conf),before);
 assert.equal(h.sandbox.V.semvD,draft,'failed save must preserve the conference draft');
 assert.ok(h.alerts.some(message=>message.includes('alterações foram preservadas')));
 console.log('PASS - falha ao salvar conferência restaura dados e preserva o rascunho');
}
{
 const h=harness({saveResult:true});
 h.sandbox.V.semvD={id:'old-conf',v:{0:{ok:true,qf:7},1:{ok:false,qf:4}}};
 h.sandbox.api.saveConference();
 assert.equal(h.sandbox.S.conf[0].items[0].ok,true);
 assert.equal(h.sandbox.S.conf[0].items[0].qf,7);
 assert.equal(h.sandbox.S.conf[0].items[1].qf,4);
 assert.equal(h.sandbox.V.semvD,null);
 console.log('PASS - salvamento bem-sucedido persiste respostas e fecha rascunho');
}
{
 const h=harness({saveResult:true,confirmResult:false}),before=asJson(h.sandbox.S);
 await h.sandbox.api.deleteList('old');
 assert.equal(asJson(h.sandbox.S),before);
 assert.equal(h.saves,0,'cancelled deletion must not call save');
 console.log('PASS - cancelar exclusão não altera listas nem conferências');
}
{
 const h=harness();
 const rows=[{c:'001',p:'Arroz',te:10},{c:'002',p:'Feijão',te:20},{c:'001',p:'Arroz',te:10}];
 const fields=['c','p','te'];
 const signature=h.sandbox.api.signature(rows,fields);
 assert.equal(signature,h.sandbox.api.signature([rows[2],rows[0],rows[1]],fields),'row order must not affect the import signature');
 assert.equal(signature.split(';').length,3,'duplicate rows must remain represented');
 assert.notEqual(signature,h.sandbox.api.signature(rows.slice(0,2),fields),'repeated rows must not be silently deduplicated');
 const legacy=rows.map(row=>[row.c,row.p,row.te].join('|')).join(';');
 assert.equal(h.sandbox.api.normalizeSignature(legacy),signature,'legacy signatures must remain comparable regardless of row order');
 assert.equal(h.sandbox.api.normalizeSignature(signature),signature,'canonical signatures must remain stable when normalized again');
 assert.notEqual(signature,h.sandbox.api.signature([{...rows[0],te:11},rows[1],rows[2]],fields),'different totals must remain distinct');
 console.log('PASS - assinatura de Produtos sem venda ignora ordem, preserva repetidos e reconhece histórico legado');
}
console.log('PASS - persistência de Produtos sem venda: 10 cenários + assinatura estável.');
