import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'acorn';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const routineSource = fs.readFileSync(path.join(root, 'routine.js'), 'utf8');

const flushStart = source.indexOf('async function syncFlushRun()');
const flushEnd = source.indexOf('function syncLocalNotice', flushStart);
if (flushStart < 0 || flushEnd <= flushStart) throw new Error('Routine sync flush boundary must remain identifiable.');
const flushSource = source.slice(flushStart, flushEnd);
const rejectedStart = flushSource.indexOf(":(_0x2b4c27['status']");
const rejectedEnd = flushSource.indexOf(",_0x54cb25++);", rejectedStart);
const rejectedBranch = rejectedStart >= 0 && rejectedEnd > rejectedStart
  ? flushSource.slice(rejectedStart, rejectedEnd)
  : '';


const syncPushMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261118164535_restrict_team_member_management_to_owner.sql'),
  'utf8',
);
const tenantSyncMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261121134333_explicit_org_scoped_sync_rpcs.sql'),
  'utf8',
);
const teamReadMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261121192522_require_team_leader_permission_for_team_reads.sql'),
  'utf8',
);
const syncConcurrencyMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261123165349_serialize_sync_push_per_org.sql'),
  'utf8',
);
const routinePermissionMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261126000100_routine_scoped_permissions.sql'),
  'utf8',
);
const routineAssignmentDateWindowMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261202194524_enforce_routine_assignment_date_window.sql'),
  'utf8',
);
const routineAssignmentDateWindowRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261202194524_undo_enforce_routine_assignment_date_window.sql'),
  'utf8',
);
const directLeaderProfileReadMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261203095747_allow_employee_read_direct_team_leader_profile.sql'),
  'utf8',
);
const directLeaderProfileReadRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261203095747_undo_allow_employee_read_direct_team_leader_profile.sql'),
  'utf8',
);
const routineManagementMarkingMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261203101120_block_management_roles_from_marking_routine_occurrences.sql'),
  'utf8',
);
const routineManagementMarkingRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261203101120_undo_block_management_roles_from_marking_routine_occurrences.sql'),
  'utf8',
);
const legacyTombstoneReadMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261126123000_allow_owner_read_legacy_checklist_tombstone.sql'),
  'utf8',
);
const orgSyncSignalMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261128134933_create_org_sync_signal.sql'),
  'utf8',
);
const orgSyncSignalRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261128134933_undo_create_org_sync_signal.sql'),
  'utf8',
);
const routineKindCleanupMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129181258_remove_legacy_cronograma_permissions.sql'),
  'utf8',
);
const routineKindCleanupRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261129181258_undo_remove_legacy_cronograma_permissions.sql'),
  'utf8',
);
const legacyPersonalTaskMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129181849_disable_legacy_personal_task_module.sql'),
  'utf8',
);
const legacyPersonalTaskRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261129181849_undo_disable_legacy_personal_task_module.sql'),
  'utf8',
);
const routineRoleScopeMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261128135721_align_routine_write_roles_with_full_access.sql'),
  'utf8',
);
const routineRoleScopeRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261128135721_undo_align_routine_write_roles_with_full_access.sql'),
  'utf8',
);
const routineAssignmentRoleMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129215426_align_routine_assignment_roles.sql'),
  'utf8',
);
const routineAssignmentPermissionFixMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129215511_fix_routine_assignment_full_access_permissions.sql'),
  'utf8',
);
const routineLeaderModelReadMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129220244_allow_team_leads_to_read_routine_models.sql'),
  'utf8',
);





const personalRoutineClassificationMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261127141253_reclassify_personal_routine_sync_kinds.sql'),
  'utf8',
);
const personalRoutineClassificationRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261126180000_undo_reclassify_personal_routine_sync_kinds.sql'),
  'utf8',
);
const personalRoutineWriteScopeMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261127141353_enforce_personal_routine_write_scope.sql'),
  'utf8',
);
const personalRoutineWriteScopeRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261126193000_undo_enforce_personal_routine_write_scope.sql'),
  'utf8',
);
const personalRoutineAssignmentWriteMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129120530_allow_admin_routine_assignment_writes.sql'),
  'utf8',
);
const personalRoutineAssignmentWriteRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261129120530_undo_allow_admin_routine_assignment_writes.sql'),
  'utf8',
);
const personalRoutineAssigneeMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129123250_allow_admin_team_members_as_routine_assignees.sql'),
  'utf8',
);
const personalRoutineLegacyKindMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261129124146_normalize_legacy_personal_routine_queue_kind.sql'),
  'utf8',
);
const personalRoutineLegacyKindRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261129124146_undo_normalize_legacy_personal_routine_queue_kind.sql'),
  'utf8',
);
const internalDefinerRpcMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261127141358_restrict_internal_security_definer_rpc.sql'),
  'utf8',
);
const internalDefinerRpcRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261127110000_undo_restrict_internal_security_definer_rpc.sql'),
  'utf8',
);

const routineOccurrenceHistoryMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261127144139_guard_routine_occurrence_history.sql'),
  'utf8',
);
const routineOccurrenceHistoryRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261127150000_undo_guard_routine_occurrence_history.sql'),
  'utf8',
);

const routineOccurrenceUndoMigration = fs.readFileSync(
  path.join(root, 'supabase/migrations/20261127190842_allow_authorized_routine_undo.sql'),
  'utf8',
);
const routineOccurrenceUndoRollback = fs.readFileSync(
  path.join(root, 'supabase/rollback/20261127190842_undo_authorized_routine_undo.sql'),
  'utf8',
);


