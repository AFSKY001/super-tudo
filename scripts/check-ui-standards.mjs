import { parse } from 'acorn';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const read = file => fs.readFile(path.join(root, file), 'utf8');
const failures = [];

const [html, rules, agent, sw, packageJson, packageLock, routine, publicEvaluation] = await Promise.all([
  read('index.html'),
  read('docs/UI-DESIGN-SYSTEM.md'),
  read('AGENTS.md'),
  read('sw.js'),
  read('package.json'),
  read('package-lock.json'),
  read('routine.js'),
  read('avaliacao.html')
]);

const pkg = JSON.parse(packageJson);
const lock = JSON.parse(packageLock);
const sourceVersion = html.match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
const cacheVersion = sw.match(/const CACHE_NAME\s*=\s*['"]super-tudo-v([^'"]+)['"]/);

const localDateStart = html.indexOf('iso=_0x2dac08=>String(_0x2dac08.getFullYear())');
const localDateEnd = html.indexOf(',today=()=>iso(new Date())', localDateStart);
const localDateHelper = localDateStart >= 0 && localDateEnd > localDateStart ? html.slice(localDateStart, localDateEnd) : '';

const requireCheck = (condition, message) => {
  if (!condition) failures.push(message);
};

const contrastRatio = (foreground, background) => {
  const luminance = hex => {
    const channels = hex.replace('#','').match(/.{2}/g).map(value => parseInt(value,16)/255);
    const linear = channels.map(value => value <= 0.04045 ? value/12.92 : ((value+0.055)/1.055)**2.4);
    return 0.2126*linear[0] + 0.7152*linear[1] + 0.0722*linear[2];
  };
  const values = [luminance(foreground),luminance(background)].sort((a,b)=>b-a);
  return (values[0]+0.05)/(values[1]+0.05);
};

requireCheck(
  /\.reg-menu-tile,\.reg-menu-screen\.launch-menu \.reg-menu-tile\{[^}]*padding:var\(--ui-card-padding\)!important;[^}]*border-radius:var\(--ui-card-radius\)!important;[^}]*background:var\(--ui-card-surface,var\(--ui-card-background\)\)!important;[^}]*box-shadow:var\(--ui-card-shadow\)!important;/s.test(html) &&
  html.includes('padding:13px!important;border-radius:14px!important'),
  'Menu shortcut cards must reuse the global card surface, border, radius and shadow tokens, with the same compact mobile geometry.'
);
requireCheck(
  !html.includes('min-height:78px;padding:11px 12px;gap:10px;border:1px solid var(--bd);border-radius:9px;background:var(--cd);box-shadow:none') && !html.includes('min-height:72px;padding:9px'),
  'Superseded compact menu-tile overrides must not reintroduce legacy border, radius and surface values over the shared token rule.'
);

