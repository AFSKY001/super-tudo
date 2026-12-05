import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const read = file => fs.readFile(path.join(root, file), 'utf8');
const failures = [];
const requireCheck = (condition, message) => {
  if (!condition) failures.push(message);
};

const [headers, build, packageJson, workflow] = await Promise.all([
  read('_headers'),
  read('scripts/build-protected.mjs'),
  read('package.json').then(JSON.parse),
  read('.github/workflows/build-protected.yml')
]);

const requiredHeaders = [
  'X-Content-Type-Options: nosniff',
  'Referrer-Policy: strict-origin-when-cross-origin',
  'X-Frame-Options: DENY',
  'Permissions-Policy: camera=(self), microphone=(), geolocation=()'
];

requireCheck(headers.trimStart().startsWith('/*'), 'The global Workers Assets header rule must cover all application paths.');
for (const header of requiredHeaders) {
  requireCheck(headers.includes(header), 'Missing or changed security header: ' + header);
}
requireCheck(!/^\s*Content-Security-Policy\s*:/im.test(headers), 'Do not add CSP before the inline-script and CDN policy has a tested nonce/hash plan.');
requireCheck(!/Permissions-Policy:[^\n]*camera=\(\)/i.test(headers), 'Keep same-origin camera access available for the profile-photo capture flow.');
requireCheck(build.includes("'_headers'"), 'The protected distribution must copy _headers into dist.');
requireCheck(packageJson.scripts?.['build:deploy']?.includes('npm run check:security-headers'), 'The protected build command must run the security-header checker.');
requireCheck(workflow.includes('run: npm run check:security-headers') && workflow.includes('test -s dist/_headers') && workflow.includes('= "12"'), 'GitHub CI must run the security-header checker and verify the twelfth distribution file.');

if (failures.length) {
  console.error('Security header contract failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exitCode = 1;
} else {
  console.log('Security header contract passed. Workers Assets will serve four conservative headers; same-origin camera remains allowed.');
}