const checks = [
  ['sync_push normaliza a resposta por operação antes de avaliar o resultado', flushSource.includes("const _0x1134c5=Array['isArray'](_0x6bd55a['data'])?_0x6bd55a['data'][0x0]:_0x6bd55a['data'];")],
  ['somente confirmação aplicada, duplicata aplicada ou criação equivalente remove a operação da fila', /'applied'===_0x1134c5\['status'\][\s\S]{0,800}syncMeta\['queue'\]\[_0x4b2dbd\(0xfb\)\]\(_0x54cb25,0x1\)/.test(flushSource)],
  ['status e motivo de rejeição do servidor são preservados na operação e no mapa de conflitos', /_0x2b4c27\['status'\]=_0x1134c5&&[\s\S]{0,400}syncMeta\[_0x4b2dbd\(0x504\)\]\[_0x2b4c27\['key'\]\]=\{'status':_0x2b4c27\['status'\],'reason':_0x1134c5&&_0x1134c5\['reason'\]/.test(rejectedBranch)],
  ['rejeição não remove silenciosamente a operação pendente da fila', rejectedBranch.length > 0 && rejectedBranch.includes("syncMeta[_0x4b2dbd(0x504)]") && !rejectedBranch.includes("syncMeta['queue']['splice']") && !rejectedBranch.includes("syncMeta['queue'][_0x4b2dbd(0xfb)]")],
  ['primeira leitura completa estabelece uma referência silenciosa antes de processar registros históricos', /_0x2e3b27=!!syncMeta\['notificationBaseline'\]/],
  ['referência de notificações fica persistida após a leitura completa', /syncMeta\['notificationBaseline'\]=true,syncMeta\['lastSync'\]=new Date\(\)\['toISOString'\]\(\)/],
  ['registros legados de notificações não são reaplicados pela sincronização geral', /if\(_0x3419a0==='log:nt'\)return;/],
  ['fila antiga de notificações legadas é descartada ao iniciar a identidade', source.includes("syncMeta.queue=syncMeta.queue.filter(op=>op&&op.module!=='log:nt'&&!['pt','tasks','tmod','taskRuns','taskEdits','done'].includes(op.module));")],
  ['reconciliação preserva notificações locais e cópias legadas mesmo quando não aparecem na página atual da nuvem', /async function pushSyncNotifications\(\)[\s\S]*?S\['log'\]\['nt'\]=\(S\['log'\]\['nt'\]\|\|\[\]\)\.flatMap\(item=>\{const recipients=\(item\['to'\]\|\|\[\]\)\.map\(String\),timestamp=[\s\S]*?return \[item\];\}\);rows\.forEach\(pushAddRemote\)/],
  ['fila local de sincronização persistida', /st_cloud_sync_v1/],
  ['falha ao carregar fila local pausa sincronização e preserva dados existentes', /syncStorageLoadFailed=!1;try\{const _0xrawSyncMeta=localStorage\.getItem\('st_cloud_sync_v1:'\+_0x25e5d5\)/],
  ['JSON inválido ou estrutura incompleta não é tratado como fila vazia', /if\(!_0xe0b15c\|\|'object'!==typeof _0xe0b15c\|\|Array\.isArray\(_0xe0b15c\)\|\|_0xe0b15c\.owner!==_0x25e5d5/],
  ['persistência retorna falha e não sobrescreve fila ilegível', /function syncPersist\(\)\{if\(syncStorageLoadFailed\)return false/],
  ['falha ao gravar fila bloqueia novas gravações na sessão para não sobrescrever a cópia persistida', /catch\(error\)\{syncStorageLoadFailed=!0x0;syncReady=!1;syncBaseline=null;syncLastError=message/],
  ['flush bloqueia se a fila local não pôde ser carregada', /async function syncFlushRun\(\)[\s\S]{0,180}if\(syncStorageLoadFailed\)return false/],
  ['flush exige persistência confirmada antes de transmitir operações', /syncMeta\.queue\.some\(op=>!op\.status\)&&!syncPersist\(\)\)return false/],
  ['fila só avança a referência local depois de persistir a operação; falha interrompe antes de alterar a baseline', /function syncQueueChanges\(\)[\s\S]*?\}\);if\(!syncPersist\(\)\)return;syncBaseline=_0x5dcfe8;syncFlush\(\);/],
  ['flush interrompe lote se não persistir remoção local obsoleta', /syncMeta\['queue'\]\['splice'\]\(_0x54cb25,0x1\),syncPersistOrThrow\('Não foi possível salvar a remoção da operação local\.'\)/],
  ['flush interrompe lote se não persistir confirmação do servidor', /O servidor confirmou o envio, mas não consegui gravar a fila atualizada neste aparelho/],
  ['pull exige persistência local antes de consultar a nuvem', /async function pullCloudTeamRun\(\)[\s\S]{0,500}if\(syncStorageLoadFailed\)throw[\s\S]{0,220}if\(!syncPersist\(\)\)throw/],
  ['pull mantém o rastreamento de alterações locais ativo durante a consulta para não perder edições feitas enquanto a nuvem responde', (()=>{const start=source.indexOf('async function pullCloudTeamRun()'),end=source.indexOf('function enqueueSyncOperation',start),pull=source.slice(start,end);return /if\(!syncReady\)syncBaseline=syncRows\(S\);if\(!syncPersist\(\)\)throw[\s\S]{0,220}syncPullBusy=!0x0;syncStatusUpdate\(\);try\{await syncRequireSession\(\)/.test(pull)&&!pull.includes('syncReady=!1;syncBaseline=null');})()],
  ['pull inicial captura a baseline local antes da primeira espera de rede', /async function pullCloudTeamRun\(\)[\s\S]{0,420}if\(!syncReady\)syncBaseline=syncRows\(S\);if\(!syncPersist\(\)\)/],
  ['fila aceita alterações locais feitas durante o pull inicial mesmo antes de existir revisão conhecida', /function syncQueueChanges\(\)[\s\S]{0,180}if\(\(!syncReady&&!syncPullBusy\)\|\|syncApplying[\s\S]{0,1500}if\(!_0x5205fb&&!syncMeta\['revisions'\]\[_0x5972b0\]&&!syncPullBusy\)return/],
  ['pull só libera baseline e syncReady depois de persistir snapshot', /Não foi possível persistir os dados recebidos da nuvem\.'\);syncBaseline=syncRows\(S\);syncReady=!0x0/],
  ['conflito recebido só é notificado depois de persistido', /syncPersistOrThrow\('Não foi possível salvar o conflito recebido da nuvem\.'\),void syncLocalNotice/],
  ['checklists auxiliares antigos ficam ocultos e não aparecem como modelos independentes', /function rotChecklistModels\(\)[\s\S]*?=>!_0x[0-9a-f]+\['p'\]&&!_0x[0-9a-f]+\['rc'\]&&!_0x[0-9a-f]+\['rm'\]/],

  ['gerador antigo não recria modelos de cronograma', /function migFix\(\)[\s\S]{0,300}fixmodels-2026[\s\S]{0,100}save\(\)/],
  ['ficha da rotina usa atribuições atuais em vez de tarefas pessoais antigas', routineSource.includes('bridge.ptHTML=personSection') && routineSource.includes('Rotinas atribuídas') && !source.slice(source.indexOf('function ptHTML'),source.indexOf('function rCk')).includes("S['pt']")],
  ['ficha da rotina permite atribuir modelos e remover atribuições com histórico preservado', routineSource.includes('id="rt-assign-') && routineSource.includes('rtEnd(') && routineSource.includes('Rotinas atribuídas')],
  ['revisão atualiza o snapshot da nuvem antes de oferecer escolhas', /async function syncResolveConflictsUI\(\)[\s\S]*?const latestRecords=await Promise\.race\([\s\S]*?keys=Object\.keys\(syncMeta\.conflicts/],
  ['falha ao atualizar a nuvem impede resolver com snapshot antigo', /catch\(error\)\{[\s\S]{0,900}nenhuma resolução foi aplicada/],
  ['RPC de sincronização exige sessão autenticada da mesma conta', /async function syncRequireSession\(\)[\s\S]{0,650}getSession\(\)[\s\S]{0,500}session\?\.user\?\.id/],
  ['envio valida sessão antes de transmitir a fila', /async function syncFlushRun\(\)[\s\S]{0,600}await syncRequireSession\(\)/],
  ['recebimento valida sessão antes de consultar a nuvem', /async function pullCloudTeamRun\(\)[\s\S]{0,650}await syncRequireSession\(\)/],
  ['logout em outra aba interrompe o canal e o temporizador de sync', /onAuthStateChange\([\s\S]{0,600}SIGNED_OUT[\s\S]{0,400}stopCloudSync\(\)/],
  ['envio e recebimento usam fila serial única sem espera circular', /function enqueueSyncOperation\([\s\S]{0,900}syncOperationQueue=run\.catch\(\(\)=>\{\}\)[\s\S]{0,1200}async function pullCloudTeam\(\)[\s\S]{0,250}enqueueSyncOperation\(\(\)=>pullCloudTeamRun\(\)\)/],
  ['revisão aguarda promessas de sincronização já iniciadas', /while\(syncBusy\|\|syncPullBusy\|\|syncFlushPromise\|\|syncPullPromise\)/],
  ['erro de envio é preservado para não anunciar sucesso falso', /syncLastError=String\(_0x2f91dd&&_0x2f91dd\.message/],
  ['falha ao atualizar a nuvem atualiza o indicador para erro', /async function runSyncStatusAction\(\)[\s\S]*?catch\(error\)\{[\s\S]{0,180}syncLastError=String\(error\?\.message/],
  ['diálogo de sincronização fica acima das camadas globais', /zIndex:'2147483001'/],
  ['revisão só confirma após fila pendente zerar', /const pending=\(syncMeta\.queue\|\|\[\]\)\.filter\(op=>!op\.status\)[\s\S]{0,700}não serão apresentadas como sincronizadas/],
  ['hierarquia de setores entra no fluxo de sincronização e é aplicada como catálogo', /\['sectorHierarchy','r:set'\]/.test(source) && /if\(_0x3419a0==='sectorHierarchy'\)\{S\.sectorHierarchy=_0xc1e544\?\[\]:\(Array\.isArray\(_0x4e7edc\.value\)\?_0x4e7edc\.value:\[\]\);return;\}/.test(source)],
  ['cliente não envia nem aplica módulos antigos de tarefas', /^(?=[\s\S]*function syncRows[\s\S]{0,3000}routineAssignments','r:rot'[\s\S]{0,1000}routineOccurrences','r:rot')(?=[\s\S]*\['tasks','tmod','taskRuns','taskEdits','done','pt'\]\.includes\(_0x3419a0\))/],
  ['migração antiga do Cronograma foi removida do HTML', !source.includes('migrateCronogramaModelsToChecklists') && !source.includes('cronogramas-para-checklists-v11')],
  ['módulo Rotina não depende mais de nomes antigos do Cronograma', !routineSource.includes('rCro')],
  ['telas de espera usam a Rotina atual, sem renderizar o calendário antigo', /function rRot\(\)\{return'<div class="c mu">Carregando Rotina/.test(source) && /function rRotReg\(\)\{return'<div class="c mu">Carregando modelos de Rotina/.test(source)],
  ['modelos e atribuições de Rotina entram na sincronização multiempresa', /\['routineModels','r:rot'\],\['routineAssignments','r:rot'\]/],
  ['ocorrências da Rotina são sincronizadas como registros idempotentes', /syncAddObject\([^;]{0,180}'routineOccurrences','r:rot'/],
  ['módulo legado de marcações foi removido da fila e da aplicação', /^(?![\s\S]*syncAddDone\()(?=[\s\S]*\['tasks','tmod','taskRuns','taskEdits','done','pt'\]\.includes\(_0x3419a0\))/],
  ['criação repetida de ocorrência idêntica é reconhecida sem descartar diferenças de conteúdo', /function syncRoutineCreateEquivalent\(op,record,result,baseRevision\)[\s\S]{0,1000}syncCanon\(normalize\(local\)\)===syncCanon\(normalize\(server\)\)/],
  ['conflito idempotente só é resolvido automaticamente quando a base não tinha revisão e a nuvem já tem o mesmo registro', /syncRoutineCreateEquivalent\(_0x2b4c27,_0x19c7ed,_0x1134c5,_0x335e74\)[\s\S]{0,500}server_revision/],
  ['cliente aplica modelos, atribuições e ocorrências recebidos da nuvem', /'routineModels'!==_0x3419a0&&'routineAssignments'!==_0x3419a0[\s\S]{0,1100}'routineOccurrences'===_0x3419a0/],
  ['cliente reconhece o fluxo restrito de encarregado em cfg:team', /function syncCanWrite\(kind,module\)[\s\S]{0,700}if\(kind==='cfg:team'\)return\['master','admin','gerente'\]\.includes\(role\)\|\|\(role==='encarregado'&&permissions\.includes\('r:eqp'\)\)/],
  ['Master pode administrar modelos e atribuições de Rotina sem marcar ocorrências', routineAssignmentRoleMigration.includes("me.role in ('master','admin','gerente')") && /when p_module='routineModels'[\s\S]*?when p_module='routineAssignments'/.test(routineAssignmentRoleMigration) && /me\.role not in \('master', 'admin'\)/.test(routineAssignmentRoleMigration)],
  ['encarregado com r:rot e r:eqp só atribui modelos a membros vinculados e não administradores', routineAssignmentRoleMigration.includes("me.role='encarregado'") && routineAssignmentRoleMigration.includes("public.has_perm_for_org('r:eqp',p_org_id)") && routineAssignmentRoleMigration.includes('tlm.member_team_member_id=coalesce(p_data') && routineAssignmentRoleMigration.includes("target.module='team'")],
  ['Master/Admin/Gerência não dependem de permissão adicional r:rot para atribuições', routineAssignmentPermissionFixMigration.includes("me.role in ('master','admin','gerente')") && !/and public\.has_perm_for_org\('r:rot',p_org_id\)\s+and \(\s+me\.role in/.test(routineAssignmentPermissionFixMigration) && /me\.role='encarregado'[\s\S]*?public\.has_perm_for_org\('r:rot',p_org_id\)[\s\S]*?public\.has_perm_for_org\('r:eqp',p_org_id\)/.test(routineAssignmentPermissionFixMigration)],
  ['encarregado com r:rot e r:eqp pode ler modelos da Rotina antes da primeira atribuição', routineLeaderModelReadMigration.includes("me.role = ''encarregado''") && routineLeaderModelReadMigration.includes("has_perm_for_org(''r:rot'', p_org_id)") && routineLeaderModelReadMigration.includes("has_perm_for_org(''r:eqp'', p_org_id)") && routineLeaderModelReadMigration.includes("model_row.module = ''routineModels''")],

  ['cliente permite ao encarregado sincronizar atribuições da própria equipe, sem liberar edição de modelos', /if\(module==='routineModels'\)return\['master','admin','gerente'\]\.includes\(role\);if\(module==='routineAssignments'\)return\['master','admin','gerente'\]\.includes\(role\)\|\|\(role==='encarregado'&&permissions\.includes\('r:rot'\)&&permissions\.includes\('r:eqp'\)\)/.test(source) && /_0x552b7f\.module==='routineModels'&&!\['master','admin','gerente'\]\.includes/.test(source)],


  ['salvamento local aciona a fila', /syncApplying\|\|syncQueueChanges\(\)/],
  ['fila contém identificador idempotente por operação', /'client_id':syncUuid\(\)/],
  ['painel geral usa o núcleo de desempenho da Rotina e separa dispensadas', /function perfRoutineStats\([\s\S]{0,2200}core\.performance\(rows\)/.test(source) && /function perfExtraMetricsHTML\([\s\S]{0,3200}routineDismissed[\s\S]{0,1200}dispensadas \(fora do percentual\)/.test(source)],
  ['envio usa RPC sync_push', /supa\['rpc'\]\('sync_push'/],
  ['cliente Supabase usa fetch customizado somente para RPCs de sincronização', /global':\{'fetch':supaSyncFetch\}/],
  ['fetch customizado conta chamadas simultâneas de sync_push e sync_pull', /let syncHttpInFlight=0;const supaSyncFetch=\(input,init\)=>\{[\s\S]{0,900}syncHttpInFlight\+\+;syncStatusUpdate\(\)[\s\S]{0,500}syncHttpInFlight=Math\.max\(0,syncHttpInFlight-1\);syncStatusUpdate\(\)/],
  ['fetch customizado limita a interceptação a RPCs de sincronização e autenticação', /if\(!tracked&&!authRequest\)return fetch\(input,init\)/],
  ['fetch customizado monitora somente sync_push/sync_pull e aplica timeout separado às rotas auth/v1', source.includes("authRequest=requestUrl.includes('/auth/v1/')") && /const tracked=\/\^\\\/rest\\\/v1\\\/rpc\\\/sync_\(\?:push\|pull\)/.test(source)],
  ['recebimento usa RPC sync_pull', /supa\['rpc'\]\('sync_pull'/],
  ['sync_push usa a empresa ativa da sessão', /supa\['rpc'\]\('sync_push',\{'p_ops':\[_0x14313\],'p_org_id':V\['cloudIdentity'\]\['org_id'\]\}\)/],
  ['sync_pull usa a empresa ativa da sessão', /supa\['rpc'\]\('sync_pull',\{'p_since':null,'p_org_id':V\['cloudIdentity'\]\['org_id'\]\}\)/],
  ['controle de revisão base', /base_revision/],
  ['estado de conflito é persistido', /syncMeta\['conflicts'\]/],
  ['conflitos preservam aviso local', /syncLocalNotice\(/],
  ['retomada após evento online', /\('online',function/],
  ['estado offline é monitorado', /\('offline',syncStatusUpdate\)/],
  ['Realtime observa o sinal mínimo por organização, sem transmitir registros de app_records', /table':'org_sync_signal','filter':'org_id=eq\./],
  ['evento Realtime agenda recebimento rápido sem esperar polling', /function requestRealtimeRefresh\(\)[\s\S]{0,700}setTimeout\([\s\S]{0,400},150\)/],
  ['evento recebido durante pull ativo solicita novo recebimento após a conclusão', /if\(syncPullPromise\)\{syncRealtimeRefreshAgain=true;return;\}/],
  ['pull em andamento é seguido por nova leitura quando chega evento Realtime', /if\(syncRealtimeRefreshAgain\)\{syncRealtimeRefreshAgain=false;requestRealtimeRefresh\(\);\}/],
  ['reconexão do canal Realtime consulta atualizações que possam ter sido perdidas', /if\(status==='SUBSCRIBED'\)[\s\S]{0,180}requestRealtimeRefresh\(\)/],
  ['polling de segurança está presente', /setInterval\(function[\s\S]{0,700}0x7530/],
  ['fila é impedida de enviar sem conexão', /navigator\['onLine'\]/],
  ['conflito vindo do envio guarda snapshot da nuvem', /'server_record':_0x1134c5&&null!=_0x1134c5\['server_revision'\]/],
  ['conflito vindo do recebimento guarda snapshot da nuvem', /'server_record':_0x3e9d29/],
  ['existe resolução manual de conflitos', /async function syncResolveConflictsUI\(\)/],
  ['revisão usa o retorno completo mais recente da nuvem para atualizar snapshots', /const latestRecords=await Promise\.race\([\s\S]{0,900}const latestByKey=new Map\(/],
  ['revisão não reutiliza snapshot antigo quando registro não vem na consulta', /conflict\.server_record=null;[\s\S]{0,180}refresh_error/],
  ['revisão atualiza o snapshot antes de exibir as escolhas', /syncPersist\(\);[\s\S]{0,2200}const server=conflict\?\.server_record/],
  ['leitura e envio compartilham fila serial sem dependência circular', /function enqueueSyncOperation\(operation\)[\s\S]{0,300}syncOperationQueue=run\.catch\(\(\)=>\{\}\)/],
  ['pull compartilha a promessa por identidade e reexecuta após troca de sessão', /async function pullCloudTeam\(\)[\s\S]{0,1000}if\(syncPullGeneration===generation\)return syncPullPromise[\s\S]{0,300}stale\.catch\(\(\)=>\{\}\)\.then\(\(\)=>pullCloudTeam\(\)\)[\s\S]{0,500}enqueueSyncOperation\(\(\)=>pullCloudTeamRun\(\)\)/],
  ['flush compartilha a promessa por identidade e reenvia sem misturar sessões', /async function syncFlush\(\)[\s\S]{0,1000}if\(syncFlushGeneration===generation\)[\s\S]{0,700}while\(syncFlushAgain&&generation===syncIdentityGeneration\)/],
  ['logout invalida operações de sincronização iniciadas pela sessão anterior', /function stopCloudSync\(\)[\s\S]{0,250}syncIdentityGeneration\+\+;syncReady=false;syncBaseline=null/],
  ['checklists reconstroem itens da propriedade persistida i', /function ckModelItems\(model\)[\s\S]{0,220}String\(model\?\.i\|\|''\)\.split\('\|'\)/],
  ['lista de modelos não depende de l, removida do snapshot persistido', /ckModelItems\(_0x45a3e8\)\.filter\(_0x10d873=>'#'!==_0x10d873\[0x0\]\)\.length/],
  ['editor de checklist não falha quando l não foi persistida', /ckModelItems\(_0x2f793f\)\.join\('\\x0a'\)/],
  ['diálogo de conflito usa interface do aplicativo', /function syncConflictDialog\(/],
  ['diálogo de conflito dinâmico nasce visível e interativo', /function syncConflictDialog\([\s\S]{0,300}overlay\.className='ov dim open'/],
  ['progresso de sincronização dinâmico nasce visível', /function syncConflictProgress\([\s\S]{0,300}overlay\.className='ov dim open'/],
  ['comparação de versões locais e nuvem é exibida', /O que mudou em cada versão[\s\S]{0,1800}Neste aparelho[\s\S]{0,500}Na nuvem/],
  ['valores de conflito são renderizados como texto seguro', /textContent=syncConflictDisplayValue\(/],
  ['campos comparados são limitados para proteger a interface', /fields\.slice\(0,12\)/],
  ['manter local gera novo identificador idempotente', /pending\.client_id=syncUuid\(\)/],
  ['usar nuvem aplica a versão remota', /syncApplyRecord\(server\)/],
  ['Realtime informa o estado da inscrição', /\['subscribe'\]\(function\(status\)/],
  ['falha e recuperação do canal Realtime atualizam o estado visual', /syncRealtimeFailed=false[\s\S]{0,1000}syncRealtimeFailed=true[\s\S]{0,180}syncStatusUpdate\(\)/],
  ['sincronização rápida mantém o estado visual por pelo menos 700 ms e termina o ciclo', /const SYNC_MIN_VISIBLE_MS=700,SYNC_ROTATION_MS=800[\s\S]{0,3000}const cycleElapsed=elapsed%SYNC_ROTATION_MS,cycleWait=elapsed===0\?SYNC_ROTATION_MS:cycleElapsed===0\?0:SYNC_ROTATION_MS-cycleElapsed;[\s\S]{0,100}Math\.max\(SYNC_MIN_VISIBLE_MS-elapsed,reduced\?0:cycleWait/],
  ['indicador usa estados semânticos sincronizando, sincronizado e não sincronizado', /let state='error'[\s\S]{0,900}state='syncing'[\s\S]{0,500}state='synced'[\s\S]{0,1500}button\.dataset\.syncState=state/],
  ['estado amarelo acompanha somente operações efetivamente em execução', /const active=!!\(syncBusy\|\|syncPullBusy\|\|syncHttpInFlight>0\)/],
  ['fila pendente sem operação ativa não fica amarela', /else if\(active\)\{state='syncing'[\s\S]{0,180}else if\(syncLastError\)[\s\S]{0,120}else if\(pending\)\{label='Envio pendente/],
  ['indicador usa SVG vetorial com anel, confirmação e erro desenhados', /sync-status-icon[\s\S]{0,700}sync-ring-wrap[\s\S]{0,300}sync-check[\s\S]{0,220}sync-error-line/],
  ['confirmação e erro são desenhados por traços SVG', /sync-check[\s\S]{0,250}stroke-dashoffset:0[\s\S]{0,450}sync-error-line[\s\S]{0,180}stroke-dashoffset:0/],
  ['recebimento atualiza o indicador ao iniciar e terminar', /syncPullBusy=!0x0;syncStatusUpdate\(\);try\{[\s\S]{0,8000}finally\{syncPullBusy=!0x1;syncStatusUpdate\(\)/],
  ['falha no recebimento automático mantém o indicador em erro', /catch\(error\)\{syncLastError=String\(error&&error\.message\|\|'Falha ao receber dados da nuvem\.'\);throw error;\}finally\{syncPullBusy=!0x1;syncStatusUpdate\(\)/],
  ['indicador anuncia o estado por região acessível independente', /sync-status-live[\s\S]{0,180}aria-live="polite"[\s\S]{0,600}live\.textContent=label/],
  ['onda de sucesso mantém contorno visível sem animar sombra', /#syncStatus\.sync-complete::after\{[^}]*border:2px solid color-mix\(in srgb,var\(--sync-success-color,var\(--cor-sucesso\)\) 42%,transparent\)/],
  ['onda de sucesso usa somente escala e opacidade', /@keyframes syncStatusWave\{0%\{opacity:\.52;transform:scale\(\.72\)\}100%\{opacity:0;transform:scale\(1\.5\)\}\}/],
  ['controle de sincronização é um botão nativo acessível por teclado', /<button type="button" id="syncStatus" class="sync-status-label"[^>]*aria-label="Revisar conflitos ou atualizar sincronização"[^>]*onclick="runSyncStatusAction\(\)"/],
  ['ação direta do indicador de sincronização', /onclick="runSyncStatusAction\(\)"/],
  ['indicador de sincronização aceita toque', /#syncStatus\{[\s\S]{0,500}touch-action:manipulation/],
  ['indicador mantém formato quadrado de 44px alinhado ao botão de notificações', /#syncStatus\{[^}]*width:44px;height:44px;min-width:44px;min-height:44px;flex:0 0 44px;[^}]*border-radius:12px;/],
  ['proteção de toque preserva as dimensões de 44px do indicador', /\['width','44px'\][\s\S]{0,120}\['min-width','44px'\][\s\S]{0,120}\['height','44px'\][\s\S]{0,120}\['min-height','44px'\]/],
  ['fila bloqueada não é apresentada como envio ativo', /let state='error'[\s\S]{0,900}else if\(blocked\)\{label='Revisar envio/],
  ['há revisão específica de operações recusadas', /async function syncBlockedQueueUI\(\)/],
  ['indicador diferencia conflito de bloqueio de permissão', /some\(item=>item&&item\.status==='conflict'\)\)\s*\{\s*await syncResolveConflictsUI\(\)/],
  ['operações recusadas não são reenviadas automaticamente', /não serão reenviados automaticamente/],

  ['modelos ficam restritos aos perfis de gestão e atribuições seguem a autorização específica do executor ou líder', /if\(module==='routineModels'\)return\['master','admin','gerente'\]\.includes\(role\);if\(module==='routineAssignments'\)return\['master','admin','gerente'\]\.includes\(role\)\|\|\(role==='encarregado'&&permissions\.includes\('r:rot'\)&&permissions\.includes\('r:eqp'\)\)/],
  ['operações recusadas de modelos de Rotina são reconciliadas com o snapshot da nuvem antes de limpar a fila', /async function syncBlockedQueueUI\(\)[\s\S]{0,5000}supa\.rpc\('sync_pull'[\s\S]{0,3000}syncCanon\(local\.data\)!==syncCanon\(serverData\)/],
  ['aviso de envio bloqueado reaparece após consulta à nuvem', /syncBlockedNoticeShown[\s\S]{0,600}syncBlockedQueueUI\(\)/],
];

const permissionChecks = [
  ['RPC base exige papel encarregado e permissão r:eqp', /v_member_role\s*=\s*'encarregado'[\s\S]{0,180}public\.has_perm\('r:eqp'\)/i],
  ['criação de equipe pelo encarregado é limitada a repositor', /lower\(btrim\(coalesce\(v_data->>'f',''\)\)\)\s*<>\s*'repositor'/i],
  ['criação bloqueia elevação de administrador e líder', /coalesce\(\(v_data->>'adm'\)::boolean,\s*false\)[\s\S]{0,180}coalesce\(\(v_data->>'l'\)::boolean,\s*false\)/i],
  ['criação bloqueia permissões, liderança e vínculo de login', /v_data->'perm'[\s\S]{0,240}v_data->>'sb_uid'/i],
  ['atualização exige vínculo do encarregado com o membro', /NOT v_linked[\s\S]{0,180}owner_team_member_id/i],
  ['atualização exige autoria do encarregado e bloqueia exclusão', /NOT v_linked[\s\S]{0,260}v_deleted[\s\S]{0,260}v_existing\.data->>'created_by' IS DISTINCT FROM v_uid::text/i],
  ['RPC multiempresa recebe p_org_id explícito', /CREATE OR REPLACE FUNCTION public\.sync_push\(p_ops jsonb, p_org_id uuid\)/i],
  ['RPC multiempresa valida associação ativa na organização indicada', /om\.user_id=v_uid and om\.org_id=v_org_id and om\.active=true and pr\.active=true/i],
  ['RPC multiempresa usa autorização de escrita escopada por organização', /public\.can_write_kind_for_org\(v_kind, v_org_id\)/i],
  ['RPC multiempresa troca verificação legada de r:eqp por verificação escopada', /public\.has_perm_for_org\(''r:eqp'', v_org_id\)/i],
  ['migração de leitura exige papel encarregado e permissão r:eqp', /om\.role=''encarregado''[\s\S]{0,100}has_perm_for_org\(''r:eqp'',p_org_id\)/i],
];

const concurrencyChecks = [
  ['migração serializa envios concorrentes por organização', syncConcurrencyMigration.includes('pg_advisory_xact_lock')],
  ['bloqueio usa chave estável derivada da organização', syncConcurrencyMigration.includes("hashtextextended(''sync_push:'' || v_org_id::text, 0)")],
  ['migração preserva a assinatura multiempresa da RPC', syncConcurrencyMigration.includes("public.sync_push(jsonb,uuid)")],
  ['migração falha se não reconhecer a estrutura ativa', syncConcurrencyMigration.includes('Não foi possível localizar o início do processamento da fila')],
  ['migração verifica o bloqueio após a substituição', syncConcurrencyMigration.includes('O bloqueio transacional de sync_push não foi instalado')],
];
const failedConcurrency = [];
for (const [label, passed] of concurrencyChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failedConcurrency.push(label);
}
if (failedConcurrency.length) {
  console.error('Falhas na proteção de concorrência: ' + failedConcurrency.join('; '));
  process.exitCode = 1;
}

const failedPermissions = [];
for (const [label, pattern] of permissionChecks) {
  const target = label.includes('migração de leitura') ? teamReadMigration : label.includes('RPC multiempresa') ? tenantSyncMigration : syncPushMigration;
  const passed = pattern.test(target);
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failedPermissions.push(label);
}
if (failedPermissions.length) {
  console.error('Falhas nas proteções de permissão da sincronização: ' + failedPermissions.join('; '));
  process.exitCode = 1;
}

const tombstoneMigrationChecks = [
  ['Supabase permite leitura do tombstone somente para o encarregado dono do checklist legado', /when k='r:cro'[\s\S]*?r\.module='routineModels'[\s\S]*?r\.deleted_at is not null[\s\S]*?om\.role='encarregado'[\s\S]*?substring\(p_record_id from[\s\S]*?has_perm_for_org\('r:rot',p_org_id\)[\s\S]*?has_perm_for_org\('r:eqp',p_org_id\)/i.test(legacyTombstoneReadMigration)],
  ['migration de tombstone não altera funções nem gatilhos de escrita', !/create or replace function public\.(can_write_kind_for_org|can_write_routine_record)|create trigger|update public\.app_records|insert into public\.app_records/i.test(legacyTombstoneReadMigration)],
  ['tombstone só libera confirmação sem conteúdo e mantém a regra de exclusão por revisão', /and r\.deleted_at is not null[\s\S]*?then true/i.test(legacyTombstoneReadMigration)],
];
const failedTombstoneMigration = [];
for (const [label, passed] of tombstoneMigrationChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failedTombstoneMigration.push(label);
}
if (failedTombstoneMigration.length) {
  console.error('Falhas na leitura restrita de tombstones: ' + failedTombstoneMigration.join('; '));
  process.exitCode = 1;
}

const routinePermissionChecks = [
  ['leitura da Rotina limita executor/liderança', /can_read_routine_record[\s\S]*?team_lead_members[\s\S]*?has_perm_for_org\('r:eqp'/i],
  ['gravação valida atribuição, atividade e identidade determinística', /can_write_routine_record[\s\S]*?routineAssignments[\s\S]*?routineModels[\s\S]*?p_record_id = concat/i],
  ['trigger protege gravações feitas por RPC SECURITY DEFINER', /guard_routine_app_record_write[\s\S]*?before insert or update on public\.app_records/i],
  ['leitura por tipo não chama a si própria', /create or replace function public\.can_read_kind_for_org[\s\S]*?else public\.has_perm_for_org\(k,p_org_id\)/i],
  ['tipo r:rot exige permissão específica', /when k='r:rot' then public\.has_perm_for_org\('r:rot',p_org_id\)/i],
  ['funções auxiliares não são RPC públicas', /revoke all on function public\.can_read_routine_record[\s\S]*?from public, anon, authenticated[\s\S]*?revoke all on function public\.can_write_routine_record[\s\S]*?from public, anon, authenticated[\s\S]*?revoke all on function public\.guard_routine_app_record_write[\s\S]*?from public, anon, authenticated/i],
];
const routineMigrationChecks = [
  ['conversor de checklists atribuídos ao formato antigo foi removido', !routineSource.includes('routine-assigned-checklists-v2') && !routineSource.includes('legacySignature') && !routineSource.includes('expandChecklistItems') && !routineSource.includes('grantRoutinePermission')],
  ['checklists legados continuam lendo itens separados por pipe', routineSource.includes("typeof c?.i==='string'?c.i.split('|')")],
  ['atribuição manual habilita a permissão da Rotina pelo fluxo atual', routineSource.includes('function assign(pid)') && routineSource.includes('ensureRoutinePermission(pid)')],
  ['atividades removidas somem da lista diária sem apagar o histórico', routineSource.includes('function list(ids)') && routineSource.includes("o.status==='dismissed'") && routineSource.includes('Core.occurrenceCurrentOn(o,D.assignments,D.models,day())')],
];
const performanceFormatChecks = [
  ['núcleo da Rotina aceita itens de checklist no campo i legado', routineSource.includes("typeof c?.i==='string'?c.i.split('|'):[]")],
  ['desempenho é calculado pelas ocorrências nativas da Rotina', routineSource.includes('const performance= (items,now=new Date())=>') && routineSource.includes('const total=done+overdue+pending')],
  ['percentual não inclui atividades dispensadas no denominador', routineSource.includes('scheduled:total+dismissed,pct:total?Math.round(done/total*100):null')],
  ['conclusão do checklist é atribuída apenas ao responsável', /function perfPerformanceIndex[\s\S]*?if\(assigned\)\{[\s\S]*?assigned\.total\+\+/.test(source)],
  ['qualidade do checklist é atribuída separadamente ao avaliado', /function perfPerformanceIndex[\s\S]*?if\(evaluated&&typeof sc==='function'\)/.test(source)],
  ['flag de foto false é normalizada ao carregar checklist da nuvem', /function normalizeCkPhoto\([\s\S]*?String\(raw\)\.trim\(\)\.toLowerCase\(\)/.test(source)],
  ['checklist legado false não exige foto na pontuação', /photoFlag===true\|\|photoFlag===1\|\|\['true','1','sim','required','obrigatoria'\]/.test(source)],
  ['evolução mensal usa classe CSS compartilhada', source.includes('perf-month-detail') && source.includes('.perf-month-detail>div:first-child,.perf-management-person>div:first-child{flex:1}')],
  ['cartões de acompanhamento da gerência usam classe CSS compartilhada', source.includes('perf-management-person') && source.includes('.perf-month-detail>div:first-child,.perf-management-person>div:first-child{flex:1}')],
];
const routineKindCleanupChecks = [
  ['migração reclassifica registros sem desativar triggers globais', !routineKindCleanupMigration.includes('session_replication_role') && routineKindCleanupMigration.includes("new.kind not in ('r:cro','r:rot')") && routineKindCleanupMigration.includes('UPDATE public.app_records')],
  ['migração reclassifica somente modelos e atribuições registrados no backup, sem apagar registros', routineKindCleanupMigration.includes('INSERT INTO public.routine_legacy_kind_backup_20261129181258') && /update public\.app_records r[\s\S]{0,260}FROM public\.routine_legacy_kind_backup_20261129181258 b/i.test(routineKindCleanupMigration)],
  ['migração bloqueia a leitura e a gravação com a permissão antiga', /when k='r:cro' then false/i.test(routineKindCleanupMigration) && /new\.kind is distinct from 'r:rot'/i.test(routineKindCleanupMigration)],
  ['migração remove o acesso ao módulo cfg:tasks e bloqueia módulos antigos', !/k='cfg:tasks'/i.test(routineKindCleanupMigration) && /module in \('tasks','tmod','taskRuns','taskEdits','done'\)/i.test(routineKindCleanupMigration)],
  ['migração bloqueia marcações globais antigas sem apagar ocorrências atuais da Rotina', /module in \('tasks','tmod','taskRuns','taskEdits','done'\)/i.test(routineKindCleanupMigration) && /routineOccurrences/i.test(routineKindCleanupMigration) && !/delete from public\.app_records/i.test(routineKindCleanupMigration)],
  ['tombstones de modelos e atribuições removem cópias locais sem recriar registros excluídos', !/if\(_0x3e9d29\['deleted_at'\]&&\['routineModels','routineAssignments'\]\.includes\(String\(_0x3e9d29\['module'\]\)\)&&_0xlocalRecord\)[\s\S]{0,650}deleted':!1/.test(source) && /if\(_0x3e9d29\['deleted_at'\]/.test(source) === false],
  ['módulo pessoal antigo não é enviado nem recebido; exclusões legadas só são conciliadas após tombstone remoto confirmado', !source.includes("['pt',_0x5e9937(0x3f1)]") && source.includes("if(['tasks','tmod','taskRuns','taskEdits','done','pt'].includes(_0x3419a0))return;") && source.includes("const archivedLegacyQueue=blocked.filter(op=>op.module==='pt'&&op.kind==='r:cro')") && source.includes("if(!server?.deleted_at")],
  ['fila local descarta operações antigas de Cronograma e atividades pessoais', source.includes("!['pt','tasks','tmod','taskRuns','taskEdits','done'].includes(op.module)")],
  ['migração local limpa somente os campos do módulo antigo', routineSource.includes('routine-legacy-task-cleanup-v1') && routineSource.includes('S.tasks=[]') && routineSource.includes('S.pt=[]') && routineSource.includes('S.routineOccurrences')],
  ['painel usa ocorrências atuais da Rotina em vez de marcações antigas', source.includes('window.stRoutineTodaySummary?window.stRoutineTodaySummary().items:[]') && routineSource.includes('root.stRoutineTodaySummary=todaySummary')],
  ['visão de acesso total da Rotina inclui todos os funcionários ativos, inclusive administrador com rotina própria', routineSource.includes("filter(x=>x.active!==false&&!x.archivedAt)")],
  ['painel do funcionário calcula progresso com ocorrências atuais da Rotina', source.slice(source.indexOf('function pStat('),source.indexOf('const mn=')).includes('window.stRoutineSummaryForPeople') && routineSource.includes('root.stRoutineSummaryForPeople=summaryForPeople')],
  ['indicador mensal de Rotina usa ocorrências históricas e não tarefas antigas', source.includes('window.stRoutinePeriodSummaryForPeople?window.stRoutinePeriodSummaryForPeople') && routineSource.includes('Core.performance(items)') && routineSource.includes('root.stRoutinePeriodSummaryForPeople=periodSummaryForPeople')],
  ['resumo de atividades pessoais não consulta mais dayTasks nem marcações antigas', !source.slice(source.indexOf('function pStat('),source.indexOf('const mn=')).includes('dayTasks(') && !source.slice(source.indexOf('function pStat('),source.indexOf('const mn=')).includes('myT(')],
  ['atribuição de checklist não grava mais no módulo pessoal antigo', source.slice(source.indexOf('function applyModel'),source.indexOf('function aplCk')).includes('window.rtAssignChecklistModel') && !source.slice(source.indexOf('function applyModel'),source.indexOf('function aplCk')).includes("S['pt']") && routineSource.includes('root.rtAssignChecklistModel=assignChecklistModel')],
  ['checklist atribuído vira modelo e ocorrência da Rotina', routineSource.includes('sourceChecklistId:String(checklistId)') && routineSource.includes('activity.checklistSnapshot=checklistItems(checklist)') && routineSource.includes('activity.turns=Array.isArray(checklist.t)?[...checklist.t]:[]') && routineSource.includes("source:'checklist-model'") && routineSource.includes('generateDay();')],
  ['ficha de funcionário não renderiza mais a seção antiga de tarefas', !source.slice(source.indexOf('function rPes'),source.indexOf('function rMng')).includes('copyTaskUI(') && !source.slice(source.indexOf('function rPes'),source.indexOf('function rMng')).includes('crSec(') && routineSource.includes('bridge.ptHTML=personSection')],
  ['fallback da ficha não expõe atividades pessoais antigas', source.includes('function ptHTML(){return') && !source.slice(source.indexOf('function ptHTML'),source.indexOf('function rCk')).includes("S['pt']")],
  ['atribuições de Rotina e checklist respeitam o escopo da equipe', (routineSource.match(/if\(!canSee\(pid\)\)return root\.stAlert\('Você só pode atribuir Rotinas a pessoas da sua equipe\.'\)/g)||[]).length===2 && source.includes("filter'](_0xf0ee68=>isFullAccess()||teamCanEdit(_0xf0ee68))")],
  ['módulos pessoais antigos são bloqueados e arquivados logicamente no banco', legacyPersonalTaskMigration.includes("new.module in ('pt','done')") && legacyPersonalTaskMigration.includes("SET deleted_at = now()") && legacyPersonalTaskMigration.includes("WHERE module IN ('pt','done')")],
  ['rollback restaura kinds e guardas anteriores', /kind='r:cro'/i.test(routineKindCleanupRollback) && /CREATE OR REPLACE FUNCTION public\.guard_routine_app_record_write/i.test(routineKindCleanupRollback)],
  ['nenhuma referência ativa ao Cronograma permanece no HTML', !/cronograma|rCro|(?:'|\")r:cro(?:'|\")/i.test(source.slice(0,source.indexOf('const APP_HIST')))],
  ['migração automática com nomes fixos de funcionários foi removida', !source.includes('migrateV2') && !source.includes('migrateCronogramaModelsToChecklists')],
];
for (const [label, passed] of routineKindCleanupChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}

const performanceIndexChecks = [
  ['qualidade dos checklists é apresentada separadamente', /function perfExtraMetricsHTML[\s\S]*?Qualidade dos checklists[\s\S]*?Rotinas atribuídas/i.test(source)],
  ['checklists e avaliações são indexados em uma passagem por período', /function perfPerformanceIndex[\s\S]*?Object\.entries\(S\.runs\|\|\{\}\)[\s\S]*?\(S\.ev\|\|\[\]\)\.forEach/.test(source)],
  ['agregação reutiliza o índice de checklists e avaliações por funcionário', /function perfActivityAggregate[\s\S]*?perfPerformanceIndex\(people,startDate,endDate\)[\s\S]*?perfActivityForPerson\(person,startDate,endDate,routineIndex,performanceIndex\)/.test(source)],
  ['métricas complementares reutilizam os resultados já agregados no painel', /function perfExtraMetricsHTML\(people,period,context\)[\s\S]*?context\.current\.data\.map\(item=>\(\{person:item\.p,checks:item\.checks,routines:item\.routines\}\)\)/.test(source)],
  ['avaliações individuais preservam tipo padrão e avaliações de responsável por nome', /item\.t==='ind'[\s\S]*?item\.t==='resp'[\s\S]*?nomeChave\(item\.n\|\|'\'\)/.test(source)],
  ['agregação cria um índice único de ocorrências por executor antes de percorrer a equipe', /function perfActivityAggregate[\s\S]*?perfRoutineOccurrenceIndex\(startDate,endDate\)[\s\S]*?perfActivityForPerson\(person,startDate,endDate,routineIndex,performanceIndex\)/.test(source)],
  ['índice de ocorrências mantém a validação da atribuição na data registrada', /function perfRoutineOccurrenceIndex[\s\S]*?assignmentValid\(occurrence\)[\s\S]*?byExecutor\.get\(executor\)/.test(source)],
  ['ocorrências obrigatórias da Rotina são medidas por executor, data e validade histórica da atribuição', /function perfRoutineOccurrenceIndex[\s\S]*?const assignmentValid=occurrence=>[\s\S]*?core\.assignmentValidOn\(occurrence,assignments\)[\s\S]*?Object\.values\(occurrences\)[\s\S]*?occurrence\.date[\s\S]*?mandatory===false[\s\S]*?assignmentValid\(occurrence\)/i.test(source)],
  ['ocorrências da Rotina alimentam a dimensão principal do índice', /function perfActivityForPerson[\s\S]*?perfRoutineStats\(person,startDate,endDate(?:,routineIndex)?\)/.test(source) && /function perfIndex[\s\S]{0,1000}'routines'[\s\S]{0,300}'checks'[\s\S]{0,300}'evals'/.test(source)],
  ['índice síntese informa que inclui Rotina, checklists e avaliações', /Índice síntese \/100 agora inclui a Rotina, os checklists completos e as avaliações/.test(source)],
  ['períodos futuros não incluem atividades da Rotina antes da data atual', /function perfRoutineStats\(person,startDate,endDate(?:,routineIndex)?\)\{[\s\S]{0,220}const lastDate=endDate>today\(\)\?today\(\):endDate;[\s\S]{0,180}if\(startDate>lastDate\)[\s\S]{0,180}percent:null/.test(source)],
];
const failedPerformanceIndex = [];
for (const [label, passed] of performanceIndexChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failedPerformanceIndex.push(label);
}
if (failedPerformanceIndex.length) {
  console.error('Falhas na apresentação do Desempenho: ' + failedPerformanceIndex.join('; '));
  process.exitCode = 1;
}
const failedPerformanceFormats = [];
for (const [label, passed] of performanceFormatChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failedPerformanceFormats.push(label);
}
if (failedPerformanceFormats.length) {
  console.error('Falhas na normalização dos checklists no Desempenho: ' + failedPerformanceFormats.join('; '));
  process.exitCode = 1;
}
const failedRoutineMigration = [];
for (const [label, passed] of routineMigrationChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failedRoutineMigration.push(label);
}
if (failedRoutineMigration.length) {
  console.error('Falhas na migração de checklists atribuídos: ' + failedRoutineMigration.join('; '));
  process.exitCode = 1;
}
const failedRoutinePermissions = [];
for (const [label, pattern] of routinePermissionChecks) {
  const passed = pattern.test(routinePermissionMigration);
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failedRoutinePermissions.push(label);
}
if (failedRoutinePermissions.length) {
  console.error('Falhas nas permissões específicas da Rotina: ' + failedRoutinePermissions.join('; '));
  process.exitCode = 1;
}
const personalRoutineSqlChecks = [
  ['classificação pessoal de done exige chave com pelo menos três segmentos', /cardinality\(string_to_array\(r\.record_id, '\x7c'\)\) >= 3/, personalRoutineClassificationMigration],
  ['trigger inicial preserva done de Cronograma com dois segmentos', /cardinality\(string_to_array\(new\.record_id, '\x7c'\)\) < 3/, personalRoutineClassificationMigration],
  ['leitura de done pessoal exige chave com pelo menos três segmentos', /when p_module = 'done' and p_kind = 'r:rot'[\s\S]{0,120}cardinality\(string_to_array\(p_record_id, '[|]'\)\) >= 3/, personalRoutineClassificationMigration],
  ['rollback reverte apenas done pessoais com pelo menos três segmentos', /cardinality\(string_to_array\(r\.record_id, '\x7c'\)\) >= 3/, personalRoutineClassificationRollback],
  ['migration reclassifica pt e done pelo identificador final de pessoa da organização', /where module = 'pt'[\s\S]{0,100}kind = 'r:cro'[\s\S]{0,350}where r\.module = 'done'[\s\S]{0,250}person\.team_member_id = split_part\(r\.record_id/, personalRoutineClassificationMigration],
  ['migration inicial já bloqueia Master/admin e limita gerente ao próprio vínculo', /me\.role not in \('master', 'admin'\)[\s\S]{0,180}public\.has_perm_for_org\('r:rot'[\s\S]{0,220}v_person_id = me\.team_member_id/, personalRoutineClassificationMigration],
  ['migration de permissões mantém Master/admin bloqueados e encarregado restrito à equipe', /me\.role not in \('master', 'admin'\)[\s\S]{0,180}public\.has_perm_for_org\('r:rot'[\s\S]{0,350}me\.role = 'encarregado'[\s\S]{0,200}public\.has_perm_for_org\('r:eqp'/, personalRoutineWriteScopeMigration],
  ['rollback da segunda migration mantém a restrição de escrita pessoal da primeira', /me\.role not in \('master', 'admin'\)[\s\S]{0,180}public\.has_perm_for_org\('r:rot'[\s\S]{0,220}v_person_id = me\.team_member_id/, personalRoutineWriteScopeRollback],
  ['rollback da classificação alerta sobre novas gravações antes de reverter os kinds', /ONLY before any new per-person pt\/done writes[\s\S]*drop trigger[\s\S]*update public\.app_records[\s\S]*kind = 'r:cro'/, personalRoutineClassificationRollback],
  ['migração de RPCs não revoga helper usado pelo Storage e rollback restaura os grants', /REVOKE EXECUTE[\s\S]{0,1800}FROM PUBLIC, anon, authenticated[\s\S]{0,300}is_org_member[\s\S]{0,300}/, internalDefinerRpcMigration],
  ['rollback de RPCs restaura execução autenticada dos helpers', /GRANT EXECUTE[\s\S]{0,1200}is_org_member/, internalDefinerRpcRollback],
  ['ocorrências concluídas ou dispensadas ficam imutáveis no servidor', /v_old_status is distinct from 'pending'[\s\S]{0,260}new\.data is distinct from old\.data[\s\S]{0,180}new\.deleted_at is distinct from old\.deleted_at/, routineOccurrenceHistoryMigration],
  ['ocorrências pendentes continuam editáveis para foto e encerramento de atribuição', /v_old_status is distinct from 'pending'[\s\S]{0,260}new\.data is distinct from old\.data/, routineOccurrenceHistoryMigration],
  ['desmarcação permite apenas transição done para pending manual', /v_old_status = 'done' and v_new_status = 'pending'[\s\S]{0,1800}viaSystem[\s\S]{0,1800}public\.can_write_routine_record/, routineOccurrenceUndoMigration],
  ['guard de histórico usa SECURITY DEFINER restrito para validar a permissão de desmarcação', /language plpgsql\s+security definer\s+set search_path = ''/, routineOccurrenceUndoMigration],
  ['desmarcação mantém identidade do registro', /new\.record_id is not distinct from old\.record_id[\s\S]{0,180}new\.kind is not distinct from old\.kind/, routineOccurrenceUndoMigration],
  ['desmarcação mantém snapshot e campos não autorizados imutáveis', /new\.data->'value'[\s\S]{0,400}old\.data->'value'/, routineOccurrenceUndoMigration],
  ['desmarcação não remove tombstone nem altera organização', /new\.deleted_at is not distinct from old\.deleted_at[\s\S]{0,200}new\.data - 'value'/, routineOccurrenceUndoMigration],
  ['desmarcação exige atribuição ainda ativa e dentro da data final', /a\.module = 'routineAssignments'[\s\S]{0,300}active[\s\S]{0,400}v_occurrence_date <= coalesce/, routineOccurrenceUndoMigration],
  ['ocorrências dispensadas e conclusões automáticas continuam imutáveis', /v_old_status is distinct from 'pending'[\s\S]{0,300}not v_undo_allowed[\s\S]{0,300}ocorrência concluída ou dispensada da Rotina é imutável/, routineOccurrenceUndoMigration],
  ['rollback restaura a imutabilidade estrita anterior', /v_old_status is distinct from 'pending'[\s\S]{0,260}new\.data is distinct from old\.data[\s\S]{0,180}new\.deleted_at is distinct from old\.deleted_at/, routineOccurrenceUndoRollback],
  ['proteção de histórico roda antes de qualquer atualização de app_records', /create trigger app_records_guard_routine_occurrence_history[\s\S]{0,180}before update on public\.app_records[\s\S]{0,120}old\.module = 'routineOccurrences'/, routineOccurrenceHistoryMigration],
  ['rollback remove apenas o trigger e a função de proteção do histórico', /drop trigger if exists app_records_guard_routine_occurrence_history[\s\S]*drop function if exists public\.guard_routine_occurrence_history/, routineOccurrenceHistoryRollback],
];
for (const [label, pattern, target] of personalRoutineSqlChecks) {
  const passed = pattern.test(target);
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}



const orgSyncSignalChecks = [
  ['sinal Realtime guarda apenas identificador da organização, revisão e data', orgSyncSignalMigration.includes('create table public.org_sync_signal') && orgSyncSignalMigration.includes('org_id uuid primary key references public.organizations(id)') && orgSyncSignalMigration.includes('revision bigint not null') && orgSyncSignalMigration.includes('updated_at timestamptz not null')],
  ['sinal Realtime tem RLS e permite somente leitura autenticada', orgSyncSignalMigration.includes('alter table public.org_sync_signal enable row level security') && orgSyncSignalMigration.includes('revoke all on public.org_sync_signal from anon, authenticated') && orgSyncSignalMigration.includes('grant select on public.org_sync_signal to authenticated')],
  ['sinal Realtime restringe leitura a membros ativos da organização', orgSyncSignalMigration.includes('create policy org_sync_signal_select_active_org') && orgSyncSignalMigration.includes('using (private.is_active_org_member(org_id))')],
  ['trigger publica uma revisão mínima após insert, update ou delete em app_records', orgSyncSignalMigration.includes('after insert or update or delete on public.app_records') && orgSyncSignalMigration.includes('execute function public.bump_org_sync_signal')],
  ['trigger incrementa a revisão por organização sem armazenar payload de app_records', orgSyncSignalMigration.includes('insert into public.org_sync_signal as current_signal') && orgSyncSignalMigration.includes('revision = current_signal.revision + 1')],
  ['sinal é incluído na publicação Realtime', orgSyncSignalMigration.includes('alter publication supabase_realtime add table public.org_sync_signal')],
  ['função de trigger não pode ser executada diretamente por clientes', orgSyncSignalMigration.includes('revoke all on function public.bump_org_sync_signal()') && orgSyncSignalMigration.includes('from public, anon, authenticated')],
  ['rollback remove publicação, trigger, função e tabela do sinal', orgSyncSignalRollback.includes('alter publication supabase_realtime drop table public.org_sync_signal') && orgSyncSignalRollback.includes('drop trigger if exists app_records_bump_org_sync_signal') && orgSyncSignalRollback.includes('drop function if exists public.bump_org_sync_signal()') && orgSyncSignalRollback.includes('drop table if exists public.org_sync_signal')],
];
for (const [label, passed] of orgSyncSignalChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}
if (source.includes("'table':'app_records','filter':'org_id=eq.'")) {
  console.error('FAIL - o canal Realtime não pode mais expor diretamente app_records.');
  process.exitCode = 1;
} else {
  console.log('PASS - app_records não é transmitido diretamente pelo canal Realtime.');
}

const routineRoleScopeMigrationChecks = [
  ['função de ocorrência bloqueia Master, Admin e Gerência no servidor', routineRoleScopeMigration.includes("me.role not in ('master', 'admin', 'gerente')") && routineRoleScopeMigration.includes('when p_module=\'routineOccurrences\'')],
  ['marcações pessoais legadas pt e done também bloqueiam Gerência', (routineRoleScopeMigration.split('CREATE OR REPLACE FUNCTION public.guard_personal_routine_sync_write')[1]?.match(/me\.role not in \('master', 'admin', 'gerente'\)/g)||[]).length === 2],
  ['Gerência mantém autorização para administrar modelos e atribuições', routineRoleScopeMigration.includes("me.role in ('admin','gerente')")],
  ['migração preserva SECURITY DEFINER com search_path restrito', (routineRoleScopeMigration.match(/SECURITY DEFINER[\s\S]{0,40}SET search_path TO ''/g)||[]).length === 2],
  ['rollback restaura a regra anterior de escrita pessoal', (routineRoleScopeRollback.match(/me\.role not in \('master', 'admin'\)/g)||[]).length === 3],
  ['perfis de acesso total visualizam a Rotina, mas não marcam ocorrências pessoais; ações automáticas seguem bloqueadas', source.includes("isFullAccess=()=>!!V['me']&&['master','admin','gerente'].includes(V['me']['role'])") && routineSource.includes("if(!o||o.status==='dismissed'||o.viaSystem)return false;const identity=V.cloudIdentity||{},profile=V.me||{},role=identity.role||profile.role;if(['master','admin','gerente'].includes(role))return false;")],
];
for (const [label, passed] of routineRoleScopeMigrationChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}

const personalRoutineAssignmentBranch = personalRoutineAssignmentWriteMigration
  .split("if new.module = 'pt' then")[1]?.split("elsif new.module = 'done' then")[0] || '';
const personalRoutineDoneBranch = personalRoutineAssignmentWriteMigration
  .split("elsif new.module = 'done' then")[1]?.split("elsif new.module = 'routineOccurrences' then")[0] || '';
const personalRoutineAssignmentChecks = [
  ['Admin e Gerência podem administrar registros pt de atribuição, não marcações', personalRoutineAssignmentBranch.includes("me.role in ('admin', 'gerente')") && personalRoutineAssignmentBranch.includes("public.has_perm_for_org('r:rot', new.org_id)")],
  ['atribuição pt só pode apontar para pessoa existente e ativa no cadastro da mesma organização', personalRoutineAssignmentBranch.includes("target.module = 'team'") && personalRoutineAssignmentBranch.includes("target.kind = 'cfg:team'") && personalRoutineAssignmentBranch.includes("target.deleted_at is null") && personalRoutineAssignmentBranch.includes("target.record_id = v_person_id")],
  ['cadastro administrativo ativo também pode ser destinatário de atividade pessoal', personalRoutineAssigneeMigration.includes('admin flag') && personalRoutineAssigneeMigration.includes('regexp_replace') && personalRoutineAssigneeMigration.includes('Expected admin-assignee exclusion was not found')],
  ['operações antigas de pt enfileiradas como r:cro são normalizadas para r:rot antes da autorização', personalRoutineLegacyKindMigration.includes("new.kind = ''r:cro''") && personalRoutineLegacyKindMigration.includes("new.kind := ''r:rot''")],
  ['rollback remove somente a normalização de kind legado', personalRoutineLegacyKindRollback.includes('legacy-kind normalization') && personalRoutineLegacyKindRollback.includes("new.kind = ''r:cro''")],
  ['marcação pessoal legada em done continua bloqueada para Master, Admin e Gerência', personalRoutineDoneBranch.includes("me.role not in ('master', 'admin', 'gerente')")],
  ['ocorrências modernas continuam usando a autorização específica da Rotina', personalRoutineAssignmentWriteMigration.includes("public.can_write_routine_record(")],
  ['cliente permite marcações modernas para funcionários e líderes autorizados, mantendo Master/Admin/Gerência em leitura sem liberar o módulo pessoal antigo', source.includes("function syncCanWrite(kind,module)") && source.includes("if(kind==='r:rot')return!['master','admin','gerente'].includes(role)&&(permissions.includes('r:rot')||(Array.isArray(profile.perm)&&profile.perm.includes('r:rot')));") && source.includes("const archivedLegacyQueue=blocked.filter(op=>op.module==='pt'&&op.kind==='r:cro')") && source.includes("server.kind==='r:rot'")],
  ['rollback restaura a regra anterior sem ampliar a autorização', personalRoutineAssignmentWriteRollback.includes("me.role not in ('master', 'admin', 'gerente')") && !personalRoutineAssignmentWriteRollback.includes("me.role in ('admin', 'gerente')")],
];
for (const [label, passed] of personalRoutineAssignmentChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}

const inlineScripts = [...source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  .filter(([, attrs, body]) => !/\bsrc\s*=/.test(attrs) && body.trim());
for (let index = 0; index < inlineScripts.length; index++) {
  try {
    new Function(inlineScripts[index][2]);
    console.log('PASS - sintaxe JavaScript do script inline ' + (index + 1));
  } catch (error) {
    let location = '';
    try { parse(inlineScripts[index][2], { ecmaVersion: 'latest', sourceType: 'script' }); }
    catch (parseError) { location = parseError.loc ? ' em ' + parseError.loc.line + ':' + parseError.loc.column : ''; }
    console.error('FAIL - sintaxe JavaScript do script inline ' + (index + 1) + location + ': ' + error.message);
    process.exitCode = 1;
  }
}


const routineTaskDetailLayoutChecks = [
  ['detalhes usam a janela própria da Rotina com rolagem vertical interna', routineSource.includes('.rt-details-sheet>.sheet-body{') && routineSource.includes('overflow-y:auto') && routineSource.includes('function detailsSheet()')],
  ['janela de detalhes respeita viewport móvel e área segura inferior', routineSource.includes('@media(max-width:1023px){.rt-details-sheet{top:auto!important;bottom:0!important;height:min(94dvh,860px)') && routineSource.includes('env(safe-area-inset-bottom,0px)')],
  ['blocos de detalhes mantêm espaçamento e proporções confortáveis', routineSource.includes('.rt-detail-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}') && routineSource.includes('.rt-detail-block{display:flex;flex-direction:column') && routineSource.includes('padding:15px 16px')],
  ['fechamento da janela limpa o estado sem alterar a conclusão', routineSource.includes("function closeDetails(){V.rtDetailId='';V.rtDetailNeedsPhoto=false;V.sh=0;rMenu();}") && routineSource.includes('function complete(id)')],
];
for (const [label, passed] of routineTaskDetailLayoutChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}


const employeeRoutineModelChecks = [
  ['cadastro de pessoa oferece seletor de modelo e ação Adicionar', /employeeRoutineModelSelect[\s\S]{0,1200}addEmployeeRoutineModel/],
  ['seletor mantém lista removível e valores ocultos para o salvamento', /function addEmployeeRoutineModel\(\)[\s\S]{0,1800}function removeEmployeeRoutineModel[\s\S]{0,1300}input\.remove\(\)/],
  ['excluir atribuição individual desmarca o modelo e arquiva sem apagar histórico', /employee-profile-model[\s\S]{0,700}archivedAt/],
  ['salvar cadastro arquiva modelos removidos da seleção', /selectedModels=new Set\(_0x40cc98\['ckModels'\]\)[\s\S]{0,700}row\['archivedAt'\]=today\(\)/],
  ['migração de atribuições antigas para tarefas legadas foi removida do cliente', !/function ensureAssignedChecklistsInRotinas\s*\(/.test(source)],
  ['editor e calendário pessoais antigos foram removidos do cliente', !/function (?:newTask|editTask|saveBaseTask|taskRepeatUI|saveTask|delTask|openCal|icsEscape|exportICS)\s*\(/.test(source)],
  ['atribuição e cópia de tarefas do Cronograma foram removidas do cliente', !/const crSec\s*=|function addCr\s*\(|function delCr\s*\(|const copyTaskUI\s*=|function cpTask\s*\(|taskRepeatLabel/.test(source)],
];
for (const [label, pattern] of employeeRoutineModelChecks) {
  const passed = pattern instanceof RegExp ? pattern.test(source) : Boolean(pattern);
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}

checks.push(['fila bloqueada é preservada até a reconciliação segura com a nuvem', /let locallyBlocked=/]);
checks.push([
  'tombstone remoto de modelos e atribuições é aplicado sem ressuscitar cópias locais',
  !/if\(_0x3e9d29\['deleted_at'\]&&\['routineModels','routineAssignments'\]\.includes\(String\(_0x3e9d29\['module'\]\)\)&&_0xlocalRecord\)/.test(source) && /function syncApplyRecord\([\s\S]{0,2400}'routineModels'!==_0x3419a0&&'routineAssignments'!==_0x3419a0/.test(source) && /async function pullCloudTeamRun\([\s\S]{0,3200}syncApplyRecord\(_0x3e9d29\)/.test(source)
]);

if (source.includes("const stale=syncMeta.queue.filter(op=>op&&op.module==='routineOccurrences'&&op.status==='blocked-local')")) {
  console.error('FAIL - a troca de perfil não pode apagar operações locais bloqueadas da Rotina.');
  process.exitCode = 1;
} else {
  console.log('PASS - a troca de perfil preserva operações locais bloqueadas da Rotina.');
}



const performanceStart=source.indexOf('function perfActivityForPerson');
const performanceEnd=source.indexOf('const APP_HIST',performanceStart);
const performanceSource=performanceStart>=0&&performanceEnd>performanceStart?source.slice(performanceStart,performanceEnd):'';
checks.push([
  'Desempenho usa diretamente a estrutura de ocorrências da Rotina, sem alias de tarefas ou histórico diário legado',
  !!performanceSource&&performanceSource.includes('routines,')&&!performanceSource.includes('tasks')&&!performanceSource.includes('taskPct')&&!performanceSource.includes('historyDays')&&!performanceSource.includes('legacyDays')
]);
checks.push([
  'Agregações e comparativos do Desempenho calculam totais e percentual a partir de Rotinas',
  performanceSource.includes('function perfActivityAggregate')&&performanceSource.includes('routinePct:routines.planned?routines.done/routines.planned*100')
]);

checks.push([
  'operações antigas de pt/r:cro só saem da fila quando sync_pull confirma tombstone r:rot remoto e revisão suficiente',
  /const archivedLegacyQueue=blocked\.filter\(op=>op\.module==='pt'&&op\.kind==='r:cro'\)/.test(source) && /if\(!server\?\.deleted_at\|\|server\.kind!=='r:rot'\|\|!Number\.isFinite\(Number\(server\.revision\)\)\|\|Number\(server\.revision\)<baseRevision\)continue/.test(source)
]);

checks.push([
  'falha ao salvar atribuição restaura modelos, atribuições, ocorrências e permissões locais',
  routineSource.includes('function persistRoutineAssignmentChange(pid,mutate)') &&
  routineSource.includes('S.routineModels=before.models;S.routineAssignments=before.assignments;S.routineOccurrences=before.occurrences;') &&
  routineSource.includes('person.perm=before.permissions;') &&
  routineSource.includes('return false;')
]);
checks.push([
  'atribuição de modelo e checklist usam a mesma gravação com rollback',
  routineSource.includes('function assignChecklistModel') &&
  routineSource.includes('function assign(pid)') &&
  routineSource.split('function assignChecklistModel')[1]?.slice(0,2600).includes('persistRoutineAssignmentChange(pid,D=>') &&
  routineSource.split('function assign(pid)')[1]?.slice(0,1100).includes('persistRoutineAssignmentChange(pid,D=>')
]);

checks.push([
  'resolução de conflito revalida a fila e os dados locais após a janela de escolha, evitando descartar edições feitas durante o diálogo',
  /const choice=await syncConflictDialog\(key,server,'',local,pending\);[\s\S]{0,700}const currentPending=\(syncMeta\.queue\|\|\[\]\)\.find\(op=>op\.key===key&&op\.status==='conflict'\)[\s\S]{0,500}currentPending===pending[\s\S]{0,300}syncCanon\(currentLocal\?\.data\?\?null\)===syncCanon\(local\?\.data\?\?null\)/.test(source)
]);

const failed = [];
for (const [label, pattern] of checks) {
  const passed = pattern instanceof RegExp ? pattern.test(source) : Boolean(pattern);
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) failed.push(label);
}

if (/sync_pull',\{'p_since':null\}/.test(source)) {
  console.warn('INFO - sync_pull ainda solicita snapshot completo; sincronização incremental não foi ativada.');
}

if (failed.length) {
  console.error('Falhas no contrato de sincronização: ' + failed.join('; '));
  process.exitCode = 1;
} else {
  console.log('Contrato estático de sincronização aprovado: ' + checks.length + ' verificações, além da sintaxe dos scripts inline.');
}


const evolutionStart = source.indexOf('function perfPersonEvolutionHTML');
const evolutionNext = source.indexOf('function ', evolutionStart + 30);
const evolutionSource = evolutionStart >= 0
  ? source.slice(evolutionStart, evolutionNext > evolutionStart ? evolutionNext : undefined)
  : '';
const monthlyEvolutionChecks = [
  ['evolução mensal indexa ocorrências da Rotina uma vez para todo o intervalo', /const routineRows=perfRoutineOccurrenceIndex\(months\[0\]\.start,months\[months\.length-1\]\.end\)/.test(evolutionSource)],
  ['evolução mensal prepara os índices de checklist e avaliação em uma única passagem por todos os meses', /const performanceIndexes=perfPerformanceIndexesByMonth\(people,months\)/.test(evolutionSource)],
  ['cada funcionário reutiliza os índices específicos do mês', /perfActivityForPerson\([\s\S]{0,180}routineIndexes\.get\(month\.key\)[\s\S]{0,100}performanceIndexes\.get\(month\.key\)/.test(evolutionSource)],
  ['evolução mensal não recalcula índices globais dentro do loop de funcionários', !/people\.map\(person=>\{[\s\S]{0,500}perfRoutineOccurrenceIndex\(|people\.map\(person=>\{[\s\S]{0,500}perfPerformanceIndex\(/.test(evolutionSource)],
];
for (const [label, passed] of monthlyEvolutionChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}


const sharedActivityContextChecks = [
  ['painel prepara agregações atual e anterior uma única vez para compartilhar entre os dois blocos', /function perfBuildActivityContext\(people,period\)[\s\S]{0,220}current:perfActivityAggregate\(people,period\.start,period\.end\)[\s\S]{0,160}previous:perfActivityAggregate\(people,period\.prevStart,period\.prevEnd\)/.test(source)],
  ['bloco de execução reutiliza o contexto compartilhado quando disponível', /function perfActivityHTML\(people,period,includeIndicators,context\)[\s\S]{0,220}context\?context\.current[\s\S]{0,160}context\?context\.previous/.test(source)],
  ['bloco complementar deriva qualidade e Rotina dos mesmos resultados já calculados', /function perfExtraMetricsHTML\(people,period,context\)[\s\S]{0,260}context\.current\.data\.map\(item=>\(\{person:item\.p,checks:item\.checks,routines:item\.routines\}\)\)/.test(source)],
  ['renderização do painel compartilha a mesma agregação entre execução e métricas extras', /const activityContext=perfBuildActivityContext\(_0x2b0b79,_0x3d389d\)[\s\S]{0,260}perfActivityHTML\(_0x2b0b79,_0x3d389d,[\s\S]{0,180}activityContext\)[\s\S]{0,140}perfExtraMetricsHTML\(_0x2b0b79,_0x3d389d,activityContext\)/.test(source)],
];
for (const [label, passed] of sharedActivityContextChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}


const routineAssignmentDateWindowChecks = [
  ['nova regra preserva a função original de autorização como verificação-base',
    routineAssignmentDateWindowMigration.includes('rename to can_write_routine_record_before_assignment_window')
    && routineAssignmentDateWindowMigration.includes('public.can_write_routine_record_before_assignment_window(')],
  ['ocorrência exige data ISO válida antes de ser autorizada',
    routineAssignmentDateWindowMigration.includes('dates.occurrence_date ~')
    && routineAssignmentDateWindowMigration.includes("pg_catalog.pg_input_is_valid(dates.occurrence_date, 'date')")],
  ['marcação respeita início e fim da atribuição',
    routineAssignmentDateWindowMigration.includes('dates.assignment_from <= dates.occurrence_date')
    && routineAssignmentDateWindowMigration.includes('dates.assignment_until >= dates.occurrence_date')],
  ['atribuição encerrada só aceita ocorrência histórica até o campo until',
    routineAssignmentDateWindowMigration.includes("dates.assignment_active = 'false'")
    && routineAssignmentDateWindowMigration.includes('dates.assignment_until is not null')],
  ['outros módulos continuam usando a regra original sem alteração',
    routineAssignmentDateWindowMigration.includes('else')
    && routineAssignmentDateWindowMigration.includes('p_module, p_record_id, p_data, p_org_id')],
  ['função continua inacessível a clientes e mantém execução de service_role',
    routineAssignmentDateWindowMigration.includes('from public, anon, authenticated;')
    && routineAssignmentDateWindowMigration.includes('to service_role;')],
  ['rollback remove o wrapper, restaura o nome original e a permissão interna',
    routineAssignmentDateWindowRollback.includes('drop function if exists public.can_write_routine_record')
    && routineAssignmentDateWindowRollback.includes('rename to can_write_routine_record;')
    && routineAssignmentDateWindowRollback.includes('to service_role;')],
];
for (const [label, passed] of routineAssignmentDateWindowChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}

const legacyToggleCleanupChecks = [
  ['alternador antigo de conclusão geral sem chamadas foi removido', !source.includes('function tgp(')],
  ['chave de contexto necessária ao checklist vinculado à Rotina permanece disponível', /function rotTaskKey\(date,id,pid\)\{return\[date,id,pid\]\.join\('\|'\);\}/.test(source)],
];
for (const [label, passed] of legacyToggleCleanupChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}
const directLeaderProfileReadChecks = [
  ['perfil do líder direto só é liberado ao funcionário ativo vinculado diretamente', 
    directLeaderProfileReadMigration.includes('actor.user_id = (select auth.uid())')
    && directLeaderProfileReadMigration.includes('actor.active = true')
    && directLeaderProfileReadMigration.includes('actor_profile.active = true')
    && directLeaderProfileReadMigration.includes("coalesce(leader.data->>'l', leader.data->'value'->>'l', 'false') = 'true'")
    && directLeaderProfileReadMigration.includes("? actor.team_member_id")],
  ['leitura do líder é adicionada somente ao caminho de leitura de perfis da equipe',
    directLeaderProfileReadMigration.includes('private.can_read_direct_team_leader(p_record_id, p_org_id)')
    && directLeaderProfileReadMigration.includes('public.can_read_kind_for_org(text,text,uuid)')
    && directLeaderProfileReadMigration.includes('private.can_access_team_member(p_record_id, p_org_id)')],
  ['função auxiliar não é exposta diretamente a clientes autenticados',
    directLeaderProfileReadMigration.includes('from public, anon, authenticated')],
  ['rollback remove apenas a permissão adicional e exclui a função auxiliar',
    directLeaderProfileReadRollback.includes('drop function if exists private.can_read_direct_team_leader(text, uuid)')
    && directLeaderProfileReadRollback.includes('private.can_read_direct_team_leader(p_record_id, p_org_id)')],
];
for (const [label, passed] of directLeaderProfileReadChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}
const routineManagementMarkingChecks = [
  ['marcações de ocorrências bloqueiam Master, Admin e Gerência no servidor',
    routineManagementMarkingMigration.includes("and me.role not in (''master'',''admin'',''gerente'')")
    && routineManagementMarkingMigration.includes("when p_module=''routineOccurrences'' then exists(")],
  ['a migração altera somente a função de autorização e começa no bloco de ocorrências',
    routineManagementMarkingMigration.includes("'public.can_write_routine_record_before_assignment_window(text,text,jsonb,uuid)'::regprocedure")
    && routineManagementMarkingMigration.includes("v_marker text := 'when p_module=''routineOccurrences'' then exists(';")
    && routineManagementMarkingMigration.includes('v_tail := substring(v_definition from v_occurrence_pos)')],
  ['a migração falha com segurança se a estrutura esperada mudar',
    routineManagementMarkingMigration.includes('v_count <> 1')
    && routineManagementMarkingMigration.includes('Não foi encontrado o bloco de gravação de ocorrências')],
  ['rollback remove apenas o bloqueio de marcação para perfis de gestão',
    routineManagementMarkingRollback.includes("v_clause text := ' and me.role not in (''master'',''admin'',''gerente'')'")
    && routineManagementMarkingRollback.includes('v_count <> 1')],
];
for (const [label, passed] of routineManagementMarkingChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}
const blockedRoutineQueueSource = source.slice(
  source.indexOf('async function syncBlockedQueueUI'),
  source.indexOf('async function syncWaitForIdle'),
);
const blockedRoutineQueueChecks = [
  ['limpeza automática de marcações locais bloqueadas fica restrita a Master, Admin e Gerência',
    blockedRoutineQueueSource.includes("const managementRole=['master','admin','gerente']")
    && blockedRoutineQueueSource.includes('canReconcileLocalRoutine=managementRole')],
  ['reconciliação consulta a versão atual na nuvem antes de remover a fila local',
    blockedRoutineQueueSource.includes("supa.rpc('sync_pull'")
    && blockedRoutineQueueSource.includes("row.module==='routineOccurrences'")],
  ['marcações bloqueadas são restauradas do servidor ou removidas se nunca existiram na nuvem',
    blockedRoutineQueueSource.includes('syncApplyRecord(server)')
    && blockedRoutineQueueSource.includes('delete S.routineOccurrences[op.record_id]')],
  ['a reconciliação remove somente a operação bloqueada correspondente e limpa seu conflito',
    blockedRoutineQueueSource.includes('syncMeta.queue=syncMeta.queue.filter(item=>item.key!==op.key)')
    && blockedRoutineQueueSource.includes('delete syncMeta.conflicts[op.key]')],
  ['a restauração local é persistida antes de atualizar a referência de sincronização',
    blockedRoutineQueueSource.includes('localSaved=save()')
    && blockedRoutineQueueSource.includes('if(!syncPersist())')
    && blockedRoutineQueueSource.includes('syncBaseline=syncRows(S)')],
];
for (const [label, passed] of blockedRoutineQueueChecks) {
  console.log((passed ? 'PASS' : 'FAIL') + ' - ' + label);
  if (!passed) process.exitCode = 1;
}
