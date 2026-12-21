[← 拾级日记](./README.md) · [GitHub 主页](https://github.com/VenusAs)

# 看懂 AI 应用从 PE 到 GE 的五次工程进化

孙启明 · 2026.12.01 · [微信原文 ↗](https://mp.weixin.qq.com/s/wx72KqCMc-Z4vTxLwAtEBg)

> 2020 年到 2026 年，围绕大语言模型构建生产级系统的方法体系，先后走过了 PE（提示词工程）、CE（上下文工程）、HE（驾驭工程）、LE（循环工程）与 GE（图工程）五个阶段。这篇文章把六年里的五次工程进化串成一条完整脉络，拆解一套稳定的企业级 AI 系统到底是怎么搭建的。

## 六年五次重心迁移，从自然语言调教走向系统工程

![图 1｜AI 应用工程五代演进时间线与三阶智能跃迁（2020 至 2026）](./images/ai-engineering/01.png)

从 2020 年 GPT-3 展现出上下文学习能力，到 2026 年下半年多智能体图编排进入企业核心生产系统，AI 应用工程在六年里完成了从“自然语言调教”到“分布式系统工程”的跨越。

行业在这六年里密集出现了五个工程名词，分别是 <strong>Prompt Engineering（PE，提示词工程）</strong>、<strong>Context Engineering（CE，上下文工程）</strong>、<strong>Harness Engineering（HE，驾驭工程）</strong>、<strong>Loop Engineering（LE，循环工程）</strong> 与 <strong>Graph Engineering（GE，图工程）</strong>。

把这五个词放在一起看，它们代表了 AI 应用工程走向成熟的三个智能阶梯。2026 年 8 月发表的综述论文 <em>Graph Engineering in the Era of LLM Agents</em> 给出了一个清晰的划分框架。

早期的 PE 和 CE 围绕基础模型打转，核心目标是激发并约束<strong>模型智能（Model Intelligence）</strong>。中期的 HE 和 LE 开始把模型封装进受控的运行环境里，让它变成安全、可验证且能持续自我修正的<strong>个体智能（Individual Intelligence）</strong>。到了 GE 阶段，工程重心进一步上升到多智能体与人工节点的编排，迈向<strong>系统智能（System Intelligence）</strong>。

伴随这三个阶梯的演进，工程界也先后提炼出两个标志性的系统公式。2026 年初，软件工程专家 Martin Fowler 将单智能体的工程本质概括为 `Agent = Model + Harness`。到了 2026 年年中，随着自主迭代机制成熟，学术界与工程界又把循环层纳入其中，将公式推进为 `Agent = Loop(LLM + Harness)`。

理解这五代工程方法，最关键的前提是看清它们的<strong>逐层嵌套包含关系（`PE ⊂ CE ⊂ HE ⊂ LE ⊂ GE`）</strong>。新技术出来，旧技术照样在底层干活，只是外头多套了一层工程骨架。拿一套完整的生产系统来说。最外层的状态图（GE）统筹多个自主循环（LE），每个循环跑在受控的驾驭环境（HE）里，驾驭环境按需调度上下文（CE），最底层再拼成送进模型的提示词（PE）。

推动行业一步步往外层扩建的，是落地过程中先后撞上的三道现实门槛。

第一道门槛是<strong>交互形态从单轮问答转向长程执行</strong>。早期模型只做单次文本生成或分类。一旦任务变成写几万行代码、排查线上故障或者操作企业业务系统，单次提示很快就见了底。

第二道门槛是<strong>长上下文窗口的预期落空</strong>。各大厂商把上下文窗口从几千 Token 一路扩到上百万 Token，推理准确率却没有跟着线性往上走。多项实测表明，长窗口里的信息衰减与噪音干扰反而会拉低模型表现，逼着工程团队转向精细的信息筛选与外部状态管理。

第三道门槛来自<strong>企业生产环境对确定性的硬性要求</strong>。麻省理工学院（MIT）做过一项统计，大企业里约 95% 的生成式 AI 试点交不出可量化的业务回报，AI Agent 在真实任务中的失败率也常接近 20%。拉开差距的往往不在模型智商，而在外围的运行约束、客观检验与系统编排。

大模型本身是个概率生成引擎，光靠打磨话术拦不住幻觉。工程团队的发力点正在从“围着模型转”移向“围着系统转”，用确定性的外部代码、护栏、验证器与状态图，把模型的不确定性稳稳接住。

## 模型智能阶段，从写好一句话到管好一窗信息

前两代工程方法都在解决怎么跟大模型本体打交道。一个是把话讲清楚，一个是把参考资料摆清楚。

### 第一层 PE｜提示词工程，解决怎么跟模型说话

![图 2｜PE 提示词工程核心方法谱系与推理演进](./images/ai-engineering/02.png)

提示词工程在 2020 年萌芽，到了 2022 至 2023 年迎来全盛期。当时开发者发现大语言模型涌现出了很强的指令遵循能力，不用去改模型权重，只调整输入的自然语言措辞，就能大幅改变输出质量。门槛很低，见效也快。

这一阶段的技术突破几乎都集中在 2022 到 2023 年。2020 年 5 月，GPT-3 先展示了零样本（Zero-shot）与少样本（Few-shot）提示的潜力。到了 2022 年，Jason Wei 等人提出 <strong>Chain-of-Thought（CoT，思维链提示）</strong>，证明只要引导模型写出中间推理步骤，复杂推理得分就能显著跳升。

同年 Kojima 等人发现加一句“Think step-by-step”就能触发零样本思维链，Zhou 等人提出 Least-to-Most 问题分解，Shunyu Yao 等人则提出了把推理和行动结合起来的 <strong>ReAct</strong> 框架。2022 年 11 月 ChatGPT 发布后，提示词工程彻底出圈。到了 2023 年，Self-Consistency、Tree of Thoughts（ToT）与角色提示（Role-prompting）相继成熟，市面上甚至冒出了大批专职 Prompt Engineer 岗位。

放在工程视角下看，PE 的核心杠杆就是系统角色设定（System Prompt）、少样本示例注入、思维链推理引导，以及要求模型按 JSON 或 XML 模板输出。学术界后来复盘过大量思维链实验，发现决定效果的其实是推理结构，比如有没有包含反思、校验与逻辑衔接，单纯堆砌长篇文字反而用处不大。

PE 的天花板也很快暴露了出来。模型手里要是没有企业私域事实或者实时数据，再精妙的话术也挡不住它胡编。不少团队试图靠一条“超长提示词”把所有业务规则硬塞进系统提示里，结果指令之间互相打架，换个模型版本就全盘失效。

当应用从单轮问答走向多轮 Agent 对话时，工程师算了一笔账。人工手写的那几句提示词，在模型每轮实际读入的 Token 里只占很小一角，决定输出好坏的变成了送进窗口的全部信息组合。

### 第二层 CE｜上下文工程，解决让模型看到什么

![图 3｜CE 上下文工程动态窗口构成与四大失效模式诊断](./images/ai-engineering/03.png)

到了 2024 年，随着 RAG（检索增强生成）与长上下文模型普及，工程重心开始外移，并在 <strong>2025 年全面爆发为 Context Engineering（上下文工程）</strong>。原因很直接。在多轮工具调用场景里，每一次推理都会往窗口里塞进新的工具返回值、检索片段和历史对话，怎么打理这个既有限又昂贵的注意力窗口，成了头号难题。

这个词在 2025 年 6 月集中完成了行业定名。先是 2024 年 Liu 等人揭示了长窗口里的 <strong>Lost in the Middle（中间遗忘）</strong> 现象，同年 12 月 Anthropic 发布了经典的 <em>Building effective agents</em> 指南。

到了 2025 年 6 月 12 日，Cognition 的 Walden Yan 在文章里直言上下文工程是构建 Agent 的头号工作；6 月 19 日，Shopify CEO Tobi Lütke 在社交平台表态，比起提示词工程，他更愿意用“Context Engineering”这个词；6 月 25 日，Andrej Karpathy 发帖声援，把它定义为“在下一步推理前，将恰到好处的信息填入上下文窗口的艺术与科学”；两天后 Simon Willison 撰文梳理，彻底把这个概念推向主流。同年 9 月底，Anthropic 发表工程长文 <em>Effective context engineering for AI agents</em>，给出了更严格的工程定义，即在推理期间筛选并维护最小、最高信号 Token 集合的策略。

从 PE 跨到 CE，意味着工程师不再只写静态话术，而是转向动态的信息架构。系统提示、RAG 检索片段、工具定义、对话历史、压缩摘要、外部记忆以及项目规范文件（像 `CLAUDE.md`、`AGENTS.md`），全都是它要统筹的原料。

常用的手段包括混合检索（Hybrid RAG 与 Graph RAG）、重排序（Reranking）、历史对话摘要压缩（Compaction），以及用子 Agent 隔离出干净的独立上下文。核心原则只有一条，<strong>渐进式披露，按需喂给模型信噪比最高的信息</strong>。

如果不做精细控制，一味往窗口里塞东西，立刻会撞上两类典型故障。

第一类故障叫 <strong>Context Rot（上下文腐烂）</strong>。2025 年 Chroma 针对 18 个前沿模型做过系统测试，发现所有模型在上下文窗口远没填满之前，性能就已经开始明显滑坡。Databricks 的实测数据也印证了这一点，很多模型的推理质量在超过约 <strong>32,000 tokens</strong> 后就会迎来衰减拐点。

第二类故障是 Drew Breunig 总结的<strong>上下文污染四分类</strong>，包括 Poisoning（错误信息投毒）、Distraction（无关信息分心）、Confusion（塞入过多工具或规则引发混淆）以及 Clash（新旧信息互相冲突）。这四类问题里，有三种都会因为“塞进更多上下文”而变本加厉。

即便把上下文打理得干干净净，CE 依然有一块管不到的盲区。它只管模型“读到了什么”，管不了模型“输出对不对”，更管不了模型拿到真实终端、数据库和 API 权限之后会不会越权闯祸。要让 Agent 安全干活，必须在模型外头再建一套运行时控制系统。

## 个体智能阶段，给单兵装上驾驭护栏与自检循环

跨过模型智能之后，2026 年上半年的工程焦点全部集中到了单智能体（Individual Intelligence）的改造上。第一步是给它套上疆绳和护栏，第二步是让它学会自己跑完“执行、检验、修正”的循环。

### 第三层 HE｜驾驭工程，解决怎么让单兵安全可靠地干活

![图 4｜HE 驾驭工程六层核心架构与实证杠杆](./images/ai-engineering/04.png)

<strong>Harness Engineering（驾驭工程）</strong> 在 2026 年第一季度集中引爆。“Harness”本意是马具和挽具。工程界借用这个词，意思是给高马力的大模型装上方向盘、刹车片和防滚架，解决模型之外的运行环境构建问题。

几个标志性节点把 HE 推上了行业标准的位置。2026 年 2 月 11 日，OpenAI 发表官方博客 <em>Harness engineering (leveraging Codex in an agent-first world)</em>；3 月 10 日，LangChain 发布 <em>The Anatomy of an Agent Harness</em>；4 月 2 日，Martin Fowler 撰文给出那个著名定义，指出 <strong>Harness 就是智能体里除了大模型本体之外的一切（`Agent = Model + Harness`）</strong>。随后的半年里，Google Developers、Databricks、Snowflake 与 Milvus 陆续发布了各自的企业级 Harness 架构指南。

一套成熟的 Harness 通常包含六层工程结构，涵盖循环层、工具层、上下文层、状态持久化层、外部验证层，以及权限与可观测层。

它给工程团队带来了两个极其实在的好处。一个是<strong>消除模型锁定</strong>。当业务逻辑、校验规则与安全护栏全部写进外部 Harness 代码里，底层大模型就成了可以随时热插拔的发动机。另一个是<strong>用外部确定性校验取代模型自评</strong>。系统不再轻信模型嘴上说的“我改好了”，而是直接调起编译器、Linter、单元测试和规则引擎去验货。

这套做法的工程杠杆有多大，2026 年初的三组实测数据给出了很硬的证明。

第一组数据来自 <strong>OpenAI 的 Codex 百万行代码实验</strong>。2026 年 2 月 OpenAI 披露，组里只有 3 名工程师，靠着 Codex 搭配一套严密的 Harness 体系，在 5 个月内交付了约 <strong>100 万行生产代码</strong>。代码全由 Agent 编写，研发耗时只有传统团队的十分之一左右。

第二组数据来自 <strong>LangChain 的基准测试跃迁</strong>。同样在 2026 年 2 月，LangChain 团队一行模型参数没动，连底层大模型都没换，只重新设计了外围的 Harness，就让自家编程 Agent 在 Terminal Bench 2.0 榜单上的排名从 <strong>前 30 名直接冲进了前 5 名</strong>。

第三组数据来自<strong>普林斯顿大学（Princeton）的量化对比研究</strong>。实验显示，合理的 Harness 配置相比基础设置，能把 Agent 的实际任务解决率直接拉高 <strong>64%</strong>。

不过单靠 HE 还没法彻底解放人力。有了马具和刹车，单次执行确实安全了，可人类工程师还是得坐在驾驶座上当“司机”。Agent 每跑完一步，人就得看一眼结果，再手动敲下一条提示词推着它往前走。

遇到长周期任务，人还是得一直盯着。开发者很自然地想到了下一步，与其由人一遍遍盯着结果发提示，不如把“提示、验证、修正”这个动作本身也写成一段自动化程序。

### 第四层 LE｜循环工程，解决怎么让单兵自主迭代直到达标

![图 5｜LE 循环工程验证器驱动的自主迭代回路](./images/ai-engineering/05.png)

<strong>Loop Engineering（循环工程）</strong> 在 2026 年 6 月迅速窜红。那个月第二周，海外技术社区有一篇帖子在几天内拿下了超过 <strong>650 万次浏览</strong>，核心观点只有一句话，“别再手动提示你的编程 Agent 了，去设计一个替你提示它的循环（Loop）”。

同年 6 月，Google Cloud AI 总监 Addy Osmani 专门撰文厘清了它和上一代的关系。Harness 是底座，Loop 则是架在 Harness 上面的自动化迭代机制。

Anthropic 的工程师也公开分享了内部实战经验。他们把“观察、规划、行动、反思”做成自主循环后，团队代码产出的结构彻底变了，大约 <strong>80% 的代码由 AI 在循环里自主迭代生成</strong>，人类工程师只用把 20% 的精力花在架构设计和最终的 PR 审阅上。

LE 能够跑通，靠的是三根支柱。

第一根支柱是<strong>常驻目标（Standing Objective）</strong>。交互不再是一问一答就结束，系统会给 Agent 下达一个需要持续收敛的终态目标。

第二根支柱是<strong>验证器驱动回路（Verifier-Driven Loop）</strong>。Agent 每跑完一轮，结果必须先过一遍外部确定性验证器，比如跑通测试套件或通过静态检查。一旦没过，系统会自动把结构化的报错堆栈和失败原因回注到上下文里，推着模型进入下一轮定向修复，直到客观验收过关才停下。

第三根支柱是<strong>显式终止与熔断规则（Stop Rules）</strong>。为了防止模型在死胡同里无限打转烧钱，工程上必须设好硬上限，包括最大迭代次数、Token 与费用预算封顶、连续失败阈值，以及触发人工介入的升级条件。

走到 LE 这一步，单个 Agent 已经是个能独立把活干完的强悍单兵了。但新的瓶颈很快又在复杂企业流程里冒了出来。

当一个大任务横跨多个专业领域，既要并行分支，又要多角色交叉审批时，如果还硬塞给同一个单循环 Agent 去干，这个“万能单兵”的上下文很快就会撑爆，职责搅成一团，极易掉进局部最优的坑里。单兵跑通之后，怎么让一群专业单兵配合干活，把行业推向了第五次进化。

## 系统智能与五层协同，用图工程编排多智能体生产系统

当单个 Agent 的循环能力摸到天花板，工程架构的视野就从“打造超级单兵”转向了“设计协作组织”。

### 第五层 GE｜图工程，解决怎么让多个单兵与人协同成系统

![图 6｜GE 图工程多 Agent 协同、动态路由与失败回退拓扑](./images/ai-engineering/06.png)

<strong>Graph Engineering（图工程）</strong> 的工程雏形可以追溯到 LangGraph 等状态图框架的三年实践，并在 <strong>2026 年 7 至 10 月正式升格为系统级工程学科</strong>。

这一阶段的理论与大厂实践合流非常紧凑。2026 年 7 月 22 日，LangChain 发布 <em>3 Years of Graph Engineering with LangGraph</em>，系统复盘了三年生产环境里的图编排经验。8 月 21 日，学术综述 <em>Graph Engineering in the Era of LLM Agents</em> 正式发表，在给出 `Agent = Loop(LLM + Harness)` 公式的同时，将 Graph Engineering 定义为通过任务组织、多智能体配合与运行时状态管理来实现“系统智能”的核心架构。

仅隔一周，8 月 28 日 Google Cloud 官方技术博客发表了 <em>From Prompt to Production</em> 长文，第一次把 PE、CE、HE、LE、GE 五层完整统一到了同一个企业生产视角之下。

GE 在工程上干的核心工作，是把复杂业务显式建模成一张由\*\*节点（Nodes）<strong>和</strong>边（Edges）\*\*组成的状态图。节点可以是某个专职 Agent、某个确定性工具步骤，或者是人工审批卡点；边则定义了条件路由、并行扇出与汇聚，以及异常回退路径。

在 2026 年秋天的多份企业排障指南里，一线架构师反复强调过一个经验。<strong>画图工程最要紧的，往往是提前设计好“失败的下一步”。</strong>

系统必须严格约束跨节点交接（Handoff）的共享状态契约，并依托检查点持久化（Checkpointing）支持断点续跑与幂等恢复，防止某个节点中途崩溃后重跑一遍，在外部系统里闯出重复扣款或重复发单的祸。反过来，如果底下单个 Agent 的 Harness 护栏都没扎牢，就盲目铺开庞大的多 Agent 图，只会把单点错误放大成系统级灾难，甚至让几个 Agent 陷入无限互相踢皮球（Infinite Handoff）的死循环。

### 五层同心架构与线上排障实战（Google Cloud INC-4821 案例）

![图 7｜AI 应用工程五层嵌套架构全景图](./images/ai-engineering/07.png)

把五代工程方法叠在一起看，它们构成了同一套生产系统的<strong>五个同心工程层</strong>。为了看清这五层在真实业务里怎么咬合运转，我们可以直接拆解 Google Cloud 技术博客给出的那个经典生产案例，编号 `INC-4821` 的线上故障根因排查。

假设一家跨国电商平台刚发完 `v1.42.0` 新版本，才过 5 分钟，欧洲区的结账报错率就从平时的 0.4% 暴涨到了 7.8%。运维团队启动生产级 AI 排障系统接手事故，五层工程架构会在同一时间各司其职。

![图 8｜线上故障排查（INC-4821）中的五层协同数据流](./images/ai-engineering/08.png)

1. <strong>最外层 GE（图编排层）当总调度</strong>。系统接到告警后，先按图路由同时拉起“日志排查 Agent”和“版本变更比对 Agent”两条并行分支；等两边证据汇齐，再交接给“修复建议 Agent”。只要方案涉及线上回滚，图里预设的<strong>人工审批卡点</strong>就会拦住流程，等值班工程师点确认；万一某个节点超时或工具挂了，立刻顺着预设的回退边切到降级诊断节点。
2. <strong>往里一层 LE（循环层）盯住单点目标死磕</strong>。在“日志排查 Agent”内部，系统给它挂了一个常驻目标，即找出 7.8% 报错的根因。它会自己反复跑 `查监控指标 → 提假设 → 对比正常与异常实例 → 排除伪假设` 的循环，直到证据链的置信度通过验证器检验，或者触达最大步数上限才停手。
3. <strong>再往里 HE（驾驭层）管住权限与安全底线</strong>。Harness 给排查 Agent 戴上紧箍咒，只开放只读监控 API 权限，严禁直接修改线上配置；所有测试命令都在隔离沙箱里跑，全程留存可回放轨迹；就算进程中途崩了，也能靠持久化状态从断点接着跑，绝不重复触发外部动作。
4. <strong>倒数第二层 CE（上下文层）负责精准喂料</strong>。每一步推理前，CE 只往窗口里塞入时间对齐的异常遥测日志、本次 `v1.42.0` 的变更单，以及历史相似故障的简短摘要，顺手把几万行无关的正常调试日志全部裁掉，防止窗口腐烂。
5. <strong>最内核 PE（提示词层）管好单次问答格式</strong>。在每一次底层模型调用里，PE 明确写清根因分析的推理步骤、证据引用格式，以及最终必须吐出的标准化 JSON 工单结构。

看懂了 `INC-4821` 这个例子，五层之间的关系就彻底清楚了。少掉任何一层，这套自动化排障系统都进不了真实的生产机房。

## 五层全景速查与生产环境排障法则

为了方便在手机屏幕上快速对照，下面把五层架构的核心边界浓缩成一份竖屏速查清单。

- <strong>第一层 PE（提示词工程，2020 至 2023 主导）</strong>｜属<strong>模型智能</strong>。核心解决“怎么跟模型说话”，控制对象是单次指令与少样本示例。人像个撰稿人，工程类比就是<strong>把单次调用需求说清楚</strong>；最大瓶颈是缺外部事实时极易产生幻觉。
- <strong>第二层 CE（上下文工程，2024 至 2025 主导）</strong>｜属<strong>模型智能</strong>。核心解决“让模型看到什么”，控制对象是推理窗口里的全部 Token 组合。人变成了信息架构师，好比<strong>把推理要用的数据与背景按需送入窗口</strong>；最大瓶颈是超长窗口腐烂与信息污染。
- <strong>第三层 HE（驾驭工程，2026 上半年爆发）</strong>｜属<strong>个体智能</strong>。核心解决“怎么让单兵安全可靠地干活”，控制对象是工具、沙箱、权限、状态与日志。人像是盯着单次执行的司机，好比<strong>给系统配齐沙箱、分级权限与外部校验护栏</strong>；瓶颈是还需要人高频盯守触发。
- <strong>第四层 LE（循环工程，2026 年中爆发）</strong>｜属<strong>个体智能</strong>。核心解决“怎么让单兵自主迭代直到达标”，控制对象是常驻目标、外部验证器与熔断停止规则。人升级为定验收标准的架构师，好比<strong>接入确定性验证器让模型持续自动修复直到过关</strong>；瓶颈是面对多角色复杂流程时单兵耦合太重。
- <strong>第五层 GE（图工程，2026 下半年成型）</strong>｜属<strong>系统智能</strong>。核心解决“怎么让多个单兵与人配合运转”，控制对象是多 Agent 节点、条件路由边与共享状态契约。人成为分布式状态图设计者，好比<strong>搭建多节点协作拓扑与异常回退状态机</strong>；前提是底层单兵必须先稳住，否则会放大系统误差。

### 生产环境排障法则，别在提示词层治系统层的病

![图 9｜生产环境故障分层排查矩阵](./images/ai-engineering/09.png)

在实际项目里，工程团队最常踩的一个大坑，就是<strong>病在系统层，药却猛下在提示词层</strong>。明明是知识库检索漏了关键文档（CE 层故障），或者是工具接口权限报错（HE 层故障），开发人员却围着 System Prompt 改来改去，指望靠加几句“请务必仔细核对、严禁出错”来救场。

按五层架构做线上排障，记住三条实战法则能省掉大半弯路。

第一条是<strong>先分清“单兵故障”还是“配合故障”</strong>。只要是单个 Agent 乱调工具、权限越界或者单次会话失控，直接去修 <strong>HE（驾驭层）</strong> 和 <strong>CE（上下文层）</strong>；如果是几个 Agent 交接时丢了状态、重复干活或者路由走偏，再去修 <strong>GE（图编排层）</strong>。

第二条是<strong>先保单兵，再扩状态图</strong>。一套多智能体系统的质量上限，取决于图里最脆弱的那个单兵节点。在单个节点的上下文信噪比和 Harness 护栏还没收敛扎实之前，千万别急着画庞大的多 Agent 协作图。

第三条是<strong>用三阶段灰度平衡自主与可控</strong>。企业把 Agent 放进生产环境，稳妥的路线是按 InfoQ 实战讨论总结的三步走。第一步先跑<strong>影子系统</strong>，让 AI 在后台同步跑分析但绝不执行真实操作，离线对比它和人类专家的策略差距；第二步切入 <strong>Copilot 模式</strong>，由模型生成方案、人工点确认执行；第三步再进入<strong>半自动驾驶</strong>，低风险常规分支全自动跑完，高风险关键节点保留人工审批卡点。

## 超越 GE 的三大前沿趋势与结语

![图 10｜企业级 Agent 三阶段灰度落地路径与超越 GE 的三大前沿](./images/ai-engineering/10.png)

当 PE、CE、HE、LE、GE 五层架构在 2026 年下半年逐渐成为行业共识，更前沿的探索已经往外又迈出了三步。

第一步是 <strong>Agentic Harness Engineering（自进化驾驭工程）</strong>。2026 年 4 月发表的一篇论文 <em>Agentic Harness Engineering</em> 提出了一个很有意思的方向。当外围 Harness 暴露出足够清晰的可观测轨迹与结构化动作空间之后，研发团队可以专门派一个“进化 Agent”去自动检查、修改、测试并优化 Harness 代码本身。工程演进开始从“人类给 Agent 搭运行环境”，走向“Agent 自己帮自己升级运行环境”。

第二步是 <strong>AI 软件工厂与人类注意力瓶颈突破</strong>。OpenAI 在 2026 年 4 月探讨 Symphony 系统时点出了一个新瓶颈。当单兵循环和多智能体编排都成熟以后，卡住产能的变成了<strong>人类工程师的并发监看上限</strong>。一个工程师通常最多同时盯得住三五个并发 Agent 会话，再多就会被上下文切换拖垮。下一代工程工具正在集中攻关全自动任务队列调度与极简人机确认界面，帮人类把注意力省在刀刃上。

第三步是<strong>组织级 AI 治理（AI Governance）</strong>。技术上的 Harness 和 Graph 能保证系统“把事做顺”，但回答不了组织层面的管理问题。比如谁有权定义自主循环的优化目标，哪些业务记忆该留、哪些必须定期忘掉，自主决策出了事故该怎么定责。企业级 AI 往深水区走，最终都会从单纯的工程架构演进，走向涵盖权限、证据留存、变更审计与问责机制的全面系统治理。

回看 2020 到 2026 这六年，从 PE、CE 一路走到 HE、LE 和 GE，串起这五个缩写的是一条非常务实的软件工程路线。<strong>承认大模型是概率引擎，用确定性的工程系统接住它的不确定性，再靠分层抽象释放出规模化的生产力。</strong>

基础模型的智商水位会有大厂继续往上抬，但决定一套 AI 系统只能停在惊艳 Demo 还是能扛住真实生产流量的，始终是模型外头那套扎实的上下文、驾驭护栏、自检循环与协作状态图。

## 参考资料

1. <em>Unleashing the potential of prompt engineering for large language models</em>（2023）
2. <em>Generative to Agentic AI, Survey, Conceptualization, and Challenges</em>（2025）
3. <em>Graph Engineering in the Era of LLM Agents, From Individual Intelligence to System Intelligence</em>（2026.08）
4. OpenAI 官方博客｜<em>Harness engineering, leveraging Codex in an agent-first world</em>（2026.02）
5. LangChain 官方博客｜<em>The Anatomy of an Agent Harness</em>（2026.03）及 <em>3 Years of Graph Engineering with LangGraph</em>（2026.07）
6. Martin Fowler｜<em>Harness engineering for coding agent users</em>（2026.04）
7. Google Cloud 官方技术博客｜<em>From Prompt to Production (Prompt, Context, Loop, Graph, and Harness Engineering)</em>（2026.08）
8. Google Developers Blog｜<em>The Anatomy of Harness Engineering</em>（2026.09）
9. Anthropic 工程指南｜<em>Building effective agents</em>（2024.12）及 <em>Effective context engineering for AI agents</em>（2025.09）
10. Glasp / Chroma &amp; Drew Breunig｜<em>Context Engineering, What It Is and 4 Ways It Fails</em>（2025）
11. InfoQ 专题｜《给 Agent 装上方向盘和刹车，Harness 时代的工程新做法》（2026.08）
12. 钛媒体深度解读｜《从控制模型到控制智能体，Loop Engineering 成为新焦点》（2026.06）

---

[← 开发工具](./ide-to-ade.md) · [写作目录](./README.md) · [Token →](./token.md)
