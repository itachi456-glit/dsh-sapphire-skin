# Requirements: dsh-skin

**Defined:** 2026-12-11
**Core Value:** 装上之后，DSH 桌面端能在 30 秒内变成一套好看、可读、并且能一键还原官方外观的主题——不破坏宿主、不留残留。

## v1 Requirements

### 主题（THEME）

- [ ] **THEME-01**: 用户可在设置页选择 4 套蓝宝石系主题之一（深海蓝宝 Sapphire Deep / 午夜钴蓝 Cobalt Midnight / 晨晶蓝 Crystal Dawn / 冰川雾蓝 Glacier Mist），界面立即生效，无需刷新
- [ ] **THEME-02**: 用户在宿主"外观"里切换亮 / 暗 / 系统偏好时，皮肤自动跟随
- [ ] **THEME-03**: 每个覆盖令牌都提供明暗两个值，用户切换明暗后文字与控件保持可读
- [ ] **THEME-04**: 用户可一键还原官方默认外观（令牌、质感、设置入口全部回到官方状态）

### 强调色与圆角（TONE）

- [ ] **TONE-01**: 用户可在 5 档强调色之间切换（跟随主题默认 / Cobalt / Iris / Amber / Graphite Mono）
- [ ] **TONE-02**: 用户可在 3 档圆角之间切换

### 光学质感（SURF）

- [ ] **SURF-01**: 消息气泡、文件变更条、Artifact 卡片呈现刻面黑曜石质感
- [ ] **SURF-02**: 代码块与键帽呈现石墨质感与 0.5px 发丝描边
- [ ] **SURF-03**: 菜单、浮层、对话框等高层级表面保持毛玻璃效果且文字可读
- [ ] **SURF-04**: 用户可单独关闭质感层，界面退回纯配色

### 设置与持久化（UI）

- [ ] **UI-01**: 设置页以独立分区出现在宿主"设置"中，包含主题、强调色、圆角、质感开关与还原按钮
- [ ] **UI-02**: 用户的选择跨宿主重启持久化
- [ ] **UI-03**: 设置界面支持中文与英文，并跟随宿主语言
- [ ] **UI-04**: 宿主持久化不可用时（如非 loopback 页面），设置仍可在当前浏览器内保留

### 兼容与共存（COMPAT）

- [ ] **COMPAT-01**: 同一插件包可在 `desktop` 与 `web` 两个 profile 安装运行
- [ ] **COMPAT-02**: 停用或卸载插件后宿主界面完全还原，无残留样式、属性或设置入口
- [ ] **COMPAT-03**: 与其他已安装的皮肤 / 外观插件共存时不互相污染，并在检测到冲突时提示用户
- [ ] **COMPAT-04**: 宿主令牌目录发生变化时插件降级运行并给出告警，不阻断加载

### 质量门禁（QUAL）

- [ ] **QUAL-01**: 每套主题覆盖官方别名令牌的必要分组（背景 / 描边 / 文字 / 按钮 / 状态 / 代码与 diff / 滚动条 / 菜单与提示）
- [ ] **QUAL-02**: 覆盖令牌通过双值完整性检查（每个令牌都有 `light` 与 `dark`）
- [ ] **QUAL-03**: 文字对比度满足 WCAG（正文 ≥ 4.5:1，大字与控件 ≥ 3:1），含半透明表面上的文字
- [ ] **QUAL-04**: 运行期零第三方依赖
- [ ] **QUAL-05**: 客户端 bundle 体积不超过预算（初定 120 KB 未压缩）
- [ ] **QUAL-06**: 重复加载或 HMR 不产生重复样式表、重复属性或重复注册

### 原创性（ORIG）

- [ ] **ORIG-01**: 仓库不含参考项目的任何源码、样式表、图片或配色表副本，原创性检查脚本可通过
- [ ] **ORIG-02**: 主题命名、色板与质感实现均为自研，不沿用参考项目的产品名与主题名
- [ ] **ORIG-03**: 文档明确声明设计灵感来源，且声明本项目非官方、与参考项目无关联

