export type Locale = 'zh' | 'en';

// Public details shared by both translations and the project case study.
export const isDemo = false;
export const github = 'https://github.com/VenusAs';
export const email = 'sunqmpubg@126.com';
export const knowledgeBase = github + '/RAG-enterprise-kb';

export const profile = {
  zh: {
    name: '孙启明 · Venus',
    title: '孙启明 Venus — AI 产品经理与 AI Builder',
    description: '我是孙启明（Venus），AI 产品经理，也写代码做原型。这里有 Seed Studio、Biu-Work、映物 Studio 的演示，以及我在「拾级日记」写下的 AI 实验和产品复盘。',
    skipLink: '跳至主要内容',
    home: '返回首页',
    navLabel: '主导航',
    language: 'EN',
    switchLanguage: 'Switch to English',
    hero: {
      greeting: '嗨，我是孙启明。',
      intro: '在 Orca 里，我让几个模型分头做原型，自己当第一个用户。',
      stageNote: '清晨的金星，古人叫它「启明」。',
      action: '查看项目',
      canvas: '可旋转的 Venus 玻璃立方体。拖动或按左右方向键旋转。',
      left: '向左旋转', right: '向右旋转', pause: '暂停自动旋转', play: '开启自动旋转',
      view: '立方体视角',
    },
    work: {
      demo: '分步演示', original: '查看原始录屏', source: '查看源码',
      close: '关闭演示', prev: '上一步', next: '下一步', restart: '重新查看', zoom: '放大截图',
    },
    writing: {
      heading: '拾级日记',
      intro: '我在这个微信公众号记录自己做过的 AI 实验，也写大模型的工作原理。',
      archive: '文章目录',
      all: (count: number) => `查看全部 ${count} 篇文章`,
      wechat: '微信原文',
      onGithub: '在 GitHub 阅读',
      back: '返回写作',
    },
    contact: {
      label: '联系我',
      body: '欢迎把题目发给我。要是你已经试过了，我也想看看它是怎么答的。',
      copy: '复制邮箱', copied: '已复制', failed: '请选中邮箱地址复制',
    },
    backToTop: '回到顶部',
  },
  en: {
    name: 'Venus · 孙启明',
    title: 'Venus (孙启明) — AI Builder & AI Product Manager',
    description: 'I’m Venus, an AI product manager who codes my own prototypes. Try Seed Studio, Biu-Work and Yingwu Studio, or read my notes on AI products and experiments.',
    skipLink: 'Skip to main content',
    home: 'Home',
    navLabel: 'Main navigation',
    language: '中文',
    switchLanguage: '切换到中文',
    hero: {
      greeting: 'Hi, I’m Venus.',
      intro: 'I build prototypes with several models in Orca, then try them myself.',
      stageNote: 'Venus at dawn is called Qiming (启明).',
      action: 'View projects',
      canvas: 'Rotatable glass cube over the name Venus. Drag or use the left and right arrow keys to rotate.',
      left: 'Rotate left', right: 'Rotate right', pause: 'Pause rotation', play: 'Start rotation',
      view: 'Cube view',
    },
    work: {
      demo: 'Walkthrough', original: 'Original recording', source: 'Source code',
      close: 'Close walkthrough', prev: 'Previous', next: 'Next', restart: 'Start over', zoom: 'Zoom screenshot',
    },
    writing: {
      heading: '拾级日记',
      intro: 'On my WeChat publication, I write about the AI products I build, the experiments behind them and how language models work. The articles are in Chinese.',
      archive: 'Article index',
      all: (count: number) => `Browse all ${count} articles`,
      wechat: 'WeChat',
      onGithub: 'Read on GitHub',
      back: 'Back to writing',
    },
    contact: {
      label: 'Contact',
      body: 'Send me a question that might trip it up. If you’ve tried it already, I’d love to see the answer, too.',
      copy: 'Copy email', copied: 'Copied', failed: 'Select the address to copy it',
    },
    backToTop: 'Back to top',
  },
} as const;
