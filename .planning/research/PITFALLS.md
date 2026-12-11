# Pitfalls Research

**Domain:** DSH 客户端皮肤插件
**Researched:** 2026-12-11
**Confidence:** MEDIUM-HIGH（宿主契约为 HIGH；社区踩坑经验为 MEDIUM）

## Critical Pitfalls

### Pitfall 1: 令牌只给单值，切到另一明暗模式后不可读

**What goes wrong:**
皮肤在暗色下好看，用户切到亮色后文字与背景撞色、按钮隐形。

**Why it happens:**
开发者只在当前模式下调试；官方 `overrideTokens` 的值必须是 `{ light, dark }`，传裸字符串会直接抛错，但"两个值写一样"不会报错，只会静默不可读。

**How to avoid:**
- 令牌表强制双值，测试里断言每个覆盖令牌都含 `light` 与 `dark` 且两者不同（除非该令牌语义上与明暗无关）。
- 门禁测试对每套主题 × 每个模式跑对比度检查（正文 ≥ 4.5:1，大字 ≥ 3:1）。

**Warning signs:**
切一次宿主"外观"就发现界面局部"消失"；设置页里主题预览与实际不符。

**Phase to address:**
Phase 2（主题引擎）+ Phase 6（门禁）

---

### Pitfall 2: 只覆盖别名层，组件级与静态色阶没跟上

**What goes wrong:**
背景、按钮换色了，但代码块、差异视图、滚动条、阴影、选区仍然突兀，整体像"半套皮肤"。

**Why it happens:**
`--dsw-alias-*` 有 107 个，开发者只挑了十几个显眼的改；`--dsw-specific-*` 与静态色板层没动。

**How to avoid:**
- 以官方令牌目录为清单，逐组覆盖：背景层（layer 1–3 / mask）、描边（l1–l4）、文字（primary/secondary/tertiary/dimmed）、按钮、状态色、代码与 diff、滚动条、菜单与 tooltip。
- 用"覆盖清单"测试：每套主题必须覆盖到清单中的每一组，缺组即失败。

**Warning signs:**
截图里代码块、diff、滚动条与整体色调不一致。

**Phase to address:**
Phase 2（主题引擎）

---

### Pitfall 3: 与其他皮肤 / 外观插件互相污染

**What goes wrong:**
用户同时装了皮肤中心和本插件，两边都在覆写同名令牌，界面出现无法解释的混合色。

**Why it happens:**
覆盖层按注册顺序叠加（后者胜），多个插件都写同一批令牌；本插件再用全局 CSS 强压就会失控。

**How to avoid:**
- 只用 `ctx.theme` 的覆盖层，`source` 固定为包名，保证可撤销、可被覆盖。
- 启动时探测是否存在其他皮肤标记（`html[data-dsh-skin]`、`body[data-ds-skin]`、已知皮肤包），发现冲突时在设置页提示"检测到其他皮肤，建议只启用一个"。
- 不写全局 `!important`。

**Warning signs:**
关掉本插件后界面还是花的；换主题时部分区域不变。

**Phase to address:**
Phase 5（兼容与共存）

---

### Pitfall 4: 停用 / 卸载后残留

**What goes wrong:**
插件停用后，样式表、`html` 属性、注册的主题、设置页入口、事件监听还留着，用户必须重启甚至手动清缓存。

**Why it happens:**
副作用直接写在 `apply()` 里，没有登记到 `ctx.effect`；或 cleanup 漏了某一项。

**How to avoid:**
- 所有写入（主题注册、覆盖层、`<style>`、属性、slot 注册、监听）统一走 `ctx.effect(() => cleanup)`。
- 写一个"卸载无残留"冒烟测试：apply → dispose → 断言 DOM、注册表、覆盖层均回到初始状态。
- 幂等：重复 apply 不得叠加第二份样式表。

**Warning signs:**
停用后刷新页面才恢复；样式表出现两份。

