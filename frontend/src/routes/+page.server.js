import { allParts, computerSets } from '#lib/api.js';
export async function load() {
  try {
    const [catalog, builds] = await Promise.all([allParts(), computerSets()]);
    return { partCount: Object.values(catalog).reduce((count, items) => count + items.length, 0), buildCount: builds.length };
  } catch {
    return { partCount: null, buildCount: null };
  }
}