### 文档与发布（DOC）

- [ ] **DOC-01**: README 提供中英文版本、三种安装方式（GitHub / npm / link）与实机截图
- [ ] **DOC-02**: 仓库包含 MIT LICENSE，以及"设计灵感来源、非官方、无关联"的声明
- [ ] **DOC-03**: 仓库提交预构建产物，按 README 可在干净 profile 上完成安装

## v2 Requirements

### 动效层（MOTION）

- **MOTION-01**: 界面过渡使用可分档的弹簧动效，并提供关闭开关
- **MOTION-02**: 流式回复呈现墨水淡入效果，不引入额外包裹节点
- **MOTION-03**: 鼠标跟随的折射边框效果，可关闭

### 控制面板（DOCK）

- **DOCK-01**: 提供可停靠的右侧控制面板，承载主题 / 质感 / 后续能力开关
- **DOCK-02**: 面板支持快捷键开关与拖拽调宽

### 壁纸（WP）

- **WP-01**: 支持本地图片 / 视频背景
- **WP-02**: 提供模糊、亮度与对话区遮罩滑杆

### 生态兼容（ECO）

- **ECO-01**: 提供 `skin.json`，可被皮肤中心 / 皮肤切换器识别
- **ECO-02**: 支持 UI 与代码字体档位
- **ECO-03**: 支持主题配置的导入与导出

## Out of Scope

| Feature | Reason |
|---------|--------|
| 复用 Obsidian Prism 源码 | 该项目为 GPL-3.0-only 且强制署名；本项目自研实现、MIT 许可 |
| 独立安装器（.exe / .dmg）、CDP 注入、修改宿主二进制 | DSH 插件机制不需要；属于高风险宿主改造 |
| 读取会话 / 用量数据做可视化 | 触碰用户数据与宿主内部服务，超出皮肤边界 |
| 思维链翻译、3D 模型选择器、像素吉祥物 | 与皮肤定位无关，且依赖宿主内部能力 |
| 自建明暗状态管理 | 与宿主"外观"设置冲突；一律交给官方 presenter |
| 全局 `!important` 覆盖宿主样式 | 与其他插件冲突、宿主升级即碎、无法干净卸载 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| QUAL-04 | Phase 1 | Pending |
| QUAL-06 | Phase 1 | Pending |
| DOC-03 | Phase 1 | Pending |
| ORIG-01 | Phase 1 | Pending |
| ORIG-02 | Phase 1 | Pending |
| ORIG-03 | Phase 1 | Pending |
| THEME-01 | Phase 2 | Pending |
| THEME-02 | Phase 2 | Pending |
| THEME-03 | Phase 2 | Pending |
| QUAL-01 | Phase 2 | Pending |
| QUAL-02 | Phase 2 | Pending |
| SURF-01 | Phase 3 | Pending |
| SURF-02 | Phase 3 | Pending |
| SURF-03 | Phase 3 | Pending |
| SURF-04 | Phase 3 | Pending |
| TONE-01 | Phase 4 | Pending |
| TONE-02 | Phase 4 | Pending |
| THEME-04 | Phase 4 | Pending |
| UI-01 | Phase 4 | Pending |
| UI-02 | Phase 4 | Pending |
| UI-03 | Phase 4 | Pending |
| UI-04 | Phase 4 | Pending |
| COMPAT-01 | Phase 5 | Pending |
| COMPAT-03 | Phase 5 | Pending |
| COMPAT-04 | Phase 5 | Pending |
| COMPAT-02 | Phase 6 | Pending |
| QUAL-03 | Phase 6 | Pending |
| QUAL-05 | Phase 6 | Pending |
| DOC-01 | Phase 7 | Pending |
| DOC-02 | Phase 7 | Pending |

**Coverage:**
- v1 requirements: 30 total
- Mapped to phases: 30
- Unmapped: 0 ✓

---
*Requirements defined: 2026-12-11*
*Last updated: 2026-12-11 after initial definition*
