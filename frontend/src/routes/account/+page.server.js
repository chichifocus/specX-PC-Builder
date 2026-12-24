import { fail, redirect } from '@sveltejs/kit';
import { newCustomer } from '#lib/api.js';
import { findAccountByEmail, getSessionAccount, registerAccount, verifyAccount, issueSession, cookieSettings } from '#lib/server/auth.js';
const SESSION_COOKIE = 'pc_craft_session';

// @ts-ignore
export function load({ cookies }) {
  const user = getSessionAccount(cookies.get(SESSION_COOKIE));
  return { user: user ? { name: user.name, email: user.email, phone: user.phone, customer_id: user.customer_id } : null };
}
export const actions = {
  // @ts-ignore
  register: async ({ request, cookies }) => {
    const form = await request.formData();
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const phone = String(form.get('phone') ?? '').trim();
    const password = String(form.get('password') ?? '');
    const confirmation = String(form.get('confirmPassword') ?? '');
    const details = { mode: 'register', name, email, phone };
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || password.length < 8)
      return fail(400, { ...details, message: 'Enter a name, valid email, phone and password of at least 8 characters.' });
    if (password !== confirmation) return fail(400, { ...details, message: 'Passwords do not match.' });
    if (findAccountByEmail(email)) return fail(409, { ...details, message: 'This email is already registered. Sign in instead.' });
    try {
      const customer = await newCustomer({ name, email, phone });
      const account = registerAccount({ name, email, phone, password, customer_id: customer.customer_id });
      // @ts-ignore
      cookies.set(SESSION_COOKIE, issueSession(account), cookieSettings());
    // @ts-ignore
    } catch (e) { return fail(400, { ...details, message: e.message }); }
    redirect(303, '/builder');
  },
  // @ts-ignore
  login: async ({ request, cookies }) => {
    const form = await request.formData();
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const password = String(form.get('password') ?? '');
    const account = verifyAccount(email, password);
    if (!account) return fail(401, { mode: 'login', email, message: 'Incorrect email or password.' });
    // @ts-ignore
    cookies.set(SESSION_COOKIE, issueSession(account), cookieSettings());
    redirect(303, '/builder');
  },
  // @ts-ignore
  logout: async ({ cookies }) => {
    cookies.delete(SESSION_COOKIE, { path: '/' });
    redirect(303, '/account');
  }
};
