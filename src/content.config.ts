import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { articleTopics } from './post-labels';

const postSchema = z.object({
  title: z.string(),
  date: z.string(),
  updated: z.string().optional(),
  legacy_url: z.string(),
  research_id: z.string().regex(/^AR_[0-9]{4,}$/).optional(),
  source_id: z.string().optional(),
  author: z.string().optional(),
  labels: z.array(z.enum(articleTopics)).min(1).max(2)
    .refine(labels => new Set(labels).size === labels.length, 'Choose distinct article topics'),
  search_terms: z.array(z.string()).optional(),
  description: z.string().optional()
});

const posts = defineCollection({
  loader: glob({ base: './content/posts', pattern: '**/*.md' }),
  schema: postSchema
});

export const collections = { posts };
