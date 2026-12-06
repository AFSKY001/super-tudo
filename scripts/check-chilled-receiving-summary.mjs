import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const summaryStart=html.indexOf('function frResumo(){');
const summaryEnd=html.indexOf('function rChRec(){',summaryStart);
assert.ok(summaryStart>=0&&summaryEnd>summaryStart,'frResumo() must remain extractable');
const summarySource=html.slice(summaryStart,summaryEnd);
assert.equal((summarySource.match(/launchInsightCard\(/g)||[]).length,3,'summary must show exactly three metrics');
for(const token of ['frCount(currentMonth)','frCount(previousMonth)','Mês atual','Mês anterior','Variação vs. mês anterior','launch-insight-grid','aria-label="Resumo de recebimentos de frios"']){
 assert.ok(summarySource.includes(token),'Receiving summary contract missing: '+token);
}
assert.ok(!summarySource.includes('<p'),'The metrics panel must not be nested inside a paragraph.');
const receivingStart=html.indexOf('function rChRec(){');
const receivingEnd=html.indexOf('function newFrios(){',receivingStart);
assert.ok(receivingStart>=0&&receivingEnd>receivingStart,'rChRec() must remain extractable');
const receivingSource=html.slice(receivingStart,receivingEnd);
assert.ok(receivingSource.includes('+frResumo()+'),'The receiving home must render the shared metrics panel directly.');
assert.ok(!receivingSource.includes("'<div\\x20class=\\x22c\\x22><p\\x20class=\\x22mu\\x22>'+frResumo()"),'The previous paragraph wrapper must not return.');
assert.ok(receivingSource.includes("V['chrecTab']")||receivingSource.includes('V[_0x59daed(0x673)]'),'History navigation must remain in place.');

const counts={'2026-12':8,'2026-11':4};
const context={today:()=> '2026-12-05',frCount:month=>counts[month]||0,launchInsightCard:(value,label)=>'<metric>'+value+'|'+label+'</metric>',Date,String,Math};
vm.runInNewContext(summarySource+'\nthis.render=frResumo;',context,{timeout:1000});
const rendered=context.render();
assert.match(rendered,/<metric>8\|Mês atual/);
assert.match(rendered,/<metric>4\|Mês anterior/);
assert.match(rendered,/<metric>\+4 \(\+100%\)\|Variação vs\. mês anterior/);
assert.match(rendered,/acima do mês anterior/);

counts['2026-12']=2;counts['2026-11']=0;
const noBaseline=context.render();
assert.match(noBaseline,/<metric>\+2\|Variação \(sem base anterior\)/);

console.log('Chilled receiving summary tests passed: current/previous month, delta, percentage, no-baseline state and layout contract.');
