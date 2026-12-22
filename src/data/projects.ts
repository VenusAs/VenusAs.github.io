import { github, type Locale } from './profile';

export interface Project {
  id: 'seed' | 'biu' | 'yingwu';
  title: string;
  category: string;
  summary: string;
  description: string;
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
      category: t('训练数据', 'Training data'),
      summary: t('从一条客服问答生成训练样本。', 'Turn one support exchange into training examples.'),
      description: t(
        '买了三件商品，为什么只有两个运单号？训练样本里明明写了「未发货的商品暂无运单号」，AI 却判为漏答。你可以对照原文改判，再按场景补齐样本。',
        'The AI flagged a training example for missing a detail. The reply already explained why unshipped items have no tracking number. Check the text and override the verdict.',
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
      summary: t('说出行程，让 Agent 起草差旅申请。', 'Turn a trip plan into a travel request.'),
      description: t(
        '北京到深圳，三天两晚为什么要 4,650 元？Agent 查制度、列预算。提交前，你可以逐笔修改机票、住宿和市内交通费。',
        'Why ¥4,650 for a three-day trip from Beijing to Shenzhen? The agent checks company policy and drafts a budget. Edit each expense before you submit.',
      ),
      topics: ['Node.js', 'WeKnora', 'Promptfoo'],
      image: 'images/projects/biu-1.webp',
      alt: t('Biu-Work 的申请、差旅和审批工作台', 'Biu-Work dashboard for trips, expenses and approvals'),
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
      summary: t('用一张商品照规划整组拍摄。', 'Plan a whole shoot from one product photo.'),
      description: t(
        '上传一张商品照，先看每一张的布景、构图和光线。想给窗边的马克杯配一只可颂？只改这一张的场景描述，确认方案后再生成整组照片。',
        'Upload a product photo and review the plan for each shot. Want a croissant next to the mug by the window? Adjust just that scene before generating the set.',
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
