// @ts-ignore
import { env } from '$env/dynamic/private';
import { TYPES, typeInfo } from '#lib/catalog.js';

const backend = () => (env.API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

// @ts-ignore
export async function api(path, method = 'GET', data = undefined) {
  let response;
  try {
    response = await fetch(backend() + path, {
      method,
      headers: data === undefined ? {} : { 'Content-Type': 'application/json' },
      body: data === undefined ? undefined : JSON.stringify(data),
      cache: 'no-store'
    });
  } catch {
    throw new Error('Cannot connect to the original FastAPI server. Run: fastapi dev main.py');
  }
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = result?.detail;
    throw new Error(typeof detail === 'string' ? detail : `Backend error (${response.status})`);
  }
  return result;
}

export const customers = () => api('/customers');
export const computerSets = () => api('/computer-sets');
export const categories = () => api('/categories');
// @ts-ignore
export const setParts = (id) => api(`/computer-sets/${id}/components`);
// @ts-ignore
export const getSet = (id) => api(`/computer-sets/${id}`);
// @ts-ignore
export const partsOf = (type) => {
  const item = typeInfo(type);
  if (!item) throw new Error('Invalid part type');
  return api(`/${item.slug}`);
};
export const allParts = async () => {
  const values = await Promise.all(TYPES.map((type) => partsOf(type.key)));
  return Object.fromEntries(TYPES.map((type, index) => [type.key, values[index]]));
};
// @ts-ignore
export const newCustomer = (data) => api('/customers', 'POST', data);
// @ts-ignore
export const newSet = (data) => api('/computer-sets', 'POST', data);
// @ts-ignore
export const renameSet = (id, data) => api(`/computer-sets/${id}`, 'PUT', data);
// @ts-ignore
export const newPart = (type, data) => api(`/${typeInfo(type).slug}`, 'POST', data);
// @ts-ignore
export const editPart = (type, id, data) => api(`/${typeInfo(type).slug}/${id}`, 'PUT', data);
// @ts-ignore
export const addToSet = (id, type, partId) => api(`/computer-sets/${id}/components/${encodeURIComponent(type)}/${partId}`, 'POST');
// @ts-ignore
export const replaceInSet = (id, type, oldId, newId) => api(`/computer-sets/${id}/components/${encodeURIComponent(type)}/${oldId}?new_component_id=${newId}`, 'PUT');
// @ts-ignore
export const removeFromSet = (id, type, partId) => api(`/computer-sets/${id}/components/${encodeURIComponent(type)}/${partId}`, 'DELETE');
// @ts-ignore
export const copySet = (id, customerId, name) => api(`/computer-sets/${id}/copy?${new URLSearchParams({ customer_id: String(customerId), name })}`, 'POST');
