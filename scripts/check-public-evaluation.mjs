import fs from 'node:fs/promises';

const html = await fs.readFile(new URL('../avaliacao.html', import.meta.url), 'utf8');
const checks = [
  ['Portuguese document language', /<html lang="pt-BR">/.test(html)],
  ['system light/dark color scheme', /color-scheme:\s*light dark/i.test(html)],
  ['dark appearance follows system preference', /@media\s*\(prefers-color-scheme:\s*dark\)/.test(html)],
  ['reduced motion is respected', /@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(html)],
  ['visible keyboard focus', /:focus-visible/.test(html)],
  ['responsive narrow-screen layout', /@media\s*\(max-width:\s*480px\)/.test(html)],
  ['touch-friendly rating choices', /\.scale label\s*\{[^}]*min-height:\s*48px/i.test(html)],
  ['mobile rating choices never shrink below 48px', !/@media\s*\(max-width:\s*480px\)[\s\S]*?\.scale label\s*\{[^}]*min-height:\s*(?:4[0-7]|[1-3]?[0-9])px/i.test(html)],
  ['touch-friendly submit action', /button\s*\{[^}]*min-height:\s*50px/i.test(html)],
  ['loading state is announced', /id="loading" role="status" aria-live="polite"/.test(html)],
  ['failure state is announced', /id="failure" role="alert" aria-live="assertive"/.test(html)],
  ['field errors are announced', /id="error" role="alert" aria-live="assertive"/.test(html)],
  ['success state is announced', /id="done" role="status" aria-live="polite"/.test(html)],
  ['anonymous response notice remains visible', /Esta resposta é anônima/.test(html)],
  ['all rating questions remain required', /radio\.required=true/.test(html)],
  ['submit prevents duplicate requests', /button\.disabled=true/.test(html)],
  ['failed submission can be retried', /button\.disabled=false/.test(html)],
  ['public link token remains required', /if\(!token\)fail\(/.test(html)],
  ['no personal identity fields are collected', !/<input[^>]+type=["'](?:text|email|password|tel)["']/i.test(html)]
];
const failures = checks.filter(([, passed]) => !passed).map(([name]) => name);
if (failures.length) {
  console.error('Public evaluation form checks failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exitCode = 1;
} else {
  console.log('Public evaluation form contract passed:', checks.length, 'checks.');
}