**Phase to address:**
Phase 1（骨架）+ Phase 6（门禁）

---

### Pitfall 5: 宿主升级导致令牌漂移

**What goes wrong:**
DSH 升级后新增 / 改名 / 删除令牌，皮肤要么覆盖了不存在的令牌（无效果），要么漏掉了新令牌（新组件颜色不对）。

**Why it happens:**
皮肤把当前版本的令牌名写死；官方明确"第三方主题是扩展点，不是产品"，不保证覆盖完整性。

**How to avoid:**
- 启动时用 `ctx.theme.exportInspectTokens()` 与内置清单比对，输出漂移报告。
- fail-soft：未知令牌跳过、缺失令牌回落官方值，只在控制台与设置页告警，不阻断加载。
- 记录兼容矩阵（测试过的宿主版本 + 令牌目录指纹）。

**Warning signs:**
新版本宿主里某个新面板颜色明显不对；自检脚本报未知令牌。

**Phase to address:**
Phase 5（兼容）+ Phase 6（门禁）

---

### Pitfall 6: 首帧闪烁（FOUC）

**What goes wrong:**
页面先以官方配色渲染一帧，再跳到皮肤配色，观感像"闪一下"。

**Why it happens:**
客户端 bundle 异步加载；或在官方 presenter 应用快照之前就改了样式。

**How to avoid:**
- `dsh.client.immediately: true`，让 bundle 尽早加载。
- 颜色一律走官方令牌与 presenter，不自己抢在首帧前改 `body`。
- 质感层在主题令牌生效之后再注入。

**Warning signs:**
冷启动时能明显看到一次白→黑（或反之）的跳变。

**Phase to address:**
Phase 2（主题引擎）+ Phase 5（兼容）

---

### Pitfall 7: git 安装被 pnpm 拦截构建脚本

**What goes wrong:**
用户执行 `dsh plugin --profile desktop add github:...` 后安装失败或装上的是空壳。

**Why it happens:**
pnpm 默认阻止依赖的 `prepare` 构建脚本，需要把 key 写进 profile 的 `pnpm-workspace.yaml` 的 `allowBuilds`。

**How to avoid:**
- 仓库直接提交预构建产物 `lib/`，`package.json` 不依赖 `prepare` 才能运行。
- README 写明两种安装方式与 `allowBuilds` 处理办法。

**Warning signs:**
安装日志提示构建脚本被阻止；装完插件没有任何效果。

**Phase to address:**
Phase 1（骨架）+ Phase 7（文档与发布）

---

### Pitfall 8: 桌面端与 Web 端 profile 隔离

**What goes wrong:**
在 Web 端装好了，桌面端没有；或用 npm 装的 `dsh` 去操作 `desktop` profile 被拒绝。

**Why it happens:**
两个 profile 目录独立；桌面版只认它自带的 `dsh` 命令（应用菜单里有 "Manage dsh Command…"）。

**How to avoid:**
- 文档与脚本统一使用 `--profile desktop`（桌面端）与 `--profile web`（Web 端）两套命令。
- 本地联调用 `link:` 安装，避免每次发版。

**Warning signs:**
`dsh plugin` 报 profile 不存在或被拒绝。

**Phase to address:**
Phase 1（骨架）+ Phase 7（文档）

---

### Pitfall 9: 毛玻璃与层叠上下文陷阱

**What goes wrong:**
加了 `backdrop-filter` 后，设置弹窗被压到下面，或模糊区域错位、性能下降。

**Why it happens:**
给 `#root` 或大容器加 `position` / `z-index` 制造了新的层叠上下文；或在高频更新区域大面积模糊。

**How to avoid:**
- 不给 `#root` 赋 `position` / `z-index`。
- 模糊只用在高层级表面（菜单、浮层、对话框），复用官方 `--dsw-menu-backdrop-filter`。
- 质感层不使用 `:has()`、不做全局重置。

