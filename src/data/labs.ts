import { github, knowledgeBase, type Locale } from './profile';

export function getLabs(locale: Locale) {
  const t = (zh: string, en: string) => locale === 'zh' ? zh : en;
  return [
    {
      id: 'knowledge', icon: 'knowledge', category: t('知识库问答', 'Retrieval'),
      title: t('企业知识库', 'Knowledge base'),
      context: t('员工手册介绍了请假和报销。有人接着问', 'The handbook covers leave and expenses. Someone asks'),
      question: t('公司食堂的菜谱是什么？', 'What’s on the cafeteria menu?'),
      choices: [t('列几道常见菜', 'Suggest typical dishes'), t('说明资料里没写', 'Say it is not covered')],
      correct: 1,
      explanation: t('「资料中没有提到」才算答对。手册里没有菜谱，菜名再合理也没有依据。', 'The test expects “The documents don’t say.” Any menu would be a guess.'),
      topics: ['LangChain', 'Chroma', 'BM25'],
      source: knowledgeBase, evidence: knowledgeBase + '/blob/main/eval_set.json',
      evidenceLabel: t('查看测试题', 'Test questions'),
    },
    {
      id: 'support', icon: 'support', category: t('多 Agent 协作', 'Multi-agent support'),
      title: t('拾级客服', 'Shiji Support'),
      context: t('客户问完 CRM 集成，又选好了订阅方案。', 'A customer picked a subscription after asking about CRM integration.'),
      question: t('“买三年多少钱？”这笔账该怎么算？', 'How should we price a three-year subscription?'),
      choices: [t('按三年付规则报价', 'Check the three-year terms'), t('用年费直接乘三', 'Triple the annual fee')],
      correct: 0,
      explanation: t('三年付有单独的计价条件。报价助手会查原始价目表、列出算式。打开「协作过程」，还能看到交接的那一步。', 'The quote tool checks the original price list and shows the three-year calculation. The trace shows where retrieval hands off to pricing.'),
      topics: ['LangGraph', 'FastAPI', 'SQLite'],
      source: github + '/Multi-Agent-Customer-Service',
      evidence: github + '/Multi-Agent-Customer-Service/blob/main/media/demo.mp4',
      evidenceLabel: t('观看录屏', 'Recording'),
    },
    {
      id: 'guard', icon: 'shield', category: t('人工审核', 'Human review'),
      title: 'FactoryGuard',
      context: t('模拟告警中，AI 给出的建议附了一段手册引用。', 'An AI recommendation cites a manual in a simulated equipment alert.'),
      question: t('找不到它引用的原文，能通过吗？', 'Can the review pass if the quote cannot be verified?'),
      choices: [t('保留建议，隐藏引用', 'Hide the citation'), t('转交人工核查', 'Ask for human review')],
      correct: 1,
      explanation: t('系统逐条核对这次检索到的手册原文。依据对不上，这条建议就不能展示给值班员。', 'The system checks each quote against the retrieved manual. An unverified recommendation stays out of the operator view.'),
      topics: ['Python', 'Dify', 'Streamlit'],
      source: github + '/FactoryGuard', evidence: github + '/FactoryGuard/blob/main/DECISIONS.md',
      evidenceLabel: t('查看设计决策', 'Design decisions'),
    },
  ] as const;
}
