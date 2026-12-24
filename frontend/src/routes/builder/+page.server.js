import { fail, redirect } from '@sveltejs/kit';
import { computerSets, newSet } from '#lib/api.js';
import { getSessionAccount } from '#lib/server/auth.js';

export async function load({ cookies }) {
  const customer = getSessionAccount(cookies.get('pc_craft_session'));
  if (!customer) redirect(303, '/account');
  const all = await computerSets();
  const recent = all.filter((set) => Number(set.customer_id) === customer.customer_id)
    .sort((a, b) => Number(b.computer_set_id) - Number(a.computer_set_id)).slice(0, 6);
  return { customer: { customer_id: customer.customer_id, name: customer.name, email: customer.email, phone: customer.phone }, recent };
}
export const actions = {
  create: async ({ request, cookies }) => {
    const account = getSessionAccount(cookies.get('pc_craft_session'));
    if (!account) redirect(303, '/account');
    const form = await request.formData();
    const name = String(form.get('name') ?? '').trim();
    if (name.length < 2 || name.length > 100) return fail(400, { message: 'Enter a build name (2–100 characters).' });
    let created;
    try { created = await newSet({ customer_id: account.customer_id, name }); }
    catch (e) { return fail(400, { message: e.message }); }
    redirect(303, `/builder/${created.computer_set_id}`);
  }
};
