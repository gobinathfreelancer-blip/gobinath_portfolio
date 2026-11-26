import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every file in src/content/projects/ becomes a project page.
// The fields below are what each file's top section (frontmatter) can contain.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      'multilingual-dtp',
      'document-rebuild',
      'publication-design',
      'print-production',
      'scriptwriting',
      'language-services',
    ]),
    summary: z.string(),
    // Lower numbers appear first.
    order: z.number().default(100),
    // Show on the Home page "Selected work" section.
    featured: z.boolean().default(false),
    // Set to true to hide a project without deleting it.
    hidden: z.boolean().default(false),
    // Big text shown on the card when there is no cover image.
    glyph: z.string().optional(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    languages: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    // Image paths start with /images/projects/...
    cover: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), caption: z.string().optional() })).default([]),
  }),
});

export const collections = { projects };
