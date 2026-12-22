# 孙启明 · Venus

[中文主页](https://venusas.github.io/) · [English](https://venusas.github.io/en/) · [拾级日记](https://venusas.github.io/writing/) · [GitHub](https://github.com/VenusAs)

这是我的中英双语个人网站。用 Astro、TypeScript 和原生 CSS 构建，静态发布到 GitHub Pages。

## 主页怎么逛

打开主页会先看到独立封面，左上角和 Venus 字标旁是与 GitHub 主页相同的金星。可以拖动 Venus 玻璃立方体，也可以直接点击「进入主页」或按回车，打开[关于页](https://venusas.github.io/#about)。窗口和产品决策图会依次展开，开启系统的「减少动态效果」后会直接显示内容。点击左上角 VenusAs 回到封面。

全站初次访问时跟随系统的浅色或深色设置。点击页头的太阳或月亮按钮切换外观，偏好保存在当前浏览器中，切换语言、打开笔记或进入工作台时沿用。

栏目和案例的直达链接会跳过封面。桌面版使用左侧导航，手机将五个入口横排在顶部。切换栏目时网址会同步更新，复制链接、刷新、后退和切换语言都能回到相应的内容。

| 栏目 | 内容 |
| --- | --- |
| [关于](https://venusas.github.io/#about) | 个人介绍和产品决策图。从用户需求、业务目标和技术边界出发，展示问题定义、需求优先级和验收标准。悬停或用 Tab 选中一行查看效果，点击进入对应产品 |
| [产品](https://venusas.github.io/#work) | [Seed Studio](https://venusas.github.io/#seed)、[Biu-Work](https://venusas.github.io/#biu) 和 [映物 Studio](https://venusas.github.io/#yingwu) 分别呈现用户遇到的问题、我的产品思考与实际效果，附交互演示及源码 |
| [项目](https://venusas.github.io/#lab) | 来自[企业知识库](https://venusas.github.io/#knowledge)、[拾级客服](https://venusas.github.io/#support)和 [FactoryGuard](https://venusas.github.io/#guard) 的三道选择题。选择后可以看到项目采用的判断和依据 |
| [笔记](https://venusas.github.io/#writing) | 四篇精选文章、[全部文章](https://venusas.github.io/writing/)和[英文导读](https://venusas.github.io/en/writing/)，正文保留中文，目录页提供 [RSS 订阅](https://venusas.github.io/rss.xml) |
| [联系](https://venusas.github.io/#contact) | 邮箱、电话、GitHub 和微信公众号「拾级日记」 |

按名称切换产品案例，或打开列表对照阅读。项目和笔记还可以点击相邻卡片或底部分页切换。三个栏目都支持方向键、触摸滑动和列表视图。按 `Ctrl K`、`⌘ K` 或 `/` 打开站内搜索，用上下方向键选择、回车打开。点窗口右上角可以放大展示区，按 `Esc` 返回。搜索和项目答题都在本地完成。

[Seed Studio 的物流客服工作台](https://venusas.github.io/projects/seed-studio/#demo)可以逐条审阅样本、改判、按场景补齐和导出 CSV。Biu-Work 和映物 Studio 使用公开录屏制作分步演示，可放大截图、用方向键翻页。关闭 JavaScript 时会顺序展示各栏目，并保留产品演示链接和项目解说。

## 本地运行

建议使用与部署工作流相同的 Node.js 22 及 npm。

```sh
npm ci
npm run dev
```

开发服务器默认在 `http://localhost:4321/`。发布前可以执行以下检查。

```sh
npm run check
npm run build
npm test
npm run preview
```

Playwright 测试使用 Chromium。尚未安装时运行 `npx playwright install chromium`，也可设置 `CHROME_BIN` 指向本机 Chromium。测试覆盖系统主题、手动切换与偏好保留、栏目与案例直达、浏览历史、语言切换、键盘搜索、触屏滑动、项目答题、3D 与静态封面、分步演示、Seed Studio 操作和 CSV、文章与配图、RSS 和窄屏布局。真实模型测试需要能访问 CloudFront。

## 更新内容

| 文件 | 用途 |
| --- | --- |
| `src/data/profile.ts` | 姓名、职位、简介、联系方式、中英文界面文案和预览开关 |
| `src/data/showcase.ts` | 五个栏目、展示窗和搜索的双语文案 |
| `src/data/labs.ts` | 项目问题、选项、解说、源码及对应的参考资料 |
| `src/data/projects.ts` | 三款产品的中英文说明、源代码链接、演示地址和分步字幕 |
| `public/images/projects/` | 取自公开演示的静态帧，按产品及步骤编号 |
| `src/data/seed-logistics.json` | [Seed Studio 的公开物流样本](https://github.com/VenusAs/PM-dataset-engine/blob/main/examples/logistics.json) |
| `scripts/wechat-profile/articles.json` | 已发表文章的标题、日期、微信链接、分组和首页精选顺序 |
| `github-profile/writing/` | [GitHub 文章目录](https://github.com/VenusAs/VenusAs/tree/main/writing)里的 Markdown 正文与配图 |
| `src/data/writing.ts` | 英文导读与标签 |
| `src/components/PortfolioPage.astro`、`src/components/Showcase.astro` | 展示窗、导航和三组内容卡片 |
| `src/scripts/workspace.ts`、`src/scripts/find.ts` | 链接、触屏、键盘操作和本地搜索 |
| `src/styles/workspace.css`、`src/styles/collections.css`、`src/styles/products.css` | 展示窗、卡片、产品案例及窄屏适配 |
| `src/components/ThemeHead.astro`、`src/components/ThemeToggle.astro` | 首屏主题、偏好同步和切换按钮。各模块使用 CSS `light-dark()` 指定两种配色 |
| `src/components/DesignWorldHero.astro`、`src/styles/cover.css`、`src/scripts/glass.ts` | 独立封面、加载策略和 Three.js 渲染 |
| `src/components/Overview.astro`、`src/styles/overview.css` | 关于页、产品决策图和案例入口 |

文章目录和正文使用本地文件构建。更新时让文章清单里的 `slug` 对应 `github-profile/writing/<slug>.md`，把插图放在 `github-profile/writing/images/<slug>/`。如有新的英文导读，可在 `src/data/writing.ts` 补充。首页根据 `featured` 选择文章，目录和 RSS 取自全部清单。仅修改 GitHub 个人资料仓库不会触发这个网站的部署。

构建时，`astro.config.mjs` 去除文章原有的 GitHub 导航、署名与翻页栏，交给阅读页统一呈现。Astro 将插图转成 WebP。网站不需要连接微信后台、数据库或模型服务。

## 资源和发布

Poppins 和 Three.js 随站点分发，许可文件位于 `public/licenses/`。首页按需加载 3D 模块，保持从原 CloudFront 地址读取 GLB。网络失败时用圆角立方体，浏览器无法运行 WebGL 时显示静态画面。离开首屏会暂停连续渲染。

推送到 `VenusAs/VenusAs.github.io` 的 `main` 分支会触发 [GitHub Pages 工作流](.github/workflows/deploy.yml)，只上传构建出的 `dist/`。默认域名为 `https://venusas.github.io`，可用 `SITE_URL` 与 `BASE_PATH` 调整。正式站点使用 `isDemo = false`，向搜索引擎提供规范网址、语言信息、`robots.txt` 与[网站地图](https://venusas.github.io/sitemap-index.xml)。
