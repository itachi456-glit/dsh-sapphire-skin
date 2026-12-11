# dsh-skin

## What This Is

dsh-skin 是 DeepSeek Harness（DSH）的皮肤插件，面向桌面端（DSH Tauri / Electron 桌面壳内的官方 Web GUI），同一份客户端包也可在 `dsh web` 下使用。它把官方界面换成一套**以蓝宝石质感为主**的主题：4 套蓝宝石系明暗主题、5 档强调色、3 档圆角，以及晶体刻面气泡 / 卡片 / 键帽、发丝描边、内发光与毛玻璃这类光学质感。视觉方向对齐 DSH 的蓝色形象。

**原创性要求（硬约束）**：功能与视觉语言参考 [Obsidian Prism](https://github.com/RMvdesi/obsidian-prism) 的思路，但配色、主题命名、样式表与全部代码必须自研；仓库内不得出现参考项目的源码、样式表、图片或配色表副本，也不得沿用其产品名与主题名（Obsidian / Prism / Warm Charcoal 等）。

## Core Value

装上之后，DSH 桌面端能在 30 秒内变成一套好看、可读、并且能一键还原官方外观的主题——不破坏宿主、不留残留。

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] 用户可在设置中选择 4 套蓝宝石系主题之一（深海蓝宝 / 午夜钴蓝 / 晨晶蓝 / 冰川雾蓝，2 暗 2 亮）并立即生效
- [ ] 皮肤跟随宿主的亮 / 暗 / 系统偏好，切换明暗时文字始终可读
- [ ] 用户可切换 5 档强调色与 3 档圆角
- [ ] 界面呈现蓝宝石光学质感（晶体刻面消息气泡、文件变更条、Artifact 卡片、石墨键帽、0.5px 发丝描边、内发光与毛玻璃浮层），且可单独关闭退回纯配色
- [ ] 用户的选择跨重启持久化，并可一键还原官方默认外观
- [ ] 停用 / 卸载插件后宿主 UI 完全还原，无残留样式或属性
- [ ] 同一插件在 `desktop` 与 `web` 两个 profile 都能安装运行
- [ ] 主题令牌通过官方令牌目录漂移自检，文字对比度满足 WCAG

### Out of Scope

- 动效层（弹簧动效、流式"墨水"淡入、鼠标跟随折射边框、0fps 休眠）— 用户明确划到 v2，v1 只做静态质感
- 右侧 Prism Dock 式控制面板 — v2；v1 的开关全部放在宿主"设置"里的独立分区
- 壁纸与背景层（图片 / 视频 / 场景、模糊与遮罩滑杆）— v2
- 像素吉祥物、上下文用量瓶、思维链翻译、3D 模型选择器 — 依赖宿主内部数据或超出皮肤范围
- 复用 Obsidian Prism 源码 — 该项目为 GPL-3.0-only 且强制署名，复制代码会传染许可；改为借鉴设计、自研实现
- 独立安装器（.exe / .dmg）、CDP 注入、修改宿主二进制或 asar — DSH 插件机制不需要，且属于高风险宿主改造

## Context

**宿主**：DSH 基于 Cordis 微内核，"一切皆插件"。桌面端主窗口就是官方 DSH Web，插件 Bundle 通过 `dsh.profile.bundles` 组合进 profile。桌面端与 Web 端 profile 相互隔离（`~/.dsh/profiles/desktop` 与 `~/.dsh/profiles/web`），本机已安装 DSH Tauri 桌面版，可直接本地联调。

**插件形态（双面包）**：
- `package.json` 声明 `dsh.bundle.patch` → `cordis.patch.yml`，用 `- insert:` 注册插件行（`{id, name, config, disabled}`）
- `package.json` 声明 `dsh.client`（`inject` / `platform: "web"` / `immediately`）与 `exports["./client"]` → `lib/client.js`
- 客户端 bundle 是 `window.__ModuleLoader__.load({ id, factory: (require) => { ... } })` 形态，由宿主 `dsh-client-modules` 扫描进 `window.__DSH_BOOT__`，经 `/plugins/<id>/client.js?rev=<hash>` 提供，宿主支持客户端 HMR

