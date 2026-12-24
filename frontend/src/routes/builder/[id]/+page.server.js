import { error, fail, redirect } from '@sveltejs/kit';
import { TYPES, typeInfo, partId } from '#lib/catalog.js';
import { chosenParts, compatibilityIssue } from '#lib/compatibility.js';
import { getSet, setParts, allParts, partsOf, addToSet, replaceInSet, removeFromSet, renameSet } from '#lib/api.js';
import { getSessionAccount } from '#lib/server/auth.js';

async function requireOwner({ params, cookies }) {
  const account = getSessionAccount(cookies.get('pc_craft_session'));
  if (!account) redirect(303, '/account');
  const id = Number(params.id);
  if (!Number.isSafeInteger(id) || id < 1) error(404, 'Build not found');
  const set = await getSet(id);
  if (Number(set.customer_id) !== account.customer_id) error(403, 'This build belongs to another account.');
  return { set, account };
}
export async function load(event) {
  const { set, account } = await requireOwner(event);
  const [selected, catalog] = await Promise.all([setParts(set.computer_set_id), allParts()]);
  const firstEmpty = TYPES.find((item) => !selected.some((entry) => entry.component_type === item.key))?.key || 'CPU';
  return {
    set,
    selected,
    catalog,
    people: [{ customer_id: account.customer_id, name: account.name }],
    activeType: typeInfo(event.url.searchParams.get('type'))?.key || firstEmpty
  };
}
async function choose(event, replacing) {
  const { set } = await requireOwner(event);
  const form = await event.request.formData();
  const type = String(form.get('type') ?? '');
  const id = Number(form.get('new_id'));
  const oldId = Number(form.get('old_id'));
  if (!typeInfo(type) || !Number.isSafeInteger(id) || id < 1 || (replacing && (!Number.isSafeInteger(oldId) || oldId < 1)))
    return fail(400, { message: 'Invalid component selected.' });
  try {
    const [selected, options] = await Promise.all([setParts(set.computer_set_id), partsOf(type)]);
    const chosen = chosenParts(selected);
    const candidate = options.find((part) => Number(partId(type, part)) === id);
    if (!candidate) throw new Error('Component not found.');
    if (Number(candidate.stock) <= 0) throw new Error('This component is out of stock.');
    const issue = compatibilityIssue(type, candidate, chosen);
    if (issue) throw new Error(issue);
    if (replacing) {
      if (Number(partId(type, chosen[type])) !== oldId) throw new Error('The selected component changed; please refresh.');
      await replaceInSet(set.computer_set_id, type, oldId, id);
    } else {
      if (chosen[type]) throw new Error('Replace the existing component instead.');
      await addToSet(set.computer_set_id, type, id);
    }
  } catch (e) { return fail(400, { message: e.message }); }
  redirect(303, `/builder/${set.computer_set_id}?type=${encodeURIComponent(type)}&saved=1`);
}
export const actions = {
  addPart: (event) => choose(event, false),
  replacePart: (event) => choose(event, true),
  removePart: async (event) => {
    const { set } = await requireOwner(event);
    const form = await event.request.formData();
    const type = String(form.get('type') ?? '');
    const id = Number(form.get('id'));
    if (!typeInfo(type) || !Number.isSafeInteger(id) || id < 1) return fail(400, { message: 'Invalid part.' });
    try {
      const selected = await setParts(set.computer_set_id);
      if (!selected.some((p) => p.component_type === type && Number(partId(type, p.component)) === id))
        throw new Error('Component not found in this build.');
      await removeFromSet(set.computer_set_id, type, id);
    } catch (e) { return fail(400, { message: e.message }); }
    redirect(303, `/builder/${set.computer_set_id}?type=${encodeURIComponent(type)}&saved=1`);
  },
  rename: async (event) => {
    const { set } = await requireOwner(event);
    const form = await event.request.formData();
    const name = String(form.get('name') ?? '').trim();
    if (name.length < 2 || name.length > 100) return fail(400, { message: 'Enter a build name (2–100 characters).' });
    try { await renameSet(set.computer_set_id, { name, customer_id: set.customer_id }); }
    catch (e) { return fail(400, { message: e.message }); }
    redirect(303, `/builder/${set.computer_set_id}?saved=1`);
  }
};
