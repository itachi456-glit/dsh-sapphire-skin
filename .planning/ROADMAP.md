# Roadmap: dsh-skin

## Overview

从"能在真实宿主上跑起来的最小双面包插件"开始，先把 4 套主题与明暗双值令牌做扎实，再叠加只写材质的光学质感层，然后用设置页把能力交给普通用户，最后用兼容性处理、质量门禁和文档发布把它变成一个别人能放心安装的插件。全程零运行时依赖、全部副作用可撤销、MIT 许可。

## Phases

- [ ] **Phase 1: 宿主契约探针与骨架** — 验证客户端 bundle 与主题 API 的真实形态，搭好可安装、零残留的最小插件
- [ ] **Phase 2: 主题引擎** — 4 套主题、令牌派生、明暗双值、跟随宿主
- [ ] **Phase 3: 光学质感层** — 刻面气泡 / 卡片 / 键帽、发丝描边、毛玻璃，可单独关闭
- [ ] **Phase 4: 设置面板与持久化** — 设置页、强调色与圆角、一键还原、双通道持久化、中英文
- [ ] **Phase 5: 兼容与共存** — 令牌漂移自检、皮肤冲突提示、desktop / web 双端回归
- [ ] **Phase 6: 质量门禁与测试** — 对比度、覆盖清单、无残留、幂等、体积预算与 CI
- [ ] **Phase 7: 文档与发布** — 双语 README、截图、安装链路验证、许可证与发布流程

## Phase Details

### Phase 1: 宿主契约探针与骨架
**Goal**: 交付一个能用 `link:` 装进 `desktop` profile 的最小双面包插件，并在真实宿主上验证主题 API、slot 注册、React 解析与卸载还原
**Mode:** mvp
**Depends on**: Nothing (first phase)
**Requirements**: QUAL-04, QUAL-06, DOC-03, ORIG-01, ORIG-02, ORIG-03
**Success Criteria** (what must be TRUE):
  1. 执行 `dsh plugin --profile desktop add link:D:/skins` 后，宿主界面出现一个可见的探针标记，说明客户端 bundle 已被加载
  2. 探针能在真实宿主里调用 `ctx.theme.getTheme()`、`overrideTokens()` 并成功撤销，验证结果写入文档
  3. 停用插件后界面与属性完全回到安装前状态，重复加载不产生第二份样式
  4. 仓库提交的预构建 `lib/` 在不运行任何构建脚本的情况下即可被宿主加载
  5. 原创性检查脚本对参考仓库跑通，仓库代码与样式无相似度命中
**Plans**: 5 plans

Plans:
- [x] 01-01: 双面包骨架（`package.json` / `cordis.patch.yml` / `lib/index.js` / `lib/client.js`）与 bundle 形态校验脚本
- [x] 01-02: 宿主契约探针（主题 API、slot 注册、React 解析、`immediately` 时序）并沉淀结论
- [x] 01-03: `ctx.effect` 账本与幂等加载，停用无残留冒烟测试
- [x] 01-04: 本地 `link:` 安装 / 卸载流程与预构建产物提交约定
- [x] 01-05: 原创性基线检查脚本（与参考仓库做相似度比对）

### Phase 2: 主题引擎
**Goal**: 4 套主题可通过官方 `ctx.theme` 注册与切换，明暗双值完整，跟随宿主亮 / 暗 / 系统
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: THEME-01, THEME-02, THEME-03, QUAL-01, QUAL-02
**Success Criteria** (what must be TRUE):
  1. 用户在设置页（或临时调试入口）选择任一蓝宝石系主题，界面配色立即切换
  2. 切换宿主"外观"的亮 / 暗 / 系统后，皮肤自动跟随且文字与控件保持可读
  3. 每套主题都覆盖背景、描边、文字、按钮、状态、代码与 diff、滚动条、菜单与提示各组令牌
  4. 令牌表的双值完整性检查全部通过
**Plans**: 4 plans

Plans:
- [ ] 02-01: 令牌派生算法（种子色 → 别名令牌）与双值表结构
- [ ] 02-02: 4 套主题的种子与令牌表（Obsidian Dark / Warm Charcoal / Daylight Crystal / Warm Alabaster）
- [ ] 02-03: 主题注册、切换与 `theme/change` 响应
- [ ] 02-04: 令牌分组覆盖清单与双值完整性测试

### Phase 3: 光学质感层
**Goal**: 在令牌层之上叠加只写材质的质感层，作用域限定、可整体关闭
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: SURF-01, SURF-02, SURF-03, SURF-04
**Success Criteria** (what must be TRUE):
  1. 消息气泡、文件变更条、Artifact 卡片呈现刻面黑曜石质感，且 4 套主题下颜色协调
  2. 代码块与键帽呈现石墨质感与 0.5px 发丝描边
  3. 菜单、浮层、对话框保持毛玻璃，文字可读，设置弹窗不被遮挡
  4. 关闭质感开关后样式表被移除，界面退回纯配色
**Plans**: 4 plans

