import crypto from 'node:crypto';

export class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function isSafeUrl(value, allowLoopback = true) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:') return true;
    return allowLoopback && url.protocol === 'http:' && ['127.0.0.1', 'localhost', '::1'].includes(url.hostname);
  } catch {
    return false;
  }
}

export function readRawBody(req, limit = 65536) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let failed = false;
    req.on('data', (chunk) => {
      if (failed) return;
      size += chunk.length;
      if (size > limit) {
        failed = true;
        reject(new HttpError(413, 'BODY_TOO_LARGE', 'Ukuran body melebihi batas.'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!failed) resolve(Buffer.concat(chunks));
    });
    req.on('error', reject);
  });
}

export async function readJson(req, limit) {
  const raw = await readRawBody(req, limit);
  if (!raw.length) return {};
  try {
    return JSON.parse(raw.toString('utf8'));
  } catch {
    throw new HttpError(400, 'INVALID_JSON', 'Body JSON tidak valid.');
  }
}

export function verifySignature(secret, signature, rawBody) {
  if (!secret || !signature) return false;
  const expected = `sha256=${crypto.createHmac('sha256', secret).update(rawBody).digest('hex')}`;
  const left = Buffer.from(expected);
  const right = Buffer.from(String(signature));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

export function createRateLimiter({ windowMs = 60000, max = 30 } = {}) {
  const hits = new Map();
  return (key) => {
    const now = Date.now();
    const current = hits.get(key) || { started: now, count: 0 };
    if (now - current.started > windowMs) {
      current.started = now;
      current.count = 0;
    }
    current.count += 1;
    hits.set(key, current);
    if (hits.size > 5000) {
      for (const [storedKey, value] of hits) {
        if (now - value.started > windowMs) hits.delete(storedKey);
      }
    }
    return current.count <= max;
  };
}
