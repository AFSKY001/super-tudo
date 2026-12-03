import assert from 'node:assert/strict';
import { validateSectorHierarchy, resolveOccurrenceSector, calculateSectorProgress, migrateLegacySectorCatalog, migrateLegacyTeamSector, normalizeTeamSectorIds } from './sector-hierarchy.mjs';

const sectors = [
  { id: 'pereciveis', name: 'Perecíveis' },
  { id: 'frios', name: 'Frios', parentId: 'pereciveis' },
  { id: 'laticinios', name: 'Laticínios', parentId: 'pereciveis' },
  { id: 'hortifruti', name: 'Hortifruti', parentId: 'pereciveis' },
  { id: 'mercearia', name: 'Mercearia' },
  { id: 'frente-loja', name: 'Frente Loja' },
  { id: 'bazar', name: 'Bazar', parentId: 'mercearia' },
  { id: 'bebidas', name: 'Bebidas', parentId: 'mercearia' }
];

assert.deepEqual(validateSectorHierarchy(sectors), []);

import fs from 'node:fs';
import path from 'node:path';
const appSource=fs.readFileSync(path.resolve('index.html'),'utf8');
assert.match(appSource,/function sectorHierarchyHTML\(\)[\s\S]{0,4000}sectorHierarchyAdd\(\)/,'A Gestão deve exibir a interface para criar setores e subsetores.');
assert.match(appSource,/function sectorHierarchyAdd\(\)[\s\S]{0,900}parentId:parentId\|\|null/,'A criação deve vincular subsetores a um setor principal.');
assert.match(appSource,/function sectorHierarchyDelete\(id\)[\s\S]{0,650}entry\.parentId===id/,'Não deve permitir excluir um setor principal enquanto ainda houver subsetores.');
assert.match(appSource,/function perfRoutineSectorProgressHTML\(period\)[\s\S]{0,3000}occurrence\.sectorId/,'O progresso setorial deve consultar o setor gravado na própria ocorrência.');
assert.match(appSource,/function perfRoutineOccurrenceIndex\(startDate,endDate\)[\s\S]{0,1800}occurrence\.value&&occurrence\.value\.snapshot&&occurrence\.value\.snapshot\.mandatory===false/,'O índice da Rotina deve excluir ocorrências opcionais também quando o snapshot estiver aninhado.');
assert.match(appSource,/function perfRoutineSectorProgressHTML\(period\)[\s\S]{0,1800}occurrence\.value&&occurrence\.value\.snapshot&&occurrence\.value\.snapshot\.mandatory===false/,'O relatório setorial deve aplicar a mesma regra para snapshots aninhados.');
assert.match(appSource,/occurrence\.status==='done'/,'O progresso setorial deve contar como concluídas somente ocorrências marcadas como done.');
assert.match(appSource,/Rotina por setor de atribuição[\s\S]{0,500}subsetores aparecem separadamente/,'O relatório deve explicar a consolidação dos subsetores sem duplicar o total geral.');
assert.match(appSource,/Comparação por setor das pessoas/,'A comparação antiga por cadastro deve ser identificada como comparação de pessoas, não como classificação das atividades.');
assert.match(appSource,/function perfPersonHasSector\(person,sector\)[\s\S]{0,900}person\.sectorIds/,'Os filtros de desempenho devem reconhecer todas as responsabilidades setoriais da pessoa.');
assert.match(appSource,/function perfPersonHasSector\(person,sector\)[\s\S]{0,900}person\.sectorIds\.some\(id=>String\(byId\.get\(String\(id\)\)\?\.parentId\|\|''\)===targetId\)/,'Pessoas responsáveis por subsetores devem aparecer também no filtro do setor principal correspondente.');
assert.match(appSource,/function perfPersonSectorLabel\(person\)[\s\S]{0,900}person\.sectorIds[\s\S]{0,500}parent\.name/,'O cartão individual deve mostrar todas as responsabilidades com o caminho do subsetor.');
assert.match(appSource,/Comparação por setor das pessoas responsáveis[\s\S]{0,450}médias das pessoas vinculadas/,'O comparativo deve esclarecer que a pessoa pode aparecer em mais de um setor e não representa soma exclusiva de atividades.');
assert.match(appSource,/function evaluationSectorEntries\(\)[\s\S]{0,900}parent\.name.*item\.name/,'A seleção de avaliações deve listar subsetores com seu caminho hierárquico.');
assert.match(appSource,/function evalPublicTargetFields\(type\)[\s\S]{0,900}evaluationSectorSelect/,'Links externos de avaliação devem usar o catálogo hierárquico de setores.');
assert.match(appSource,/function rClima\(\)[\s\S]{0,1800}evaluationSectorEntries\(\)/,'Pesquisas internas de clima devem listar setores e subsetores hierárquicos.');
assert.match(appSource,/function perfLeaderPeople[\s\S]{0,1800}perfPersonHasAnySector/,'A equipe do responsável deve considerar a interseção de múltiplos setores.');
assert.match(appSource,/function perfGetPeople[\s\S]{0,500}perfPersonHasSector/,'O recorte de desempenho por setor deve considerar responsabilidades múltiplas.');
assert.match(appSource,/function perfScopeMatch[\s\S]{0,1400}perfPersonHasSector/,'Os registros operacionais sem setor explícito devem usar a pessoa somente como fallback de responsabilidade, não para classificar a Rotina.');
assert.match(appSource,/function personSectorIds\(personItem\)[\s\S]{0,300}if\(Array\.isArray\(personItem\?\.sectorIds\)\)return/,'Uma lista sectorIds vazia deve significar nenhuma responsabilidade, sem reativar o setor legado.');
assert.match(appSource,/function perfPersonHasSector\(person,sector\)[\s\S]{0,700}if\(Array\.isArray\(person\.sectorIds\)\)return person\.sectorIds\.map\(String\)\.includes\(targetId\)/,'Filtros de pessoas devem respeitar uma lista sectorIds vazia e não recorrer ao setor legado.');
assert.match(appSource,/function perfPersonSectorLabel\(person\)[\s\S]{0,1000}if\(!Array\.isArray\(person\.sectorIds\)\)/,'Rótulos individuais só devem usar o campo legado quando sectorIds ainda não existe.');
assert.match(appSource,/async function sectorHierarchyDelete\(id\)[\s\S]{0,2400}S\.sectors=\(Array\.isArray\(S\.sectors\)\?S\.sectors:\[\]\)\.filter/,'Excluir setor também deve removê-lo do catálogo legado para não reaparecer após recarregar.');
assert.match(appSource,/function personSectorPicker\(personItem\)[\s\S]{0,900}name="tsector"/,'O cadastro de pessoas deve permitir múltiplas responsabilidades setoriais.');
assert.match(appSource,/_0xselectedSectorIds=_0x45c7e4\('tsector'\)[\s\S]{0,500}'sectorIds':_0xselectedSectorIds/,'As responsabilidades selecionadas devem ser coletadas uma vez e salvas no cadastro, independentemente do cargo.');
assert.match(appSource,/_0xselectedPrimarySector=sectorHierarchyCatalog\(\)\.find\(item=>String\(item\.id\)===String\(_0xselectedSectorIds\[0\]\|\|''\)\)[\s\S]{0,260}'s':_0xselectedPrimarySector\?_0xselectedPrimarySector\.name/,'O primeiro setor selecionado deve atualizar também o campo legado usado por telas antigas.');
assert.match(appSource,/esc\(perfPersonSectorLabel\(_0x34c024\)\)/,'A ficha de consulta deve exibir as responsabilidades hierárquicas, não apenas o campo legado.');
assert.match(appSource,/esc\(perfPersonSectorLabel\(_0x5d9131\)\)/,'A lista de pessoas lideradas deve exibir o setor resolvido do cadastro atual.');

