import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada estudio bíblico es un archivo .md dentro de src/content/estudios/
const estudios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/estudios' }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string(),
    fecha: z.coerce.date(),
    pasaje: z.string().optional(),
    serie: z.string().optional(),
    autor: z.string().default('Iglesia Wesleyana Suba'),
    // borrador: true → el estudio NO se publica (solo se ve en modo desarrollo)
    borrador: z.boolean().default(false),
  }),
});

export const collections = { estudios };
