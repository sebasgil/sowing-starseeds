import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { CATEGORIES, SITE } from '../config';
import { getPosts } from '../lib/posts';

// Full post text, with absolute addresses so that feed readers and Substack can load everything.
function toFeedHtml(html: string, site: URL) {
  return html
    .replace(/<!DOCTYPE html>/gi, '')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<img\b[^>]*>/g, (tag) => tag.replace(/\s(?:srcset|sizes|style|class|loading|decoding|fetchpriority|data-[\w-]+)="[^"]*"/g, ''))
    .replace(/\b(src|href)="\/(?!\/)/g, `$1="${site.origin}/`)
    .trim();
}

export async function GET(context: APIContext) {
  const site = context.site!;
  const container = await AstroContainer.create();
  const items = [];
  for (const post of await getPosts()) {
    const { Content } = await render(post);
    items.push({
      title: post.data.title,
      link: `/${post.id}/`,
      pubDate: post.data.date,
      description: post.data.description,
      categories: [CATEGORIES[post.data.category].name],
      content: toFeedHtml(await container.renderToString(Content), site),
    });
  }
  return rss({ title: SITE.title, description: SITE.description, site, items });
}