**官方主题 API**（`@deepseek-ai/dsh-client-ui-theme`，本机已装，可直接读 `lib/types/client/index.d.ts` 与 README）：
- `ctx.theme.register({ id, colorScheme: 'light' | 'dark', tokens })` 注册可选主题，返回 disposer
- `ctx.theme.overrideTokens(source, { '--dsw-alias-xxx': { light, dark } })` 叠加可撤销的令牌覆盖层（同一 source 再次调用会替换整层）
- `ctx.theme.getTheme()` / `setTheme(id)` / `setFontSize(px)` / `exportInspectTokens()`，以及 `theme/change` 事件
- 令牌分三层：`--dsw-alias-*`（语义别名，本机版本共 107 个）、`--dsw-specific-*`（组件级）、静态色板；presenter 依据 `colorScheme` 切换 `body[data-ds-dark-theme]`
- 覆盖层必须同时给出 `light` 与 `dark` 两个值，裸字符串会抛错

**设置 UI**：`ctx.slots.register('settings.section', options, Component)`（slot 契约定义在 `@deepseek-ai/dsh-client-ui-settings`），持久化走 `ctx.configForms`；非 loopback 页面没有宿主持久化，需要本地兜底。

**参考项目 Obsidian Prism v1.0.9**（GPL-3.0）：4 套主题（Obsidian Dark `#09090B`/`#0E0E11`、Warm Charcoal `#10100F`/`#141413`、Daylight Crystal `#E8EEF6`/`#F4F7FB`、Warm Alabaster `#EBE6DC`/`#F6F4EE`）、5 档强调色、3 档圆角、刻面黑曜石表面；工程范式为零运行时依赖 + 按需通道 + 架构门禁测试。

**生态现状**：已有 `dsh-skins`（皮肤中心）、`dsh-skin-switcher`、`dsh-theme-machine`、`dsh-ui-appearance`、`dsh-skin-lab` 等。皮肤中心类工具按 `skin.json`（`id` / `name` / `package` / `accent` / `bodyAttr` / `tagline`，v2 为 `skinManifestVersion: 2`）与 `dsh-client-ui-skin-*` 命名识别皮肤；社区主流做法就是 `ctx.theme.overrideTokens()` 覆写 `--dsw-alias-*`。

## Constraints

- **许可与原创性**：MIT。不得复制 Obsidian Prism 的代码、样式表、图片或配色表原文，只借鉴设计思路；主题命名与色板必须自研；README 需声明"设计灵感来源、非官方、无关联"；仓库需有可自动执行的原创性检查。
- **依赖**：运行期零第三方 npm 依赖；只允许 peer 依赖宿主已提供的包（`@deepseek-ai/cordis`、客户端 UI 包、React）。
- **兼容**：同一份客户端包同时支持 `desktop` 与 `web` profile；不修改宿主文件、不注入 CDP、不起本地端口、不读取用户会话数据。
- **隐私**：不上传任何数据；用户偏好只写宿主设置文档或浏览器本地存储。
- **性能**：样式限定在 `html[data-dsh-skin]` 作用域内；不使用 `:has()` 与高频 DOM 观察；客户端 bundle 设体积预算。
- **分发**：GitHub 仓库 + npm 包。git 安装时 pnpm 默认拦截 `prepare` 构建脚本，因此预构建产物 `lib/` 必须随仓库提交。
- **工作流**：GSD 交互式 + 标准粒度；研究 / 计划校验 / 验收全开；planning 文档入 git。

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| 借鉴设计、自研实现，MIT 许可 | 避免 GPL-3.0 传染与强制署名义务 | — Pending |
| 主题以蓝宝石质感为主，命名与色板自研 | 用户 2026-12-11 明确要求：贴切 DSH 蓝色形象且不可侵权参考项目 | — Pending |
| 仓库内置原创性检查脚本（与参考仓库做相似度比对） | 把"不侵权"从口头承诺变成可执行的门禁 | — Pending |
| 用官方 `ctx.theme.register` / `overrideTokens`，而不是自己往 `:root` 写 CSS 变量 | 官方 API 天然可撤销、随宿主亮暗切换、卸载即还原 | — Pending |
| 包名与仓库名均为 `dsh-skin` | 用户指定 | ⚠️ Revisit：皮肤中心类工具按 `dsh-client-ui-skin-*` 识别，后续可补 `skin.json` 兼容 |
| v1 只做主题配色 + 光学质感 | 用户选择；动效 / Dock / 壁纸进入 v2 | — Pending |
| 预构建产物 `lib/` 随仓库提交 | git 安装时 pnpm 拦截 `prepare`，否则用户装不上 | — Pending |
| 质感层用运行时注入的 `<style data-plugin>`，而不是打包 CSS 管线 | 与社区皮肤一致、零构建依赖、便于按作用域开关与卸载 | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-11 after initialization*
