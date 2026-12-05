const crypto = require('node:crypto');

const apiUrl = process.env.API_URL;
const anonKey = process.env.ANON_KEY;
const jwtSecret = process.env.JWT_SECRET;
if (!apiUrl || !anonKey || !jwtSecret) {
  throw new Error('Supabase local API_URL, ANON_KEY, and JWT_SECRET are required.');
}

const userA = '11111111-1111-4111-8111-111111111111';
const userB = '22222222-2222-4222-8222-222222222222';
const pathA = userA + '/avatar.webp';
const pathB = userB + '/avatar.webp';

function token(subject) {
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({
    aud: 'authenticated', role: 'authenticated', sub: subject,
    iss: 'supabase', iat: now, exp: now + 300
  })).toString('base64url');
  const input = header + '.' + payload;
  const signature = crypto.createHmac('sha256', jwtSecret).update(input).digest('base64url');
  return input + '.' + signature;
}

async function request(userId, method, path, body, contentType) {
  const headers = { apikey: anonKey, Authorization: 'Bearer ' + token(userId) };
  if (contentType) headers['Content-Type'] = contentType;
  return fetch(apiUrl + path, { method, headers, body });
}

async function upload(userId, objectPath) {
  const response = await request(
    userId, 'POST', '/storage/v1/object/profile-avatars/' + objectPath,
    Buffer.from('RIFF0000WEBP', 'ascii'), 'image/webp'
  );
  if (!response.ok) throw new Error('Upload failed for ' + objectPath + ': ' + response.status + ' ' + await response.text());
}

async function remove(userId, objectPath) {
  return request(userId, 'DELETE', '/storage/v1/object/profile-avatars',
    JSON.stringify({ prefixes: [objectPath] }), 'application/json');
}

async function listAsUser(userId, folderId) {
  const response = await request(userId, 'POST', '/storage/v1/object/list/profile-avatars',
    JSON.stringify({ prefix: folderId, limit: 100, offset: 0, search: 'avatar.webp' }), 'application/json');
  if (!response.ok) throw new Error('Storage list failed: ' + response.status + ' ' + await response.text());
  return (await response.json()).map(item => item.name);
}

(async () => {
  await upload(userA, pathA);
  await upload(userB, pathB);
  const ownDelete = await remove(userA, pathA);
  if (!ownDelete.ok) throw new Error('Own deletion failed: ' + ownDelete.status + ' ' + await ownDelete.text());
  const afterOwnDelete = await listAsUser(userA, userA);
  if (afterOwnDelete.includes('avatar.webp')) {
    throw new Error('Own avatar still exists after deletion: ' + JSON.stringify(afterOwnDelete));
  }
  const oversized = await request(
    userA, 'POST', '/storage/v1/object/profile-avatars/' + pathA,
    Buffer.alloc(102401, 1), 'image/webp'
  );
  if (oversized.ok) {
    throw new Error('Storage accepted an avatar larger than 100 KiB.');
  }
  console.log('Storage API correctly rejected an avatar larger than 100 KiB.');

  const peerAfterOwnDelete = await listAsUser(userA, userB);
  if (!peerAfterOwnDelete.includes('avatar.webp')) {
    throw new Error('Same-organization peer avatar should remain visible: ' + JSON.stringify(peerAfterOwnDelete));
  }
  await remove(userA, pathB);
  const afterForeignDelete = await listAsUser(userA, userB);
  if (!afterForeignDelete.includes('avatar.webp')) {
    throw new Error('Cross-user deletion was not blocked: ' + JSON.stringify(afterForeignDelete));
  }
  console.log('Storage API delete checks passed: own object deleted; same-organization peer object preserved.');
})().catch(error => { console.error(error); process.exitCode = 1; });
