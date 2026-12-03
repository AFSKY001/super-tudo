import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
import Core from '../routine.js';

const rootDir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const routineSource=fs.readFileSync(path.join(rootDir,'routine.js'),'utf8');
const indexSource=fs.readFileSync(path.join(rootDir,'index.html'),'utf8');
assert.match(routineSource,/function archiveModel\(id\)[\s\S]{0,900}a\.until=cutoff;a\.active=false;touch\(a\)/,'Arquivar modelo deve encerrar atribuições com data final para preservar histórico anterior.');

const assignmentFixture=[{id:'assignment-active',from:'2026-11-01',until:null,active:true},{id:'assignment-ended',from:'2026-11-01',until:'2026-11-28',active:false}];
assert.equal(Core.assignmentValidOn({assignmentId:'assignment-active',date:'2026-11-29',status:'pending'},assignmentFixture),true,'Ocorrência pendente de atribuição ativa deve continuar válida.');
assert.equal(Core.assignmentValidOn({assignmentId:'assignment-ended',date:'2026-11-29',status:'pending'},assignmentFixture),false,'Ocorrência pendente após o encerramento da atribuição não pode voltar a aparecer.');
assert.equal(Core.assignmentValidOn({assignmentId:'missing-assignment',date:'2026-11-29',status:'pending'},assignmentFixture),true,'Relatórios históricos devem preservar ocorrências sem atribuição recuperável.');
assert.equal(Core.assignmentValidOn({assignmentId:'missing-assignment',date:'2026-11-27',status:'done'},assignmentFixture),true,'Conclusão deve permanecer no histórico mesmo se a atribuição não estiver mais disponível.');
assert.equal(Core.assignmentValidOn({assignmentId:'missing-assignment',date:'2026-11-27',status:'dismissed'},assignmentFixture),true,'Dispensa deve permanecer no histórico mesmo se a atribuição não estiver mais disponível.');
const sectorSnapshotModel={id:'model-sector',name:'Modelo com setor',activities:[{id:'activity-sector',title:'Atividade por setor',sectorId:'frios',recurrence:{type:'daily'}}]};
const sectorSnapshot=Core.snap(sectorSnapshotModel,sectorSnapshotModel.activities[0]);
assert.equal(sectorSnapshot.sectorId,'frios','O setor escolhido na atividade deve ser preservado no snapshot da ocorrência.');
const sectorOccurrence=Core.makeOccurrence({id:'assignment-sector',executorId:'person-1'},sectorSnapshotModel,sectorSnapshotModel.activities[0],'2026-12-01',123);
assert.equal(sectorOccurrence.snapshot.sectorId,'frios','A ocorrência materializada deve manter o setor da atividade, sem inferi-lo pelo executor.');
const legacySectorModel={id:'model-legacy',name:'Modelo legado',activities:[{id:'activity-legacy',title:'Atividade antiga',recurrence:{type:'daily'}}]};
assert.equal(Core.snap(legacySectorModel,legacySectorModel.activities[0]).sectorId,null,'Atividades antigas sem setor explícito devem continuar legíveis e ficar sem classificação automática.');

