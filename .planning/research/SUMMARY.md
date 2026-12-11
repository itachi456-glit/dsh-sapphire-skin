# Project Research Summary

**Project:** dsh-skin
**Domain:** DSH（DeepSeek Harness）客户端皮肤插件
**Researched:** 2026-12-11
**Confidence:** HIGH（宿主契约来自本机官方包源码；生态实践为 MEDIUM）

## Executive Summary

dsh-skin 是一个"双面包"客户端插件：宿主半只负责让插件行成立，浏览器半通过官方 `ctx.theme` 注册主题、叠加令牌覆盖层，并注入一张作用域限定的质感样式表。DSH 已经把主题做成了正式扩展点——`ctx.theme.register()` / `overrideTokens()` 都返回 disposer，覆盖层必须同时给出明暗两个值，官方 presenter 负责把快照应用到文档。这意味着皮肤不需要、也不应该自己管理明暗状态或硬压宿主样式。

推荐路径是"令牌优先、质感其次、设置兜底"：4 套主题只定义少量种子色，其余 100 多个 `--dsw-alias-*` 令牌由纯函数派生；质感层只写材质、不写颜色，自动继承所有主题与强调色；所有副作用登记到 `ctx.effect`，保证停用即还原。工程上沿用参考项目的纪律（零运行时依赖、单一真相源、门禁测试），但代码全部自研、MIT 许可，不复制 GPL-3.0 的 Obsidian Prism。

最大风险有三：明暗双值遗漏导致不可读、宿主升级导致令牌漂移、与其他皮肤插件互相污染。三者都有明确对策——双值与对比度门禁、`exportInspectTokens()` 漂移自检 + fail-soft、覆盖层 source 命名空间 + 冲突提示。

## Key Findings

### Recommended Stack

零运行时依赖：Node ≥ 22（开发）+ 宿主提供的 Cordis / 客户端 UI 包 / React 18（peer）。浏览器半是手写的 `window.__ModuleLoader__.load` 单文件 bundle，CSS 以字符串形式运行时注入 `<style data-plugin>`。开发期用 `dsh plugin --profile desktop add link:D:/skins` 本地联调；分发走 GitHub + npm，仓库必须提交预构建 `lib/`（pnpm 会拦截 `prepare`）。

**Core technologies:**
- `ctx.theme`（`@deepseek-ai/dsh-client-ui-theme`）：注册主题与可撤销覆盖层 — 官方扩展点，卸载即还原
- `--dsw-alias-*` 令牌（107 个）：颜色权威来源 — 皮肤只覆写别名层
- 客户端 bundle + `dsh.client` manifest：浏览器半入口 — 宿主唯一认可的加载形态
- `ctx.slots` + `ctx.configForms`：设置页与持久化 — 不自建 UI 外壳、不自建存储
- `node:test`：门禁测试 — 零依赖即可守住质量

### Expected Features

**Must have (table stakes):**
- 4 套主题一键切换 + 跟随宿主明暗 — 没有就只是"改色"
- 设置页 + 跨重启持久化 + 一键还原官方 — 可用性底线
- 停用 / 卸载无残留 — 不破坏宿主
- 中英文界面 — 用户构成决定

**Should have (competitive):**
- 刻面黑曜石质感（气泡 / 卡片 / 键帽）+ 发丝描边 + 毛玻璃 — 社区皮肤多为换色 + 背景图，质感是差异点
- 5 档强调色、3 档圆角 — 低成本高感知
- 质感层可单独关闭 — 性能兜底与审美差异
- 令牌漂移自检 + 对比度门禁 — 长期可维护

**Defer (v2+):**
- 动效层、右侧 Prism Dock、壁纸背景、吉祥物 — 用户已明确划出 v1

### Architecture Approach

