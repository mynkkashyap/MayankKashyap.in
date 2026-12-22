import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const logs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/logs' }),
  schema: z.object({
    title: z.string(),
   track: z.enum(['clinical', 'build', 'research']),

    tag: z.string(),
    status: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    url: z.string().url().optional(),
  }),
});

export const collections = { logs };
