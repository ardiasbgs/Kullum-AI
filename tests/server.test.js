import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { loadConfig, toPublicConfig } from '../server/config.js';
import { createRateLimiter, isSafeUrl, readJson, verifySignature } from '../server/security.js';

test('loadConfig menandai integrasi nonaktif saat kredensial kosong', () => {
  const config = loadConfig({});
  assert.equal(config.flags.authEnabled, false);
  assert.equal(config.flags.aiEnabled, false);
  assert.equal(config.flags.paymentsEnabled, false);
});

test('toPublicConfig tidak mengeluarkan kredensial provider', () => {
  const config = loadConfig({
    AUTH_PROVIDER_URL: 'https://auth.example.com',
    AUTH_API_KEY: 'secret-auth',
    AI_PROVIDER_URL: 'https://ai.example.com',
    AI_API_KEY: 'secret-ai',
    SUPPORT_WHATSAPP_URL: 'https://wa.me/628000000000'
  });
  const publicConfig = toPublicConfig(config);
  assert.equal(publicConfig.authEnabled, true);
  assert.equal(publicConfig.aiEnabled, true);
  assert.equal(JSON.stringify(publicConfig).includes('secret-auth'), false);
  assert.equal(JSON.stringify(publicConfig).includes('secret-ai'), false);
});

test('isSafeUrl hanya menerima HTTPS atau loopback untuk HTTP', () => {
  assert.equal(isSafeUrl('https://api.example.com'), true);
  assert.equal(isSafeUrl('http://api.example.com'), false);
  assert.equal(isSafeUrl('http://127.0.0.1:8787'), true);
  assert.equal(isSafeUrl('not-a-url'), false);
});

test('verifySignature menerima signature HMAC yang valid', () => {
  const secret = 'webhook-secret';
  const raw = Buffer.from('{"type":"paid"}');
  const signature = `sha256=${crypto.createHmac('sha256', secret).update(raw).digest('hex')}`;
  assert.equal(verifySignature(secret, signature, raw), true);
  assert.equal(verifySignature(secret, 'sha256=invalid', raw), false);
});

test('createRateLimiter menolak permintaan melebihi batas', () => {
  const allow = createRateLimiter({ max: 2, windowMs: 1000 });
  assert.equal(allow('client'), true);
  assert.equal(allow('client'), true);
  assert.equal(allow('client'), false);
});

test('readJson membaca body dan menolak JSON rusak', async () => {
  const valid = await readJson(Readable.from([Buffer.from('{"email":"a@b.com"}')]));
  assert.equal(valid.email, 'a@b.com');
  await assert.rejects(readJson(Readable.from([Buffer.from('{bad')])), (error) => error.status === 400);
});
