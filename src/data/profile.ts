export const isDemo = true;

export type Locale = 'zh' | 'en';

export interface Project {
  title: string;
  summary: string;
  description: string;
  meta: string;
  year: string;
  topics: string[];
  image: string;
  demoUrl?: string;
  sourceUrl?: string;
}

export interface ProfileContent {
  languageName: string;
  languageLabel: string;
  languageShort: string;
  name: string;
  title: string;
  description: string;
  demoNotice: string;
  previewLabel: string;
  skipLink: string;
  navLabel: string;
  homeLabel: string;
  nav: { work: string; about: string; contact: string };
  hero: {
    eyebrow: string;
    role: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    introduction: string;
    primaryAction: string;
    secondaryAction: string;
    note: string;
    artworkLabel: string;
  };
  work: {
    number: string;
    eyebrow: string;
    heading: string;
    introduction: string;
    projectLabel: string;
    topicsLabel: string;
    pendingLink: string;
    demoLink: string;
    sourceLink: string;
    projects: Project[];
  };
  about: {
    number: string;
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    details: { label: string; value: string }[];
    timelineLabel: string;
    timeline: { period: string; title: string; description: string }[];
  };
  contact: {
    number: string;
    eyebrow: string;
    heading: string;
    body: string;
    emailLabel: string;
    email?: string;
    pendingEmail: string;
    elsewhere: string;
    links: { label: string; href?: string }[];
    pending: string;
  };
  footer: { note: string; backToTop: string };
}

const projectImages = ['/images/project-01.svg', '/images/project-02.svg', '/images/project-03.svg'];

