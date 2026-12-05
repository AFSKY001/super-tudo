import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const start=html.indexOf('function rPai(){');
assert.ok(start>=0,'Home renderer rPai() must exist');
const end=html.indexOf('const APP_VERSION=',start);
assert.ok(end>start,'Home renderer boundary must remain identifiable');
const home=html.slice(start,end);

const required=[
  ['period selector and edit action','dashboard-edit-icon','V.wedit'],
  ['monthly view','SuperTudoPickers.campoMes','secStats('],
  ['monthly occurrence aggregation','ctlRows()','oc('],
  ['daily routine summary','stRoutineTodaySummary().items',"status==='done'"],
  ['operational alerts','alerts()','rankRows()'],
  ['seven-day occurrence chart','addD(_0x85332a,_0x4d89d9-0x6)','oc7'],
  ['seven-day temperature summary','addD(_0x85332a,-0x6)','tstat']
];
for(const [label,...needles] of required){
  for(const needle of needles) assert.ok(home.includes(needle),'Home contract missing ('+label+'): '+needle);
}
for(const key of ["'t':","'tk':","'dn':","'p':","'runs':","'al':","'rr':","'oc7':","'ck7':","'tm':","'tc':","'qs':"]){
  assert.ok(home.includes(key),'Dashboard model field missing: '+key);
}
for(const token of ['WDEF','WID',"S['wid']", 'wmv(', 'wrm(', 'wadd(', 'WID[_0x4ff220](_0x46c022)']){
  assert.ok(home.includes(token),'Custom widget contract missing: '+token);
}
assert.ok(home.includes("V['pv']||'dia'"),'Daily view must remain the default period');
const widgetStart=html.indexOf('const WDEF=['),widgetEnd=html.indexOf('],WID=',widgetStart);
const widgetDefaults=html.slice(widgetStart,widgetEnd);
const priority=["'ring'","'alertas'","'ck'","'nota'","_0x2c2823(0x16a)","_0x2c2823(0x49b)","'ck7'","_0x2c2823(0x24d)","_0x2c2823(0x148)"];
let previous=-1;
for(const token of priority){const position=widgetDefaults.indexOf(token);assert.ok(position>previous,'Default widget order must follow Home priority: '+token);previous=position;}

const progressCopyStart=html.indexOf('const routineProgressCopy='),progressCopyEnd=html.indexOf(';const WDEF=',progressCopyStart);
const progressCopy=progressCopyStart>=0&&progressCopyEnd>progressCopyStart?html.slice(progressCopyStart,progressCopyEnd):'';
assert.ok(progressCopy.includes('total===0')&&progressCopy.includes('done>=total')&&progressCopy.includes('done>0')&&progressCopy.includes('Nenhuma atividade prevista para hoje.')&&progressCopy.includes('Tudo previsto para hoje foi concluído.'),'Daily progress must acknowledge completion, avoid pressure and treat days without planned activities neutrally.');
assert.ok(html.includes('routineProgressCopy(_0x3057a1)')&&html.includes('.dashboard-home>.dashboard-widget-ring .dashboard-progress-note'),'The Home routine summary must display a concise, non-punitive daily progress message.');
assert.ok(html.includes('role="img"')&&html.includes('aria-label="Progresso diário: '+"'+progress+' por cento"+'"')&&html.includes('stroke-dasharray="'+ "'+progress+' 100" +'"'),'The daily progress ring must expose its current percentage as an accessible image label.');
assert.ok(home.includes('dashboard-widget dashboard-widget-'),'Each widget must receive a semantic wrapper class independent of its saved order.');
assert.ok(home.includes('_0xlegacyWidgetIds')&&home.includes("S['wid']['every']")&&home.includes("S['wid']=_0xdefaultWidgetIds['slice']()"),'The previous untouched default order must migrate, while customized widget orders remain unchanged.');

const homeShellStart=html.indexOf("V['tab']==='painel'?'<div class=\"dashboard-home\"><section class=\"dashboard-intro\"");
assert.ok(homeShellStart>=0,'The Home tab must render its own dashboard shell and editorial header.');
const homeShellEnd=html.indexOf("':_0x27a580",homeShellStart);
assert.ok(homeShellEnd>homeShellStart,'The Home shell must close at the existing page-render boundary.');
const homeShell=html.slice(homeShellStart,homeShellEnd);
for(const [label,contract] of [
 ['accessible editorial heading','aria-labelledby="dashboard-title"'],
 ['visible page title','<h1 id="dashboard-title">Visão de hoje</h1>'],
 ['brand context label','PAINEL DA LOJA'],
 ['purposeful summary','Acompanhe rotinas, alertas e resultados da equipe.'],
 ['date context container','class="dashboard-date"'],
 ['calendar line icon','<svg viewBox="0 0 24 24"'],
 ['local browser date','toLocaleDateString(\'pt-BR\',{weekday:\'long\',day:\'2-digit\',month:\'long\'})']
]) assert.ok(homeShell.includes(contract),'Home editorial header is missing '+label+'.');
assert.ok(homeShell.includes("new Date(today()+'T12:00:00')"),'Home date must be derived from the local app date, not a fixed label.');

