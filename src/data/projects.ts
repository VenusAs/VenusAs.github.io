import { github, type Locale } from './profile';

export interface Project {
  id: 'seed' | 'biu' | 'yingwu';
  title: string;
  category: string;
  problem: string;
  description: string;
  decision: string;
  outcome: string;
  topics: string[];
  image: string;
  alt: string;
  width: number;
  height: number;
  action: string;
  demoUrl: string;
  sourceUrl: string;
  steps?: string[];
}

export function getProjects(locale: Locale): Project[] {
  const zh = locale === 'zh';
  const t = (cn: string, en: string) => zh ? cn : en;
  return [
    {
      id: 'seed',
      title: 'Seed Studio',
      category: t('训练数据工作台', 'Training data workbench'),
      problem: t('AI 误判时，怎样保住好样本？', 'What if AI rejects a valid answer?'),
      description: t(
        '客服已经写明「未发货的商品暂无运单号」，AI 却判定漏答。自动剔除这条问答，训练集就会少一个正确示例。',
        'AI flags a reply that explains the missing tracking number. An automatic filter would discard a valid example.',
      ),
      decision: t(
        '我让 AI 初筛，审核人做最终判断。原文、判定理由和业务规则放在同一屏，复核时就不用来回找依据。',
        'I let AI flag answers and leave the final call to reviewers. Showing the reply, policy and verdict together makes mistakes easier to spot.',
      ),
      outcome: t(
        '审核人可以保留好样本，只补齐仍有缺口的场景。',
        'Reviewers can keep valid examples and fill only the gaps that remain.',
      ),
      topics: ['FastAPI', 'SQLite', 'Dify'],
      image: 'images/seed-workspace.png',
      alt: t('物流客服训练样本的审核队列、业务依据和人工复核区', 'A shipping support reply alongside its review, policy and approval controls'),
      width: 1280, height: 800,
      action: t('试用工作台', 'Try the demo'),
      demoUrl: (zh ? '' : 'en/') + 'projects/seed-studio/#demo',
      sourceUrl: github + '/PM-dataset-engine',
    },
    {
      id: 'biu',
      title: 'Biu-Work',
      category: t('差旅助手', 'Travel assistant'),
      problem: t('差旅申请，AI 能代办到哪一步？', 'Who should submit the travel request?'),
      description: t(
        '北京到深圳，三天两晚为什么要 4,650 元？只看到总额，申请人很难发现哪笔费用算错了。',
        'Why ¥4,650 for a three-day trip from Beijing to Shenzhen? A total alone makes it hard to spot mistakes.',
      ),
      decision: t(
        '查制度、算预算可以交给 AI，提交却会写入办公系统。我把起草和提交分开，费用逐笔可改，每次提交都要单独授权。',
        'I separated drafting from submission. AI checks policy and lists costs. Travelers can edit each one before they authorize filing.',
      ),
      outcome: t(
        '申请人拒绝授权时，Agent 就停下，不写入办公系统。',
        'If the traveler declines, the agent stops before filing anything.',
      ),
      topics: ['Node.js', 'WeKnora', 'Promptfoo'],
      image: 'images/projects/biu-4.webp',
      alt: t('Biu-Work 显示 4,650 元的差旅明细和「拒绝」「允许一次」两个选项', 'Biu-Work shows the ¥4,650 expense breakdown with options to decline or approve once'),
      width: 1190, height: 760,
      action: t('查看差旅演示', 'View trip'),
      demoUrl: github + '/Biu-Work#demo',
      sourceUrl: github + '/Biu-Work',
      steps: [
        t('在模拟办公系统里输入「北京去深圳拜访华南电子谈续约。请先核对。」', 'Ask the agent to check a trip from Beijing to Shenzhen for a contract renewal. This demo uses a simulated office system.'),
        t('出行方式还没定。Agent 先给出飞机经济舱和高铁二等座两个选项。', 'The agent asks how to travel. Choose between an economy flight and a second-class train ticket.'),
        t('选经济舱后，往返机票 3,000 元，两晚住宿 1,200 元，市内交通 450 元，合计 4,650 元。', 'With the economy flight, airfare is ¥3,000, two hotel nights cost ¥1,200 and local travel adds ¥450 for a total of ¥4,650.'),
        t('在对话里说「确认提交」后，系统会请你核对行程和金额，决定是否授权这一次提交。', 'After you ask the agent to submit, review the itinerary and costs, then decide whether to authorize this submission.'),
        t('这次演示选择了「拒绝」。申请停在这里，没有写入模拟办公系统。', 'The user declined the request. The agent stopped without writing to the simulated system.'),
      ],
    },
    {
      id: 'yingwu',
      title: t('映物 Studio', 'Yingwu Studio'),
      category: t('商品摄影', 'Product photography'),
      problem: t('一组商品照，怎样少返工？', 'How can a seller avoid reshoots?'),
      description: t(
        '商家想在窗边的马克杯旁放一只可颂。等整组照片生成后才发现布景不对，改一个细节也得重新出图。',
        'A seller wants a croissant beside the mug. Spotting the missing detail after generation means redoing the shot.',
      ),
      decision: t(
        '改一句描述比重做一张图容易。我把确认环节放在出图前，让商家从一张原图出发，逐张调整布景、构图和光线。',
        'I moved review ahead of generation. Sellers can adjust each scene, framing and lighting while a change still takes just a few words.',
      ),
      outcome: t(
        '只改窗边这一张的布景，其余七张的方案保持不变。',
        'The window scene changes. The other seven shot plans stay intact.',
      ),
      topics: ['React', 'Express', 'SQLite'],
      image: 'images/projects/yingwu-3.webp',
      alt: t('映物 Studio 中的橘红色马克杯原图与八张不同场景的商品照', 'An orange mug and eight finished studio and lifestyle shots in Yingwu Studio'),
      width: 1328, height: 794,
      action: t('查看拍摄演示', 'View shoot'),
      demoUrl: github + '/yingwu-product-studio/blob/main/media/demo.gif',
      sourceUrl: github + '/yingwu-product-studio',
      steps: [
        t('上传橘红色马克杯的原图。这次演示使用预置的模型回复。', 'Upload a photo of the orange mug. This demo uses preset model responses.'),
        t('检查每张图的方案，只在「窗边早餐」的场景描述里加上「左下角放一只可颂」。', 'Review the shot list. For the window scene alone, add a croissant in the bottom left.'),
        t('确认方案后，工作台逐张生成四张静物照和四张人物使用照。', 'After confirmation, the studio generates four still lifes and four photos of the mug in use.'),
        t('放大「窗边早餐」，检查光线和可颂的位置。可以单独下载这张，也能打包带走整组照片。', 'Inspect the light and the croissant in the window shot. Download this photo or the entire set.'),
      ],
    },
  ];
}
