import type { CollectionEntry } from 'astro:content';

export const researchLabel = 'Research';

export const articleTopics = [
  'AI & Machine Learning',
  'Batteries',
  'Data Engineering',
  'Data Visualisation',
  'Databases',
  'DevOps & Automation',
  'Finance & Economics',
  'Git',
  'Hardware',
  'Identity & Access',
  'Infrastructure',
  'Investing',
  'Kubernetes',
  'Linux & Unix',
  'Logging & Observability',
  'Mobile',
  'Networking',
  'Passports & Visas',
  'Programming',
  'Property',
  'Robotics',
  'SIEM',
  'Search',
  'Security',
  'Streaming',
  'Virtualisation',
  'Web & Browsers',
  'Web Development',
  'Windows',
] as const;

export function getPostLabels(post: CollectionEntry<'posts'>) {
  const { labels } = post.data;
  return post.body?.includes('<details id="research-notes">')
    ? [researchLabel, ...labels]
    : labels;
}
