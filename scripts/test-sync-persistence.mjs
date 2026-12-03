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
