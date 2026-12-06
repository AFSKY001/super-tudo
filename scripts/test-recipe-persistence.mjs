import fs from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import Core from '../routine.js';

const source=await fs.readFile(new URL('../routine.js',import.meta.url),'utf8');
function extract(startMarker,endMarker){
 const start=source.indexOf(startMarker);assert.notEqual(start,-1,'Missing '+startMarker);
 const end=source.indexOf(endMarker,start);assert.notEqual(end,-1,'Missing '+endMarker);
 return source.slice(start,end).trim();
}
const saveSource=extract('const recipeSave=()=>{','const recipeDelete=async id=>{');
const deleteSource=extract('const recipeDelete=async id=>{','const recipeFieldHtml=');
function validRecipe(overrides={}){
 return Core.recipes.normalize({nome:'Pão francês',ingredientes:[{nome:'Farinha',unidade:'kg',peso:'5'}],pesoInicial:'5',pesoFinal:'4.5',rendimento:'80',unidadeRendimento:'unidades',pessoas:'2',tempoPreparo:'1h',tempoForno:'18 min',preparo:'Misturar e assar',usaEmbalagem:'nao',responsavel:'Padeiro',dataVersao:'06/12/2026 · v1',...overrides});
}
function harness({rows=[],saveResult=true,confirmResult=true}={}){
 const alerts=[];let renders=0;
 const state={log:{receitas:JSON.parse(JSON.stringify(rows))}};
 const sandbox={
  S:state,
  V:{recipeDraft:null},
  Core,recipeKey:'receitas',
  recipeCanWrite:()=>true,
  recipeList(){state.log.receitas=Array.isArray(state.log.receitas)?state.log.receitas:[];return state.log.receitas;},
  uid:()=> 'new-id',
  save:()=>saveResult,
  R:()=>{renders++;},
  root:{stAlert:m=>alerts.push(m),stConfirm:async()=>confirmResult},
  Date,
  JSON,
 };
 vm.createContext(sandbox);
 vm.runInContext(saveSource+'\n'+deleteSource+'\nglobalThis.runRecipeSave=recipeSave;globalThis.runRecipeDelete=recipeDelete;',sandbox);
 return {sandbox,alerts,get renders(){return renders;}};
}

{
 const h=harness({saveResult:false});const draft=validRecipe({id:'new'});h.sandbox.V.recipeDraft=draft;
 h.sandbox.runRecipeSave();
 assert.equal(h.sandbox.S.log.receitas.length,0,'failed create must restore the empty list');
 assert.equal(h.sandbox.V.recipeDraft,draft,'failed create must keep the exact draft available');
 assert.match(h.alerts[0],/continuam no formulário/);
 console.log('PASS - falha no cadastro restaura a lista e preserva o rascunho');
}
{
 const existing={...validRecipe(),id:'r1',createdAt:1,updatedAt:2};
 const h=harness({rows:[existing],saveResult:false});const draft={...validRecipe({nome:'Pão alterado'}),id:'r1',createdAt:1};h.sandbox.V.recipeDraft=draft;
 h.sandbox.runRecipeSave();
 assert.equal(h.sandbox.S.log.receitas[0].nome,'Pão francês','failed edit must restore the original record');
 assert.equal(h.sandbox.V.recipeDraft,draft,'failed edit must keep edited values in the form');
 console.log('PASS - falha na edição restaura a ficha original e mantém os valores editados');
}
{
 const h=harness({saveResult:true});h.sandbox.V.recipeDraft=validRecipe({id:'new'});
 h.sandbox.runRecipeSave();
 assert.equal(h.sandbox.S.log.receitas.length,1);assert.equal(h.sandbox.V.recipeDraft,null);
 console.log('PASS - cadastro bem-sucedido persiste e fecha o formulário');
}
{
 const existing={...validRecipe(),id:'r1',createdAt:1};const h=harness({rows:[existing],saveResult:true});
 const draft={...validRecipe({nome:'Pão editado'}),id:'r1',createdAt:1};h.sandbox.V.recipeDraft=draft;
 h.sandbox.runRecipeSave();
 assert.equal(h.sandbox.S.log.receitas.length,1);
 assert.equal(h.sandbox.S.log.receitas[0].nome,'Pão editado');
 assert.equal(h.sandbox.S.log.receitas[0].createdAt,1);
 assert.equal(h.sandbox.V.recipeDraft,null);
 console.log('PASS - edição bem-sucedida atualiza a ficha e preserva a data de criação');
}
{
 const existing={...validRecipe(),id:'r1'};const h=harness({rows:[existing],saveResult:false});
 await h.sandbox.runRecipeDelete('r1');
 assert.equal(h.sandbox.S.log.receitas.length,1,'failed delete must restore the record');
 assert.equal(h.sandbox.S.log.receitas[0].id,'r1');
 assert.match(h.alerts[0],/Nenhum dado foi removido/);
 console.log('PASS - falha na exclusão restaura a ficha e informa que nada foi removido');
}
{
 const existing={...validRecipe(),id:'r1'};const h=harness({rows:[existing],saveResult:true});
 await h.sandbox.runRecipeDelete('r1');
 assert.equal(h.sandbox.S.log.receitas.length,0);
 console.log('PASS - exclusão bem-sucedida remove a ficha');
}
{
 const existing={...validRecipe(),id:'r1'};const h=harness({rows:[existing],saveResult:true,confirmResult:false});
 await h.sandbox.runRecipeDelete('r1');
 assert.equal(h.sandbox.S.log.receitas.length,1);
 console.log('PASS - cancelamento da confirmação não altera a lista');
}
console.log('PASS - persistência de receitas: 7 cenários.');
