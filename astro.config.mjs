// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { rehypeCapitular } from './src/plugins/rehype-capitular.mjs';

// O mesmo build é servido nos dois domínios. O endereço oficial de cada
// língua (canonical e hreflang) fica em src/config.ts.
export default defineConfig({
  site: 'https://dasfechtbuch.com',
  trailingSlash: 'always',
  // O padrão do Astro 7 ('jsx') apaga o espaço entre elementos em linha; os modelos contam com ele.
  compressHTML: true,
  markdown: {
    processor: unified({ rehypePlugins: [rehypeCapitular] }),
  },
});