const migratedLegacy = migrateLegacySectorCatalog(['Mercearia', 'Frente Loja', 'Perecíveis', 'Perecíveis']);
assert.equal(migratedLegacy.sectors.length, 3, 'A migração legada deve evitar criar setores repetidos.');
assert.equal(migratedLegacy.sectors[0].id, 'legacy-sector-mercearia');
const migratedPerson = migrateLegacyTeamSector({ id: 'p1', s: 'Mercearia' }, migratedLegacy.sectors);
assert.deepEqual(migratedPerson.sectorIds, ['legacy-sector-mercearia']);

assert.equal(migratedPerson.s, 'Mercearia', 'O campo antigo deve ser preservado durante a transição.');
const explicitlyUnassigned = migrateLegacyTeamSector({ id: 'p-empty', s: 'Mercearia', sectorIds: [] }, migratedLegacy.sectors);
assert.deepEqual(explicitlyUnassigned.sectorIds, [], 'Uma lista sectorIds vazia explícita deve prevalecer sobre o setor legado.');
const explicitlyAssigned = migrateLegacyTeamSector({ id: 'p-current', s: 'Frente Loja', sectorIds: ['legacy-sector-mercearia'] }, migratedLegacy.sectors);
assert.deepEqual(explicitlyAssigned.sectorIds, ['legacy-sector-mercearia'], 'Uma lista sectorIds existente não deve receber atribuições adicionais do campo legado.');

