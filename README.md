# SunnyLiQwQ 的个人博客

基于 **Hexo 8 + Butterfly 5.7** 的静态个人博客，准备发布到 GitHub Pages（`https://<用户名>.github.io`）。

整体视觉是「蓝调 · 光影」：模板自绘了星空镜头大图、三张文章封面和 favicon，主题色、侧栏头像光环、卡片、页脚都取自头像里的蓝紫、天蓝与浅粉。

## 快速开始

需要 Node.js 20 及以上（推荐 22 LTS）。

```bash
npm install          # 安装依赖
npm run server       # 本地预览：http://localhost:4000
npm run build        # 生成静态网站到 public/
npm run clean        # 清理 public/ 与缓存
```

> 项目所有静态资源（FontAwesome 图标、typed.js、medium-zoom、instant.page）都在 `source/vendor/` 里自托管，运行时不需要访问任何第三方 CDN。本地预览也无需翻墙。

## 上线前请改的地方

| 位置 | 当前默认值 | 要改成 |
| --- | --- | --- |
| `_config.yml` → `url` | `https://sunnyliqwq.github.io` | 你的真实 GitHub Pages 地址（用户名为小写） |
| `_config.yml` → `author` | `SunnyLiQwQ` | 想显示的博主名（不改也可以） |
| `_config.butterfly.yml` → `aside.card_author.description`、`card_announcement.content`、`subtitle` | 默认标语 | 你喜欢的简介 / 欢迎语 |
| `_config.butterfly.yml` → `social` | 只有 RSS | 可补充 GitHub、邮箱等 |
| `source/about/index.md` | 默认占位简介 | 你的真实介绍 |
| `source/_posts/` | 3 篇示例文章 | 保留、修改或删除，换成自己的文章 |

> **仓库名必须是 `<用户名>.github.io`**，网站才会发布在根地址 `https://<用户名>.github.io/`。  
> 如果你用的是项目仓库（例如 `blog`），地址会变成 `https://<用户名>.github.io/blog/`，那时需要把 `_config.yml` 的 `url` 改为完整地址，并设置 `root: /blog/`。仓库记得设为 **Public**。

## 日常写作

新建一篇文章：

```bash
npx hexo new post "今天的标题"
# 或者
npm run new -- "今天的标题"
```

会在 `source/_posts/` 生成 `2026-12-26-今天的标题.md`，编辑它即可。也可以直接在 `source/_posts/` 新建 `.md` 文件。

文章头部（Front-matter）示例：

```yaml
---
title: 文章标题
date: 2026-12-26 20:00:00
updated: 2026-12-26 21:00:00
description: 显示在首页卡片和搜索结果中的摘要。
categories:
  - 生活随笔
tags:
  - 记录
  - 日常
cover: /img/covers/default.svg      # 首页卡片封面
top_img: /img/banners/inner.svg     # 文章页顶部大图
comments: false                     # 未开启评论系统时建议 false
---
```

- **封面**：`source/img/covers/` 下有 `hello.svg`、`markdown.svg`、`camera.svg`、`default.svg` 可用；也可以换成自己的图片（放到 `source/img/` 后写 `/img/xxx.jpg`）。
- **分类**：每篇文章建议只放一个 `categories`（列表写法），会自动生成分类页。
- **标签**：`tags` 可写多个，会自动汇总到标签页与侧栏标签云。
- **Markdown 排版示例**：见 `source/_posts/markdown-guide.md`（标题、列表、引用、代码块、表格、提示块等）。
- **图片资源**：`source/img/` 下除头像外，其余均可按需替换或删除。

常用命令：

```bash
npm run clean && npm run build   # 彻底重新生成
npm run server                   # 本地实时预览
```

## 目录结构

```text
blog-main/
├─ .github/workflows/pages.yml    # 推送到 main 后自动构建并部署 GitHub Pages
├─ source/
│  ├─ _posts/                     # 文章（Markdown）
│  ├─ about/index.md              # 关于页（含自带头像卡片）
│  ├─ tags/index.md               # 标签页入口
│  ├─ categories/index.md         # 分类页入口
│  ├─ css/custom.css              # 本站专属视觉样式（可自行调整或清空）
│  ├─ img/
│  │  ├─ avatar.png               # 头像（来自工作区的 Avatar-20261226.png）
│  │  ├─ favicon.png / apple-touch-icon.png
│  │  ├─ banners/                 # 首页 / 内页大图（SVG，自绘）
│  │  └─ covers/                  # 文章封面（SVG，自绘）
│  └─ vendor/                     # 自托管的第三方图标与脚本（含各自 LICENSE）
├─ _config.yml                    # Hexo 站点配置（站点信息、网址、插件）
├─ _config.butterfly.yml          # Butterfly 主题配置（导航、侧栏、配色等）
├─ package.json / package-lock.json
└─ public/                        # 构建产物（已在 .gitignore 中忽略）
```

