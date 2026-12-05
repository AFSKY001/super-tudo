import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const html=read('index.html'),notes=read('notes.js'),sql=read('supabase/migrations/20261123190000_create_notes_module.sql'),hardening=read('supabase/migrations/20261124202453_harden_notes_security.sql');
const build=read('scripts/build-protected.mjs'),sw=read('sw.js'),pkg=JSON.parse(read('package.json')),lock=JSON.parse(read('package-lock.json'));
const failures=[];
let checkCount=0;
const check=(ok,message)=>{checkCount++;if(!ok)failures.push(message);};
try{new Function(notes);console.log('PASS - sintaxe do módulo de notas');}catch(error){failures.push('notes.js syntax: '+error.message);}
check(/<script src="\/notes\.js(?:\?[^" ]*)?"><\/script>/.test(html),'index must load the notes module.');
check(html.includes('<script src="/notes.js?v='+pkg.version+'"></script>'),'notes module cache key must match the application version.');
check(build.includes("'notes.js'"),'protected build must include notes.js.');
check(sw.includes("'/notes.js'")&&sw.includes('super-tudo-v'+pkg.version),'service worker must cache the notes module under the current version.');
check(pkg.version===lock.version&&lock.packages?.['']?.version===pkg.version,'package versions must be aligned.');
check(html.includes("const APP_VERSION='"+pkg.version+"'")&&html.includes("'v':'"+pkg.version+"'"),'application version and release history must match.');
check(html.includes("['Bloco de notas',[['r:notes'")&&html.includes("['l:notes'")&&html.includes("['m:notes'"),'notes permissions must be exposed in the existing permission editor.');
check(html.includes('nt-page')&&html.includes('nt-card')&&html.includes('nt-editor')&&html.includes('prefers-reduced-motion:reduce){.nt-page'),'notes styles must use the shared design tokens and reduced-motion support.');
check(html.includes('html:has(.nt-page),html:has(.nt-editor){overscroll-behavior-x:contain}')&&html.includes('.nt-editor{position:relative;display:flex;flex-direction:column;min-height:calc(100dvh - 150px);margin:-4px -2px 0;padding:14px clamp(14px,3vw,22px);overflow-x:clip;overscroll-behavior-x:contain'),'notes screens must contain horizontal overscroll and prevent accidental sideways navigation.');
check(html.includes('html:has(.nt-page),html:has(.nt-editor){overscroll-behavior-x:contain}'),'the viewport must contain browser edge-swipe navigation while notes are open.');
check(html.includes("))+(isFullAccess()||can('r:notes')")&&html.includes("</button>':'')+_0x3ac14e(0x59a)+regMenuVersion()")&&html.includes('data-notes-tile')&&html.includes('Bloco de Notas')&&html.includes('stNotesOpen()'),'notes tile must be inside the registry grid and before its closing tag.');
check(html.includes('data-st-notes-fallback')&&html.includes('window.stNotesOpen=fallback')&&html.includes('script.onerror')&&html.includes('script.onload'),'notes access must recover when the module did not register its global open handler.');
check(notes.trimEnd().endsWith('})(window);')&&notes.includes("root.__ST_NOTES_MODULE_READY__=true")&&notes.includes("root.__ST_NOTES_BOOT_ERROR__='routine_bridge_missing'"),'notes module must expose an explicit initialization status.');
check(notes.includes("supa.from('notas')")&&notes.includes("schema:'public',table:'notas'"),'notes must use the Supabase table and Realtime.');
check(notes.includes("allowed('l:notes')")&&notes.includes("allowed('r:notes')")&&notes.includes("allowed('m:notes')"),'notes UI must check the three permission levels.');
check(notes.includes('function cleanupViewport()')&&notes.includes("removeEventListener('resize',state.viewportHandler)")&&notes.includes("removeEventListener('scroll',state.viewportHandler)"),'notes must release visual viewport listeners when the editor closes.');
check(notes.includes('state.viewport=viewport')&&notes.includes('state.viewportHandler=update')&&notes.includes('cleanupViewport();state.editor=null'),'notes must keep only one viewport handler across editor sessions.');
const notesOpen=notes.slice(notes.indexOf('function open(){'),notes.indexOf('async function backToRegistry'));
check(notesOpen.includes('cleanupViewport();')&&notesOpen.includes('state.editor=null'),'re-entering the notes module must release the previous viewport listeners before resetting the editor.');
check(notes.includes('root.stNotesOpen=open')&&notes.includes('onclick="window.stNotes')&&notes.includes('oninput="window.stNotes')&&html.includes('onclick="window.stNotesOpen()'),'notes inline event handlers must explicitly resolve functions from window.');
check(!notes.includes('appendTileToGrid')&&((html.match(/data-notes-tile/g)||[]).length===1),'notes tile must have one insertion path only.');
check(notes.includes("if(!title&&!textOf(body).trim()&&!n.id)")&&notes.includes("setTimeout(()=>saveNow(),800)"),'new empty notes must not be inserted, existing empty notes must still save sharing changes, and autosave must be debounced.');
check(notes.includes("getData('text/plain')")&&notes.includes('function sanitize(html)')&&notes.includes("['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','SVG','MATH','TEMPLATE']"),'pasted text and displayed HTML must be sanitized.');
check(notes.includes("state.lastUpdated")&&notes.includes("q=q.eq('updated_at',expectedUpdatedAt)"),'note updates must detect stale revisions rather than silently overwrite another device.');
check(notes.includes('if(!state.dirty)return true;')&&notes.includes('const current=JSON.stringify')&&notes.includes('if(current===snapshot)'),'autosave must preserve edits made while an earlier save is still in flight.');
check(notes.includes('super-tudo-notes-drafts')&&notes.includes('indexedDB.open')&&notes.includes("createObjectStore('drafts'"),'offline drafts must use persistent IndexedDB storage.');
check(notes.includes('function persistDraft(owner=currentIdentity())')&&notes.includes('function recoverDraft(id,owner=currentIdentity())')&&notes.includes('await persistDraft(owner);'),'drafts must be persisted before online save attempts and recoverable after reload.');
check(notes.includes("state.recoveredDraft=true")&&notes.includes("Rascunho recuperado deste aparelho")&&notes.includes("root.addEventListener('online'"),'recovered drafts must be restored and retried after reconnecting.');
check(notes.includes('await removeDraft(n.id,owner)')&&notes.includes("removeDraft('new',owner)"),'successfully saved drafts must be removed from local storage.');
check(notes.includes('baseUpdatedAt:state.lastUpdated')&&notes.includes("q=q.eq('updated_at',expectedUpdatedAt)"),'recovered drafts must retain optimistic concurrency protection.');
check(notes.includes("const currentIdentity=()=>({org:org(),user:user()})")&&notes.includes("const isCurrentIdentity=owner=>!!owner&&owner.org===org()&&owner.user===user()")&&notes.includes("function draftKey(id,owner=currentIdentity()){return 'draft:'+owner.org+':'+owner.user+':")&&notes.includes("function removeDraft(id,owner=currentIdentity())")&&notes.includes("function recoverDraft(id,owner=currentIdentity())"),'local drafts must keep their original organization/user identity even when account switching happens during queued storage work.');
check(notes.includes("if(!isCurrentIdentity(owner))return false;")&&notes.includes(".eq('id',n.id).eq('org_id',owner.org)")&&notes.includes("org_id:owner.org")&&notes.includes("await removeDraft('new',owner)"),'queued autosaves must never run under a different account or delete another account draft.');
check(notes.includes('const expectedUpdatedAt=state.editor===n?state.lastUpdated:baseUpdatedAt')&&notes.includes("q=q.eq('updated_at',expectedUpdatedAt)"),'queued edits to the same open note must use the latest successful revision while preserving the original revision for a note that is no longer active.');
check(notes.includes("let editorOpenGeneration=0")&&notes.includes("generation!==editorOpenGeneration||!isCurrentIdentity(owner)")&&notes.includes("recoverDraft(n?.id||'new',owner)"),'a late IndexedDB draft read must not replace the editor after account or note navigation changes.');
check(notes.includes("supa.removeChannel(state.channel)")&&notes.includes("function backToRegistry()"),'Realtime subscription must be released when leaving the notes module.');
check(notes.includes('root.stNotesBack=()=>state.editor?back():backToRegistry()')&&notes.includes('if(saved===false)return'),'editor navigation must return to the board and keep the editor open if saving fails.');
check(notes.includes("state.tab==='lixeira'")&&notes.includes("30*86400000")&&notes.includes('stNotesRestore'),'trash must support restore and 30-day cleanup.');
check(sql.includes('org_id uuid not null')&&sql.includes('enable row level security')&&sql.includes('notas_select')&&sql.includes('notas_insert')&&sql.includes('notas_update')&&sql.includes('notas_delete'),'notes SQL must enforce tenant-scoped RLS for all operations.');
check(sql.includes("author_id := v_uid")&&sql.includes('new.author_id := old.author_id')&&sql.includes('new.author_name := old.author_name'),'author identity must be assigned by the database and immutable.');
check(sql.includes("notas_has_permission('l:notes'")&&sql.includes("notas_has_permission('r:notes'")&&sql.includes("notas_has_permission('m:notes'"),'database policies must enforce create, read, and moderation permissions.');
check(notes.includes('!!n.shared&&canModerate()')&&notes.includes("n.shared&&(allowed('r:notes')||canModerate())"),'moderators must only see and edit notes explicitly shared with the team.');
check(notes.includes('canToggleShare=!n.id||isOwner(n)')&&notes.includes("readOnly||!canToggleShare?'disabled':''"),'only the note author may change its sharing state.');
check(notes.includes("b.classList.toggle('on',selected)")&&notes.includes("b.setAttribute('aria-checked',String(selected))"),'selected note color must update both visual and accessible selected states.');
check(!notes.includes('<input <div id="nt-toolbar"')&&notes.indexOf('id="nt-format-panel"')<notes.indexOf('id="nt-toolbar"')&&notes.includes('id="nt-format-close"'),'formatting controls must stay inside a valid collapsible panel with a persistent close control.');
check(notes.indexOf('class="nt-editor-footer"')<notes.indexOf('id="nt-title"'),'note sharing controls must stay above the note content and be immediately accessible.');
check(notes.indexOf('id="nt-toolbar"')<notes.indexOf('id="nt-title"')&&html.includes('.nt-toolbar{position:sticky;top:0;bottom:auto;z-index:5;display:flex;align-items:center;flex:1 1 auto;')&&html.includes('overflow-x:auto')&&html.includes('.nt-format-close{flex:0 0 38px;width:38px'),'formatting controls must form a horizontally scrollable row with a fixed close control.');
check(sql.includes("shared = true\n    and public.notas_has_permission('m:notes', org_id)"),'database moderation policies must not expose or mutate private notes.');
check(sql.includes('alter publication supabase_realtime add table public.notas'),'notes must be enabled for Realtime.');
check(hardening.includes('create schema if not exists private')&&hardening.includes('create or replace function private.notas_has_permission'),'permission helper must live in a non-exposed schema.');
check(hardening.includes('grant usage on schema private to authenticated')&&hardening.includes('grant execute on function private.notas_has_permission(text, uuid) to authenticated'),'RLS must retain authenticated access to the private permission helper.');
check(hardening.includes('drop function if exists public.notas_has_permission(text, uuid)'),'public RPC permission helper must be removed after policies move.');
check(hardening.includes('revoke all on function public.notas_set_author() from public, anon, authenticated'),'trigger helper must not be callable through the public Data API.');
check(hardening.includes('idx_notas_author_id')&&hardening.includes('on public.notas(author_id)'),'author foreign key must have a dedicated supporting index.');
check((hardening.match(/private\.notas_has_permission\(/g)||[]).length>=9&&hardening.includes('drop function if exists public.notas_has_permission(text, uuid)'),'all note RLS policies must call the private helper and remove the old public RPC.');
check((hardening.match(/\(select auth\.uid\(\)\)/g)||[]).length>=4,'notes RLS policies must use initplan-friendly auth.uid calls.');
check(notes.includes('MAX_NOTE_BODY_LENGTH=400000')&&notes.includes('length<380000')&&notes.includes('canvas.width=900;canvas.height=360'),'drawing payload and note body limits must allow normal sketches without unbounded data URLs.');
check(notes.includes('function createChecklist()')&&notes.includes('nt-check-item')&&notes.includes('data-checked'),'selected text must convert to persistent checklist items.');
check(notes.includes('function persistDraft(owner=currentIdentity())')&&notes.includes('await recoverDraft(')&&notes.includes('persistDraft();'),'drawing and checklist editing must retain offline draft persistence.');
check(notes.includes('state.formatOpen')&&notes.includes("formatOpen?.addEventListener('click',()=>setFormatOpen(true))")&&notes.includes("formatClose?.addEventListener('click',()=>setFormatOpen(false))"),'the formatting panel must open and close without losing the note editor state.');
check(notes.includes('nt-empty-note-float')&&html.includes('.nt-empty-icon.nt-empty-note-float{animation:nt-note-float')&&html.includes('@keyframes nt-note-float')&&html.includes('prefers-reduced-motion:reduce){.nt-empty-icon.nt-empty-note-float{animation:none!important;'),'the empty personal notes icon must float gently and respect reduced-motion preferences.');
check(notes.includes("child.tagName==='IMG'&&c==='nt-drawing-image'")&&notes.includes('safeImageSrc'),'only bounded PNG drawings may survive note sanitization.');
check(html.includes('.nt-draw-panel')&&html.includes('#nt-draw-canvas')&&html.includes('.nt-body .nt-drawing-image'),'drawing controls and responsive image styles must exist.');
check(html.includes('.nt-editor-tools')&&html.includes('.nt-palette-grid')&&html.includes('.nt-palette{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + var(--nt-kb,0px) + 12px)')&&html.includes('.nt-palette-scrim')&&html.includes('.nt-check-item[data-checked="true"]'),'palette must appear as a compact safe-area-aware lower panel and checklist styles must exist.');
check(notes.includes('let notesLoadGeneration=0')&&notes.includes('const generation=++notesLoadGeneration')&&notes.includes('if(generation!==notesLoadGeneration)return')&&notes.includes('if(generation===notesLoadGeneration)state.error=')&&notes.includes('if(generation===notesLoadGeneration){state.loading=false;render();}'),'respostas antigas do mural não podem substituir o resultado da consulta mais recente nem encerrar seu estado de carregamento.');
check(notes.includes("root.requestAnimationFrame(()=>{if(V.rs==='notes')render();});"),'the notes board must render after its route host is mounted.');
check(notes.includes('query.abortSignal(loadController.signal)')&&notes.includes('15000')&&notes.includes('O carregamento das notas demorou demais'),'the notes board must leave its loading state with a retryable error if the server does not respond.');
check(notes.includes('async function share(value)')&&notes.includes('const saved=await saveNow()')&&notes.includes("Compartilhada com a equipe ✓"),'sharing changes must be saved immediately and report the confirmed result.');
check(notes.includes("if(!title&&!textOf(body).trim()&&!n.id)"),'an existing empty note must still persist its sharing flag.');

const fallbackMatch=html.match(/<script data-st-notes-fallback>([\s\S]*?)<\/script>/);
check(!!fallbackMatch,'notes fallback script must be extractable for isolated runtime tests.');
if(fallbackMatch){
 function createFallbackHarness(alreadyReady=false){
  const alerts=[],scripts=[];
  let opens=0;
  const originalOpen=()=>{opens++;};
  const window={stAlert:message=>alerts.push(message)};
  if(alreadyReady){window.stNotesOpen=originalOpen;window.__ST_NOTES_MODULE_READY__=true;}
  const document={createElement:tag=>({tagName:tag,src:'',async:false,onload:null,onerror:null}),head:{appendChild:script=>scripts.push(script)}};
  vm.runInNewContext(fallbackMatch[1],{window,document,APP_VERSION:pkg.version});
  return {window,alerts,scripts,originalOpen,open(){opens++;},get opens(){return opens;}};
 }
 {
  const h=createFallbackHarness(true);
  check(h.window.stNotesOpen===h.originalOpen&&h.scripts.length===0,'an already initialized notes module must not be replaced or reloaded by the fallback.');
 }
 {
  const h=createFallbackHarness();
  h.window.stNotesOpen();
  h.window.stNotesOpen();
  check(h.scripts.length===1&&h.scripts[0].src.includes('/notes.js?v='+encodeURIComponent(pkg.version)),'repeated notes-open requests must share one fallback load using the current app version.');
  h.window.stNotesOpen=()=>h.open();
  h.window.__ST_NOTES_MODULE_READY__=true;
  h.scripts[0].onload();
  check(h.opens===1&&h.alerts.length===0,'a successful fallback load must open notes once and avoid an error alert.');
 }
 {
  const h=createFallbackHarness();
  h.window.stNotesOpen();
  h.scripts[0].onload();
  check(h.alerts.some(message=>message.includes('não conseguiu iniciar')),'a loaded script that did not initialize the module must report a recoverable initialization error.');
 }
 {
  const h=createFallbackHarness();
  h.window.stNotesOpen();
  h.scripts[0].onerror();
  check(h.alerts.some(message=>message.includes('Não foi possível carregar')),'a failed fallback network load must report a recoverable loading error.');
 }
}


// Contratos adicionais do redesign compacto, editor acessível e testes de segurança do preview.
check(html.includes('color:var(--tx);box-shadow:var(--ui-shadow-card')&&html.includes('color-mix(in srgb,var(--nt-bg) 24%,var(--cd))'),'the note editor must inherit light/dark theme surfaces instead of forcing a white page.');
check(html.includes('background:color-mix(in srgb,var(--cd) 88%,transparent)')&&html.includes('border-bottom:1px solid color-mix(in srgb,var(--tx) 14%,var(--bd))'),'the note toolbar and editor dividers must remain legible in both themes.');
check(html.includes('outline:none;color:var(--tx);font:16px/1.55 system-ui')&&html.includes('.nt-body:empty:before{content:attr(data-placeholder);color:var(--mu);opacity:.85;pointer-events:none}'),'note body text and empty-state placeholder must follow the active theme.');
check(html.includes('.nt-title::placeholder{color:var(--mu);opacity:.85}')&&html.includes('box-shadow:none;color:var(--tx);font:700 23px/1.2 var(--fn,system-ui)'),'the note title and placeholder must remain readable in light and dark themes.');
check(html.includes('background:var(--sf);color:var(--tx);font:650 12px system-ui')&&html.includes('background:color-mix(in srgb,var(--pr) 10%,var(--cd));color:var(--pr)'),'note editor tools must use semantic surfaces and selected states instead of fixed white backgrounds.');
check(html.includes('background:color-mix(in srgb,var(--cd) 92%,transparent);box-shadow:var(--sh1)')&&html.includes('.nt-toolbar button:active{background:var(--sf)}')&&html.includes('background:var(--bd);margin:0 2px'),'formatting toolbar controls and separators must retain contrast in both themes.');
check(html.includes('.nt-editor-head #nt-status{flex:1;text-align:center;font-size:11px;color:var(--mu)}')&&html.includes('background:var(--sf);color:var(--mu);font-size:11px'),'editor status and read-only notice must inherit semantic theme colors.');
check(html.includes('border:1px solid var(--ui-card-border);border-radius:12px;background:var(--sf);color:var(--mu);font-size:10px')&&html.includes('margin:0;color:var(--tx);font-size:12px'),'editor footer and sharing controls must use theme-aware text and surfaces.');
check(notes.includes('class="nt-list"')&&notes.includes('class="nt-card nt-row"')&&!notes.includes('nt-grid'),'the notes board must render compact list rows instead of a post-it grid.');
check(notes.includes('nt-row-menu-panel')&&notes.includes('Mais ações da nota')&&notes.includes('Fixar nota')&&notes.includes('Arquivar nota')&&notes.includes('Excluir nota'),'note actions must remain clearly labeled in an accessible per-row menu.');
check(html.includes('.nt-list .nt-row{')&&html.includes('.nt-list .nt-row-menu-panel')&&!html.includes('.nt-grid{'),'responsive note styles must preserve the compact list layout without legacy grid overrides.');
check(!html.includes('.nt-list{grid-template-columns:repeat(auto-fit')&&!html.includes('.nt-card{position:relative;min-height:126px')&&!html.includes('.nt-card-actions')&&!html.includes('@media(max-width:560px){.nt-list{grid-template-columns:minmax(0,1fr);'),'obsolete post-it grid/card declarations must not remain after the compact list redesign.');
check(html.includes('overflow-x:clip;overscroll-behavior-x:contain')&&html.includes('.nt-editor{position:relative;display:flex;flex-direction:column;min-height:calc(100dvh - 150px);margin:-4px -2px 0;padding:14px clamp(14px,3vw,22px);overflow-x:clip;overscroll-behavior-x:contain'),'notes screens must contain horizontal overscroll and prevent accidental sideways navigation.');
check(html.includes('.nt-editor-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:11px;')&&!html.includes('.nt-editor-head{padding-bottom:11px;')&&html.includes('.nt-title{-webkit-appearance:none;appearance:none;display:block;width:100%;min-height:58px;')&&!html.includes('.nt-editor .nt-title{')&&html.includes('.nt-editor-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap;')&&!html.includes('.nt-editor-tools{flex-wrap:wrap;padding:5px;'),'note editor styling must have one canonical base rule per component instead of layered overrides.');
const editorMarkup=notes.slice(notes.indexOf('function editorHtml()'),notes.indexOf('function bindEditor()'));check(editorMarkup.indexOf('id="nt-body"')<editorMarkup.lastIndexOf('footer'),'note sharing controls must stay below the content and remain accessible.');
check(notes.indexOf('id="nt-toolbar"')<notes.indexOf('id="nt-title"')&&html.includes('.nt-format-panel{display:flex;align-items:center;gap:7px;min-width:0;margin:0 0 8px;padding:0;border:0;background:transparent}')&&html.includes('.nt-toolbar{position:sticky;top:0;bottom:auto;z-index:5;display:flex;align-items:center;flex:1 1 auto;')&&html.includes('overflow-x:auto')&&html.includes('.nt-format-close{flex:0 0 38px;width:38px;')&&(html.match(/\.nt-toolbar\{/g)||[]).length===1,'formatting controls must use one horizontal toolbar surface with a fixed close control and no nested panel surface.');
check(notes.includes('id="nt-mode-toggle"')&&!notes.includes('id="nt-select-mode"')&&!notes.includes('id="nt-draw-open"')&&!notes.includes('selectMode')&&notes.includes("mode==='draw'")&&notes.includes("state.mode==='select'"),'checklist, drawing and writing modes must share one clear mode control.');
check(notes.includes("'H1','H2'")&&notes.includes('data-value="H1"')&&notes.includes('data-value="H2"')&&notes.includes('function command(name,value)')&&notes.includes('document.execCommand(name,false,value||null)'),'the editor must support semantic H1 and H2 formatting without stripping the tags during sanitization.');
check(notes.includes('id="nt-palette-scrim"')&&notes.includes("paletteScrim?.addEventListener('click',closePalette)"),'the color palette must open as a dismissible bottom sheet.');
check(html.includes('.nt-editor-tools')&&html.includes('.nt-palette-grid')&&html.includes('.nt-palette{position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + var(--nt-kb,0px) + 12px)')&&html.includes('.nt-palette-scrim')&&html.includes('.nt-palette-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;color:var(--tx)')&&html.includes('background:var(--sf);color:var(--tx);font-size:22px')&&html.includes('.nt-check-item[data-checked="true"]'),'palette must appear as a compact lower panel and checklist styles must exist.');
check(notes.includes("style=\"--nt-dot:'+colors[c]+'\">'+c+'</button>'")&&!notes.includes('nt-palette-swatch"><span>')&&html.includes('.nt-palette-swatch::before{content:""'),'each palette option must render exactly one CSS color dot, without an extra DOM dot that can accumulate after selection.');
check(notes.includes("fab.id='nt-fab-global'")&&notes.includes("root.document.body.append(fab)")&&notes.includes("getElementById('nt-fab-global')?.remove()")&&!notes.includes('class="nt-fab" aria-label="Nova nota" onclick='),'the new-note action must live directly under document.body, outside the scrolling notes list, and be removed when the editor or notes module closes.');
check(notes.includes('function noteCard(n){')&&notes.includes("replace(/\\s+/g,' ').trim()")&&notes.includes('class="nt-action"'),'note cards must render escaped text previews and clearly labelled actions.');
const noteCardMatch=notes.match(/function noteCard\(n\)\{[\s\S]*?\n\}/);
check(!!noteCardMatch,'noteCard renderer must remain extractable for isolated runtime tests.');
if(noteCardMatch){
 const renderCard=vm.runInNewContext('('+noteCardMatch[0]+')',{
  escHtml:value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  textOf:value=>String(value||'').replace(/<[^>]*>/g,''),
  isOwner:note=>note.author_id==='owner-1',
  dateLabel:()=> '04 dez. 2026',
  canEdit:()=>true,
  noteColor:()=> '#FFF1A6',
  state:{tab:'minhas'}
 });
 const card=renderCard({id:'note-1',title:'<img src=x onerror=alert(1)>',body:'Olá <script>alert(1)</script><b>equipe</b>',author_id:'owner-1',pinned:true,color:'amarelo'});
 check(card.includes('&lt;img src=x onerror=alert(1)&gt;')&&!card.includes('<img src=x')&&!card.includes('<script>'),'note titles and HTML-derived previews must be escaped before insertion into the compact row.');
 check(card.includes('Olá alert(1)equipe')&&!card.includes('<script>')&&card.includes('Você · 04 dez. 2026'),'the row preview must contain text only and retain author/date metadata.');
 check(card.includes('aria-label="Mais ações da nota"')&&card.includes('Desafixar nota')&&card.includes('Arquivar nota')&&card.includes('Excluir nota'),'pinned notes must expose the matching unpin, archive and delete actions in the row menu.');
 const unpinnedCard=renderCard({id:'note-3',title:'Nota',body:'Conteúdo',author_id:'owner-1',pinned:false,color:'amarelo'});
 check(unpinnedCard.includes('Fixar nota'),'unpinned notes must expose the matching pin action.');
 const trashCard=vm.runInNewContext('('+noteCardMatch[0]+')',{
  escHtml:value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
  textOf:value=>String(value||'').replace(/<[^>]*>/g,''),
  isOwner:()=>true,dateLabel:()=>'',canEdit:()=>true,noteColor:()=> '#FFF1A6',state:{tab:'lixeira'}
 })({id:'note-2',title:'Nota',body:'Conteúdo',author_id:'owner-1'});
 check(trashCard.includes('Restaurar nota')&&trashCard.includes('Excluir nota definitivamente')&&!trashCard.includes('Arquivar nota'),'trash rows must expose restore and permanent-delete actions instead of active-note actions.');
}
check(notes.includes('aria-pressed')&&html.includes('.nt-colors{display:flex;align-items:center;gap:6px'),'note color filters must expose their selected state and use compact controls.');
check(!notes.includes('nt-current-color')&&!html.includes('.nt-current-color{')&&!notes.includes("querySelector('.nt-current-color')"),'the note editor toolbar must not add a second color dot beside the selected palette swatch.');
check(html.includes('.nt-color-dot::before,.nt-color-dot::after{content:none!important;display:none!important}')&&html.includes('.nt-color-dot.on,.nt-color-dot:focus,.nt-color-dot:focus-visible{border-color:var(--pr);outline:0;box-shadow:inset 0 0 0 1px #0002}'),'note color filters must show one swatch only, without duplicate pseudo-elements or offset focus rings.');
check(html.includes('.nt-list .nt-row{')&&html.includes('.nt-list .nt-row-menu-panel button.nt-action')&&!html.includes('.nt-grid{'),'the note board must use compact list rows with accessible responsive action controls.');
check(html.includes('.nt-title{-webkit-appearance:none;appearance:none;')&&html.includes('.nt-title:focus-visible'),'the note title field must suppress native browser styling and retain a visible keyboard focus.');
check(notes.includes('nt-tool-icon')&&html.includes('.nt-editor-tools .nt-tool-icon')&&notes.includes('id=\"nt-palette-open\"')&&notes.includes('id=\"nt-format-open\"')&&notes.includes('id=\"nt-make-checklist\"')&&notes.includes('data-cmd=\"insertUnorderedList\"'),'note editor selection, drawing, palette, formatting, checklist and list actions must use consistent line SVG icons.');
check(notes.includes('id="nt-mode-toggle"')&&notes.includes("state.mode==='write'?'Checklist'")&&notes.includes("state.mode==='select'?'Desenhar'")&&notes.includes(":'Texto'"),'note editor tool labels must be clear text and not depend on emoji glyphs.');
check(!/\p{Extended_Pictographic}/u.test(notes),'the notes module must use line SVG icons and keep user-entered emoji only in note content, not functional UI.');

if(failures.length){console.error('FAIL - notes contract');failures.forEach(x=>console.error(' - '+x));process.exit(1);}
console.log('PASS - contrato do Bloco de notas ('+checkCount+' verificações, incluindo fallback em runtime isolado)');
