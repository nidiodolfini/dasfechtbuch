import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIAS } from './config';

// Cada fólio é um arquivo Markdown em src/content/folios/<língua>/<endereço>.md
// A pasta define a língua e o nome do arquivo vira o endereço da página.
const folios = defineCollection({
  loader: glob({ base: './src/content/folios', pattern: '**/*.md' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    /** Número do fólio. O mesmo número nas duas línguas liga as traduções. */
    folio: z.number().int().positive(),
    categoria: z.enum(CATEGORIAS),
    data: z.coerce.date(),
    /**
     * Capitular deste fólio: nome de um arquivo em src/assets/capitulares, sem extensão.
     * Sem este campo, o site procura a letra em src/assets/capitulares/alfabeto
     * e, se não achar, desenha a letra em gótica.
     */
    capitular: z.string().optional(),
    /** Imagem de abertura: nome de um arquivo em src/assets/folios, sem extensão. */
    ilustracao: z.string().optional(),
    ilustracaoAlt: z.string().optional(),
    /** Fontes citadas, uma por linha. */
    fontes: z.array(z.string()).default([]),
    /** Rascunhos aparecem no `npm run dev` e ficam fora do site publicado. */
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { folios };
