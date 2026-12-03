import fs from 'node:fs/promises';

const read = file => fs.readFile(new URL('../' + file, import.meta.url), 'utf8');
const pkg = JSON.parse(await read('package.json'));
const version = String(pkg.version || '');

if (!/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error('package.json contém uma versão inválida.');
}

const html = await read('index.html');
const sw = await read('sw.js');
const appVersions = [...html.matchAll(/const\s+APP_VERSION\s*=\s*['"]([^'"]+)['"]/g)].map(match => match[1]);
const historyVersion = html.match(/const\s+APP_HIST\s*=\s*\[\s*\{\s*['"]v['"]\s*:\s*['"]([^'"]+)['"]/);
const cacheVersion = sw.match(/const\s+CACHE_NAME\s*=\s*['"]super-tudo-v([^'"]+)['"]/);
const assetVersions = [...html.matchAll(/(?:notes|notification-sounds)\.js\?v=([^&'"]+)/g)].map(match => match[1]);

const problems = [];
if (appVersions.length !== 1 || appVersions[0] !== version) {
  problems.push('APP_VERSION em index.html deve existir uma única vez e corresponder ao package.json.');
}
if (!historyVersion || historyVersion[1] !== version) {
  problems.push('A primeira entrada de APP_HIST deve corresponder à versão do package.json.');
}
if (!cacheVersion || cacheVersion[1] !== version) {
  problems.push('CACHE_NAME em sw.js deve corresponder à versão do package.json.');
}
if (assetVersions.length < 2 || assetVersions.some(value => value !== version)) {
  problems.push('Os parâmetros de versão dos módulos notes.js e notification-sounds.js devem corresponder ao package.json.');
}

if (problems.length) {
  for (const problem of problems) console.error('ERRO:', problem);
  process.exitCode = 1;
} else {
  console.log('Versão consistente:', version, '(package.json, APP_VERSION, histórico, cache e módulos)');
}
