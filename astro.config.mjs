import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Some WeChat exports escape pairs of emphasis markers in CJK prose.
// Rebuild only balanced pairs. Code blocks and inline code stay literal.
function restoreEmphasis(node) {
  if (node.type !== 'paragraph') {
    node.children?.forEach(restoreEmphasis);
    return;
  }
  const items = [];
  let bold;
  for (const child of node.children) {
    if (child.type !== 'text' || !child.value.includes('**')) {
      (bold || items).push(child);
      continue;
    }
    child.value.split('**').forEach((value, i) => {
      if (i && bold) {
        items.push({ type: 'strong', children: bold });
        bold = undefined;
      } else if (i) {
        bold = [];
      }
      if (value) (bold || items).push({ type: 'text', value });
    });
  }
  if (!bold) node.children = items;
}

// The public Markdown files already have a GitHub breadcrumb, byline and
// previous/next links. The site renders its own navigation around the same text.
function profileArticle() {
  return (tree, file) => {
    if (!file.path?.replaceAll('\\', '/').includes('/github-profile/writing/')) return;
    const nodes = tree.children;
    const heading = nodes.findIndex(node => node.type === 'heading' && node.depth === 1);
    const end = nodes.findLastIndex(node => node.type === 'thematicBreak');
    if (heading === 1 && end > heading && nodes[heading + 1]?.children?.some(
      node => node.type === 'link' && node.url.startsWith('https://mp.weixin.qq.com/'),
    )) {
      tree.children = nodes.slice(heading + 2, end);
      restoreEmphasis(tree);
    }
  };
}

export default defineConfig({
  site: process.env.SITE_URL || 'https://venusas.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
  trailingSlash: 'always',
  markdown: { remarkPlugins: [profileArticle] },
  devToolbar: { enabled: false },
  build: { format: 'directory' },
});
