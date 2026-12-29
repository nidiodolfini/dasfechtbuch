// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { rehypeCapitular } from './src/plugins/rehype-capitular.mjs';

// O mesmo build é servido nos dois domínios. O endereço oficial de cada
// língua (canonical e hreflang) fica em src/config.ts.
export default defineConfig({
  site: 'https://dasfechtbuch.com',
  trailingSlash: 'always',
  markdown: {
    processor: unified({ rehypePlugins: [rehypeCapitular] }),
  },
});