const cssStart=html.indexOf('/* Painel principal — composição operacional */');
const cssEnd=html.indexOf('/* Home — identidade editorial do painel */',cssStart);
assert.ok(cssStart>=0&&cssEnd>cssStart,'The operational Home composition must be integrated into the existing dashboard stylesheet.');
const dashboardStyleEnd=html.indexOf('/* Contrato global de dimensões dos controles',cssStart);
assert.ok(dashboardStyleEnd>cssStart,'Dashboard and Home styles must remain in the shared stylesheet.');
const dashboardCss=html.slice(cssStart,dashboardStyleEnd);
for(const [label,rule] of [
 ['12-column desktop grid','.dashboard-home{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:14px;'],
 ['single outer surface per widget','.dashboard-home>.dashboard-widget{grid-column:span 6;'],
 ['progress hero spans four columns','.dashboard-home>.dashboard-widget-ring{grid-column:span 4;'],
 ['alerts span eight columns','.dashboard-home>.dashboard-widget-alertas{grid-column:span 8;'],
 ['compact metrics share three-column units','.dashboard-home>.dashboard-widget-ck,.dashboard-home>.dashboard-widget-nota{grid-column:span 3;'],
 ['sector overview spans six columns','.dashboard-home>.dashboard-widget-setor{grid-column:span 6;'],
 ['weekly charts use paired columns','.dashboard-home>.dashboard-widget-oc7,.dashboard-home>.dashboard-widget-ck7{grid-column:span 6;'],
 ['temperature and ranking have differentiated widths','.dashboard-home>.dashboard-widget-temp7{grid-column:span 5}.dashboard-home>.dashboard-widget-rank{grid-column:span 7}'],
 ['deep navy progress hero','background:linear-gradient(145deg,var(--ui-dashboard-hero-start),var(--ui-dashboard-hero-end));'],
 ['violet progress ring','stroke:var(--ui-dashboard-accent)'],
 ['nested card surfaces are flattened','background:transparent!important;box-shadow:none!important;'],
 ['alert rows use semantic icon components','.dashboard-home .dashboard-alert-item{'],
 ['reduced motion is respected','@media(prefers-reduced-motion:reduce)']
]) assert.ok(dashboardCss.includes(rule),'Dashboard composition is missing '+label+'.');

const introStart=cssEnd,introEnd=html.indexOf('/* Contrato global de dimensões dos controles',introStart);
assert.ok(introEnd>introStart,'The Home editorial header styles must remain in the shared stylesheet.');
const introCss=html.slice(introStart,introEnd);
assert.ok(introCss.includes('border-left:3px solid var(--ui-dashboard-accent)')&&introCss.includes('background:var(--cd)')&&introCss.includes('border-radius:var(--ui-card-radius)'),'The Home header must use the restrained editorial surface from the shared design system.');
assert.ok(introCss.includes('.dashboard-date')&&introCss.includes('box-shadow:none'),'The Home date must remain a compact, low-emphasis context control.');
assert.ok(introCss.includes('.dashboard-date')&&introCss.includes('text-transform:capitalize'),'The local date chip must remain legible and contextual.');

assert.ok(html.includes('@media(max-width:920px)')&&dashboardCss.includes('.dashboard-home>.dashboard-widget-ring{grid-column:span 5}'),'Tablet Home layout must rebalance the progress hero and alerts.');
assert.ok(dashboardCss.includes('@media(max-width:680px)')&&dashboardCss.includes('.dashboard-home{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'),'Mobile Home must use a compact two-column layout.');
assert.ok(dashboardCss.includes('.dashboard-home>.dashboard-widget-ck,.dashboard-home>.dashboard-widget-nota{grid-column:span 1}'),'The two compact indicators must share a row on mobile.');
assert.ok(dashboardCss.includes('@media(max-width:360px){.dashboard-home>.dashboard-widget-ck,.dashboard-home>.dashboard-widget-nota{grid-column:1/-1}}'),'Very narrow screens must return compact metrics to a single column.');
assert.ok(dashboardCss.includes('.dashboard-home>.dashboard-widget .row{min-width:0;flex-wrap:wrap;gap:8px}'),'Dashboard content rows must wrap instead of overflowing narrow cards.');