export const profile: Record<Locale, ProfileContent> = {
  zh: {
    languageName: '简体中文',
    languageLabel: '切换语言',
    languageShort: 'EN',
    name: '孙启明 · Venus',
    title: '孙启明 Venus — AI Builder & AI Product Manager',
    description: '孙启明（Venus），AI Builder | AI Product Manager。个人简介、精选项目与联系方式。',
    demoNotice: '预览模式 · 简介与经历待补充',
    previewLabel: '预览状态',
    skipLink: '跳至主要内容',
    navLabel: '主导航',
    homeLabel: '返回首页',
    nav: { work: '作品', about: '关于', contact: '联系' },
    hero: {
      eyebrow: 'PERSONAL PORTFOLIO / 个人主页',
      role: 'AI Builder | AI Product Manager',
      titleStart: '把想法，变成',
      titleAccent: '有意义的',
      titleEnd: '作品。',
      introduction: '在这里写下你的个人介绍。可以是你所关注的事、正在创造的东西，或你希望留给这个世界的一点不同。',
      primaryAction: '看看我的作品',
      secondaryAction: '认识一下我',
      note: '更多关于我的故事，正在整理中。',
      artworkLabel: '抽象轨迹与鼠尾草绿圆形装饰',
    },
    work: {
      number: '01',
      eyebrow: 'SELECTED WORK / 精选作品',
      heading: '一些认真做过的事。',
      introduction: '从真实问题出发，记录产品里的判断和取舍。你可以亲手试用，也可以打开源码看它如何实现。',
      projectLabel: '开源项目',
      topicsLabel: '技术与职责',
      pendingLink: '项目资料待补充',
      demoLink: '查看案例与演示',
      sourceLink: '查看项目源码',
      projects: [
        {
          title: 'Seed Studio',
          summary: '用一条种子问答，生产一批可核对业务事实的训练数据。',
          description: '审核模型有时会漏读回答里已经写明的信息。在这个物流客服案例里，你可以对照原文和审核意见，亲手改判，再按场景补齐训练集。',
          meta: 'AI 训练数据工作台',
          year: '2026',
          topics: ['FastAPI', 'SQLite', 'Dify', '模型评测'],
          image: '/images/seed-workspace.png',
          demoUrl: '/projects/seed-studio/',
          sourceUrl: 'https://github.com/VenusAs/PM-dataset-engine',
        },
        {
          title: '项目名称 02',
          summary: '不必追求宏大的描述，真诚地讲清楚你做了什么。',
          description: '可以补充你在项目中的具体职责、一次重要的设计取舍，或最终带来的真实改变。',
          meta: '项目类型 / 你的职责',
          year: '20XX',
          topics: ['技术或领域', '核心职责'],
          image: projectImages[1],
        },
        {
          title: '项目名称 03',
          summary: '介绍一个能代表你的好奇心、审美或工作方式的项目。',
          description: '项目仍在继续也没有关系。分享你正在探索的问题，以及你希望接下来抵达的地方。',
          meta: '项目类型 / 你的职责',
          year: '20XX',
          topics: ['技术或领域', '核心职责'],
          image: projectImages[2],
        },
      ],
    },
    about: {
      number: '02',
      eyebrow: 'ABOUT ME / 关于我',
      heading: '作品之外，也认识一下我。',
      paragraphs: [
        '这里将是一小段关于你的故事：你如何走到今天，什么事情会让你投入，以及你在意怎样的创造方式。',
        '比起一份面面俱到的履历，我们更想在这里看见真实的你。个人资料补充后，这些示例文字会被完整替换。',
      ],
      details: [
        { label: '专注方向', value: 'AI Builder · AI Product Manager' },
        { label: '当前所在', value: '待补充' },
        { label: '正在探索', value: '待补充' },
      ],
      timelineLabel: '一路走来的几个片段',
      timeline: [],
    },
    contact: {
      number: '03',
      eyebrow: 'GET IN TOUCH / 保持联系',
      heading: '从一个简单的“你好”开始。',
      body: '如果你对我的作品感兴趣，或只是想分享一个想法，欢迎通过邮件或 GitHub 与我联系。',
      emailLabel: '电子邮箱',
      email: 'sunqmpubg@126.com',
      pendingEmail: '公开邮箱待补充',
      elsewhere: '也可以在这里找到我',
      links: [
        { label: 'GitHub', href: 'https://github.com/VenusAs' },
      ],
      pending: '待补充',
    },
    footer: { note: '保持好奇，认真创造。', backToTop: '回到顶部' },
  },
  en: {
    languageName: 'English',
    languageLabel: 'Change language',
    languageShort: '中文',
    name: 'Venus',
    title: 'Venus — AI Builder & AI Product Manager',
    description: 'Venus (孙启明) is an AI Builder and AI Product Manager. Personal introduction, selected projects, and contact details.',
    demoNotice: 'Preview mode · Introduction and experience to be added',
    previewLabel: 'Preview status',
    skipLink: 'Skip to main content',
    navLabel: 'Main navigation',
    homeLabel: 'Home',
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    hero: {
      eyebrow: 'PERSONAL PORTFOLIO / A SPACE TO SHARE',
      role: 'AI Builder | AI Product Manager',
      titleStart: 'Turning ideas into',
      titleAccent: 'meaningful',
      titleEnd: 'work.',
      introduction: 'A short introduction to you, what you care about, what you are making, or the difference you hope to make. Replace this text with your own story.',
      primaryAction: 'Explore my work',
      secondaryAction: 'A little about me',
      note: 'More of my story is on the way.',
      artworkLabel: 'Abstract lines surrounding a sage green circle',
    },
    work: {
      number: '01',
      eyebrow: 'SELECTED WORK / A FEW THINGS I HAVE MADE',
      heading: 'Work worth caring about.',
      introduction: 'Explore the decisions behind each project. Try a working example or follow the implementation on GitHub.',
      projectLabel: 'Open source',
      topicsLabel: 'Technologies and contributions',
      pendingLink: 'Project information to be added',
      demoLink: 'Explore case study',
      sourceLink: 'View source code',
      projects: [
        {
          title: 'Seed Studio',
          summary: 'Turn a single example into a training set grounded in business facts.',
          description: 'An AI reviewer flagged an explanation that was already in the answer. Inspect the evidence, challenge the verdict, and fill missing scenarios in a hands-on shipping support case.',
          meta: 'AI training data workbench',
          year: '2026',
          topics: ['FastAPI', 'SQLite', 'Dify', 'Model evaluation'],
          image: '/images/seed-workspace.png',
          demoUrl: '/en/projects/seed-studio/',
          sourceUrl: 'https://github.com/VenusAs/PM-dataset-engine',
        },
        {
          title: 'Project title 02',
          summary: 'An honest account of your work, without the need for grand claims.',
          description: 'Share a specific responsibility, an important design decision, or a real change that this project brought about.',
          meta: 'Project type / Your role',
          year: '20XX',
          topics: ['Technology or field', 'Core contribution'],
          image: projectImages[1],
        },
        {
          title: 'Project title 03',
          summary: 'A project that reflects your curiosity, sensibility, or way of working.',
          description: 'A project in progress belongs here too. Share the question you are exploring and where you would like to take it next.',
          meta: 'Project type / Your role',
          year: '20XX',
          topics: ['Technology or field', 'Core contribution'],
          image: projectImages[2],
        },
      ],
    },
    about: {
      number: '02',
      eyebrow: 'ABOUT ME / BEYOND THE WORK',
      heading: 'A little more about the person behind it.',
      paragraphs: [
        'This is a place for a short story about you: what brought you here, what holds your attention, and how you like to approach the things you make.',
        'More than an exhaustive résumé, this space should let people get to know you. Your personal story will replace these placeholder paragraphs when it is ready.',
      ],
      details: [
        { label: 'Focus', value: 'AI Builder · AI Product Manager' },
        { label: 'Based in', value: 'To be added' },
        { label: 'Exploring', value: 'To be added' },
      ],
      timelineLabel: 'A few moments along the way',
      timeline: [],
    },
    contact: {
      number: '03',
      eyebrow: 'GET IN TOUCH / STAY CONNECTED',
      heading: 'It can start with a simple hello.',
      body: 'If something here resonates with you, or you simply have an idea to share, feel free to get in touch by email or through GitHub.',
      emailLabel: 'Email',
      email: 'sunqmpubg@126.com',
      pendingEmail: 'Public email address to be added',
      elsewhere: 'Elsewhere on the internet',
      links: [
        { label: 'GitHub', href: 'https://github.com/VenusAs' },
      ],
      pending: 'To be added',
    },
    footer: { note: 'Stay curious. Make with care.', backToTop: 'Back to top' },
  },
};
