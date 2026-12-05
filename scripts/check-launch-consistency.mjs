// Checker heurístico de consistência entre telas de Lançamento (Registro > Lançamentos).
//
// Por que "heurístico" e não um check rígido como os outros em scripts/*.mjs:
// este script foi escrito sem acesso de execução ao index.html real (arquivo de ~1MB,
// gerado/ofuscado, fora do alcance de busca de código e caro demais para inspecionar
// inteiro em uma sessão de chat). As regras abaixo foram desenhadas a partir do que já
// é comprovadamente verdade no repositório (ver scripts/check-ui-standards.mjs e
// docs/UI-CODE-AUDIT-3.73.10.md, seção "O que ainda precisa de consolidação" > item 2:
// "Componentes compartilhados: consolidar cartões, botões, campos, tabelas, menus e
// estados"), mas NÃO foram validadas rodando contra o arquivo de verdade.
//
// Antes de confiar neste script:
// 1. Rodar `node scripts/check-launch-consistency.mjs` localmente (ou via CI) contra o
//    index.html atual e conferir se os avisos fazem sentido (podem existir falsos
//    positivos/negativos pela natureza heurística do regex).
// 2. Ajustar os padrões de busca para os nomes reais de função/classe do projeto, caso
//    divirjam do que está documentado nos outros checkers.
// 3. Só então decidir se vira um check obrigatório (process.exitCode=1) dentro de
//    `npm run build:deploy`, ou se fica como relatório informativo separado.
//
// Objetivo: toda tela de Lançamento que mostra um painel de "Resumo ..." (ex. "Resumo
// das temperaturas") deveria renderizar esse painel através do componente compartilhado
// `.launch-insight` / `.launch-insight-grid` / `.launch-insight-value` e da função
// `launchFunctionSummary(key,rows)` já existentes — não com marcação própria. Isso é
// exatamente a consolidação de "cartões/estados" que a auditoria de 20/11 deixou
// pendente e que motivou este checker.

import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');

const SUMMARY_HEADING_PATTERN = /Resumo d(?:as|e|o)\s+[\p{L}çÇãÃõÕâÂêÊíÍóÓúÚ]+/gu;
const PROXIMITY_WINDOW = 600; // caracteres após o título do resumo onde o componente compartilhado deveria aparecer

const matches = [...html.matchAll(SUMMARY_HEADING_PATTERN)];
const inconsistent = [];

for (const match of matches) {
  const start = match.index ?? 0;
  const window = html.slice(start, start + PROXIMITY_WINDOW);
  const usesSharedComponent = window.includes('launch-insight');
  if (!usesSharedComponent) {
    inconsistent.push({ heading: match[0], position: start });
  }
}

const totalLaunchInsightGrids = (html.match(/launch-insight-grid/g) || []).length;
const totalSharedSummaryCalls = (html.match(/launchFunctionSummary\(/g) || []).length;

console.log(`Painéis "Resumo ..." encontrados: ${matches.length}`);
console.log(`Ocorrências de .launch-insight-grid: ${totalLaunchInsightGrids}`);
console.log(`Chamadas a launchFunctionSummary(: ${totalSharedSummaryCalls}`);

if (inconsistent.length) {
  console.warn('\nAVISO (heurístico, conferir manualmente) — painéis de resumo que podem não estar usando o componente compartilhado .launch-insight:');
  for (const item of inconsistent) {
    console.warn(`- "${item.heading}" perto da posição ${item.position}`);
  }
  console.warn('\nIsso não falha o build automaticamente ainda (ver cabeçalho do arquivo). Revisar cada ocorrência manualmente antes de decidir se vira check obrigatório.');
} else {
  console.log('\nTodos os painéis "Resumo ..." encontrados parecem estar perto de .launch-insight. (Checagem heurística — falsos negativos são possíveis.)');
}
