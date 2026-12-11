# Architecture Research

**Domain:** DSH 客户端皮肤插件（双面包插件 + 主题令牌层 + 作用域化质感层）
**Researched:** 2026-12-11
**Confidence:** HIGH（宿主加载链与 API 来自官方包类型定义与社区开发指南）

## Standard Architecture

### System Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                    DSH 宿主（Node 半 / profile）                   │
│  dsh.profile.bundles → cordis.patch.yml 行 → Loader 加载插件      │
├──────────────────────────────────────────────────────────────────┤
│  dsh-skin 宿主半 lib/index.js（几乎为空：只为让这一行存在）        │
├──────────────────────────────────────────────────────────────────┤
│        dsh-client-modules 扫描 dsh.client → window.__DSH_BOOT__   │
│        /plugins/dsh-skin/client.js?rev=<hash>（支持 HMR）         │
├──────────────────────────────────────────────────────────────────┤
│                 浏览器半 lib/client.js（apply(ctx)）               │
│  ┌───────────────┐ ┌───────────────┐ ┌─────────────────────────┐  │
│  │  theme 层     │ │  surface 层   │ │  settings 层            │  │
│  │ register /    │ │ <style> 注入  │ │ settings.section +      │  │
│  │ overrideTokens│ │ 作用域属性标记│ │ configForms 持久化      │  │
│  └───────┬───────┘ └───────┬───────┘ └────────────┬────────────┘  │
│          └─────────────────┴──────────────────────┘               │
│                    全部副作用登记到 ctx.effect                     │
├──────────────────────────────────────────────────────────────────┤
│        官方 presenter（ui-layout）应用快照 → body[data-ds-dark-theme] │
└──────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| `package.json` | 声明 bundle patch、client 入口、peer 依赖、`files` | `dsh.bundle.patch` + `dsh.client` + `exports["./client"]` |
| `cordis.patch.yml` | 注册插件行（`id` / `name` / `config`） | 单行 `insert`，`id` 全局唯一 |
| `lib/index.js`（宿主半） | 让插件行成立；可选做首帧底色注入 | 空 `apply()` 起步 |
| `lib/client.js`（浏览器半） | `window.__ModuleLoader__.load({ id, factory })`，导出 `apply` / `inject` | 单文件 ESM 工厂 |
| 主题注册表 | 4 套主题的令牌表与 `colorScheme` | 纯数据模块 |
| 令牌派生器 | 从基础色板派生别名令牌（背景层、描边、文字、按钮、状态） | 纯函数，便于测试 |
| 质感层 | 表面材质（刻面、描边、阴影、模糊），只消费令牌 | CSS 字符串 + `<style data-plugin>` |
| 作用域标记 | `html[data-dsh-skin="<id>"]` | 属性写入 / 移除走 effect |
| 设置面板 | 主题 / 强调色 / 圆角 / 质感开关 / 还原 | React 组件注册到 `settings.section` |
| 偏好存储 | 读写用户选择 | `ctx.configForms` + localStorage 兜底 |
| 自检模块 | 令牌漂移、对比度、双值完整性 | 纯函数 + `node:test` |
| i18n | 中英文案 | 词典 + locale 变化时重注册 |

## Recommended Project Structure

```
dsh-skin/
├── package.json                  # dsh.bundle.patch + dsh.client + exports["./client"]
├── cordis.patch.yml              # 插件行
├── lib/
│   ├── index.js                  # 宿主半（最小）
│   └── client.js                 # 浏览器半（预构建产物，随仓库提交）
├── src/                          # 可读源码（lib/ 由 scripts/build.mjs 生成，勿手改）
│   ├── tokens/                   # 4 套主题的令牌表 + 派生算法
│   ├── surface/                  # 质感层 CSS 片段
│   ├── settings/                 # 设置面板组件与文案
│   ├── runtime/                  # 作用域标记、effect 账本、偏好存储
│   └── compat/                   # 令牌漂移自检、宿主能力探测
├── scripts/
│   ├── build.mjs                 # 零依赖构建 src/ → lib/client.js
│   ├── smoke-factory.mjs         # Node 里跑一遍 bundle 工厂
│   └── verify-tokens.mjs         # 令牌漂移自检
├── test/                         # node:test 门禁
├── assets/                       # logo 与截图
├── docs/                         # 双语 README、架构说明
├── .planning/                    # GSD 规划文档
└── README.md / LICENSE / CHANGELOG.md
```

