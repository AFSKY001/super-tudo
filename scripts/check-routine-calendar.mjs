import assert from 'node:assert/strict';
import Core from '../routine.js';

const cases = [
  ['valid date remains valid', Core.parseDate('2026-12-04')?.getDate(), 4],
  ['invalid leap date is rejected', Core.parseDate('2026-02-29'), null],
  ['leap day is accepted', Core.localDate(Core.parseDate('2024-02-29')), '2024-02-29'],
  ['invalid month shift is safe', Core.calendarShiftMonth('not-a-date', 1), ''],
  ['week crossing year boundary starts Sunday', Core.calendarWeek('2027-01-01'), ['2026-12-27','2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02']],
  ['month grid always contains 42 consecutive local dates', Core.calendarMonthGrid('2026-12-15').length, 42],
  ['month grid does not duplicate or skip dates', new Set(Core.calendarMonthGrid('2026-12-15')).size, 42],
  ['month shift clamps Jan 31 to Feb 28', Core.calendarShiftMonth('2026-01-31', 1), '2026-02-28'],
  ['month shift clamps Jan 31 to leap day', Core.calendarShiftMonth('2024-01-31', 1), '2024-02-29'],
  ['month shift backwards clamps Mar 31', Core.calendarShiftMonth('2026-03-31', -1), '2026-02-28'],
  ['daily recurrence includes its start date', Core.occurs({type:'daily',startDate:'2026-12-01'}, '2026-12-01'), true],
  ['daily recurrence excludes dates before start', Core.occurs({type:'daily',startDate:'2026-12-01'}, '2026-11-30'), false],
  ['daily recurrence includes end date', Core.occurs({type:'daily',startDate:'2026-12-01',endDate:'2026-12-03'}, '2026-12-03'), true],
  ['daily recurrence excludes dates after end', Core.occurs({type:'daily',startDate:'2026-12-01',endDate:'2026-12-03'}, '2026-12-04'), false],
  ['weekly recurrence uses local weekday', Core.occurs({type:'weekly',days:[5]}, '2026-12-04'), true],
  ['weekly recurrence excludes another weekday', Core.occurs({type:'weekly',days:[4]}, '2026-12-04'), false],
  ['monthly recurrence matches selected day of month', Core.occurs({type:'monthly',days:[4]}, '2026-12-04'), true],
  ['monthly recurrence does not invent missing day', Core.occurs({type:'monthly',days:[31]}, '2026-02-28'), false],
  ['explicit dates recurrence matches only listed dates', Core.occurs({type:'dates',dates:['2026-12-04']}, '2026-12-04'), true],
  ['explicit dates recurrence rejects unlisted dates', Core.occurs({type:'dates',dates:['2026-12-04']}, '2026-12-05'), false],
  ['counted daily recurrence includes its last allowed occurrence', Core.occurs({type:'daily',startDate:'2026-12-01',count:3}, '2026-12-03'), true],
  ['counted daily recurrence stops after its last occurrence', Core.occurs({type:'daily',startDate:'2026-12-01',count:3}, '2026-12-04'), false],
  ['counted weekly recurrence counts matching weekdays only', Core.occurs({type:'weekly',days:[1,3],startDate:'2026-11-30',count:2}, '2026-12-02'), true],
  ['counted weekly recurrence stops after the matching count', Core.occurs({type:'weekly',days:[1,3],startDate:'2026-11-30',count:2}, '2026-12-07'), false],
];

for (const [label, actual, expected] of cases) {
  assert.deepEqual(actual, expected, label);
}

const planned = [
  {status:'done',snapshot:{mandatory:true}},
  {status:'pending',snapshot:{mandatory:true}},
  {status:'dismissed',snapshot:{mandatory:true}},
  {status:'done',snapshot:{mandatory:false}},
];
assert.deepEqual(
  Core.progress(planned),
  {done:1,total:2,pct:50},
  'Progresso deve excluir dispensas e atividades opcionais sem alterar o total obrigatório.'
);

console.log('PASS - calendário, recorrência e progresso: '+cases.length+' cenários de regressão.');
