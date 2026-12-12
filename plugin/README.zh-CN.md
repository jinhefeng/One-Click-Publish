# One-Click Publish 插件

**语言 / Language:** 中文 | [English](README.md)

完成一次 Cloudflare 账户连接后，One-Click Publish 只需一次点击即可将当前 Obsidian Markdown 笔记发布为可分享的网站。插件可以携带链接笔记、上传引用的本地资源、复制发布链接，并在更新笔记时保持原链接不变。

## 手动安装

从[最新 Release](https://github.com/jinhefeng/One-Click-Publish/releases/latest)下载 `manifest.json` 和 `main.js`，将两个文件直接放入：

```text
.obsidian/plugins/one-click-publish/
```

然后在**设置 → 社区插件**中启用 **One-Click Publish**。

## 使用插件

1. 打开**设置 → 社区插件 → One-Click Publish**，进入 **One-Click Publish Setting** 页面。
2. 在桌面版可选填 **Worker 名称**。例如填写 `notes` 可使用 `notes.<账户子域名>.workers.dev`。然后点击**部署到我的 Cloudflare**并完成一次授权。
3. 可选：在**自定义域名**中填写同一 Cloudflare 账户内的一个根域名或子域名，然后点击**绑定域名**。
4. 打开 Markdown 笔记，从命令面板或笔记右键菜单选择 **One-Click Publish**。
5. 如需携带链接笔记，调整**引用页面深度**。

当前笔记是分享根页面。One-Click Publish 支持 WikiLink、相对链接、图片、Callout、代码块、表格、任务列表和引用的本地资源；外部 URL 和资源保持原样。

**Cloudflare 连接**显示 Worker 状态和可用操作。语言、引用页面深度和渲染器位于**偏好设置**。调试模式和日志位于**诊断**。

部署完成后，插件会保存 Worker 地址、可选的自定义域名和受限的 Publish Token。插件不会创建或要求 R2，普通设置页也不会要求填写服务地址或 Token。自定义域名必须属于当前连接的 Cloudflare 账户，Worker 地址仍会保留为备用地址。设置页和发布流程会比较线上 Worker 与插件版本；只有在已保存的 Worker 需要刷新时才显示“更新 Cloudflare Worker”，历史版本或无法确认版本的 Worker 必须先更新后再发布。

**Worker 名称**留空时优先使用 `publish-note`。也可填写 1–63 个小写英文字母、数字或连字符，首尾须为字母或数字。名称仅用于首次部署。重新连接和更新时沿用已有地址。

Cloudflare 主连接和自定义域名状态相互独立。点击**解绑**只会移除自定义域名绑定，并将发布切回 Worker 地址，不会取消 Worker 或 Publish Token。若远程删除成功但 Vault 无法保存本地状态，设置页会保留可恢复标记，并提供**恢复自定义域名状态**操作。**取消连接**仍然是单独的本地连接操作。

## 已发布笔记

点击左侧工具栏的**已发布笔记**图标、**设置 → One-Click Publish** 介绍区里的**已发布笔记**按钮，或在命令面板运行 **One-Click Publish: Published notes**。弹窗会列出当前 Worker 上仍在发布的根笔记。你可以打开链接，也可以选择**取消发布**，核对笔记和链接后确认。公开副本会移除，Vault 中的 Markdown 笔记会保留。Worker 确认移除后，插件会清除对应笔记的发布属性，重新发布时会生成新链接。

已有个人 Worker 的用户请先在桌面版设置中选择 **更新 Cloudflare Worker**，再将更新后的插件设置同步到其他设备。

完整用户指南请参阅[仓库 README](../README.zh-CN.md)；开发和发布说明请参阅[贡献指南](../CONTRIBUTING.zh-CN.md)。
