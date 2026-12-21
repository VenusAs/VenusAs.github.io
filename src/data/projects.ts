import { github, type Locale } from './profile';

export interface Project {
  id: string;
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
      summary: t('从一条客服问答，做出一批训练样本。', 'Build a training set from one support exchange.'),
      description: t(
        '回答里明明写了「未发货的商品暂无运单号」，审核模型却说漏答了。你可以对照原文和业务规则重新判定，剔除不合格的样本，再按场景补齐。',
        'An AI reviewer said a reply left out a key detail. The sentence was right there. Check the evidence, change the verdict and replace missing examples by scenario.',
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
      summary: t('说出行程，逐笔核对差旅预算。', 'Describe a trip. Check the budget line by line.'),
      description: t(
        'Agent 查制度、算预算、起草申请。北京到深圳，三天两晚为什么要 4,650 元？机票、酒店和市内交通都能单独改，最后由你决定是否提交。',
        'The agent checks company policy and drafts a travel request. Why does a three-day trip to Shenzhen cost ¥4,650? Review or edit each fare, hotel charge and local ride before you approve it.',
      ),
      topics: ['Node.js', 'WeKnora', 'Promptfoo'],
      image: 'images/projects/biu-1.webp',
      alt: t('Biu-Work 的申请、差旅和审批工作台', 'Biu-Work dashboard for trips, expenses and approvals'),
      width: 1190, height: 760,
      action: t('查看差旅演示', 'See the trip request'),
      demoUrl: github + '/Biu-Work#demo',
      sourceUrl: github + '/Biu-Work',
      steps: [
        t('在模拟办公系统里，从「北京去深圳拜访华南电子谈续约，请先核对」开始。', 'Start in a simulated office system with a trip from Beijing to Shenzhen for a contract renewal. Ask for a review first.'),
        t('出行方式还没定。Agent 先给出飞机经济舱和高铁二等座两个选项。', 'The agent asks how to travel. Choose between an economy flight and a second-class train ticket.'),
        t('选经济舱后，往返机票 3,000 元，两晚住宿 1,200 元，市内交通 450 元，合计 4,650 元。', 'With the economy flight, airfare is ¥3,000, two hotel nights cost ¥1,200 and local travel adds ¥450 for a total of ¥4,650.'),
        t('即使已经说了「确认提交」，写入前还要核对行程、金额和授权范围。', 'Even after the chat says “submit”, you get a final check of the itinerary, amounts and one-time authorization.'),
        t('这次演示选择了「拒绝」。申请停在这里，没有写入模拟办公系统。', 'The user declined the request. The agent stopped without writing to the simulated system.'),
      ],
    },
    {
      id: 'yingwu',
      title: t('映物 Studio', 'Yingwu Studio'),
      category: t('商品摄影', 'Product photography'),
      summary: t('先看拍摄方案，再生成整组商品照。', 'Plan each shot before generating the set.'),
      description: t(
        '上传一张马克杯的照片，就能逐张检查布景、构图和光线。想给窗边的杯子配一只可颂？只改那一张的场景描述，其他方案照旧。',
        'Start with a mug photo and review the lighting, composition and props for each shot. Want a croissant next to the mug by the window? Change that scene alone.',
      ),
      topics: ['React', 'Express', 'SQLite'],
      image: 'images/projects/yingwu-3.webp',
      alt: t('映物 Studio 中的橘红色马克杯原图与八张不同场景的商品照', 'An orange mug and eight finished studio and lifestyle shots in Yingwu Studio'),
      width: 1328, height: 794,
      action: t('查看拍摄演示', 'See the shoot'),
      demoUrl: github + '/yingwu-product-studio/blob/main/media/demo.gif',
      sourceUrl: github + '/yingwu-product-studio',
      steps: [
        t('上传橘红色马克杯的原图。演示用预置的模型回复，展示一次完整拍摄流程。', 'Start with a photo of an orange mug. This walkthrough uses recorded model responses.'),
        t('检查每张图的方案，只在「窗边早餐」的场景描述里加上「左下角放一只可颂」。', 'Review the shot list. For the window scene alone, add a croissant in the bottom left.'),
        t('确认方案后，工作台逐张生成四张静物照和四张人物使用照。', 'After confirmation, the studio generates four still lifes and four photos of the mug in use.'),
        t('放大「窗边早餐」，检查光线和可颂的位置。可以单独下载这张，也能打包带走整组照片。', 'Inspect the light and the croissant in the window shot. Download this photo or the entire set.'),
      ],
    },
  ];
}