const ambiguousCatalog = [{ id: 'a', name: 'Frios' }, { id: 'b', name: 'Frios' }];
const ambiguousPerson = migrateLegacyTeamSector({ id: 'p2', s: 'Frios' }, ambiguousCatalog);
assert.equal(ambiguousPerson.sectorIds, undefined, 'Nome duplicado não pode gerar atribuição arbitrária.');
assert.equal(ambiguousPerson.sectorMigrationIssue, 'ambiguous-legacy-sector');
const multiSectorPerson = normalizeTeamSectorIds({ id: 'leader', sectorIds: ['frios', 'mercearia', 'frios', 'deleted-sector', ''] }, sectors);
assert.deepEqual(multiSectorPerson.sectorIds, ['frios', 'mercearia'], 'Responsável pode ter vários setores, sem duplicatas.');
assert.deepEqual(multiSectorPerson.unknownSectorIds, ['deleted-sector'], 'IDs removidos devem ser sinalizados, não atribuídos.');
const encarregado = normalizeTeamSectorIds({ id: 'e1', role: 'encarregado', sectorIds: ['mercearia', 'frente-loja'] }, sectors);
assert.deepEqual(encarregado.sectorIds, ['mercearia', 'frente-loja'], 'Encarregado pode responder por vários setores principais.');
const repositor = normalizeTeamSectorIds({ id: 'r1', role: 'repositor', sectorIds: ['bazar', 'bebidas'] }, sectors);
assert.deepEqual(repositor.sectorIds, ['bazar', 'bebidas'], 'Repositor pode responder por vários subsetores sem precisar ser encarregado.');
assert.equal(sectors.find(item => item.id === 'bazar').parentId, 'mercearia');
assert.equal(sectors.find(item => item.id === 'bebidas').parentId, 'mercearia');

for (const role of ['encarregado', 'repositor', 'operador de caixa', 'auxiliar', 'comprador']) {
  const person = normalizeTeamSectorIds({ id: 'role-' + role, role, sectorIds: ['mercearia', 'bazar', 'bebidas', 'frente-loja'] }, sectors);
  assert.deepEqual(person.sectorIds, ['mercearia', 'bazar', 'bebidas', 'frente-loja'], 'A função ' + role + ' não pode limitar múltiplas responsabilidades setoriais.');
}



assert.deepEqual(validateSectorHierarchy([{ id: 'a' }, { id: 'a' }]).map(x => x.code), ['duplicate-id']);
assert.ok(validateSectorHierarchy([{ id: 'a', parentId: 'missing' }]).some(x => x.code === 'missing-parent'));
assert.ok(validateSectorHierarchy([{ id: 'a', parentId: 'b' }, { id: 'b', parentId: 'a' }]).some(x => x.code === 'unsupported-depth'));
assert.ok(validateSectorHierarchy([{ id: 'a', parentId: 'a' }]).some(x => x.code === 'self-parent'));

const occurrences = [
  { id: 'o1', sectorId: 'frios', status: 'done', updatedAt: 1 },
  { id: 'o2', sectorId: 'frios', status: 'pending' },
  { id: 'o3', sectorId: 'frios', status: 'done' },
  { id: 'o4', sectorId: 'laticinios', status: 'done' },
  { id: 'o5', sectorId: 'laticinios', status: 'pending' },
  { id: 'o6', sectorId: 'laticinios', status: 'pending' },
  { id: 'o7', sectorId: 'hortifruti', status: 'done' },
  { id: 'o8', sectorId: 'hortifruti', status: 'done' },
  { id: 'o9', sectorId: 'hortifruti', status: 'done' },
  { id: 'o10', sectorId: 'hortifruti', status: 'done' },
  { id: 'o11', sectorId: 'hortifruti', status: 'done' },
  { id: 'o12', sectorId: 'mercearia', status: 'pending' },
  { id: 'legacy-1', sector: 'Frente Loja', status: 'done' },
  { id: 'legacy-2', status: 'done', responsibleId: 'p1', responsibleSectors: ['frios', 'mercearia'] },
  { id: 'optional', sectorId: 'frios', status: 'done', snapshot: { mandatory: false } },
  { id: 'dismissed', sectorId: 'frios', status: 'dismissed' },
  { id: 'o1', sectorId: 'laticinios', status: 'done', updatedAt: 2 }
];

