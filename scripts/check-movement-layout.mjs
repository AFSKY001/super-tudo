import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
const failures = [];
let passed = 0;

function check(condition, message) {
  if (!condition) failures.push(message);
  else {
    passed += 1;
    console.log('PASS - ' + message);
  }
}

const etiqStart = html.indexOf(',etiqBox=');
const etiqEnd = html.indexOf(',rupBtn=', etiqStart);
const rMovStart = html.indexOf('function rMov(){');
const rMovEnd = html.indexOf('function migMovBack()', rMovStart);
const importStart = html.indexOf('async function movImport(){');
const importEnd = html.indexOf('function movClass(', importStart);
const saveStart = html.indexOf('function movEntSave(){');
const saveEnd = html.indexOf('function movEntForm(', saveStart);

check(etiqStart >= 0 && etiqEnd > etiqStart, 'O componente de entregas de etiqueta está localizado.');
check(rMovStart >= 0 && rMovEnd > rMovStart, 'A rota de Movimentação está localizada.');
check(importStart >= 0 && importEnd > importStart, 'O importador universal está localizado.');
check(saveStart >= 0 && saveEnd > saveStart, 'O salvamento manual de etiquetas está localizado.');

const etiqBox = html.slice(etiqStart, etiqEnd);
const rMov = html.slice(rMovStart, rMovEnd);
const movImport = html.slice(importStart, importEnd);
const movEntSave = html.slice(saveStart, saveEnd);

check(/etiqBox=\(records,actionHtml=''\)=>/.test(etiqBox), 'O painel Entregues no mês aceita uma ação secundária opcional.');
check(/actionHtml\?'<div class="row sp"><b>Entregues no mês<\/b>'\+actionHtml/.test(etiqBox), 'A ação secundária é renderizada dentro do cabeçalho do próprio painel de etiquetas.');
check(/movImport\(\).*?\+\\x20Importar\\x20lista/s.test(rMov), 'A importação universal continua como ação principal no topo de Movimentação.');
check(/etiqBox\(S\[_0x4d8210\(0x5f2\)\]\['etiq'\]\|\|\[\],'<button class="bt g" type="button" onclick="V\.movEnt=1;R\(\)">\+ Entrega de etiqueta<\/button>'\)/.test(rMov), 'O registro manual de entrega de etiqueta fica dentro da seção Entregues no mês.');
check(!/Alteração\\x20de\\x20preço\\x20\(etiquetas\)<\/b><div\\x20class=\\x22row/.test(rMov), 'O segundo botão + não fica mais aninhado no cartão de importação de alteração de preço.');
check(/movFila\(_0x3c8c5a\)/.test(movImport) && /'ENT':0x0,'PRE':0x0,'MAN':0x0/.test(movImport), 'A importação continua classificando Entrada, Preço e motivos desconhecidos separadamente.');
check(/Esta\\x20lista\\x20já\\x20foi\\x20importada/.test(movImport), 'A proteção contra reimportação da mesma lista permanece.');
check(/FS\[type\]\.F\.forEach/.test(movEntSave) && /if\(!save\(\)\)/.test(movEntSave) && /afterNew\(type,record\)/.test(movEntSave) && !/addL\(\)/.test(movEntSave), 'O formulário manual usa salvamento isolado, restaura em caso de falha e só notifica após persistir.');

if (failures.length) {
  console.error('Contrato de Movimentação falhou:');
  failures.forEach(message => console.error('- ' + message));
  process.exitCode = 1;
} else {
  console.log('Contrato de layout e ações de Movimentação aprovado: ' + passed + ' verificações.');
}
