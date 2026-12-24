import { fail, redirect } from '@sveltejs/kit';
import { computerSets, customers, setParts, copySet } from '#lib/api.js';
import { getSessionAccount } from '#lib/server/auth.js';

export async function load({ cookies }) {
  const [sets, people] = await Promise.all([computerSets(), customers()]);
  const builds = await Promise.all(sets.map(async (set) => ({
    ...set,
    owner: people.find((person) => Number(person.customer_id) === Number(set.customer_id)) || null,
    components: await setParts(set.computer_set_id)
  })));
  const account = getSessionAccount(cookies.get('pc_craft_session'));
  return {
    builds: builds.sort((a, b) => Number(b.computer_set_id) - Number(a.computer_set_id)),
    customer: account ? { customer_id: account.customer_id, name: account.name, email: account.email } : null
  };
}
export const actions = {
  copy: async ({ request, cookies }) => {
    const account = getSessionAccount(cookies.get('pc_craft_session'));
    if (!account) redirect(303, '/account');
    const form = await request.formData();
    const id = Number(form.get('set_id'));
    const name = String(form.get('name') ?? '').trim();
    if (!Number.isSafeInteger(id) || id <= 0 || name.length < 2 || name.length > 100)
      return fail(400, { message: 'Select a valid build and enter a name (2–100 characters).' });
    let copied;
    try { copied = await copySet(id, account.customer_id, name); }
    catch (e) { return fail(400, { message: e.message }); }
    redirect(303, `/builder/${copied.computer_set_id}`);
  }
};
