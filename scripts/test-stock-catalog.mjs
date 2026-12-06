import fs from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html=await fs.readFile(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf('function stockNorm(value){');
const end=html.indexOf('function stockOpen(element){',start);
assert.notEqual(start,-1,'stockNorm must exist');
assert.notEqual(end,-1,'stock catalog helpers must end before stockOpen');
const source=html.slice(start,end)+'\nglobalThis.buildStockCatalog=stockBuildCatalog;';
const context={S:{log:{},semvB:[],movB:[],conf:[],pdc:[]}};
vm.createContext(context);
vm.runInContext(source,context);

{
 context.S.log.desp=[{id:'zero-1',p:'Produto teste',c:'000123',q:0,preco:0,d:'2026-12-01'}];
 const catalog=context.buildStockCatalog();
 assert.equal(catalog.length,1);
 assert.match(catalog[0].history[0].details,/Quantidade: 0/,'zero quantity must remain visible');
 assert.match(catalog[0].history[0].details,/Preço: 0/,'zero price must remain visible');
 console.log('PASS - quantidade e preço iguais a zero são preservados no histórico');
}
{
 context.S.log={desp:[{id:'d1',p:'Farinha',c:'000456',q:2,d:'2026-12-01'}],rup:[{id:'r1',p:'Farinha de trigo',c:'000456',q:1,d:'2026-12-02'}]};
 const catalog=context.buildStockCatalog();
 assert.equal(catalog.length,1,'same normalized product code must produce one catalog item');
 assert.equal(catalog[0].history.length,2,'history from both modules must be retained');
 assert.equal(catalog[0].name,'Farinha de trigo','longer descriptive name should remain the display name');
 console.log('PASS - código igual reúne o produto e preserva histórico de módulos diferentes');
}
{
 context.S.log={desp:[{id:'d1',p:'Arroz',c:'111',d:'2026-12-01'},{id:'d2',p:'Arroz',c:'222',d:'2026-12-01'}]};
 const catalog=context.buildStockCatalog();
 assert.equal(catalog.length,2,'same name with different product codes must remain separate');
 console.log('PASS - nomes iguais com códigos diferentes não são mesclados');
}
{
 context.S.log={desp:[{p:'Produto teste',c:'000123',q:0,d:'2026-12-01'},{p:'Produto teste',c:'000123',d:'2026-12-01'}]};
 const catalog=context.buildStockCatalog();
 assert.equal(catalog.length,1);
 assert.equal(catalog[0].history.length,2,'zero quantity and missing quantity are distinct events');
 console.log('PASS - evento com quantidade zero não é confundido com evento sem quantidade');
}
{
 context.S.log={desp:[{p:'Produto teste',c:'000124',q:1,preco:0,d:'2026-12-01'},{p:'Produto teste',c:'000124',q:1,preco:5,d:'2026-12-01'}]};
 const catalog=context.buildStockCatalog();
 assert.equal(catalog.length,1);
 assert.equal(catalog[0].history.length,2,'different prices must remain separate events');
 console.log('PASS - eventos com preços diferentes não são deduplicados');
}
{
 const item={c:'000300',p:'Feijão',bar:'333',est:3,ce:4,te:12};
 context.S={log:{},semvB:[{arq:'semv.csv',data:'2026-12-04',itens:[item]}],movB:[],conf:[{nome:'Produtos sem venda · semv.csv',d:'2026-12-04',items:[{...item}]}],pdc:[]};
 const catalog=context.buildStockCatalog();
 assert.equal(catalog.length,1);
 assert.equal(catalog[0].history.length,1,'matching import and conference event must appear once');
 console.log('PASS - item importado e sua conferência não duplicam o histórico');
}
{
 context.S={log:{},semvB:[],movB:[],conf:[],pdc:[]};
 assert.equal(context.buildStockCatalog().length,0);
 console.log('PASS - catálogo sem fontes retorna lista vazia');
}
{
 context.S={log:{desp:[
  {id:'a1',p:'Arroz tipo A',c:'111',bar:'333',d:'2026-12-01'},
  {id:'b1',p:'Arroz tipo B',c:'222',bar:'444',d:'2026-12-01'},
  {id:'a2',p:'Arroz tipo A',c:'111',bar:'444',d:'2026-12-02'},
  {id:'b2',p:'Arroz tipo B',bar:'444',d:'2026-12-03'}
 ]},semvB:[],movB:[],conf:[],pdc:[]};
 const catalog=context.buildStockCatalog();
 assert.equal(catalog.length,2,'a conflicting barcode must not merge two products already identified by distinct codes');
 const productA=catalog.find(item=>item.code==='111');
 const productB=catalog.find(item=>item.code==='222');
 assert.ok(productA&&productB,'both independently identified products must remain in the catalog');
 assert.equal(productA.history.length,2,'the record with a known code must follow code identity');
 assert.equal(productB.history.length,2,'the conflicting barcode mapping must remain attached to its original product');
 console.log('PASS - conflito entre código e barras preserva as duas identidades e seus históricos');
}
console.log('PASS - catálogo de Estoque: 8 cenários.');
