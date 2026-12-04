import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const start=html.indexOf('function rPai(){');
assert.ok(start>=0,'Home renderer rPai() must exist');
const end=html.indexOf('const dw=',start);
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
const widgetStart=html.indexOf('const WDEF=['),widgetEnd=html.indexOf('],WID=',widgetStart);const widgetDefaults=html.slice(widgetStart,widgetEnd);const priority=["'ring'","'alertas'","'ck'","'nota'","_0x2c2823(0x16a)","_0x2c2823(0x49b)","'ck7'","_0x2c2823(0x24d)","_0x2c2823(0x148)"];let previous=-1;for(const token of priority){const position=widgetDefaults.indexOf(token);assert.ok(position>previous,'Default widget order must follow Home priority: '+token);previous=position;}
assert.ok(home.includes('dashboard-widget dashboard-widget-'),'Each widget must receive a semantic wrapper class independent of its saved order');
const progressCopyStart=html.indexOf('const routineProgressCopy='),progressCopyEnd=html.indexOf(';const WDEF=',progressCopyStart);const progressCopy=progressCopyStart>=0&&progressCopyEnd>progressCopyStart?html.slice(progressCopyStart,progressCopyEnd):'';
assert.ok(progressCopy.includes('total===0')&&progressCopy.includes('done>=total')&&progressCopy.includes('done>0')&&progressCopy.includes('Nenhuma atividade prevista para hoje.')&&progressCopy.includes('Tudo previsto para hoje foi concluído.'),'Daily progress must acknowledge completion, avoid pressure and treat days without planned activities neutrally.');
assert.ok(html.includes('routineProgressCopy(_0x3057a1)')&&html.includes('.dashboard-progress-note{'),'The Home routine summary must display a concise, non-punitive daily progress message.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget{grid-column:span 6;box-sizing:border-box;width:100%;max-width:100%;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;gap:10px;align-items:stretch;justify-content:flex-start;align-self:stretch;padding:var(--ui-card-padding);'),'Dashboard widget wrappers must be constrained to their grid cells and own the single card surface');
assert.ok(html.includes('.dashboard-home>.dashboard-widget{grid-column:span 6;')&&html.includes('padding:var(--ui-card-padding);border:1px solid var(--bd);border-radius:var(--ui-card-radius);background:var(--ui-card-background);box-shadow:var(--ui-card-shadow);margin:0;}'),'Each dashboard widget must own one bounded card surface instead of nesting large cards.');
for(const token of ['--ui-card-padding:16px;','--ui-card-radius:16px;','--ui-card-margin:9px;','--ui-card-background:var(--cd);','--ui-card-shadow:var(--sh1);']) assert.ok(html.includes(token),'Dashboard card token is missing: '+token);
assert.ok(html.includes('.dashboard-home>.dashboard-widget .c{')&&html.includes('margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;'),'Nested dashboard surfaces must be flattened inside the parent widget card');
assert.ok(html.includes('.dashboard-home>.dashboard-widget .row{min-width:0;flex-wrap:wrap}'),'Dashboard rows must wrap safely inside narrow cards');
assert.ok(!html.includes('Painel — contenção dos cartões e prevenção de superfícies aninhadas'),'Dashboard sizing must remain integrated into its existing stylesheet, not a duplicate override block');
assert.ok(home.includes('_0xlegacyWidgetIds')&&home.includes("S['wid']['every']")&&home.includes("S['wid']=_0xdefaultWidgetIds['slice']()"),'The previous untouched default order must migrate, while customized widget orders remain unchanged.');
for(const selector of ['.dashboard-widget-ring','.dashboard-widget-alertas','.dashboard-widget-ck','.dashboard-widget-nota','.dashboard-widget-setor','.dashboard-widget-oc7','.dashboard-widget-ck7','.dashboard-widget-temp7','.dashboard-widget-rank']) assert.ok(html.includes(selector),'Responsive Home composition is missing '+selector);
const paletteStart=html.indexOf('/* PALETA GLOBAL');const lightAccent=html.indexOf('--ui-dashboard-accent:#6B5CE7');const darkAccent=html.indexOf('--ui-dashboard-accent:#A99BFF');assert.ok(paletteStart>=0&&lightAccent>paletteStart&&darkAccent>lightAccent,'Home accent must use accessible violet values in light and dark themes.');
assert.ok(html.includes('@media(max-width:680px)')&&html.includes('.dashboard-home{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}'),'Mobile Home must use a compact two-column layout for short indicators.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget,.dashboard-home>.chs{grid-column:1/-1}')&&html.includes('.dashboard-home>.dashboard-widget-ck,.dashboard-home>.dashboard-widget-nota{grid-column:span 1}'),'Long Home widgets stay full width while the two compact metrics share a row.');
assert.ok(html.includes('@media(max-width:360px){.dashboard-home>.dashboard-widget-ck,.dashboard-home>.dashboard-widget-nota{grid-column:1/-1}}'),'Very narrow screens must return compact metrics to a single column.');
assert.ok(html.includes('<section class="dashboard-intro" aria-labelledby="dashboard-title">')&&html.includes('Visão de hoje')&&html.includes("toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'})"),'Home must provide a contextual heading and a local date without changing dashboard data.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget .c{')&&html.includes('margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;}'),'Widget content cards must be flattened so the widget wrapper is the only visible surface.');
assert.ok(html.includes('.dashboard-intro{align-items:flex-start;flex-direction:column;gap:12px;')&&html.includes('@media(max-width:680px)'),'The Home heading and date chip must adapt to narrow mobile screens.');
console.log('Dashboard checks passed: monthly view, daily metrics, alerts, team summary, seven-day charts and editable widgets.');

assert.ok(html.includes('.dashboard-home>.dashboard-widget{')&&html.includes('width:100%;')&&html.includes('max-width:100%;'),'Dashboard widget wrappers must be constrained to their grid cells.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget .c{')&&html.includes('height:auto!important;flex:0 0 auto;align-self:stretch;'),'Dashboard widget content must fit its wrapper and size to content.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget .c{')&&html.includes('background:transparent!important;box-shadow:none!important;'),'Nested dashboard cards must be flattened to prevent large boxes inside boxes.');
const dashboardExcludedRoot='.c:not(.dashboard-home .c .c):not(.dashboard-home>.dashboard-widget .c)';
assert.ok(html.split(dashboardExcludedRoot).length-1>=4,'Global card rules must not override the dashboard widget surface contract.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget{')&&html.includes('margin:0;}'),'Dashboard widgets must rely on grid gaps instead of stacking external card margins.');
assert.ok(html.includes('.c:not(.dashboard-home .c .c)')&&html.includes('.page-content .c:not(.dashboard-home .c .c)'),'Shared card styles must exclude dashboard inner surfaces.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget{')&&html.includes('.page-content .c .c:not(.dashboard-home .c .c){'),'Only the widget wrapper receives the card surface; inner content is flattened.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget:has(.c:focus-within){')&&!html.includes('.dashboard-home .c:focus-within{'),'Dashboard focus styling must apply to the widget surface, not an inner card.');
assert.ok(html.includes('.dashboard-home>.dashboard-widget .row{')&&html.includes('flex-wrap:wrap;'),'Dashboard content rows must wrap instead of overflowing narrow cards.');
