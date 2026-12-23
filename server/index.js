import http from 'node:http';
import { loadConfig, toPublicConfig } from './config.js';
import { HttpError, createRateLimiter, isSafeUrl, readJson, readRawBody, verifySignature } from './security.js';

const config = loadConfig();
const allowRequest = createRateLimiter({ max: 40 });

const sendJson = (res, status, payload) => {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
};

const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;

const providerRequest = async (provider, path, { method = 'POST', body = {} } = {}) => {
  if (!provider.url || !provider.key) {
    throw new HttpError(501, 'NOT_CONFIGURED', 'Integrasi belum dikonfigurasi.');
  }
  if (!isSafeUrl(provider.url)) {
    throw new HttpError(500, 'INVALID_PROVIDER_URL', 'URL provider tidak valid.');
  }
  const base = provider.url.endsWith('/') ? provider.url : `${provider.url}/`;
  const target = new URL(path.replace(/^\//, ''), base);
  const response = await fetch(target, {
    method,
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${provider.key}`,
      ...(method === 'POST' ? { 'Content-Type': 'application/json' } : {})
    },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10000)
  });
  const text = await response.text();
  if (text.length > 1048576) {
    throw new HttpError(502, 'PROVIDER_RESPONSE_TOO_LARGE', 'Respons provider terlalu besar.');
  }
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new HttpError(502, 'INVALID_PROVIDER_RESPONSE', 'Respons provider bukan JSON.');
  }
  if (!response.ok) {
    throw new HttpError(502, 'PROVIDER_ERROR', 'Provider menolak permintaan.');
  }
  return data;
};

const postWebhook = async (url, body) => {
  if (!isSafeUrl(url, false)) {
    throw new HttpError(500, 'INVALID_WEBHOOK_URL', 'URL webhook tidak valid.');
  }
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) {
    throw new HttpError(502, 'WEBHOOK_ERROR', 'Webhook provider menolak permintaan.');
  }
};

const applyHeaders = (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  const origin = req.headers.origin;
  if (origin) {
    if (origin !== config.appOrigin) {
      throw new HttpError(403, 'ORIGIN_NOT_ALLOWED', 'Origin tidak diizinkan.');
    }
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  }
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-webhook-signature');
    res.writeHead(204);
    res.end();
    return true;
  }
  return false;
};

const server = http.createServer(async (req, res) => {
  try {
    if (applyHeaders(req, res)) return;
    const url = new URL(req.url, config.appOrigin);
    if (!allowRequest(`${req.socket.remoteAddress || 'unknown'}:${url.pathname}`)) {
      throw new HttpError(429, 'RATE_LIMITED', 'Terlalu banyak permintaan. Coba lagi nanti.');
    }

    if (req.method === 'GET' && url.pathname === '/api/health') {
      return sendJson(res, 200, { ok: true });
    }
    if (req.method === 'GET' && url.pathname === '/api/config') {
      return sendJson(res, 200, toPublicConfig(config));
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/magic-link') {
      const body = await readJson(req);
      const email = String(body.email || '').trim().toLowerCase();
      if (!validEmail(email)) {
        throw new HttpError(400, 'INVALID_EMAIL', 'Email tidak valid.');
      }
      await providerRequest(config.auth, '/magic-link', { body: { email } });
      return sendJson(res, 200, { message: 'Magic link requested' });
    }

    if (req.method === 'POST' && url.pathname === '/api/ai/jobs') {
      const body = await readJson(req);
      const topic = String(body.topic || '').trim();
      const tool = String(body.tool || '').trim();
      const duration = Number(body.duration);
      if (!topic || topic.length > 200) {
        throw new HttpError(400, 'INVALID_TOPIC', 'Topik tidak valid.');
      }
      if (!/^[a-z0-9-]{1,80}$/.test(tool)) {
        throw new HttpError(400, 'INVALID_TOOL', 'Tool tidak valid.');
      }
      if (!Number.isFinite(duration) || duration < 1 || duration > 300) {
        throw new HttpError(400, 'INVALID_DURATION', 'Durasi tidak valid.');
      }
      const payload = {
        tool,
        topic,
        tone: String(body.tone || 'edukatif').slice(0, 40),
        duration,
        format: String(body.format || '9:16').slice(0, 20),
        ...(config.ai.model ? { model: config.ai.model } : {})
      };
      if (body.sourceUrl) {
        if (!isSafeUrl(body.sourceUrl, false)) {
          throw new HttpError(400, 'INVALID_SOURCE_URL', 'URL sumber harus HTTPS.');
        }
        payload.sourceUrl = body.sourceUrl;
      }
      if (body.storageKey) {
        if (typeof body.storageKey !== 'string' || body.storageKey.length > 500) {
          throw new HttpError(400, 'INVALID_STORAGE_KEY', 'Storage key tidak valid.');
        }
        payload.storageKey = body.storageKey;
      }
      const data = await providerRequest(config.ai, '/jobs', { body: payload });
      return sendJson(res, 200, { jobId: data.jobId || data.id || null });
    }

    if (req.method === 'POST' && url.pathname === '/api/media/presign') {
      const body = await readJson(req);
      const filename = String(body.filename || '').split(/[\\/]/).pop();
      const type = String(body.type || '');
      const size = Number(body.size);
      if (!filename || filename.length > 180) {
        throw new HttpError(400, 'INVALID_FILENAME', 'Nama file tidak valid.');
      }
      if (!/^(image|video)\/[a-z0-9.+-]+$/i.test(type)) {
        throw new HttpError(400, 'INVALID_FILE_TYPE', 'Tipe file harus image atau video.');
      }
      if (!Number.isInteger(size) || size < 1 || size > 104857600) {
        throw new HttpError(400, 'INVALID_FILE_SIZE', 'Ukuran file harus 1 byte sampai 100 MB.');
      }
      const data = await providerRequest(config.storage, '/presign', { body: { filename, type, size } });
      if (!isSafeUrl(data.uploadUrl, false) || typeof data.key !== 'string' || !data.key) {
        throw new HttpError(502, 'INVALID_PRESIGN_RESPONSE', 'Respons presign storage tidak valid.');
      }
      return sendJson(res, 200, { uploadUrl: data.uploadUrl, key: data.key.slice(0, 500) });
    }

    if (req.method === 'GET' && url.pathname === '/api/gallery') {
      const data = await providerRequest(config.gallery, '/gallery', { method: 'GET' });
      return sendJson(res, 200, { items: Array.isArray(data.items) ? data.items : [] });
    }

    if (req.method === 'POST' && url.pathname === '/api/payments/checkout') {
      const body = await readJson(req);
      const plan = String(body.plan || '');
      const period = String(body.period || '');
      if (!['creator', 'studio'].includes(plan) || !['monthly', 'yearly'].includes(period)) {
        throw new HttpError(400, 'INVALID_CHECKOUT', 'Paket atau periode tidak valid.');
      }
      const data = await providerRequest(config.payments, '/checkout', { body: { plan, period } });
      if (!isSafeUrl(data.checkoutUrl, false)) {
        throw new HttpError(502, 'INVALID_CHECKOUT_RESPONSE', 'Checkout URL provider tidak valid.');
      }
      return sendJson(res, 200, { checkoutUrl: data.checkoutUrl });
    }

    if (req.method === 'POST' && url.pathname === '/api/support') {
      if (!config.supportWebhookUrl) {
        throw new HttpError(501, 'NOT_CONFIGURED', 'Form dukungan belum dikonfigurasi.');
      }
      const body = await readJson(req);
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const message = String(body.message || '').trim();
      if (!name || name.length > 80 || !validEmail(email) || !message || message.length > 4000) {
        throw new HttpError(400, 'INVALID_SUPPORT_MESSAGE', 'Data formulir tidak valid.');
      }
      await postWebhook(config.supportWebhookUrl, { name, email, message });
      return sendJson(res, 200, { message: 'Support message sent' });
    }

    if (req.method === 'POST' && url.pathname === '/api/webhooks/payments') {
      if (!config.payments.webhookSecret) {
        throw new HttpError(501, 'NOT_CONFIGURED', 'Webhook payment belum dikonfigurasi.');
      }
      const raw = await readRawBody(req, 131072);
      if (!verifySignature(config.payments.webhookSecret, req.headers['x-webhook-signature'], raw)) {
        throw new HttpError(401, 'INVALID_SIGNATURE', 'Signature webhook tidak valid.');
      }
      let event;
      try {
        event = JSON.parse(raw.toString('utf8'));
      } catch {
        throw new HttpError(400, 'INVALID_JSON', 'Body webhook tidak valid.');
      }
      if (config.payments.webhookForwardUrl) {
        await postWebhook(config.payments.webhookForwardUrl, event);
      }
      return sendJson(res, 200, { received: true, type: typeof event.type === 'string' ? event.type.slice(0, 80) : 'unknown' });
    }

    throw new HttpError(404, 'NOT_FOUND', 'Endpoint tidak ditemukan.');
  } catch (error) {
    const status = error.status || 500;
    const code = error.code || 'INTERNAL_ERROR';
    if (status >= 500) console.error(`[api] ${code}`);
    sendJson(res, status, {
      error: code,
      message: status === 500 ? 'Terjadi kesalahan server.' : error.message
    });
  }
});

server.listen(config.port, '127.0.0.1', () => {
  console.log(`Kullum API listening on 127.0.0.1:${config.port}`);
});