## 视觉自定义

- **改主题色**：`_config.butterfly.yml` 里 `theme_color`（`main`、`paginator`、`button_hover` 等）。
- **改细节样式**：`source/css/custom.css`，按区块注释组织（设计变量 / 背景 / 导航 / 首页大图 / 卡片 / 侧栏 / 正文 / 标签分类页 / 关于页 / 页脚 / 小屏适配）。想恢复 Butterfly 原貌，把 `_config.butterfly.yml` 的 `inject.head` 中 `/css/custom.css` 那一行删掉即可。
- **换头像**：替换 `source/img/avatar.png`；favicon 位于 `source/img/favicon.png` 和 `apple-touch-icon.png`，可用 Pillow 等工具从新头像重新裁切。
- **换背景图**：替换 `source/img/banners/` 与 `source/img/covers/` 即可（当前为纯手写 SVG 渐变插画，没有任何版权图片）。
- **字体**：默认使用系统字体（Segoe UI / 苹方 / 微软雅黑 / Noto Sans SC），不加载在线字体。也可在 `_config.butterfly.yml` 的 `font` 和 `blog_title_font` 中自定义。

## 已开启 / 未开启的功能

已开启：

- 首页打字机副标题（`subtitle`）
- 站内本地搜索（`hexo-generator-searchdb` + Butterfly `local_search`，点导航放大镜或按 `/`）
- RSS 订阅（`/atom.xml`）
- 浅色 / 深色模式切换（右下角设置按钮里的日/月图标）
- 阅读模式、目录、文章字数和阅读时长、相关推荐、上下篇、版权声明
- 自适应手机端；已生成 `search.xml`、`atom.xml`
- 图片点击放大（medium-zoom）

未开启（等你有需要时再配）：

- **评论**：推荐 [Giscus](https://giscus.app/)（免费、基于 GitHub Discussions、无后端）。公开仓库建好后，按 Giscus 官网获取 `repo`、`repoId`、`categoryId`，填到 `_config.butterfly.yml` 的 `comments.use: giscus` 和 `giscus` 区块即可。
- **访问统计**：不蒜子、Google Analytics、百度统计、Umami 等均保持关闭，当前是零第三方统计的纯静态站点。
- **打赏、分享按钮、PWA、在线音乐**等未开启。

## 部署到 GitHub Pages

已内置工作流 `.github/workflows/pages.yml`：推送到 `main` 分支后自动 `npm ci` → `hexo generate` → 部署到 Pages，无需把 `public/` 或 `node_modules/` 提交进仓库。

1. 新建公开仓库 `<用户名>.github.io`（或把现有仓库改名成它）。
2. 把本目录（`blog-main` 内的全部文件）推送/上传到仓库的 `main` 分支。
3. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**（如果部署时仓库还没有开启 Pages，需要先做这一步，或由部署脚本调用 API 开启）。
4. 等待 Actions 里的 “Deploy Hexo blog to GitHub Pages” 跑完，访问 `https://<用户名>.github.io/`。

若你的 GitHub 默认分支不是 `main`，请把工作流里的 `branches: [main]` 改成对应分支名，或把分支重命名为 `main`。

后续写作流程：在本地写 Markdown → `npm run server` 预览 → `git add . && git commit -m "新文章" && git push` → 几分钟后自动上线。

## 说明与提醒

- 博客里 3 篇文章和「关于」页的文字是为演示版式写的默认内容，请按自己的真实情况修改；`about` 页底部还留了一条提示，替换完可删除那行 `{% note ... %}`。
- 示例文章标注了 `comments: false`，避免在评论未配置时出现空的评论区；以后启用 Giscus 后，可以删掉这行或改成 `true`。
- 当前默认地址与文中出现的 `sunnyliqwq.github.io` 是按昵称推测的占位地址，正式部署前请按真实用户名修改 `_config.yml` 的 `url`。
- 需要 Node.js ≥ 20；工作流使用 Node 22。
- 第三方组件：Hexo（MIT）、Butterfly（Apache-2.0）、FontAwesome Free（见 `source/vendor/fontawesome/LICENSE.txt`）、typed.js（MIT）、medium-zoom（MIT）、instant.page（MIT）。本项目的自绘 SVG、CSS 与文字内容可随你自由修改使用。
