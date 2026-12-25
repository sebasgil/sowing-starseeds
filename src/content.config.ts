import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_KEYS } from './config';

const lang = z.enum(['en', 'es']);

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.strictObject({
    title: z.string().min(1),
    // Quoted in the front matter: YAML would silently turn an unquoted 2025-13-45 into another day.
    date: z.iso
      .date('Write the date in quotes, as a real day: "2025-12-25"')
      .transform((day) => new Date(`${day}T00:00:00Z`)),
    lang,
    category: z.enum(CATEGORY_KEYS),
    description: z.string().min(1),
    discuss_url: z.url().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.strictObject({ title: z.string().min(1), lang, description: z.string().min(1) }),
});

export const collections = { posts, pages };
