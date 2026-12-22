import { type Locale } from './profile';

export const panelIds = ['about', 'work', 'lab', 'writing', 'contact'] as const;
export type PanelId = typeof panelIds[number];

export const desk = {
  zh: {
    tabs: { about: '关于', work: '产品', lab: '项目', writing: '笔记', contact: '联系' },
    titles: { about: '关于我', work: '产品案例', lab: '精选项目', writing: '笔记', contact: '联系我' },
    turn: '拖动旋转', tryAgain: '再想想', correct: '答对了',
    open: '打开', read: '站内阅读', expand: '放大展示窗', restore: '还原展示窗',
    back: '上一张', next: '下一张', choose: '切换卡片', allProjects: '全部仓库',
    caseView: '案例视图', chooseProduct: '选择产品', prevProduct: '上一款产品', nextProduct: '下一款产品',
    search: '搜索产品、项目或笔记', empty: '没找到匹配内容，换一个关键词试试。', close: '关闭搜索',
    articles: '文章', products: '产品', navigate: '选择', closeKey: '关闭',
    mail: '邮箱', phone: '电话', journal: '微信公众号',
    labCaption: '三个项目，三道题。换你来判断。', list: '列表视图', stack: '卡片视图',
  },
  en: {
    tabs: { about: 'About', work: 'Products', lab: 'Projects', writing: 'Notes', contact: 'Contact' },
    titles: { about: 'About me', work: 'Product cases', lab: 'Selected projects', writing: 'Notes', contact: 'Contact' },
    turn: 'Drag to rotate', tryAgain: 'Try again', correct: 'That’s right',
    open: 'Open', read: 'Read in Chinese', expand: 'Expand window', restore: 'Restore window',
    back: 'Previous card', next: 'Next card', choose: 'Choose card', allProjects: 'GitHub',
    caseView: 'Case view', chooseProduct: 'Choose a product', prevProduct: 'Previous product', nextProduct: 'Next product',
    search: 'Search this portfolio', empty: 'No matches. Try another keyword.', close: 'Close search',
    articles: 'Articles', products: 'Products', navigate: 'Select', closeKey: 'Close',
    mail: 'Email', phone: 'Phone', journal: 'WeChat Official Account',
    labCaption: 'Three decisions from real projects. What would you do?', list: 'List view', stack: 'Card view',
  },
} satisfies Record<Locale, Record<string, string | Record<PanelId,string>>>;