const report = calculateSectorProgress(sectors, occurrences);
assert.equal(report.valid, true);
assert.deepEqual(report.sectors.frios, { done: 1, total: 2, pending: 1, pct: 50 });
assert.deepEqual(report.sectors.laticinios, { done: 2, total: 4, pending: 2, pct: 50 });
assert.deepEqual(report.sectors.hortifruti, { done: 5, total: 5, pending: 0, pct: 100 });
assert.deepEqual(report.sectors.pereciveis, { done: 8, total: 11, pending: 3, pct: 73 });
assert.equal(report.sectors.mercearia.total, 0, 'O total do setor principal deve ser exclusivamente a soma dos subsetores.');
assert.deepEqual(report.directSectors.mercearia, { done: 0, total: 1, pending: 1, pct: 0 }, 'Atividades atribuídas diretamente ao setor principal ficam separadas, sem alterar o total dos subsetores.');
assert.equal(report.sectors['frente-loja'].done, 1);
assert.deepEqual(report.total, { done: 9, total: 13, pending: 4, pct: 69 });
assert.equal(report.unassigned, 1, 'Sem setor explícito/legado inequívoco, ocorrência não deve ser atribuída pelo responsável.');
assert.equal(report.unidentified, 0, 'Todas as ocorrências identificáveis do cenário devem ter ID.');
const unidentifiedReport = calculateSectorProgress(sectors, [{ sectorId: 'frios', status: 'done' }, { id: 'known', sectorId: 'frios', status: 'pending' }, { status: 'dismissed' }, { snapshot: { mandatory: false } }, { value: { snapshot: { mandatory: false } } }, { id: 'nested-optional', sectorId: 'frios', status: 'done', value: { snapshot: { mandatory: false } } }]);
assert.equal(unidentifiedReport.unidentified, 1, 'Ocorrências sem ID devem ser contabilizadas como não identificáveis.');
assert.deepEqual(unidentifiedReport.sectors.frios, { done: 0, total: 1, pending: 1, pct: 0 }, 'Ocorrência sem ID não pode entrar no cálculo.');
assert.equal(report.duplicates, 1, 'A mesma ocorrência não pode contar duas vezes.');

assert.deepEqual(resolveOccurrenceSector({ snapshot: { sectorId: 'frios' } }, sectors), { status: 'assigned', sectorId: 'frios', source: 'explicit' });
assert.deepEqual(resolveOccurrenceSector({ value: { snapshot: { sectorId: 'laticinios' } } }, sectors), { status: 'assigned', sectorId: 'laticinios', source: 'explicit' });
assert.deepEqual(resolveOccurrenceSector({ sectorId: '', snapshot: { sectorId: 'frios' } }, sectors), { status: 'assigned', sectorId: 'frios', source: 'explicit' }, 'Setor vazio no nível externo não pode bloquear o ID válido do snapshot.');
assert.deepEqual(resolveOccurrenceSector({ sectorId: '   ', snapshot: { sectorId: 'frios' } }, sectors), { status: 'assigned', sectorId: 'frios', source: 'explicit' }, 'Setor composto apenas por espaços não pode bloquear o ID válido do snapshot.');
assert.deepEqual(resolveOccurrenceSector({ sector: '   ', sectorName: 'Frios' }, sectors), { status: 'assigned', sectorId: 'frios', source: 'legacy-name' }, 'Nome legado vazio após normalização não pode bloquear o nome alternativo.');
assert.deepEqual(resolveOccurrenceSector({ sector: 'Frios' }, sectors), { status: 'assigned', sectorId: 'frios', source: 'legacy-name' });
assert.equal(resolveOccurrenceSector({ sector: 'Setor desconhecido' }, sectors).reason, 'unknown-legacy-name');
assert.equal(resolveOccurrenceSector({ sectorId: 'inexistente' }, sectors).reason, 'unknown-sector-id');

const invalid = calculateSectorProgress([{ id: 'a', parentId: 'missing' }], []);
assert.equal(invalid.valid, false);

