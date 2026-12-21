export type Locale = 'zh' | 'en';

// Public details shared by both translations and the project case study.
export const isDemo = false;
export const github = 'https://github.com/VenusAs';
export const email = 'sunqmpubg@126.com';
export const knowledgeBase = github + '/RAG-enterprise-kb';

export const profile = {
  zh: {
    name: '孙启明 · Venus',
    title: '孙启明（Venus） · AI Builder | AI Product Manager',
    description: '我是孙启明（Venus）。这里可以试用 Seed Studio，看看 Biu-Work 怎么核对差旅预算、映物 Studio 怎么拍商品照，也可以读到我在「拾级日记」写下的 AI 实验。',
    skipLink: '跳至主要内容',
    home: '返回首页',
    navLabel: '主导航',
    language: 'EN',
    switchLanguage: 'Switch to English',
    hero: {
      greeting: '嗨，我是孙启明。',
      intro: '我愿一直深耕，与这个时代热烈相拥。',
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
      intro: '我在微信公众号「拾级日记」记录自己做过的 AI 实验，也聊大模型的工作原理。',
      archive: '文章目录',
      all: (count: number) => `查看全部 ${count} 篇文章`,
      wechat: '微信原文',
      onGithub: '在 GitHub 阅读',
      back: '返回写作',
    },
    contact: {
      label: '联系我',
      body: '试过这里的项目，或读过「拾级日记」里的文章？欢迎给我写信，聊聊你的发现和疑问。',
      copy: '复制邮箱', copied: '已复制', failed: '请选中邮箱地址复制',
    },
    backToTop: '回到顶部',
  },
  en: {
    name: 'Venus · 孙启明',
    title: 'Qiming Sun (Venus) · AI Builder | AI Product Manager',
    description: 'I’m Qiming Sun (Venus). Try Seed Studio, see how Biu-Work budgets a trip and Yingwu Studio plans a photo shoot, or read my AI experiments on WeChat.',
    skipLink: 'Skip to main content',
    home: 'Home',
    navLabel: 'Main navigation',
    language: '中文',
    switchLanguage: '切换到中文',
    hero: {
      greeting: 'Hi, I’m Venus.',
      intro: 'I’ll keep going deeper into this work and embrace this moment with all my heart.',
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
      intro: 'On WeChat, I write in Chinese about the AI experiments I run and how language models work.',
      archive: 'Article index',
      all: (count: number) => `Browse all ${count} articles`,
      wechat: 'WeChat',
      onGithub: 'Read on GitHub',
      back: 'Back to writing',
    },
    contact: {
      label: 'Contact',
      body: 'Tried a project or read an article from 拾级日记? I’d love to hear what you noticed and what you’re curious about.',
      copy: 'Copy email', copied: 'Copied', failed: 'Select the address to copy it',
    },
    backToTop: 'Back to top',
  },
} as const;