Plans:
- [ ] 03-01: 宿主 DOM 结构与官方材质令牌勘查（气泡 / 变更条 / 卡片 / 键帽 / 浮层选择器）
- [ ] 03-02: 质感 CSS 片段与作用域注入（`html[data-dsh-skin]` + `<style data-plugin>`）
- [ ] 03-03: 质感开关与幂等替换
- [ ] 03-04: 层叠上下文与性能检查（不触碰 `#root` 定位、滚动帧率、弹窗可见性）

### Phase 4: 设置面板与持久化
**Goal**: 把主题、强调色、圆角、质感与还原操作做成宿主"设置"里的独立分区，并跨重启保存
**Mode:** mvp
**Depends on**: Phase 3
**Requirements**: TONE-01, TONE-02, THEME-04, UI-01, UI-02, UI-03, UI-04
**Success Criteria** (what must be TRUE):
  1. 设置里出现独立分区，可切换主题、强调色、圆角、质感，并可一键还原官方外观
  2. 重启宿主后用户的选择仍然生效
  3. 宿主语言切换为英文或中文时，设置页文案随之切换
  4. 在不支持宿主持久化的页面上，选择在当前浏览器刷新后仍然保留
**Plans**: 5 plans

Plans:
- [ ] 04-01: 设置页骨架与 `settings.section` 注册（含 locale 重注册）
- [ ] 04-02: 强调色与圆角覆盖层（5 档 + 3 档）
- [ ] 04-03: 偏好存储双通道（`ctx.configForms` + `localStorage` 兜底）
- [ ] 04-04: 一键还原官方外观与状态回滚
- [ ] 04-05: 中英文案与设置页交互自检

### Phase 5: 兼容与共存
**Goal**: 插件在宿主升级、多皮肤共存、双 profile 场景下都能稳定降级运行
**Mode:** mvp
**Depends on**: Phase 4
**Requirements**: COMPAT-01, COMPAT-03, COMPAT-04
**Success Criteria** (what must be TRUE):
  1. 同一份包在 `desktop` 与 `web` 两个 profile 下都能安装并正常显示
  2. 同时启用另一个皮肤 / 外观插件时界面不出现无法解释的混合色，并给出冲突提示
  3. 宿主令牌目录变化时插件继续运行，设置页给出告警而不是整体失效
  4. 冷启动首帧不出现明显的配色跳变
**Plans**: 3 plans

Plans:
- [ ] 05-01: 令牌漂移自检（`exportInspectTokens` 比对）与 fail-soft 降级
- [ ] 05-02: 皮肤冲突检测与提示
- [ ] 05-03: desktop / web 双端回归与宿主版本兼容矩阵

### Phase 6: 质量门禁与测试
**Goal**: 把所有质量约束变成可自动执行的测试与 CI
**Mode:** mvp
**Depends on**: Phase 5
**Requirements**: COMPAT-02, QUAL-03, QUAL-05
**Success Criteria** (what must be TRUE):
  1. 门禁测试覆盖对比度、令牌覆盖清单、双值完整性、卸载无残留、幂等加载、零依赖与体积预算
  2. apply → dispose 的无残留测试在 CI 中通过
  3. 半透明表面上的正文与次级文字对比度达标
  4. 客户端 bundle 体积在预算内，超出即构建失败
**Plans**: 4 plans

Plans:
- [ ] 06-01: 卸载无残留与幂等加载测试
- [ ] 06-02: 对比度门禁（含半透明表面合成色）
- [ ] 06-03: 体积预算、零依赖与仓库卫生检查
- [ ] 06-04: CI 工作流与门禁汇总命令

### Phase 7: 文档与发布
**Goal**: 让别人能按文档装上、卸掉、反馈，并完成首次发布
**Mode:** mvp
**Depends on**: Phase 6
**Requirements**: DOC-01, DOC-02
**Success Criteria** (what must be TRUE):
  1. README 中英文版本包含三种安装方式、截图与还原 / 卸载说明
  2. 仓库包含 MIT LICENSE 与"设计灵感来源、非官方、无关联"声明
  3. 在干净 profile 上按 README 完成一次安装与卸载验证
  4. 版本号在 `package.json` 与文档之间保持一致，发布流程可重复执行
**Plans**: 3 plans

Plans:
- [ ] 07-01: 双语 README、截图与安装 / 卸载验证
- [ ] 07-02: LICENSE、免责声明、CHANGELOG 与版本锚点
- [ ] 07-03: 发布流程（GitHub Release / npm）与干净 profile 安装回归

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6 → 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. 宿主契约探针与骨架 | 5/5 | Blocked：真机验证待做 | - |
| 2. 主题引擎 | 0/4 | Not started | - |
| 3. 光学质感层 | 0/4 | Not started | - |
| 4. 设置面板与持久化 | 0/5 | Not started | - |
| 5. 兼容与共存 | 0/3 | Not started | - |
| 6. 质量门禁与测试 | 0/4 | Not started | - |
| 7. 文档与发布 | 0/3 | Not started | - |
