import assert from 'node:assert/strict';
import {
  LOCAL_CORS_ORIGINS,
  SITE_CORS_ORIGINS,
  resolveCorsOrigins,
} from '../config/cors-origins.ts';

const unset = resolveCorsOrigins([]);
for (const origin of SITE_CORS_ORIGINS) {
  assert.ok(unset.includes(origin), `defaults must include ${origin}`);
}
for (const origin of LOCAL_CORS_ORIGINS) {
  assert.ok(unset.includes(origin), `defaults must include ${origin}`);
}

// Production mistake: CORS_ORIGIN=https://admin.marvlore.com only
const adminOnly = resolveCorsOrigins(['https://admin.marvlore.com']);
assert.ok(adminOnly.includes('https://www.marvlore.com'));
assert.ok(adminOnly.includes('https://marvlore.com'));
assert.ok(adminOnly.includes('https://admin.marvlore.com'));
assert.equal(adminOnly.length, 3);

// .env.example copy (local only) still needs public site origins after deploy
const localOnly = resolveCorsOrigins([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);
assert.ok(localOnly.includes('https://www.marvlore.com'));
assert.ok(localOnly.includes('http://localhost:5173'));

// Dedup + trim
const messy = resolveCorsOrigins([
  ' https://www.marvlore.com ',
  'https://admin.marvlore.com',
  '',
]);
assert.equal(messy.filter((o) => o === 'https://www.marvlore.com').length, 1);

console.log('verify-cors-origins: ok');