const alertsStart=html.indexOf('function alerts(){'),alertsEnd=html.indexOf('const secOf',alertsStart);
const alertsSource=alertsStart>=0&&alertsEnd>alertsStart?html.slice(alertsStart,alertsEnd):'';
assert.ok(alertsSource.includes("type:'temperature'")&&alertsSource.includes("type:'checklist'")&&alertsSource.includes("type:'refrigeration'")&&alertsSource.includes("type:'rating'"),'Dashboard alerts must keep explicit semantic types for each operational condition.');
assert.ok(!/\p{Extended_Pictographic}/u.test(alertsSource),'Dashboard alert logic must not encode functional emojis as text prefixes.');
assert.ok(html.includes('function dashboardAlertMarkup(item){')&&html.includes('function dashboardAlertEmpty(){')&&html.includes('aria-hidden="true"'),'Dashboard alerts must render accessible line SVGs and a neutral empty state.');
const widgetMapStart=html.indexOf("WID={'ring':"),widgetMapEnd=html.indexOf("function wmv(",widgetMapStart);
const widgetMap=widgetMapStart>=0&&widgetMapEnd>widgetMapStart?html.slice(widgetMapStart,widgetMapEnd):'';
assert.ok(widgetMap.includes("dashboardAlertMarkup")&&widgetMap.includes("dashboardAlertEmpty")&&!/\p{Extended_Pictographic}/u.test(widgetMap),'The alert widget must render SVG icons and text without emoji glyphs.');
assert.ok(!/🌡️|❌|❄️|⭐|✅/u.test(widgetMap),'The dashboard alert widget must not reintroduce functional emoji glyphs.');

for(const selector of ['.dashboard-widget-ring','.dashboard-widget-alertas','.dashboard-widget-ck','.dashboard-widget-nota','.dashboard-widget-setor','.dashboard-widget-oc7','.dashboard-widget-ck7','.dashboard-widget-temp7','.dashboard-widget-rank']) assert.ok(html.includes(selector),'Responsive Home composition is missing '+selector);
const paletteStart=html.indexOf('/* PALETA GLOBAL');
const lightAccent=html.indexOf('--ui-dashboard-accent:#6B5CE7');
const darkAccent=html.indexOf('--ui-dashboard-accent:#A99BFF');
assert.ok(paletteStart>=0&&lightAccent>paletteStart&&darkAccent>lightAccent,'Home accent must use accessible violet values in light and dark themes.');
assert.ok(html.includes('--ui-dashboard-card-surface:linear-gradient(145deg,color-mix(in srgb,var(--ui-dashboard-accent) 7%,var(--cd)) 0%,var(--cd) 58%,color-mix(in srgb,var(--pr) 5%,var(--cd)) 100%)'),'Dashboard cards must share the subtle blue-violet gradient token in both themes.');
assert.ok(dashboardCss.includes('background:var(--ui-dashboard-card-surface,var(--cd))')&&dashboardCss.includes('.dashboard-home>.dashboard-widget-alertas{grid-column:span 8;background:linear-gradient(135deg,color-mix(in srgb,var(--cor-alerta) 5%,var(--cd)),var(--cd) 72%)}'),'Standard dashboard cards must share the gradient while semantic alert and progress surfaces remain distinct.');


assert.ok(html.includes("function dashboardWidgetSection(id){")&&html.includes("if(id==='ring'||id==='alertas')return'today';"),'Home must group daily progress and alerts as the opening operational summary.');
assert.ok(html.includes("if(id==='ck'||id==='nota'||id==='setor')return'team';"),'Home must group the compact team indicators and sector summary together.');
assert.ok(html.includes("return'operations';"),'Remaining seven-day charts and quality widgets must form the operational follow-up section.');
for(const label of ['Resumo de hoje','Progresso e pontos que pedem atenção.','Indicadores da equipe','Atividade e resultados por setor.','Acompanhamento da operação','Tendências e qualidade dos últimos sete dias.']) assert.ok(html.includes(label),'Home section hierarchy is missing '+label+'.');
assert.ok(html.includes('role="heading" aria-level="2"')&&html.includes('class="dashboard-section-heading"'),'Section labels must expose a semantic heading level and shared layout class.');
assert.ok(home.includes('dashboardWidgetSection(_0x4ff220)')&&home.includes("S['wid'][_0x1dcc63-1]")&&home.includes('dashboardSectionHeading(_0xsection)'),'Section headings must follow the existing saved widget order instead of sorting or replacing it.');
assert.ok(dashboardCss.includes('.dashboard-home>.dashboard-section-heading{')&&dashboardCss.includes('grid-column:1/-1')&&dashboardCss.includes('var(--ui-card-divider,var(--ui-card-border))'),'Section headings must align to the existing 12-column grid and use the translucent shared divider token.');
assert.ok(dashboardCss.includes('background:linear-gradient(180deg,var(--ui-dashboard-accent),var(--pr))')&&dashboardCss.includes('@media(max-width:680px){.dashboard-home>.dashboard-section-heading'),'Section markers must reuse the current dashboard accent and adapt to mobile.');

console.log('Dashboard checks passed: operational composition, semantic alerts, routine metrics, charts, responsive layout and editable widgets.');
