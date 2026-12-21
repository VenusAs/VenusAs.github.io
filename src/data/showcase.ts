import { type Locale } from './profile';

export const panelIds = ['about', 'work', 'lab', 'writing', 'contact'] as const;
export type PanelId = typeof panelIds[number];

export const desk = {
  zh: {
    tabs: { about: '关于', work: '项目', lab: '实验', writing: '写作', contact: '联系' },
    titles: { about: '关于我', work: '精选项目', lab: 'AI 实验室', writing: '拾级日记', contact: '联系我' },
    browse: '项目速览', turn: '拖动旋转', tryAgain: '再想想', correct: '答对了',
    open: '打开', read: '站内阅读', expand: '放大展示窗', restore: '还原展示窗',
    back: '上一张', next: '下一张', choose: '切换卡片', allProjects: '全部仓库',
    search: '搜索项目、实验或文章', empty: '没找到匹配内容，换一个关键词试试。', close: '关闭搜索',
    articles: '文章', projects: '项目', navigate: '选择', closeKey: '关闭',
    mail: '邮件', journal: '公众号文章', feed: '订阅文章',
    labCaption: '我爱给 AI 出题。这次，换你来答。', list: '列表视图', stack: '卡片视图',
  },
  en: {
    tabs: { about: 'About', work: 'Work', lab: 'Lab', writing: 'Notes', contact: 'Contact' },
    titles: { about: 'About me', work: 'Projects', lab: 'AI lab', writing: 'Writing', contact: 'Contact' },
    browse: 'Selected work', turn: 'Drag to rotate', tryAgain: 'Try again', correct: 'That’s right',
    open: 'Open', read: 'Read in Chinese', expand: 'Expand window', restore: 'Restore window',
    back: 'Previous card', next: 'Next card', choose: 'Choose card', allProjects: 'GitHub',
    search: 'Search projects and articles', empty: 'No matches. Try another keyword.', close: 'Close search',
    articles: 'Articles', projects: 'Projects', navigate: 'Select', closeKey: 'Close',
    mail: 'Email', journal: 'Writing in Chinese', feed: 'Subscribe',
    labCaption: 'Three decisions from real projects. What would you do?', list: 'List view', stack: 'Card view',
  },
} satisfies Record<Locale, Record<string, string | Record<PanelId,string>>>;
