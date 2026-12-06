import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const start=html.indexOf('function csvObjs(');
const end=html.indexOf('function readRows(',start);
assert.notEqual(start,-1,'csvObjs must exist in index.html');
assert.notEqual(end,-1,'readRows must follow csvObjs');
const source=html.slice(start,end)+'\nthis.csvObjs=csvObjs;';
const sandbox={};
vm.runInNewContext(source,sandbox,{timeout:1000});
const parse=sandbox.csvObjs;

const quoted=parse('\uFEFFcodigo;descricao;preco\r\n001;"Produto; especial";12,50\r\n002;"Produto ""premium""";8,90');
assert.equal(quoted.length,2);
assert.equal(quoted[0].codigo,'001');
assert.equal(quoted[0].descricao,'Produto; especial');
assert.equal(quoted[1].descricao,'Produto "premium"');
assert.equal(quoted[1].preco,'8,90');

const multiline=parse('codigo,descricao,preco\r\n003,"Produto da\nlinha fria",4.25\r\n004,Produto simples,2.00');
assert.equal(multiline.length,2);
assert.equal(multiline[0].descricao,'Produto da\nlinha fria');
assert.equal(multiline[1].codigo,'004');

const comma=parse('codigo,descricao\n005,"Produto, com vírgula"\n');
assert.equal(comma[0].descricao,'Produto, com vírgula');

assert.throws(()=>parse('codigo;descricao\n006;"campo sem fechamento'),/aspas não fechadas/);
assert.deepEqual(Array.from(parse('')),[]);
console.log('CSV import tests passed: BOM, delimiters, escaped quotes, quoted separators, multiline fields, CRLF and malformed quotes.');
