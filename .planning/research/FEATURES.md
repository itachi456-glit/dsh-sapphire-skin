# Feature Research

**Domain:** DSH 客户端皮肤插件（主题 + 光学质感）
**Researched:** 2026-12-11
**Confidence:** HIGH（参考项目功能清单 + 官方 API + 社区皮肤横向对比）

## Feature Landscape

### Table Stakes (Users Expect These)

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| 多套明暗主题一键切换 | 所有皮肤插件都有；没有就只是"改个颜色" | LOW | 用 `ctx.theme.register()` 注册 4 套，`setTheme()` 切换 |
| 跟随宿主亮 / 暗 / 系统 | 用户在宿主"外观"里切明暗时皮肤必须跟着走 | LOW | `overrideTokens` 的每个令牌都要给 `{light, dark}` |
| 强调色档位 | 主题的个性来源；参考项目有 5 档 | LOW | 覆写 `--dsw-alias-brand-primary` / `state-business-primary` / `button-primary-*` 一组 |
| 圆角档位 | 参考项目有 3 档；官方有共享圆角尺度 | MEDIUM | 需确认官方圆角令牌名，可能要补 CSS 变量 |
| 设置入口 | 用户不会去改配置文件 | MEDIUM | `settings.section` 注册独立页 |
| 跨重启持久化 | 换一次主题不该每次重设 | MEDIUM | `ctx.configForms`；非 loopback 页面需 localStorage 兜底 |
| 一键还原官方外观 | 皮肤出问题时用户的救命按钮 | LOW | dispose 覆盖层 + 取消注册主题 |
| 卸载无残留 | 停用插件后界面必须干净 | MEDIUM | 全部副作用走 `ctx.effect` |
| 中英文界面 | DSH 用户以中文为主，海外用户看英文 | LOW | slot 的 `label` 需按 locale 重新注册 |

### Differentiators (Competitive Advantage)

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| 刻面黑曜石质感（气泡 / 文件变更条 / Artifact 卡片 / 石墨键帽） | 社区皮肤多为"换色 + 背景图"，质感层是明显差异点 | HIGH | 需要在不破坏官方布局的前提下叠加表面材质 |
| 0.5px 发丝描边 + 毛玻璃浮层 | 桌面端"高级感"的主要来源 | MEDIUM | 官方已有 `--dsw-elevation-*`、`--dsw-menu-backdrop-filter` 可复用 |
| 质感层可单独关闭 | 有人只要配色不要花哨；也是性能兜底 | LOW | 关闭时移除 `<style>`，只留令牌层 |
| 令牌漂移自检 | 宿主升级后皮肤不会"悄悄坏掉" | MEDIUM | `ctx.theme.exportInspectTokens()` 比对内置清单，缺失时 fail-soft |
| 对比度门禁 | 皮肤最常见的失败是"好看但看不清" | MEDIUM | 派生色算法 + WCAG 阈值测试 |
| desktop / web 双端同一包 | 桌面端用户不用另装一份 | LOW | 客户端 bundle 天然跨端 |

### Anti-Features (Commonly Requested, Often Problematic)

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| 全量重写宿主样式（`!important` 覆盖一切） | 效果"立竿见影" | 与其他插件冲突、宿主升级即碎、无法还原 | 只覆写别名令牌 + 作用域限定的质感层 |
| 背景大图 / 视频壁纸 | 视觉冲击强 | 属于 v2 范围；会牵出性能、层叠上下文、对比度一串问题 | v1 用纯色与材质层表达层次 |
| 鼠标跟随折射边框等动效 | 很炫 | 高频重绘、耗电、影响输入响应 | v2 的动效层单独设计并带性能档位 |
| 读取会话 / 用量数据做可视化 | 皮肤"更聪明" | 触碰用户数据与宿主内部服务，超出皮肤边界 | 不做 |
| 自带独立窗口控制面板（Prism Dock） | 参考项目有 | v1 范围外；Shadow DOM 面板要处理焦点、快捷键、宿主布局冲突 | v1 用宿主设置页 |
| 复制参考项目的样式表 | 省时间 | GPL-3.0 传染 + 强制署名 | 借鉴设计、自研实现 |

## Feature Dependencies

```
[主题令牌层 ctx.theme.register/overrideTokens]
    └──requires──> [宿主契约探针（bundle + client 可加载、API 可用）]
                       └──requires──> [本地 link 安装与冒烟脚本]

[光学质感层 CSS]
    └──requires──> [主题令牌层]（质感层只消费令牌，不自带颜色）
    └──requires──> [作用域标记 html[data-dsh-skin]]

[设置面板 settings.section]
    └──requires──> [主题令牌层]
    └──enhances──> [持久化 ctx.configForms / localStorage]

[一键还原 / 卸载无残留]
    └──requires──> [所有副作用登记到 ctx.effect]

[令牌漂移自检]
    └──requires──> [主题令牌层] + [exportInspectTokens()]

[皮肤中心兼容 skin.json] ──conflicts──> [包名保持 dsh-skin]（需靠 skin.json 补识别）
```