单包双面：宿主半最小化，浏览器半内部分为 tokens（纯数据 + 派生）、surface（只写材质的 CSS）、settings（React 设置页）、runtime（作用域标记、effect 账本、偏好存储）、compat（漂移自检）五块。质感层全部以 `html[data-dsh-skin="<id>"]` 为前缀，颜色只读 CSS 变量；主题切换走官方 presenter，插件不碰 `body` 的明暗状态。

**Major components:**
1. 主题令牌层 — 注册 4 套主题、叠加强调色 / 圆角覆盖层、响应 `theme/change`
2. 质感层 — 作用域化 `<style>`，可整体开关
3. 设置面板 — `settings.section` 独立页，遥控令牌层
4. 偏好存储 — `ctx.configForms` 优先，`localStorage` 兜底
5. 自检与门禁 — 令牌漂移、双值完整性、对比度、卸载无残留、体积预算

### Critical Pitfalls

1. **令牌只给单值** — 切到另一明暗模式即不可读；用双值强制 + 对比度门禁
2. **令牌组覆盖不全** — 代码块 / diff / 滚动条 / 阴影掉队；用覆盖清单测试
3. **与其他皮肤互相污染** — 覆盖层按注册顺序叠加；用包名 source + 冲突提示，不写全局 `!important`
4. **卸载残留** — 副作用不进 `ctx.effect`；用 apply→dispose 冒烟测试守门
5. **宿主升级令牌漂移** — `exportInspectTokens()` 自检 + fail-soft 降级
6. **git 安装被 pnpm 拦截 / profile 隔离** — 提交预构建 `lib/`，文档写清 `--profile desktop`

## Implications for Roadmap

### Phase 1: 宿主契约探针与骨架
**Rationale:** 客户端 bundle 形态、`require` 外部模块、React 组件注册、主题 API 是否如预期，都必须先在真实宿主上验证，否则后面所有设计都建在假设上。
**Delivers:** 可 `link:` 安装的最小双面包插件 + Node 冒烟脚本 + 探针结论
**Addresses:** 卸载无残留、profile 隔离、安装链路
**Avoids:** 契约假设错误、git 安装被拦截、残留

### Phase 2: 主题引擎
**Rationale:** 核心价值所在；必须在质感层之前把 4 套主题与明暗双值做扎实。
**Delivers:** 4 套主题注册与切换、令牌派生算法、明暗双值、跟随宿主
**Uses:** `ctx.theme.register` / `overrideTokens`、`exportInspectTokens`
**Implements:** tokens 组件
**Avoids:** 单值不可读、令牌组覆盖不全、首帧闪烁

### Phase 3: 光学质感层
**Rationale:** 差异化能力，但必须建立在稳定的令牌层之上，且只写材质。
**Delivers:** 刻面气泡 / 卡片 / 键帽、发丝描边、毛玻璃浮层、作用域与开关
**Implements:** surface 组件
**Avoids:** 层叠上下文陷阱、颜色写死、对比度塌陷

### Phase 4: 设置面板与持久化
**Rationale:** 让前两阶段的能力可被普通用户使用。
**Delivers:** `settings.section` 设置页、强调色 / 圆角 / 质感开关、一键还原、双通道持久化、中英文
**Implements:** settings + runtime 组件
**Avoids:** 远程页面无持久化、强制接管无还原

### Phase 5: 兼容与共存
**Rationale:** 皮肤是长期装在用户机器上的东西，宿主升级与插件共存是必然场景。
**Delivers:** 令牌漂移自检与 fail-soft、皮肤冲突检测与提示、desktop/web 双端回归、宿主版本兼容矩阵
**Avoids:** 令牌漂移、插件互相污染、首帧闪烁

### Phase 6: 质量门禁与测试
**Rationale:** 参考项目的工程纪律；把前面所有"避免"变成自动化断言。
**Delivers:** 双值完整性、覆盖清单、WCAG 对比度、卸载无残留、幂等、零依赖、体积预算等门禁 + CI
**Avoids:** 回归与"看起来完成"

