import type { CollectionEntry } from 'astro:content';

export const researchLabel = 'Research';

export function getPostLabels(post: CollectionEntry<'posts'>) {
  const labels = post.data.labels.filter(label => label !== researchLabel);
  if (post.body?.includes('<details id="research-notes">')) {
    labels.unshift(researchLabel);
  }
  return labels;
}
