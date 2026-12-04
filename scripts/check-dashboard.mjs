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
  ['daily routine summary','stRoutineTodaySummary().items','status===\\'done\\''],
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
console.log('Dashboard checks passed: monthly view, daily metrics, alerts, team summary, seven-day charts and editable widgets.');