const renamedSector = [{ id: 'mercearia', name: 'Abastecimento', legacyNames: ['Mercearia'] }];
assert.deepEqual(resolveOccurrenceSector({ id: 'old-sector-occurrence', sector: 'Mercearia' }, renamedSector), { status: 'assigned', sectorId: 'mercearia', source: 'legacy-name' }, 'Registros históricos devem continuar vinculados ao setor após renomear.');
assert.match(appSource,/function sectorHierarchyRename\(id\)[\s\S]{0,1600}legacyNames/,'Renomear setor deve preservar o nome anterior como alias histórico.');
assert.match(appSource,/const oldSectorKey=oldName\.toLocaleLowerCase\('pt-BR'\),newSectorKey=name\.toLocaleLowerCase\('pt-BR'\)[\s\S]{0,650}legacySectors\.map\(raw=>[\s\S]{0,220}\?name:raw\)/,'Renomear um setor principal deve atualizar também o catálogo plano legado, sem deixar o nome antigo nem duplicar o novo.');
assert.match(appSource,/function sectorHierarchyRename\(id\)[\s\S]{0,1800}sectorIds:\[id\]/,'Renomear setor legado deve migrar responsabilidades antigas sem sobrescrever listas já existentes.');
assert.match(appSource,/function perfRoutineSectorProgressHTML\(period\)[\s\S]{0,1300}uniqueOccurrences\.get\(occurrenceId\)[\s\S]{0,300}occurrence\.updatedAt/,'O relatório visual deve contar cada ocorrência uma única vez, escolhendo a versão mais recente quando houver duplicatas no índice.');


assert.ok(appSource.includes('person.sectorIds.map(String).includes(String(targetEntry.parentId))'),'Quem responde pelo setor principal deve aparecer também nos recortes dos subsetores.');
assert.match(appSource,/async function sectorHierarchyDelete\(id\)[\s\S]{0,1800}S\.routineModels[\s\S]{0,500}atividade\(s\) ativa\(s\)/,'A exclusão deve ser bloqueada quando o setor ainda estiver ligado a atividades ativas.');
assert.match(appSource,/async function sectorHierarchyDelete\(id\)[\s\S]{0,1000}pessoa\(s\)/,'A exclusão deve ser bloqueada enquanto houver pessoas responsáveis pelo setor.');
assert.match(appSource,/function perfPersonSectorLabel\(person\)[\s\S]{0,1200}item\.legacyNames/,'Rótulos devem reconhecer pessoas antigas ainda vinculadas pelo nome anterior do setor.');
assert.match(appSource,/function perfPersonHasSector\(person,sector\)[\s\S]{0,1500}if\(person\.s\)[\s\S]{0,600}item\.legacyNames/,'Filtros devem reconhecer responsabilidades legadas após renomear o setor.');
assert.match(appSource,/const knownName=name=>catalog\.some\(item=>nomeChave\(item\.name\)[\s\S]{0,400}legacyPeopleS/,'Nomes antigos de setores renomeados não devem criar uma segunda linha no comparativo.');
assert.match(appSource,/function personSectorIds\(personItem\)[\s\S]{0,500}item\.legacyNames/,'Responsabilidades legadas devem continuar resolvendo para o ID estável após renomear.');

const helperSource=fs.readFileSync(path.resolve('scripts/sector-hierarchy.mjs'),'utf8');
assert.ok(helperSource.includes('O total do setor principal') && helperSource.includes('directSectors'),'O cálculo de referência deve separar atividades diretas do consolidado dos subsetores.');
assert.ok(helperSource.includes('const uniqueOccurrences = new Map();')&&helperSource.includes('Number(occurrence.updatedAt || 0) >= Number(current.updatedAt || 0)'), 'O cálculo de referência deve usar a versão mais recente de cada ocorrência, como o relatório real.');

assert.match(appSource,/const explicit=\[occurrence\.sectorId,occurrence\.snapshot&&occurrence\.snapshot\.sectorId[\s\S]{0,350}\.map\(value=>String\(value\|\|''\)\.trim\(\)\)\.find\(Boolean\)/,'O relatório visual deve ignorar IDs vazios ou compostos por espaços antes de procurar o setor no snapshot.');
assert.match(appSource,/const legacy=\[occurrence\.sector,occurrence\.sectorName\][\s\S]{0,130}\.find\(Boolean\)/,'O relatório visual deve ignorar nomes legados vazios antes de usar o nome alternativo.');
console.log('Hierarquia de setores: todos os testes passaram.');