assert.match(routineSource,/function routineSectorCatalog\(\)[\s\S]{0,900}S\.sectorHierarchy[\s\S]{0,700}S\.sectors/,'O seletor deve usar o catálogo hierárquico e manter compatibilidade com a lista antiga de setores.');
assert.match(routineSource,/function routineSectorPicker\(activity,index\)[\s\S]{0,900}rt-sector-/,'O editor de atividade deve permitir escolher um setor ou subsetor.');
assert.match(routineSource,/sectorId:g\('sector'\)\?g\('sector'\)\.value:\(a\.sectorId\|\|''\)/,'A seleção do setor deve ser salva e o usuário deve conseguir limpar uma atribuição existente.');
assert.match(routineSource,/S\.sectorHierarchy=routineSectorCatalog\(\)/,'O catálogo compatível deve ser persistido junto ao salvamento do modelo.');
assert.match(routineSource,/function defaults\(\)\{return\{id:uid\(\),title:'',description:'',steps:\[\],checklistSnapshot:\[\],source:\{type:'manual'\},sectorId:''/,'Novas atividades devem iniciar com o campo de setor explícito.');


const currentModel={id:'model-current',activities:[{id:'activity-kept',title:'Atividade válida',recurrence:{type:'daily'}}]};
const currentAssignment={id:'assignment-current',modelId:'model-current',from:'2026-11-01',until:null,active:true};
assert.equal(Core.occurrenceCurrentOn({assignmentId:'assignment-current',activityId:'activity-kept',date:'2026-11-30',status:'pending'},[currentAssignment],[currentModel],'2026-11-30'),true,'Atividade existente em atribuição ativa deve aparecer na Rotina.');
assert.equal(Core.occurrenceCurrentOn({assignmentId:'assignment-current',activityId:'activity-deleted',date:'2026-11-30',status:'pending'},[currentAssignment],[currentModel],'2026-11-30'),false,'Atividade removida do modelo não pode continuar aparecendo na Rotina.');
assert.equal(Core.occurrenceCurrentOn({assignmentId:'assignment-ended',activityId:'activity-kept',date:'2026-11-30',status:'pending'},[{id:'assignment-ended',modelId:'model-current',from:'2026-11-01',until:'2026-11-29',active:false}],[currentModel],'2026-11-30'),false,'Ocorrência de atribuição encerrada não pode aparecer na Rotina atual.');
assert.equal(Core.occurrenceCurrentOn({assignmentId:'missing-assignment',activityId:'activity-kept',date:'2026-11-30',status:'pending'},[],[currentModel],'2026-11-30'),false,'Ocorrência pendente órfã não pode aparecer na Rotina atual.');
assert.equal(Core.occurrenceCurrentOn({assignmentId:'missing-assignment',activityId:'activity-deleted',date:'2026-11-27',status:'done'},[],[],'2026-11-30'),true,'Conclusão antiga deve continuar preservada no histórico.');
assert.match(routineSource,/function periodSummaryForPeople\(ids,start,end\)[\s\S]{0,450}Core\.assignmentValidOn\(o,assignments\)/,'O resumo de desempenho deve aplicar a mesma regra de validade usada pela lista e pelo calendário.');

const routinePhotoPolicySource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261129215842_move_routine_photo_helper_private.sql'),'utf8');
const routinePhotoPathValidationSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261202184902_validate_routine_photo_path_shape.sql'),'utf8');
const routineAssignmentCloseSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261126162730_dismiss_routine_occurrences_on_assignment_end.sql'),'utf8');
const routineSyncGuardFixSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261128104531_fix_routine_occurrence_sync_guard.sql'),'utf8');
const routineHistoryGuardFixSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261128104552_fix_routine_occurrence_history_json_shape.sql'),'utf8');
const routineAppRecordGuardFixSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261128104611_fix_routine_app_record_write_guard.sql'),'utf8');
const routineAssignmentShapeFixSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261202095201_fix_flat_routine_assignment_end_dismissal.sql'),'utf8');

const routineHybridRepairSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261202095419_repair_legacy_hybrid_routine_occurrences.sql'),'utf8');
assert.match(routineHybridRepairSource,/lock table public\.app_records in access exclusive mode/i,'A recuperação deve bloquear escritas concorrentes durante o reparo.');
assert.match(routineHybridRepairSource,/o\.data->>'status' = 'pending'[\s\S]{0,180}o\.data->'value'->>'status' = 'dismissed'/,'A recuperação deve atingir somente o formato híbrido conhecido.');
assert.match(routineHybridRepairSource,/\(select count\(\*\) from jsonb_each\(o\.data->'value'\)\) = 3/,'A recuperação deve exigir exatamente os três campos criados pela migração anterior.');
assert.ok(routineHybridRepairSource.includes("a.record_id = coalesce(o.data->'value'->>'assignmentId', o.data->>'assignmentId')")&&routineHybridRepairSource.includes("coalesce(a.data->'value'->>'active', a.data->>'active', 'true') = 'false'"),'A recuperação deve confirmar que a ocorrência pertence a uma atribuição encerrada.');
assert.ok(routineHybridRepairSource.includes("(o.data - 'value') || jsonb_build_object(")&&routineHybridRepairSource.includes("'status', o.data->'value'->'status'")&&routineHybridRepairSource.includes("'updatedAt', o.data->'value'->'updatedAt'")&&routineHybridRepairSource.includes("'note', o.data->'value'->'note'"),'A recuperação deve devolver os campos gerados à raiz e preservar o restante do registro.');
assert.match(routineHybridRepairSource,/exception when others then[\s\S]{0,650}enable trigger app_records_guard_routine_occurrence_history[\s\S]{0,180}raise;/,'Se o reparo falhar, os guards devem ser reativados antes de propagar o erro.');

const teamLeadSyncSource=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261129111830_sync_team_lead_members_from_team_data.sql'),'utf8');
const teamLeadSyncRollback=fs.readFileSync(path.join(rootDir,'supabase/rollback/20261129111830_undo_sync_team_lead_members_from_team_data.sql'),'utf8');
assert.ok(teamLeadSyncSource.includes("leader.module = 'team'")&&teamLeadSyncSource.includes("leader.kind = 'cfg:team'"),'A relação de liderança deve partir do mesmo cadastro de equipe consumido pela interface.');
assert.ok(teamLeadSyncSource.includes("->'lead'")&&teamLeadSyncSource.includes("leader_members.role = 'encarregado'")&&teamLeadSyncSource.includes("leader_members.active = true"),'Somente a lista explícita de subordinados de um encarregado ativo pode gerar vínculos de equipe.');
assert.ok(teamLeadSyncSource.includes('sync_team_lead_members_team_insert')&&teamLeadSyncSource.includes('sync_team_lead_members_team_update')&&teamLeadSyncSource.includes('sync_team_lead_members_team_delete')&&teamLeadSyncSource.includes('sync_team_lead_members_from_org_members'),'Alterações no cadastro e na associação de contas devem manter a projeção de permissões sincronizada.');
assert.ok(teamLeadSyncSource.includes('pg_advisory_xact_lock')&&teamLeadSyncSource.includes('on conflict (org_id, leader_team_member_id, member_team_member_id)'),'A reconstrução dos vínculos deve ser serializada por organização e idempotente.');
assert.ok(teamLeadSyncRollback.includes('drop trigger')&&!teamLeadSyncRollback.includes('delete from public.team_lead_members'),'O rollback deve remover os gatilhos sem apagar os vínculos existentes.');
const legacyKindMigration=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261129181258_remove_legacy_cronograma_permissions.sql'),'utf8');
const legacyKindRollback=fs.readFileSync(path.join(rootDir,'supabase/rollback/20261129181258_undo_remove_legacy_cronograma_permissions.sql'),'utf8');
const legacyPersonalMigration=fs.readFileSync(path.join(rootDir,'supabase/migrations/20261129181849_disable_legacy_personal_task_module.sql'),'utf8');
const legacyPersonalRollback=fs.readFileSync(path.join(rootDir,'supabase/rollback/20261129181849_undo_disable_legacy_personal_task_module.sql'),'utf8');
assert.ok(legacyKindMigration.includes('routine_legacy_kind_backup_20261129181258')&&legacyKindMigration.includes('INSERT INTO public.routine_legacy_kind_backup_20261129181258')&&legacyKindMigration.includes('FROM public.routine_legacy_kind_backup_20261129181258 b')&&legacyKindMigration.includes('ENABLE ROW LEVEL SECURITY')&&legacyKindMigration.includes('REVOKE ALL ON TABLE'),'A migração de classificação deve registrar exatamente os registros convertidos.');
assert.ok(legacyKindRollback.includes('routine_legacy_kind_backup_20261129181258')&&legacyKindRollback.includes('DROP TABLE public.routine_legacy_kind_backup_20261129181258')&&!legacyKindRollback.includes("WHERE module in ('routineModels','routineAssignments') and kind='r:rot';"),'O rollback de classificação deve reverter somente registros registrados no backup.');
assert.ok(legacyPersonalMigration.includes('routine_legacy_personal_backup_20261129181849')&&legacyPersonalMigration.includes('original_updated_at')&&legacyPersonalMigration.includes('INSERT INTO public.routine_legacy_personal_backup_20261129181849')&&legacyPersonalMigration.includes('ENABLE ROW LEVEL SECURITY')&&legacyPersonalMigration.includes('REVOKE ALL ON TABLE'),'A migração pessoal deve guardar os registros ativos e o updated_at original antes do arquivamento.');
assert.ok(legacyPersonalRollback.includes('routine_legacy_personal_backup_20261129181849')&&legacyPersonalRollback.includes('session_user = \'postgres\'')&&legacyPersonalRollback.includes('updated_at = b.original_updated_at'),'O rollback pessoal deve restaurar apenas os registros arquivados por ele e preservar updated_at.');
assert.ok(legacyKindRollback.includes('Rollback interrompido')&&legacyPersonalRollback.includes('Rollback interrompido'),'Rollbacks sem backup devem falhar de forma segura, sem reclassificar ou reativar registros indiscriminadamente.');

assert.match(routineAssignmentCloseSource,/after update of data on public\.app_records[\s\S]{0,500}dismiss_pending_routine_occurrences_on_assignment_end/,'Encerrar atribuição deve disparar dispensa no servidor.');
assert.ok(routineAssignmentCloseSource.includes("to_jsonb('dismissed'::text)"),'O servidor deve dispensar ocorrências pendentes sem exclusão física.');
assert.match(routineAssignmentCloseSource,/coalesce\(o\.data->'value'->>'status', o\.data->>'status'\) = 'pending'/,'Somente ocorrências pendentes podem ser dispensadas.');
assert.match(routineAssignmentCloseSource,/coalesce\(o\.data->'value'->>'date', o\.data->>'date'\) > a\.until_date/,'O histórico até a data final da atribuição deve ser preservado.');
assert.match(routineSyncGuardFixSource,/coalesce\(new\.data->'value',\s*new\.data\)\s*-\s*'status'\s*-\s*'updatedAt'\s*-\s*'note'/,'A proteção de sincronização deve comparar JSON tanto no formato plano quanto no formato value.');
assert.match(routineSyncGuardFixSource,/coalesce\(old\.data->'value',\s*old\.data\)\s*-\s*'status'\s*-\s*'updatedAt'\s*-\s*'note'/,'A comparação deve normalizar os dois lados do JSON para a mesma estrutura.');
assert.doesNotMatch(routineSyncGuardFixSource,/\(new\.data->'value'\s*-\s*'status'/,'A proteção não pode subtrair chaves diretamente de um campo value que pode não existir.');
assert.match(routineHistoryGuardFixSource,/coalesce\(new\.data->'value',\s*new\.data\)\s*-\s*'status'\s*-\s*'updatedAt'/,'A proteção do histórico deve normalizar registros planos e envelopados antes de comparar campos.');
assert.match(routineHistoryGuardFixSource,/coalesce\(old\.data->'value',\s*old\.data\)\s*-\s*'status'\s*-\s*'updatedAt'/,'A proteção do histórico deve normalizar o payload anterior e o novo.');
assert.doesNotMatch(routineHistoryGuardFixSource,/new\.data->'value'\s*-\s*'status'/,'O histórico não pode subtrair chaves diretamente de value quando o campo não existe.');
assert.match(routineAppRecordGuardFixSource,/coalesce\(new\.data->'value',\s*new\.data\)\s*-\s*'status'\s*-\s*'updatedAt'\s*-\s*'note'/,'A proteção de escrita deve tratar payload plano e envelopado no caminho de dispensa automática.');
assert.match(routineAppRecordGuardFixSource,/coalesce\(old\.data->'value',\s*old\.data\)\s*-\s*'status'\s*-\s*'updatedAt'\s*-\s*'note'/,'A proteção de escrita deve normalizar também o payload anterior.');
assert.doesNotMatch(routineAppRecordGuardFixSource,/new\.data->'value'\s*-\s*'status'/,'A proteção de escrita não pode subtrair chaves de value nulo.');
assert.ok(
  routineAssignmentShapeFixSource.includes("when jsonb_typeof(o.data->'value') = 'object'")
  && routineAssignmentShapeFixSource.includes("jsonb_set(o.data, '{status}'")
  && routineAssignmentShapeFixSource.includes("jsonb_set(o.data, '{value,status}'"),
  'A dispensa automática deve preservar o formato plano ou envelopado de cada ocorrência.'
);

assert.doesNotMatch(routineSource,/migrateCronogramaModelsToChecklists|bridge\.migrateCronogramaModelsToChecklists|legacyActivities|legacyWeekdays|expandChecklistItems/,'A inicialização da Rotina não deve carregar conversores de dados do Cronograma ou de checklists antigos.');
assert.doesNotMatch(indexSource,/function moveMonth\(|function ensureAssignedChecklistsInRotinas\(|function rRotLegacy\(|function rRotLegacyEmp\(|function rRotLegacyReg\(|function rRotLegacyRegMain\(/,'O cliente não deve manter auxiliares obsoletos do Cronograma nem telas/wrappers de Rotina sem uso.');
assert.doesNotMatch(indexSource,/function dayTasks\(|function captureTaskHistory\(|function myT\(|function openRotTask\(|function rTaskDetail\(|function completeRotTask\(|function addRotTaskPhoto\(|function delRotTaskPhoto\(/,'O cliente não deve manter o fluxo antigo de tarefas diárias e histórico pessoal, substituído pelas ocorrências nativas da Rotina.');
assert.match(indexSource,/function rotTaskKey\(date,id,pid\)\{return\[date,id,pid\]\.join\('\|'\);\}/,'A chave de contexto usada pelo salvamento de checklists deve continuar disponível.');

const routineLegacyCleanup=routineSource.slice(routineSource.indexOf("function migrate()"),routineSource.indexOf("\nfunction ",routineSource.indexOf("function migrate()")+20));
assert.match(routineSource,/const db=\(\)=>\{S\.routineModels=Array\.isArray\(S\.routineModels\)\?S\.routineModels:\[\];S\.routineAssignments=Array\.isArray\(S\.routineAssignments\)\?S\.routineAssignments:\[\];S\.routineOccurrences=/,'O núcleo atual deve usar somente modelos, atribuições e ocorrências nativas da Rotina.');
assert.match(routineLegacyCleanup,/routine-legacy-task-cleanup-v1[\s\S]{0,250}S\.tasks=\[\];[\s\S]{0,100}S\.taskEdits=\{\};[\s\S]{0,100}S\.taskRuns=\{\};[\s\S]{0,100}S\.done=\{\};[\s\S]{0,100}S\.taskHistory=\{\};[\s\S]{0,100}S\.rotCkByTask=\{\};[\s\S]{0,100}S\.pt=\[\]/,'A migração local deve limpar o estado antigo de tarefas e atividades pessoais antes de a Rotina nativa assumir.');
assert.equal((routineSource.match(/S\.pt/g)||[]).length,1,'O núcleo atual não deve ler nem gravar atribuições no módulo legado pt fora da limpeza única.');
assert.equal((routineSource.match(/S\.tasks/g)||[]).length,1,'O núcleo atual não deve consultar tarefas antigas fora da limpeza única.');
assert.match(routineSource,/bridge\.rRot=todayScreen;bridge\.rRotReg=modelPage;bridge\.rRotEmp=todayScreen;bridge\.ptHTML=personSection/,'As telas antigas devem ser substituídas pelas telas nativas da Rotina em todos os pontos de entrada.');
assert.match(routineSource,/function assign\(pid\)[\s\S]{0,1200}persistRoutineAssignmentChange\(pid,D=>\{D\.assignments\.push/,'A atribuição individual deve ser gravada no modelo nativo routineAssignments com persistência confirmada e rollback.');
assert.match(routineSource,/function generateDay\([\s\S]{0,900}D\.occurrences\[occurrence\.id\]=occurrence/,'As atividades do dia devem ser materializadas no modelo nativo routineOccurrences.');


assert.match(routineSource,/const checklistItems=c=>\{const raw=Array\.isArray\(c\?\.l\)&&c\.l\.length\?c\.l:[\s\S]{0,140}c\.i\.split\('\|'\)/,'Itens legados em formato pipe precisam ser lidos para gerar as atividades.');
assert.match(routineSource,/function assign\(pid\)[\s\S]{0,1600}ensureRoutinePermission\(pid\)/,'Atribuir uma Rotina deve liberar a permissão de menu da pessoa.');

assert.match(routineSource,/function card\(o\)[\s\S]{0,1800}role="checkbox"[\s\S]{0,700}rtDetails/,'A lista de Rotina deve usar um checkbox individual e abrir detalhes ao tocar na atividade.');
assert.match(routineSource,/function detailsSheet\(\)[\s\S]{0,6000}data-sheet[\s\S]{0,2500}Horário limite[\s\S]{0,1200}Foto na conclusão/,'Os detalhes devem abrir em uma janela inferior arrastável com horário e regra de foto.');
assert.match(routineSource,/async function undoComplete\(id\)[\s\S]{0,800}status:'pending'[\s\S]{0,500}forgetLocalPhoto\(photoId\)/,'Desmarcar uma conclusão deve voltar para pendente e remover somente a cópia local da comprovação.');
assert.match(routineSource,/async function savePhoto\(file,occurrenceId\)[\s\S]{0,1500}stRoutinePhotoUpload\(path,blob\)[\s\S]{0,300}return\{id,path\}/,'A comprovação deve ser comprimida, enviada ao Storage e associada à ocorrência.');
assert.match(routineSource,/photoId:null,photoPath:null/,'Novas ocorrências devem iniciar sem caminho de foto na nuvem.');
assert.match(routineSource,/async function viewPhoto\(id\)[\s\S]{0,900}stRoutinePhotoUrl\(o\.photoPath\)/,'A foto deve poder ser aberta pela nuvem em outro aparelho quando não houver cache local.');
assert.match(indexSource,/window\.stRoutinePhotoUpload=async function\(path,blob\)[\s\S]{0,900}storage\.from\('rotinas-evidencias'\)\.upload/,'O upload deve usar o bucket privado de evidências da Rotina.');
assert.match(indexSource,/window\.stRoutinePhotoUrl=async function\(path\)[\s\S]{0,700}createSignedUrl\(path,3600\)/,'A leitura da foto deve usar URL assinada temporária.');
assert.match(indexSource,/window\.stRoutinePhotoDelete=async function\(path\)[\s\S]{0,700}storage\.from\('rotinas-evidencias'\)\.remove/,'A exclusão da comprovação deve remover o objeto remoto associado.');
assert.match(routinePhotoPolicySource,/public\.can_read_routine_record\([\s\S]{0,180}split_part\(name, '\/', 3\)/,'A leitura de fotos deve seguir a autorização de leitura da ocorrência da Rotina.');
assert.match(routinePhotoPolicySource,/create or replace function private\.can_write_routine_photo_path[\s\S]{0,1200}has_perm_for_org\('r:rot'/,'O upload e a exclusão devem exigir permissão de Rotina e atribuição compatível.');
assert.match(routinePhotoPolicySource,/drop function public\.can_write_routine_photo_path\(uuid, text\)/,'O helper de Storage não deve permanecer exposto no schema public.');
assert.match(routinePhotoPolicySource,/grant execute on function private\.can_write_routine_photo_path\(uuid, text\) to authenticated/,'A política de Storage deve poder executar o helper privado.');
assert.ok(
  routinePhotoPathValidationSource.includes("p_record_id ~ '^[A-Za-z0-9._-]+[|][A-Za-z0-9._-]+[|][0-9]{4}-[0-9]{2}-[0-9]{2}$'")
  && routinePhotoPathValidationSource.includes("split_part(p_record_id, '|', 3)")
  && routinePhotoPathValidationSource.includes("substring(split_part(p_record_id, '|', 3), 9, 2)::int"),
  'O caminho da foto deve conter três partes não vazias, ID de atividade e data de calendário válida.'
);
assert.ok(routinePhotoPolicySource.includes('drop policy if exists rotinas_evidencias_select_routine_access on storage.objects;') && routinePhotoPolicySource.includes('create policy rotinas_evidencias_select_routine_access'),'As políticas antigas devem ser substituídas por políticas restritas à Rotina.');
assert.match(indexSource,/const baseMax=maxHeightFor\(sheet,false\),expandedMax=maxHeightFor\(sheet,true\)/,'Puxar a alça para cima deve expandir a janela até perto do topo.');
assert.match(indexSource,/sheet\.classList\.toggle\('st-sheet-expanded',to>\(baseMax\+expandedMax\)\/2\)/,'A janela deve manter o ponto de parada expandido ou parcial após a mola.');
assert.match(indexSource,/\.sheet\.st-sheet-expanded\{max-height:calc\(88vh \+ var\(--extra\)\)!important;max-height:calc\(88svh \+ var\(--extra\)\)!important/,'Janelas expandidas devem preservar espaço para rolagem interna quase até o topo.');
assert.match(routineSource,/function installRoutineStyles[\s\S]{0,9000}rt-task-check[\s\S]{0,5000}rt-paper-strike[\s\S]{0,9000}rt-details-sheet/,'A lista deve ter ondas no checkbox e risco animado na legenda.');
assert.match(routineSource,/function refreshTaskRow\(id,motion\)[\s\S]{0,900}row\.outerHTML=card\(o\)/,'Marcar e desmarcar devem atualizar somente a linha da atividade, sem redesenhar a tela inteira.');
assert.match(routineSource,/function refreshRoutineIndicators\(\)[\s\S]{0,5000}Core\.progress\(items\)/,'A conclusão local deve recalcular o progresso com o mesmo núcleo de cálculo da tela.');
assert.match(routineSource,/rt-day-progress-value[\s\S]{0,500}rt-day-progress-count[\s\S]{0,500}rt-day-progress-ring/,'A tela deve expor os alvos do percentual, contagem e anel de progresso.');
assert.match(routineSource,/calendarDotMarkup\(dayNode\.dataset\.date,calendarIds\)/,'Os pontos do calendário devem acompanhar a marcação sem redesenhar a tela.');
assert.match(routineSource,/function refreshTaskRow\(id,motion\)[\s\S]{0,1300}refreshRoutineIndicators\(\)/,'A atualização parcial da atividade deve recalcular os indicadores sem exigir recarregar a página.');
assert.match(routineSource,/data-date="'\+date\+'"/,'Cada dia do calendário deve expor sua data para atualizar os indicadores sem redesenhar a tela.');
assert.match(routineSource,/id="rt-day-progress-value"[\s\S]{0,500}id="rt-day-progress-count"[\s\S]{0,500}id="rt-day-progress-ring"/,'O progresso do dia deve possuir alvos estáveis para atualização imediata.');
assert.match(routineSource,/rt-paper-strike 2s/,'O risco da atividade concluída deve ser desenhado em aproximadamente dois segundos.');
assert.match(routineSource,/text-decoration-line:line-through;text-decoration-color:transparent;text-decoration-thickness:2px;text-decoration-skip-ink:none/,'O risco deve acompanhar todas as linhas do título, inclusive quando a atividade quebra em duas ou mais linhas.');
assert.doesNotMatch(routineSource,/rt-task-copy b::after/,'O risco não deve usar um pseudo-elemento de largura fixa que corte títulos em múltiplas linhas.');
assert.match(routineSource,/rt-check-wave \.95s ease-out 2/,'Marcar deve emitir ondas suaves no checkbox.');
assert.match(routineSource,/rt-uncheck-wave \.72s ease-out/,'Desmarcar deve emitir uma onda verde de saída.');
assert.match(routineSource,/if\(!refreshTaskRow\(id,'is-completing'\)\)R\(\)/,'A conclusão não deve chamar o render geral quando a linha está visível.');
assert.match(routineSource,/if\(!refreshTaskRow\(id,'is-unchecking'\)\)R\(\)/,'A desmarcação não deve chamar o render geral quando a linha está visível.');
assert.doesNotMatch(routineSource,/Marcar como feita/,'O botão antigo de marcar como feita deve ser removido da lista.');

assert.match(routineSource,/function modelPage\(\)[\s\S]{0,700}V\.rotChecklistHub=true;R\(\)[\s\S]{0,100}Modelos de checklist/,'A tela de modelos precisa manter o acesso aos modelos de checklist.');
assert.ok(indexSource.includes("if(!syncPersist())throw new Error(syncLastError||'Não foi possível persistir os dados recebidos da nuvem.');syncBaseline=syncRows(S);syncReady=!0x0;window.__ST_CLOUD_SYNC_READY__=true;window.dispatchEvent(new Event('st:cloud-sync-ready'));"),'A sincronização só deve liberar a Rotina depois de persistir o snapshot recebido da nuvem.');
assert.doesNotMatch(indexSource,/migrateCronogramaModelsToChecklists/,'A hidratação da nuvem não deve executar conversões do módulo Cronograma.');
assert.match(indexSource,/window\.__ST_CLOUD_SYNC_READY__=true;window\.dispatchEvent\(new Event\('st:cloud-sync-ready'\)\)/,'A conclusão da sincronização deve ficar registrada para scripts carregados depois.');
assert.match(routineSource,/function refreshRoutineAfterCloudSync\(\)[\s\S]*?if\(changed&&V\.tab==='rot'&&!editing&&typeof R==='function'\)R\(\);/,'A sincronização só pode redesenhar a Rotina quando seus dados mudarem, a aba estiver aberta e nenhuma edição estiver em andamento.');
assert.match(routineSource,/const editing=!!V\.rtDraft\|\|!!V\.ce\|\|!!V\.sh\|\|!!\(field&&field\.matches&&field\.matches\('input,textarea,select,\[contenteditable="true"\]'\)\)/,'Atualizações recebidas não podem substituir a tela durante a edição de modelos, checklists ou campos ativos.');
assert.match(routineSource,/if\(root\.__ST_CLOUD_SYNC_READY__\)refreshRoutineAfterCloudSync\(\);/,'A migração deve executar mesmo se a hidratação terminar antes de routine.js carregar, sem redesenhar telas sem necessidade.');
assert.match(indexSource,/get rRotChecklistHub\(\)\{return rRotChecklistHub\}/,'O bridge deve expor a tela de modelos de checklist sem expor a migração antiga de Cronograma.');
assert.match(indexSource,/function rRotChecklistHub\(\)\{if\(V\.ce\)return rCe\(\);return/,'Ao editar um modelo, a tela de modelos deve encaminhar para o editor selecionado em vez de reapresentar a lista.');
console.log('PASS - integração da conversão de cronogramas com a tela de modelos de checklist.');

assert.match(routineSource,/function activityHtml\(a,i\)[\s\S]{0,3000}Pickers\.campoDias/,'O editor deve usar a grade global de dias da semana.');
assert.match(routineSource,/function readDraft\(\)[\s\S]{0,1800}g\('days'\)\?\.dataset\.valor[\s\S]{0,1400}recurrence,time:/,'O editor deve preservar o tipo de recorrência selecionado.');
assert.match(routineSource,/data-repeat-mode/);
assert.match(routineSource,/data-repeat-end-mode/);
assert.doesNotMatch(routineSource,/id="rt-profile"|id="rt-sector"|id="rt-tol-|Tolerância \(minutos\)|type="time"|name="rt-weekday-/,'O editor não deve manter campos antigos nem controles nativos de hora ou dias.');
assert.match(routineSource,/Pickers\.campoHora/,'Horário deve usar o seletor global.');
assert.match(routineSource,/Pickers\.segmentado/,'Foto deve usar controle segmentado.');
assert.match(routineSource,/Pickers\.interruptor/,'Atividade obrigatória deve usar switch.');
assert.match(routineSource,/Pickers\.campoEscolha/,'Função deve usar seletor customizado.');
assert.doesNotMatch(routineSource,/d\.profile=|d\.sector=|tolerance:/,'Novos modelos e atividades não devem salvar perfil, setor ou tolerância.');

assert.match(routineSource,/const supervisor=id=>\(S\.team\|\|\[\]\)\.find\(p=>\(p\.lead\|\|\[\]\)\.map\(String\)\.includes\(String\(id\)\)\)/,'A liderança responsável pela rotina deve vir exclusivamente da relação líder/subordinado cadastrada em Dados.');
assert.match(routineSource,/const supervisors=id=>\(S\.team\|\|\[\]\)\.filter\(p=>\(Array\.isArray\(p\.lead\)\?p\.lead:\[\]\)\.map\(String\)\.includes\(String\(id\)\)\)/,'Uma pessoa pode ter mais de um responsável direto, mantendo a relação líder/subordinado cadastrada em Dados.');
assert.match(routineSource,/function personSection\(p\)[\s\S]{0,1800}Responsável\(is\) direto\(s\) definido\(s\) em Dados/,'O cadastro de Rotinas deve informar todos os responsáveis diretos definidos em Dados, sem permitir escolher outro.');
assert.doesNotMatch(routineSource,/rt-leader-|Encarregado<select|verifierId/,'Rotinas não deve manter um segundo campo de encarregado/verificador.');
assert.match(routineSource,/function canSee\(id\)\{[^}]*visibleTeam\(\)/,'A liderança deve acessar as rotinas dos subordinados pela equipe cadastrada em Dados.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,500}teamIds=master\?[\s\S]{0,160}:visibleTeam\(\)\.map/,'A aba Equipe da Rotina deve listar os subordinados da liderança cadastrada em Dados.');
assert.match(routineSource,/teamIds=master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)/,'A visão de acesso total deve acompanhar todos os funcionários ativos, inclusive administradores com Rotina própria.');
assert.match(routineSource,/const valid=from<=to,teamIds=\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)/,'O histórico de desempenho de acesso total deve incluir todos os funcionários ativos, inclusive administradores com Rotina própria.');
assert.match(routineSource,/function calendarItemsOn\(date,ids\)[\s\S]{0,700}return assignment\?Core\.activeOn\(assignment,o\.date\):o\.status==='done'\|\|o\.status==='dismissed'/,'O calendário deve ocultar ocorrências pendentes órfãs e preservar as concluídas/dispensadas.');
assert.match(routineSource,/calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine/,'O calendário de acesso total deve incluir funcionários ativos e administradores que tenham Rotina própria.');
assert.doesNotMatch(routineSource,/function calendarSheet\(\)[\s\S]{0,500}generateDay\(date\)/,'A renderização da janela do calendário não deve disparar gravações de ocorrências; deve usar a prévia não mutável de calendarItemsOn.');
{
const teamToggleSource=routineSource.slice(routineSource.indexOf('function toggleTeamPerson(pid)'),routineSource.indexOf('function todayScreen()'));
assert.ok(teamToggleSource.includes("V.rtExpandedPerson=String(V.rtExpandedPerson||'')===key?'':key")&&teamToggleSource.includes('R();')&&!teamToggleSource.includes('current.appendChild')&&!teamToggleSource.includes('querySelectorAll'),'A expansão deve ser renderizada a partir do estado, manter uma pessoa aberta por vez e sobreviver a novas renderizações.');
assert.ok(routineSource.includes('class="rt-person-progress">\'+completed+\'/\'+total'),'O resumo compacto deve mostrar atividades concluídas sobre o total previsto.');
assert.match(routineSource,/\.rt-task-status\.is-done\{color:var\(--tx\)\}/,'O status das atividades concluídas deve usar texto branco/neutro, não verde.');



const assignment={id:'assign-1',modelId:'model-1',executorId:'person-1',verifierId:'leader-1',from:'2026-11-22',active:true};
const activity={id:'activity-1',title:'Conferir setor',mandatory:true,photo:'required',time:'08:15',recurrence:{type:'weekly',days:[1,2,3,4,5]}};
const model={id:'model-1',name:'Rotina do repositor',activities:[activity]};
const date=new Date(2026,10,23,8,15);
const day=Core.localDate(date);

assert.equal(day,'2026-11-23','Data deve usar o calendário local.');
assert.equal(Core.occurs({type:'weekly',days:[1]},'2026-11-23'),true,'Recorrência semanal deve usar segunda-feira como 1.');
assert.equal(Core.occurs({type:'monthly',days:[31]},'2026-01-31'),true,'Recorrência mensal deve aceitar o dia 31.');
assert.equal(Core.occurs({type:'date',date:'2026-11-23'},'2026-11-23'),true,'Data específica deve coincidir.');
assert.equal(Core.occurs({type:'date',date:'2026-11-22'},'2026-11-23'),false);
assert.equal(Core.occurs({type:'dates',dates:['2026-11-23','2026-11-25']},'2026-11-25'),true);
assert.equal(Core.occurs({type:'dates',dates:['2026-11-23','2026-11-25']},'2026-11-24'),false);
const limited={type:'weekly',days:[1,3],startDate:'2026-11-23',count:2};
assert.equal(Core.occurs(limited,'2026-11-23'),true);
assert.equal(Core.occurs(limited,'2026-11-25'),true);
assert.equal(Core.occurs(limited,'2026-11-30'),false);
assert.equal(Core.occurs({type:'daily',startDate:'2026-11-23',endDate:'2026-11-24'},'2026-11-25'),false);

const db={models:[model],assignments:[assignment],occurrences:{}};
const first=Core.generate(db,day, date.getTime());
assert.equal(first.created.length,1,'Primeira geração cria uma ocorrência.');
assert.equal(first.created[0].id,'assign-1|activity-1|2026-11-23','ID determinístico assignment|activity|date.');
assert.equal(Object.hasOwn(first.created[0],'verifierId'),false,'Novas ocorrências não devem carregar um encarregado paralelo; a liderança vem do cadastro do funcionário.');
db.occurrences[first.created[0].id]=first.created[0];
const second=Core.generate(db,day,date.getTime());
assert.equal(second.created.length,0,'Reabrir não duplica ocorrência.');
assert.equal(second.updated.length,0,'Snapshot igual não gera atualização.');
assert.equal(Core.state(first.created[0],new Date(2026,10,23,8,15)),'pending','No horário previsto a atividade permanece no prazo, sem tolerância.');
assert.equal(Core.state(first.created[0],new Date(2026,10,23,8,16)),'overdue','Um minuto após o horário previsto a atividade fica atrasada, sem tolerância.');
assert.equal(Object.hasOwn(first.created[0].snapshot,'tolerance'),false,'Novas ocorrências não devem carregar tolerância.');

const changed={...model,activities:[{...activity,title:'Título atualizado'}]};
const pendingUpdate=Core.generate({models:[changed],assignments:[assignment],occurrences:db.occurrences},day,date.getTime());
assert.equal(pendingUpdate.updated.length,1,'Ocorrência futura pendente recebe snapshot novo.');
assert.equal(pendingUpdate.updated[0].snapshot.title,'Título atualizado');

const completed={...first.created[0],status:'done',madeAt:date.getTime()};
const immutable=Core.generate({models:[changed],assignments:[assignment],occurrences:{[completed.id]:completed}},day,date.getTime());
assert.equal(immutable.updated.length,0,'Ocorrência concluída permanece imutável.');
assert.equal(completed.snapshot.title,'Conferir setor');

assert.equal(Core.activeOn({...assignment,until:'2026-11-22'},'2026-11-23'),false,'Atribuição encerrada não gera no dia seguinte.');
assert.equal(Core.activeOn(assignment,'2026-11-23'),true);
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-25'},[{id:'ended',active:false,from:'2026-10-01',until:'2026-11-25'}]),true,'Relatório deve preservar ocorrências até a data final da atribuição encerrada.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26'},[{id:'ended',active:false,from:'2026-10-01',until:'2026-11-25'}]),false,'Relatório não pode contar ocorrências posteriores ao encerramento.');
assert.equal(Core.assignmentValidOn({assignmentId:'active',date:'2026-11-26'},[{id:'active',active:true,from:'2026-11-26'}]),true,'Relatório deve contar ocorrências da atribuição ativa.');

const performanceRows=[
 {status:'done',snapshot:{mandatory:true}},
 {status:'pending',snapshot:{mandatory:true}},
 {status:'done',snapshot:{mandatory:false}},
 {status:'dismissed',snapshot:{mandatory:true}},
 {status:'done',snapshot:{mandatory:true}}
];
assert.deepEqual(Core.progress(performanceRows),{done:2,total:3,pct:67},'O desempenho deve contar somente atividades obrigatórias não dispensadas, incluindo conclusão automática ou manual como uma única conclusão.');
assert.deepEqual(Core.progress([{status:'done',snapshot:{mandatory:false}}]),{done:0,total:0,pct:null},'Sem atividades obrigatórias, a porcentagem deve ser indisponível e não 0%.');
const performanceNow=new Date(2026,10,26,12,0,0);
const detailedPerformanceRows=[
 {status:'done',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},
 {status:'pending',date:'2026-11-25',snapshot:{mandatory:true,time:'08:00'}},
 {status:'pending',date:'2026-11-26',snapshot:{mandatory:true,time:'10:00'}},
 {status:'pending',date:'2026-11-26',snapshot:{mandatory:true,time:'14:00'}},
 {status:'pending',date:'2026-11-27',snapshot:{mandatory:true,time:'08:00'}},
 {status:'dismissed',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},
 {status:'done',date:'2026-11-26',snapshot:{mandatory:false,time:'08:00'}}
];
assert.deepEqual(Core.performance(detailedPerformanceRows,performanceNow),{done:1,overdue:2,pending:2,dismissed:1,total:5,scheduled:6,pct:20},'O painel deve separar concluídas, atrasadas, pendentes e dispensadas; dispensadas e opcionais não entram no percentual.');
assert.deepEqual(Core.performance([{status:'dismissed',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},{status:'done',date:'2026-11-26',snapshot:{mandatory:false,time:'08:00'}}],performanceNow),{done:0,overdue:0,pending:0,dismissed:1,total:0,scheduled:1,pct:null},'Período só com dispensadas/ opcionais deve ter percentual indisponível.');
assert.equal(Core.assignmentValidOn({assignmentId:'missing',date:'2026-11-25'},[]),true,'Ocorrências históricas devem continuar válidas para relatório mesmo se a atribuição não estiver mais presente.');
assert.equal(Core.assignmentValidOn({assignmentId:'closed',date:'2026-11-25'},[{id:'closed',from:'2026-11-01',until:'2026-11-24',active:false}]),false,'Ocorrências posteriores ao encerramento da atribuição não podem entrar no relatório.');
assert.equal(Core.assignmentValidOn({assignmentId:'closed',date:'2026-11-24'},[{id:'closed',from:'2026-11-01',until:'2026-11-24',active:false}]),true,'O histórico até a data de encerramento da atribuição deve permanecer válido.');
assert.match(indexSource,/const assignmentValid=occurrence=>[\s\S]{0,650}core\.assignmentValidOn\(occurrence,assignments\)/,'O Desempenho deve aplicar a mesma regra de validade histórica da Rotina.');
assert.match(indexSource,/períodos maiores consideram somente ocorrências efetivamente registradas[\s\S]{0,100}Ausência de registros não significa desempenho zero/,'Relatórios longos devem explicar a cobertura limitada sem transformar falta de histórico em desempenho zero.');
const historicalDb={models:[{id:'m1',activities:[{id:'a1',title:'Diária',recurrence:{type:'daily'},mandatory:true}]}],assignments:[{id:'as1',modelId:'m1',executorId:'p1',active:true,from:'2026-10-01'}],occurrences:{}};
const oldDay=Core.generate(historicalDb,'2026-11-25');
assert.equal(oldDay.created.length,1,'A geração deve criar ocorrência para dia anterior ainda dentro da janela histórica.');
const completedId=oldDay.created[0].id;historicalDb.occurrences[completedId]={...oldDay.created[0],status:'done',snapshot:{...oldDay.created[0].snapshot,title:'Snapshot histórico original'}};
const rerunOldDay=Core.generate(historicalDb,'2026-11-25');
assert.equal(rerunOldDay.created.length,0,'A geração repetida não pode duplicar ocorrência histórica.');
assert.equal(rerunOldDay.updated.length,0,'A geração histórica não pode alterar snapshot de ocorrência já existente.');
assert.equal(historicalDb.occurrences[completedId].snapshot.title,'Snapshot histórico original','O histórico concluído deve permanecer imutável.');
const endedAssignmentDb={models:historicalDb.models,assignments:[{id:'ended',modelId:'m1',executorId:'p1',active:false,from:'2026-10-01',until:'2026-11-25'}],occurrences:{}};
assert.equal(Core.generate(endedAssignmentDb,'2026-11-25').created.length,1,'Atribuição encerrada deve manter geração histórica até a data final.');
assert.equal(Core.generate(endedAssignmentDb,'2026-11-26').created.length,0,'Atribuição encerrada não pode gerar ocorrências após a data final.');


assert.deepEqual(Core.progress([{status:'done',snapshot:{mandatory:true,viaSystem:true}},{status:'done',snapshot:{mandatory:true}}]),{done:2,total:2,pct:100},'Conclusões automáticas e manuais contam uma vez por ocorrência.');
assert.match(routineSource,/const progress=items=>\{[\s\S]{0,500}o\.snapshot\?\.mandatory!==false[\s\S]{0,250}status==='done'/,'O cálculo deve centralizar a regra de obrigatoriedade e conclusão.');
assert.match(routineSource,/overall=Core\.progress\(items\)/,'O indicador geral deve usar o mesmo cálculo padronizado.');
assert.match(routineSource,/personProgress=Core\.progress\(rows\)/,'O indicador por funcionário deve usar o mesmo cálculo padronizado.');
assert.match(routineSource,/personProgress\.pct==null\?'—':progress\+'%'/,'Sem atividades obrigatórias, o cartão da pessoa deve mostrar traço em vez de 0%.');
assert.match(routineSource,/overall\.total\+' obrigatórias concluídas/,'O total exibido deve informar que a porcentagem considera atividades obrigatórias.');

assert.equal(Core.dateValue('2026-11-23'),'2026-11-23','Data sem horário deve preservar o dia do calendário.');
assert.equal(Core.dateValue('23/11/2026'),'2026-11-23','Data brasileira deve ser normalizada.');
const instant='2026-11-23T01:30:00Z';
assert.equal(Core.dateValue(instant),Core.localDate(new Date(instant)),'Timestamp ISO deve ser convertido para o dia local.');
assert.equal(Core.dateValue('data-inválida'),'','Data inválida não pode gerar ocorrência.');

assert.equal(Core.state(first.created[0],new Date(2026,10,24,0,1)),'overdue','Ocorrência do dia anterior fica atrasada após a virada local.');
assert.equal(Core.state(first.created[0],new Date(2026,10,22,23,59)),'pending','Ocorrência futura não fica atrasada antes do dia.');


const individualAssignmentDb={models:[{id:'model-individual',name:'Rotina individual',activities:[{id:'activity-individual',title:'Conferir setor',recurrence:{type:'date',date:'2026-11-30'},time:'08:00'}]}],assignments:[],occurrences:{}};
assert.equal(Core.generate(individualAssignmentDb,'2026-11-30').created.length,0,'Sem atribuição, a atividade individual não pode ser gerada para nenhum funcionário.');
individualAssignmentDb.assignments.push({id:'assignment-individual',modelId:'model-individual',executorId:'employee-1',from:'2026-11-30',until:null,active:true});
const individualOccurrences=Core.generate(individualAssignmentDb,'2026-11-30').created;
assert.equal(individualOccurrences.length,1,'Após atribuir o modelo, a atividade individual deve ser gerada imediatamente.');
assert.equal(individualOccurrences[0].executorId,'employee-1','A ocorrência deve pertencer exclusivamente ao funcionário selecionado.');
const saveModelStart=routineSource.indexOf('function saveModel()');
const saveModelEnd=routineSource.indexOf('function archiveModel(',saveModelStart);
const saveModelSource=routineSource.slice(saveModelStart,saveModelEnd);
assert.ok(saveModelSource.indexOf('db().assignments.push')<saveModelSource.indexOf('refreshPending(m)'),'A atribuição individual deve existir antes da atualização das ocorrências pendentes.');
assert.ok(saveModelSource.indexOf('refreshPending(m)')<saveModelSource.indexOf('generateDay(day(),false)'),'Salvar atividade individual deve atualizar pendências e gerar ocorrências antes da persistência.');
assert.match(routineSource,/function refreshPending\(m\)\{[^}]*o\.status!=='pending'\|\|o\.date<day\(\)/,'Ao remover uma atividade, até ocorrências já vencidas do dia devem ser canceladas, sem deixar cópias antigas visíveis.');
assert.doesNotMatch(routineSource,/function refreshPending\(m\)\{[^}]*Core\.state\(o\)!=='pending'/,'A reconciliação não pode ignorar ocorrências vencidas ao editar o modelo.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'A lista diária deve validar atribuição, modelo e atividade atual antes de exibir uma ocorrência.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,3200}e\(who\(pid\)\?\.n\|\|who\(pid\)\?\.name\|\|'Pessoa não identificada'\)/,'A lista da equipe deve identificar cada grupo pelo nome do executor da ocorrência, não pelo nome do líder.');
assert.match(routineSource,/tab==='team'\?'Progresso da equipe':'Progresso da minha rotina'/,'O resumo diário deve deixar explícito quando o total se refere à equipe e não à rotina própria.');
assert.ok(saveModelSource.includes('generateDay(day(),false)'),'Salvar uma atividade individual deve gerar a ocorrência do dia sem disparar uma gravação intermediária.');
const assignStart=routineSource.indexOf('function assign(pid)');
const assignEnd=routineSource.indexOf('function extra(pid)',assignStart);
const assignSource=routineSource.slice(assignStart,assignEnd);
assert.ok(assignSource.includes('persistRoutineAssignmentChange(pid,D=>{D.assignments.push')&&assignSource.indexOf('D.assignments.push')<assignSource.indexOf('generateDay(day(),false)'),'A atribuição de modelo no cadastro deve gerar as atividades antes de confirmar a persistência com rollback.');


const editorStart=routineSource.indexOf('function editorSheet()');
const editorEnd=routineSource.indexOf('function ',editorStart+20);
const editorSource=routineSource.slice(editorStart,editorEnd);
const activityEditorStart=routineSource.indexOf('function activityHtml(a,i)');
const activityEditorEnd=routineSource.indexOf('function ',activityEditorStart+20);
const activityEditorSource=routineSource.slice(activityEditorStart,activityEditorEnd);
assert.match(activityEditorSource,/<details class="rt-activity-accordion"/,'As atividades do editor devem ser blocos expansíveis sem criar cartões/janelas aninhados.');
assert.doesNotMatch(activityEditorSource,/<details class="[^"]*\bc\b[^"]*rt-activity-accordion/,'O acordeão não deve herdar a classe de cartão que cria aparência de janela dentro da janela.');
assert.match(editorSource,/<section class="sheet" data-sheet>[\s\S]*?d\.activities\.map\(activityHtml\)/,'O editor deve manter uma única janela principal que contém os blocos de atividade.');
assert.match(activityEditorSource,/Salvar atividade/,'Cada atividade deve ter uma ação própria para concluir sua edição.');
assert.match(editorSource,/Toque em uma atividade para editar/,'O editor deve explicar o fluxo de edição individual e salvamento final.');
assert.match(routineSource,/function activityToggle\(el\)[\s\S]{0,550}querySelectorAll\('\.rt-activity-accordion\[open\]'\)/,'Abrir uma atividade deve fechar automaticamente as outras.');
assert.match(routineSource,/function activityToggle\(el\)[\s\S]{0,500}else if\(Number\(V\.rtExpandedActivity\)===index\)\{V\.rtExpandedActivity=-1;\}/,'Fechar uma atividade manualmente deve limpar o estado expandido.');
assert.match(routineSource,/function saveActivity\(index\)\{[\s\S]{0,850}card\.open=false;if\(next\)\{next\.open=true;V\.rtExpandedActivity=index\+1;\}else\{V\.rtExpandedActivity=-1;\}updateActivityHeaders\(\);\}/,'Salvar uma atividade deve recolher o bloco atual e abrir o próximo sem recriar a janela; a última deve apenas recolher.');
assert.doesNotMatch(routineSource,/function saveActivity\(index\)\{[^}]*renderEditorPreservingScroll|function saveActivity\(index\)\{[^}]*rMenu\(/,'Salvar uma atividade não pode reconstruir a janela principal.');
assert.match(routineSource,/function updateActivityHeaders\(\)[\s\S]{0,350}Editando[\s\S]{0,250}Editar/,'Os rótulos e indicadores do cabeçalho devem acompanhar a expansão e o recolhimento.');
assert.match(routineSource,/function renderEditorPreservingScroll\(\)[\s\S]{0,450}scrollTop=top[\s\S]{0,250}requestAnimationFrame/,'Atualizar o editor deve restaurar a posição da rolagem antes e depois do próximo frame.');
assert.match(routineSource,/function chooseChecklist\(id\)[\s\S]{0,120}renderEditorPreservingScroll\(\)/,'Selecionar um modelo de checklist não deve reiniciar a posição da janela.');
assert.match(routineSource,/function importChecklist\(\)[\s\S]{0,900}V\.rtChecklist='';renderEditorPreservingScroll\(\)/,'Copiar os itens deve limpar a seleção do checklist e manter a posição da janela.');
assert.match(routineSource,/function copyActivities\(\)[\s\S]{0,350}renderEditorPreservingScroll\(\)/,'Copiar atividades de outra rotina deve preservar a posição da janela.');
assert.match(routineSource,/function addActivity\(\)[\s\S]{0,220}renderEditorPreservingScroll\(\)/,'Adicionar atividade manual deve preservar a posição e abrir a nova atividade.');
assert.match(routineSource,/root\.rtActivityToggle=activityToggle;root\.rtSaveActivity=saveActivity/,'Os controles de expansão e salvamento individual devem estar disponíveis na interface.');

console.log('PASS - verificações do núcleo de Rotina, datas locais, migração de dias e imutabilidade.');

const employeeRoutineSection=routineSource.slice(routineSource.indexOf('function personSection(p)'),routineSource.indexOf('function assign(pid)'));
assert.ok(employeeRoutineSection.includes('Rotinas atribuídas')&&employeeRoutineSection.includes('Adicionar modelo'),'O cadastro deve atribuir modelos de rotina em um único fluxo.');
assert.ok(employeeRoutineSection.includes('Core.activeOn(a,day())'),'A lista do cadastro deve mostrar somente atribuições ativas.');
assert.ok(employeeRoutineSection.includes('rt-remove-assignment')&&employeeRoutineSection.includes('rtEnd('),'Cada modelo atribuído deve ter ação X para remover a atribuição.');
assert.ok(routineSource.includes('a.until=addDays(today,-1);a.active=false'),'Remover uma atribuição deve encerrá-la sem apagar o histórico anterior.');
const endAssignmentSource=routineSource.slice(routineSource.indexOf('async function endAssignment(id)'),routineSource.indexOf('function currentPerson()',routineSource.indexOf('async function endAssignment(id)')));
assert.ok(endAssignmentSource.includes('a.until=addDays(today,-1);a.active=false'),'Remover uma atribuição deve encerrar somente a partir de hoje.');
assert.ok(!endAssignmentSource.includes("status:'dismissed'")&&!endAssignmentSource.includes('dismissedBy'),'O gestor não deve alterar ocorrências pertencentes ao funcionário ao remover uma atribuição.');
assert.match(routineSource,/function archiveModel\(id\)[\s\S]{0,900}a\.until=cutoff;a\.active=false;touch\(a\)/,'Arquivar modelo deve encerrar atribuições com data final, preservando o histórico anterior.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-25',status:'done'},endedAssignmentDb.assignments),true,'Conclusões até a data final da atribuição devem continuar válidas.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'pending'},endedAssignmentDb.assignments),false,'Ocorrências após a data final não devem voltar ao histórico ativo.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'done'},endedAssignmentDb.assignments),true,'Conclusões registradas devem permanecer no histórico mesmo após a remoção da atribuição.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'dismissed'},endedAssignmentDb.assignments),true,'Dispensas registradas devem permanecer no histórico mesmo após a remoção da atribuição.');
assert.ok(!employeeRoutineSection.includes('rtExtra')&&!employeeRoutineSection.includes('Encerrar'),'O cadastro de funcionário não deve oferecer atividade extra nem botão Encerrar nesta área.');
assert.ok(!indexSource.includes('pExtra(_0x34c024)+ptHTML(_0x34c024)'),'O cadastro não deve renderizar em paralelo a seleção legada por quadradinhos.');

assert.match(routineSource,/await root\.stPersistRoutineAssignment\(a\)/,'Remover uma atribuição deve aguardar a confirmação da sincronização antes de informar sucesso.');
assert.match(indexSource,/window\.stPersistRoutineAssignment=async function\(assignment\)[\s\S]{0,1800}await syncFlush\(\)[\s\S]{0,500}syncMeta\.queue\.some/,'A remoção deve aguardar o envio e verificar se a operação saiu da fila.');
assert.ok(
 indexSource.includes("const previousQueue=syncMeta.queue.map(item=>({...item}));") &&
 indexSource.includes("const restoreQueue=()=>{syncMeta.queue=previousQueue;};") &&
 indexSource.includes("if(syncStorageLoadFailed){restoreQueue();throw localQueueError();}") &&
 indexSource.includes("if(!syncPersist()){restoreQueue();throw localQueueError();}") &&
 indexSource.includes("if(operation.status){restoreQueue();throw localQueueError('A alteração anterior está bloqueada para revisão. A remoção não foi aplicada.');}") &&
 indexSource.includes("await syncFlush();") &&
 indexSource.includes("if(syncMeta.queue.some(item=>item.key===key))"),
 'Fila bloqueada ou falha de persistência antes do envio restaura atribuição e fila; depois de iniciar o envio não reverte cegamente uma confirmação possivelmente aceita pelo servidor.'
);
assert.match(routineSource,/if\(error\?\.localPersistFailed\)\{Object\.assign\(a,previous\);save\(\);\}/,'Qualquer falha local antes da confirmação deve restaurar e persistir o estado anterior da atribuição.');
assert.ok(indexSource.includes("if(!row){restoreQueue();const error=new Error('A atribuição não foi encontrada na fila de dados. A remoção foi revertida.');error.localPersistFailed=true;throw error;}") && indexSource.includes("if(revision==null){restoreQueue();const error=new Error('A versão da atribuição na nuvem ainda não foi confirmada. A remoção foi revertida; sincronize e tente novamente.');error.localPersistFailed=true;throw error;}"),'Ausência de registro ou revisão confirmada deve restaurar a fila e sinalizar rollback local.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'A tela do funcionário não deve exibir ocorrências sem atribuição ativa, modelo atual ou atividade existente.');



assert.match(indexSource,/employeeRoutineModelSelect[\s\S]{0,1200}addEmployeeRoutineModel/,'O cadastro de pessoa deve permitir escolher um único modelo e adicioná-lo à lista.');
assert.match(routineSource,/function syncEmployeeProfileRoutineAssignments\(pid,selectedChecklistIds\)[\s\S]{0,1800}source:'employee-profile-model'[\s\S]{0,1100}assignment\.until=addDays\(day\(\),-1\);assignment\.active=false/,'Salvar o cadastro deve reconciliar atribuições nativas: criar as selecionadas e encerrar as retiradas preservando o histórico.');
assert.ok(indexSource.includes("window.rtSyncEmployeeProfileRoutineAssignments(_0xroutinePerson['id'],_0x40cc98['ckModels'])")&&indexSource.includes("S['routineAssignments']=_0xroutineBefore")&&indexSource.includes("S['routineModels']=_0xroutineModelsBefore"),'A edição do cadastro deve aplicar a seleção de Rotina e restaurar atribuições se o salvamento local falhar.');

assert.match(indexSource,/function addEmployeeRoutineModel\(\)[\s\S]{0,1800}function removeEmployeeRoutineModel/,'A seleção de modelos deve permitir adicionar e retirar itens sem recarregar o cadastro.');
assert.match(indexSource,/function removeEmployeeRoutineModel[\s\S]{0,1300}input\.remove\(\)/,'Retirar um modelo da seleção deve remover também seu valor enviado ao salvamento.');
assert.match(indexSource,/\['source'\].{0,20}'employee-profile-model'[\s\S]{0,500}archivedAt/,'Excluir uma atribuição criada pelo cadastro deve desmarcar o modelo e arquivar a atribuição, preservando histórico.');
assert.match(indexSource,/function collectP\([\s\S]{0,1800}_0xteamBefore=JSON\['parse'\]\(JSON\['stringify'\]\(S\['team'\]\|\|\[\]\)\)[\s\S]{0,260}_0xptBefore=JSON\['parse'\]\(JSON\['stringify'\]\(S\['pt'\]\|\|\[\]\)\)/,'O cadastro deve preservar snapshots de equipe e modelos antes de arquivar atribuições.');
assert.match(indexSource,/if\(!save\(\)\)\{S\['team'\]=_0xteamBefore;S\['pt'\]=_0xptBefore;S\['routineAssignments'\]=_0xroutineBefore;S\['routineModels'\]=_0xroutineModelsBefore;V\['pe'\]=_0xpeBefore;[\s\S]{0,240}return!0x1;/,'Falha ao salvar o cadastro deve restaurar funcionário, modelos atribuídos, atribuições nativas, modelos criados e seleção sem confirmar a alteração.');
assert.match(indexSource,/selectedModels=new Set\(_0x40cc98\['ckModels'\]\)[\s\S]{0,700}row\['archivedAt'\]=today\(\)/,'Salvar o cadastro deve arquivar atribuições de modelos que foram retiradas da seleção.');
assert.doesNotMatch(indexSource,/function ensureAssignedChecklistsInRotinas\s*\(/,'A conversão automática de atribuições antigas deve permanecer removida; a Rotina atual administra atribuições nativas.');


const canMarkSource=routineSource.slice(routineSource.indexOf('function canMark(o)'),routineSource.indexOf('function list(ids)'));
assert.ok(canMarkSource.includes("o.status==='dismissed'")&&canMarkSource.includes('o.viaSystem')&&canMarkSource.includes("role=identity.role||profile.role;if(['master','admin','gerente'].includes(role))return false")&&canMarkSource.includes("permissions.has('r:rot')")&&canMarkSource.includes("String(person.id)===String(o.executorId)")&&canMarkSource.includes("permissions.has('r:eqp')")&&canMarkSource.includes('visibleTeam().some'),'A marcação deve seguir a permissão do servidor: acesso total apenas visualiza; a própria pessoa ou sua equipe autorizada pode marcar, sem liberar ocorrências automáticas ou dispensadas.');
assert.match(routineSource,/function card\(o\)[\s\S]{0,260}allowed=canMark\(o\)/,'A interface deve ocultar ações de marcar/dispensar para perfis sem autorização.');
assert.match(routineSource,/async function dismiss\(id\)[\s\S]{0,140}!canMark\(o\)/,'A dispensa também deve validar autorização antes de alterar a ocorrência.');
assert.match(routineSource,/async function complete\(id\)[\s\S]{0,140}!canMark\(o\)/,'A conclusão deve validar autorização antes de salvar foto ou alterar a ocorrência.');
assert.match(routineSource,/function detailsSheet\(\)[\s\S]{0,350}allowed=canMark\(o\)/,'A janela de detalhes só deve oferecer ações para quem pode marcar a atividade.');
assert.match(routineSource,/async function undoComplete\(id\)[\s\S]{0,180}status!=='done'[\s\S]{0,100}!canMark\(o\)/,'A desmarcação deve exigir a mesma autorização da marcação.');
assert.match(routineSource,/async function toggleComplete\(id\)[\s\S]{0,160}!canMark\(o\)/,'O alternador não deve aceitar ações de quem apenas consegue visualizar a equipe.');

const performanceBreakdown=Core.performance([
 {date:'2026-11-24',status:'done',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-25',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-26',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-27',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-25',status:'dismissed',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-24',status:'done',snapshot:{mandatory:false,time:'08:00'}}
],new Date(2026,10,26,12,0));
assert.deepEqual(performanceBreakdown,{done:1,overdue:2,pending:1,dismissed:1,total:4,scheduled:5,pct:25},'O desempenho deve separar concluídas, atrasadas, pendentes e dispensadas; dispensadas ficam fora do denominador e atividades opcionais não entram.');
assert.deepEqual(Core.performance([{status:'dismissed',date:'2026-11-25',snapshot:{mandatory:true}}],new Date(2026,10,26,12,0)),{done:0,overdue:0,pending:0,dismissed:1,total:0,scheduled:1,pct:null},'Quando todas as atividades forem dispensadas, o percentual deve ser indisponível.');
assert.match(routineSource,/const performance=\s*\(items,now=new Date\(\)\)=>/,'O núcleo deve centralizar a classificação do desempenho.');
assert.match(routineSource,/const all=Core\.performance\(rows\)/,'O painel de desempenho deve usar o resumo padronizado.');
const historySource=routineSource.slice(routineSource.indexOf('function historyScreen()'),routineSource.indexOf('function todayScreen()'));
assert.doesNotMatch(historySource,/o\.status!=='dismissed'/,'O histórico não deve filtrar dispensadas antes de calcular seus indicadores.');
assert.match(routineSource,/all\.overdue[\s\S]{0,200}all\.dismissed/,'O resumo deve exibir atrasadas e dispensadas.');


assert.deepEqual(Core.calendarWeek('2026-11-27'),['2026-11-22','2026-11-23','2026-11-24','2026-11-25','2026-11-26','2026-11-27','2026-11-28'],'A semana compacta deve iniciar no domingo e manter datas locais.');
assert.equal(Core.calendarMonthGrid('2026-11-27').length,42,'A grade mensal deve manter seis semanas para não saltar de altura entre meses.');
assert.equal(Core.calendarMonthGrid('2026-11-27')[0],'2026-11-01','O calendário mensal deve começar no domingo da primeira semana do mês.');
assert.equal(Core.calendarShiftMonth('2026-01-31',1),'2026-02-28','Avançar mês deve limitar o dia ao último dia existente no mês de destino.');
assert.equal(Core.activeOn({from:'2026-12-01',active:true},'2026-12-01'),true,'Uma atribuição que começa no futuro deve ser reutilizada ao criar atividade nessa data.');
assert.equal(Core.activeOn({from:'2026-12-01',active:true},'2026-11-30'),false,'Uma atribuição futura não deve ser considerada ativa antes do início.');

assert.match(routineSource,/const calendarWeek=date=>[\s\S]{0,450}getDay\(\)/,'O cálculo da semana deve usar datas locais e semana iniciada no domingo.');
assert.match(routineSource,/const calendarMonthGrid=date=>[\s\S]{0,650}Array\.from\(\{length:42\}/,'O mês deve renderizar uma grade estável de seis semanas.');
assert.match(routineSource,/function calendarItemsOn\(date,ids\)[\s\S]{0,1000}const previews=Core\.generate\(D,date\)\.created\.filter/,'O calendário deve pré-visualizar atividades de qualquer data sem gravá-las antecipadamente.');
assert.doesNotMatch(routineSource,/const previews=date>=day\(\)\?Core\.generate/,'A prévia do calendário não deve ser limitada às datas atuais e futuras.');
const historicalPreviewDb={models:[{id:'m-hist',name:'Rotina histórica',activities:[{id:'a-hist',title:'Atividade histórica',recurrence:{type:'daily',startDate:'2026-01-01'},time:'08:00'}]}],assignments:[{id:'as-hist',modelId:'m-hist',executorId:'p-hist',from:'2026-01-01',active:true}],occurrences:{}};
const historicalPreviewBefore=JSON.stringify(historicalPreviewDb);
const historicalPreview=Core.generate(historicalPreviewDb,'2026-01-02');
assert.equal(historicalPreview.created.length,1,'Uma recorrência ativa deve aparecer como prévia em uma data passada sem ocorrência materializada.');
assert.equal(historicalPreview.created[0].date,'2026-01-02','A prévia histórica deve respeitar a data selecionada.');
assert.equal(JSON.stringify(historicalPreviewDb),historicalPreviewBefore,'Gerar prévia histórica não pode gravar nem alterar dados locais.');
assert.match(routineSource,/function calendarMarkup\(ids,canCreate\)[\s\S]{0,3000}aria-pressed/,'Os dias do calendário devem ter estado selecionado acessível.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,2800}card\(o\)[\s\S]{0,1000}Programada/,'O painel inferior deve exibir registros existentes e prévias de atividades futuras.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,1800}snapshot\?\.modelName\|\|'Rotina'/,'O painel do dia deve identificar o modelo de Rotina de cada atividade.');
assert.match(routineSource,/calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine,[\s\S]{0,400}canManageModels\(\)&&routineRole\(\)==='gerente'/,'A criação rápida no calendário deve ficar restrita à Gerência, que pode administrar modelos.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,1500}recurrence:\{type:'date',date,startDate:date\}/,'Nova atividade deve começar como pontual na data escolhida e permitir alterar a recorrência no editor.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,1800}source==='manual-extra'[\s\S]{0,700}V\.rtDraft\.activities\.push/,'Novas atividades devem reutilizar o modelo extra individual existente, evitando duplicar atribuições.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,900}Core\.activeOn\(a,date\)/,'A criação no calendário deve reutilizar a atribuição válida na data selecionada, não apenas na data de hoje.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'Ocorrências pendentes sem atribuição ativa, modelo atual ou atividade correspondente não devem reaparecer na lista diária.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,3000}calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine/,'O calendário deve incluir funcionários e administradores com Rotina própria no acesso total e respeitar Minha rotina/Equipe nos demais perfis.');
assert.match(routineSource,/V\.sh==='routine-calendar'[\s\S]{0,300}calendarSheet\(\)/,'O painel do calendário deve usar o gerenciador de janelas existente.');
assert.match(routineSource,/function calendarTouchEnd\(event\)[\s\S]{0,500}calendarShift\(end<start\?1:-1\)/,'O calendário deve aceitar deslize horizontal para navegar.');
assert.match(routineSource,/\.rt-calendar-day\{[\s\S]{0,500}min-height:58px/,'Os dias do calendário devem manter área de toque confortável.');
assert.match(routineSource,/\.rt-calendar-dot\.is-late\{background:var\(--no\)\}[\s\S]{0,160}\.is-pending\{background:var\(--pr\)\}[\s\S]{0,100}\.is-done\{background:var\(--ok\)\}/,'Os indicadores devem distinguir atrasadas, pendentes e concluídas por cor.');
assert.match(routineSource,/\.rt-calendar-sheet>\.sheet-body\{flex:1 1 auto!important;min-height:0;max-height:100%;overflow-y:auto/,'O calendário deve reservar o espaço restante da janela para uma área interna rolável, mesmo quando há muitas atividades.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,1800}<div class="sheet-body">[\s\S]{0,2000}<\/div><\/section>/,'O conteúdo do calendário deve usar exatamente a classe sheet-body que recebe a rolagem interna.');
assert.match(routineSource,/\.rt-calendar-sheet\{[^}]*display:flex;flex-direction:column/,'O calendário deve herdar o limite de altura e os pontos de expansão do gerenciador global.');
assert.match(routineSource,/\.rt-calendar-sheet-head\{position:sticky;top:0/,'O cabeçalho e o botão de fechar do calendário devem permanecer acessíveis durante a rolagem.');
assert.match(routineSource,/\.rt-details-sheet\{[^}]*overflow:hidden/,'A janela de detalhes deve deixar a rolagem para o corpo interno, sem competir com o gesto de arrastar.');
assert.match(routineSource,/\.rt-details-sheet>\.sheet-body\{[^}]*overflow-y:auto/,'Os detalhes devem continuar roláveis dentro do limite global da janela.');
assert.doesNotMatch(routineSource,/\.rt-details-sheet\{[^}]*max-height:calc\(100(?:dvh|svh)/,'A janela de detalhes não deve ultrapassar o limite global de aproximadamente metade da tela.');
assert.doesNotMatch(routineSource,/\.rt-details-sheet\{[^}]*--extra:0px/,'A janela de detalhes não deve zerar a expansão elástica controlada pelo gerenciador global.');
assert.match(indexSource,/\.sheet\{display:flex;flex-direction:column;box-sizing:border-box;height:auto;overflow:hidden;transition:max-height 320ms/,'Todas as janelas devem crescer conforme o conteúdo e limitar o excesso ao corpo rolável.');
assert.match(indexSource,/\.sheet-body\{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain/,'Todas as janelas devem rolar internamente quando atingirem o limite de altura.');
assert.match(indexSource,/max-height:calc\(48svh \+ var\(--extra\)\)/,'O limite global mobile deve considerar a área visível com as barras do navegador abertas, mantendo o conteúdo excedente rolável.');
assert.doesNotMatch(routineSource,/function toggleTeamPerson\(pid\)[\s\S]{0,1400}scrollIntoView/,'A expansão não deve forçar a rolagem da página nem provocar reposicionamento global.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,5000}expanded=String\(V\.rtExpandedPerson\|\|'\'\)===pid[\s\S]{0,500}aria-expanded/,'A renderização deve refletir o estado expandido em uma única pessoa e manter aria-expanded sincronizado.');
assert.ok(routineSource.includes("class=\"c rt-person-card\" id=\"rt-person-card-\'+e(pid)"),'Cada pessoa deve ter um alvo estável para revelar suas atividades após a expansão.');
assert.ok(routineSource.includes(String.raw`onclick="rtToggleTeamPerson(\'`)&&routineSource.includes(String.raw`+e(pid)+'\')"`),'A expansão da equipe deve usar o controlador que revela as atividades na tela.');
assert.doesNotMatch(routineSource,/calendarWeek[\s\S]{0,1000}toISOString/,'O calendário não deve converter datas locais usando toISOString.');
assert.match(routineSource,/function ensureRoutinePermission\(pid\)[\s\S]{0,350}includes\('r:rot'\)/,'A atribuição de atividades individuais deve garantir a permissão de Rotina ao funcionário.');
assert.match(routineSource,/function saveModel\(\)[\s\S]{0,3000}if\(target\)[\s\S]{0,300}source:'manual-extra'[\s\S]{0,250}ensureRoutinePermission\(target\)/,'Salvar uma atividade extra individual deve criar a atribuição e conceder r:rot antes de sincronizar.');
assert.match(routineSource,/function assign\(pid\)[\s\S]{0,1200}ensureRoutinePermission\(pid\)/,'A atribuição de um modelo também deve usar a mesma regra de permissão.');

assert.match(indexSource,/set rRot\(value\)\{rRot=value;const entry=TABS\.find\(item=>item\[0\]==='rot'\);if\(entry\)entry\[3\]=value;if\(EMPR\)EMPR\.rot=value\}/,'A substituição da tela Rotina deve atualizar o menu principal e a rota de funcionário.');
assert.match(indexSource,/set rRotEmp\(value\)\{rRotEmp=value;if\(EMPR\)EMPR\.rot=value\}/,'A tela de Rotina do funcionário deve apontar para o módulo nativo após sua inicialização.');
assert.match(routineSource,/bridge\.rRot=todayScreen;bridge\.rRotReg=modelPage;bridge\.rRotEmp=todayScreen/,'O módulo nativo deve registrar as três telas depois de carregar o núcleo.');
assert.match(indexSource,/function perfRoutineStats\([\s\S]{0,800}window\.SuperTudoRoutineCore[\s\S]{0,300}core\.performance\(rows\)/,'O painel de desempenho deve consumir o núcleo nativo da Rotina para calcular os resultados.');

assert.match(routineSource,/function visibleTeam\(\)\{const rootPerson=currentPerson\(\);if\(!rootPerson\|\|typeof teamOf!=='function'\)return\[\];const result=\[\],seen=new Set\(\[String\(rootPerson\.id\)\]\),queue=\[rootPerson\];while\(queue\.length\)/,'A equipe visível deve incluir os subordinados em todos os níveis, sem repetir pessoas nem entrar em ciclos.');
assert.match(routineSource,/function team\(\)\{return visibleTeam\(\);\}/,'A atribuição de modelos de Rotina deve considerar subordinados diretos e indiretos da equipe autorizada.');
assert.match(indexSource,/function allReportsOf\(rootPerson\)/,'O painel deve ter um percurso recursivo da equipe.');
assert.match(indexSource,/const visited=new Set\(/,'O percurso da equipe deve impedir ciclos e duplicidade.');
assert.match(indexSource,/for\(const child of teamOf\(current\)\)/,'O percurso da equipe deve incluir subordinados de todos os níveis.');
assert.match(indexSource,/function directLeadersOf\(target\)[\s\S]{0,500}candidate\.l===true[\s\S]{0,220}candidate\.lead\.some\(id=>String\(id\)===targetId\)/,'O funcionário deve identificar somente líderes diretos ativos no campo l e a partir dos vínculos de hierarquia.');
assert.match(indexSource,/leadersCards\(_0x4f1f99\)/,'O painel individual deve exibir a liderança em uma seção própria, separada dos subordinados.');

assert.match(routineSource,/permissions\.has\('r:eqp'\)&&visibleTeam\(\)\.some\(member=>String\(member\.id\)===String\(o\.executorId\)\)/,'Líderes com permissão de equipe podem marcar atividades dos subordinados visíveis.');
const syncRoutinePermissionSource=indexSource.slice(indexSource.indexOf('function syncCanWrite('),indexSource.indexOf('function syncQueueChanges('));
assert.match(syncRoutinePermissionSource,/module==='routineModels'\)return\['master','admin','gerente'\]\.includes\(role\)/,'Somente perfis administrativos podem sincronizar modelos de Rotina.');
assert.match(syncRoutinePermissionSource,/module==='routineAssignments'\)return\['master','admin','gerente'\]\.includes\(role\)\|\|\(role==='encarregado'&&permissions\.includes\('r:rot'\)&&permissions\.includes\('r:eqp'\)\)/,'Atribuições de Rotina exigem acesso administrativo ou perfil de liderança com as duas permissões necessárias.');
assert.match(syncRoutinePermissionSource,/if\(kind==='r:rot'\)return!\['master','admin','gerente'\]\.includes\(role\)&&\(permissions\.includes\('r:rot'\)\|\|\(Array\.isArray\(profile\.perm\)&&profile\.perm\.includes\('r:rot'\)\)\)/,'A fila deve manter Master, Admin e Gerência em leitura para ocorrências pessoais e aceitar funcionários/líderes autorizados.');
assert.doesNotMatch(routineSource,/!x\.adm&&x\.active!==false&&!x\.archivedAt/,'O painel de acesso total deve permitir exibir uma rotina atribuída ao próprio administrador.');


const completionSource=routineSource.slice(routineSource.indexOf('async function complete('),routineSource.indexOf('async function undoComplete('));
const undoCompletionSource=routineSource.slice(routineSource.indexOf('async function undoComplete('),routineSource.indexOf('async function toggleComplete('));
const dismissSource=routineSource.slice(routineSource.indexOf('async function dismiss('),routineSource.indexOf('function restoreOccurrence('));
assert.match(routineSource,/function restoreOccurrence\(occurrence,previous\)[\s\S]{0,350}Object\.assign\(occurrence,previous\)/,'Falhas ao salvar uma ocorrência devem restaurar todos os campos anteriores e remover campos parciais.');
assert.match(completionSource,/const previous=\{\.\.\.o\};let savedPhoto=null/,'A conclusão deve guardar o estado anterior antes de alterar a ocorrência.');
assert.match(completionSource,/Object\.assign\(o,\{status:'done',madeAt:Date\.now\(\),madeBy:mid\|\|'unknown',madeByName:/,'A conclusão em nome de um repositor deve registrar quem marcou sem trocar o executor original da ocorrência.');
assert.doesNotMatch(completionSource,/executorId\s*:/,'A conclusão por um superior não pode transferir a atividade para o usuário que marcou; ela continua pertencendo ao executor atribuído.');
assert.ok(completionSource.indexOf('if(!save())')<completionSource.indexOf("refreshTaskRow(id,'is-completing')"),'A interface só pode mostrar a conclusão depois da confirmação de gravação local.');
assert.match(completionSource,/if\(!save\(\)\)\{[\s\S]{0,180}restoreOccurrence\(o,previous\)/,'Se a gravação local falhar, a conclusão deve voltar ao estado anterior.');
assert.match(completionSource,/if\(savedPhoto\)try\{await deletePhoto\(savedPhoto\.id,savedPhoto\.path\)/,'A foto enviada deve ser limpa se a conclusão não puder ser salva localmente.');
assert.ok(undoCompletionSource.indexOf('if(!save())')<undoCompletionSource.indexOf('await forgetLocalPhoto(photoId)')&&!undoCompletionSource.includes('deletePhoto('), 'Ao desmarcar, a cópia local só pode ser removida depois da gravação e o arquivo remoto deve ser preservado.');
assert.match(undoCompletionSource,/if\(!save\(\)\)\{restoreOccurrence\(o,previous\);return;\}/,'Se a desmarcação não puder ser salva, a conclusão e a foto devem permanecer associadas.');
assert.match(dismissSource,/if\(!save\(\)\)\{restoreOccurrence\(o,previous\);return;\}/,'Dispensar uma atividade também deve restaurar o estado anterior se a gravação local falhar.');
assert.match(routineSource,/async function endAssignment\(id\)[\s\S]{0,450}previous=\{\.\.\.a\}[\s\S]{0,900}if\(error\?\.localPersistFailed\)\{Object\.assign\(a,previous\);save\(\);\}/,'Qualquer falha local antes da confirmação deve restaurar e persistir o estado anterior da atribuição.');
assert.match(indexSource,/if\(!save\(\)\)\{restoreQueue\(\);const error=new Error\('Não foi possível salvar a alteração neste aparelho\.'\);error\.localPersistFailed=true;throw error;\}/,'A persistência deve restaurar a fila anterior e identificar falha local para permitir rollback seguro da atribuição.');

const saveModelRollbackSource=routineSource.slice(routineSource.indexOf('function saveModel('),routineSource.indexOf('function archiveModel('));
assert.match(saveModelRollbackSource,/const before=\{models:clone\(D\.models\),assignments:clone\(D\.assignments\),occurrences:clone\(D\.occurrences\),sectorHierarchy:/,'Salvar uma atividade individual deve guardar o estado anterior de modelos, atribuições, ocorrências e setores.');
assert.match(saveModelRollbackSource,/if\(!save\(\)\)throw new Error/,'A tela de atividade individual só pode fechar depois de confirmar a gravação local.');
assert.match(saveModelRollbackSource,/S\.routineModels=before\.models;[\s\S]{0,220}S\.routineAssignments=before\.assignments;[\s\S]{0,220}S\.routineOccurrences=before\.occurrences/,'Falha ao salvar uma atividade individual deve restaurar modelos, atribuições e ocorrências.');
assert.ok(saveModelRollbackSource.indexOf('if(!save())')<saveModelRollbackSource.indexOf('V.rtDraft=null'),'O rascunho individual deve permanecer aberto até o salvamento local ser confirmado.');

assert.match(routineSource,/function canSee\(id\)\{if\(canManageModels\(\)\)return true;if\(typeof isFullAccess==='function'&&isFullAccess\(\)\)return true/,'Perfis de acesso total devem continuar visualizando a equipe mesmo sem permissão para marcar ocorrências pessoais.');


const routineRoleSource=routineSource.slice(routineSource.indexOf('function routineRole()'),routineSource.indexOf('function currentPerson()'));
assert.match(routineRoleSource,/function canManageModels\(\)\{return\['master','admin','gerente'\]\.includes\(routineRole\(\)\);\}/,'Somente Master, Admin e Gerência podem criar ou editar modelos.');
assert.match(routineRoleSource,/role==='encarregado'&&permissions\.has\('r:rot'\)&&permissions\.has\('r:eqp'/,'Encarregados precisam de r:rot e r:eqp para atribuir modelos à própria equipe.');
assert.match(routineRoleSource,/team\(\)\.some\(member=>String\(member\.id\)===String\(pid\)\)/,'A atribuição de encarregados deve ficar limitada aos subordinados diretos, como exige a política do servidor.');
assert.match(routineSource,/function modelPage\(\)[\s\S]{0,1600}canEdit\?'<div class="row"><button class="bt g" onclick="V\.rotChecklistHub=true;R\(\)">/,'A tela de modelos só deve exibir ações administrativas para quem pode editar modelos.');
assert.match(routineSource,/function personSection\(p\)[\s\S]{0,1700}canAssign\?'<div class="u-mt8"><label>Modelo de rotina/,'A atribuição e remoção devem aparecer no cadastro somente para quem pode atribuir àquela pessoa.');
assert.match(routineSource,/function newModel\(\)\{if\(!canManageModels\(\)\)/,'A criação de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function editModel\(id\)\{if\(!canManageModels\(\)\)/,'A edição de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function duplicateModel\(id\)\{if\(!canManageModels\(\)\)/,'A duplicação de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function saveModel\(\)\{\s*if\(!canManageModels\(\)\)/,'O salvamento de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/async function archiveModel\(id\)[\s\S]{0,1200}const before=\{models:clone\(D\.models\),assignments:clone\(D\.assignments\)\}[\s\S]{0,700}if\(!save\(\)\)\{[\s\S]{0,220}S\.routineModels=before\.models;[\s\S]{0,160}S\.routineAssignments=before\.assignments/,'Arquivar um modelo deve restaurar modelo e atribuições se a gravação local falhar.');
assert.match(routineSource,/function archiveModel\(id\)\{\s*if\(!canManageModels\(\)\)/,'O arquivamento de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/async function endAssignment\(id\)[\s\S]{0,250}!canAssignModels\(a\.executorId\)/,'O encerramento de atribuições deve validar o acesso à pessoa responsável.');
assert.match(routineSource,/if\(!model\)\{\s*if\(!canManageModels\(\)\)/,'Encarregados só podem atribuir checklists que já tenham um modelo criado pela gestão.');


assert.match(routineSource,/async function undoComplete\(id\)[\s\S]{0,900}forgetLocalPhoto\(photoId\)[\s\S]{0,250}if\(!refreshTaskRow/,'Desfazer uma conclusão deve remover apenas a cópia local da foto, preservando o arquivo remoto até a atualização ser confirmada.');

const undoCompleteSource=routineSource.slice(routineSource.indexOf('async function undoComplete'),routineSource.indexOf('async function toggleComplete'));
assert.ok(undoCompleteSource.includes('forgetLocalPhoto(photoId)')&&!undoCompleteSource.includes('deletePhoto('),'Desfazer uma conclusão não pode excluir a foto remota antes da confirmação da sincronização.');
assert.ok(
  routinePhotoPathValidationSource.includes("p_record_id ~ '^[A-Za-z0-9._-]+[|][A-Za-z0-9._-]+[|][0-9]{4}-[0-9]{2}-[0-9]{2}$'")
  && routinePhotoPathValidationSource.includes("split_part(p_record_id, '|', 3)")
  && routinePhotoPathValidationSource.includes("substring(split_part(p_record_id, '|', 3), 9, 2)::int"),
  'O caminho da foto deve conter três partes não vazias, ID de atividade e data de calendário válida.'
);
assert.ok(routinePhotoPolicySource.includes('drop policy if exists rotinas_evidencias_select_routine_access on storage.objects;') && routinePhotoPolicySource.includes('create policy rotinas_evidencias_select_routine_access'),'As políticas antigas devem ser substituídas por políticas restritas à Rotina.');
assert.match(indexSource,/const baseMax=maxHeightFor\(sheet,false\),expandedMax=maxHeightFor\(sheet,true\)/,'Puxar a alça para cima deve expandir a janela até perto do topo.');
assert.match(indexSource,/sheet\.classList\.toggle\('st-sheet-expanded',to>\(baseMax\+expandedMax\)\/2\)/,'A janela deve manter o ponto de parada expandido ou parcial após a mola.');
assert.match(indexSource,/\.sheet\.st-sheet-expanded\{max-height:calc\(88vh \+ var\(--extra\)\)!important;max-height:calc\(88svh \+ var\(--extra\)\)!important/,'Janelas expandidas devem preservar espaço para rolagem interna quase até o topo.');
assert.match(routineSource,/function installRoutineStyles[\s\S]{0,9000}rt-task-check[\s\S]{0,5000}rt-paper-strike[\s\S]{0,9000}rt-details-sheet/,'A lista deve ter ondas no checkbox e risco animado na legenda.');
assert.match(routineSource,/function refreshTaskRow\(id,motion\)[\s\S]{0,900}row\.outerHTML=card\(o\)/,'Marcar e desmarcar devem atualizar somente a linha da atividade, sem redesenhar a tela inteira.');
assert.match(routineSource,/function refreshRoutineIndicators\(\)[\s\S]{0,5000}Core\.progress\(items\)/,'A conclusão local deve recalcular o progresso com o mesmo núcleo de cálculo da tela.');
assert.match(routineSource,/rt-day-progress-value[\s\S]{0,500}rt-day-progress-count[\s\S]{0,500}rt-day-progress-ring/,'A tela deve expor os alvos do percentual, contagem e anel de progresso.');
assert.match(routineSource,/calendarDotMarkup\(dayNode\.dataset\.date,calendarIds\)/,'Os pontos do calendário devem acompanhar a marcação sem redesenhar a tela.');
assert.match(routineSource,/function refreshTaskRow\(id,motion\)[\s\S]{0,1300}refreshRoutineIndicators\(\)/,'A atualização parcial da atividade deve recalcular os indicadores sem exigir recarregar a página.');
assert.match(routineSource,/data-date="'\+date\+'"/,'Cada dia do calendário deve expor sua data para atualizar os indicadores sem redesenhar a tela.');
assert.match(routineSource,/id="rt-day-progress-value"[\s\S]{0,500}id="rt-day-progress-count"[\s\S]{0,500}id="rt-day-progress-ring"/,'O progresso do dia deve possuir alvos estáveis para atualização imediata.');
assert.match(routineSource,/rt-paper-strike 2s/,'O risco da atividade concluída deve ser desenhado em aproximadamente dois segundos.');
assert.match(routineSource,/text-decoration-line:line-through;text-decoration-color:transparent;text-decoration-thickness:2px;text-decoration-skip-ink:none/,'O risco deve acompanhar todas as linhas do título, inclusive quando a atividade quebra em duas ou mais linhas.');
assert.doesNotMatch(routineSource,/rt-task-copy b::after/,'O risco não deve usar um pseudo-elemento de largura fixa que corte títulos em múltiplas linhas.');
assert.match(routineSource,/rt-check-wave \.95s ease-out 2/,'Marcar deve emitir ondas suaves no checkbox.');
assert.match(routineSource,/rt-uncheck-wave \.72s ease-out/,'Desmarcar deve emitir uma onda verde de saída.');
assert.match(routineSource,/if\(!refreshTaskRow\(id,'is-completing'\)\)R\(\)/,'A conclusão não deve chamar o render geral quando a linha está visível.');
assert.match(routineSource,/if\(!refreshTaskRow\(id,'is-unchecking'\)\)R\(\)/,'A desmarcação não deve chamar o render geral quando a linha está visível.');
assert.doesNotMatch(routineSource,/Marcar como feita/,'O botão antigo de marcar como feita deve ser removido da lista.');

assert.match(routineSource,/function modelPage\(\)[\s\S]{0,700}V\.rotChecklistHub=true;R\(\)[\s\S]{0,100}Modelos de checklist/,'A tela de modelos precisa manter o acesso aos modelos de checklist.');
assert.ok(indexSource.includes("if(!syncPersist())throw new Error(syncLastError||'Não foi possível persistir os dados recebidos da nuvem.');syncBaseline=syncRows(S);syncReady=!0x0;window.__ST_CLOUD_SYNC_READY__=true;window.dispatchEvent(new Event('st:cloud-sync-ready'));"),'A sincronização só deve liberar a Rotina depois de persistir o snapshot recebido da nuvem.');
assert.doesNotMatch(indexSource,/migrateCronogramaModelsToChecklists/,'A hidratação da nuvem não deve executar conversões do módulo Cronograma.');
assert.match(indexSource,/window\.__ST_CLOUD_SYNC_READY__=true;window\.dispatchEvent\(new Event\('st:cloud-sync-ready'\)\)/,'A conclusão da sincronização deve ficar registrada para scripts carregados depois.');
assert.match(routineSource,/function refreshRoutineAfterCloudSync\(\)[\s\S]*?if\(changed&&V\.tab==='rot'&&!editing&&typeof R==='function'\)R\(\);/,'A sincronização só pode redesenhar a Rotina quando seus dados mudarem, a aba estiver aberta e nenhuma edição estiver em andamento.');
assert.match(routineSource,/const editing=!!V\.rtDraft\|\|!!V\.ce\|\|!!V\.sh\|\|!!\(field&&field\.matches&&field\.matches\('input,textarea,select,\[contenteditable="true"\]'\)\)/,'Atualizações recebidas não podem substituir a tela durante a edição de modelos, checklists ou campos ativos.');
assert.match(routineSource,/if\(root\.__ST_CLOUD_SYNC_READY__\)refreshRoutineAfterCloudSync\(\);/,'A migração deve executar mesmo se a hidratação terminar antes de routine.js carregar, sem redesenhar telas sem necessidade.');
assert.match(indexSource,/get rRotChecklistHub\(\)\{return rRotChecklistHub\}/,'O bridge deve expor a tela de modelos de checklist sem expor a migração antiga de Cronograma.');
assert.match(indexSource,/function rRotChecklistHub\(\)\{if\(V\.ce\)return rCe\(\);return/,'Ao editar um modelo, a tela de modelos deve encaminhar para o editor selecionado em vez de reapresentar a lista.');
console.log('PASS - integração da conversão de cronogramas com a tela de modelos de checklist.');

assert.match(routineSource,/function activityHtml\(a,i\)[\s\S]{0,3000}Pickers\.campoDias/,'O editor deve usar a grade global de dias da semana.');
assert.match(routineSource,/function readDraft\(\)[\s\S]{0,1800}g\('days'\)\?\.dataset\.valor[\s\S]{0,1400}recurrence,time:/,'O editor deve preservar o tipo de recorrência selecionado.');
assert.match(routineSource,/data-repeat-mode/);
assert.match(routineSource,/data-repeat-end-mode/);
assert.doesNotMatch(routineSource,/id="rt-profile"|id="rt-sector"|id="rt-tol-|Tolerância \(minutos\)|type="time"|name="rt-weekday-/,'O editor não deve manter campos antigos nem controles nativos de hora ou dias.');
assert.match(routineSource,/Pickers\.campoHora/,'Horário deve usar o seletor global.');
assert.match(routineSource,/Pickers\.segmentado/,'Foto deve usar controle segmentado.');
assert.match(routineSource,/Pickers\.interruptor/,'Atividade obrigatória deve usar switch.');
assert.match(routineSource,/Pickers\.campoEscolha/,'Função deve usar seletor customizado.');
assert.doesNotMatch(routineSource,/d\.profile=|d\.sector=|tolerance:/,'Novos modelos e atividades não devem salvar perfil, setor ou tolerância.');

assert.match(routineSource,/const supervisor=id=>\(S\.team\|\|\[\]\)\.find\(p=>\(p\.lead\|\|\[\]\)\.map\(String\)\.includes\(String\(id\)\)\)/,'A liderança responsável pela rotina deve vir exclusivamente da relação líder/subordinado cadastrada em Dados.');
assert.match(routineSource,/const supervisors=id=>\(S\.team\|\|\[\]\)\.filter\(p=>\(Array\.isArray\(p\.lead\)\?p\.lead:\[\]\)\.map\(String\)\.includes\(String\(id\)\)\)/,'Uma pessoa pode ter mais de um responsável direto, mantendo a relação líder/subordinado cadastrada em Dados.');
assert.match(routineSource,/function personSection\(p\)[\s\S]{0,1800}Responsável\(is\) direto\(s\) definido\(s\) em Dados/,'O cadastro de Rotinas deve informar todos os responsáveis diretos definidos em Dados, sem permitir escolher outro.');
assert.doesNotMatch(routineSource,/rt-leader-|Encarregado<select|verifierId/,'Rotinas não deve manter um segundo campo de encarregado/verificador.');
assert.match(routineSource,/function canSee\(id\)\{[^}]*visibleTeam\(\)/,'A liderança deve acessar as rotinas dos subordinados pela equipe cadastrada em Dados.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,500}teamIds=master\?[\s\S]{0,160}:visibleTeam\(\)\.map/,'A aba Equipe da Rotina deve listar os subordinados da liderança cadastrada em Dados.');
assert.match(routineSource,/teamIds=master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)/,'A visão de acesso total deve acompanhar todos os funcionários ativos, inclusive administradores com Rotina própria.');
assert.match(routineSource,/const valid=from<=to,teamIds=\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)/,'O histórico de desempenho de acesso total deve incluir todos os funcionários ativos, inclusive administradores com Rotina própria.');
assert.match(routineSource,/function calendarItemsOn\(date,ids\)[\s\S]{0,700}return assignment\?Core\.activeOn\(assignment,o\.date\):o\.status==='done'\|\|o\.status==='dismissed'/,'O calendário deve ocultar ocorrências pendentes órfãs e preservar as concluídas/dispensadas.');
assert.match(routineSource,/calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine/,'O calendário de acesso total deve incluir funcionários ativos e administradores que tenham Rotina própria.');
assert.doesNotMatch(routineSource,/function calendarSheet\(\)[\s\S]{0,500}generateDay\(date\)/,'A renderização da janela do calendário não deve disparar gravações de ocorrências; deve usar a prévia não mutável de calendarItemsOn.');
}
{
const teamToggleSource=routineSource.slice(routineSource.indexOf('function toggleTeamPerson(pid)'),routineSource.indexOf('function todayScreen()'));
assert.ok(teamToggleSource.includes("V.rtExpandedPerson=String(V.rtExpandedPerson||'')===key?'':key")&&teamToggleSource.includes('R();')&&!teamToggleSource.includes('current.appendChild')&&!teamToggleSource.includes('querySelectorAll'),'A expansão deve ser renderizada a partir do estado, manter uma pessoa aberta por vez e sobreviver a novas renderizações.');
assert.ok(routineSource.includes('class="rt-person-progress">\'+completed+\'/\'+total'),'O resumo compacto deve mostrar atividades concluídas sobre o total previsto.');
assert.match(routineSource,/\.rt-task-status\.is-done\{color:var\(--tx\)\}/,'O status das atividades concluídas deve usar texto branco/neutro, não verde.');



const assignment={id:'assign-1',modelId:'model-1',executorId:'person-1',verifierId:'leader-1',from:'2026-11-22',active:true};
const activity={id:'activity-1',title:'Conferir setor',mandatory:true,photo:'required',time:'08:15',recurrence:{type:'weekly',days:[1,2,3,4,5]}};
const model={id:'model-1',name:'Rotina do repositor',activities:[activity]};
const date=new Date(2026,10,23,8,15);
const day=Core.localDate(date);

assert.equal(day,'2026-11-23','Data deve usar o calendário local.');
assert.equal(Core.occurs({type:'weekly',days:[1]},'2026-11-23'),true,'Recorrência semanal deve usar segunda-feira como 1.');
assert.equal(Core.occurs({type:'monthly',days:[31]},'2026-01-31'),true,'Recorrência mensal deve aceitar o dia 31.');
assert.equal(Core.occurs({type:'date',date:'2026-11-23'},'2026-11-23'),true,'Data específica deve coincidir.');
assert.equal(Core.occurs({type:'date',date:'2026-11-22'},'2026-11-23'),false);
assert.equal(Core.occurs({type:'dates',dates:['2026-11-23','2026-11-25']},'2026-11-25'),true);
assert.equal(Core.occurs({type:'dates',dates:['2026-11-23','2026-11-25']},'2026-11-24'),false);
const limited={type:'weekly',days:[1,3],startDate:'2026-11-23',count:2};
assert.equal(Core.occurs(limited,'2026-11-23'),true);
assert.equal(Core.occurs(limited,'2026-11-25'),true);
assert.equal(Core.occurs(limited,'2026-11-30'),false);
assert.equal(Core.occurs({type:'daily',startDate:'2026-11-23',endDate:'2026-11-24'},'2026-11-25'),false);

const db={models:[model],assignments:[assignment],occurrences:{}};
const first=Core.generate(db,day, date.getTime());
assert.equal(first.created.length,1,'Primeira geração cria uma ocorrência.');
assert.equal(first.created[0].id,'assign-1|activity-1|2026-11-23','ID determinístico assignment|activity|date.');
assert.equal(Object.hasOwn(first.created[0],'verifierId'),false,'Novas ocorrências não devem carregar um encarregado paralelo; a liderança vem do cadastro do funcionário.');
db.occurrences[first.created[0].id]=first.created[0];
const second=Core.generate(db,day,date.getTime());
assert.equal(second.created.length,0,'Reabrir não duplica ocorrência.');
assert.equal(second.updated.length,0,'Snapshot igual não gera atualização.');
assert.equal(Core.state(first.created[0],new Date(2026,10,23,8,15)),'pending','No horário previsto a atividade permanece no prazo, sem tolerância.');
assert.equal(Core.state(first.created[0],new Date(2026,10,23,8,16)),'overdue','Um minuto após o horário previsto a atividade fica atrasada, sem tolerância.');
assert.equal(Object.hasOwn(first.created[0].snapshot,'tolerance'),false,'Novas ocorrências não devem carregar tolerância.');

const changed={...model,activities:[{...activity,title:'Título atualizado'}]};
const pendingUpdate=Core.generate({models:[changed],assignments:[assignment],occurrences:db.occurrences},day,date.getTime());
assert.equal(pendingUpdate.updated.length,1,'Ocorrência futura pendente recebe snapshot novo.');
assert.equal(pendingUpdate.updated[0].snapshot.title,'Título atualizado');

const completed={...first.created[0],status:'done',madeAt:date.getTime()};
const immutable=Core.generate({models:[changed],assignments:[assignment],occurrences:{[completed.id]:completed}},day,date.getTime());
assert.equal(immutable.updated.length,0,'Ocorrência concluída permanece imutável.');
assert.equal(completed.snapshot.title,'Conferir setor');

assert.equal(Core.activeOn({...assignment,until:'2026-11-22'},'2026-11-23'),false,'Atribuição encerrada não gera no dia seguinte.');
assert.equal(Core.activeOn(assignment,'2026-11-23'),true);
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-25'},[{id:'ended',active:false,from:'2026-10-01',until:'2026-11-25'}]),true,'Relatório deve preservar ocorrências até a data final da atribuição encerrada.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26'},[{id:'ended',active:false,from:'2026-10-01',until:'2026-11-25'}]),false,'Relatório não pode contar ocorrências posteriores ao encerramento.');
assert.equal(Core.assignmentValidOn({assignmentId:'active',date:'2026-11-26'},[{id:'active',active:true,from:'2026-11-26'}]),true,'Relatório deve contar ocorrências da atribuição ativa.');

const performanceRows=[
 {status:'done',snapshot:{mandatory:true}},
 {status:'pending',snapshot:{mandatory:true}},
 {status:'done',snapshot:{mandatory:false}},
 {status:'dismissed',snapshot:{mandatory:true}},
 {status:'done',snapshot:{mandatory:true}}
];
assert.deepEqual(Core.progress(performanceRows),{done:2,total:3,pct:67},'O desempenho deve contar somente atividades obrigatórias não dispensadas, incluindo conclusão automática ou manual como uma única conclusão.');
assert.deepEqual(Core.progress([{status:'done',snapshot:{mandatory:false}}]),{done:0,total:0,pct:null},'Sem atividades obrigatórias, a porcentagem deve ser indisponível e não 0%.');
const performanceNow=new Date(2026,10,26,12,0,0);
const detailedPerformanceRows=[
 {status:'done',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},
 {status:'pending',date:'2026-11-25',snapshot:{mandatory:true,time:'08:00'}},
 {status:'pending',date:'2026-11-26',snapshot:{mandatory:true,time:'10:00'}},
 {status:'pending',date:'2026-11-26',snapshot:{mandatory:true,time:'14:00'}},
 {status:'pending',date:'2026-11-27',snapshot:{mandatory:true,time:'08:00'}},
 {status:'dismissed',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},
 {status:'done',date:'2026-11-26',snapshot:{mandatory:false,time:'08:00'}}
];
assert.deepEqual(Core.performance(detailedPerformanceRows,performanceNow),{done:1,overdue:2,pending:2,dismissed:1,total:5,scheduled:6,pct:20},'O painel deve separar concluídas, atrasadas, pendentes e dispensadas; dispensadas e opcionais não entram no percentual.');
assert.deepEqual(Core.performance([{status:'dismissed',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},{status:'done',date:'2026-11-26',snapshot:{mandatory:false,time:'08:00'}}],performanceNow),{done:0,overdue:0,pending:0,dismissed:1,total:0,scheduled:1,pct:null},'Período só com dispensadas/ opcionais deve ter percentual indisponível.');
assert.equal(Core.assignmentValidOn({assignmentId:'missing',date:'2026-11-25'},[]),true,'Ocorrências históricas devem continuar válidas para relatório mesmo se a atribuição não estiver mais presente.');
assert.equal(Core.assignmentValidOn({assignmentId:'closed',date:'2026-11-25'},[{id:'closed',from:'2026-11-01',until:'2026-11-24',active:false}]),false,'Ocorrências posteriores ao encerramento da atribuição não podem entrar no relatório.');
assert.equal(Core.assignmentValidOn({assignmentId:'closed',date:'2026-11-24'},[{id:'closed',from:'2026-11-01',until:'2026-11-24',active:false}]),true,'O histórico até a data de encerramento da atribuição deve permanecer válido.');
assert.match(indexSource,/const assignmentValid=occurrence=>[\s\S]{0,650}core\.assignmentValidOn\(occurrence,assignments\)/,'O Desempenho deve aplicar a mesma regra de validade histórica da Rotina.');
assert.match(indexSource,/períodos maiores consideram somente ocorrências efetivamente registradas[\s\S]{0,100}Ausência de registros não significa desempenho zero/,'Relatórios longos devem explicar a cobertura limitada sem transformar falta de histórico em desempenho zero.');
const historicalDb={models:[{id:'m1',activities:[{id:'a1',title:'Diária',recurrence:{type:'daily'},mandatory:true}]}],assignments:[{id:'as1',modelId:'m1',executorId:'p1',active:true,from:'2026-10-01'}],occurrences:{}};
const oldDay=Core.generate(historicalDb,'2026-11-25');
assert.equal(oldDay.created.length,1,'A geração deve criar ocorrência para dia anterior ainda dentro da janela histórica.');
const completedId=oldDay.created[0].id;historicalDb.occurrences[completedId]={...oldDay.created[0],status:'done',snapshot:{...oldDay.created[0].snapshot,title:'Snapshot histórico original'}};
const rerunOldDay=Core.generate(historicalDb,'2026-11-25');
assert.equal(rerunOldDay.created.length,0,'A geração repetida não pode duplicar ocorrência histórica.');
assert.equal(rerunOldDay.updated.length,0,'A geração histórica não pode alterar snapshot de ocorrência já existente.');
assert.equal(historicalDb.occurrences[completedId].snapshot.title,'Snapshot histórico original','O histórico concluído deve permanecer imutável.');
const endedAssignmentDb={models:historicalDb.models,assignments:[{id:'ended',modelId:'m1',executorId:'p1',active:false,from:'2026-10-01',until:'2026-11-25'}],occurrences:{}};
assert.equal(Core.generate(endedAssignmentDb,'2026-11-25').created.length,1,'Atribuição encerrada deve manter geração histórica até a data final.');
assert.equal(Core.generate(endedAssignmentDb,'2026-11-26').created.length,0,'Atribuição encerrada não pode gerar ocorrências após a data final.');


assert.deepEqual(Core.progress([{status:'done',snapshot:{mandatory:true,viaSystem:true}},{status:'done',snapshot:{mandatory:true}}]),{done:2,total:2,pct:100},'Conclusões automáticas e manuais contam uma vez por ocorrência.');
assert.match(routineSource,/const progress=items=>\{[\s\S]{0,500}o\.snapshot\?\.mandatory!==false[\s\S]{0,250}status==='done'/,'O cálculo deve centralizar a regra de obrigatoriedade e conclusão.');
assert.match(routineSource,/overall=Core\.progress\(items\)/,'O indicador geral deve usar o mesmo cálculo padronizado.');
assert.match(routineSource,/personProgress=Core\.progress\(rows\)/,'O indicador por funcionário deve usar o mesmo cálculo padronizado.');
assert.match(routineSource,/personProgress\.pct==null\?'—':progress\+'%'/,'Sem atividades obrigatórias, o cartão da pessoa deve mostrar traço em vez de 0%.');
assert.match(routineSource,/overall\.total\+' obrigatórias concluídas/,'O total exibido deve informar que a porcentagem considera atividades obrigatórias.');

assert.equal(Core.dateValue('2026-11-23'),'2026-11-23','Data sem horário deve preservar o dia do calendário.');
assert.equal(Core.dateValue('23/11/2026'),'2026-11-23','Data brasileira deve ser normalizada.');
const instant='2026-11-23T01:30:00Z';
assert.equal(Core.dateValue(instant),Core.localDate(new Date(instant)),'Timestamp ISO deve ser convertido para o dia local.');
assert.equal(Core.dateValue('data-inválida'),'','Data inválida não pode gerar ocorrência.');

assert.equal(Core.state(first.created[0],new Date(2026,10,24,0,1)),'overdue','Ocorrência do dia anterior fica atrasada após a virada local.');
assert.equal(Core.state(first.created[0],new Date(2026,10,22,23,59)),'pending','Ocorrência futura não fica atrasada antes do dia.');


const individualAssignmentDb={models:[{id:'model-individual',name:'Rotina individual',activities:[{id:'activity-individual',title:'Conferir setor',recurrence:{type:'date',date:'2026-11-30'},time:'08:00'}]}],assignments:[],occurrences:{}};
assert.equal(Core.generate(individualAssignmentDb,'2026-11-30').created.length,0,'Sem atribuição, a atividade individual não pode ser gerada para nenhum funcionário.');
individualAssignmentDb.assignments.push({id:'assignment-individual',modelId:'model-individual',executorId:'employee-1',from:'2026-11-30',until:null,active:true});
const individualOccurrences=Core.generate(individualAssignmentDb,'2026-11-30').created;
assert.equal(individualOccurrences.length,1,'Após atribuir o modelo, a atividade individual deve ser gerada imediatamente.');
assert.equal(individualOccurrences[0].executorId,'employee-1','A ocorrência deve pertencer exclusivamente ao funcionário selecionado.');
const saveModelStart=routineSource.indexOf('function saveModel()');
const saveModelEnd=routineSource.indexOf('function archiveModel(',saveModelStart);
const saveModelSource=routineSource.slice(saveModelStart,saveModelEnd);
assert.ok(saveModelSource.indexOf('db().assignments.push')<saveModelSource.indexOf('refreshPending(m)'),'A atribuição individual deve existir antes da atualização das ocorrências pendentes.');
assert.ok(saveModelSource.indexOf('refreshPending(m)')<saveModelSource.indexOf('generateDay(day(),false)'),'Salvar atividade individual deve atualizar pendências e gerar ocorrências antes da persistência.');
assert.match(routineSource,/function refreshPending\(m\)\{[^}]*o\.status!=='pending'\|\|o\.date<day\(\)/,'Ao remover uma atividade, até ocorrências já vencidas do dia devem ser canceladas, sem deixar cópias antigas visíveis.');
assert.doesNotMatch(routineSource,/function refreshPending\(m\)\{[^}]*Core\.state\(o\)!=='pending'/,'A reconciliação não pode ignorar ocorrências vencidas ao editar o modelo.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'A lista diária deve validar atribuição, modelo e atividade atual antes de exibir uma ocorrência.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,3200}e\(who\(pid\)\?\.n\|\|who\(pid\)\?\.name\|\|'Pessoa não identificada'\)/,'A lista da equipe deve identificar cada grupo pelo nome do executor da ocorrência, não pelo nome do líder.');
assert.match(routineSource,/tab==='team'\?'Progresso da equipe':'Progresso da minha rotina'/,'O resumo diário deve deixar explícito quando o total se refere à equipe e não à rotina própria.');
assert.ok(saveModelSource.includes('generateDay(day(),false)'),'Salvar uma atividade individual deve gerar a ocorrência do dia sem disparar uma gravação intermediária.');
const assignStart=routineSource.indexOf('function assign(pid)');
const assignEnd=routineSource.indexOf('function extra(pid)',assignStart);
const assignSource=routineSource.slice(assignStart,assignEnd);
assert.ok(assignSource.includes('persistRoutineAssignmentChange(pid,D=>{D.assignments.push')&&assignSource.indexOf('D.assignments.push')<assignSource.indexOf('generateDay(day(),false)'),'A atribuição de modelo no cadastro deve gerar as atividades antes de confirmar a persistência com rollback.');


const editorStart=routineSource.indexOf('function editorSheet()');
const editorEnd=routineSource.indexOf('function ',editorStart+20);
const editorSource=routineSource.slice(editorStart,editorEnd);
const activityEditorStart=routineSource.indexOf('function activityHtml(a,i)');
const activityEditorEnd=routineSource.indexOf('function ',activityEditorStart+20);
const activityEditorSource=routineSource.slice(activityEditorStart,activityEditorEnd);
assert.match(activityEditorSource,/<details class="rt-activity-accordion"/,'As atividades do editor devem ser blocos expansíveis sem criar cartões/janelas aninhados.');
assert.doesNotMatch(activityEditorSource,/<details class="[^"]*\bc\b[^"]*rt-activity-accordion/,'O acordeão não deve herdar a classe de cartão que cria aparência de janela dentro da janela.');
assert.match(editorSource,/<section class="sheet" data-sheet>[\s\S]*?d\.activities\.map\(activityHtml\)/,'O editor deve manter uma única janela principal que contém os blocos de atividade.');
assert.match(activityEditorSource,/Salvar atividade/,'Cada atividade deve ter uma ação própria para concluir sua edição.');
assert.match(editorSource,/Toque em uma atividade para editar/,'O editor deve explicar o fluxo de edição individual e salvamento final.');
assert.match(routineSource,/function activityToggle\(el\)[\s\S]{0,550}querySelectorAll\('\.rt-activity-accordion\[open\]'\)/,'Abrir uma atividade deve fechar automaticamente as outras.');
assert.match(routineSource,/function activityToggle\(el\)[\s\S]{0,500}else if\(Number\(V\.rtExpandedActivity\)===index\)\{V\.rtExpandedActivity=-1;\}/,'Fechar uma atividade manualmente deve limpar o estado expandido.');
assert.match(routineSource,/function saveActivity\(index\)\{[\s\S]{0,850}card\.open=false;if\(next\)\{next\.open=true;V\.rtExpandedActivity=index\+1;\}else\{V\.rtExpandedActivity=-1;\}updateActivityHeaders\(\);\}/,'Salvar uma atividade deve recolher o bloco atual e abrir o próximo sem recriar a janela; a última deve apenas recolher.');
assert.doesNotMatch(routineSource,/function saveActivity\(index\)\{[^}]*renderEditorPreservingScroll|function saveActivity\(index\)\{[^}]*rMenu\(/,'Salvar uma atividade não pode reconstruir a janela principal.');
assert.match(routineSource,/function updateActivityHeaders\(\)[\s\S]{0,350}Editando[\s\S]{0,250}Editar/,'Os rótulos e indicadores do cabeçalho devem acompanhar a expansão e o recolhimento.');
assert.match(routineSource,/function renderEditorPreservingScroll\(\)[\s\S]{0,450}scrollTop=top[\s\S]{0,250}requestAnimationFrame/,'Atualizar o editor deve restaurar a posição da rolagem antes e depois do próximo frame.');
assert.match(routineSource,/function chooseChecklist\(id\)[\s\S]{0,120}renderEditorPreservingScroll\(\)/,'Selecionar um modelo de checklist não deve reiniciar a posição da janela.');
assert.match(routineSource,/function importChecklist\(\)[\s\S]{0,900}V\.rtChecklist='';renderEditorPreservingScroll\(\)/,'Copiar os itens deve limpar a seleção do checklist e manter a posição da janela.');
assert.match(routineSource,/function copyActivities\(\)[\s\S]{0,350}renderEditorPreservingScroll\(\)/,'Copiar atividades de outra rotina deve preservar a posição da janela.');
assert.match(routineSource,/function addActivity\(\)[\s\S]{0,220}renderEditorPreservingScroll\(\)/,'Adicionar atividade manual deve preservar a posição e abrir a nova atividade.');
assert.match(routineSource,/root\.rtActivityToggle=activityToggle;root\.rtSaveActivity=saveActivity/,'Os controles de expansão e salvamento individual devem estar disponíveis na interface.');

console.log('PASS - verificações do núcleo de Rotina, datas locais, migração de dias e imutabilidade.');

const employeeRoutineSection=routineSource.slice(routineSource.indexOf('function personSection(p)'),routineSource.indexOf('function assign(pid)'));
assert.ok(employeeRoutineSection.includes('Rotinas atribuídas')&&employeeRoutineSection.includes('Adicionar modelo'),'O cadastro deve atribuir modelos de rotina em um único fluxo.');
assert.ok(employeeRoutineSection.includes('Core.activeOn(a,day())'),'A lista do cadastro deve mostrar somente atribuições ativas.');
assert.ok(employeeRoutineSection.includes('rt-remove-assignment')&&employeeRoutineSection.includes('rtEnd('),'Cada modelo atribuído deve ter ação X para remover a atribuição.');
assert.ok(routineSource.includes('a.until=addDays(today,-1);a.active=false'),'Remover uma atribuição deve encerrá-la sem apagar o histórico anterior.');
const endAssignmentSource=routineSource.slice(routineSource.indexOf('async function endAssignment(id)'),routineSource.indexOf('function currentPerson()',routineSource.indexOf('async function endAssignment(id)')));
assert.ok(endAssignmentSource.includes('a.until=addDays(today,-1);a.active=false'),'Remover uma atribuição deve encerrar somente a partir de hoje.');
assert.ok(!endAssignmentSource.includes("status:'dismissed'")&&!endAssignmentSource.includes('dismissedBy'),'O gestor não deve alterar ocorrências pertencentes ao funcionário ao remover uma atribuição.');
assert.match(routineSource,/function archiveModel\(id\)[\s\S]{0,900}a\.until=cutoff;a\.active=false;touch\(a\)/,'Arquivar modelo deve encerrar atribuições com data final, preservando o histórico anterior.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-25',status:'done'},endedAssignmentDb.assignments),true,'Conclusões até a data final da atribuição devem continuar válidas.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'pending'},endedAssignmentDb.assignments),false,'Ocorrências após a data final não devem voltar ao histórico ativo.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'done'},endedAssignmentDb.assignments),true,'Conclusões registradas devem permanecer no histórico mesmo após a remoção da atribuição.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'dismissed'},endedAssignmentDb.assignments),true,'Dispensas registradas devem permanecer no histórico mesmo após a remoção da atribuição.');
assert.ok(!employeeRoutineSection.includes('rtExtra')&&!employeeRoutineSection.includes('Encerrar'),'O cadastro de funcionário não deve oferecer atividade extra nem botão Encerrar nesta área.');
assert.ok(!indexSource.includes('pExtra(_0x34c024)+ptHTML(_0x34c024)'),'O cadastro não deve renderizar em paralelo a seleção legada por quadradinhos.');

assert.match(routineSource,/await root\.stPersistRoutineAssignment\(a\)/,'Remover uma atribuição deve aguardar a confirmação da sincronização antes de informar sucesso.');
assert.match(indexSource,/window\.stPersistRoutineAssignment=async function\(assignment\)[\s\S]{0,1800}await syncFlush\(\)[\s\S]{0,500}syncMeta\.queue\.some/,'A remoção deve aguardar o envio e verificar se a operação saiu da fila.');
assert.ok(
 indexSource.includes("const previousQueue=syncMeta.queue.map(item=>({...item}));") &&
 indexSource.includes("const restoreQueue=()=>{syncMeta.queue=previousQueue;};") &&
 indexSource.includes("if(syncStorageLoadFailed){restoreQueue();throw localQueueError();}") &&
 indexSource.includes("if(!syncPersist()){restoreQueue();throw localQueueError();}") &&
 indexSource.includes("if(operation.status){restoreQueue();throw localQueueError('A alteração anterior está bloqueada para revisão. A remoção não foi aplicada.');}") &&
 indexSource.includes("await syncFlush();") &&
 indexSource.includes("if(syncMeta.queue.some(item=>item.key===key))"),
 'Fila bloqueada ou falha de persistência antes do envio restaura atribuição e fila; depois de iniciar o envio não reverte cegamente uma confirmação possivelmente aceita pelo servidor.'
);
assert.match(routineSource,/if\(error\?\.localPersistFailed\)\{Object\.assign\(a,previous\);save\(\);\}/,'Qualquer falha local antes da confirmação deve restaurar e persistir o estado anterior da atribuição.');
assert.ok(indexSource.includes("if(!row){restoreQueue();const error=new Error('A atribuição não foi encontrada na fila de dados. A remoção foi revertida.');error.localPersistFailed=true;throw error;}") && indexSource.includes("if(revision==null){restoreQueue();const error=new Error('A versão da atribuição na nuvem ainda não foi confirmada. A remoção foi revertida; sincronize e tente novamente.');error.localPersistFailed=true;throw error;}"),'Ausência de registro ou revisão confirmada deve restaurar a fila e sinalizar rollback local.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'A tela do funcionário não deve exibir ocorrências sem atribuição ativa, modelo atual ou atividade existente.');



assert.match(indexSource,/employeeRoutineModelSelect[\s\S]{0,1200}addEmployeeRoutineModel/,'O cadastro de pessoa deve permitir escolher um único modelo e adicioná-lo à lista.');
assert.match(indexSource,/function addEmployeeRoutineModel\(\)[\s\S]{0,1800}function removeEmployeeRoutineModel/,'A seleção de modelos deve permitir adicionar e retirar itens sem recarregar o cadastro.');
assert.match(indexSource,/function removeEmployeeRoutineModel[\s\S]{0,1300}input\.remove\(\)/,'Retirar um modelo da seleção deve remover também seu valor enviado ao salvamento.');
assert.match(indexSource,/\['source'\].{0,20}'employee-profile-model'[\s\S]{0,500}archivedAt/,'Excluir uma atribuição criada pelo cadastro deve desmarcar o modelo e arquivar a atribuição, preservando histórico.');
assert.match(indexSource,/selectedModels=new Set\(_0x40cc98\['ckModels'\]\)[\s\S]{0,700}row\['archivedAt'\]=today\(\)/,'Salvar o cadastro deve arquivar atribuições de modelos que foram retiradas da seleção.');
assert.doesNotMatch(indexSource,/function ensureAssignedChecklistsInRotinas\s*\(/,'A conversão automática de atribuições antigas deve permanecer removida; a Rotina atual administra atribuições nativas.');


const canMarkSource=routineSource.slice(routineSource.indexOf('function canMark(o)'),routineSource.indexOf('function list(ids)'));
assert.ok(canMarkSource.includes("o.status==='dismissed'")&&canMarkSource.includes('o.viaSystem')&&canMarkSource.includes("role=identity.role||profile.role;if(['master','admin','gerente'].includes(role))return false")&&canMarkSource.includes("permissions.has('r:rot')")&&canMarkSource.includes("String(person.id)===String(o.executorId)")&&canMarkSource.includes("permissions.has('r:eqp')")&&canMarkSource.includes('visibleTeam().some'),'A marcação deve seguir a permissão do servidor: acesso total apenas visualiza; a própria pessoa ou sua equipe autorizada pode marcar, sem liberar ocorrências automáticas ou dispensadas.');
assert.match(routineSource,/function card\(o\)[\s\S]{0,260}allowed=canMark\(o\)/,'A interface deve ocultar ações de marcar/dispensar para perfis sem autorização.');
assert.match(routineSource,/async function dismiss\(id\)[\s\S]{0,140}!canMark\(o\)/,'A dispensa também deve validar autorização antes de alterar a ocorrência.');
assert.match(routineSource,/async function complete\(id\)[\s\S]{0,140}!canMark\(o\)/,'A conclusão deve validar autorização antes de salvar foto ou alterar a ocorrência.');
assert.match(routineSource,/function detailsSheet\(\)[\s\S]{0,350}allowed=canMark\(o\)/,'A janela de detalhes só deve oferecer ações para quem pode marcar a atividade.');
assert.match(routineSource,/async function undoComplete\(id\)[\s\S]{0,180}status!=='done'[\s\S]{0,100}!canMark\(o\)/,'A desmarcação deve exigir a mesma autorização da marcação.');
assert.match(routineSource,/async function toggleComplete\(id\)[\s\S]{0,160}!canMark\(o\)/,'O alternador não deve aceitar ações de quem apenas consegue visualizar a equipe.');

const performanceBreakdown=Core.performance([
 {date:'2026-11-24',status:'done',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-25',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-26',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-27',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-25',status:'dismissed',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-24',status:'done',snapshot:{mandatory:false,time:'08:00'}}
],new Date(2026,10,26,12,0));
assert.deepEqual(performanceBreakdown,{done:1,overdue:2,pending:1,dismissed:1,total:4,scheduled:5,pct:25},'O desempenho deve separar concluídas, atrasadas, pendentes e dispensadas; dispensadas ficam fora do denominador e atividades opcionais não entram.');
assert.deepEqual(Core.performance([{status:'dismissed',date:'2026-11-25',snapshot:{mandatory:true}}],new Date(2026,10,26,12,0)),{done:0,overdue:0,pending:0,dismissed:1,total:0,scheduled:1,pct:null},'Quando todas as atividades forem dispensadas, o percentual deve ser indisponível.');
assert.match(routineSource,/const performance=\s*\(items,now=new Date\(\)\)=>/,'O núcleo deve centralizar a classificação do desempenho.');
assert.match(routineSource,/const all=Core\.performance\(rows\)/,'O painel de desempenho deve usar o resumo padronizado.');
const historySource=routineSource.slice(routineSource.indexOf('function historyScreen()'),routineSource.indexOf('function todayScreen()'));
assert.doesNotMatch(historySource,/o\.status!=='dismissed'/,'O histórico não deve filtrar dispensadas antes de calcular seus indicadores.');
assert.match(routineSource,/all\.overdue[\s\S]{0,200}all\.dismissed/,'O resumo deve exibir atrasadas e dispensadas.');


assert.deepEqual(Core.calendarWeek('2026-11-27'),['2026-11-22','2026-11-23','2026-11-24','2026-11-25','2026-11-26','2026-11-27','2026-11-28'],'A semana compacta deve iniciar no domingo e manter datas locais.');
assert.equal(Core.calendarMonthGrid('2026-11-27').length,42,'A grade mensal deve manter seis semanas para não saltar de altura entre meses.');
assert.equal(Core.calendarMonthGrid('2026-11-27')[0],'2026-11-01','O calendário mensal deve começar no domingo da primeira semana do mês.');
assert.equal(Core.calendarShiftMonth('2026-01-31',1),'2026-02-28','Avançar mês deve limitar o dia ao último dia existente no mês de destino.');
assert.equal(Core.activeOn({from:'2026-12-01',active:true},'2026-12-01'),true,'Uma atribuição que começa no futuro deve ser reutilizada ao criar atividade nessa data.');
assert.equal(Core.activeOn({from:'2026-12-01',active:true},'2026-11-30'),false,'Uma atribuição futura não deve ser considerada ativa antes do início.');

assert.match(routineSource,/const calendarWeek=date=>[\s\S]{0,450}getDay\(\)/,'O cálculo da semana deve usar datas locais e semana iniciada no domingo.');
assert.match(routineSource,/const calendarMonthGrid=date=>[\s\S]{0,650}Array\.from\(\{length:42\}/,'O mês deve renderizar uma grade estável de seis semanas.');
assert.match(routineSource,/function calendarItemsOn\(date,ids\)[\s\S]{0,1000}const previews=Core\.generate\(D,date\)\.created\.filter/,'O calendário deve pré-visualizar atividades de qualquer data sem gravá-las antecipadamente.');
assert.doesNotMatch(routineSource,/const previews=date>=day\(\)\?Core\.generate/,'A prévia do calendário não deve ser limitada às datas atuais e futuras.');
const historicalPreviewDb={models:[{id:'m-hist',name:'Rotina histórica',activities:[{id:'a-hist',title:'Atividade histórica',recurrence:{type:'daily',startDate:'2026-01-01'},time:'08:00'}]}],assignments:[{id:'as-hist',modelId:'m-hist',executorId:'p-hist',from:'2026-01-01',active:true}],occurrences:{}};
const historicalPreviewBefore=JSON.stringify(historicalPreviewDb);
const historicalPreview=Core.generate(historicalPreviewDb,'2026-01-02');
assert.equal(historicalPreview.created.length,1,'Uma recorrência ativa deve aparecer como prévia em uma data passada sem ocorrência materializada.');
assert.equal(historicalPreview.created[0].date,'2026-01-02','A prévia histórica deve respeitar a data selecionada.');
assert.equal(JSON.stringify(historicalPreviewDb),historicalPreviewBefore,'Gerar prévia histórica não pode gravar nem alterar dados locais.');
assert.match(routineSource,/function calendarMarkup\(ids,canCreate\)[\s\S]{0,3000}aria-pressed/,'Os dias do calendário devem ter estado selecionado acessível.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,2800}card\(o\)[\s\S]{0,1000}Programada/,'O painel inferior deve exibir registros existentes e prévias de atividades futuras.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,1800}snapshot\?\.modelName\|\|'Rotina'/,'O painel do dia deve identificar o modelo de Rotina de cada atividade.');
assert.match(routineSource,/calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine,[\s\S]{0,400}canManageModels\(\)&&routineRole\(\)==='gerente'/,'A criação rápida no calendário deve ficar restrita à Gerência, que pode administrar modelos.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,1500}recurrence:\{type:'date',date,startDate:date\}/,'Nova atividade deve começar como pontual na data escolhida e permitir alterar a recorrência no editor.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,1800}source==='manual-extra'[\s\S]{0,700}V\.rtDraft\.activities\.push/,'Novas atividades devem reutilizar o modelo extra individual existente, evitando duplicar atribuições.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,900}Core\.activeOn\(a,date\)/,'A criação no calendário deve reutilizar a atribuição válida na data selecionada, não apenas na data de hoje.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'Ocorrências pendentes sem atribuição ativa, modelo atual ou atividade correspondente não devem reaparecer na lista diária.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,3000}calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine/,'O calendário deve incluir funcionários e administradores com Rotina própria no acesso total e respeitar Minha rotina/Equipe nos demais perfis.');
assert.match(routineSource,/V\.sh==='routine-calendar'[\s\S]{0,300}calendarSheet\(\)/,'O painel do calendário deve usar o gerenciador de janelas existente.');
assert.match(routineSource,/function calendarTouchEnd\(event\)[\s\S]{0,500}calendarShift\(end<start\?1:-1\)/,'O calendário deve aceitar deslize horizontal para navegar.');
assert.match(routineSource,/\.rt-calendar-day\{[\s\S]{0,500}min-height:58px/,'Os dias do calendário devem manter área de toque confortável.');
assert.match(routineSource,/\.rt-calendar-dot\.is-late\{background:var\(--no\)\}[\s\S]{0,160}\.is-pending\{background:var\(--pr\)\}[\s\S]{0,100}\.is-done\{background:var\(--ok\)\}/,'Os indicadores devem distinguir atrasadas, pendentes e concluídas por cor.');
assert.match(routineSource,/\.rt-calendar-sheet>\.sheet-body\{flex:1 1 auto!important;min-height:0;max-height:100%;overflow-y:auto/,'O calendário deve reservar o espaço restante da janela para uma área interna rolável, mesmo quando há muitas atividades.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,1800}<div class="sheet-body">[\s\S]{0,2000}<\/div><\/section>/,'O conteúdo do calendário deve usar exatamente a classe sheet-body que recebe a rolagem interna.');
assert.match(routineSource,/\.rt-calendar-sheet\{[^}]*display:flex;flex-direction:column/,'O calendário deve herdar o limite de altura e os pontos de expansão do gerenciador global.');
assert.match(routineSource,/\.rt-calendar-sheet-head\{position:sticky;top:0/,'O cabeçalho e o botão de fechar do calendário devem permanecer acessíveis durante a rolagem.');
assert.match(routineSource,/\.rt-details-sheet\{[^}]*overflow:hidden/,'A janela de detalhes deve deixar a rolagem para o corpo interno, sem competir com o gesto de arrastar.');
assert.match(routineSource,/\.rt-details-sheet>\.sheet-body\{[^}]*overflow-y:auto/,'Os detalhes devem continuar roláveis dentro do limite global da janela.');
assert.doesNotMatch(routineSource,/\.rt-details-sheet\{[^}]*max-height:calc\(100(?:dvh|svh)/,'A janela de detalhes não deve ultrapassar o limite global de aproximadamente metade da tela.');
assert.doesNotMatch(routineSource,/\.rt-details-sheet\{[^}]*--extra:0px/,'A janela de detalhes não deve zerar a expansão elástica controlada pelo gerenciador global.');
assert.match(indexSource,/\.sheet\{display:flex;flex-direction:column;box-sizing:border-box;height:auto;overflow:hidden;transition:max-height 320ms/,'Todas as janelas devem crescer conforme o conteúdo e limitar o excesso ao corpo rolável.');
assert.match(indexSource,/\.sheet-body\{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain/,'Todas as janelas devem rolar internamente quando atingirem o limite de altura.');
assert.match(indexSource,/max-height:calc\(48svh \+ var\(--extra\)\)/,'O limite global mobile deve considerar a área visível com as barras do navegador abertas, mantendo o conteúdo excedente rolável.');
assert.doesNotMatch(routineSource,/function toggleTeamPerson\(pid\)[\s\S]{0,1400}scrollIntoView/,'A expansão não deve forçar a rolagem da página nem provocar reposicionamento global.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,5000}expanded=String\(V\.rtExpandedPerson\|\|'\'\)===pid[\s\S]{0,500}aria-expanded/,'A renderização deve refletir o estado expandido em uma única pessoa e manter aria-expanded sincronizado.');
assert.ok(routineSource.includes("class=\"c rt-person-card\" id=\"rt-person-card-\'+e(pid)"),'Cada pessoa deve ter um alvo estável para revelar suas atividades após a expansão.');
assert.ok(routineSource.includes(String.raw`onclick="rtToggleTeamPerson(\'`)&&routineSource.includes(String.raw`+e(pid)+'\')"`),'A expansão da equipe deve usar o controlador que revela as atividades na tela.');
assert.doesNotMatch(routineSource,/calendarWeek[\s\S]{0,1000}toISOString/,'O calendário não deve converter datas locais usando toISOString.');
assert.match(routineSource,/function ensureRoutinePermission\(pid\)[\s\S]{0,350}includes\('r:rot'\)/,'A atribuição de atividades individuais deve garantir a permissão de Rotina ao funcionário.');
assert.match(routineSource,/function saveModel\(\)[\s\S]{0,3000}if\(target\)[\s\S]{0,300}source:'manual-extra'[\s\S]{0,250}ensureRoutinePermission\(target\)/,'Salvar uma atividade extra individual deve criar a atribuição e conceder r:rot antes de sincronizar.');
assert.match(routineSource,/function assign\(pid\)[\s\S]{0,1200}ensureRoutinePermission\(pid\)/,'A atribuição de um modelo também deve usar a mesma regra de permissão.');

assert.match(indexSource,/set rRot\(value\)\{rRot=value;const entry=TABS\.find\(item=>item\[0\]==='rot'\);if\(entry\)entry\[3\]=value;if\(EMPR\)EMPR\.rot=value\}/,'A substituição da tela Rotina deve atualizar o menu principal e a rota de funcionário.');
assert.match(indexSource,/set rRotEmp\(value\)\{rRotEmp=value;if\(EMPR\)EMPR\.rot=value\}/,'A tela de Rotina do funcionário deve apontar para o módulo nativo após sua inicialização.');
assert.match(routineSource,/bridge\.rRot=todayScreen;bridge\.rRotReg=modelPage;bridge\.rRotEmp=todayScreen/,'O módulo nativo deve registrar as três telas depois de carregar o núcleo.');
assert.match(indexSource,/function perfRoutineStats\([\s\S]{0,800}window\.SuperTudoRoutineCore[\s\S]{0,300}core\.performance\(rows\)/,'O painel de desempenho deve consumir o núcleo nativo da Rotina para calcular os resultados.');

assert.match(routineSource,/function visibleTeam\(\)\{const rootPerson=currentPerson\(\);if\(!rootPerson\|\|typeof teamOf!=='function'\)return\[\];const result=\[\],seen=new Set\(\[String\(rootPerson\.id\)\]\),queue=\[rootPerson\];while\(queue\.length\)/,'A equipe visível deve incluir os subordinados em todos os níveis, sem repetir pessoas nem entrar em ciclos.');
assert.match(routineSource,/permissions\.has\('r:eqp'\)&&visibleTeam\(\)\.some\(member=>String\(member\.id\)===String\(o\.executorId\)\)/,'Líderes com permissão de equipe podem marcar atividades dos subordinados visíveis.');
const syncRoutinePermissionSource=indexSource.slice(indexSource.indexOf('function syncCanWrite('),indexSource.indexOf('function syncQueueChanges('));
assert.match(syncRoutinePermissionSource,/module==='routineModels'\)return\['master','admin','gerente'\]\.includes\(role\)/,'Somente perfis administrativos podem sincronizar modelos de Rotina.');
assert.match(syncRoutinePermissionSource,/module==='routineAssignments'\)return\['master','admin','gerente'\]\.includes\(role\)\|\|\(role==='encarregado'&&permissions\.includes\('r:rot'\)&&permissions\.includes\('r:eqp'\)\)/,'Atribuições de Rotina exigem acesso administrativo ou perfil de liderança com as duas permissões necessárias.');
assert.match(syncRoutinePermissionSource,/if\(kind==='r:rot'\)return!\['master','admin','gerente'\]\.includes\(role\)&&\(permissions\.includes\('r:rot'\)\|\|\(Array\.isArray\(profile\.perm\)&&profile\.perm\.includes\('r:rot'\)\)\)/,'A fila deve manter Master, Admin e Gerência em leitura para ocorrências pessoais e aceitar funcionários/líderes autorizados.');
assert.doesNotMatch(routineSource,/!x\.adm&&x\.active!==false&&!x\.archivedAt/,'O painel de acesso total deve permitir exibir uma rotina atribuída ao próprio administrador.');


const completionSource=routineSource.slice(routineSource.indexOf('async function complete('),routineSource.indexOf('async function undoComplete('));
const undoCompletionSource=routineSource.slice(routineSource.indexOf('async function undoComplete('),routineSource.indexOf('async function toggleComplete('));
const dismissSource=routineSource.slice(routineSource.indexOf('async function dismiss('),routineSource.indexOf('function restoreOccurrence('));
assert.match(routineSource,/function restoreOccurrence\(occurrence,previous\)[\s\S]{0,350}Object\.assign\(occurrence,previous\)/,'Falhas ao salvar uma ocorrência devem restaurar todos os campos anteriores e remover campos parciais.');
assert.match(completionSource,/const previous=\{\.\.\.o\};let savedPhoto=null/,'A conclusão deve guardar o estado anterior antes de alterar a ocorrência.');
assert.match(completionSource,/Object\.assign\(o,\{status:'done',madeAt:Date\.now\(\),madeBy:mid\|\|'unknown',madeByName:/,'A conclusão em nome de um repositor deve registrar quem marcou sem trocar o executor original da ocorrência.');
assert.doesNotMatch(completionSource,/executorId\s*:/,'A conclusão por um superior não pode transferir a atividade para o usuário que marcou; ela continua pertencendo ao executor atribuído.');
assert.ok(completionSource.indexOf('if(!save())')<completionSource.indexOf("refreshTaskRow(id,'is-completing')"),'A interface só pode mostrar a conclusão depois da confirmação de gravação local.');
assert.match(completionSource,/if\(!save\(\)\)\{[\s\S]{0,180}restoreOccurrence\(o,previous\)/,'Se a gravação local falhar, a conclusão deve voltar ao estado anterior.');
assert.match(completionSource,/if\(savedPhoto\)try\{await deletePhoto\(savedPhoto\.id,savedPhoto\.path\)/,'A foto enviada deve ser limpa se a conclusão não puder ser salva localmente.');
assert.ok(undoCompletionSource.indexOf('if(!save())')<undoCompletionSource.indexOf('await forgetLocalPhoto(photoId)')&&!undoCompletionSource.includes('deletePhoto('), 'Ao desmarcar, a cópia local só pode ser removida depois da gravação e o arquivo remoto deve ser preservado.');
assert.match(undoCompletionSource,/if\(!save\(\)\)\{restoreOccurrence\(o,previous\);return;\}/,'Se a desmarcação não puder ser salva, a conclusão e a foto devem permanecer associadas.');
assert.match(dismissSource,/if\(!save\(\)\)\{restoreOccurrence\(o,previous\);return;\}/,'Dispensar uma atividade também deve restaurar o estado anterior se a gravação local falhar.');
assert.match(routineSource,/async function endAssignment\(id\)[\s\S]{0,450}previous=\{\.\.\.a\}[\s\S]{0,900}if\(error\?\.localPersistFailed\)\{Object\.assign\(a,previous\);save\(\);\}/,'Qualquer falha local antes da confirmação deve restaurar e persistir o estado anterior da atribuição.');
assert.match(indexSource,/if\(!save\(\)\)\{restoreQueue\(\);const error=new Error\('Não foi possível salvar a alteração neste aparelho\.'\);error\.localPersistFailed=true;throw error;\}/,'A persistência deve restaurar a fila anterior e identificar falha local para permitir rollback seguro da atribuição.');

const saveModelRollbackSource2=routineSource.slice(routineSource.indexOf('function saveModel('),routineSource.indexOf('function archiveModel('));
assert.match(saveModelRollbackSource2,/const before=\{models:clone\(D\.models\),assignments:clone\(D\.assignments\),occurrences:clone\(D\.occurrences\),sectorHierarchy:/,'Salvar uma atividade individual deve guardar o estado anterior de modelos, atribuições, ocorrências e setores.');
assert.match(saveModelRollbackSource2,/if\(!save\(\)\)throw new Error/,'A tela de atividade individual só pode fechar depois de confirmar a gravação local.');
assert.match(saveModelRollbackSource2,/S\.routineModels=before\.models;[\s\S]{0,220}S\.routineAssignments=before\.assignments;[\s\S]{0,220}S\.routineOccurrences=before\.occurrences/,'Falha ao salvar uma atividade individual deve restaurar modelos, atribuições e ocorrências.');
assert.ok(saveModelRollbackSource2.indexOf('if(!save())')<saveModelRollbackSource2.indexOf('V.rtDraft=null'),'O rascunho individual deve permanecer aberto até o salvamento local ser confirmado.');

assert.match(routineSource,/function canSee\(id\)\{if\(canManageModels\(\)\)return true;if\(typeof isFullAccess==='function'&&isFullAccess\(\)\)return true/,'Perfis de acesso total devem continuar visualizando a equipe mesmo sem permissão para marcar ocorrências pessoais.');


const routineRoleSource=routineSource.slice(routineSource.indexOf('function routineRole()'),routineSource.indexOf('function currentPerson()'));
assert.match(routineRoleSource,/function canManageModels\(\)\{return\['master','admin','gerente'\]\.includes\(routineRole\(\)\);\}/,'Somente Master, Admin e Gerência podem criar ou editar modelos.');
assert.match(routineRoleSource,/role==='encarregado'&&permissions\.has\('r:rot'\)&&permissions\.has\('r:eqp'/,'Encarregados precisam de r:rot e r:eqp para atribuir modelos à própria equipe.');
assert.match(routineRoleSource,/team\(\)\.some\(member=>String\(member\.id\)===String\(pid\)\)/,'A atribuição de encarregados deve ficar limitada aos subordinados diretos, como exige a política do servidor.');
assert.match(routineSource,/function modelPage\(\)[\s\S]{0,1600}canEdit\?'<div class="row"><button class="bt g" onclick="V\.rotChecklistHub=true;R\(\)">/,'A tela de modelos só deve exibir ações administrativas para quem pode editar modelos.');
assert.match(routineSource,/function personSection\(p\)[\s\S]{0,1700}canAssign\?'<div class="u-mt8"><label>Modelo de rotina/,'A atribuição e remoção devem aparecer no cadastro somente para quem pode atribuir àquela pessoa.');
assert.match(routineSource,/function newModel\(\)\{if\(!canManageModels\(\)\)/,'A criação de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function editModel\(id\)\{if\(!canManageModels\(\)\)/,'A edição de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function duplicateModel\(id\)\{if\(!canManageModels\(\)\)/,'A duplicação de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function saveModel\(\)\{\s*if\(!canManageModels\(\)\)/,'O salvamento de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function archiveModel\(id\)\{\s*if\(!canManageModels\(\)\)/,'O arquivamento de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/async function endAssignment\(id\)[\s\S]{0,250}!canAssignModels\(a\.executorId\)/,'O encerramento de atribuições deve validar o acesso à pessoa responsável.');
assert.match(routineSource,/if\(!model\)\{\s*if\(!canManageModels\(\)\)/,'Encarregados só podem atribuir checklists que já tenham um modelo criado pela gestão.');


assert.match(routineSource,/async function undoComplete\(id\)[\s\S]{0,900}forgetLocalPhoto\(photoId\)[\s\S]{0,250}if\(!refreshTaskRow/,'Desfazer uma conclusão deve remover apenas a cópia local da foto, preservando o arquivo remoto até a atualização ser confirmada.');

const undoCompleteSource=routineSource.slice(routineSource.indexOf('async function undoComplete'),routineSource.indexOf('async function toggleComplete'));
assert.ok(undoCompleteSource.includes('forgetLocalPhoto(photoId)')&&!undoCompleteSource.includes('deletePhoto('),'Desfazer uma conclusão não pode excluir a foto remota antes da confirmação da sincronização.');
assert.ok(
  routinePhotoPathValidationSource.includes("p_record_id ~ '^[A-Za-z0-9._-]+[|][A-Za-z0-9._-]+[|][0-9]{4}-[0-9]{2}-[0-9]{2}$'")
  && routinePhotoPathValidationSource.includes("split_part(p_record_id, '|', 3)")
  && routinePhotoPathValidationSource.includes("substring(split_part(p_record_id, '|', 3), 9, 2)::int"),
  'O caminho de cada foto deve corresponder exatamente a uma ocorrência assignment|activity|date, sem segmentos vazios e com data válida.'
);
assert.ok(routinePhotoPolicySource.includes('drop policy if exists rotinas_evidencias_select_routine_access on storage.objects;') && routinePhotoPolicySource.includes('create policy rotinas_evidencias_select_routine_access'),'As políticas antigas devem ser substituídas por políticas restritas à Rotina.');
assert.match(indexSource,/const baseMax=maxHeightFor\(sheet,false\),expandedMax=maxHeightFor\(sheet,true\)/,'Puxar a alça para cima deve expandir a janela até perto do topo.');
assert.match(indexSource,/sheet\.classList\.toggle\('st-sheet-expanded',to>\(baseMax\+expandedMax\)\/2\)/,'A janela deve manter o ponto de parada expandido ou parcial após a mola.');
assert.match(indexSource,/\.sheet\.st-sheet-expanded\{max-height:calc\(88vh \+ var\(--extra\)\)!important;max-height:calc\(88svh \+ var\(--extra\)\)!important/,'Janelas expandidas devem preservar espaço para rolagem interna quase até o topo.');
assert.match(routineSource,/function installRoutineStyles[\s\S]{0,9000}rt-task-check[\s\S]{0,5000}rt-paper-strike[\s\S]{0,9000}rt-details-sheet/,'A lista deve ter ondas no checkbox e risco animado na legenda.');
assert.match(routineSource,/function refreshTaskRow\(id,motion\)[\s\S]{0,900}row\.outerHTML=card\(o\)/,'Marcar e desmarcar devem atualizar somente a linha da atividade, sem redesenhar a tela inteira.');
assert.match(routineSource,/function refreshRoutineIndicators\(\)[\s\S]{0,5000}Core\.progress\(items\)/,'A conclusão local deve recalcular o progresso com o mesmo núcleo de cálculo da tela.');
assert.match(routineSource,/rt-day-progress-value[\s\S]{0,500}rt-day-progress-count[\s\S]{0,500}rt-day-progress-ring/,'A tela deve expor os alvos do percentual, contagem e anel de progresso.');
assert.match(routineSource,/calendarDotMarkup\(dayNode\.dataset\.date,calendarIds\)/,'Os pontos do calendário devem acompanhar a marcação sem redesenhar a tela.');
assert.match(routineSource,/function refreshTaskRow\(id,motion\)[\s\S]{0,1300}refreshRoutineIndicators\(\)/,'A atualização parcial da atividade deve recalcular os indicadores sem exigir recarregar a página.');
assert.match(routineSource,/data-date="'\+date\+'"/,'Cada dia do calendário deve expor sua data para atualizar os indicadores sem redesenhar a tela.');
assert.match(routineSource,/id="rt-day-progress-value"[\s\S]{0,500}id="rt-day-progress-count"[\s\S]{0,500}id="rt-day-progress-ring"/,'O progresso do dia deve possuir alvos estáveis para atualização imediata.');
assert.match(routineSource,/rt-paper-strike 2s/,'O risco da atividade concluída deve ser desenhado em aproximadamente dois segundos.');
assert.match(routineSource,/text-decoration-line:line-through;text-decoration-color:transparent;text-decoration-thickness:2px;text-decoration-skip-ink:none/,'O risco deve acompanhar todas as linhas do título, inclusive quando a atividade quebra em duas ou mais linhas.');
assert.doesNotMatch(routineSource,/rt-task-copy b::after/,'O risco não deve usar um pseudo-elemento de largura fixa que corte títulos em múltiplas linhas.');
assert.match(routineSource,/rt-check-wave \.95s ease-out 2/,'Marcar deve emitir ondas suaves no checkbox.');
assert.match(routineSource,/rt-uncheck-wave \.72s ease-out/,'Desmarcar deve emitir uma onda verde de saída.');
assert.match(routineSource,/if\(!refreshTaskRow\(id,'is-completing'\)\)R\(\)/,'A conclusão não deve chamar o render geral quando a linha está visível.');
assert.match(routineSource,/if\(!refreshTaskRow\(id,'is-unchecking'\)\)R\(\)/,'A desmarcação não deve chamar o render geral quando a linha está visível.');
assert.doesNotMatch(routineSource,/Marcar como feita/,'O botão antigo de marcar como feita deve ser removido da lista.');

assert.match(routineSource,/function modelPage\(\)[\s\S]{0,700}V\.rotChecklistHub=true;R\(\)[\s\S]{0,100}Modelos de checklist/,'A tela de modelos precisa manter o acesso aos modelos de checklist.');
assert.ok(indexSource.includes("if(!syncPersist())throw new Error(syncLastError||'Não foi possível persistir os dados recebidos da nuvem.');syncBaseline=syncRows(S);syncReady=!0x0;window.__ST_CLOUD_SYNC_READY__=true;window.dispatchEvent(new Event('st:cloud-sync-ready'));"),'A sincronização só deve liberar a Rotina depois de persistir o snapshot recebido da nuvem.');
assert.doesNotMatch(indexSource,/migrateCronogramaModelsToChecklists/,'A hidratação da nuvem não deve executar conversões do módulo Cronograma.');
assert.match(indexSource,/window\.__ST_CLOUD_SYNC_READY__=true;window\.dispatchEvent\(new Event\('st:cloud-sync-ready'\)\)/,'A conclusão da sincronização deve ficar registrada para scripts carregados depois.');
assert.match(routineSource,/function refreshRoutineAfterCloudSync\(\)[\s\S]*?if\(changed&&V\.tab==='rot'&&!editing&&typeof R==='function'\)R\(\);/,'A sincronização só pode redesenhar a Rotina quando seus dados mudarem, a aba estiver aberta e nenhuma edição estiver em andamento.');
assert.match(routineSource,/const editing=!!V\.rtDraft\|\|!!V\.ce\|\|!!V\.sh\|\|!!\(field&&field\.matches&&field\.matches\('input,textarea,select,\[contenteditable="true"\]'\)\)/,'Atualizações recebidas não podem substituir a tela durante a edição de modelos, checklists ou campos ativos.');
assert.match(routineSource,/if\(root\.__ST_CLOUD_SYNC_READY__\)refreshRoutineAfterCloudSync\(\);/,'A migração deve executar mesmo se a hidratação terminar antes de routine.js carregar, sem redesenhar telas sem necessidade.');
assert.match(indexSource,/get rRotChecklistHub\(\)\{return rRotChecklistHub\}/,'O bridge deve expor a tela de modelos de checklist sem expor a migração antiga de Cronograma.');
assert.match(indexSource,/function rRotChecklistHub\(\)\{if\(V\.ce\)return rCe\(\);return/,'Ao editar um modelo, a tela de modelos deve encaminhar para o editor selecionado em vez de reapresentar a lista.');
console.log('PASS - integração da conversão de cronogramas com a tela de modelos de checklist.');

assert.match(routineSource,/function activityHtml\(a,i\)[\s\S]{0,3000}Pickers\.campoDias/,'O editor deve usar a grade global de dias da semana.');
assert.match(routineSource,/function readDraft\(\)[\s\S]{0,1800}g\('days'\)\?\.dataset\.valor[\s\S]{0,1400}recurrence,time:/,'O editor deve preservar o tipo de recorrência selecionado.');
assert.match(routineSource,/data-repeat-mode/);
assert.match(routineSource,/data-repeat-end-mode/);
assert.doesNotMatch(routineSource,/id="rt-profile"|id="rt-sector"|id="rt-tol-|Tolerância \(minutos\)|type="time"|name="rt-weekday-/,'O editor não deve manter campos antigos nem controles nativos de hora ou dias.');
assert.match(routineSource,/Pickers\.campoHora/,'Horário deve usar o seletor global.');
assert.match(routineSource,/Pickers\.segmentado/,'Foto deve usar controle segmentado.');
assert.match(routineSource,/Pickers\.interruptor/,'Atividade obrigatória deve usar switch.');
assert.match(routineSource,/Pickers\.campoEscolha/,'Função deve usar seletor customizado.');
assert.doesNotMatch(routineSource,/d\.profile=|d\.sector=|tolerance:/,'Novos modelos e atividades não devem salvar perfil, setor ou tolerância.');

assert.match(routineSource,/const supervisor=id=>\(S\.team\|\|\[\]\)\.find\(p=>\(p\.lead\|\|\[\]\)\.map\(String\)\.includes\(String\(id\)\)\)/,'A liderança responsável pela rotina deve vir exclusivamente da relação líder/subordinado cadastrada em Dados.');
assert.match(routineSource,/const supervisors=id=>\(S\.team\|\|\[\]\)\.filter\(p=>\(Array\.isArray\(p\.lead\)\?p\.lead:\[\]\)\.map\(String\)\.includes\(String\(id\)\)\)/,'Uma pessoa pode ter mais de um responsável direto, mantendo a relação líder/subordinado cadastrada em Dados.');
assert.match(routineSource,/function personSection\(p\)[\s\S]{0,1800}Responsável\(is\) direto\(s\) definido\(s\) em Dados/,'O cadastro de Rotinas deve informar todos os responsáveis diretos definidos em Dados, sem permitir escolher outro.');
assert.doesNotMatch(routineSource,/rt-leader-|Encarregado<select|verifierId/,'Rotinas não deve manter um segundo campo de encarregado/verificador.');
assert.match(routineSource,/function canSee\(id\)\{[^}]*visibleTeam\(\)/,'A liderança deve acessar as rotinas dos subordinados pela equipe cadastrada em Dados.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,500}teamIds=master\?[\s\S]{0,160}:visibleTeam\(\)\.map/,'A aba Equipe da Rotina deve listar os subordinados da liderança cadastrada em Dados.');
assert.match(routineSource,/teamIds=master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)/,'A visão de acesso total deve acompanhar todos os funcionários ativos, inclusive administradores com Rotina própria.');
assert.match(routineSource,/const valid=from<=to,teamIds=\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)/,'O histórico de desempenho de acesso total deve incluir todos os funcionários ativos, inclusive administradores com Rotina própria.');
assert.match(routineSource,/function calendarItemsOn\(date,ids\)[\s\S]{0,700}return assignment\?Core\.activeOn\(assignment,o\.date\):o\.status==='done'\|\|o\.status==='dismissed'/,'O calendário deve ocultar ocorrências pendentes órfãs e preservar as concluídas/dispensadas.');
assert.match(routineSource,/calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine/,'O calendário de acesso total deve incluir funcionários ativos e administradores que tenham Rotina própria.');
assert.doesNotMatch(routineSource,/function calendarSheet\(\)[\s\S]{0,500}generateDay\(date\)/,'A renderização da janela do calendário não deve disparar gravações de ocorrências; deve usar a prévia não mutável de calendarItemsOn.');
}
{
const teamToggleSource=routineSource.slice(routineSource.indexOf('function toggleTeamPerson(pid)'),routineSource.indexOf('function todayScreen()'));
assert.ok(teamToggleSource.includes("V.rtExpandedPerson=String(V.rtExpandedPerson||'')===key?'':key")&&teamToggleSource.includes('R();')&&!teamToggleSource.includes('current.appendChild')&&!teamToggleSource.includes('querySelectorAll'),'A expansão deve ser renderizada a partir do estado, manter uma pessoa aberta por vez e sobreviver a novas renderizações.');
assert.ok(routineSource.includes('class="rt-person-progress">\'+completed+\'/\'+total'),'O resumo compacto deve mostrar atividades concluídas sobre o total previsto.');
assert.match(routineSource,/\.rt-task-status\.is-done\{color:var\(--tx\)\}/,'O status das atividades concluídas deve usar texto branco/neutro, não verde.');



const assignment={id:'assign-1',modelId:'model-1',executorId:'person-1',verifierId:'leader-1',from:'2026-11-22',active:true};
const activity={id:'activity-1',title:'Conferir setor',mandatory:true,photo:'required',time:'08:15',recurrence:{type:'weekly',days:[1,2,3,4,5]}};
const model={id:'model-1',name:'Rotina do repositor',activities:[activity]};
const date=new Date(2026,10,23,8,15);
const day=Core.localDate(date);

assert.equal(day,'2026-11-23','Data deve usar o calendário local.');
assert.equal(Core.occurs({type:'weekly',days:[1]},'2026-11-23'),true,'Recorrência semanal deve usar segunda-feira como 1.');
assert.equal(Core.occurs({type:'monthly',days:[31]},'2026-01-31'),true,'Recorrência mensal deve aceitar o dia 31.');
assert.equal(Core.occurs({type:'date',date:'2026-11-23'},'2026-11-23'),true,'Data específica deve coincidir.');
assert.equal(Core.occurs({type:'date',date:'2026-11-22'},'2026-11-23'),false);
assert.equal(Core.occurs({type:'dates',dates:['2026-11-23','2026-11-25']},'2026-11-25'),true);
assert.equal(Core.occurs({type:'dates',dates:['2026-11-23','2026-11-25']},'2026-11-24'),false);
const limited={type:'weekly',days:[1,3],startDate:'2026-11-23',count:2};
assert.equal(Core.occurs(limited,'2026-11-23'),true);
assert.equal(Core.occurs(limited,'2026-11-25'),true);
assert.equal(Core.occurs(limited,'2026-11-30'),false);
assert.equal(Core.occurs({type:'daily',startDate:'2026-11-23',endDate:'2026-11-24'},'2026-11-25'),false);

const db={models:[model],assignments:[assignment],occurrences:{}};
const first=Core.generate(db,day, date.getTime());
assert.equal(first.created.length,1,'Primeira geração cria uma ocorrência.');
assert.equal(first.created[0].id,'assign-1|activity-1|2026-11-23','ID determinístico assignment|activity|date.');
assert.equal(Object.hasOwn(first.created[0],'verifierId'),false,'Novas ocorrências não devem carregar um encarregado paralelo; a liderança vem do cadastro do funcionário.');
db.occurrences[first.created[0].id]=first.created[0];
const second=Core.generate(db,day,date.getTime());
assert.equal(second.created.length,0,'Reabrir não duplica ocorrência.');
assert.equal(second.updated.length,0,'Snapshot igual não gera atualização.');
assert.equal(Core.state(first.created[0],new Date(2026,10,23,8,15)),'pending','No horário previsto a atividade permanece no prazo, sem tolerância.');
assert.equal(Core.state(first.created[0],new Date(2026,10,23,8,16)),'overdue','Um minuto após o horário previsto a atividade fica atrasada, sem tolerância.');
assert.equal(Object.hasOwn(first.created[0].snapshot,'tolerance'),false,'Novas ocorrências não devem carregar tolerância.');

const changed={...model,activities:[{...activity,title:'Título atualizado'}]};
const pendingUpdate=Core.generate({models:[changed],assignments:[assignment],occurrences:db.occurrences},day,date.getTime());
assert.equal(pendingUpdate.updated.length,1,'Ocorrência futura pendente recebe snapshot novo.');
assert.equal(pendingUpdate.updated[0].snapshot.title,'Título atualizado');

const completed={...first.created[0],status:'done',madeAt:date.getTime()};
const immutable=Core.generate({models:[changed],assignments:[assignment],occurrences:{[completed.id]:completed}},day,date.getTime());
assert.equal(immutable.updated.length,0,'Ocorrência concluída permanece imutável.');
assert.equal(completed.snapshot.title,'Conferir setor');

assert.equal(Core.activeOn({...assignment,until:'2026-11-22'},'2026-11-23'),false,'Atribuição encerrada não gera no dia seguinte.');
assert.equal(Core.activeOn(assignment,'2026-11-23'),true);
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-25'},[{id:'ended',active:false,from:'2026-10-01',until:'2026-11-25'}]),true,'Relatório deve preservar ocorrências até a data final da atribuição encerrada.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26'},[{id:'ended',active:false,from:'2026-10-01',until:'2026-11-25'}]),false,'Relatório não pode contar ocorrências posteriores ao encerramento.');
assert.equal(Core.assignmentValidOn({assignmentId:'active',date:'2026-11-26'},[{id:'active',active:true,from:'2026-11-26'}]),true,'Relatório deve contar ocorrências da atribuição ativa.');

const performanceRows=[
 {status:'done',snapshot:{mandatory:true}},
 {status:'pending',snapshot:{mandatory:true}},
 {status:'done',snapshot:{mandatory:false}},
 {status:'dismissed',snapshot:{mandatory:true}},
 {status:'done',snapshot:{mandatory:true}}
];
assert.deepEqual(Core.progress(performanceRows),{done:2,total:3,pct:67},'O desempenho deve contar somente atividades obrigatórias não dispensadas, incluindo conclusão automática ou manual como uma única conclusão.');
assert.deepEqual(Core.progress([{status:'done',snapshot:{mandatory:false}}]),{done:0,total:0,pct:null},'Sem atividades obrigatórias, a porcentagem deve ser indisponível e não 0%.');
const performanceNow=new Date(2026,10,26,12,0,0);
const detailedPerformanceRows=[
 {status:'done',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},
 {status:'pending',date:'2026-11-25',snapshot:{mandatory:true,time:'08:00'}},
 {status:'pending',date:'2026-11-26',snapshot:{mandatory:true,time:'10:00'}},
 {status:'pending',date:'2026-11-26',snapshot:{mandatory:true,time:'14:00'}},
 {status:'pending',date:'2026-11-27',snapshot:{mandatory:true,time:'08:00'}},
 {status:'dismissed',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},
 {status:'done',date:'2026-11-26',snapshot:{mandatory:false,time:'08:00'}}
];
assert.deepEqual(Core.performance(detailedPerformanceRows,performanceNow),{done:1,overdue:2,pending:2,dismissed:1,total:5,scheduled:6,pct:20},'O painel deve separar concluídas, atrasadas, pendentes e dispensadas; dispensadas e opcionais não entram no percentual.');
assert.deepEqual(Core.performance([{status:'dismissed',date:'2026-11-26',snapshot:{mandatory:true,time:'08:00'}},{status:'done',date:'2026-11-26',snapshot:{mandatory:false,time:'08:00'}}],performanceNow),{done:0,overdue:0,pending:0,dismissed:1,total:0,scheduled:1,pct:null},'Período só com dispensadas/ opcionais deve ter percentual indisponível.');
assert.equal(Core.assignmentValidOn({assignmentId:'missing',date:'2026-11-25'},[]),true,'Ocorrências históricas devem continuar válidas para relatório mesmo se a atribuição não estiver mais presente.');
assert.equal(Core.assignmentValidOn({assignmentId:'closed',date:'2026-11-25'},[{id:'closed',from:'2026-11-01',until:'2026-11-24',active:false}]),false,'Ocorrências posteriores ao encerramento da atribuição não podem entrar no relatório.');
assert.equal(Core.assignmentValidOn({assignmentId:'closed',date:'2026-11-24'},[{id:'closed',from:'2026-11-01',until:'2026-11-24',active:false}]),true,'O histórico até a data de encerramento da atribuição deve permanecer válido.');
assert.match(indexSource,/const assignmentValid=occurrence=>[\s\S]{0,650}core\.assignmentValidOn\(occurrence,assignments\)/,'O Desempenho deve aplicar a mesma regra de validade histórica da Rotina.');
assert.match(indexSource,/períodos maiores consideram somente ocorrências efetivamente registradas[\s\S]{0,100}Ausência de registros não significa desempenho zero/,'Relatórios longos devem explicar a cobertura limitada sem transformar falta de histórico em desempenho zero.');
const historicalDb={models:[{id:'m1',activities:[{id:'a1',title:'Diária',recurrence:{type:'daily'},mandatory:true}]}],assignments:[{id:'as1',modelId:'m1',executorId:'p1',active:true,from:'2026-10-01'}],occurrences:{}};
const oldDay=Core.generate(historicalDb,'2026-11-25');
assert.equal(oldDay.created.length,1,'A geração deve criar ocorrência para dia anterior ainda dentro da janela histórica.');
const completedId=oldDay.created[0].id;historicalDb.occurrences[completedId]={...oldDay.created[0],status:'done',snapshot:{...oldDay.created[0].snapshot,title:'Snapshot histórico original'}};
const rerunOldDay=Core.generate(historicalDb,'2026-11-25');
assert.equal(rerunOldDay.created.length,0,'A geração repetida não pode duplicar ocorrência histórica.');
assert.equal(rerunOldDay.updated.length,0,'A geração histórica não pode alterar snapshot de ocorrência já existente.');
assert.equal(historicalDb.occurrences[completedId].snapshot.title,'Snapshot histórico original','O histórico concluído deve permanecer imutável.');
const endedAssignmentDb={models:historicalDb.models,assignments:[{id:'ended',modelId:'m1',executorId:'p1',active:false,from:'2026-10-01',until:'2026-11-25'}],occurrences:{}};
assert.equal(Core.generate(endedAssignmentDb,'2026-11-25').created.length,1,'Atribuição encerrada deve manter geração histórica até a data final.');
assert.equal(Core.generate(endedAssignmentDb,'2026-11-26').created.length,0,'Atribuição encerrada não pode gerar ocorrências após a data final.');


assert.deepEqual(Core.progress([{status:'done',snapshot:{mandatory:true,viaSystem:true}},{status:'done',snapshot:{mandatory:true}}]),{done:2,total:2,pct:100},'Conclusões automáticas e manuais contam uma vez por ocorrência.');
assert.match(routineSource,/const progress=items=>\{[\s\S]{0,500}o\.snapshot\?\.mandatory!==false[\s\S]{0,250}status==='done'/,'O cálculo deve centralizar a regra de obrigatoriedade e conclusão.');
assert.match(routineSource,/overall=Core\.progress\(items\)/,'O indicador geral deve usar o mesmo cálculo padronizado.');
assert.match(routineSource,/personProgress=Core\.progress\(rows\)/,'O indicador por funcionário deve usar o mesmo cálculo padronizado.');
assert.match(routineSource,/personProgress\.pct==null\?'—':progress\+'%'/,'Sem atividades obrigatórias, o cartão da pessoa deve mostrar traço em vez de 0%.');
assert.match(routineSource,/overall\.total\+' obrigatórias concluídas/,'O total exibido deve informar que a porcentagem considera atividades obrigatórias.');

assert.equal(Core.dateValue('2026-11-23'),'2026-11-23','Data sem horário deve preservar o dia do calendário.');
assert.equal(Core.dateValue('23/11/2026'),'2026-11-23','Data brasileira deve ser normalizada.');
const instant='2026-11-23T01:30:00Z';
assert.equal(Core.dateValue(instant),Core.localDate(new Date(instant)),'Timestamp ISO deve ser convertido para o dia local.');
assert.equal(Core.dateValue('data-inválida'),'','Data inválida não pode gerar ocorrência.');

assert.equal(Core.state(first.created[0],new Date(2026,10,24,0,1)),'overdue','Ocorrência do dia anterior fica atrasada após a virada local.');
assert.equal(Core.state(first.created[0],new Date(2026,10,22,23,59)),'pending','Ocorrência futura não fica atrasada antes do dia.');


const individualAssignmentDb={models:[{id:'model-individual',name:'Rotina individual',activities:[{id:'activity-individual',title:'Conferir setor',recurrence:{type:'date',date:'2026-11-30'},time:'08:00'}]}],assignments:[],occurrences:{}};
assert.equal(Core.generate(individualAssignmentDb,'2026-11-30').created.length,0,'Sem atribuição, a atividade individual não pode ser gerada para nenhum funcionário.');
individualAssignmentDb.assignments.push({id:'assignment-individual',modelId:'model-individual',executorId:'employee-1',from:'2026-11-30',until:null,active:true});
const individualOccurrences=Core.generate(individualAssignmentDb,'2026-11-30').created;
assert.equal(individualOccurrences.length,1,'Após atribuir o modelo, a atividade individual deve ser gerada imediatamente.');
assert.equal(individualOccurrences[0].executorId,'employee-1','A ocorrência deve pertencer exclusivamente ao funcionário selecionado.');
const saveModelStart=routineSource.indexOf('function saveModel()');
const saveModelEnd=routineSource.indexOf('function archiveModel(',saveModelStart);
const saveModelSource=routineSource.slice(saveModelStart,saveModelEnd);
assert.ok(saveModelSource.indexOf('db().assignments.push')<saveModelSource.indexOf('refreshPending(m)'),'A atribuição individual deve existir antes da atualização das ocorrências pendentes.');
assert.ok(saveModelSource.indexOf('refreshPending(m)')<saveModelSource.indexOf('generateDay(day(),false)'),'Salvar atividade individual deve atualizar pendências e gerar ocorrências antes da persistência.');
assert.match(routineSource,/function refreshPending\(m\)\{[^}]*o\.status!=='pending'\|\|o\.date<day\(\)/,'Ao remover uma atividade, até ocorrências já vencidas do dia devem ser canceladas, sem deixar cópias antigas visíveis.');
assert.doesNotMatch(routineSource,/function refreshPending\(m\)\{[^}]*Core\.state\(o\)!=='pending'/,'A reconciliação não pode ignorar ocorrências vencidas ao editar o modelo.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'A lista diária deve validar atribuição, modelo e atividade atual antes de exibir uma ocorrência.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,3200}e\(who\(pid\)\?\.n\|\|who\(pid\)\?\.name\|\|'Pessoa não identificada'\)/,'A lista da equipe deve identificar cada grupo pelo nome do executor da ocorrência, não pelo nome do líder.');
assert.match(routineSource,/tab==='team'\?'Progresso da equipe':'Progresso da minha rotina'/,'O resumo diário deve deixar explícito quando o total se refere à equipe e não à rotina própria.');
assert.ok(saveModelSource.includes('generateDay(day(),false)'),'Salvar uma atividade individual deve gerar a ocorrência do dia sem disparar uma gravação intermediária.');
const assignStart=routineSource.indexOf('function assign(pid)');
const assignEnd=routineSource.indexOf('function extra(pid)',assignStart);
const assignSource=routineSource.slice(assignStart,assignEnd);
assert.ok(assignSource.includes('persistRoutineAssignmentChange(pid,D=>{D.assignments.push')&&assignSource.indexOf('D.assignments.push')<assignSource.indexOf('generateDay(day(),false)'),'A atribuição de modelo no cadastro deve gerar as atividades antes de confirmar a persistência com rollback.');


const editorStart=routineSource.indexOf('function editorSheet()');
const editorEnd=routineSource.indexOf('function ',editorStart+20);
const editorSource=routineSource.slice(editorStart,editorEnd);
const activityEditorStart=routineSource.indexOf('function activityHtml(a,i)');
const activityEditorEnd=routineSource.indexOf('function ',activityEditorStart+20);
const activityEditorSource=routineSource.slice(activityEditorStart,activityEditorEnd);
assert.match(activityEditorSource,/<details class="rt-activity-accordion"/,'As atividades do editor devem ser blocos expansíveis sem criar cartões/janelas aninhados.');
assert.doesNotMatch(activityEditorSource,/<details class="[^"]*\bc\b[^"]*rt-activity-accordion/,'O acordeão não deve herdar a classe de cartão que cria aparência de janela dentro da janela.');
assert.match(editorSource,/<section class="sheet" data-sheet>[\s\S]*?d\.activities\.map\(activityHtml\)/,'O editor deve manter uma única janela principal que contém os blocos de atividade.');
assert.match(activityEditorSource,/Salvar atividade/,'Cada atividade deve ter uma ação própria para concluir sua edição.');
assert.match(editorSource,/Toque em uma atividade para editar/,'O editor deve explicar o fluxo de edição individual e salvamento final.');
assert.match(routineSource,/function activityToggle\(el\)[\s\S]{0,550}querySelectorAll\('\.rt-activity-accordion\[open\]'\)/,'Abrir uma atividade deve fechar automaticamente as outras.');
assert.match(routineSource,/function activityToggle\(el\)[\s\S]{0,500}else if\(Number\(V\.rtExpandedActivity\)===index\)\{V\.rtExpandedActivity=-1;\}/,'Fechar uma atividade manualmente deve limpar o estado expandido.');
assert.match(routineSource,/function saveActivity\(index\)\{[\s\S]{0,850}card\.open=false;if\(next\)\{next\.open=true;V\.rtExpandedActivity=index\+1;\}else\{V\.rtExpandedActivity=-1;\}updateActivityHeaders\(\);\}/,'Salvar uma atividade deve recolher o bloco atual e abrir o próximo sem recriar a janela; a última deve apenas recolher.');
assert.doesNotMatch(routineSource,/function saveActivity\(index\)\{[^}]*renderEditorPreservingScroll|function saveActivity\(index\)\{[^}]*rMenu\(/,'Salvar uma atividade não pode reconstruir a janela principal.');
assert.match(routineSource,/function updateActivityHeaders\(\)[\s\S]{0,350}Editando[\s\S]{0,250}Editar/,'Os rótulos e indicadores do cabeçalho devem acompanhar a expansão e o recolhimento.');
assert.match(routineSource,/function renderEditorPreservingScroll\(\)[\s\S]{0,450}scrollTop=top[\s\S]{0,250}requestAnimationFrame/,'Atualizar o editor deve restaurar a posição da rolagem antes e depois do próximo frame.');
assert.match(routineSource,/function chooseChecklist\(id\)[\s\S]{0,120}renderEditorPreservingScroll\(\)/,'Selecionar um modelo de checklist não deve reiniciar a posição da janela.');
assert.match(routineSource,/function importChecklist\(\)[\s\S]{0,900}V\.rtChecklist='';renderEditorPreservingScroll\(\)/,'Copiar os itens deve limpar a seleção do checklist e manter a posição da janela.');
assert.match(routineSource,/function copyActivities\(\)[\s\S]{0,350}renderEditorPreservingScroll\(\)/,'Copiar atividades de outra rotina deve preservar a posição da janela.');
assert.match(routineSource,/function addActivity\(\)[\s\S]{0,220}renderEditorPreservingScroll\(\)/,'Adicionar atividade manual deve preservar a posição e abrir a nova atividade.');
assert.match(routineSource,/root\.rtActivityToggle=activityToggle;root\.rtSaveActivity=saveActivity/,'Os controles de expansão e salvamento individual devem estar disponíveis na interface.');

console.log('PASS - verificações do núcleo de Rotina, datas locais, migração de dias e imutabilidade.');

const employeeRoutineSection=routineSource.slice(routineSource.indexOf('function personSection(p)'),routineSource.indexOf('function assign(pid)'));
assert.ok(employeeRoutineSection.includes('Rotinas atribuídas')&&employeeRoutineSection.includes('Adicionar modelo'),'O cadastro deve atribuir modelos de rotina em um único fluxo.');
assert.ok(employeeRoutineSection.includes('Core.activeOn(a,day())'),'A lista do cadastro deve mostrar somente atribuições ativas.');
assert.ok(employeeRoutineSection.includes('rt-remove-assignment')&&employeeRoutineSection.includes('rtEnd('),'Cada modelo atribuído deve ter ação X para remover a atribuição.');
assert.ok(routineSource.includes('a.until=addDays(today,-1);a.active=false'),'Remover uma atribuição deve encerrá-la sem apagar o histórico anterior.');
const endAssignmentSource=routineSource.slice(routineSource.indexOf('async function endAssignment(id)'),routineSource.indexOf('function currentPerson()',routineSource.indexOf('async function endAssignment(id)')));
assert.ok(endAssignmentSource.includes('a.until=addDays(today,-1);a.active=false'),'Remover uma atribuição deve encerrar somente a partir de hoje.');
assert.ok(!endAssignmentSource.includes("status:'dismissed'")&&!endAssignmentSource.includes('dismissedBy'),'O gestor não deve alterar ocorrências pertencentes ao funcionário ao remover uma atribuição.');
assert.match(routineSource,/function archiveModel\(id\)[\s\S]{0,900}a\.until=cutoff;a\.active=false;touch\(a\)/,'Arquivar modelo deve encerrar atribuições com data final, preservando o histórico anterior.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-25',status:'done'},endedAssignmentDb.assignments),true,'Conclusões até a data final da atribuição devem continuar válidas.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'pending'},endedAssignmentDb.assignments),false,'Ocorrências após a data final não devem voltar ao histórico ativo.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'done'},endedAssignmentDb.assignments),true,'Conclusões registradas devem permanecer no histórico mesmo após a remoção da atribuição.');
assert.equal(Core.assignmentValidOn({assignmentId:'ended',date:'2026-11-26',status:'dismissed'},endedAssignmentDb.assignments),true,'Dispensas registradas devem permanecer no histórico mesmo após a remoção da atribuição.');
assert.ok(!employeeRoutineSection.includes('rtExtra')&&!employeeRoutineSection.includes('Encerrar'),'O cadastro de funcionário não deve oferecer atividade extra nem botão Encerrar nesta área.');
assert.ok(!indexSource.includes('pExtra(_0x34c024)+ptHTML(_0x34c024)'),'O cadastro não deve renderizar em paralelo a seleção legada por quadradinhos.');

assert.match(routineSource,/await root\.stPersistRoutineAssignment\(a\)/,'Remover uma atribuição deve aguardar a confirmação da sincronização antes de informar sucesso.');
assert.match(indexSource,/window\.stPersistRoutineAssignment=async function\(assignment\)[\s\S]{0,1800}await syncFlush\(\)[\s\S]{0,500}syncMeta\.queue\.some/,'A remoção deve aguardar o envio e verificar se a operação saiu da fila.');
assert.ok(
 indexSource.includes("const previousQueue=syncMeta.queue.map(item=>({...item}));") &&
 indexSource.includes("const restoreQueue=()=>{syncMeta.queue=previousQueue;};") &&
 indexSource.includes("if(syncStorageLoadFailed){restoreQueue();throw localQueueError();}") &&
 indexSource.includes("if(!syncPersist()){restoreQueue();throw localQueueError();}") &&
 indexSource.includes("if(operation.status){restoreQueue();throw localQueueError('A alteração anterior está bloqueada para revisão. A remoção não foi aplicada.');}") &&
 indexSource.includes("await syncFlush();") &&
 indexSource.includes("if(syncMeta.queue.some(item=>item.key===key))"),
 'Fila bloqueada ou falha de persistência antes do envio restaura atribuição e fila; depois de iniciar o envio não reverte cegamente uma confirmação possivelmente aceita pelo servidor.'
);
assert.match(routineSource,/if\(error\?\.localPersistFailed\)\{Object\.assign\(a,previous\);save\(\);\}/,'Qualquer falha local antes da confirmação deve restaurar e persistir o estado anterior da atribuição.');
assert.ok(indexSource.includes("if(!row){restoreQueue();const error=new Error('A atribuição não foi encontrada na fila de dados. A remoção foi revertida.');error.localPersistFailed=true;throw error;}") && indexSource.includes("if(revision==null){restoreQueue();const error=new Error('A versão da atribuição na nuvem ainda não foi confirmada. A remoção foi revertida; sincronize e tente novamente.');error.localPersistFailed=true;throw error;}"),'Ausência de registro ou revisão confirmada deve restaurar a fila e sinalizar rollback local.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'A tela do funcionário não deve exibir ocorrências sem atribuição ativa, modelo atual ou atividade existente.');



assert.match(indexSource,/employeeRoutineModelSelect[\s\S]{0,1200}addEmployeeRoutineModel/,'O cadastro de pessoa deve permitir escolher um único modelo e adicioná-lo à lista.');
assert.match(indexSource,/function addEmployeeRoutineModel\(\)[\s\S]{0,1800}function removeEmployeeRoutineModel/,'A seleção de modelos deve permitir adicionar e retirar itens sem recarregar o cadastro.');
assert.match(indexSource,/function removeEmployeeRoutineModel[\s\S]{0,1300}input\.remove\(\)/,'Retirar um modelo da seleção deve remover também seu valor enviado ao salvamento.');
assert.match(indexSource,/\['source'\].{0,20}'employee-profile-model'[\s\S]{0,500}archivedAt/,'Excluir uma atribuição criada pelo cadastro deve desmarcar o modelo e arquivar a atribuição, preservando histórico.');
assert.match(indexSource,/selectedModels=new Set\(_0x40cc98\['ckModels'\]\)[\s\S]{0,700}row\['archivedAt'\]=today\(\)/,'Salvar o cadastro deve arquivar atribuições de modelos que foram retiradas da seleção.');
assert.doesNotMatch(indexSource,/function ensureAssignedChecklistsInRotinas\s*\(/,'A conversão automática de atribuições antigas deve permanecer removida; a Rotina atual administra atribuições nativas.');


const canMarkSource=routineSource.slice(routineSource.indexOf('function canMark(o)'),routineSource.indexOf('function list(ids)'));
assert.ok(canMarkSource.includes("o.status==='dismissed'")&&canMarkSource.includes('o.viaSystem')&&canMarkSource.includes("role=identity.role||profile.role;if(['master','admin','gerente'].includes(role))return false")&&canMarkSource.includes("permissions.has('r:rot')")&&canMarkSource.includes("String(person.id)===String(o.executorId)")&&canMarkSource.includes("permissions.has('r:eqp')")&&canMarkSource.includes('visibleTeam().some'),'A marcação deve seguir a permissão do servidor: acesso total apenas visualiza; a própria pessoa ou sua equipe autorizada pode marcar, sem liberar ocorrências automáticas ou dispensadas.');
assert.match(routineSource,/function card\(o\)[\s\S]{0,260}allowed=canMark\(o\)/,'A interface deve ocultar ações de marcar/dispensar para perfis sem autorização.');
assert.match(routineSource,/async function dismiss\(id\)[\s\S]{0,140}!canMark\(o\)/,'A dispensa também deve validar autorização antes de alterar a ocorrência.');
assert.match(routineSource,/async function complete\(id\)[\s\S]{0,140}!canMark\(o\)/,'A conclusão deve validar autorização antes de salvar foto ou alterar a ocorrência.');
assert.match(routineSource,/function detailsSheet\(\)[\s\S]{0,350}allowed=canMark\(o\)/,'A janela de detalhes só deve oferecer ações para quem pode marcar a atividade.');
assert.match(routineSource,/async function undoComplete\(id\)[\s\S]{0,180}status!=='done'[\s\S]{0,100}!canMark\(o\)/,'A desmarcação deve exigir a mesma autorização da marcação.');
assert.match(routineSource,/async function toggleComplete\(id\)[\s\S]{0,160}!canMark\(o\)/,'O alternador não deve aceitar ações de quem apenas consegue visualizar a equipe.');

const performanceBreakdown=Core.performance([
 {date:'2026-11-24',status:'done',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-25',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-26',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-27',status:'pending',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-25',status:'dismissed',snapshot:{mandatory:true,time:'08:00'}},
 {date:'2026-11-24',status:'done',snapshot:{mandatory:false,time:'08:00'}}
],new Date(2026,10,26,12,0));
assert.deepEqual(performanceBreakdown,{done:1,overdue:2,pending:1,dismissed:1,total:4,scheduled:5,pct:25},'O desempenho deve separar concluídas, atrasadas, pendentes e dispensadas; dispensadas ficam fora do denominador e atividades opcionais não entram.');
assert.deepEqual(Core.performance([{status:'dismissed',date:'2026-11-25',snapshot:{mandatory:true}}],new Date(2026,10,26,12,0)),{done:0,overdue:0,pending:0,dismissed:1,total:0,scheduled:1,pct:null},'Quando todas as atividades forem dispensadas, o percentual deve ser indisponível.');
assert.match(routineSource,/const performance=\s*\(items,now=new Date\(\)\)=>/,'O núcleo deve centralizar a classificação do desempenho.');
assert.match(routineSource,/const all=Core\.performance\(rows\)/,'O painel de desempenho deve usar o resumo padronizado.');
const historySource=routineSource.slice(routineSource.indexOf('function historyScreen()'),routineSource.indexOf('function todayScreen()'));
assert.doesNotMatch(historySource,/o\.status!=='dismissed'/,'O histórico não deve filtrar dispensadas antes de calcular seus indicadores.');
assert.match(routineSource,/all\.overdue[\s\S]{0,200}all\.dismissed/,'O resumo deve exibir atrasadas e dispensadas.');


assert.deepEqual(Core.calendarWeek('2026-11-27'),['2026-11-22','2026-11-23','2026-11-24','2026-11-25','2026-11-26','2026-11-27','2026-11-28'],'A semana compacta deve iniciar no domingo e manter datas locais.');
assert.equal(Core.calendarMonthGrid('2026-11-27').length,42,'A grade mensal deve manter seis semanas para não saltar de altura entre meses.');
assert.equal(Core.calendarMonthGrid('2026-11-27')[0],'2026-11-01','O calendário mensal deve começar no domingo da primeira semana do mês.');
assert.equal(Core.calendarShiftMonth('2026-01-31',1),'2026-02-28','Avançar mês deve limitar o dia ao último dia existente no mês de destino.');
assert.equal(Core.activeOn({from:'2026-12-01',active:true},'2026-12-01'),true,'Uma atribuição que começa no futuro deve ser reutilizada ao criar atividade nessa data.');
assert.equal(Core.activeOn({from:'2026-12-01',active:true},'2026-11-30'),false,'Uma atribuição futura não deve ser considerada ativa antes do início.');

assert.match(routineSource,/const calendarWeek=date=>[\s\S]{0,450}getDay\(\)/,'O cálculo da semana deve usar datas locais e semana iniciada no domingo.');
assert.match(routineSource,/const calendarMonthGrid=date=>[\s\S]{0,650}Array\.from\(\{length:42\}/,'O mês deve renderizar uma grade estável de seis semanas.');
assert.match(routineSource,/function calendarItemsOn\(date,ids\)[\s\S]{0,1000}const previews=Core\.generate\(D,date\)\.created\.filter/,'O calendário deve pré-visualizar atividades de qualquer data sem gravá-las antecipadamente.');
assert.doesNotMatch(routineSource,/const previews=date>=day\(\)\?Core\.generate/,'A prévia do calendário não deve ser limitada às datas atuais e futuras.');
const historicalPreviewDb={models:[{id:'m-hist',name:'Rotina histórica',activities:[{id:'a-hist',title:'Atividade histórica',recurrence:{type:'daily',startDate:'2026-01-01'},time:'08:00'}]}],assignments:[{id:'as-hist',modelId:'m-hist',executorId:'p-hist',from:'2026-01-01',active:true}],occurrences:{}};
const historicalPreviewBefore=JSON.stringify(historicalPreviewDb);
const historicalPreview=Core.generate(historicalPreviewDb,'2026-01-02');
assert.equal(historicalPreview.created.length,1,'Uma recorrência ativa deve aparecer como prévia em uma data passada sem ocorrência materializada.');
assert.equal(historicalPreview.created[0].date,'2026-01-02','A prévia histórica deve respeitar a data selecionada.');
assert.equal(JSON.stringify(historicalPreviewDb),historicalPreviewBefore,'Gerar prévia histórica não pode gravar nem alterar dados locais.');
assert.match(routineSource,/function calendarMarkup\(ids,canCreate\)[\s\S]{0,3000}aria-pressed/,'Os dias do calendário devem ter estado selecionado acessível.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,2800}card\(o\)[\s\S]{0,1000}Programada/,'O painel inferior deve exibir registros existentes e prévias de atividades futuras.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,1800}snapshot\?\.modelName\|\|'Rotina'/,'O painel do dia deve identificar o modelo de Rotina de cada atividade.');
assert.match(routineSource,/calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine,[\s\S]{0,400}canManageModels\(\)&&routineRole\(\)==='gerente'/,'A criação rápida no calendário deve ficar restrita à Gerência, que pode administrar modelos.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,1500}recurrence:\{type:'date',date,startDate:date\}/,'Nova atividade deve começar como pontual na data escolhida e permitir alterar a recorrência no editor.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,1800}source==='manual-extra'[\s\S]{0,700}V\.rtDraft\.activities\.push/,'Novas atividades devem reutilizar o modelo extra individual existente, evitando duplicar atribuições.');
assert.match(routineSource,/function calendarNewActivity\(\)[\s\S]{0,900}Core\.activeOn\(a,date\)/,'A criação no calendário deve reutilizar a atribuição válida na data selecionada, não apenas na data de hoje.');
assert.match(routineSource,/function list\(ids\)\{[\s\S]{0,400}Core\.occurrenceCurrentOn\(o,D\.assignments,D\.models,day\(\)\)/,'Ocorrências pendentes sem atribuição ativa, modelo atual ou atividade correspondente não devem reaparecer na lista diária.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,3000}calendarMarkup\(master\?\(S\.team\|\|\[\]\)\.filter\(x=>x\.active!==false&&!x\.archivedAt\)\.map\(x=>String\(x\.id\)\):tab==='team'\?teamIds:mine/,'O calendário deve incluir funcionários e administradores com Rotina própria no acesso total e respeitar Minha rotina/Equipe nos demais perfis.');
assert.match(routineSource,/V\.sh==='routine-calendar'[\s\S]{0,300}calendarSheet\(\)/,'O painel do calendário deve usar o gerenciador de janelas existente.');
assert.match(routineSource,/function calendarTouchEnd\(event\)[\s\S]{0,500}calendarShift\(end<start\?1:-1\)/,'O calendário deve aceitar deslize horizontal para navegar.');
assert.match(routineSource,/\.rt-calendar-day\{[\s\S]{0,500}min-height:58px/,'Os dias do calendário devem manter área de toque confortável.');
assert.match(routineSource,/\.rt-calendar-dot\.is-late\{background:var\(--no\)\}[\s\S]{0,160}\.is-pending\{background:var\(--pr\)\}[\s\S]{0,100}\.is-done\{background:var\(--ok\)\}/,'Os indicadores devem distinguir atrasadas, pendentes e concluídas por cor.');
assert.match(routineSource,/\.rt-calendar-sheet>\.sheet-body\{flex:1 1 auto!important;min-height:0;max-height:100%;overflow-y:auto/,'O calendário deve reservar o espaço restante da janela para uma área interna rolável, mesmo quando há muitas atividades.');
assert.match(routineSource,/function calendarSheet\(\)[\s\S]{0,1800}<div class="sheet-body">[\s\S]{0,2000}<\/div><\/section>/,'O conteúdo do calendário deve usar exatamente a classe sheet-body que recebe a rolagem interna.');
assert.match(routineSource,/\.rt-calendar-sheet\{[^}]*display:flex;flex-direction:column/,'O calendário deve herdar o limite de altura e os pontos de expansão do gerenciador global.');
assert.match(routineSource,/\.rt-calendar-sheet-head\{position:sticky;top:0/,'O cabeçalho e o botão de fechar do calendário devem permanecer acessíveis durante a rolagem.');
assert.match(routineSource,/\.rt-details-sheet\{[^}]*overflow:hidden/,'A janela de detalhes deve deixar a rolagem para o corpo interno, sem competir com o gesto de arrastar.');
assert.match(routineSource,/\.rt-details-sheet>\.sheet-body\{[^}]*overflow-y:auto/,'Os detalhes devem continuar roláveis dentro do limite global da janela.');
assert.doesNotMatch(routineSource,/\.rt-details-sheet\{[^}]*max-height:calc\(100(?:dvh|svh)/,'A janela de detalhes não deve ultrapassar o limite global de aproximadamente metade da tela.');
assert.doesNotMatch(routineSource,/\.rt-details-sheet\{[^}]*--extra:0px/,'A janela de detalhes não deve zerar a expansão elástica controlada pelo gerenciador global.');
assert.match(indexSource,/\.sheet\{display:flex;flex-direction:column;box-sizing:border-box;height:auto;overflow:hidden;transition:max-height 320ms/,'Todas as janelas devem crescer conforme o conteúdo e limitar o excesso ao corpo rolável.');
assert.match(indexSource,/\.sheet-body\{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain/,'Todas as janelas devem rolar internamente quando atingirem o limite de altura.');
assert.match(indexSource,/max-height:calc\(48svh \+ var\(--extra\)\)/,'O limite global mobile deve considerar a área visível com as barras do navegador abertas, mantendo o conteúdo excedente rolável.');
assert.doesNotMatch(routineSource,/function toggleTeamPerson\(pid\)[\s\S]{0,1400}scrollIntoView/,'A expansão não deve forçar a rolagem da página nem provocar reposicionamento global.');
assert.match(routineSource,/function todayScreen\(\)[\s\S]{0,5000}expanded=String\(V\.rtExpandedPerson\|\|'\'\)===pid[\s\S]{0,500}aria-expanded/,'A renderização deve refletir o estado expandido em uma única pessoa e manter aria-expanded sincronizado.');
assert.ok(routineSource.includes("class=\"c rt-person-card\" id=\"rt-person-card-\'+e(pid)"),'Cada pessoa deve ter um alvo estável para revelar suas atividades após a expansão.');
assert.ok(routineSource.includes(String.raw`onclick="rtToggleTeamPerson(\'`)&&routineSource.includes(String.raw`+e(pid)+'\')"`),'A expansão da equipe deve usar o controlador que revela as atividades na tela.');
assert.doesNotMatch(routineSource,/calendarWeek[\s\S]{0,1000}toISOString/,'O calendário não deve converter datas locais usando toISOString.');
assert.match(routineSource,/function ensureRoutinePermission\(pid\)[\s\S]{0,350}includes\('r:rot'\)/,'A atribuição de atividades individuais deve garantir a permissão de Rotina ao funcionário.');
assert.match(routineSource,/function saveModel\(\)[\s\S]{0,3000}if\(target\)[\s\S]{0,300}source:'manual-extra'[\s\S]{0,250}ensureRoutinePermission\(target\)/,'Salvar uma atividade extra individual deve criar a atribuição e conceder r:rot antes de sincronizar.');
assert.match(routineSource,/function assign\(pid\)[\s\S]{0,1200}ensureRoutinePermission\(pid\)/,'A atribuição de um modelo também deve usar a mesma regra de permissão.');

assert.match(indexSource,/set rRot\(value\)\{rRot=value;const entry=TABS\.find\(item=>item\[0\]==='rot'\);if\(entry\)entry\[3\]=value;if\(EMPR\)EMPR\.rot=value\}/,'A substituição da tela Rotina deve atualizar o menu principal e a rota de funcionário.');
assert.match(indexSource,/set rRotEmp\(value\)\{rRotEmp=value;if\(EMPR\)EMPR\.rot=value\}/,'A tela de Rotina do funcionário deve apontar para o módulo nativo após sua inicialização.');
assert.match(routineSource,/bridge\.rRot=todayScreen;bridge\.rRotReg=modelPage;bridge\.rRotEmp=todayScreen/,'O módulo nativo deve registrar as três telas depois de carregar o núcleo.');
assert.match(indexSource,/function perfRoutineStats\([\s\S]{0,800}window\.SuperTudoRoutineCore[\s\S]{0,300}core\.performance\(rows\)/,'O painel de desempenho deve consumir o núcleo nativo da Rotina para calcular os resultados.');

assert.match(routineSource,/function visibleTeam\(\)\{const rootPerson=currentPerson\(\);if\(!rootPerson\|\|typeof teamOf!=='function'\)return\[\];const result=\[\],seen=new Set\(\[String\(rootPerson\.id\)\]\),queue=\[rootPerson\];while\(queue\.length\)/,'A equipe visível deve incluir os subordinados em todos os níveis, sem repetir pessoas nem entrar em ciclos.');
assert.match(routineSource,/permissions\.has\('r:eqp'\)&&visibleTeam\(\)\.some\(member=>String\(member\.id\)===String\(o\.executorId\)\)/,'Líderes com permissão de equipe podem marcar atividades dos subordinados visíveis.');
const syncRoutinePermissionSource=indexSource.slice(indexSource.indexOf('function syncCanWrite('),indexSource.indexOf('function syncQueueChanges('));
assert.match(syncRoutinePermissionSource,/module==='routineModels'\)return\['master','admin','gerente'\]\.includes\(role\)/,'Somente perfis administrativos podem sincronizar modelos de Rotina.');
assert.match(syncRoutinePermissionSource,/module==='routineAssignments'\)return\['master','admin','gerente'\]\.includes\(role\)\|\|\(role==='encarregado'&&permissions\.includes\('r:rot'\)&&permissions\.includes\('r:eqp'\)\)/,'Atribuições de Rotina exigem acesso administrativo ou perfil de liderança com as duas permissões necessárias.');
assert.match(syncRoutinePermissionSource,/if\(kind==='r:rot'\)return!\['master','admin','gerente'\]\.includes\(role\)&&\(permissions\.includes\('r:rot'\)\|\|\(Array\.isArray\(profile\.perm\)&&profile\.perm\.includes\('r:rot'\)\)\)/,'A fila deve manter Master, Admin e Gerência em leitura para ocorrências pessoais e aceitar funcionários/líderes autorizados.');
assert.doesNotMatch(routineSource,/!x\.adm&&x\.active!==false&&!x\.archivedAt/,'O painel de acesso total deve permitir exibir uma rotina atribuída ao próprio administrador.');


const completionSource=routineSource.slice(routineSource.indexOf('async function complete('),routineSource.indexOf('async function undoComplete('));
const undoCompletionSource=routineSource.slice(routineSource.indexOf('async function undoComplete('),routineSource.indexOf('async function toggleComplete('));
const dismissSource=routineSource.slice(routineSource.indexOf('async function dismiss('),routineSource.indexOf('function restoreOccurrence('));
assert.match(routineSource,/function restoreOccurrence\(occurrence,previous\)[\s\S]{0,350}Object\.assign\(occurrence,previous\)/,'Falhas ao salvar uma ocorrência devem restaurar todos os campos anteriores e remover campos parciais.');
assert.match(completionSource,/const previous=\{\.\.\.o\};let savedPhoto=null/,'A conclusão deve guardar o estado anterior antes de alterar a ocorrência.');
assert.match(completionSource,/Object\.assign\(o,\{status:'done',madeAt:Date\.now\(\),madeBy:mid\|\|'unknown',madeByName:/,'A conclusão em nome de um repositor deve registrar quem marcou sem trocar o executor original da ocorrência.');
assert.doesNotMatch(completionSource,/executorId\s*:/,'A conclusão por um superior não pode transferir a atividade para o usuário que marcou; ela continua pertencendo ao executor atribuído.');
assert.ok(completionSource.indexOf('if(!save())')<completionSource.indexOf("refreshTaskRow(id,'is-completing')"),'A interface só pode mostrar a conclusão depois da confirmação de gravação local.');
assert.match(completionSource,/if\(!save\(\)\)\{[\s\S]{0,180}restoreOccurrence\(o,previous\)/,'Se a gravação local falhar, a conclusão deve voltar ao estado anterior.');
assert.match(completionSource,/if\(savedPhoto\)try\{await deletePhoto\(savedPhoto\.id,savedPhoto\.path\)/,'A foto enviada deve ser limpa se a conclusão não puder ser salva localmente.');
assert.ok(undoCompletionSource.indexOf('if(!save())')<undoCompletionSource.indexOf('await forgetLocalPhoto(photoId)')&&!undoCompletionSource.includes('deletePhoto('), 'Ao desmarcar, a cópia local só pode ser removida depois da gravação e o arquivo remoto deve ser preservado.');
assert.match(undoCompletionSource,/if\(!save\(\)\)\{restoreOccurrence\(o,previous\);return;\}/,'Se a desmarcação não puder ser salva, a conclusão e a foto devem permanecer associadas.');
assert.match(dismissSource,/if\(!save\(\)\)\{restoreOccurrence\(o,previous\);return;\}/,'Dispensar uma atividade também deve restaurar o estado anterior se a gravação local falhar.');
assert.match(routineSource,/async function endAssignment\(id\)[\s\S]{0,450}previous=\{\.\.\.a\}[\s\S]{0,900}if\(error\?\.localPersistFailed\)\{Object\.assign\(a,previous\);save\(\);\}/,'Qualquer falha local antes da confirmação deve restaurar e persistir o estado anterior da atribuição.');
assert.match(indexSource,/if\(!save\(\)\)\{restoreQueue\(\);const error=new Error\('Não foi possível salvar a alteração neste aparelho\.'\);error\.localPersistFailed=true;throw error;\}/,'A persistência deve restaurar a fila anterior e identificar falha local para permitir rollback seguro da atribuição.');

const saveModelRollbackSource3=routineSource.slice(routineSource.indexOf('function saveModel('),routineSource.indexOf('function archiveModel('));
assert.match(saveModelRollbackSource3,/const before=\{models:clone\(D\.models\),assignments:clone\(D\.assignments\),occurrences:clone\(D\.occurrences\),sectorHierarchy:/,'Salvar uma atividade individual deve guardar o estado anterior de modelos, atribuições, ocorrências e setores.');
assert.match(saveModelRollbackSource3,/if\(!save\(\)\)throw new Error/,'A tela de atividade individual só pode fechar depois de confirmar a gravação local.');
assert.match(saveModelRollbackSource3,/S\.routineModels=before\.models;[\s\S]{0,220}S\.routineAssignments=before\.assignments;[\s\S]{0,220}S\.routineOccurrences=before\.occurrences/,'Falha ao salvar uma atividade individual deve restaurar modelos, atribuições e ocorrências.');
assert.ok(saveModelRollbackSource3.indexOf('if(!save())')<saveModelRollbackSource3.indexOf('V.rtDraft=null'),'O rascunho individual deve permanecer aberto até o salvamento local ser confirmado.');

assert.match(routineSource,/function canSee\(id\)\{if\(canManageModels\(\)\)return true;if\(typeof isFullAccess==='function'&&isFullAccess\(\)\)return true/,'Perfis de acesso total devem continuar visualizando a equipe mesmo sem permissão para marcar ocorrências pessoais.');


const routineRoleSource=routineSource.slice(routineSource.indexOf('function routineRole()'),routineSource.indexOf('function currentPerson()'));
assert.match(routineRoleSource,/function canManageModels\(\)\{return\['master','admin','gerente'\]\.includes\(routineRole\(\)\);\}/,'Somente Master, Admin e Gerência podem criar ou editar modelos.');
assert.match(routineRoleSource,/role==='encarregado'&&permissions\.has\('r:rot'\)&&permissions\.has\('r:eqp'/,'Encarregados precisam de r:rot e r:eqp para atribuir modelos à própria equipe.');
assert.match(routineRoleSource,/team\(\)\.some\(member=>String\(member\.id\)===String\(pid\)\)/,'A atribuição de encarregados deve ficar limitada aos subordinados diretos, como exige a política do servidor.');
assert.match(routineSource,/function modelPage\(\)[\s\S]{0,1600}canEdit\?'<div class="row"><button class="bt g" onclick="V\.rotChecklistHub=true;R\(\)">/,'A tela de modelos só deve exibir ações administrativas para quem pode editar modelos.');
assert.match(routineSource,/function personSection\(p\)[\s\S]{0,1700}canAssign\?'<div class="u-mt8"><label>Modelo de rotina/,'A atribuição e remoção devem aparecer no cadastro somente para quem pode atribuir àquela pessoa.');
assert.match(routineSource,/function newModel\(\)\{if\(!canManageModels\(\)\)/,'A criação de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function editModel\(id\)\{if\(!canManageModels\(\)\)/,'A edição de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function duplicateModel\(id\)\{if\(!canManageModels\(\)\)/,'A duplicação de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function saveModel\(\)\{\s*if\(!canManageModels\(\)\)/,'O salvamento de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/function archiveModel\(id\)\{\s*if\(!canManageModels\(\)\)/,'O arquivamento de modelos deve validar a permissão também na função interna.');
assert.match(routineSource,/async function endAssignment\(id\)[\s\S]{0,250}!canAssignModels\(a\.executorId\)/,'O encerramento de atribuições deve validar o acesso à pessoa responsável.');
assert.match(routineSource,/if\(!model\)\{\s*if\(!canManageModels\(\)\)/,'Encarregados só podem atribuir checklists que já tenham um modelo criado pela gestão.');


assert.match(routineSource,/async function undoComplete\(id\)[\s\S]{0,900}forgetLocalPhoto\(photoId\)[\s\S]{0,250}if\(!refreshTaskRow/,'Desfazer uma conclusão deve remover apenas a cópia local da foto, preservando o arquivo remoto até a atualização ser confirmada.');

const undoCompleteSource=routineSource.slice(routineSource.indexOf('async function undoComplete'),routineSource.indexOf('async function toggleComplete'));
assert.ok(undoCompleteSource.includes('forgetLocalPhoto(photoId)')&&!undoCompleteSource.includes('deletePhoto('),'Desfazer uma conclusão não pode excluir a foto remota antes da confirmação da sincronização.');

}
assert.match(indexSource,/function lStat\(personRecord\)[\s\S]{0,900}teamDone=reports\.reduce\(\(sum,row\)=>sum\+row\.dn,0\)[\s\S]{0,300}teamTotal=reports\.reduce\(\(sum,row\)=>sum\+row\.tk\.length,0\)/,'O progresso da equipe deve somar ocorrências concluídas e planejadas, sem tirar média simples dos percentuais individuais.');
assert.match(indexSource,/combinedTotal=own\.tk\.length\+teamTotal,combinedDone=own\.dn\+teamDone[\s\S]{0,180}pct:combinedTotal\?combinedDone\/combinedTotal:null/,'O progresso combinado do líder deve ser ponderado pelo total de atividades, incluindo as próprias.');