### Structure Rationale

- **`lib/` 与 `src/` 分离：** 仓库必须提交预构建产物（git 安装时 pnpm 拦截 `prepare`），但源码要可读可审。
- **`tokens/` 独立：** 主题是纯数据，是最容易出错也最值得测试的部分。
- **`surface/` 只写材质：** 保证 4 套主题与 5 档强调色自动继承质感，避免颜色散落在 CSS 里。
- **`compat/` 单列：** 宿主升级是皮肤最大的长期风险，自检逻辑必须可单独运行。

## Architectural Patterns

### Pattern 1: 可撤销覆盖层（Override Layer）

**What:** 不直接改宿主状态，而是通过官方 API 叠加一层"覆盖"，并持有 disposer。
**When to use:** 所有对宿主外观的修改。
**Trade-offs:** 优点是卸载即还原、可与其他插件共存；缺点是只能覆盖官方暴露的令牌，组件级样式仍需作用域 CSS。

**Example:**
```js
// 主题：注册为可选主题（跟随宿主明暗切换）
const disposeTheme = ctx.theme.register({
  id: 'dsh-skin-obsidian',
  colorScheme: 'dark',
  tokens: { '--dsw-alias-bg-base': '#0E0E11', /* ... */ },
})

// 强调色：叠加覆盖层，source 用包名，重复调用会替换整层
const disposeAccent = ctx.theme.overrideTokens('dsh-skin', {
  '--dsw-alias-brand-primary': { light: '#2563EB', dark: '#60A5FA' },
})

ctx.effect(() => { disposeTheme(); disposeAccent() })
```

### Pattern 2: 作用域化质感层（Scoped Surface Layer）

**What:** 质感 CSS 全部以 `html[data-dsh-skin="<id>"]` 为前缀，样式表由插件持有。
**When to use:** 令牌覆盖不到的结构性样式（刻面边框、材质渐变、键帽）。
**Trade-offs:** 优点是不污染宿主与其他插件；缺点是选择器要跟着宿主 DOM 结构走，宿主改版时需要兼容层。

**Example:**
```js
const style = document.createElement('style')
style.setAttribute('data-plugin', 'dsh-skin')
style.textContent = SURFACE_CSS // 所有规则以 html[data-dsh-skin] 开头
document.head.append(style)
document.documentElement.setAttribute('data-dsh-skin', 'obsidian')
ctx.effect(() => { style.remove(); document.documentElement.removeAttribute('data-dsh-skin') })
```

### Pattern 3: 令牌派生而非硬编码（Derive, Don't Hardcode）

**What:** 每套主题只定义少量"种子"（画布、侧栏、表面、文字、强调色），其余 100 多个别名令牌由纯函数派生。
**When to use:** 任何要覆盖多个别名令牌的主题。
**Trade-offs:** 优点是改一个种子全局协调、可批量做对比度校验；缺点是派生规则要写对，且要能对单个令牌做例外覆盖。

### Pattern 4: 能力探测 + Fail-Soft

**What:** 启动时用 `ctx.theme.exportInspectTokens()` 与内置清单比对，缺失的令牌跳过、未知令牌忽略并告警。
**When to use:** 依赖宿主版本的一切逻辑。
**Trade-offs:** 优点是宿主升级不会让皮肤整体崩掉；缺点是需要维护"已知令牌清单"。

## Data Flow

### 主题切换流程

```
[用户在设置页选择主题]
    ↓
[settings 组件] → 写入偏好（configForms / localStorage）
    ↓
[runtime] → ctx.theme.setTheme('dsh-skin-obsidian')  或  overrideTokens('dsh-skin', 表)
    ↓
[官方 presenter] 应用快照 → body[data-ds-dark-theme] + 内联 CSS 变量
    ↓
[质感层] 读取 html[data-dsh-skin] 作用域，颜色全部来自 var(--dsw-alias-*)
    ↓
[theme/change 事件] → 设置页刷新当前选中态
```

### 状态管理

```
[偏好存储（宿主设置文档 / localStorage）]
    ↓ 读取
[运行时状态：themeId / accentId / cornerId / surfaceOn]
    ↓ 订阅
[设置面板组件] ←→ [切换动作] → [重新应用令牌层 + 替换覆盖层]
```

