<div align="center">

<img src="./assets/icon.svg" alt="dsh-sapphire-skin" width="88" height="88" />

# dsh-sapphire-skin

**面向 DeepSeek Harness（DSH）桌面端与 Web 端的蓝宝石光学美学皮肤套件**

[English](./README.en.md) · **简体中文** · [本地联调文档](./docs/dev-install.md)

![License: MIT](https://img.shields.io/badge/license-MIT-2563EB.svg)
![Zero Runtime Dependencies](https://img.shields.io/badge/runtime%20deps-0-0EA5E9.svg)
![DSH Desktop & Web](https://img.shields.io/badge/DSH-Desktop%20%26%20Web-1D4ED8.svg)
![Bundle < 120 KB](https://img.shields.io/badge/bundle-115%20KB-38BDF8.svg)

</div>

> 装上即刻拥有通透、克制、高可读的深海蓝宝石光学界面；原生构建于 DSH 官方 Cordis + Theme + Slots 扩展点，**不修改宿主文件、不注入 CDP、零运行期第三方依赖、一键还原官方外观、停用卸载零残留**。

---

## 核心亮点

### 1. 深海光学引擎 & 巨鲸巡游（WebGL2 + Canvas 双层渲染）
- **5 套深海氛围场景 + 纯净无纹**：**流光蓝宝（默认）**、**静谧蓝渊**、**极夜洋流**、**荧光生命**、**深渊测绘**，沿用原有偏好 ID，可随时切回纯净无纹。
- **动态巨鲸巡游 & 手动触发**：完整动效下，深海巨鲸会定时巡游；选择「静谧蓝渊」点击「观看鲸跃」（其他场景点击「召唤巨鲸」）可立即触发演出，自动巡游亦可独立开关。
- **无侵入输入联动**：输入文字时海雪向对话框汇聚；回车或提交发送声呐脉冲，若宿主提供忙碌/流式状态标记，还会联动探测与回波（**仅监听公开事件与状态位，绝不读取对话内容**）。
- **低开销性能调度**：WebGL2 水光与 Canvas 前景分层绘制（无 WebGL2 时自动降级 Canvas），按屏幕刷新率驱动、页面隐藏自动暂停、系统开启「减弱动态效果」时保持静态。可直接打开 [深海背景本地预览](./scripts/preview-ocean.html) 或在控制台调用 `window.__dshSapphireSkin.oceanStats()` 查看实时帧率。
- **本地壁纸工作室**：支持导入本地图片（`PNG / JPG / WebP`）或动态视频（`MP4 / WebM`），仅保存在本机浏览器 `IndexedDB`（绝不上传），内置模糊度 / 亮度 / 对话区护眼遮罩（Scrim）三滑杆。

### 2. 4 套原创蓝宝石主题 × 5 档强调色 × 3 档圆角几何
| 主题名称 | 默认基调 | 视觉风格与适用场景 |
| --- | --- | --- |
| **深海蓝宝（Sapphire Abyss）** | 深色 | 深海靛黑基底 + 皇家蓝宝石微光，高对比度夜间主力 |
| **午夜钴蓝（Cobalt Slate）** | 深色 | 低饱和冷岩暗调，长时间编码护眼克制 |
| **晨晶蓝瓷（Crystal Porcelain）** | 浅色 | 多级冷调瓷白表面阶梯，告别刺眼纯白 |
| **冰川雾蓝（Glacier Mist）** | 浅色 | 柔和冰青灰调，适合强光环境长时阅读 |

- **全量明暗双值与 WCAG 2.1 门禁**：每个覆盖令牌均提供完整 `{ light, dark }` 双值，自动跟随宿主「深海暗夜 / 晨晶浅色 / 跟随系统」切换；全部 `4 主题 × 2 明暗 × 5 强调色` 均通过自动化 **WCAG 2.1 对比度门禁**。
- **5 档强调色**：主题原色 / 皇家蓝宝 / 冰川青晶 / 紫晶深靛 / 钛银极简。
- **3 档圆角**：锐利精工（Sharp）/ 均衡晶体（Balanced）/ 温润圆弧（Soft），统一联动输入框、代码块、卡片、侧栏与浮层。

### 3. 蓝宝石剔透玻璃、60fps 鼠标边缘光刃 & 深海折光
- **三层切面宝石玻璃**：镜面顶高光（`inset 0 1px 0`）、发丝描边、精修代码块与实体键帽（`kbd`）、侧栏选中光柱、克制的高层级真毛玻璃浮层；支持随时关闭退回极速纯配色。
- **棱镜顶光 & 边缘光刃**：输入框顶边内置 1.5px 蓝→冰青→靛蓝折射细线；光标靠近对话框、概览卡或悬浮抽屉时，通过 rAF 节流 GPU 变量实时渲染 1.5px 边缘折射光刃与背景光学探针。
- **深海折光**：输入框两侧保留不对称折射光轨，空会话首页下沿配有贴边微光；完整动效下输入或发送时会触发一束掠光，且全程不拦截点击。[深海折光本地预览](./scripts/preview-heart.html)
- **严苛性能纪律**：流体阻尼 / 轻柔 / 关闭三档动效并尊重 `prefers-reduced-motion`；全仓严禁 `!important`、严禁 `:has()`、严禁 `#root` 全树高频 `MutationObserver`。

### 4. 首页 5 标签蓝宝石指挥中心 & 互动伴侣
- **5 标签空会话指挥中心**（`概览 / 待办 / 专注 / 快捷词 / 更多`）：在新建会话页居中浮现于输入框上方，进入对话流自动隐藏；点击收起后收纳为**右上角顶栏「展开概览」迷你胶囊**（紧贴蓝宝石控制按钮左侧，绝不遮挡侧栏 Logo 或居中标题）：
  - **概览**：实时 `HH:MM` 时钟、连续活跃天数、可点击循环切换主题的光效卡，以及带**月份标尺 + 星期标尺（周一→周日）+ 今日高亮环 + 悬停/点击日期详情条**的 **18 周蓝宝石活跃日历热力图**（本机统计仅存本地 `localStorage`）。
  - **待办**：回车新建、勾选划线、单项删除与一键清空已完成，本地持久化。
  - **专注（蓝宝石番茄钟）**：`25m / 5m / 15m` 三档定时与渐变进度条；收起后仍在后台计时，并在右上角迷你胶囊中实时显示倒计时。
  - **快捷词**：内置 4 条中英双语高频提示词并支持自定义增删，一键直接填入对话框（不可写时自动降级复制到剪贴板）。
  - **更多**：工作区名称一键复制与快捷键速查。
- **输入框上沿互动主角 + 蓝宝石贴身双宠**：
  - 支持自主巡游、对话框上方围栏限位拖拽（≤ 180px）、松手重力自由落体弹跳与蓝宝石水波涟漪。
  - **可选联动 `dsh-pet`**：若本机已安装 [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet)，主角会自动在运行期桥接播放透明动作（待机、小跑、悬空拖拽、点击回应、小憩），另外两只（冰晶小水母 / 星辉晶石）升级为贴身跟宠；未安装时自动使用原创蓝宝石像素小鲸鱼。

### 5. 右上角顶栏融合控制中心 & 完备运维能力
- **右上角融合微按钮**：默认收起为与 DSH 顶栏齐平的 `28×28` 蓝宝石切面图标，点击或按 **`Alt+Shift+S`** 展开 5 标签控制抽屉（外观 / 光学 / 氛围 / 工作台 / 系统），自动避让宿主右侧面板。
- **原生设置页集成**：自动接入宿主「设置 → 蓝宝石光学工作台」，中英文双语自动跟随宿主 locale。
- **一键还原与容错**：一键瞬间恢复官方外观并还原进入前的宿主明暗偏好；内置配置 JSON 导入/导出、宿主令牌漂移自检（Fail-Soft）与第三方皮肤冲突提醒。

---

## 快速安装

> **提示**：操作 DSH 桌面端 `desktop` profile 时，请使用桌面应用自带的 `dsh` 命令（Windows 默认位于 `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`）。

### 方式一：通过 GitHub 安装（推荐）

仓库已随附预构建产物 `lib/client.js`，无 `prepare` 构建脚本，不会被 pnpm 拦截：

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"

# DSH 桌面端
& $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin

# DSH Web 端（共用同一份客户端包）
& $dsh plugin --profile web add github:itachi456-glit/dsh-sapphire-skin
```

### 方式二：通过 npm 安装

```powershell
& $dsh plugin --profile desktop add dsh-sapphire-skin
```

### 方式三：本地源码联调

```powershell
& $dsh plugin --profile desktop add link:D:/skins
```

安装完成后，在 DSH 应用内「插件管理」启用 `dsh-sapphire-skin`（或将其加入对应 profile `package.json` 的 `dsh.profile.bundles`），重启 DSH 桌面端即可生效。更多说明见 [docs/dev-install.md](./docs/dev-install.md)。

---

## 更新插件

更新不会影响你保存在浏览器本地的偏好配置、待办、快捷词、活跃日历或本地壁纸，按安装方式执行对应命令后**重启 DSH** 即可：

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"

# GitHub 安装用户（拉取最新 main）
& $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin

# npm / 插件市场用户
& $dsh plugin --profile desktop add dsh-sapphire-skin@latest
```

> 使用 `link:` 本地联调的用户，在仓库目录执行 `git pull` 后重启 DSH 即可。

---

## 一键还原与彻底卸载

- **临时还原官方外观**：点击右上角蓝宝石微按钮（或按 `Alt+Shift+S`）→「系统」→「一键还原官方外观」。
- **彻底卸载插件**：在「插件管理」停用插件（所有 DOM、样式表、根属性、CSS 变量、插槽、动画循环与事件监听均通过 `ctx.effect` 自动归零），然后执行：

```powershell
& $dsh plugin --profile desktop remove dsh-sapphire-skin
```

---

## 调试接口与质量门禁

### 浏览器控制台调试 API
运行期在 `window.__dshSapphireSkin` 暴露只读与快捷调试方法：
- `window.__dshSapphireSkin.prefs()` / `setPrefs({...})`：查看或修改偏好。
- `window.__dshSapphireSkin.triggerWhale()`：立即触发一次巨鲸巡游或鲸跃。
- `window.__dshSapphireSkin.oceanStats()`：查看深海渲染引擎当前帧率、帧耗时与渲染后端（WebGL2 / Canvas）。
- `window.__dshSapphireSkin.restoreOfficial()` / `enable()`：快速切换官方外观与蓝宝石皮肤。
- `window.__dshSapphireSkinProbe`：查看宿主服务探针、令牌数量与冲突诊断报告。

### 本地构建与门禁测试
仅依赖 Node.js ≥ 22 内置模块，零第三方 npm 依赖：

```powershell
npm run build              # 从 src/client/* 构建紧凑版 lib/client.js（≤ 120 KB 预算）
npm run verify             # 构建同步校验 + 体积/模式门禁 + 29 项自动化测试
npm run check:originality  # 原创性相似度与命名双门禁（离线可加 -- --naming-only）
```

---

## 原创性、灵感声明与许可

- 本项目为 **100% 独立原创开发**，基于 [MIT License](./LICENSE) 开源。
- 光学桌面 UI 的分层与材质美学理念受到社区开源光学桌面主题思路启发，但本项目全部源码、样式表、蓝宝石色板、深海渲染器、组件结构与图标均围绕 DeepSeek Harness 官方插件体系从零自研，**不包含任何第三方项目的源码、样式表或色板副本**。
- **可选桌宠联动致谢**：若本机已独立安装 [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet)，输入框上沿主角会在运行期动态读取本机已有透明动作资源实现联动（本仓库不包含、不分发任何 `dsh-pet` 素材，未安装时自动使用原创蓝宝石像素小鲸鱼）；相关角色素材版权归原作者所有，仅供非商用互动。
- 本项目为非官方社区插件，与 DeepSeek 官方及任何灵感来源项目无从属或关联关系。
