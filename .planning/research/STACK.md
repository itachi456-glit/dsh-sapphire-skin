# Stack Research

**Domain:** DSH（DeepSeek Harness）客户端皮肤插件 / 主题系统
**Researched:** 2026-12-11
**Confidence:** HIGH（宿主 API 来自本机已安装的官方包源码与类型定义）

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| DeepSeek Harness 宿主 | `0.2.0-rc.2`（本机 `@deepseek-ai/dsh-client-ui-theme` 版本） | 插件宿主 | 皮肤必须跑在官方 Web GUI 上；桌面端与 Web 端共用同一套客户端插件机制 |
| Cordis 客户端上下文 | `~4.0.4`（peer） | 依赖注入 / 生命周期 / effect 回收 | 宿主要求；所有副作用登记到 `ctx.effect` 才能在停用时自动回收 |
| `ctx.theme`（`@deepseek-ai/dsh-client-ui-theme`） | 随宿主 | 注册主题、叠加令牌覆盖层 | 官方扩展点：`register()` / `overrideTokens()` 都返回 disposer，卸载即还原 |
| `--dsw-*` CSS 自定义属性 | 随宿主 | 颜色、排版、阴影、滚动条的唯一权威来源 | 官方明文规定"令牌样式表是颜色值的唯一权威来源"，皮肤只能覆写别名层 |
| 客户端 bundle（`window.__ModuleLoader__.load`） | — | 浏览器半边入口 | 宿主 `dsh-client-modules` 只认这个形态，经 `/plugins/<id>/client.js?rev=` 提供 |
| 原生 CSS + DOM API | — | 光学质感层 | 无需构建期 CSS 管线；运行时注入 `<style data-plugin>`，与社区皮肤一致 |
| React 18（peer，宿主提供） | `^18.2.0` | 设置面板组件 | `settings.section` 等 slot 渲染的是 React 组件 |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `node:test` + `node:assert` | Node ≥ 22 内置 | 门禁测试（令牌覆盖、双值完整性、对比度、卸载无残留） | 从 Phase 1 起就用，零依赖 |
| `node:fs` / `node:path` | 内置 | 构建与自检脚本 | 打包、令牌目录比对 |
| 浏览器 `localStorage` | — | 非 loopback 页面的偏好兜底 | 仅在宿主设置不可用时启用 |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| `dsh plugin --profile desktop add link:D:/skins` | 本地 link 安装联调 | 本机已装 DSH Tauri 桌面版，`desktop` profile 已初始化；桌面版只认它自带的 `dsh` 命令 |
| `dsh plugin --profile web add link:D:/skins` | Web 端回归 | 与桌面端共用同一份 `lib/client.js` |
| 零依赖 Node 冒烟脚本 | 在 Node 里跑一遍 bundle 工厂 | 抓语法 / 导出错误，避免每次重启宿主 |
| 可选：`esbuild` / `tsdown`（仅开发期） | 若源码拆分过多时的打包 | v1 建议手写单文件 ESM + 运行时注入 CSS，暂不引入 |

## Installation

```bash
# 本地联调（推荐，link 安装不需要 allowBuilds）
dsh plugin --profile desktop add link:D:/skins

# 用户安装（GitHub；首次会提示把包名加入 profile 的 pnpm-workspace.yaml allowBuilds）
dsh plugin --profile desktop add github:itachi456-glit/dsh-skin

# 用户安装（npm）
dsh plugin --profile desktop add dsh-skin
```

