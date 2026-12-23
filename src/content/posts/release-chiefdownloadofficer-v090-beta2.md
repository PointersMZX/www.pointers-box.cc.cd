---
title: "发布 Chief Download Officer v0.9.0-Beta.2"
published: 2026-12-24
category: "ChiefDownloadOfficer"
tags:
  - A
comment: false
description: "Chief Download Officer v0.9.0-Beta.2 正式发布"
draft: false
---

Chief Download Officer v0.9.0-beta.2

【新增】
- Windows 7 x64 版：适用于 Windows 7 SP1，专用工具链构建
- Android 版：arm64-v8a / armeabi-v7a / x86_64 / universal 四个安装包；手机版与桌面版同一套下载引擎，两端下载列表同步
- 「只下载字幕」一键下载
- Edge 浏览器附加组件支持
- MCP 服务器支持视频下载（download_video）
- 帮助问答扩充

【改进】
- 内核升级至 0.6.1 版本线（2026-12-20），0.6.0 / 0.6.1 版本线的新能力一并带来：
  - 种子：文件优先级、分享限额、可编辑的 tracker 列表
  - 下载镜像：逐字节验证是同一文件后才启用
  - 站点规则：User-Agent、请求头、连接数、代理
  - 预览面板、统计、迷你模式
  - 把下载发送到手机或另一台电脑（配对双向证明，配对码不在网络明文传输）
  - 视频边下载边预览；直播流录制与保留
  - 链接抓取支持整文件夹（FTP、网页服务器、Google Drive、Hugging Face、GitHub releases）
  - HLS / DASH 多片段并行下载
  - aria2 兼容 RPC 接口
  - Windows 7 版随附专用助手工具
- 「关于」窗口只保留「主页」链接，描述文案只介绍应用本身
- 菜单栏恢复为 Chief Download Officer 自有结构：Tasks / File / Downloads / View / Updates / About，「检查更新」与「关于」各自独立成顶栏菜单

【修复】
- 打开「下载完成」弹窗时的冻结
- 站点有 bot 校验时视频下载失败
- 回退旧版本后下载列表丢失
- 已完成的种子重复下载已删除的文件
- 「不用代理」时不直连
- Android 8 / 9 上应用无法启动
- 安全加固：
  - P2P 封禁表解析不再漏条目（描述含冒号/连字符的条目、分卷 .gz 列表）
  - 删除下载的文件进回收站，回收站不收的予以保留
  - 页面 URL 不能再让程序探测本机内网
  - 截断的文件名不会再变成空名或 Windows 设备名
  - aria2 RPC 接口：令牌防暴破、默认只响应本机、网页与扩展无法自选保存目录

## 本版下载

- GitHub：<https://github.com/PointersMZX/chiefdownloadofficer/releases>
- 网盘：<https://share.feijipan.com/s/dZgSXz6t>
