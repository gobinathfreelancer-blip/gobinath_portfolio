import { getCollection } from 'astro:content';

// All visible projects, sorted by category order, then by `order`.
export async function getProjects() {
  const all = await getCollection('projects', (p) => !p.data.hidden);
  return all.sort((a, b) => a.data.order - b.data.order);
}
