import assert from 'node:assert/strict';
import { validateSectorHierarchy, resolveOccurrenceSector, calculateSectorProgress } from './sector-hierarchy.mjs';

const sectors = [
  { id: 'pereciveis', name: 'Perecíveis' },
  { id: 'frios', name: 'Frios', parentId: 'pereciveis' },
  { id: 'laticinios', name: 'Laticínios', parentId: 'pereciveis' },
  { id: 'hortifruti', name: 'Hortifruti', parentId: 'pereciveis' },
  { id: 'mercearia', name: 'Mercearia' },
  { id: 'frente-loja', name: 'Frente Loja' }
];

assert.deepEqual(validateSectorHierarchy(sectors), []);
assert.deepEqual(validateSectorHierarchy([{ id: 'a' }, { id: 'a' }]).map(x => x.code), ['duplicate-id']);
assert.ok(validateSectorHierarchy([{ id: 'a', parentId: 'missing' }]).some(x => x.code === 'missing-parent'));
assert.ok(validateSectorHierarchy([{ id: 'a', parentId: 'b' }, { id: 'b', parentId: 'a' }]).some(x => x.code === 'unsupported-depth'));
assert.ok(validateSectorHierarchy([{ id: 'a', parentId: 'a' }]).some(x => x.code === 'self-parent'));

const occurrences = [
  { id: 'o1', sectorId: 'frios', status: 'done' },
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
  { id: 'o1', sectorId: 'laticinios', status: 'done' }
];

const report = calculateSectorProgress(sectors, occurrences);
assert.equal(report.valid, true);
assert.deepEqual(report.sectors.frios, { done: 2, total: 3, pending: 1, pct: 67 });
assert.deepEqual(report.sectors.laticinios, { done: 1, total: 3, pending: 2, pct: 33 });
assert.deepEqual(report.sectors.hortifruti, { done: 5, total: 5, pending: 0, pct: 100 });
assert.deepEqual(report.sectors.pereciveis, { done: 8, total: 11, pending: 3, pct: 73 });
assert.equal(report.sectors.mercearia.total, 1);
assert.equal(report.sectors['frente-loja'].done, 1);
assert.deepEqual(report.total, { done: 9, total: 13, pending: 4, pct: 69 });
assert.equal(report.unassigned, 1, 'Sem setor explícito/legado inequívoco, ocorrência não deve ser atribuída pelo responsável.');
assert.equal(report.duplicates, 1, 'A mesma ocorrência não pode contar duas vezes.');

assert.deepEqual(resolveOccurrenceSector({ snapshot: { sectorId: 'frios' } }, sectors), { status: 'assigned', sectorId: 'frios', source: 'explicit' });
assert.deepEqual(resolveOccurrenceSector({ value: { snapshot: { sectorId: 'laticinios' } } }, sectors), { status: 'assigned', sectorId: 'laticinios', source: 'explicit' });
assert.deepEqual(resolveOccurrenceSector({ sector: 'Frios' }, sectors), { status: 'assigned', sectorId: 'frios', source: 'legacy-name' });
assert.equal(resolveOccurrenceSector({ sector: 'Setor desconhecido' }, sectors).reason, 'unknown-legacy-name');
assert.equal(resolveOccurrenceSector({ sectorId: 'inexistente' }, sectors).reason, 'unknown-sector-id');

const invalid = calculateSectorProgress([{ id: 'a', parentId: 'missing' }], []);
assert.equal(invalid.valid, false);
console.log('Hierarquia de setores: todos os testes passaram.');
