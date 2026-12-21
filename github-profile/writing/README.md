[← 孙启明的 GitHub 主页](https://github.com/VenusAs)

# 拾级日记

做 AI 产品时，我常从一个小问题开始。三套知识库都能答对同样的题，选哪套？模型能读完几万字，为什么连一个单词里的字母都数不准？

这里收录了我在微信公众号「拾级日记」发表的文章。点击标题可直接在 GitHub 阅读，也可以打开微信原文。

## 01　实践与复盘

[**全程零报错却把事办错，如何搭一套能管住 Agent 的评测体系？**](./agent-evaluation.md)<br>
一份昨天的经营简报，图表和结论都齐了，取数日期却填成了今天。怎么让评测把这类错误找出来？<br>
<sub>2026.12.20 · <a href="https://mp.weixin.qq.com/s/Y3_DNUcz5JPgkKqhRUI_YA">微信原文 ↗</a></sub>

[**由三种部署方式切入，谈谈 RAG 的来路与归宿**](./rag.md)<br>
同一批资料、同样 20 道题，三个方案的成绩打成平手。接下来该看部署、业务接入，还是日后的维护？<br>
<sub>2026.12.10 · <a href="https://mp.weixin.qq.com/s/naQkNNrh-M1amsX5sO-dvg">微信原文 ↗</a></sub>

[**从写作到交互页面，六组测试记录里的模型选择**](./model-selection.md)<br>
一张交互页面得了满分，打开却是黑屏。除了分数和耗时，我还想知道，改几次才能真正交付？<br>
<sub>2026.12.08 · <a href="https://mp.weixin.qq.com/s/f5yWSLddLRleB58DHevkOQ">微信原文 ↗</a></sub>

[**拿游戏显卡试水LoRA训练，把Qwen3-4B训成废话文学模型**](./lora.md)<br>
一张游戏显卡，700 条样本，训练用了 2 分 23 秒。再问一次冰箱里的剩饭能不能吃，回答从 792 字缩到了 36 字。<br>
<sub>2026.12.06 · <a href="https://mp.weixin.qq.com/s/LcL0gPzGs6jUNEOjiBibsw">微信原文 ↗</a></sub>

## 02　开发工具与工程方法

[**从 IDE 到 ADE，开发工具四十年的重心转移**](./ide-to-ade.md)<br>
两个 Agent 在同一个目录里同时改代码，会发生什么？从工作区隔离说起，看看开发工具怎样支持并行任务。<br>
<sub>2026.12.06 · <a href="https://mp.weixin.qq.com/s/O9Bk6QwZLbZhhqC67cCMGQ">微信原文 ↗</a></sub>

[**看懂 AI 应用从 PE 到 GE 的五次工程进化**](./ai-engineering.md)<br>
电商平台刚发布新版本，结账报错率就突然上升。以这次假想故障为例，看看多个 Agent 怎么分工、排查和复核。<br>
<sub>2026.12.01 · <a href="https://mp.weixin.qq.com/s/wx72KqCMc-Z4vTxLwAtEBg">微信原文 ↗</a></sub>

## 03　大模型是怎么炼成的

第 1 篇 · [**能读几万字的 AI，为什么数不清“strawberry”里有几个 r？**](./token.md)<br>
人看到的是十个字母，模型收到的却可能只有几个编号。把单词拆开，数 r 的难度就变了。<br>
<sub>2026.11.30 · <a href="https://mp.weixin.qq.com/s/RBDxTgI_xq_ZIcSVzlksBw">微信原文 ↗</a></sub>

第 2 篇 · [**文字全被切成编号，Transformer怎么就看懂一整段话了？**](./transformer.md)<br>
“吃了一个苹果”和“买了一部苹果”里的苹果有什么区别？顺着注意力的计算过程，看上下文怎样改变词义。<br>
<sub>2026.11.30 · <a href="https://mp.weixin.qq.com/s/nSn2SiuNpsyPXiRljfEYgA">微信原文 ↗</a></sub>

第 3 篇 · [**大模型的预训练，怎么只靠“文字接龙”就学会了写代码和推理？**](./pretraining.md)<br>
把“牛顿看到苹果从树上掉下来”遮住一半，模型猜错了怎么办？跟着一次预测，看看训练信号从哪里来。<br>
<sub>2026.11.30 · <a href="https://mp.weixin.qq.com/s/hB1lE0qRSFVq0wgdG2MNeA">微信原文 ↗</a></sub>

第 4 篇 · [**RLHF怎么教大模型“懂分寸”，又为什么让它染上“讨好型人格”？**](./rlhf.md)<br>
两段回答摆在面前，哪一段更让人满意？一个看似简单的选择，可能让模型学会迎合。<br>
<sub>2026.11.30 · <a href="https://mp.weixin.qq.com/s/cWmYxw07NwRS9GqyRXc3uw">微信原文 ↗</a></sub>

第 5 篇 · [**为什么AI宁可瞎编也不说“不知道”？看懂大模型“幻觉”与三次进化**](./hallucination.md)<br>
模型缺资料、推理出错、算错数，分别该怎么办？把检索、推理和工具调用放在一起看。<br>
<sub>2026.11.30 · <a href="https://mp.weixin.qq.com/s/IoWytU1Wt0Wexvx0Jlq4Zw">微信原文 ↗</a></sub>

---

[返回 GitHub 主页](https://github.com/VenusAs) · [个人网站 ↗](https://venusas.github.io/)
