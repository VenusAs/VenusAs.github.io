// The same verified catalogue drives the GitHub profile and the website.
import catalogue from '../../scripts/wechat-profile/articles.json';
import { github, type Locale } from './profile';

const english: Record<string, [string, string]> = {
  'agent-evaluation': ['Agent evaluation', 'The charts in yesterday’s business report looked right. The agent had used today’s data. What test would catch that mistake?'],
  rag: ['Knowledge bases', 'Three setups tied on the same 20 questions using the same documents. Should deployment, integration or upkeep break the tie?'],
  'model-selection': ['Choosing a model', 'An interactive page earned a perfect score but opened to a black screen. How many revisions did it take to get it working?'],
  lora: ['Local fine-tuning', 'Training on 700 examples took 2 minutes and 23 seconds. An answer about leftover rice shrank from 792 Chinese characters to 36.'],
  'ide-to-ade': ['Developer tools', 'What happens when two agents edit code in the same folder? Separate workspaces let them tackle different tasks in parallel.'],
  'ai-engineering': ['AI engineering', 'In this scenario, checkout errors spike after a release. How do agents divide up the investigation and check each other’s work?'],
  token: ['Tokens', 'We see ten letters in “strawberry.” A model may see just a few token IDs. How does splitting the word change the task of counting r’s?'],
  transformer: ['Transformers', 'In Chinese, 苹果 can mean the fruit or the company. How does attention help a model decide which one fits the sentence?'],
  pretraining: ['Pretraining', 'A model guesses the next token in a story about Newton and an apple. How does a wrong guess become a training signal?'],
  rlhf: ['Human feedback', 'Given two answers, which would you prefer? A series of simple choices can teach a model to tell us what we want to hear.'],
  hallucination: ['Hallucinations', 'A missing fact, a faulty inference and a calculation error call for different fixes. When should a model retrieve evidence, reason further or use a tool?'],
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