requireCheck(
  html.includes('--ui-card-surface:var(--ui-dashboard-card-surface);') &&
  html.includes(':not(.page-content .c .c)') &&
  html.includes('background:var(--ui-card-surface,var(--ui-card-background))!important;') &&
  html.includes('.page-content .c .c,') &&
  html.includes('background:var(--sf)!important;'),
  'Primary cards across menus and submenus must share the subtle blue-violet surface while nested cards remain neutral.'
);
requireCheck(
  html.includes('--ui-card-border:color-mix(in srgb,var(--bd) 42%,transparent);') &&
  html.includes('--ui-card-radius:16px;') &&
  html.includes('--ui-card-inner-radius:max(0px,calc(var(--ui-card-radius) - var(--ui-card-nested-padding)));') &&
  html.includes('margin:var(--ui-card-margin)!important;') &&
  html.includes('padding:var(--ui-card-padding)!important;') &&
  html.includes('background:var(--ui-card-surface,var(--ui-card-background))!important;') &&
  html.includes('box-shadow:var(--ui-card-shadow)!important;') &&
  html.includes('padding:var(--ui-card-nested-padding)!important;') &&
  (html.match(/\.c:not\(\.dashboard-home \.c \.c\):not\(\.dashboard-home>\.dashboard-widget \.c\):not\(\.page-content \.c \.c\),details,\.page-content \.c:not\(\.dashboard-home \.c \.c\):not\(\.dashboard-home>\.dashboard-widget \.c\):not\(\.page-content \.c \.c\)\{/g)||[]).length===2 && html.includes('padding:13px!important;border-radius:14px!important') &&
  html.includes('.c .c{') &&
  html.includes('border-radius:max(0px,calc(var(--ui-card-radius) - var(--ui-card-nested-padding)))!important;') &&
  html.includes('border:1px solid color-mix(in srgb,var(--bd) 58%,transparent)!important;') &&
  html.includes('@media(forced-colors:active)'),
  'The effective global card rule must use the shared translucent border/surface, exclude nested cards, and preserve concentric radii plus high-contrast boundaries.'
);


requireCheck(
  html.includes('.page-shell{width:100%;max-width:1180px;') &&
  html.includes('.page-heading h1{font:750 clamp(21px,3vw,27px)/1.2 var(--fn)') &&
  html.includes('.page-content h2{font:700 16px/1.3 var(--fn)'),
  'All authenticated routes must retain the shared page shell, heading hierarchy and content typography.'
);

requireCheck(
  html.includes('content:"ÁREA ATUAL"') &&
  html.includes('aria-label="Conta conectada"') &&
  html.includes('class="config-profile-username"') &&
  html.includes('class="config-profile-role"') &&
  !html.includes('account-indicator'),
  'Authenticated module headings must be shared and account identity (name, username and role) must appear only in Settings.'
);


requireCheck(
  html.includes('function bar(value){') && html.includes('role="progressbar"') && html.includes('<svg viewBox="0 0 100 6"') && html.includes('width=') && html.includes('.bar svg{display:block;width:100%;height:100%}') && html.includes('.bar rect{fill:var(--ok)}'),
  'The shared progress-bar renderer must be declared before login can transition into the application and must not require inline styles.'
);


requireCheck(
  html.includes('const annualRoutineIndex=perfRoutineOccurrenceIndex(months[0].start,months[months.length-1].end);') &&
  html.includes('const monthlyRoutineIndexes=new Map(months.map(month=>[month.key,new Map()]));') &&
  html.includes('monthlyRoutineIndexes.get(month.key)') &&
  html.includes('perfActivityAggregate(people,month.start,month.end,monthlyRoutineIndexes.get(month.key),performanceIndexes.get(month.key))'),
  'Annual activity report must scan routine occurrences once and distribute them into month-specific indexes.'
);

requireCheck(
  html.includes('function perfPerformanceIndexesByMonth(people,months)') &&
  html.includes('const monthByKey=new Map(months.map(month=>[month.key,month]));') &&
  html.includes('const performanceIndexes=perfPerformanceIndexesByMonth(people,months);') &&
  html.includes('performanceIndexes.get(month.key)'),
  'Monthly evolution and annual performance reports must index checklist runs and evaluations once across the selected months.'
);

requireCheck(
  html.includes('function perfActivityAggregate(people,startDate,endDate,sharedRoutineIndex,sharedPerformanceIndex)') &&
  html.includes('const routineIndex=sharedRoutineIndex||perfRoutineOccurrenceIndex(startDate,endDate);') &&
  html.includes('const performanceIndex=sharedPerformanceIndex||perfPerformanceIndex(people,startDate,endDate);') &&
  html.includes('sharedCurrentRoutineIndex=perfRoutineOccurrenceIndex') &&
  html.includes('sharedPreviousRoutineIndex=perfRoutineOccurrenceIndex') &&
  html.includes("perfActivityAggregate(_0x240169,_0x1ecadf['start'],_0x1ecadf['end'],sharedCurrentRoutineIndex)") &&
  html.includes('perfManagementSectorAlertsHTML(_0x38852e)') &&
  html.includes('currentRoutineIndex=perfRoutineOccurrenceIndex') &&
  html.includes('previousPerformanceIndex=perfPerformanceIndex') &&
  html.includes('currentPerformanceIndex=perfPerformanceIndex(_0x904eca') &&
  html.includes('previousPerformanceIndex=perfPerformanceIndex(_0x904eca') &&
  html.includes('currentPerformanceIndex=perfPerformanceIndex(_0x904eca') &&
  html.includes('previousPerformanceIndex=perfPerformanceIndex(_0x904eca') &&
  html.includes("perfActivityForPerson(_0x561aa1,_0xd34515['start'],_0xd34515['end'],currentRoutineIndex,currentPerformanceIndex)") &&
  html.includes("perfActivityForPerson(_0x561aa1,_0xd34515['prevStart'],_0xd34515[_0x26c294(0x2b4)],previousRoutineIndex,previousPerformanceIndex)"),
  'Performance views must reuse period indexes across sectors, management alerts, and leader-team comparisons.'
);

requireCheck(/^\d+\.\d+\.\d+$/.test(String(pkg.version || '')), 'package.json must contain a semantic application version.');
requireCheck(html.includes("'trf':{'n':'Transformação'") && !html.includes("'trf'!==_0x24d848") && html.includes('Restauração de Transformação de produtos'), 'Transformação must remain available in Registro > Lançamentos with its preserved form and release note.');
requireCheck(html.includes("'trf':'<path d=\"M4 7h15l-3-3m3 3-3 3M20 17H5l3 3m-3-3 3-3\"/>'"), 'Transformação must have a registered vector icon in the shared launch icon map.');
requireCheck(lock.version === pkg.version && lock.packages?.['']?.version === pkg.version, 'package-lock.json root versions must match package.json.');
requireCheck(sourceVersion?.[1] === pkg.version, 'index.html APP_VERSION must match package.json.');
const loginStart=html.indexOf('async function doLogin(){');
const loginEnd=html.indexOf('}const pdn=',loginStart);
const loginFlow=loginStart>=0&&loginEnd>loginStart?html.slice(loginStart,loginEnd):'';
requireCheck(loginFlow.includes('V.wel=null;V.me=null;V.cloudIdentity=null;V.sbSession=null;') &&
 loginFlow.includes('localStorage.removeItem(\'st_auth_state\')') &&
 loginFlow.includes('supa.auth.signOut({scope:\'local\'})') &&
 loginFlow.includes('V.authChecking=false;V.authRestoring=false;') &&
 loginFlow.includes('authWithTimeout('),
 'A falha em qualquer etapa do login deve limpar o estado intermediário, encerrar a sessão parcial sem bloquear a interface e retornar ao formulário.');
requireCheck(loginFlow.includes('authenticatedSession.user?.id') &&
 loginFlow.includes('String(profile.id||\'\')') &&
 loginFlow.includes('localStorage.setItem(\'st_auth_state\''),
 'O login só pode persistir e abrir a conta depois de confirmar que a sessão corresponde ao perfil autenticado.');

const restoreStart=html.indexOf('async function restoreLogin(){');
const restoreEnd=html.indexOf('}R(),restoreLogin()',restoreStart);
const restoreFlow=restoreStart>=0&&restoreEnd>restoreStart?html.slice(restoreStart,restoreEnd):'';
requireCheck(restoreFlow.includes("String(session.user?.id||'')===String(identity?.id||'')") &&
 restoreFlow.includes("if(identity.role==='encarregado')") &&
 restoreFlow.includes("await authWithTimeout(supa.auth.signOut({scope:'local'})"),
 'Session restoration must validate the saved identity, avoid unnecessary team downloads for administrators and managers, and finish local sign-out before returning to the login form.');
requireCheck(loginFlow.includes('if(V.lgL)return;') &&
 loginFlow.includes('await authWithTimeout(') &&
 loginFlow.includes("supa.auth.signOut({scope:'local'})"),
 'Login submission must be single-flight and await cleanup after a partial authentication failure before allowing a retry.');


requireCheck(cacheVersion?.[1] === pkg.version, 'sw.js cache version must match package.json.');
requireCheck(/<script src="\/routine\.js\?v=\d+\.\d+\.\d+&ui=20261205"><\/script>/.test(html) && /'routine.js'/.test((await read('scripts/build-protected.mjs'))), 'Unified routine module must be loaded and included in the protected deployment.');
requireCheck(html.includes('<meta name="theme-color" content="#315FCB">'), 'Browser chrome theme color must follow the current blue brand primary, not the retired red palette.');
requireCheck(!routine.includes('toISOString') && routine.includes("indexedDB.open('super-tudo-routine-photos'") && routine.includes("'image/jpeg',.7") && routine.includes('900/Math.max'), 'Routine dates must stay local and proof photos must be compressed into IndexedDB.');
requireCheck(routine.includes('routine-v1') && routine.includes('routineOccurrences') && routine.includes('assignmentId') && routine.includes('updatedAt'), 'Routine migration, occurrence history, and update timestamps must be present.');
requireCheck(html.includes('function rRotChecklistHub(){if(V.ce)return rCe();') && html.includes('rotChecklistModels()'), 'Checklist model editor must take priority over a previously selected execution checklist.');
requireCheck(/V\.ck=null;V\.ckd=null;V\.rotTask=null;V\.rotTaskContext=null;V\.ce=/.test(html) && /V\.rotCkEdit=true;V\.rotInlineChecklistEdit=false;[\s\S]{0,100}R\(\)/.test(html), 'Opening a checklist model editor must clear stale execution context before rendering the editor.');

requireCheck(routine.includes('const dateValue=') && routine.includes('dayValue=v=>Core.dateValue(v)') && routine.includes('function recordDay(r){const v=r&&(r.data||r.d||r.date||r.createdAt);return Core.dateValue(v);}'), 'Routine timestamps and legacy dates must be normalized to the local calendar day.');
requireCheck(routine.includes('function readPhoto(id)') && routine.includes('function photoSheet()') && routine.includes('root.rtPhoto=viewPhoto') && routine.includes('Ver foto'), 'Routine photo evidence must be viewable from its IndexedDB photo record.');
requireCheck(routine.includes('st-check-ring') && routine.includes('personProgress=Core.progress(rows)') && routine.includes('personProgress.pct==null?\'—\':progress+\'%\''), 'Routine team view must show each person’s progress using the shared progress ring.');
requireCheck(routine.includes('uniqueName=!!name') && routine.includes('owners.some(owner=>owner.trim().toLocaleLowerCase()===name)'), 'Automatic routine completion must not match ambiguous duplicate employee names.');
requireCheck(routine.includes('a=>String(a.executorId)===pid&&Core.activeOn(a,day())') && routine.includes('Core.activeOn(a,day())))return root.stAlert(\'Esse modelo já está atribuído.\')'), 'Routine assignments must respect their from/until validity dates in the person profile and duplicate check.');

try { parse(routine,{ecmaVersion:'latest'}); new Function(routine); console.log('PASS - sintaxe do módulo externo de Rotina'); } catch (error) { failures.push('routine.js must have valid JavaScript syntax: ' + error.message + (error.loc?' at '+error.loc.line+':'+error.loc.column:'')); }
requireCheck(!!localDateHelper && localDateHelper.includes('getFullYear()') && localDateHelper.includes('getMonth()') && localDateHelper.includes('getDate()') && !localDateHelper.includes('toISOString'), 'Date-only calendar helper must use local date fields instead of UTC ISO conversion.');

const deleteAllMatch = html.match(/async function ntDeleteAll\(\)\{[\s\S]*?\}\s*function buy\(/);
requireCheck(!!deleteAllMatch && /await window\.stConfirm\(/.test(deleteAllMatch?.[0] || '') && !/\bconfirm\s*\(/.test(deleteAllMatch?.[0] || ''), 'Notification delete-all must use the internal Super Tudo confirmation dialog.');
requireCheck(/confirmText:'Excluir',cancelText:'Cancelar'/.test(deleteAllMatch?.[0] || ''), 'Notification deletion must show explicit Excluir and Cancelar labels.');
requireCheck([...html.matchAll(/>✕<\/button>/g)].length === 2 && html.includes('cfSet(') && html.includes('pdcPurchaseSet(') && html.includes('Não\\x20comprado'), 'Only the two functional X state controls may retain an X glyph; destructive actions must use text.');
requireCheck(/popup-delete-action\{min-width:88px;min-height:44px;/.test(html), 'Compact destructive actions must share the global popup delete sizing.');
requireCheck(/\.bt\.ibtn\.ibtn-del\{[^}]*width:36px;height:36px;min-width:36px;min-height:36px;max-width:36px;max-height:36px;flex:0 0 36px;padding:0;/.test(html), 'Delete icon buttons must retain a fixed square hit area and zero inherited destructive-button padding.');
requireCheck(html.includes('.st-ripple-host>:not(.st-ripple-layer):not(.sr-only):not(.notification-count){position:relative;z-index:2}'), 'Ripple positioning must not override accessible text or notification badge positioning.');
requireCheck(/#bn\{position:absolute;top:2px;right:2px;z-index:3;/.test(html), 'Notification count must remain absolutely anchored to the bell button.');
requireCheck(!html.includes("addEventListener('controllerchange'") && !html.includes('window.location.reload()') && html.includes("navigator.serviceWorker.register('/sw.js',{scope:'/'});await registration.update();"), 'Service Worker updates must not force-reload the active login or application screen.');
requireCheck(html.includes('<nav id="nav" aria-label="Navegação principal"></nav>') && html.includes('Navegação principal') && html.includes('text-overflow:ellipsis') && html.includes('data-keyboard'), 'Mobile navigation must expose an accessible label, uniform truncated tabs, and keyboard-aware visibility.');
requireCheck(html.includes('function marcarAbaAtiva(tela)') && html.includes("marcarAbaAtiva(V['tab']);"), 'Every navigation render must synchronize the active tab and sliding indicator.');
requireCheck(html.includes('font-size:11px!important;font-weight:600') && html.includes('flex:0 0 13px') && html.includes('white-space:nowrap'), 'All mobile navigation labels must share one fixed font size and weight.');
requireCheck(html.includes('background:rgba(17,24,39,.96)') && html.includes('border:1px solid #35445A') && html.includes('background:linear-gradient(135deg,#2B3A50 0%,#202C3F 100%)'), 'Mobile navigation must use the approved dark navy surface and a single rounded active pill.');
requireCheck(html.includes('sync-status-icon') && html.includes('syncRealtimeFailed') && html.includes('aria-live'), 'Sync status must use the accessible three-state vector indicator and report Realtime failure.');


const authRestoreMatch = html.match(/function watchCloudAuth\(\)[\s\S]*?watchCloudAuth\(\);/);
requireCheck(html.includes("'authChecking':!0x0,'authRestoring':!0x0"), 'Initial authentication restoration must have an explicit state flag.');
requireCheck(!!authRestoreMatch && /const restoring=V\.authRestoring/.test(authRestoreMatch?.[0] || '') && /if\(!restoring\)R\(\)/.test(authRestoreMatch?.[0] || ''), 'A SIGNED_OUT event emitted while restoring an old session must not trigger a duplicate login render.');
requireCheck(/if\(meOf\(V\['wel'\]\)\)\{V\.authRestoring=false;return void enterApp\(\);\}/.test(html) && /V\.authRestoring=false,R\(\);/.test(html), 'Authentication restoration must release its guard on both success and login fallback.');
requireCheck(!html.includes('function rWelcome()') && html.includes("(V['authChecking']||V['authRestoring']||V['lgL']||V['wel'])?") && html.includes("V['lgL']||V['wel']?'Entrando…':'Verificando sua sessão…'"), 'Authenticated users must never be stopped at an intermediate welcome screen while the account is being activated.');
requireCheck(html.includes('const user=V.me||meOf(V.wel)') && html.includes("V.sh=['master','admin','gerente'].includes(V.me.role)||V.hoff?0:'help'"), 'App entry must be idempotent during the login handoff and administrator accounts must bypass employee onboarding.');

const logoutMatch = html.match(/async function logout\(\)\{[\s\S]*?\}function enterApp\(/);
requireCheck(!!logoutMatch && /await window\.stConfirm\('Deseja realmente sair da sua conta\?'/.test(logoutMatch?.[0] || '') && /confirmText:'Sair da conta',cancelText:'Cancelar',intent:'danger'/.test(logoutMatch?.[0] || '') && logoutMatch[0].indexOf('await window.stConfirm') < logoutMatch[0].indexOf('pushStop()'), 'Account logout must require an explicit confirmation before stopping sync or clearing the session.');
requireCheck(!/'✕'/.test(html.slice(html.indexOf('const dw='), html.indexOf('function pdcStatusSymbol'))), 'Inline delete controls must use Excluir instead of the X glyph.');
const temperatureDeleteMatch = html.match(/async function delL\([^)]*\)\{[\s\S]*?\}const ckRuns=/);
requireCheck(!!temperatureDeleteMatch && /await window\.stConfirm\(/.test(temperatureDeleteMatch?.[0] || '') && !/\bconfirm\s*\(/.test(temperatureDeleteMatch?.[0] || ''), 'Temperature and shared record deletion must use the internal Super Tudo confirmation dialog.');
requireCheck(html.includes("document.addEventListener('click',event=>{if(!V.cf)return;const target=event.target instanceof Element?event.target:null;if(target?.closest('button.bt.d'))return;V.cf=null;R();})"), 'Inline delete confirmations must close when clicking outside the delete control.');
requireCheck(html.includes("if(_0x5a8d2f!==V['sg'])V['cf']=null"), 'Inline delete confirmation state must reset whenever the active screen changes.');
requireCheck(html.includes('Navegação — restaurar indicador deslizante'), 'Navigation motion restoration must be present.');
requireCheck(html.includes('st-window-enter') && html.includes('translate3d(0,24px,0)'), 'Application windows must enter with one vertical upward movement and no scaling.');
requireCheck(html.includes('st-window-exit') && html.includes('translate3d(0,24px,0)'), 'Application windows must exit with one vertical downward movement and no scaling.');
requireCheck(html.includes("host.dataset.stWindowMotion==='1'") && html.includes("sheet.classList.add('st-sheet-closing')") && html.includes('host.appendChild(node)'), 'Removed windows must remain mounted briefly so their downward exit animation can finish.');
requireCheck(!html.includes('translateY(0) scale(1)') && !html.includes('translateY(-8px) scale(.97)'), 'Dialogs and floating menus must not use competing scale animations.');

requireCheck(html.includes('transition:transform 340ms cubic-bezier(.22,1,.36,1),width 340ms cubic-bezier(.22,1,.36,1)!important'), 'Mobile navigation indicator must slide smoothly between selected items.');
requireCheck(html.includes('background:linear-gradient(135deg,color-mix(in srgb,var(--pr) 17%,var(--cd)),color-mix(in srgb,var(--pr) 10%,var(--cd)))!important'), 'Mobile navigation indicator must use the active brand color.');
requireCheck(!html.includes('@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}'), 'Reduced-motion preferences must not globally disable all application animations.');
requireCheck(html.includes('--dur-fast:140ms;--dur:180ms;--dur-s:220ms'), 'Reduced-motion mode must shorten global motion instead of removing it.');
requireCheck(html.includes('lastTrigger=target') && html.includes('layer.dataset.position=position'), 'Internal dialogs must anchor vertically to the initiating button.');
requireCheck(html.includes('aria-label="Resposta"') && html.includes("input.setAttribute('aria-label',isInput?'Resposta':'')"), 'Prompt input must expose an accessible name.');
requireCheck(html.includes("document.body.classList.add('st-dialog-open')") && html.includes("document.body.classList.remove('st-dialog-open')") && html.includes('body.st-dialog-open{overflow:hidden;overscroll-behavior:none}'), 'Open dialogs must lock background scrolling and release it on close.');
requireCheck(html.includes(':where(input,select,textarea)[aria-invalid="true"]{') && html.includes('.field-hint{color:var(--mu)}') && html.includes('.field-error{color:var(--no);font-weight:600}'), 'Form validation must use the shared accessible invalid-field, hint and error-message styles.');
requireCheck(html.includes("document.addEventListener('invalid',event=>updateFieldError(event.target),true)") && html.includes("document.addEventListener('input',revalidate,true)") && html.includes("field.setAttribute('aria-describedby',[...described,errorId].join(' '))"), 'Native form validation must expose accessible inline errors and clear them when corrected.');
requireCheck(html.includes('align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;width:100%'), 'Internal dialog action buttons must remain centered and aligned.');

requireCheck(agent.includes('padrão global, nunca solução isolada'), 'AGENTS.md is missing the repository-wide UI rule.');
requireCheck(rules.includes('Design system global'), 'The global design system document is missing or invalid.');
requireCheck(html.includes('class="ch dashboard-edit-icon"'), 'Dashboard edit action must remain icon-only.');
requireCheck(html.includes("'rot':'<rect"), 'Registro routine menu must have its own icon.');
requireCheck(html.includes('M10 2.8h4') && html.includes('cy="11.7" r="3.1"'), 'Configuration icon must remain a recognizable gear.');


const requiredPatterns = [
  ['primary color token', /--cor-primaria\s*:\s*#315fcb/i],
  ['information color token', /--cor-info\s*:\s*#0066cc/i],
  ['background token', /--fundo\s*:\s*#f5f6f8/i],
  ['dark theme tokens', /:root\[data-theme=["']dark["']\]/i],
  ['reduced-motion support', /prefers-reduced-motion\s*:\s*reduce/i],
  ['visible keyboard focus', /:focus-visible/i],
  ['global control height token', /--ui-control-height\s*:\s*42px/i],
  ['global chip height token', /--ui-chip-height\s*:\s*36px/i],
  ['global field height token', /--ui-field-height\s*:\s*44px/i],
  ['global button sizing contract', /\.bt\s*\{[^}]*min-height:\s*var\(--ui-control-height\)/s],
  ['global chip sizing contract', /\.ch\s*\{[^}]*min-height:\s*var\(--ui-chip-height\)/s],
  ['global field sizing contract excludes checkbox, radio and range while including textarea', /input:not\(\[type="checkbox"\]\):not\(\[type="radio"\]\):not\(\[type="range"\]\),\s*select,textarea\s*\{min-height:var\(--ui-field-height\)\}/s],
  ['v5 buttons reuse the global control height token', /button\.bt,\.bt\s*\{\s*min-height:var\(--ui-control-height\)/s],
  ['v5 chips reuse the global chip height token', /button\.ch,\.ch\s*\{\s*min-height:var\(--ui-chip-height\)/s],
  ['global card padding token', /--ui-card-padding\s*:\s*16px/i],
  ['global nested card padding token', /--ui-card-nested-padding\s*:\s*12px/i],
  ['global card radius token', /--ui-card-radius\s*:\s*16px/i],
  ['global card margin token', /--ui-card-margin\s*:\s*9px/i],
  ['global card shadow token', /--ui-card-shadow\s*:\s*var\(--sh1\)/i],
  ['global card surface token', /--ui-card-background\s*:\s*linear-gradient\(135deg,/i],
  ['nested card radius derived from outer radius and padding', /\.c\s+\.c\s*\{[^}]*border-radius:max\(0px,calc\(var\(--ui-card-radius\) - var\(--ui-card-nested-padding\)\)\)!important/s],
  ['nested card translucent border', /\.c\s+\.c\s*\{[^}]*border:1px solid color-mix\(in srgb,var\(--bd\) 58%,transparent\)!important/s],
  ['nested card neutral surface', /\.c\s+\.c\s*\{[^}]*background:var\(--sf\)!important/s],
  ['nested card without extra shadow', /\.c\s+\.c\s*\{[^}]*box-shadow:none!important/s],
  ['global card sizing contract', /\.c:not\(\.dashboard-home \.c \.c\):not\(\.dashboard-home>\.dashboard-widget \.c\):not\(\.page-content \.c \.c\),details,\.page-content \.c:not\(\.dashboard-home \.c \.c\):not\(\.dashboard-home>\.dashboard-widget \.c\):not\(\.page-content \.c \.c\)\{[^}]*padding:\s*var\(--ui-card-padding\)!important[^}]*border:\s*1px solid var\(--ui-card-border\)!important[^}]*background:\s*var\(--ui-card-surface,var\(--ui-card-background\)\)!important/s],
  ['dashboard card sizing contract', /\.dashboard-home>\.dashboard-widget\s*\{[^}]*padding:\s*var\(--ui-card-padding\)[^}]*margin:\s*0;/s],
['global motion feedback token', /--ui-motion-feedback\s*:\s*120ms/i],
  ['global motion state token', /--ui-motion-state\s*:\s*190ms/i],
  ['global motion enter token', /--ui-motion-enter\s*:\s*170ms/i],
  ['global navigation active indicator', /nav button\.on::after\s*\{[^}]*width:\s*18px/s],
  ['global field focus feedback', /input\[type="checkbox"\]:focus-visible[\s\S]*box-shadow:/s],
  ['global reduced-motion contract', /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*nav::before\{transition:transform 180ms ease,width 180ms ease!important\}/s],
  ['navigation compact labels', /'Painel'.*'Rotina'.*'Avaliações'.*'Desemp[.]'.*'Equipe'.*'Gestão'.*'Ajustes'/s],
  ['navigation selected pill', /nav button\.on\s*\{[^}]*background:var\(--prs\)!important/s],
  ['navigation current page semantics', /aria-current=/],
  ['gear icon with center', /'config':'<path d="M10 2\.8h4[\s\S]*<circle cx="12" cy="11\.7" r="3\.1"\/>/],
  ['route-aware scroll reset', /_0x5a8d2f=V\['sg'\][\s\S]*_0x5a8d2f!==V\['sg'\][\s\S]*scrollTop.*=0x0/s],
  ['horizontal screen transition', /st-screen-enter-forward[\s\S]*translate3d\(12px,0,0\)/],
  ['global route transition override', /#app\.an>\*\s*\{\s*animation:st-screen-enter-forward[\s\S]*#app\.an\.dl>\*\s*\{\s*animation:st-screen-enter-back/]

];

for (const [label, pattern] of requiredPatterns) {
  requireCheck(pattern.test(html), 'Global UI requirement missing: ' + label + '.');
}

const styleContent = html.match(/<style\b[^>]*>([\s\S]*?)<\/style>/i)?.[1] || '';
const paletteStart = styleContent.indexOf('/* PALETA GLOBAL');
const scriptContent = html.slice(html.indexOf('</style>') + 8);
const semanticColorTokens = [
  '--cor-primaria:', '--cor-primaria-hover:', '--cor-primaria-suave:',
  '--cor-sucesso:', '--cor-sucesso-suave:', '--cor-alerta:', '--cor-alerta-suave:',
  '--cor-erro:', '--cor-erro-suave:', '--cor-info:', '--cor-info-suave:',
  '--fundo:', '--superficie:', '--superficie-2:', '--borda:',
  '--texto:', '--texto-suave:', '--texto-desabilitado:', '--sombra:', '--vidro:'
];
requireCheck(paletteStart >= 0 && semanticColorTokens.every(token => styleContent.slice(paletteStart).includes(token)), 'The complete semantic color-token palette must be defined centrally.');
requireCheck(paletteStart >= 0 && !/#(?:[0-9a-f]{3,8})\b/i.test(styleContent.slice(0, paletteStart)) && !/rgba?\(/i.test(styleContent.slice(0, paletteStart)), 'Component CSS must not introduce hard-coded colors outside the central palette.');
requireCheck(!/#(?:[0-9a-f]{3,8})\b/i.test(scriptContent) && !/rgba?\(/i.test(scriptContent), 'JavaScript must read interface colors from semantic CSS tokens instead of hard-coded color literals.');
requireCheck(scriptContent.includes("getPropertyValue('--cor-alerta')") && scriptContent.includes("getPropertyValue('--cor-sucesso')"), 'Dynamic synchronization status colors must be read from the global semantic tokens.');


// Detect CSS duplication only when it is provably identical in the same cascade context.
function splitCssTopLevel(source, delimiter) {
  const parts = [];
  let start = 0, quote = '', escaped = false, comment = false, parens = 0, brackets = 0;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i], next = source[i + 1];
    if (comment) {
      if (ch === '*' && next === '/') { comment = false; i++; }
      continue;
    }
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === '/' && next === '*') { comment = true; i++; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '(') parens++;
    else if (ch === ')') parens--;
    else if (ch === '[') brackets++;
    else if (ch === ']') brackets--;
    else if (ch === delimiter && parens === 0 && brackets === 0) {
      parts.push(source.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(source.slice(start));
  return parts;
}

function collectCssQuality(source, context = 'global', output = [], duplicateDeclarations = []) {
  let i = 0;
  while (i < source.length) {
    while (i < source.length && /\s/.test(source[i])) i++;
    if (i >= source.length) break;
    if (source.startsWith('/*', i)) {
      const end = source.indexOf('*/', i + 2);
      i = end < 0 ? source.length : end + 2;
      continue;
    }
    const start = i;
    let quote = '', escaped = false, parens = 0, brackets = 0;
    while (i < source.length) {
      const ch = source[i], next = source[i + 1];
      if (quote) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === quote) quote = '';
        i++;
        continue;
      }
      if (ch === '/' && next === '*') {
        const end = source.indexOf('*/', i + 2);
        i = end < 0 ? source.length : end + 2;
        continue;
      }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(') parens++;
      else if (ch === ')') parens--;
      else if (ch === '[') brackets++;
      else if (ch === ']') brackets--;
      if (parens === 0 && brackets === 0 && (ch === '{' || ch === ';')) break;
      i++;
    }
    const header = source.slice(start, i).trim();
    if (source[i] !== '{') { i++; continue; }
    const bodyStart = ++i;
    let depth = 1, innerQuote = '', innerEscaped = false, innerComment = false;
    while (i < source.length && depth > 0) {
      const ch = source[i], next = source[i + 1];
      if (innerComment) {
        if (ch === '*' && next === '/') { innerComment = false; i += 2; continue; }
        i++; continue;
      }
      if (innerQuote) {
        if (innerEscaped) innerEscaped = false;
        else if (ch === '\\') innerEscaped = true;
        else if (ch === innerQuote) innerQuote = '';
        i++; continue;
      }
      if (ch === '/' && next === '*') { innerComment = true; i += 2; continue; }
      if (ch === '"' || ch === "'") innerQuote = ch;
      else if (ch === '{') depth++;
      else if (ch === '}') depth--;
      i++;
    }
    const body = source.slice(bodyStart, i - 1);
    if (header.startsWith('@')) {
      collectCssQuality(body, context + ' > ' + header.replace(/\s+/g, ' '), output, duplicateDeclarations);
    } else if (header) {
      const selector = header.replace(/\s+/g, ' ');
      const normalizedBody = body.trim().replace(/\s+/g, ' ');
      output.push({ context, selector, body: normalizedBody });
      const seen = new Set();
      for (const declaration of splitCssTopLevel(body, ';')) {
        const colon = splitCssTopLevel(declaration, ':');
        if (colon.length < 2) continue;
        const property = colon.shift().trim().toLowerCase();
        const value = colon.join(':').trim().replace(/\s+/g, ' ');
        if (!property || !value) continue;
        const key = property + ':' + value;
        if (seen.has(key)) duplicateDeclarations.push(context + ' :: ' + selector + ' :: ' + key);
        seen.add(key);
      }
    }
  }
  return { rules: output, duplicateDeclarations };
}

// Structural checks: catch malformed CSS and JavaScript before packaging.
function balancedCss(source) {
  let braces = 0, parentheses = 0, brackets = 0;
  let quote = '', escaped = false, comment = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i], next = source[i + 1];
    if (comment) {
      if (ch === '*' && next === '/') { comment = false; i++; }
      continue;
    }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = '';
      continue;
    }
    if (ch === '/' && next === '*') { comment = true; i++; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '{' && ++braces < 0) return false;
    if (ch === '}' && --braces < 0) return false;
    if (ch === '(' && ++parentheses < 0) return false;
    if (ch === ')' && --parentheses < 0) return false;
    if (ch === '[' && ++brackets < 0) return false;
    if (ch === ']' && --brackets < 0) return false;
  }
  return braces === 0 && parentheses === 0 && brackets === 0 && !quote && !comment;
}
const styleBlocks = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)];
requireCheck(styleBlocks.length === 1, 'Expected exactly one primary application style block.');
if (styleBlocks.length === 1) {
  requireCheck(balancedCss(styleBlocks[0][1]), 'Application CSS has unbalanced braces, brackets, parentheses, strings, or comments.');
  const emptyCssRules = styleBlocks[0][1].match(/(?:^|})\s*([^{}@][^{}]*)\{\s*\}/g) || [];
  requireCheck(emptyCssRules.length === 0, 'Empty CSS rules detected: ' + emptyCssRules.slice(0, 5).join('; ') + '.');
  const cssQuality = collectCssQuality(styleBlocks[0][1]);
  const ruleKeys = new Set();
  let duplicateRules = 0;
  for (const rule of cssQuality.rules) {
    const key = rule.context + '|' + rule.selector + '|' + rule.body;
    if (ruleKeys.has(key)) duplicateRules++;
    ruleKeys.add(key);
  }
  requireCheck(duplicateRules === 0, 'Exact duplicate CSS rules detected in the same media/theme context: ' + duplicateRules + '.');
  requireCheck(cssQuality.duplicateDeclarations.length === 0, 'Exact duplicate declarations detected inside a CSS rule: ' + cssQuality.duplicateDeclarations.slice(0, 5).join('; ') + '.');
}
const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  .filter(([, attrs, source]) => !/\bsrc\s*=/.test(attrs) && source.trim());
for (let i = 0; i < inlineScripts.length; i++) {
  const [, attrs, source] = inlineScripts[i];
  const type = attrs.match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
  if (type && !['text/javascript', 'application/javascript'].includes(type)) continue;
  try { new Function(source); }
  catch (error) { failures.push('Inline JavaScript ' + (i + 1) + ' has a syntax error: ' + error.message); }
}
try { new Function(sw); }
catch (error) { failures.push('Service worker JavaScript has a syntax error: ' + error.message); }

const staticIds = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
requireCheck(new Set(staticIds).size === staticIds.length, 'Duplicate static HTML IDs detected.');
requireCheck((html.match(/function editL\s*\(/g) || []).length === 1, 'The editL action must have exactly one declaration.');
requireCheck((html.match(/function editTempRecord\s*\(/g) || []).length === 1, 'The temperature edit action must have exactly one declaration.');
requireCheck(html.includes('editTempRecord(this.dataset.id)'), 'Temperature history must call its dedicated edit action.');
const globalReducedMotionBlocks = (styleBlocks.length === 1 ? (styleBlocks[0][1].match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{\s*:root\s*\{--dur-fast:140ms;--dur:180ms;--dur-s:220ms\}/g) || []).length : 0);
requireCheck(globalReducedMotionBlocks === 1, 'Expected exactly one shared reduced-motion token block that shortens motion without disabling all application animations.');
const cssImportantCount = styleBlocks.length === 1 ? (styleBlocks[0][1].match(/!important/g) || []).length : 0;
requireCheck(cssImportantCount <= 799, 'The global CSS !important count increased above the audited 3.73.33 baseline (799).');

// Legacy native browser dialogs are technical debt, not an approved UI pattern.
// Keep the current audited counts as hard ceilings: new code must use the
// centralized Super Tudo dialog API (stAlert, stConfirm and stPrompt).
// Lower these ceilings only after a migration removes legacy calls safely.
const legacyDialogs = {
  alert: (html.match(/\balert\s*\(/g) || []).length,
  confirm: (html.match(/\bconfirm\s*\(/g) || []).length,
  prompt: (html.match(/\bprompt\s*\(/g) || []).length
};
const ceilings = { alert: 0, confirm: 0, prompt: 0 };
requireCheck(html.includes('id="stDialogLayer"') && html.includes('data-no-protect'), 'The permanent internal dialog element and runtime bootstrap must be present.');
const inlineStyleAttributes = [...html.matchAll(/\sstyle=["'][\s\S]*?["']/g)].length;
requireCheck(inlineStyleAttributes === 0, 'Static HTML must not introduce inline style attributes; use shared CSS classes.');
requireCheck(html.includes('window.stAlert=(value,options={})=>enqueue') && html.includes('window.stConfirm=') && html.includes('window.stPrompt='), 'Internal dialog API must expose alert, confirm and prompt.');
requireCheck(html.includes('window.stAlert(') && !html.includes('window.alert=window.stAlert'), 'Application notices must call the shared dialog API directly without overriding the browser alert function.');
requireCheck(html.includes('function actionPresentation(item)') && html.includes("cancel.textContent=active.cancelText||'Cancelar'"), 'Shared dialogs must use one centralized action-label contract with a consistent Cancelar action.');
requireCheck(html.includes("label:'Cancelar mudança'") && html.includes("label:'Agendar'") && html.includes("label:'Importar'"), 'Shared confirmations must use contextual action labels for cancellation, scheduling and import operations.');
requireCheck(html.includes("['remover','Excluir']") && html.includes("['deletar','Excluir']") && html.includes("['apagar','Excluir']"), 'Destructive delete confirmations must consistently label the primary action Excluir, including remover/apagar/deletar wording.');
requireCheck(html.includes("ok.className='st-alert-ok';const requestedLabel=String(active.confirmText||'').trim()") && html.includes('ok.textContent=primaryLabel') && html.includes('#stDialogLayer .st-alert-actions > button.st-alert-ok{') && html.includes('flex:0 0 auto') && html.includes('font-size:14px'), 'The shared dialog primary action must reset its class, normalize icon-only labels and retain its full-size layout and typography on every opening.');
requireCheck(html.includes('<button type="button" class="dots notification-trigger" id="bl"') && html.includes('<button type="button" class="dots" id="dt"'), 'Static header action buttons must declare type=button and never submit a form accidentally.');
requireCheck(html.includes('#masterPortalRoot .mp-card{background:var(--ui-card-background,var(--superficie))') && html.includes('border-radius:var(--ui-card-radius,16px)'), 'Master Portal cards must reuse the global card design tokens.');
requireCheck(html.includes('#masterPortalRoot .mp-btn{display:inline-flex') && html.includes('min-height:var(--ui-control-height,44px)') && html.includes('#masterPortalRoot .mp-btn:focus-visible'), 'Master Portal buttons must share global control sizing, alignment and keyboard focus states.');
requireCheck(html.includes('#masterPortalRoot input:focus-visible,#masterPortalRoot select:focus-visible') && html.includes('border-radius:var(--ui-radius-control,10px)'), 'Master Portal fields must share global control radius and visible focus treatment.');
requireCheck(html.includes('#masterPortalRoot .mp-btn:disabled{opacity:.55;cursor:not-allowed;transform:none;box-shadow:none}'), 'Master Portal disabled actions must use a consistent non-interactive state.');
requireCheck(html.includes("const requestedLabel=String(active.confirmText||'').trim()") && html.includes("const isSymbolOnly=/^[×✕✖xX]+$/u.test(requestedLabel)") && html.includes("const primaryLabel=active.kind==='alert'?'Entendi'") && html.includes("ok.textContent=primaryLabel") && html.includes("action.intent==='danger'?'danger'"), 'Destructive confirmations must never render an X symbol as the primary action; use the contextual text label.');
requireCheck(html.includes('.st-alert-ok.is-danger{background:var(--no,var(--cor-erro));color:var(--texto-inverso);box-shadow:none}'), 'Destructive confirmation actions must use the shared destructive color token.');
requireCheck(html.includes('.launch-insight{') && html.includes('.launch-insight-grid{') && html.includes('.launch-insight-value{'), 'Contextual launch summaries must use the shared responsive insight component.');
requireCheck(html.includes('/* Contrato global de botões de ação — fonte única de aparência para .bt */'), 'The global action-button contract must remain present as the final .bt style authority.');
requireCheck(html.includes('button.bt.g,.bt.g{') && html.includes('button.bt.d,.bt.d{') && html.includes('button.bt:disabled,.bt:disabled') && html.includes('button.bt:focus-visible,.bt:focus-visible'), 'Primary, secondary, destructive, disabled and keyboard-focus button states must share the global contract.');
requireCheck(html.lastIndexOf('/* Contrato global de botões de ação — fonte única de aparência para .bt */') > html.lastIndexOf('/* Botões físicos: principal sólido, secundário contornado */'), 'The final action-button contract must override historical CSS variants without deleting contextual navigation or control styles.');
requireCheck(html.includes("const primaryLabel=active.kind==='alert'?'Entendi':(requestedLabel&&!isSymbolOnly?requestedLabel:action.label)") && html.includes("confirmText:'Excluir',cancelText:'Cancelar'"), 'Explicit textual confirmation labels must take precedence over inferred destructive labels, including notification deletion.');
requireCheck(html.includes("if(e.key==='Escape'){e.preventDefault();close(false);return;}") && html.includes('if(e.target===layer)close(false)') && html.includes("cancel.addEventListener('click',()=>close(false))"), 'Escape, backdrop and Cancelar must all resolve a confirmation as cancelled.');
requireCheck(html.includes("['danger','save','default'].includes(active.intent)") && html.includes('options.confirmText') && html.includes('options.cancelText'), 'The shared confirmation API must accept explicit intent and action labels without changing existing call sites.');
requireCheck(html.includes("if(e.key==='Tab'){const focusable=[...card.querySelectorAll(") && html.includes("!card.contains(document.activeElement)") && html.includes("last.focus();"), 'Internal dialogs must trap keyboard focus and keep Tab navigation inside the active window.');
requireCheck(html.includes('.st-alert-ok:focus-visible,.st-alert-cancel:focus-visible,.st-alert-input:focus-visible{outline:3px solid var(--ac,var(--cor-alerta));outline-offset:3px}'), 'All shared dialog actions and inputs must expose the same visible keyboard focus treatment.');
requireCheck(!html.includes('#app.an.dr>*{animation:st-screen-enter-forward 220ms var(--ui-motion-ease) both}'), 'Redundant duplicate screen-enter animation rule was reintroduced.');
requireCheck(!html.includes('.c.tap{cursor:pointer}'), 'Redundant standalone .c.tap cursor rule was reintroduced.');
requireCheck(!html.includes('.g2>.c{margin:0!important}') && !html.includes('.g2>.c{margin:0}'), 'Redundant standalone .g2 card margin overrides were reintroduced.');
requireCheck(!html.includes('input[type="checkbox"],input[type="radio"]{accent-color:var(--pr)}'), 'Redundant standalone checkbox/radio accent rule was reintroduced.');
requireCheck(html.includes('textarea{min-height:96px}') && !html.includes('textarea{min-height:96px;resize:vertical}'), 'Textarea resize behavior must remain inherited from its shared base rule.');
requireCheck(!html.includes('.bt.g{color:var(--tx);box-shadow:var(--sh1)}'), 'Redundant secondary-button text color override was reintroduced.');
requireCheck(!html.includes('.bt.d{color:var(--no);box-shadow:none}'), 'Redundant destructive-button text color override was reintroduced.');
requireCheck(!html.includes('font:14px var(--fn);color:var(--tx);box-shadow:none'), 'Redundant form-field text color override was reintroduced.');
requireCheck(!html.includes('.chs{\\n  display:flex;\\n  align-items:center;'), 'Redundant filter-row display declaration was reintroduced.');
requireCheck(!html.includes('.b.ok{color:var(--ok)}') && !html.includes('.b.no{color:var(--no)}') && !html.includes('.b.wa{color:var(--wa)}'), 'Duplicate badge status colors were reintroduced.');
requireCheck(!html.includes('.chs{scrollbar-width:none}'), 'Duplicate filter scrollbar declaration was reintroduced.');
requireCheck(!html.includes('details{padding:10px 12px}'), 'Duplicate details padding rule was reintroduced.');
requireCheck(!html.includes('.ic{flex:0 0 auto}'), 'Duplicate icon flex rule was reintroduced.');
requireCheck(!html.includes('.mu{color:var(--mu);font-size:13px}'), 'Duplicate muted text color declaration was reintroduced.');
requireCheck(!html.includes('.day.on{background:var(--pr);color:var(--on)}'), 'Duplicate selected-day state rule was reintroduced.');
requireCheck(!html.includes('.ch{border:1px solid var(--bd);background:var(--cd);color:var(--tx);border-radius:99px;padding:6px 12px;font:13px system-ui;white-space:nowrap}'), 'Duplicate chip background rule was reintroduced.');





requireCheck(html.includes('function launchFunctionSummary(key,rows)') && html.includes("launchFunctionSummary(V['reg'],_0x99ff35)"), 'Each launch function must render its own data-driven summary below its primary action card.');
requireCheck(html.includes('Resumo das temperaturas') && html.includes('Medições encontradas') && html.includes('Equipamentos medidos'), 'Temperature launch must expose its own filtered summary.');
requireCheck(!html.includes('Painel compacto e contextual para cada tela do menu Registro/Lançamentos') && !html.includes('setInterval(schedule,1800)'), 'The ineffective generic launch summary observer must not be present.');
const sheetControllerStart = html.lastIndexOf('/* Controlador global de janelas: entrada/saída preservadas e arraste físico único. */');
const sheetController = sheetControllerStart >= 0 ? html.slice(sheetControllerStart) : '';
requireCheck((html.match(/Controlador global de janelas: entrada\/saída preservadas e arraste físico único/g) || []).length === 1, 'Exactly one global sheet controller must exist.');
requireCheck(!sheetController.includes("handle.addEventListener('pointerdown'") && !sheetController.includes("handle.addEventListener('pointermove'"), 'Sheet handles must not own duplicated pointer listeners.');
requireCheck(sheetController.includes("document.addEventListener('pointerdown',pointerDown,true)") && sheetController.includes("document.addEventListener('pointermove',pointerMove,{capture:true,passive:false})") && sheetController.includes("document.addEventListener('pointerup',event=>finish(event,false),true)"), 'Sheet gestures must use delegated Pointer Events.');
requireCheck(sheetController.includes('setPointerCapture(event.pointerId)') && sheetController.includes('requestAnimationFrame(tick)') && sheetController.includes('VELOCITY_WINDOW_MS:100'), 'Sheet drag must capture the pointer, sample recent velocity and animate with requestAnimationFrame.');
requireCheck(sheetController.includes("event.key==='ArrowUp'") && sheetController.includes("event.key!=='ArrowDown'") && sheetController.includes("event.key==='Escape'") && sheetController.includes('returnFocus.focus({preventScroll:true})'), 'Sheet handle must support keyboard snap points, Escape and focus restoration.');
requireCheck(sheetController.includes('RUBBER_MAX:140') && sheetController.includes('CLOSE_DIST:.30') && sheetController.includes('CLOSE_VEL:600') && sheetController.includes('SPRING_BOUNCE') && sheetController.includes('SPRING_CLOSE'), 'Sheet physics thresholds, temporary pull limit and spring presets must remain centralized.');
requireCheck(sheetController.includes("setAttribute('data-sheet','')") && sheetController.includes("setAttribute('data-sheet-handle','')") && sheetController.includes("setAttribute('data-sheet-overlay','')"), 'Sheets, handles and overlays must expose shared data attributes.');
requireCheck(sheetController.includes("handle.classList.add('st-sheet-handle')") && sheetController.includes("handle.style.setProperty('touch-action','none','important')") && sheetController.includes("handle.setAttribute('tabindex','0')"), 'Every existing or generated sheet handle must share the same touch-safe drag target and keyboard access.');
requireCheck(sheetController.includes("target.closest('.st-sheet-drag-zone')") && sheetController.includes("dragZone.style.setProperty('touch-action','none','important')") && sheetController.includes("[data-no-sheet-drag]"), 'Sheet headers must allow upward dragging while interactive controls and the scrollable body remain excluded.');
requireCheck(html.includes('height:44px;') && html.includes('.sheet{display:flex;flex-direction:column;box-sizing:border-box;height:auto;overflow:hidden;transition:max-height 320ms cubic-bezier(.22,1.12,.36,1)}') && html.includes('.sheet-body{flex:1 1 auto;min-height:0;overflow-x:hidden;overflow-y:auto;') && html.includes('--extra:var(--sheet-extra,220px)'), 'Sheet handle, scroll body and extra bottom space must preserve layout during upward expansion.');
requireCheck(html.includes('max-height:calc(48svh + var(--extra))') && html.includes('max-height:48svh') && html.includes('.sheet.st-sheet-expanded{max-height:calc(88vh + var(--extra))!important;max-height:calc(88svh + var(--extra))!important}'), 'Janelas devem abrir compactas e expandir até 88% da tela, mantendo a alça visível e a rolagem interna.');
requireCheck(sheetController.includes('const baseMax=maxHeightFor(sheet,false),expandedMax=maxHeightFor(sheet,true)') && sheetController.includes('const expanded=sheet.classList.contains(\'st-sheet-expanded\')'), 'O controlador deve medir os limites real compacto e expandido antes do arraste.');
requireCheck(sheetController.includes("if(!drag.expanded&&delta<0)") && sheetController.includes("else if(drag.expanded&&delta>0)") && sheetController.includes("else if(drag.expanded&&delta<0)") && sheetController.includes('rubber(raw-drag.expandedMax)'), 'A mesma alça deve expandir, recolher, fechar após o ponto parcial e oferecer resistência elástica no topo.');
requireCheck(sheetController.includes('function springSize(') && sheetController.includes('v+=(-250*(x-to)-30*v)*dt') && sheetController.includes('fingerVelocity< -420') && sheetController.includes('fingerVelocity>420') && sheetController.includes('PHYSICS.SPRING_CLOSE'), 'Os três pontos de parada devem usar mola física com impulso da velocidade de soltura.');
requireCheck(sheetController.includes("if(cancelled&&state.expanded&&state.mode==='close')") && sheetController.includes("sheet.style.transform='translate3d(0,0,0)'"), 'Cancelar o arraste durante o recolhimento de uma janela expandida deve restaurar sua altura e posição.');
requireCheck(html.includes('.sheet.st-sheet-dragging{transition:none!important;will-change:max-height,transform}') && html.includes('.sheet.st-sheet-size-spring{transition:transform 220ms cubic-bezier(.22,1.12,.36,1)!important;will-change:max-height,transform}') && html.includes('html[data-motion="reduce"] .sheet.st-sheet-size-spring{transition:none!important}') && html.includes('@media(prefers-reduced-motion:reduce){.sheet.st-sheet-size-spring{transition:none!important}}'), 'A mola de retorno deve animar a posição, não congelá-la, e respeitar movimento reduzido do app e do dispositivo.');
const ensureSheetStart=sheetController.indexOf('function ensureSheet(sheet){');
const ensureSheetEnd=sheetController.indexOf('function ensureOverlay(',ensureSheetStart);
const ensureSheetSource=sheetController.slice(ensureSheetStart,ensureSheetEnd);
requireCheck(!ensureSheetSource.includes("classList.remove('st-sheet-expanded')"), 'A observação de conteúdo não pode cancelar uma janela já expandida.');
requireCheck(ensureSheetSource.includes("sheet.querySelector(':scope > .sheet-body > .c > h3')") && ensureSheetSource.includes('/trocar minha senha/i') && ensureSheetSource.includes('isPasswordSheet?passwordHeading:'), 'A tela de troca de senha deve permitir arrastar pelo título sem transformar campos ou botões em alças.');
requireCheck(html.includes('var(--st-window-exit-from,translate3d(0,0,0))') && html.includes('@property --p{syntax:"<number>";inherits:false;initial-value:0}') && html.includes('backdrop-filter:blur(calc(var(--p) * 12px))'), 'Overlay opacity and blur must share the registered --p progress variable.');
requireCheck(sheetController.includes("n.querySelectorAll('.ov.dim')") && sheetController.includes('for(const overlay of overlays)ensureOverlay(overlay)'), 'Nested window overlays must receive the same open, blur and transparency treatment as direct overlays.');
requireCheck(sheetController.includes('short=!expanded&&actualMax<baseMax-8') && sheetController.includes("drag.mode='short-top'") && sheetController.includes("sheet.style.height=size.toFixed(2)+'px'") && sheetController.includes('function springNaturalHeight('), 'Naturally short sheets must stretch upward from the bottom edge and spring back to their original height.');
requireCheck(sheetController.includes("matchMedia('(prefers-reduced-motion: reduce)')") && sheetController.includes("dataset.motion==='reduce'") && sheetController.includes("document.addEventListener('pointercancel'"), 'Reduced-motion preference, Ajustes motion mode and pointer cancellation must be handled.');
requireCheck(sheetController.includes("if(cancelled&&state.expanded&&state.mode==='close')") && sheetController.includes("sheet.style.transform='translate3d(0,0,0)'") && html.includes('.sheet.st-sheet-size-spring{transition:transform 220ms cubic-bezier(.22,1.12,.36,1)!important;'), 'Cancelled expanded-sheet drags must restore the expanded snap point and the shared spring must return its vertical transform.');
requireCheck(html.includes('html[data-motion="reduce"] .sheet.st-sheet-size-spring{transition:none!important}') && html.includes('@media(prefers-reduced-motion:reduce){.sheet.st-sheet-size-spring{transition:none!important}}'), 'The sheet return transition must respect both the app motion setting and the device reduced-motion preference.');
requireCheck(sheetController.includes('EXTRA_SPACE:220') && sheetController.includes("sheet.dataset.sheetDismissed='1'") && sheetController.includes("V.sh=0;rMenu()"), 'Dragged sheets must close synchronously after reaching the off-screen position.');
requireCheck(sheetController.includes("sheet.querySelector(':scope > .sheet-body')") && sheetController.includes("body.className='sheet-body'") && sheetController.includes("overlay.classList.add('dragging')"), 'The global controller must create one scroll body and synchronize overlay motion.');
requireCheck(!html.includes('function handleSheet(s)') && !html.includes("handle.addEventListener('pointerdown'") && !html.includes('.st-sheet-underfill{'), 'Legacy per-handle drag listeners and obsolete underfill CSS must be removed.');

requireCheck(!html.includes('migrateCronogramaModelsToChecklists') && !html.includes('cronogramas-para-checklists-v11') && !routine.includes('migrateCronogramaModelsToChecklists'), 'Obsolete Cronograma migration and conversion code must be absent.');
requireCheck(!/function ensureAssignedChecklistsInRotinas\s*\(/.test(html), 'Automatic conversion of employee checklists into legacy task rows must be removed from the client.');
requireCheck(!routine.includes('legacyWeekdays') && !routine.includes('expandChecklistItems'), 'Routine must not retain helpers used only by the old schedule conversion.');
requireCheck(!html.includes('function tmList()')&&!html.includes('function tmOpen(')&&!html.includes('function tmRead(')&&!html.includes('function tmSave(')&&!html.includes('function tmEditor()'), 'Legacy cronograma list and editor code must be removed after conversion.');
requireCheck(html.includes("if(!syncPersist())throw new Error(syncLastError||'Não foi possível persistir os dados recebidos da nuvem.');syncBaseline=syncRows(S);syncReady=!0x0;window.__ST_CLOUD_SYNC_READY__=true;window.dispatchEvent(new Event('st:cloud-sync-ready'));return _0x32cd9d;"), 'Cloud sync must establish its baseline only after persisting the pulled snapshot.');
requireCheck(!html.includes('function exportTempRecovery(){')&&!html.includes('Importar JSON')&&!html.includes('Exportar JSON'), 'Obsolete JSON recovery import/export controls must not be present.');
requireCheck(!routine.includes('Importar backup JSON')&&!routine.includes('Exportar Rotinas + fotos')&&!routine.includes('super-tudo-routine-backup')&&!routine.includes('function exportBackup()')&&!routine.includes('function importBackup(')&&!routine.includes('root.rtExport=')&&!routine.includes('root.rtImport=')&&!routine.includes('Core.merge'), 'Routine JSON backup import/export UI and dead implementation must be removed without affecting internal JSON serialization.');

// Contrato global dos campos: preservar o padrão existente sem depender de tokens de branches antigas.
const fieldStyleStart = html.indexOf('/* Campos maiores, foco suave e leitura confortável */');
const fieldStyleEnd = html.indexOf('/* Janelas, submenus e bottom sheets */', fieldStyleStart);
const fieldStyle = fieldStyleStart >= 0 && fieldStyleEnd > fieldStyleStart ? html.slice(fieldStyleStart, fieldStyleEnd) : '';
requireCheck(fieldStyle.includes('min-height:44px') &&
  fieldStyle.includes('border:1px solid var(--bd)') &&
  fieldStyle.includes('background:var(--cd)') &&
  fieldStyle.includes('color:var(--tx)') &&
  fieldStyle.includes('border-radius:var(--ui-radius-control)'),
  'Text fields, selects and textareas must share the 44px global field contract and semantic theme tokens.');
requireCheck(fieldStyle.includes('border-color:var(--pr)') && fieldStyle.includes('box-shadow:var(--ui-focus)'),
  'Focused editable fields must use the global primary border and focus halo.');
requireCheck(html.includes('button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{') &&
  html.includes('outline:2px solid var(--vi)'),
  'Keyboard focus must remain visible on buttons and form controls.');
requireCheck(html.includes(':where(input,select,textarea)[aria-invalid="true"]{') &&
  html.includes('.field-error{color:var(--no);font-weight:600}'),
  'Invalid fields must retain the shared accessible error state.');
requireCheck(!html.includes('--borda-controle'),
  'Do not reintroduce the obsolete --borda-controle token from the historical branch.');

requireCheck(!html.includes('/* Acabamento visual dos componentes — etapa isolada */'), 'The obsolete isolated finishing layer must stay removed; shared v5 component rules own cards, controls, focus and reduced-motion behavior.');

const mainStyleStart = html.indexOf('<style>');
const mainStyleEnd = html.indexOf('</style>', mainStyleStart);
const mainStyles = mainStyleStart >= 0 && mainStyleEnd > mainStyleStart ? html.slice(mainStyleStart, mainStyleEnd) : '';
const globalLabelRules = [...mainStyles.matchAll(/(?:^|\n)\s*label\s*\{[^}]*\}/g)];
requireCheck(globalLabelRules.length === 1 &&
  globalLabelRules[0][0].includes('display:block') &&
  globalLabelRules[0][0].includes('color:var(--mu)') &&
  globalLabelRules[0][0].includes('margin:10px 0 0') &&
  globalLabelRules[0][0].includes('font:600 12px var(--fn)'),
  'Global form labels must have one consolidated typography rule; scoped component labels may override it intentionally.');
requireCheck(rules.includes('## 15. Contrato global de campos e foco') &&
  rules.includes('versão '+pkg.version) && rules.includes('Menus Gestão e Ajustes'),
  'The design-system document must describe the current field contract and current app baseline.');
requireCheck(html.includes('--cor-primaria:#315FCB;--cor-primaria-hover:#274BA8;') &&
  (html.match(/--cor-primaria:#8AB4F8;--cor-primaria-hover:#A6C7FF;/g)||[]).length===2 &&
  html.includes('--ui-dashboard-accent:#6B5CE7;') && html.includes('--ui-dashboard-accent:#A99BFF;') &&
  html.includes('--cor-info:#0066CC') && (html.match(/--cor-info:#8AB4F8/g)||[]).length===2,
  'The blue-violet identity must be consistent in light/dark themes, with the red reserved for semantic errors.');
requireCheck((html.match(/--fn:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;/g)||[]).length===3 &&
  !/--fn:[^;]*Inter/i.test(html),
  'All global font tokens must use the same native system font stack.');
requireCheck(html.includes("_0x2f8b68.closest('button,label.bt,a.bt,.c,.b,.ch,h1,h2,h3,h4,summary,.row')") && html.includes("_0x2f8b68.closest('.nt-card-main,.nt-body,[contenteditable=") &&
  html.includes("_0x3e4493.slice(0,_0x408965['index']).trim()") && html.includes("!_0x5701bb[_0x408965[0x0]]"),
  'Emoji-to-icon enhancement must replace leading functional icons in buttons and app cards while preserving user note content.');
requireCheck(html.includes('h4,summary,.row') && html.includes("button,label.bt,a.bt,.c,.b,.ch,h1,h2,h3,h4,summary,.row"), 'The shared icon pass must include expandable summary headings as well as cards and buttons.');
requireCheck(html.includes("regMenuIcon(item.arq?'archive':'ava')") && html.includes("regMenuIcon('link')") && html.includes("regMenuIcon('settings')") && html.includes("regMenuIcon('ach')") && !html.includes("chip((item.arq?'🗄️ ':item.e+' ')") && !html.includes("id=\\x22ev_e\\x22") && !html.includes("'e':'📝'") && !html.includes("||'📝'"), 'Evaluation type, archive, links, settings and ranking controls must use shared line icons instead of configurable emoji glyphs.');
requireCheck(html.includes("'camera':'<path") && html.includes("'bread':'<path") &&
  html.includes("'folder':'<path") && html.includes("'link':'<path") &&
  html.includes("'notes':'<rect") && html.includes("'download':'<path") &&
  html.includes("'☑':'ck'") && html.includes("'📷':'camera'") && html.includes("'🥖':'bread'") && html.includes("'crown':'<path") && html.includes("'👑':'crown'"),
  'Functional checklist, photo, bakery, folder, link, notes and download icons must resolve to line SVGs.');


const navStart = html.indexOf('/* Navegação inferior — vidro do tema');
const navEnd = html.indexOf('/* Refinamento visual do mural e do editor de notas', navStart);
const navStyles = navStart >= 0 && navEnd > navStart ? html.slice(navStart, navEnd) : '';
requireCheck(navStyles.includes('background:rgba(17,24,39,.96)') && navStyles.includes('border:1px solid #35445A'),
  'The mobile bottom navigation must keep its dark navy surface and border in both light and dark app themes.');
requireCheck(navStyles.includes('#nav button.on,#nav button.on:hover{background:transparent!important') &&
  navStyles.includes('#nav::before') && navStyles.includes('background:linear-gradient(135deg,#2B3A50 0%,#202C3F 100%)'),
  'The active navigation item must use the shared rounded navy pill, never an individual square button background.');
requireCheck(navStyles.includes('color:#A99BFF') && !navStyles.includes('#A6C7FF'), 'The active bottom-navigation icon and label must use the restrained violet secondary accent, not the former blue accent.');
requireCheck(contrastRatio('#FFFFFF','#315FCB')>=4.5 && contrastRatio('#102033','#8AB4F8')>=4.5 && contrastRatio('#FFFFFF','#6B5CE7')>=4.5 && contrastRatio('#A99BFF','#1B2637')>=4.5, 'Brand primary buttons must retain WCAG AA text contrast in light and dark themes.');
requireCheck(contrastRatio('#A99BFF','#202C3F')>=4.5, 'The violet active-navigation accent must remain readable on the shared navy navigation surface.');
requireCheck(contrastRatio('#5B6575','#FFFFFF')>=4.5 && contrastRatio('#B2BDCE','#1B2637')>=4.5, 'Secondary text must retain WCAG AA contrast on light and dark card surfaces.');
requireCheck(contrastRatio('#1B6E2F','#FFFFFF')>=4.5 && contrastRatio('#5BCB8D','#1B2637')>=4.5 && contrastRatio('#995700','#FFFFFF')>=4.5 && contrastRatio('#F0B65A','#1B2637')>=4.5 && contrastRatio('#C62828','#FFFFFF')>=4.5 && contrastRatio('#FF7B72','#1B2637')>=4.5 && contrastRatio('#0066CC','#FFFFFF')>=4.5 && contrastRatio('#8AB4F8','#1B2637')>=4.5, 'Success, warning, error and information text tokens must retain WCAG AA contrast on their base surfaces.');
requireCheck(navStyles.includes('font-size:11px!important') && navStyles.includes('flex:0 0 13px') &&
  navStyles.includes('white-space:nowrap') && navStyles.includes('text-overflow:clip'),
  'All bottom navigation labels, including Ajustes, must keep the same fixed readable font size without shrinking.');

for (const name of Object.keys(ceilings)) {
  requireCheck(
    legacyDialogs[name] <= ceilings[name],
    'New native ' + name + '() usage detected: ' + legacyDialogs[name] + ' exceeds audited baseline ' + ceilings[name] + '.'
  );
}


requireCheck(html.indexOf("const THEME_KEY='st_tema'")>0&&html.indexOf("const THEME_KEY='st_tema'")<html.indexOf('<style>'), 'Theme and motion preferences must be applied in the document head before first paint.');
requireCheck(html.includes("setTheme:value=>{if(['auto','light','dark'].includes(value))save(THEME_KEY,value)}")&&html.includes("setMotion:value=>{if(['auto','reduce'].includes(value))save(MOTION_KEY,value)}"), 'Appearance preferences must validate supported values and persist locally.');
requireCheck(html.includes("group('Preferências',preferences)")&&html.includes("Aparência e acessibilidade")&&html.includes("openAppearanceSettings()"), 'Ajustes must expose a dedicated appearance and accessibility entry.');
requireCheck(html.includes("role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"st-pref-title\"")&&html.includes("window.__stAppearanceEsc")&&html.includes("event.key==='Escape'"), 'Appearance settings must provide a labelled modal, Escape close and keyboard focus containment.');
requireCheck(html.includes(':root[data-theme="dark"]')&&html.includes('@media(prefers-color-scheme:dark)')&&html.includes('html[data-motion="reduce"] *::before'), 'Manual themes must coexist with automatic system theme and reduced-motion preference.');

requireCheck(html.includes("configProfileHeader()")&&html.includes("filterConfigMenu(this.value)")&&html.includes("config-menu-no-results"), 'Settings must show the signed-in profile and provide an accessible local search with an empty state.');
requireCheck(html.includes("configMenuCard('diag','Diagnóstico do aparelho'")&&html.includes('function openAppDiagnostics()')&&html.includes('function refreshAppDiagnostics()'), 'Settings must expose a working device diagnostics screen.');
requireCheck(html.includes('Nenhum dado será apagado ou enviado.')&&html.includes('navigator.storage.estimate')&&html.includes('navigator.serviceWorker.controller')&&html.includes('caches.keys'), 'Device diagnostics must remain read-only and inspect storage, cache and Service Worker state.');
requireCheck(html.includes("group('Notificações',notifications)")&&html.includes("group('Ajuda',help)"), 'Settings options must be grouped by subject rather than mixing notifications and help into account actions.');


requireCheck(
  html.split('function configProfileHeader(').length === 2 &&
  html.includes('profileAvatarImageMarkup(name)'),
  'Profile header must have one declaration and render the shared avatar.'
);
requireCheck(
  html.includes("const PROFILE_AVATAR_KEYS=['classico','moderna','inteligente','animada','determinado']") &&
  html.includes('function profileAvatarMarkup(person,name)') &&
  html.includes('window.stProfileAvatarMarkup') &&
  html.includes('function profileAvatarLoadTeamMeta()'),
  'Profile avatars must use one shared renderer and organization-scoped metadata loader.'
);
requireCheck(
  html.includes("createImageBitmap(file)") &&
  html.includes("canvas.toBlob(resolve,'image/webp',quality)") &&
  html.includes('blob.size<=102400') &&
  html.includes("accept=\"image/*\""),
  'Personal photos must be cropped and compressed to WebP within the 100 KiB limit.'
);
requireCheck(
  html.includes("function profileAvatarEditorOpen()") &&
  html.includes('profileAvatarSchemaAvailable') &&
  html.includes('A edição de fotos será liberada após a atualização segura do banco de dados.') &&
  html.includes("supa.storage.from('profile-avatars').upload"),
  'Photo editing must remain gated until the avatar schema is available and use the private bucket.'
);
requireCheck(
  html.includes("profileAvatarMarkup(_0x6cf3c,_0x6cf3c['n'])") &&
  html.includes("profileAvatarMarkup(_0x34c024,_0x34c024['n'])") &&
  html.includes("profileAvatarMarkup(leader,leader.n||'Líder')") &&
  html.includes("profileAvatarMarkup(member,member.n)"),
  'Employee directory, profile details, leadership and subordinate cards must use the shared avatar renderer.'
);
requireCheck(
  html.includes("profileAvatarUpdateSelectPreview") &&
  html.includes('id=\"pel_person_preview\"') &&
  html.includes('<select id=\"pel_person\"'),
  'Evaluation employee selection must remain a native select with an adjacent avatar preview.'
);
requireCheck(
  routine.includes('root.stProfileAvatarMarkup') &&
  routine.includes('rt-history-person-head'),
  'Routine history must use the shared avatar bridge without duplicating profile queries.'
);
requireCheck(
  routine.includes("+'</span></div></div></button>'+(expanded?"),
  'Routine history must close the avatar/name row before its disclosure controls.'
);


requireCheck(
  html.includes("if(profileAvatarTeamOrg!==org){profileAvatarClearTeamCache();profileAvatarTeamOrg=org;}") &&
  html.includes("if(profileAvatarTeamLoadPromise===pending)profileAvatarTeamLoadPromise=null;") &&
  html.includes("stopCloudSync();\n        profileAvatarClearCache();"),
  'Avatar metadata requests must be isolated by organization and all private image caches cleared on sign-out.'
);


const evalProgressStart=html.indexOf('function progTipos(){');
const evalProgressEnd=html.indexOf('const goR=',evalProgressStart);
const evalProgressSource=evalProgressStart>=0&&evalProgressEnd>evalProgressStart?html.slice(evalProgressStart,evalProgressEnd):'';
requireCheck(
  evalProgressSource.includes("regMenuIcon('ava')")&&evalProgressSource.includes("regMenuIcon('temp')")&&evalProgressSource.includes("regMenuIcon('eq')")&&!/\p{Extended_Pictographic}/u.test(evalProgressSource),
  'Evaluation progress indicators must use the shared line-icon system instead of functional emoji glyphs.'
);


const emojiHelperStart=html.indexOf('function enhEmojiIcons(');
const emojiHelperEnd=html.indexOf('function ',emojiHelperStart+24);
const emojiHelper=emojiHelperStart>=0&&emojiHelperEnd>emojiHelperStart?html.slice(emojiHelperStart,emojiHelperEnd):'';
requireCheck(
  emojiHelper.includes("'💼':'eq'")&&emojiHelper.includes("IC(")&&
  emojiHelper.includes(".nt-card-main,.nt-body,[contenteditable=\"true\"]")&&
  html.includes('MutationObserver')&&html.includes('enhEmojiIcons();'),
  'Functional emoji prefixes must resolve to the shared SVG icon set while note content and editable text remain untouched.'
);
requireCheck(
  !html.includes('Toque\\\\x20em\\\\x20⬜')&&!html.includes('O\\\\x20sino\\\\x20🔔')&&
  !html.includes('Em\\\\x20⚙️\\\\x20Configuração')&&!html.includes('botão\\\\x20🚫'),
  'Help copy and release history must describe controls in words rather than embedding emoji glyphs mid-sentence.'
);

const alertStart=html.indexOf('function alerts(){');
const alertEnd=html.indexOf('const secOf',alertStart);
const dashboardAlerts=alertStart>=0&&alertEnd>alertStart?html.slice(alertStart,alertEnd):'';
requireCheck(
  dashboardAlerts.includes("type:'temperature'")&&dashboardAlerts.includes("type:'checklist'")&&
  dashboardAlerts.includes("type:'refrigeration'")&&dashboardAlerts.includes("type:'rating'")&&
  !/\p{Extended_Pictographic}/u.test(dashboardAlerts)&&
  html.includes('function dashboardAlertMarkup(item){')&&html.includes('function dashboardAlertEmpty(){'),
  'Home operational alerts must use semantic alert types and accessible SVG icons instead of functional emoji prefixes.'
);
requireCheck(
  publicEvaluation.includes('content="#315FCB"')&&publicEvaluation.includes('--eval-primary:#315FCB;')&&
  publicEvaluation.includes('--eval-accent:#6B5CE7;')&&publicEvaluation.includes('--eval-primary:#8AB4F8;')&&
  publicEvaluation.includes('--eval-accent:#A99BFF;')&&publicEvaluation.includes('background:var(--eval-gradient)')&&
  !/--eval-primary:#B42332|--eval-primary:#EA7881/.test(publicEvaluation)&&
  !/\p{Extended_Pictographic}/u.test(publicEvaluation),
  'The public Evaluation form must share the blue-violet brand in light/dark themes and keep red reserved for semantic error states.'
);
requireCheck(
  publicEvaluation.includes('id="loading" role="status" aria-live="polite"')&&
  publicEvaluation.includes('id="failure" role="alert" aria-live="assertive"')&&
  publicEvaluation.includes('id="error" role="alert" aria-live="assertive"')&&
  publicEvaluation.includes('id="done" role="status" aria-live="polite"'),
  'The public Evaluation form must announce loading, errors and successful submission to assistive technology.'
);

const evaluationStart=html.indexOf('function rAva(){');
const evaluationEnd=html.indexOf('function evalGroupLabel',evaluationStart);
const evaluationSource=evaluationStart>=0&&evaluationEnd>evaluationStart?html.slice(evaluationStart,evaluationEnd):'';
requireCheck(
  evaluationSource.includes('class="evaluation-dashboard"')&&evaluationSource.includes('class="g2 eval-overview"')&&html.includes('.evaluation-dashboard .eval-overview>.c{')&&html.includes('grid-template-areas:"label score" "count score"'),
  'The internal Evaluation screen must render its full-width team summary with a distinct, responsive hierarchy.'
);
requireCheck(
  html.includes('.evaluation-dashboard .eval-overview>.c{')&&html.includes('border:1px solid var(--ui-card-border);')&&html.includes('border-radius:var(--ui-card-radius);')&&html.includes('background:var(--ui-card-surface,var(--cd));')&&html.includes('box-shadow:var(--ui-card-shadow);')&&!html.includes('.evaluation-dashboard>.c{border-radius:15px}'),
  'The internal Evaluation summary must use the shared translucent card border, radius, blue-violet surface and shadow tokens.'
);

requireCheck(
  publicEvaluation.includes('--eval-border:color-mix(in srgb,var(--eval-text) 14%,transparent);') &&
  publicEvaluation.includes('--eval-border-divider:color-mix(in srgb,var(--eval-text) 10%,transparent);') &&
  publicEvaluation.includes('border:1px solid color-mix(in srgb,#9B1C24 24%,transparent)') &&
  publicEvaluation.includes('border:1px solid color-mix(in srgb,#176334 25%,transparent)'),
  'Public Evaluation surfaces must use theme-derived translucent borders while keeping semantic error/success states distinct.'
);
requireCheck(
  html.includes('.nt-editor-tools button{') &&
  html.includes('border:1px solid var(--ui-card-border)') &&
  html.includes('border-bottom:1px solid var(--ui-card-divider)'),
  'Notes controls and separators must use the shared subtle border and divider tokens.'
);


requireCheck(
  html.includes('.c,details,.lgc,.dashboard-card,.metric-card{') &&
  !html.includes('.c,details,.lgc,.reg-menu-tile,.dashboard-card,.metric-card{') &&
  html.includes('.reg-menu-tile,.reg-menu-screen.launch-menu .reg-menu-tile{') &&
  html.includes('border:1px solid var(--ui-card-border)!important;') &&
  html.includes('background:var(--ui-card-surface,var(--ui-card-background))!important;') &&
  html.includes('box-shadow:var(--ui-card-shadow)!important;'),
  'Gestão and Ajustes menu tiles must receive their card appearance from the shared identity tokens, without a redundant generic card layer.'
);


requireCheck(!html.includes('.config-menu-card:active{') &&
  !html.includes('.config-menu-card:focus-visible{') &&
  html.includes('button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{') &&
  html.includes('outline:2px solid var(--vi)'),
  'Settings menu cards must use the shared touch and keyboard-focus behavior instead of isolated overrides.'
);

requireCheck(
  html.includes('function configMenuCard(icon,label,hint,action){') &&
  html.includes('function rRegMenuCard(key,label,action){') &&
  !html.includes('class="reg-menu-tile config-menu-card" aria-label=') &&
  !html.includes('data-reg-area="'+esc(key)+'" aria-label=') ,
  'Menu cards must expose their visible title and hint as their accessible name instead of replacing them with a title-only aria-label.'
);

requireCheck(!html.includes('.reg-menu-tile:focus-visible{') &&
  html.includes('button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{') &&
  html.includes('outline:2px solid var(--vi)') && html.includes('outline-offset:2px'),
  'All module menu tiles must inherit the shared violet keyboard-focus indicator instead of overriding it locally.'
);


const nestedSurfaceRule = html.match(/\.page-content \.c \.c,\s*\.sheet > \.c \.c\{([^}]*)\}/)?.[1] || '';
requireCheck(!!nestedSurfaceRule &&
  nestedSurfaceRule.includes('background:var(--sf)!important;') &&
  nestedSurfaceRule.includes('box-shadow:none!important;') &&
  !/padding:|border(?:-color)?\s*:|border-radius\s*:/.test(nestedSurfaceRule),
  'Nested cards in pages and sheets must retain neutral surface and flat elevation without overriding canonical global geometry.'
);


const configSearchRule = mainStyles.match(/\.config-menu-search\{([^}]*)\}/)?.[1] || '';
requireCheck(configSearchRule.includes('display:block') &&
  configSearchRule.includes('margin-bottom:14px') &&
  !/min-height:46px|padding:11px 14px|border:1px solid var\(--bd\)|border-radius:14px|background:var\(--cd\)|font:14px system-ui/.test(configSearchRule) &&
  !mainStyles.includes('.config-menu-search:focus-visible{'),
  'Settings search must inherit the shared form-field surface, sizing, typography and focus tokens; keep only its layout spacing locally.'
);


const launchCardRules = [...mainStyles.matchAll(/\.launch-card\{([^}]*)\}/g)].map(match => match[1]);
const launchPrimaryRule = mainStyles.match(/\.launch-primary\{([^}]*)\}/)?.[1] || '';
requireCheck(launchCardRules.length === 1 &&
  launchCardRules[0].includes('padding:14px 16px') &&
  launchCardRules[0].includes('border-radius:18px!important') &&
  launchPrimaryRule.includes('display:flex') &&
  launchPrimaryRule.includes('align-items:center') &&
  launchPrimaryRule.includes('gap:12px') &&
  launchPrimaryRule.includes('min-height:82px') &&
  !mainStyles.includes('gap:14px;min-height:96px') &&
  !mainStyles.includes('.launch-primary{gap:10px;padding:14px}'),
  'Management launch cards must use one consolidated card surface and one effective primary layout rule.'
);


const launchPlusRules = [...mainStyles.matchAll(/(?:^|\n)\s*\.launch-plus\{([^}]*)\}/g)].map(match => match[1]);
const launchInfoRules = [...mainStyles.matchAll(/(?:^|\n)\s*\.launch-info\{([^}]*)\}/g)].map(match => match[1]);
requireCheck(launchPlusRules.length === 1 &&
  launchPlusRules[0].includes('width:52px') &&
  launchPlusRules[0].includes('border-radius:14px!important') &&
  launchPlusRules[0].includes('font:400 27px/1 var(--fn)') &&
  launchPlusRules[0].includes('box-shadow:none!important') &&
  launchInfoRules.length === 1 &&
  launchInfoRules[0].includes('font:13px/1.55 var(--fn)'),
  'Launch action button and helper text must each have one consolidated base rule while retaining scoped mobile adjustments.'
);


const itRules = [...mainStyles.matchAll(/(?:^|\n)\s*\.it\{([^}]*)\}/g)].map(match => match[1]);
requireCheck(itRules.length === 1 &&
  itRules[0].includes('display:flex') &&
  itRules[0].includes('align-items:center') &&
  itRules[0].includes('gap:12px!important') &&
  itRules[0].includes('padding:11px 0!important') &&
  itRules[0].includes('border-top:1px solid var(--bd)!important') &&
  mainStyles.includes('.it:first-child{border-top:0!important}'),
  'List rows must have one consolidated base rule and the first row must not inherit a top divider.'
);


const equipmentSaveStart = html.indexOf('function saveEq(){');
const equipmentSaveEnd = html.indexOf('async function delEq', equipmentSaveStart);
const equipmentSave = equipmentSaveStart >= 0 && equipmentSaveEnd > equipmentSaveStart
  ? html.slice(equipmentSaveStart, equipmentSaveEnd)
  : '';
const toleranceValidation = "if(_0x5edb3c<=_0x2a9a29)return window.stAlert('O\\x20valor\\x20tolerável\\x20deve\\x20ser\\x20maior\\x20que\\x20o\\x20ideal.');";
requireCheck(
  equipmentSave.includes(toleranceValidation) &&
  equipmentSave.indexOf(toleranceValidation) < equipmentSave.indexOf("S['equip']=S['equip']||[]"),
  'Equipment temperature limits must reject a tolerable threshold equal to or below the ideal threshold before changing stored equipment.'
);


const temperatureSaveStart = html.indexOf('function addL(){');
const temperatureSaveEnd = html.indexOf('function editL', temperatureSaveStart);
const temperatureSave = temperatureSaveStart >= 0 && temperatureSaveEnd > temperatureSaveStart
  ? html.slice(temperatureSaveStart, temperatureSaveEnd)
  : '';
const temperatureEquipmentGuard = "if(_0x571d06&&'temp'===_0x7c8c8d){const selectedTempEquipment=(S['equip']||[]).find(item=>item.id===_0x3680ae['eq']);if(!selectedTempEquipment)return window.stAlert('Selecione um equipamento cadastrado.');";
const temperatureValueGuard = "if(''===String(_0x3680ae['t']??'').trim()||!Number.isFinite(Number(_0x3680ae['t'])))return window.stAlert('Informe uma temperatura válida.');";
requireCheck(
  temperatureSave.includes(temperatureEquipmentGuard) &&
  temperatureSave.includes(temperatureValueGuard) &&
  temperatureSave.indexOf(temperatureEquipmentGuard) < temperatureSave.indexOf("if('temp'===_0x7c8c8d)"),
  'New temperature entries must select an existing equipment and provide a finite numeric temperature before creating a record.'
);


const configProfileRule = mainStyles.match(/(?:^|\n)\s*\.config-profile-head\{([^}]*)\}/)?.[1] || '';
const configProfileSyncRule = mainStyles.match(/(?:^|\n)\s*\.config-profile-sync\{([^}]*)\}/)?.[1] || '';
requireCheck(configProfileRule.includes('border:1px solid var(--ui-card-border)') &&
  configProfileRule.includes('border-radius:var(--ui-card-radius)') &&
  configProfileRule.includes('background:var(--ui-card-surface,var(--cd))') &&
  configProfileSyncRule.includes('border:1px solid var(--ui-card-border)') &&
  mainStyles.includes('color-mix(in srgb,var(--ok) 42%,transparent)') &&
  mainStyles.includes('color-mix(in srgb,var(--ac) 42%,transparent)') &&
  mainStyles.includes('color-mix(in srgb,var(--no) 42%,transparent)'),
  'Settings profile and sync status surfaces must use translucent shared borders and global card tokens.'
);

if (failures.length) {
  console.error('Super Tudo UI standards check failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exitCode = 1;
} else {
  console.log('Super Tudo UI standards check passed.');
  console.log('Legacy native dialogs (must not increase): ' + JSON.stringify(legacyDialogs));
}
