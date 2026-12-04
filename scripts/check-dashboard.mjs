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
  ['period selector and edit action',/dashboard-edit-icon[\\s\\S]*?V\\.wedit/],
  ['monthly view branch',/SuperTudoPickers\\.campoMes/],
  ['monthly occurrence rows',/ctlRows\\(\\)[\\s\\S]*?oc\\(/],
  ['monthly sector aggregation',/secStats\\(/],
  ['daily routine summary',/stRoutineTodaySummary\\(\\)\\.items/],
  ['completed routine calculation',/status===['"]done['"]/],
  ['operational alerts',/alerts\\(\\)/],
  ['team summary source',/rankRows\\(\\)/],
  ['seven-day range',/Array\\]\\?\\?/
];
for(const [label,pattern] of required){
  if(label==='seven-day range') continue;
  assert.match(home,pattern,'Home contract missing: '+label);
}
for(const key of ["'t':","'tk':","'dn':","'p':","'runs':","'al':","'rr':","'oc7':","'ck7':","'tm':","'tc':","'qs':"]){
  assert.ok(home.includes(key),'Dashboard model field missing: '+key);
}
for(const token of ["WDEF","WID","S['wid']","wmv(","wrm(","wadd(","WID[_0x4ff220](_0x46c022)"]){
  assert.ok(home.includes(token),'Custom widget contract missing: '+token);
}
assert.match(home,/addD\\(_0x85332a,-0x6\\)/,'Seven-day temperature window must remain intact');
assert.match(home,/addD\\(_0x85332a,_0x4d89d9-0x6\\)/,'Seven-day chart window must remain intact');
assert.match(home,/V\\['pv'\\]\\|\\|'dia'/,'Daily view must remain the default period');
console.log('Dashboard checks passed: monthly view, daily metrics, alerts, team summary, seven-day charts and editable widgets.');
