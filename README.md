# 个人展示网站 · Personal Portfolio

基于 **Astro + TypeScript + 原生 CSS** 的中英双语静态个人主页。当前首页采用黑色 **Design World** 全屏 WebGL 场景，包含可旋转的玻璃立方体与色散折射背景大字；下方保留个人简介、精选项目、关于我和联系方式，配套 GitHub 中英双版 Profile 模板及 GitHub Pages 部署工作流。

> **当前是可运行的预览版本。** 已填写孙启明 / Venus、AI Builder | AI Product Manager、GitHub `VenusAs` 与公开邮箱。精选作品已接入 Seed Studio。个人简介与经历仍为预览内容。资料完善前保持 `src/data/profile.ts` 中的 `isDemo` 为 `true`。

## 本地运行

需要 Node.js 20 或更新版本。

```bash
npm install
npm run dev
```

- 中文：`http://localhost:4321/`
- English：`http://localhost:4321/en/`

```bash
npm run check   # Astro 与 TypeScript 检查
npm run build   # 输出静态站点到 dist/
npm run preview # 预览生产构建
npm test        # 双语、WebGL、拖拽交互、降级、响应式及可访问性测试
```

测试优先使用本机已有的无头 Chromium。其他环境可运行 `npx playwright install chromium`，或通过 `CHROME_BIN=/path/to/chromium npm test` 指定浏览器。WebGL 测试需要能够访问下文列出的外部字体、Three.js 与模型地址。

## Seed Studio 项目案例

[中文案例](https://venusas.github.io/projects/seed-studio/) · [English](https://venusas.github.io/en/projects/seed-studio/) · [GitHub](https://github.com/VenusAs/PM-dataset-engine)

首页仅展示提供了演示链接或源码链接的项目。其余草稿继续保存在 `src/data/profile.ts` 中。

案例页使用静态组件 `src/components/SeedStudioCase.astro` 和浏览器交互脚本 `src/scripts/seed-studio.ts`。公开样本来自 Seed Studio 仓库中的 `examples/logistics.json`，精简保存在 `src/data/seed-logistics.json`。用户可以审阅、替换、按缺口选择备用回答并下载 CSV。刷新后恢复原始状态，无需访问私人数据库或模型服务。

运行 `npm test -- tests/seed-studio.spec.ts` 可以检查双语页面、手机适配和导出数据。

## 首页 Design World

- 首屏在 `src/components/DesignWorldHero.astro` 中以**内联 CSS 和 JS** 实现，生产构建仍输出静态 `index.html`。
- 字体使用 Google Fonts Poppins（300–800）；Three.js r169 通过页面中的 `importmap` 从 jsDelivr 加载。
- 玻璃模型直接从提示指定的 CloudFront GLB URL 加载，**不下载到仓库，也不使用本地替代模型**。加载失败或 30 秒超时后回退至 `RoundedBoxGeometry(1, 1, 1, 8, 0.12)`。
- 自定义玻璃 Shader 使用前后表面双通道、半浮点渲染目标和 16 次采样色散；大字由 2D Canvas 绘制并作为 WebGL 背景纹理。
- 支持拖拽旋转与惯性、空闲漂移、左右箭头/键盘旋转、圆点状态及响应式控制布局。
- 首屏导航、标语和 CTA 按 Design World 设计保留；个人资料与联系信息位于下方，语言切换位于页脚。

## 目录

```text
src/
├── components/
│   ├── Arrow.astro           # 图标
│   ├── DesignWorldHero.astro # WebGL 玻璃立方体首屏（内联 CSS / JS）
│   └── PortfolioPage.astro   # 共用的单页结构
├── data/profile.ts           # 所有中英文个人资料、项目和预览模式开关
├── layouts/BaseLayout.astro  # HTML、SEO、导航、语言切换及页脚
├── pages/
│   ├── index.astro           # 中文首页
│   └── en/index.astro        # 完整英文首页
└── styles/global.css         # 设计变量与响应式样式
public/
├── favicon.svg
└── images/                   # 示例项目封面，可直接替换
.github/workflows/deploy.yml  # GitHub Pages 自动部署
github-profile/               # 中英语 Profile README 模板
collaboration/                # Codex 视觉任务及反重力文案任务书
tests/                        # Playwright 浏览器检查
style-previews/               # 风格挑选阶段的静态概念稿
```

## 补充个人资料

1. 在 `src/data/profile.ts` 分别编辑 `zh` 与 `en`，结构完全一致。
2. 个人头像、Logo 或真实项目封面放入 `public/images/`，更新对应路径。
3. 当 `demoUrl` 和 `sourceUrl` 均为空时，项目保持草稿状态。
4. `contact.links` 只有写入真实 `href` 才会成为可点击链接。
5. 修改姓名后可同步调整 `BaseLayout.astro` 中的字母标记和 `public/favicon.svg`。
6. 资料与文案确认后，将 `isDemo` 改为 `false`。预览模式会显示示例提示，并设置 `noindex, nofollow`，避免以未完成状态被索引。

视觉细化任务：`collaboration/codex-visual-brief.md`。
中英文文案整理：`collaboration/copywriting-brief.md`。最终文案需要根据用户真实资料确认，不能直接发布占位内容。

## GitHub Pages 部署

默认方案是账号主站：仓库名 `VenusAs.github.io`，分支 `main`。

1. 将项目代码推送到该仓库（推送前应再次确认公开范围）。
2. 在仓库 **Settings → Pages → Build and deployment** 中，将 Source 设为 **GitHub Actions**。
3. 推送 `main` 或手动触发 `Deploy site to GitHub Pages` 工作流。
4. 网站默认发布至 `https://VenusAs.github.io/`。
5. 如使用自定义域名，将工作流中的 `SITE_URL` 改为你的域名，并在 Pages 设置中绑定域名。

当前站点的语言路由是 `/` 和 `/en/`。若改用项目子路径仓库，需要同时配置 Astro 的 `BASE_PATH` 和 Pages 的 `SITE_URL`，不能仅修改其中一个。

## GitHub Profile

在 GitHub 创建与用户名完全相同的公开仓库 `VenusAs/VenusAs`：

- `github-profile/README.md` 是中文主页，复制到该仓库的 `README.md`。
- `github-profile/README.en.md` 是完整英文版，复制到该仓库的 `README.en.md`。
- 中文首页顶部链接可直接切换至英文版。

**发布前必须替换所有占位字段和链接。** 继续采用极简文字结构，不添加未经用户认可的统计卡片或个人成就。

## 发布目标与预览限制

- 网站：`https://VenusAs.github.io/`，由 GitHub Pages 的 `main` 分支工作流发布。
- GitHub Profile：`https://github.com/VenusAs/VenusAs`，包含中文主页和英文版本。
- 当前个人简介和经历尚未补齐，网站继续显示预览提示并使用 `noindex, nofollow`。链接可以直接访问；正式开放搜索收录前，应先完善资料并将 `isDemo` 设为 `false`。
- 发布操作应使用已授权的 GitHub 账号，并在推送前检查目标仓库及现有内容。
