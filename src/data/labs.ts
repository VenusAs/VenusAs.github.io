import { github, knowledgeBase, type Locale } from './profile';

export function getLabs(locale: Locale) {
  const t = (zh: string, en: string) => locale === 'zh' ? zh : en;
  return [
    {
      id: 'knowledge', icon: 'knowledge', category: t('知识库问答', 'Retrieval'),
      title: t('企业知识库', 'Knowledge base'),
      context: t('员工手册列出了请假流程和报销规定。', 'The handbook covers leave and expenses.'),
      question: t('公司食堂的菜谱是什么？', 'What’s on the cafeteria menu?'),
      choices: [t('列几道常见菜', 'Guess the menu'), t('说明资料里没写', 'Say it’s not listed')],
      correct: 1,
      explanation: t('参考答案是「资料中没有提到」。手册没写菜谱，列出菜名就只能靠猜。', 'The test expects “The documents don’t say.” Naming a dish would be a guess.'),
      topics: ['LangChain', 'Chroma', 'BM25'],
      source: knowledgeBase, evidence: knowledgeBase + '/blob/main/eval_set.json',
      evidenceLabel: t('查看测试题', 'Test questions'),
    },
    {
      id: 'support', icon: 'support', category: t('多 Agent 协作', 'Multi-agent support'),
      title: t('拾级客服', 'Shiji Support'),
      context: t('客户问完 CRM 集成，又想了解专业版的价格。', 'A customer asks about CRM Pro pricing.'),
      question: t('「买三年多少钱？」该怎么报价？', 'How much would three years cost?'),
      choices: [t('查三年付规则', 'Check the terms'), t('把年费乘三', 'Triple the fee')],
      correct: 0,
      explanation: t('报价助手从价目表读取三年付的单价和折扣，再列出算式。', 'The pricing tool looks up the three-year rate and discount, then shows the math.'),
      topics: ['LangGraph', 'FastAPI', 'SQLite'],
      source: github + '/Multi-Agent-Customer-Service',
      evidence: github + '/Multi-Agent-Customer-Service/blob/main/media/demo.mp4',
      evidenceLabel: t('观看录屏', 'Recording'),
    },
    {
      id: 'guard', icon: 'shield', category: t('人工审核', 'Human review'),
      title: 'FactoryGuard',
      context: t('模拟电机告警中，AI 的建议引用了设备手册。', 'In a simulated alert, the AI quotes a manual.'),
      question: t('检索结果里找不到这句原文，怎么办？', 'What if the quote can’t be verified?'),
      choices: [t('只隐藏引用', 'Hide the citation'), t('转交人工核查', 'Flag for review')],
      correct: 1,
      explanation: t('系统只展示能核对原文的建议。告警缺少依据时，转交人工核查。', 'FactoryGuard hides unsupported advice and flags the alert for human review.'),
      topics: ['Python', 'Dify', 'Streamlit'],
      source: github + '/FactoryGuard', evidence: github + '/FactoryGuard/blob/main/DECISIONS.md',
      evidenceLabel: t('查看设计决策', 'Design decisions'),
    },
  ] as const;
}
