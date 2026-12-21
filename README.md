# 孙启明 · Venus

[中文主页](https://venusas.github.io/) · [English](https://venusas.github.io/en/) · [拾级日记](https://venusas.github.io/writing/) · [GitHub](https://github.com/VenusAs)

这是我的中英双语个人网站。用 Astro、TypeScript 和原生 CSS 构建，静态发布到 GitHub Pages。

## 站点内容

- 首页沿用 [GitHub 主页](https://github.com/VenusAs)的 Venus 字标与玻璃立方体。支持拖动、左右方向键、三种视角和暂停。减少动态效果的系统偏好会关闭自动旋转。
- [Seed Studio](https://venusas.github.io/projects/seed-studio/#demo) 的物流客服案例可以逐条审阅样本、改判、按场景补齐和导出 CSV。只使用公开样本，操作留在浏览器里。
- [Biu-Work](https://github.com/VenusAs/Biu-Work#demo) 和 [映物 Studio](https://github.com/VenusAs/yingwu-product-studio/blob/main/media/demo.gif) 用各自仓库里的操作录屏做分步演示。可放大截图、用方向键翻页、按 Esc 返回。关闭 JavaScript 时链接直接打开 GitHub 演示。
- [文章目录](https://venusas.github.io/writing/)与[英文导读](https://venusas.github.io/en/writing/)均链接到中文全文。文章页提供章节跳转、配图放大、相邻文章和微信、GitHub 原文入口。也可以[订阅 RSS](https://venusas.github.io/rss.xml)。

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

Playwright 测试使用 Chromium。尚未安装时运行 `npx playwright install chromium`，也可设置 `CHROME_BIN` 指向本机 Chromium。测试覆盖中英导航、首屏 3D 与降级、分步演示、Seed Studio 操作和 CSV、文章与配图、RSS、键盘和窄屏布局。真实模型测试需要能访问 CloudFront。

## 更新内容

| 文件 | 用途 |
| --- | --- |
| `src/data/profile.ts` | 姓名、职位、简介、联系方式、中英文界面文案和预览开关 |
| `src/data/projects.ts` | 三个项目的中英文说明、源代码链接、演示地址和分步字幕 |
| `public/images/projects/` | 取自公开演示的静态帧，按项目及步骤编号 |
| `src/data/seed-logistics.json` | [Seed Studio 的公开物流样本](https://github.com/VenusAs/PM-dataset-engine/blob/main/examples/logistics.json) |
| `scripts/wechat-profile/articles.json` | 已发表文章的标题、日期、微信链接、分组和首页精选顺序 |
| `github-profile/writing/` | [GitHub 文章目录](https://github.com/VenusAs/VenusAs/tree/main/writing)里的 Markdown 正文与配图 |
| `src/data/writing.ts` | 英文导读与标签 |
| `src/components/DesignWorldHero.astro`、`src/scripts/glass.ts` | 首屏、加载策略和 Three.js 渲染 |

文章目录和正文使用本地文件构建。更新时让文章清单里的 `slug` 对应 `github-profile/writing/<slug>.md`，把插图放在 `github-profile/writing/images/<slug>/`。如有新的英文导读，可在 `src/data/writing.ts` 补充。首页根据 `featured` 选择文章，目录和 RSS 取自全部清单。仅修改 GitHub 个人资料仓库不会触发这个网站的部署。

构建时，`astro.config.mjs` 去除文章原有的 GitHub 导航、署名与翻页栏，交给阅读页统一呈现。Astro 将插图转成 WebP。网站不需要连接微信后台、数据库或模型服务。

## 资源和发布

Poppins 和 Three.js 随站点分发，许可文件位于 `public/licenses/`。首页按需加载 3D 模块，保持从原 CloudFront 地址读取 GLB。网络失败时用圆角立方体，浏览器无法运行 WebGL 时显示静态画面。离开首屏会暂停连续渲染。

推送到 `VenusAs/VenusAs.github.io` 的 `main` 分支会触发 [GitHub Pages 工作流](.github/workflows/deploy.yml)，只上传构建出的 `dist/`。默认域名为 `https://venusas.github.io`，可用 `SITE_URL` 与 `BASE_PATH` 调整。正式站点使用 `isDemo = false`，向搜索引擎提供规范网址、语言信息、`robots.txt` 与[网站地图](https://venusas.github.io/sitemap-index.xml)。
