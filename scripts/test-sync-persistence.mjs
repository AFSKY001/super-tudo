import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const match = html.match(/function syncPersist\(\)\{[\s\S]*?\}function syncPersistOrThrow\(/);
assert.ok(match, 'syncPersist() must remain extractable from the application source');
const functionSource = match[0].slice(0, match[0].lastIndexOf('function syncPersistOrThrow'));
const storageErrorMessage = 'Não foi possível gravar a fila de sincronização neste aparelho. Mantenha o aplicativo aberto e tente novamente.';

function createHarness({ failWrite = false, existingValue = null } = {}) {
  const values = new Map();
  if (existingValue !== null) values.set('st_cloud_sync_v1:org:user', existingValue);
  let writes = 0;
  let statusUpdates = 0;
  let warnings = 0;
  const sandbox = {
    syncStorageLoadFailed: false,
    syncReady: true,
    syncBaseline: new Map([['before', true]]),
    syncLastError: storageErrorMessage,
    syncMeta: { owner: 'org:user', queue: [{ client_id: 'pending-op' }] },
    localStorage: {
      setItem(key, value) {
        writes++;
        if (failWrite) {
          const error = new Error('storage quota exceeded');
          error.name = 'QuotaExceededError';
          throw error;
        }
        values.set(key, value);
      },
    },
    syncStatusUpdate() { statusUpdates++; },
    console: { warn() { warnings++; } },
  };
  const persist = vm.runInNewContext('(' + functionSource + ')', sandbox);
  return {
    persist,
    sandbox,
    values,
    get writes() { return writes; },
    get statusUpdates() { return statusUpdates; },
    get warnings() { return warnings; },
  };
}

{
  const h = createHarness();
  assert.equal(h.persist(), true, 'successful localStorage write should return true');
  assert.equal(h.writes, 1);
  assert.equal(h.statusUpdates, 1, 'status should refresh after a write');
  assert.equal(h.sandbox.syncLastError, '', 'the matching storage error should clear after recovery');
  assert.deepEqual(JSON.parse(h.values.get('st_cloud_sync_v1:org:user')), h.sandbox.syncMeta);
  console.log('PASS - persistência grava a fila e limpa o erro anterior após sucesso');
}

{
  const previousQueue = JSON.stringify({ owner: 'org:user', queue: [{ client_id: 'previous-op' }] });
  const h = createHarness({ failWrite: true, existingValue: previousQueue });
  assert.equal(h.persist(), false, 'QuotaExceededError should fail persistence');
  assert.equal(h.sandbox.syncStorageLoadFailed, true, 'storage failure must latch for this session');
  assert.equal(h.sandbox.syncReady, false, 'sync must stop being ready');
  assert.equal(h.sandbox.syncBaseline, null, 'baseline must be invalidated');
  assert.equal(h.sandbox.syncLastError, storageErrorMessage);
  assert.equal(h.values.get('st_cloud_sync_v1:org:user'), previousQueue, 'previous persisted queue must remain untouched');
  assert.equal(h.warnings, 1);
  assert.equal(h.statusUpdates, 1, 'status should refresh after the failed write');
  assert.equal(h.persist(), false, 'subsequent writes must remain blocked');
  assert.equal(h.writes, 1, 'blocked retry must not call localStorage again');
  assert.equal(h.statusUpdates, 1, 'blocked retry must not report a new storage operation');
  console.log('PASS - QuotaExceededError preserva a fila anterior e bloqueia novas tentativas de gravação');
}

{
  const h = createHarness();
  h.sandbox.syncStorageLoadFailed = true;
  assert.equal(h.persist(), false);
  assert.equal(h.writes, 0, 'latched storage failure must prevent writes');
  assert.equal(h.statusUpdates, 0);
  console.log('PASS - falha de armazenamento já detectada impede novas gravações');
}


{
  const htmlSource = html;
  const identityMatch = htmlSource.match(/function syncUseIdentity\(\)\{[\s\S]*?\}async function syncRequireSession\(/);
  assert.ok(identityMatch, 'syncUseIdentity() must remain extractable from the application source');
  const identitySource = identityMatch[0].slice(0, identityMatch[0].lastIndexOf('async function syncRequireSession'));
  const corruptRaw = '{"owner":';
  let writes = 0;
  let statusUpdates = 0;
  const sandbox = {
    V: { cloudIdentity: { org_id: 'org', id: 'user' } },
    syncMeta: { owner: '' },
    syncIdentityGeneration: 0,
    syncStorageLoadFailed: false,
    syncReady: true,
    syncBaseline: new Map([['before', true]]),
    syncLastError: '',
    localStorage: {
      getItem() { return corruptRaw; },
      setItem() { writes++; },
    },
    syncStatusUpdate() { statusUpdates++; },
    console: { warn() {} },
    _0x2c2823(code) {
      return ({ 0x648: 'org_id', 0x2cd: 'owner', 0x3ae: 'parse' })[code];
    },
  };
  const useIdentity = vm.runInNewContext('(' + identitySource + ')', sandbox);
  useIdentity();
  assert.equal(sandbox.syncStorageLoadFailed, true, 'invalid JSON must latch the storage failure');
  assert.equal(sandbox.syncReady, false, 'invalid JSON must pause sync readiness');
  assert.equal(sandbox.syncBaseline, null, 'invalid JSON must invalidate the baseline');
  assert.match(sandbox.syncLastError, /Não foi possível ler a fila local/);
  assert.equal(writes, 0, 'corrupt stored data must never be overwritten');
  assert.equal(statusUpdates, 1);
  console.log('PASS - JSON corrompido pausa a sincronização sem sobrescrever o conteúdo local');
}

{
  const flushMatch = html.match(/async function syncFlushRun\(\)\{[\s\S]*?\}function syncLocalNotice\(/);
  assert.ok(flushMatch, 'syncFlushRun() must remain extractable from the application source');
  const flushSource = flushMatch[0].slice(0, flushMatch[0].lastIndexOf('function syncLocalNotice'));
  let rpcCalls = 0;
  const sandbox = {
    syncStorageLoadFailed: true,
    _0x2c2823() { return ''; },
    syncIdentityGeneration: 1,
    syncMeta: { queue: [{ key: 'routineOccurrences|1', module: 'routineOccurrences', kind: 'r:rot', client_id: 'op-1' }], conflicts: {}, revisions: {} },
    syncBusy: false,
    syncReady: true,
    V: { cloudIdentity: { id: 'user', org_id: 'org' } },
    supa: { rpc() { rpcCalls++; return Promise.resolve({ data: [{ status: 'applied' }], error: null }); } },
    console: { warn() {} },
  };
  const flush = vm.runInNewContext('(' + flushSource + ')', sandbox);
  assert.equal(await flush(), false, 'flush must stop when local persistence has failed');
  assert.equal(rpcCalls, 0, 'no sync_push request may be sent after local storage failure');
  console.log('PASS - falha de armazenamento impede o envio de operações à nuvem');
}

console.log('Testes runtime isolados de persistência e proteção de sync aprovados: 5 cenários.');


const identityStartRuntime = html.indexOf('function syncUseIdentity()');
const identityEndRuntime = html.indexOf('async function syncRequireSession()', identityStartRuntime);
assert.ok(identityStartRuntime >= 0 && identityEndRuntime > identityStartRuntime, 'syncUseIdentity() must remain extractable');
const identitySourceRuntime = html.slice(identityStartRuntime, identityEndRuntime).replace(/}$/, '}');

function createIdentityHarness({ raw = null, failWrite = false, failRead = false, identity = { org_id: 'org', id: 'user' }, sharedValues = null } = {}) {
  const values = sharedValues || new Map();
  const key = 'st_cloud_sync_v1:' + identity.org_id + ':' + identity.id;
  if (raw !== null) values.set(key, raw);
  let writes = 0, reads = 0, statusUpdates = 0, warnings = 0;
  const sandbox = {
    V: { cloudIdentity: identity },
    syncMeta: { owner: '', revisions: {}, queue: [], conflicts: {} },
    syncIdentityGeneration: 0,
    syncStorageLoadFailed: false,
    syncReady: true,
    syncBaseline: new Map([['before', true]]),
    syncLastError: '',
    localStorage: {
      getItem(storageKey) {
        reads++;
        if (failRead) { const error = new Error('storage access denied'); error.name = 'SecurityError'; throw error; }
        return values.has(storageKey) ? values.get(storageKey) : null;
      },
      setItem(storageKey, value) {
        writes++;
        if (failWrite) { const error = new Error('storage quota exceeded'); error.name = 'QuotaExceededError'; throw error; }
        values.set(storageKey, value);
      },
    },
    syncStatusUpdate() { statusUpdates++; },
    console: { warn() { warnings++; } },
    _0x2c2823(code) { return ({ 0x648: 'org_id', 0x2cd: 'owner', 0x3ae: 'parse' })[code]; },
  };
  sandbox.syncPersist = vm.runInNewContext('(' + functionSource + ')', sandbox);
  sandbox.syncUseIdentity = vm.runInNewContext('(' + identitySourceRuntime + ')', sandbox);
  return {
    sandbox, values, key,
    useIdentity: () => sandbox.syncUseIdentity(),
    get writes() { return writes; },
    get reads() { return reads; },
    get statusUpdates() { return statusUpdates; },
    get warnings() { return warnings; },
  };
}

{
  const raw = JSON.stringify({ owner: 'org:user', revisions: [], queue: {}, conflicts: {} });
  const h = createIdentityHarness({ raw });
  h.useIdentity();
  assert.equal(h.sandbox.syncStorageLoadFailed, true, 'incomplete queue structure must pause sync');
  assert.equal(h.sandbox.syncReady, false);
  assert.equal(h.sandbox.syncBaseline, null);
  assert.equal(h.values.get(h.key), raw, 'incomplete stored data must not be overwritten');
  assert.equal(h.writes, 0);
  console.log('PASS - estrutura incompleta da fila é preservada e pausa a sincronização');
}

{
  const raw = JSON.stringify({ owner: 'org:someone-else', revisions: {}, queue: [{ client_id: 'foreign-op' }], conflicts: {} });
  const h = createIdentityHarness({ raw });
  h.useIdentity();
  assert.equal(h.sandbox.syncStorageLoadFailed, true, 'queue belonging to another identity must be rejected');
  assert.equal(h.values.get(h.key), raw, 'foreign-owner data must remain untouched');
  assert.equal(h.writes, 0);
  console.log('PASS - fila com proprietário divergente não é carregada nem sobrescrita');
}

{
  const raw = JSON.stringify({ owner: 'org:user', revisions: { 'routineOccurrences|1': 4 }, queue: [
    { key: 'routineOccurrences|1', module: 'routineOccurrences', record_id: '1', client_id: 'routine-op', status: '' },
    { key: 'team|1', module: 'team', record_id: '1', client_id: 'team-op', status: '' },
    { key: 'tasks|1', module: 'tasks', record_id: '1', client_id: 'legacy-op', status: '' },
    null
  ], conflicts: {} });
  const h = createIdentityHarness({ raw });
  h.useIdentity();
  assert.equal(h.sandbox.syncStorageLoadFailed, false);
  assert.deepEqual(Array.from(h.sandbox.syncMeta.queue, item => item.client_id), ['routine-op', 'team-op']);
  const persisted = JSON.parse(h.values.get(h.key));
  assert.deepEqual(persisted.queue.map(item => item.client_id), ['routine-op', 'team-op']);
  console.log('PASS - carga válida preserva operações atuais e filtra somente módulos legados');
}

{
  const raw = JSON.stringify({ owner: 'org:user', revisions: {}, queue: [{ key: 'routineOccurrences|2', module: 'routineOccurrences', client_id: 'kept-op', status: '' }], conflicts: {} });
  const shared = new Map([['st_cloud_sync_v1:org:user', raw]]);
  const failed = createIdentityHarness({ failWrite: true, identity: { org_id: 'org', id: 'user' }, sharedValues: shared });
  failed.useIdentity();
  assert.equal(failed.sandbox.syncStorageLoadFailed, true, 'quota while normalizing a valid queue must pause sync');
  assert.equal(failed.sandbox.syncMeta.queue[0].client_id, 'kept-op', 'the in-memory queue remains available for recovery');
  assert.equal(shared.get(failed.key), raw, 'failed write must leave the last durable queue untouched');
  const recovered = createIdentityHarness({ identity: { org_id: 'org', id: 'user' }, sharedValues: shared });
  recovered.useIdentity();
  assert.equal(recovered.sandbox.syncStorageLoadFailed, false, 'a new page session must retry after storage is restored');
  assert.equal(recovered.sandbox.syncMeta.queue[0].client_id, 'kept-op');
  console.log('PASS - após restaurar o armazenamento e recarregar, a fila persistida é recuperada');
}

{
  const shared = new Map();
  const aRaw = JSON.stringify({ owner: 'org:user-a', revisions: {}, queue: [{ key: 'routineOccurrences|a', module: 'routineOccurrences', client_id: 'a-op', status: '' }], conflicts: {} });
  const bRaw = JSON.stringify({ owner: 'org:user-b', revisions: {}, queue: [{ key: 'routineOccurrences|b', module: 'routineOccurrences', client_id: 'b-op', status: '' }], conflicts: {} });
  shared.set('st_cloud_sync_v1:org:user-a', aRaw);
  shared.set('st_cloud_sync_v1:org:user-b', bRaw);
  const a = createIdentityHarness({ identity: { org_id: 'org', id: 'user-a' }, sharedValues: shared });
  const b = createIdentityHarness({ identity: { org_id: 'org', id: 'user-b' }, sharedValues: shared });
  a.useIdentity(); b.useIdentity();
  assert.deepEqual(Array.from(a.sandbox.syncMeta.queue, item => item.client_id), ['a-op']);
  assert.deepEqual(Array.from(b.sandbox.syncMeta.queue, item => item.client_id), ['b-op']);
  assert.notEqual(a.key, b.key);
  assert.equal(JSON.parse(shared.get(a.key)).queue[0].client_id, 'a-op');
  assert.equal(JSON.parse(shared.get(b.key)).queue[0].client_id, 'b-op');
  console.log('PASS - filas locais de usuários diferentes permanecem isoladas por identidade');
}

console.log('Cenários adicionais de estrutura, recuperação e isolamento aprovados: 5 cenários.');