开发期只需要 Node ≥ 22 与本机的 DSH；运行期零第三方依赖。

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| `ctx.theme.register` + `overrideTokens` | 直接往 `:root` / `body` 写 CSS 变量 | 只有在官方 API 覆盖不到的组件级令牌（`--dsw-specific-*`）上才补写，且必须限定作用域并自行实现撤销 |
| 手写单文件客户端 bundle | `tsdown` / `esbuild` 打包多文件源码 | 源码超过约 1500 行或需要 TS 类型检查时再引入；打包产物仍提交进仓库 |
| 运行时注入 `<style data-plugin>` | 打包期 CSS 文件 + 静态资源路由 | 需要大量图片/字体资源时；v1 纯 CSS 字符串更简单 |
| `settings.section` 独立设置页 | `settings.general.item` 单行开关 | 只有一两个开关时用单行；本项目有主题/强调色/圆角/质感多组选项，用独立页 |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| 运行期第三方 npm 依赖 | 皮肤随宿主加载，依赖会被打进 profile；增加体积与供应链风险 | 纯原生 Web API + 宿主 peer 包 |
| 复制 Obsidian Prism 的 `style.css` / JS | GPL-3.0-only + 强制署名，复制即传染 | 借鉴配色与质感语言，自行实现 |
| 修改宿主文件、asar、CDP 注入 | DSH 插件机制不需要；属于高风险宿主改造 | 官方 slot / theme / settings 扩展点 |
| `:has()`、全局 `*` 重置、高频 `MutationObserver` | 宿主是高频 DOM 变更的聊天界面，会拖垮渲染 | 作用域限定的类选择器 + 属性选择器 |
| 给 `#root` 加 `position` / `z-index` | 制造层叠上下文陷阱，设置弹窗会被压住 | 质感层只用 `html[data-dsh-skin]` 下的后代选择器 |
| CSS-in-JS 运行时库 | 体积与首帧成本 | 静态 CSS 字符串 |

## Stack Patterns by Variant

**如果只做纯配色皮肤：**
- 只用 `ctx.theme.register()` / `overrideTokens()`，不注入任何 CSS
- 零 DOM 写入，卸载零残留

**如果要做质感层（本项目 v1）：**
- 额外注入一张 `<style data-plugin="dsh-skin">`，所有规则以 `html[data-dsh-skin="<id>"]` 为前缀
- 质感开关关闭时移除样式表，只保留令牌层

**如果要兼容皮肤中心（v2 候选）：**
- 追加 `skin.json`（`id` / `name` / `package` / `accent` / `bodyAttr` / `tagline`，v2 加 `skinManifestVersion: 2`）
- 包名保持 `dsh-skin`（用户指定），通过 `skin.json` 让皮肤中心识别

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| `@deepseek-ai/dsh-client-ui-theme@0.2.0-rc.2` | `@deepseek-ai/cordis@~4.0.4`、React 18 | 本机实测组合；`dsh.client.platform` 必须为 `"web"` |
| 桌面端 profile `desktop` | 同一份客户端 bundle | 桌面端只认自带 `dsh` 命令；npm 装的 `dsh` 会被拒绝操作 `desktop` profile |
| git 安装 | pnpm `allowBuilds` | 若包带 `prepare` 构建脚本，需把 pnpm 打印的 key 加进 profile 的 `pnpm-workspace.yaml`；因此仓库直接提交 `lib/` |

## Sources

- 本机 `~/.dsh/profiles/node_modules/@deepseek-ai/dsh-client-ui-theme/`（`lib/types/client/index.d.ts`、`README.zh.md`、`lib/client.js`）— 主题 API 与 107 个别名令牌清单（HIGH）
- 本机 `@deepseek-ai/dsh-client-ui-slots/README.zh.md`、`@deepseek-ai/dsh-client-ui-settings`（含 `lib/types/client/contract/slots.d.ts`）— slot 与设置契约（HIGH）
- 《DeepSeek Harness 插件开发指南》第 3 章（profile / bundle / patch）与第 10 章（客户端插件、dsh.client、bundle 加载链）— 打包与加载机制（MEDIUM，社区文档）
- DeepSeek Harness 官方文档「插件索引」— 索引格式、`engines.dsh`、git/npm 安装语义（HIGH）
- 社区皮肤实践：`dsh-theme-machine`、`dsh-ui-appearance`、`dsh-skin-lab`、`dsh-skins`、`dsh-qq-skin` 的公开说明 — `overrideTokens` 约 50 个别名令牌、令牌浏览器、皮肤中心 `skin.json` 协议（MEDIUM）

---
*Stack research for: DSH 客户端皮肤插件*
*Researched: 2026-12-11*
