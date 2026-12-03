import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const match = html.match(/function syncPersist\\(\\)\\{[\\s\\S]*?\\}function syncPersistOrThrow\\(/);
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

console.log('Testes runtime isolados de syncPersist aprovados: 3 cenários.');