### Phase 7: 文档与发布
**Rationale:** 皮肤的价值在于别人能装上。
**Delivers:** 中英 README、截图、安装命令（GitHub / npm / link）、版本锚点、CHANGELOG、许可证与免责声明、发布流程
**Avoids:** 安装被拦截、profile 混淆、许可污染

### Phase Ordering Rationale

- 探针在最前：客户端 bundle 与主题 API 的真实形态决定架构，越晚发现代价越大。
- 令牌先于质感：质感层只消费令牌，令牌不稳则质感返工。
- 设置面板排在质感之后：面板只是遥控器，等能力齐了再接，避免反复改 UI。
- 兼容与门禁在功能之后、发布之前：先把功能做对，再用自动化守住。
- 文档与发布最后：安装链路要基于最终形态验证一次。

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 1:** 客户端 bundle 内 `require` 宿主模块与 React 的真实解析方式；`immediately` 的首帧时序；桌面端与 Web 端加载差异
- **Phase 3:** 官方圆角 / 阴影 / 菜单模糊令牌的确切名称与可覆盖范围；宿主 DOM 结构中气泡、文件变更条、Artifact 卡片的稳定选择器
- **Phase 5:** 官方令牌目录在不同宿主版本间的差异；社区皮肤冲突标记的实际写法

Phases with standard patterns (skip research-phase):
- **Phase 2:** 主题 API 已有完整类型定义与 README
- **Phase 4:** slot 与 configForms 契约清晰，社区有大量同类实现
- **Phase 6:** `node:test` 门禁是通用范式
- **Phase 7:** 发布流程与 DSH 索引格式已有官方文档

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | 宿主包在本机可读，类型与 README 完整 |
| Features | HIGH | 参考项目功能清单 + 社区皮肤横向对比 |
| Architecture | HIGH | 加载链与扩展点有官方文档与真实包佐证 |
| Pitfalls | MEDIUM | 契约类为 HIGH；共存与性能类来自社区经验，需在实现中验证 |

**Overall confidence:** HIGH

### Gaps to Address

- **客户端 bundle 内的模块解析：** 官方 bundle 由 tsdown 打包，外部依赖如何 `require`（React、slots、theme）需在 Phase 1 实测。
- **官方圆角与材质令牌：** 是否存在可覆盖的圆角 / 阴影 / 模糊令牌，若无则需在质感层自建变量。
- **宿主 DOM 选择器稳定性：** 刻面气泡等组件选择器需实测，宿主改版时要能降级。
- **持久化命名空间：** `ctx.configForms` 的 entryId 与 schema 形态需在 Phase 4 前确认。
- **皮肤中心兼容：** 包名 `dsh-skin` 与 `dsh-client-ui-skin-*` 惯例不符，是否补 `skin.json` 留到 v1.x 决定。

## Sources

### Primary (HIGH confidence)
- 本机 `~/.dsh/profiles/node_modules/@deepseek-ai/dsh-client-ui-theme`（类型定义、README、`lib/client.js`）— 主题 API、107 个别名令牌
- 本机 `@deepseek-ai/dsh-client-ui-slots`、`@deepseek-ai/dsh-client-ui-settings` — slot 与设置契约
- DeepSeek Harness 官方文档「插件索引」— 索引格式、安装语义、`engines.dsh`

### Secondary (MEDIUM confidence)
- 《DeepSeek Harness 插件开发指南》— profile / bundle / patch / 客户端插件 / HMR / allowBuilds
- 社区皮肤插件说明（dsh-skins、dsh-skin-switcher、dsh-theme-machine、dsh-ui-appearance、dsh-skin-lab、dsh-qq-skin、dsh-skin-dark-gold）— 皮肤协议、overrideTokens 用法、对比度兜底

### Tertiary (LOW confidence)
- 社区目录站对桌面端 profile 与安装方式的描述 — 需在 Phase 1 实测确认

---
*Research completed: 2026-12-11*
*Ready for roadmap: yes*