### Key Data Flows

1. **启动恢复：** 客户端 bundle 加载 → 读取偏好 → 注册主题 → 应用覆盖层 → 注入质感层 → 注册设置页。
2. **宿主明暗切换：** 官方 `theme/change` → 覆盖层按当前模式取值 → 质感层无需改动（只消费变量）。
3. **停用 / 卸载：** Cordis 回收 fiber → `ctx.effect` 逆序执行 → 取消注册主题、移除覆盖层、移除样式表与属性、注销设置页。

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0–1k 用户 | 单包单文件客户端 bundle 足够；无需按需通道 |
| 1k–100k 用户 | 关注宿主版本碎片化：维护兼容矩阵与令牌漂移清单；考虑按主题拆包 |
| 100k+ 用户 | 引入按需通道（质感层 / 设置面板 / 自检各自延迟加载），控制首帧体积 |

### Scaling Priorities

1. **First bottleneck:** 宿主版本与令牌漂移 → 用自检 + fail-soft + 兼容矩阵解决。
2. **Second bottleneck:** 客户端 bundle 体积与首帧时间 → 拆按需通道、压缩 CSS 字符串。

## Anti-Patterns

### Anti-Pattern 1: 全局 `!important` 覆盖

**What people do:** 用 `!important` 把宿主样式逐条压掉。
**Why it's wrong:** 与其他插件互相污染，宿主升级即失效，无法干净卸载。
**Do this instead:** 令牌覆盖 + 作用域限定选择器。

### Anti-Pattern 2: 在插件里自己管理明暗状态

**What people do:** 监听 `prefers-color-scheme` 自己切 class。
**Why it's wrong:** 与宿主"外观"设置打架，用户切系统主题时出现两套状态。
**Do this instead:** 读 `ctx.theme.getTheme()` 与 `theme/change` 事件，明暗一律交给官方。

### Anti-Pattern 3: 副作用不进 effect

**What people do:** 直接 `document.head.append(style)`、`addEventListener` 后不清理。
**Why it's wrong:** 停用插件后样式与监听残留，用户只能重启。
**Do this instead:** 一切写入包进 `ctx.effect(() => cleanup)`。

### Anti-Pattern 4: 颜色写死在 CSS 里

**What people do:** 质感层直接写 `#0E0E11`。
**Why it's wrong:** 换主题 / 换强调色时质感层不跟随，出现撞色。
**Do this instead:** 质感层只用 `var(--dsw-alias-*)`。

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| `ctx.theme` | `register` / `overrideTokens` / `getTheme` / `setTheme` / `exportInspectTokens` | 覆盖层必须 `{light, dark}` 双值；重复 id 注册会抛错 |
| `ctx.slots` | `register('settings.section', { id, order, label }, Component)` | locale 变化时需用新文案重新注册 |
| `ctx.configForms` | `get(entryId)` 读写宿主持久化 | 非 loopback 页面不可用，需要本地兜底 |
| 客户端 HMR | 宿主 re-hash 后通知前端刷新 | 开发期可用，但要确认样式表与属性不重复叠加 |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| tokens ↔ surface | surface 只读 CSS 变量 | 禁止 surface 引入颜色字面量 |
| runtime ↔ settings | 运行时状态 + 切换动作 | 设置面板不直接碰 DOM 样式 |
| runtime ↔ compat | 启动时自检结果 | 自检失败只降级告警，不阻断加载 |

## Sources

- 本机 `@deepseek-ai/dsh-client-ui-theme` 类型与 README — 主题服务契约
- 本机 `@deepseek-ai/dsh-client-ui-slots` / `dsh-client-ui-settings` — slot 与设置契约
- 《DeepSeek Harness 插件开发指南》第 3、10、12 章 — bundle / client / HMR
- 社区皮肤实现说明（dsh-qq-skin、dsh-skin-dark-gold、dsh-theme-machine、dsh-ui-appearance）— 双面包与运行时注入 CSS 的既有范式
- Obsidian Prism `.github/ARCHITECTURE.md` — 零依赖、SSOT、门禁测试等可借鉴的工程纪律（仅借鉴，不复制代码）

---
*Architecture research for: DSH 客户端皮肤插件*
*Researched: 2026-12-11*
