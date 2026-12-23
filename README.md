# 极星Pointers 个人产品官方网站

本仓库是极星Pointers 的个人产品官方网站 <https://www.pointers-box.cc.cd/> 的源代码。网站负责汇总发布全部产品（Pointers-BOX、甘露解析、甘露影视、ChiefDownloadOfficer、Pointers-Tools）的最新版本、下载渠道与版本更新日志。

## 站点内容

- **首页 / 动态**：站点动态与公告
- **博客**：各产品发布文章与官方公告（分类：每个产品一个分类 + 「官方」）
- **产品**：顶部导航「产品」直达《官方产品文档》——全部产品的最新版本、下载渠道与完整版本更新日志，文内导航可精确跳转
- **项目**：全部产品项目介绍
- **关于**：关于极星Pointers 与联系方式

## 技术栈

- Astro 静态站点，构建产物为纯静态文件
- Svelte 5 交互组件 + Tailwind CSS
- 站内搜索由 Pagefind 在构建期生成索引

## 本地运行

环境要求：Node.js ≥ 22、pnpm 11

```bash
pnpm install
pnpm dev      # 开发预览，默认 http://localhost:4321
pnpm build    # 构建到 dist/
pnpm preview  # 预览构建产物
```

## 内容维护

- **文章**：`src/content/posts/*.md`，`pinned: true` 置顶；也可用 `pnpm new-post` 创建
- **产品总目录**：`src/content/posts/official-product-doc.md`（发版后在此更新最新版本/下载/日志）
- **动态**：`src/content/dynamic/*.md`；也可用 `pnpm new-dynamic` 创建
- **项目**：`src/content/projects/*.md`
- **站点配置**：`src/config/` 下按页面拆分——站点信息 `siteConfig.ts`、导航 `navBarConfig.ts`、侧边栏 `sidebarConfig.ts`、壁纸 `backgroundWallpaper.ts`、音乐 `musicConfig.ts`
- **图片与静态资源**：`public/`

## 部署

`pnpm build` 生成 `dist/` 纯静态目录，推送到仓库后由托管平台自动构建部署（CI 依赖仓内 `pnpm-lock.yaml` 走 pnpm，勿删）。

## 相关链接

- 官网：https://www.pointers-box.cc.cd
- GitHub：https://github.com/PointersMZX
- 社区 QQ 群：https://qm.qq.com/q/DGf5XI9jgW

## 版权

Copyright © 2026 极星Pointers All Rights Reserved
