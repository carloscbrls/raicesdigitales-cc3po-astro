import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Historias — the Raíces Digitales story section (blog layer, 2026-11-30).
// Pieces are drafted as spoken scripts first (audio-first); `audio` points at
// the rendered audio file once Carlos has approved the exact script.
const historias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/historias' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(['es', 'en']).default('es'),
    audio: z.string().optional(),
  }),
});

export const collections = { historias };
