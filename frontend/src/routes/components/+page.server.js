import { fail, redirect } from '@sveltejs/kit';
import { categories, partsOf, newPart } from '#lib/api.js';
import { typeInfo, allFields } from '#lib/catalog.js';

// @ts-ignore
export async function load({ url }) {
  const type = typeInfo(url.searchParams.get('type'))?.key || 'CPU';
  const [items, groups] = await Promise.all([partsOf(type), categories()]);
  return { type, items, groups };
}

// @ts-ignore
function makeProduct(form, type, groups, existing) {
  if (!typeInfo(type)) throw new Error('Invalid hardware category.');
  // @ts-ignore
  const normalize = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  // @ts-ignore
  const group = groups.find((g) => normalize(g.name) === normalize(type));
  // Categories in the unchanged FastAPI database are tied to the category_id FK.
  const category_id = group?.category_id ?? existing?.[0]?.category_id;
  if (!Number.isSafeInteger(Number(category_id)) || Number(category_id) < 1)
    throw new Error(`Could not locate ${type} category in the original API.`);
  const product = { category_id: Number(category_id) };
  for (const field of allFields(type)) {
    const raw = form.get(field.name);
    // @ts-ignore
    if (field.kind === 'boolean') product[field.name] = raw === 'true';
    else if (field.kind === 'number') {
      // @ts-ignore
      if ((raw === null || raw === '') && !field.required) product[field.name] = null;
      else if (raw === null || raw === '' || !Number.isFinite(Number(raw))) throw new Error(`${field.label}: enter a valid number.`);
      // @ts-ignore
      else product[field.name] = Number(raw);
    } else {
      // @ts-ignore
      product[field.name] = String(raw ?? '').trim();
      // @ts-ignore
      if (field.required && !product[field.name]) throw new Error(`${field.label} is required.`);
    }
  }
  return product;
}
export const actions = {
  // @ts-ignore
  create: async ({ request }) => {
    const form = await request.formData();
    const type = String(form.get('type') ?? '');
    if (!typeInfo(type)) return fail(400, { message: 'Invalid hardware category.' });
    try {
      const [groups, existing] = await Promise.all([categories(), partsOf(type)]);
      await newPart(type, makeProduct(form, type, groups, existing));
    // @ts-ignore
    } catch (e) { return fail(400, { message: e.message }); }
    redirect(303, `/components?type=${encodeURIComponent(type)}&saved=1`);
  }
};