**Warning signs:**
设置面板突然"消失"在背景后面；滚动时帧率明显下降。

**Phase to address:**
Phase 3（质感层）

---

### Pitfall 10: 半透明表面导致对比度塌陷

**What goes wrong:**
毛玻璃 / 半透明卡片叠在背景上，次级文字对比度掉到 3:1 以下。

**Why it happens:**
只调了背景透明度，没考虑合成后的实际底色。

**How to avoid:**
- 派生令牌时按"合成后底色"计算对比度，而不是按单层颜色。
- 门禁测试覆盖半透明表面上的正文 / 次级文字 / 三级文字。

**Warning signs:**
截图里小字发灰、看不清。

**Phase to address:**
Phase 3（质感层）+ Phase 6（门禁）

---

### Pitfall 11: 非 loopback 页面没有持久化

**What goes wrong:**
用户通过局域网 / 远程访问 Web 界面时，选择的主题刷新就丢。

**Why it happens:**
官方设置持久化只在 loopback 页面可用，远程页面表单是 `unavailable`。

**How to avoid:**
- 持久化做双通道：优先 `ctx.configForms`，不可用时回落 `localStorage`，并在设置页注明"当前环境不跨设备同步"。

**Warning signs:**
远程访问时每次刷新都回到默认主题。

**Phase to address:**
Phase 4（设置与持久化）

---

### Pitfall 12: 许可污染

**What goes wrong:**
为了"参考"，直接拷了 Obsidian Prism 的 CSS / JS，仓库被迫 GPL-3.0 或面临合规风险。

**Why it happens:**
参考项目功能完整，复制比重写快。

**How to avoid:**
- 只借鉴配色数值与质感语言（这些属于设计思路），实现与样式表全部自写。
- README 声明"设计灵感来源、非官方、无关联"，并保留对参考项目的链接致谢。
- 仓库内不出现参考项目的源码片段。

**Warning signs:**
PR 里出现大段与参考项目一致的代码。

**Phase to address:**
Phase 1（骨架定规矩）+ Phase 7（文档）

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| 手写单文件 `lib/client.js`，不拆 `src/` | 起步快 | 超过约 1500 行后难以维护、难以单测 | v1 早期可接受，Phase 3 前必须拆出 `src/` + 构建脚本 |
| 令牌表硬编码 107 个值 | 直观 | 改一个种子要改几十行 | 不可接受，必须用派生函数 |
| 跳过门禁测试先出效果 | 快 | 主题漂移、残留问题集中爆发 | 仅 Phase 1 探针阶段可临时跳过 |
| 用 `!important` 临时修一处 | 立刻见效 | 与其他插件冲突、无法还原 | 绝不可接受 |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| `ctx.theme.overrideTokens` | 传裸字符串或只给一个模式 | 每个令牌给 `{ light, dark }` |
| `ctx.theme.register` | 重复 id 注册 | 每套主题固定唯一 id，重复注册前先 dispose |
| `ctx.slots.register('settings.section')` | 文案写死一种语言 | 按 locale 重新注册，locale 变化时更新 `label` |
| `ctx.configForms` | 假设一定可用 | 探测可用性，不可用时回落 localStorage |
| 客户端 bundle | 忘记 `exports["./client"]` | 缺失会报 "declares dsh.client but exports no ./client bundle" |
| 桌面端 CLI | 用 npm 装的 `dsh` 操作 `desktop` | 用桌面版自带的 `dsh` 命令 |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| 大面积 `backdrop-filter` | 滚动掉帧、风扇转 | 只用于高层级表面；提供质感开关 | 长会话 + 多浮层同时打开 |
| `:has()` / 复杂后代选择器 | 输入时卡顿 | 作用域限定、扁平选择器 | 34k+ 节点的长会话 |
| 高频 `MutationObserver` 改 DOM | CPU 占用高 | 零 DOM 观察，样式静态注入 | 任何时候都不该出现 |
| 样式表重复注入 | 内存增长、优先级混乱 | 幂等 apply，注入前检查已有节点 | 反复 HMR 时 |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| 用 `innerHTML` 拼样式或文案 | XSS / Trusted Types 限制 | 纯 DOM API + `textContent` |
| 读取或上传用户会话内容 | 隐私泄露 | 皮肤不接触任何会话数据 |
| 把用户偏好写到仓库或远端 | 数据外泄 | 只写宿主设置文档 / localStorage |
| 引入运行期第三方依赖 | 供应链风险 | 零依赖 |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|--------------|-----------------|
| 装上就强制接管，没有还原入口 | 用户被困住 | 设置页首屏放"还原官方外观" |
| 主题预览与实际不一致 | 用户不信任 | 预览用真实令牌渲染 |
| 质感层无法关闭 | 性能敏感用户流失 | 提供质感开关，关闭即纯配色 |
| 只有中文或只有英文 | 一半用户看不懂 | 中英双语 |

