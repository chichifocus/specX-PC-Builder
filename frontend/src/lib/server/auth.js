// Frontend-side sign-in. Passwords are scrypt-hashed, never stored in plaintext.
// Local account records link to customer_id in the unchanged original FastAPI database.
// Keep .specx-auth/ when updating the frontend, otherwise local credentials are lost.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual, createHmac } from 'node:crypto';

const root = join(process.cwd(), '.specx-auth');
const accountsFile = join(root, 'accounts.json');
const secretFile = join(root, 'session-secret');
const maxAge = 60 * 60 * 24 * 7;

function ensureDirectory() {
  mkdirSync(root, { recursive: true, mode: 0o700 });
}
function accounts() {
  try { const entries = JSON.parse(readFileSync(accountsFile, 'utf8')); return Array.isArray(entries) ? entries : []; }
  catch { return []; }
}
function saveAccounts(entries) {
  ensureDirectory();
  writeFileSync(accountsFile, JSON.stringify(entries, null, 2), { mode: 0o600 });
}
function signingKey() {
  ensureDirectory();
  if (!existsSync(secretFile)) writeFileSync(secretFile, randomBytes(32).toString('hex'), { mode: 0o600 });
  return readFileSync(secretFile, 'utf8').trim();
}
function encode(text) { return Buffer.from(text, 'utf8').toString('base64url'); }
function sign(message) { return createHmac('sha256', signingKey()).update(message).digest('base64url'); }

export function findAccountByEmail(email) {
  return accounts().find((a) => a.email === String(email || '').trim().toLowerCase()) || null;
}
export function registerAccount({ name, email, phone, password, customer_id }) {
  const normalized = String(email).trim().toLowerCase();
  if (findAccountByEmail(normalized)) throw new Error('This email is already registered.');
  const salt = randomBytes(24).toString('hex');
  const passwordHash = scryptSync(password, salt, 64).toString('hex');
  const account = { customer_id: Number(customer_id), name, email: normalized, phone, salt, passwordHash };
  saveAccounts([...accounts(), account]);
  return { customer_id: account.customer_id, name, email: normalized, phone };
}
export function verifyAccount(email, password) {
  const record = findAccountByEmail(email);
  if (!record || typeof password !== 'string') return null;
  try {
    const attempted = scryptSync(password, record.salt, 64);
    const expected = Buffer.from(record.passwordHash, 'hex');
    if (attempted.length !== expected.length || !timingSafeEqual(attempted, expected)) return null;
    const { customer_id, name, email: normalized, phone } = record;
    return { customer_id, name, email: normalized, phone };
  } catch { return null; }
}
export function issueSession(account) {
  const payload = encode(JSON.stringify({ id: account.customer_id, expiry: Date.now() + maxAge * 1000 }));
  return `${payload}.${sign(payload)}`;
}
export function getSessionCustomerId(cookie) {
  if (!cookie || typeof cookie !== 'string') return null;
  const [payload, signature, extra] = cookie.split('.');
  if (!payload || !signature || extra) return null;
  try {
    const a = Buffer.from(signature, 'base64url');
    const b = Buffer.from(sign(payload), 'base64url');
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!Number.isInteger(decoded.id) || decoded.id <= 0 || decoded.expiry < Date.now()) return null;
    return decoded.id;
  } catch { return null; }
}
export function getSessionAccount(cookie) {
  const id = getSessionCustomerId(cookie);
  return id ? accounts().find((a) => a.customer_id === id) || null : null;
}
export function cookieSettings() {
  return { path: '/', httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge };
}
