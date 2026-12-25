import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://sowing-starseeds.space',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: { layout: 'constrained', responsiveStyles: true },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
      // Leave quotes, dashes and dots exactly as written.
      smartypants: false,
    }),
  },
});