## "Looks Done But Isn't" Checklist

- [ ] **主题切换：** 切完要刷新才生效 — 验证 `theme/change` 后界面立即更新
- [ ] **明暗切换：** 只测了暗色 — 验证亮色与系统跟随
- [ ] **还原官方：** 点了还原但覆盖层还在 — 验证 dispose 后与全新安装一致
- [ ] **卸载：** 停用插件后样式还在 — 验证 DOM、注册表、覆盖层均清空
- [ ] **持久化：** 重启宿主后设置丢失 — 验证 configForms 与 localStorage 两条路径
- [ ] **安装：** GitHub 安装走不通 — 验证无 `prepare` 依赖、`lib/` 已提交

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| 令牌漂移导致界面错乱 | LOW | 设置页一键还原官方 → 更新令牌表 → 发补丁版 |
| 卸载残留 | MEDIUM | 提供"清理残留"说明（刷新 / 重启），并在下一版修复 effect |
| 与其他皮肤冲突 | LOW | 提示互斥，引导用户只启用一个 |
| 许可污染 | HIGH | 立即移除相关代码并重写，必要时重写历史 |

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| 单值令牌不可读 | Phase 2 / 6 | 双值完整性 + 对比度门禁 |
| 令牌组覆盖不全 | Phase 2 | 覆盖清单测试 |
| 插件互相污染 | Phase 5 | 共存冒烟（同时启用两个覆盖层） |
| 卸载残留 | Phase 1 / 6 | apply→dispose 无残留测试 |
| 令牌漂移 | Phase 5 / 6 | `verify-tokens` 自检脚本 |
| 首帧闪烁 | Phase 2 / 5 | 冷启动录屏或截图对比 |
| git 安装被拦截 | Phase 1 / 7 | 在干净 profile 上按 README 安装一次 |
| profile 隔离 | Phase 1 / 7 | desktop 与 web 各装一次 |
| 层叠上下文 / 性能 | Phase 3 | 设置弹窗可见性 + 滚动帧率检查 |
| 对比度塌陷 | Phase 3 / 6 | 半透明表面对比度门禁 |
| 远程无持久化 | Phase 4 | 非 loopback 页面刷新后设置仍在 |
| 许可污染 | Phase 1 / 7 | 代码审查 + README 声明 |

## Sources

- 本机官方包 README 与类型定义（主题、slot、设置）— 契约类陷阱
- 《DeepSeek Harness 插件开发指南》— git 安装 `allowBuilds`、HMR、bundle 加载
- 社区插件说明（dsh-ui-appearance 的三层背景与对比度兜底、dsh-skins 的 fail-closed 皮肤校验、dsh-skin-switcher 的互斥回退）— 共存与对比度经验
- Obsidian Prism 架构文档 — 零依赖、SSOT、门禁等纪律（借鉴思路）

---
*Pitfalls research for: DSH 客户端皮肤插件*
*Researched: 2026-12-11*
