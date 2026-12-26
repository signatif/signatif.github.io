import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// News posts. The filename carries the publication date and the URL id
// (`2026-12-26-introducing-signatif.md` -> /news/2026-12-26-introducing-signatif/),
// so the date in the frontmatter and the date in the name must agree.
const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string(),
  }),
});

export const collections = { news };
