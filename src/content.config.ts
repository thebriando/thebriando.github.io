import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const metric = z.object({
  label: z.string(),
  value: z.string(),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(200),
      company: z.enum(['SoFi', 'Atlassian']),
      role: z.string(),
      period: z.object({ start: z.string(), end: z.string().optional() }),
      metrics: z.array(metric).min(1).max(4),
      stack: z.array(z.string()),
      order: z.number().int(),
      draft: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    url: z.url().optional(),
    title: z.string(),
    team: z.string().optional(),
    /** YYYY-MM */
    start: z.string().regex(/^\d{4}-\d{2}$/),
    /** YYYY-MM, omitted while current */
    end: z
      .string()
      .regex(/^\d{4}-\d{2}$/)
      .optional(),
    bullets: z.array(z.string()).min(1).max(4),
    stack: z.array(z.string()),
    order: z.number().int(),
  }),
});

const now = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/now' }),
  schema: z.object({
    updated: z.coerce.date(),
    location: z.string().default('Seattle, WA'),
  }),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/tools' }),
  schema: z.object({
    category: z.string(),
    order: z.number().int(),
    items: z.array(
      z.object({
        name: z.string(),
        note: z.string().optional(),
        url: z.url().optional(),
      }),
    ),
  }),
});

export const collections = { work, experience, now, tools };
