import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';

const PORT = Number(process.env.PORT || 3000);
const ADMIN_AUTH_FILE = path.resolve(process.cwd(), '.admin-auth.json');

// Session signing secret: use configured env var or secure ephemeral 32-byte key
const SESSION_SECRET =
  (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim()) ||
  crypto.randomBytes(32).toString('hex');

interface StoredAdminHash {
  salt: string;
  hash: string;
  claimedBy: string;
  claimedAt: string;
}

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function readClaimedAdmin(): StoredAdminHash | null {
  try {
    if (!fs.existsSync(ADMIN_AUTH_FILE)) return null;
    const raw = fs.readFileSync(ADMIN_AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredAdminHash;
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function isTeacherEmailFormat(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return /^[^\s@]+@fpt\.(edu\.vn|[a-z0-9.-]+)$/i.test(normalized);
}

function timingSafeCompareStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyScryptPassword(password: string, stored: StoredAdminHash): boolean {
  const derived = crypto.scryptSync(password, stored.salt, 64);
  const expected = Buffer.from(stored.hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function createSignedToken(email: string): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + 12 * 60 * 60 * 1000; // 12 hours
  const payload = Buffer.from(
    JSON.stringify({ email: email.toLowerCase(), role: 'teacher', exp: expiresAt })
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${signature}`, expiresAt };
}

function verifySignedToken(token: string): { email: string; role: string; exp: number } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!timingSafeCompareStrings(signature, expectedSig)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      email: string;
      role: string;
      exp: number;
    };
    if (!decoded || decoded.role !== 'teacher' || typeof decoded.exp !== 'number') return null;
    if (Date.now() > decoded.exp) return null;
    return decoded;
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/auth/admin-status', (_req: Request, res: Response) => {
    const envPass = getEnvAdminPasscode();
    if (envPass.length > 0) {
      res.json({ configured: true, source: 'env' });
      return;
    }
    const claimed = readClaimedAdmin();
    if (claimed) {
      res.json({ configured: true, source: 'claimed' });
      return;
    }
    res.json({ configured: false, source: 'unconfigured' });
  });

  app.post('/api/auth/claim-admin', (req: Request, res: Response) => {
    const envPass = getEnvAdminPasscode();
    if (envPass.length > 0 || readClaimedAdmin() !== null) {
      res.status(409).json({ error: 'Mật khẩu quản trị đã được thiết lập trước đó.' });
      return;
    }

    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isTeacherEmailFormat(email)) {
      res.status(400).json({ error: 'Email quản trị không hợp lệ.' });
      return;
    }
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: 'Mật khẩu quản trị phải có ít nhất 6 ký tự.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    const record: StoredAdminHash = {
      salt,
      hash,
      claimedBy: email,
      claimedAt: new Date().toISOString(),
    };
    fs.writeFileSync(ADMIN_AUTH_FILE, JSON.stringify(record, null, 2), { mode: 0o600 });

    const session = createSignedToken(email);
    res.json({
      verified: true,
      email,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  app.post('/api/auth/verify-teacher', (req: Request, res: Response) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isTeacherEmailFormat(email)) {
      res.status(403).json({ error: 'Tài khoản không thuộc quyền quản trị.' });
      return;
    }
    if (!password) {
      res.status(400).json({ error: 'Vui lòng nhập mật khẩu quản trị.' });
      return;
    }

    const envPass = getEnvAdminPasscode();
    let isValid = false;

    if (envPass.length > 0) {
      isValid = timingSafeCompareStrings(password, envPass);
    } else {
      const claimed = readClaimedAdmin();
      if (!claimed) {
        res.status(412).json({
          error: 'Chưa thiết lập mật khẩu quản trị lần đầu.',
          needsSetup: true,
        });
        return;
      }
      isValid = verifyScryptPassword(password, claimed);
    }

    if (!isValid) {
      res.status(401).json({ error: 'Mật khẩu quản trị không chính xác.' });
      return;
    }

    const session = createSignedToken(email);
    res.json({
      verified: true,
      email,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  app.get('/api/auth/verify-session', (req: Request, res: Response) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const decoded = token ? verifySignedToken(token) : null;
    if (!decoded) {
      res.status(401).json({ valid: false });
      return;
    }
    res.json({ valid: true, email: decoded.email, expiresAt: decoded.exp });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