### Dependency Notes

- **质感层依赖令牌层：** 质感层只写材质（边框、阴影、模糊、渐变），颜色一律 `var(--dsw-alias-*)`，这样 4 套主题与 5 档强调色自动继承质感。
- **设置面板依赖令牌层：** 面板只是令牌层的遥控器；没有令牌层，面板没有可切换的东西。
- **还原 / 无残留依赖 effect 纪律：** 主题注册、覆盖层、样式表、属性标记、设置页注册、事件监听都必须由 `ctx.effect` 托管。
- **皮肤中心识别与包名冲突：** 包名 `dsh-skin` 不符合 `dsh-client-ui-skin-*` 惯例，需要 `skin.json` 或文档说明来补。

## MVP Definition

### Launch With (v1)

- [ ] 4 套主题（Obsidian Dark、Warm Charcoal、Daylight Crystal、Warm Alabaster）— 核心价值
- [ ] 跟随宿主明暗 + 明暗双值令牌 — 不做会直接不可读
- [ ] 5 档强调色、3 档圆角 — 低成本高感知
- [ ] 光学质感层（可关闭）— 差异化
- [ ] 设置页 + 持久化 + 一键还原 — 可用性底线
- [ ] 卸载无残留 + 双 profile 兼容 — 不破坏宿主
- [ ] 令牌漂移自检 + 对比度门禁 — 长期可维护

### Add After Validation (v1.x)

- [ ] `skin.json` 皮肤中心兼容 — 有用户要求被皮肤中心管理时
- [ ] 字体档位（UI / 代码字体栈）— 用户反馈"想换字体"时
- [ ] 自定义令牌微调面板 — 进阶用户需求
- [ ] 主题导入 / 导出 JSON — 多设备同步需求出现时

### Future Consideration (v2+)

- [ ] 动效层（弹簧动效、流式墨水淡入、鼠标跟随折射）— 用户已明确划到 v2
- [ ] 右侧 Prism Dock 式控制面板 — v2
- [ ] 壁纸与背景层 — v2
- [ ] 像素吉祥物 — 与皮肤定位偏离，除非社区呼声高

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| 4 套主题 + 明暗双值 | HIGH | LOW | P1 |
| 设置页 + 持久化 + 还原 | HIGH | MEDIUM | P1 |
| 卸载无残留 / 双 profile | HIGH | MEDIUM | P1 |
| 光学质感层 | HIGH | HIGH | P1 |
| 5 档强调色 / 3 档圆角 | MEDIUM | LOW | P1 |
| 令牌漂移自检 / 对比度门禁 | MEDIUM | MEDIUM | P1 |
| 中英文界面 | MEDIUM | LOW | P1 |
| `skin.json` 皮肤中心兼容 | LOW | LOW | P2 |
| 字体档位 | MEDIUM | MEDIUM | P2 |
| 动效层 / Dock / 壁纸 | HIGH | HIGH | P3（v2） |

## Competitor Feature Analysis

| Feature | Obsidian Prism（参考） | dsh-skins / dsh-skin-switcher | dsh-theme-machine / dsh-ui-appearance | Our Approach |
|---------|------------------------|------------------------------|----------------------------------------|--------------|
| 主题数量 | 4（2 暗 2 亮）+ 自动跟随 | 皮肤目录 + 皮肤中心 | 单主题（HUD / 外观定制） | 4 套主题 + 跟随宿主 |
| 令牌机制 | 自研 CSS 变量体系（Antigravity 宿主） | 官方令牌 + `skin.json` | `ctx.theme.overrideTokens()`（约 50 个别名令牌） | 官方 `register` + `overrideTokens`，覆盖到 107 个别名令牌的必要子集 |
| 质感层 | 刻面黑曜石表面（气泡 / 卡片 / 键帽） | 以背景与配色为主 | HUD 网格 / 扫描线 / 玻璃 | 刻面表面 + 发丝描边 + 毛玻璃，可关闭 |
| 控制面板 | 右侧 Prism Dock（Shadow DOM） | 皮肤中心设置卡 | 设置页 | 宿主设置里的独立分区（v1） |
| 工程范式 | 零依赖 + 26 按需通道 + 6 套门禁 | 资产目录 + 引擎 | 单包 | 零依赖 + 门禁测试（令牌 / 对比度 / 无残留 / 体积） |
| 许可 | GPL-3.0-only + 强制署名 | 各不相同 | 各不相同 | MIT，自研实现 |

## Sources

- Obsidian Prism README / ARCHITECTURE / config.example.json（本地克隆）— 主题、强调色、圆角、质感与工程范式
- 本机官方包 `@deepseek-ai/dsh-client-ui-theme` — 令牌目录与主题 API
- 社区插件页面：dsh-skins、dsh-skin-switcher、dsh-theme-machine、dsh-ui-appearance、dsh-skin-lab、dsh-qq-skin、dsh-skin-dark-gold — 皮肤协议与常见做法

---
*Feature research for: DSH 客户端皮肤插件*
*Researched: 2026-12-11*
