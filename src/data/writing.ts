// The same verified catalogue drives the GitHub profile and the website.
import catalogue from '../../scripts/wechat-profile/articles.json';
import { github, type Locale } from './profile';

const english: Record<string, [string, string]> = {
  'agent-evaluation': ['Agent evaluation', 'The report looked perfect. The agent had pulled data for the wrong day. What kind of test would catch that?'],
  rag: ['Knowledge bases', 'Three setups tied on the same 20 questions. Deployment, integration and maintenance broke the tie.'],
  'model-selection': ['Choosing a model', 'An interactive page scored full marks and opened to a black screen. How many revisions did it take to ship?'],
  lora: ['Fine-tuning', 'I trained on 700 examples in 2 minutes and 23 seconds. One reply shrank from 792 Chinese characters to 36.'],
  'ide-to-ade': ['Developer tools', 'What happens when two agents edit files in the same folder? A look at how workspaces keep them apart.'],
  'ai-engineering': ['AI engineering', 'A fictional checkout outage puts five approaches to engineering AI applications to the test.'],
  token: ['Tokens', 'We see ten letters. A language model may see just a few token IDs. What changes if we split the word up?'],
  transformer: ['Transformers', 'How does attention help a model tell an apple you eat from an Apple device?'],
  pretraining: ['Pretraining', 'Follow one wrong prediction to see where a language model gets its training signal.'],
  rlhf: ['Human feedback', 'Picking the more pleasing of two answers can teach a model to tell us what we want to hear.'],
  hallucination: ['Hallucinations', 'Missing facts, flawed reasoning and bad arithmetic call for different fixes.'],
};

const groups: Record<string, string> = {
  '新文章': 'New articles',
  '实践与复盘': 'Experiments and lessons',
  '开发工具与工程方法': 'Tools and engineering',
  '大模型是怎么炼成的': 'How language models work',
};

export const writingRepo = github + '/VenusAs/blob/main/writing';

export const articles = catalogue.articles.map(article => ({
  ...article,
  date: article.date.slice(0, 10),
  github: writingRepo + '/' + article.slug + '.md',
}));

export type Article = (typeof articles)[number];
export const featured = catalogue.featured.map(slug => {
  const article = articles.find(a => a.slug === slug);
  if (!article) throw new Error(`Missing featured article: ${slug}`);
  return article;
});

export function localize(article: Article, locale: Locale) {
  const [tag, summary] = english[article.slug] ?? [article.tag, ''];
  return locale === 'zh' ? article : {
    ...article,
    title: article.english || article.title,
    group: groups[article.group] || article.group,
    tag, summary,
  };
}
