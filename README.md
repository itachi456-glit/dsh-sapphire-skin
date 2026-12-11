# dsh-sapphire-skin

[English](./README.en.md) | **简体中文**

**面向 DeepSeek Harness（DSH）桌面端与 Web 端的蓝宝石光学美学皮肤插件套件。**

以深海蓝宝石精工光学为视觉核心，原生基于 DSH 官方 Cordis + Theme + Slots 扩展点构建——不修改宿主文件、不注入 CDP、零运行期第三方依赖、支持一键还原官方外观、停用卸载零残留。

---

## 核心特性

### 1. 4 套原创蓝宝石系主题（2 深 2 浅，全量明暗双值）
- **深海蓝宝（Sapphire Abyss）**：深海靛黑底色 + 皇家蓝宝石微光，高对比度夜间主力。
- **午夜钴蓝（Cobalt Slate）**：低饱和冷岩暗调，长时间编码护眼克制。
- **晨晶蓝瓷（Crystal Porcelain）**：多级冷调瓷白表面阶梯，告别刺眼死白。
- **冰川雾蓝（Glacier Mist）**：柔和冰青灰调，适合强光环境长时阅读。
- 所有主题的每个覆盖令牌均提供完整 `{ light, dark }` 双值并自动跟随宿主亮 / 暗 / 系统切换，4 主题 × 2 明暗 × 5 强调色全量通过 **WCAG 2.1 对比度自动化门禁**。

### 2. 5 档强调色 × 3 档圆角几何
- **5 档强调色**：主题原色 / 皇家蓝宝 / 冰川青晶 / 紫晶深靛 / 钛银极简。
- **3 档圆角**：锐利精工（Sharp）/ 均衡晶体（Balanced）/ 温润圆弧（Soft），联动输入框、代码块、卡片、侧栏与浮层。

### 3. 蓝宝石剔透玻璃质感、鼠标边缘光刃 & 高定雕花
- **三层切面宝石玻璃**：镜面顶高光（`inset 0 1px 0`）、发丝描边、精修代码块与实体键帽（`kbd`）、侧栏选中光柱、高层级真毛玻璃浮层；可一键关闭退回极速纯配色。
- **输入框棱镜顶光 & 60fps 鼠标边缘光刃**：输入框顶边内置 1.5px 蓝→冰青→靛蓝折射细线；光标靠近对话框、概览卡或悬浮抽屉时实时渲染 1.5px 边缘折射光刃。
- **高定蓝宝石光学雕花**：输入框双肩、对话页上沿与宽屏画布边缘呈现多色标色散流线、轻透羽翼晶膜、破折星轨微弧与异步呼吸四芒星芒，纯视觉不阻挡任何点击。
- **阻尼动效与零性能负担**：流体阻尼 / 轻柔 / 关闭三档，尊重系统 `prefers-reduced-motion`；严禁 `!important`、严禁 `:has()`、严禁 `#root` 全树高频 `MutationObserver`。

### 4. 精密光学科技背景 & 壁纸工作室
- 内置 5 套原创氛围预设：**流光蓝宝（默认）** / **微晶矩阵** / **星海微尘** / **蓝宝极光** / **冰晶折射**，也可一键切回纯净无纹。
- **默认「流光蓝宝」融合科技层**：3 层异步 GPU 液态流光云 + **32px / 128px 双阶精密坐标晶格与 `+` 光学十字准星** + **鼠标「光学探针」局部照亮基板晶格** + **沿格滑行光子数据脉与 90° 拐点星闪** + **远景双环缓转光学星盘刻度弧** + **周期性斜向光学扫光**（25fps 节流，页面隐藏自动 0fps 休眠）。
- 支持导入**本地图片（PNG / JPG / WebP）或动态视频（MP4 / WebM）**，仅保存在本机浏览器 `IndexedDB` 中，绝不上传；配备模糊度 / 亮度 / 对话区护眼遮罩（Scrim）三滑杆。

### 5. 首页 5 标签蓝宝石指挥中心 & 互动伴侣（支持联动 `dsh-pet`）
- **5 标签空会话指挥中心**（`概览 / 待办 / 专注 / 快捷词 / 更多`）：在新建会话页居中呈现精工蓝宝石玻璃卡片，收起后收纳为左上角迷你胶囊不挡居中标题，进入对话流自动隐藏：
  - **概览**：实时 `HH:MM` 时钟、连续活跃天数、可点击切换主题的光效卡，以及带**月份标尺 + 星期标尺（周一→周日）+ 今日高亮环 + 悬停/点击即时日期详情条**的 **18 周蓝宝石日历热力图**（本机活跃记录仅存本地 `localStorage`）。
  - **待办**：回车新建、勾选划线、删除与一键清除已完成，本地持久化。
  - **专注（蓝宝石番茄钟）**：`25m / 5m / 15m` 三档定时与蓝宝石进度条；卡片收起后在后台继续计时，并在左上角迷你胶囊里实时显示倒计时。
  - **快捷词**：内置 4 条中英双语高频提示词并支持自定义新增/删除，一键自动填入下方输入框（不可写时自动降级复制到剪贴板）。
  - **更多**：工作区一键复制与快捷键速查。
- **输入框上沿互动主角 + 迷你蓝宝石双宠**：支持自主巡游、围栏限位拖拽（对话框上方 ≤ 180px）、松手重力自由落体弹跳与蓝宝石水波涟漪；若本机已安装 [dsh-pet](https://github.com/PC2005-cloud/dsh-pet)，主角会自动在运行期联动播放原版透明动作（待机、小跑、悬空拖拽反馈、点击回应、小憩），另外两只（冰晶小水母 / 星辉晶石）升级为贴身护卫跟宠，主角被拎起时会焦急小跳并冒出担心气泡。

### 6. 顶栏融合控制中心 & 一键还原官方外观
- **右上角顶栏融合入口**：默认收起为与 DSH 右上角面板按钮齐平的 `28×28` 极简蓝宝石切面图标，点击或按 **`Alt+Shift+S`** 展开 5 标签精工工作台（外观 / 光学 / 氛围 / 工作台 / 系统），支持暗夜 / 浅色 / 跟随系统智能联动。
- **DSH 原生设置页**：自动出现在宿主「设置 → 蓝宝石光学工作台」中，自动跟随中英文语言。
- **一键还原官方外观**：瞬间撤销所有令牌、样式、壁纸并还原进入前的宿主明暗偏好。
- **配置 JSON 导入 / 导出**、**令牌漂移自检（Fail-Soft）**与**第三方皮肤冲突提示**。

---

## 安装指南

> **注意**：操作 DSH 桌面端 `desktop` profile 时，必须使用桌面应用自带的 `dsh` 命令（Windows 默认位于 `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`）。鲸鱼形象安装dsh-pet后可以变为鲸鱼娘,未安装则为默认像素小鲸鱼

### 方式一：通过 GitHub 安装（推荐）

仓库已随附预构建的 `lib/client.js`，无 `prepare` 安装期构建脚本，不会被 pnpm 拦截。

```powershell
# 桌面端
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
& $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin

# Web 端（同一份包）
& $dsh plugin --profile web add github:itachi456-glit/dsh-sapphire-skin
```

### 方式二：通过 npm 安装

```powershell
& $dsh plugin --profile desktop add dsh-sapphire-skin
```

### 方式三：本地源码联调安装

```powershell
& $dsh plugin --profile desktop add link:D:/skins
```

安装完成后，在 DSH 应用内「插件管理」启用 `dsh-sapphire-skin`（或将其加入对应 profile `package.json` 的 `dsh.profile.bundles`）并重启桌面端即可生效。更多排障细节见 [docs/dev-install.md](./docs/dev-install.md)。

---

## 更新插件

已安装本插件的用户，当有新版本发布时，按你的安装方式执行对应更新命令，然后**重启 DSH 桌面端**即可生效（主题偏好、待办、快捷词、活跃日历与本地壁纸均保存在浏览器本地存储中，**更新不会丢失任何个人数据**）：

- **通过 GitHub 安装的用户**（重新拉取 `main` 最新版本）：
  ```powershell
  $dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
  & $dsh plugin --profile desktop add github:itachi456-glit/dsh-sapphire-skin
  # Web 端把 desktop 换成 web 即可
  ```
- **通过 npm / 插件市场安装的用户**：在 DSH「插件管理」点击更新，或执行：
  ```powershell
  & $dsh plugin --profile desktop add dsh-sapphire-skin@latest
  ```
- **通过本地 `link:` 联调的用户**：在仓库目录 `git pull` 后直接重启 DSH 桌面端即可。

---

## 一键还原与彻底卸载

- **临时还原官方外观**：点击右上角顶栏蓝宝石微按钮（或按 `Alt+Shift+S`）展开工作台，在「系统」页点击「一键还原官方外观」，立即恢复 DSH 原生样式。
- **彻底卸载插件**：在「插件管理」停用插件（所有 DOM、样式表、根属性、CSS 变量、插槽与监听器会通过 `ctx.effect` 立即清空归零），然后执行：

```powershell
& $dsh plugin --profile desktop remove dsh-sapphire-skin
```

---

## 开发与质量门禁

本仓库零运行期第三方依赖，仅使用 Node.js ≥ 22 内置模块完成构建与测试：

```bash
npm run build              # 从 src/client/* 构建紧凑版 lib/client.js
npm run verify             # 形态与同步校验 + 24 项门禁测试（含 WCAG 对比度、零残留与联动渲染测试）
npm run check:originality  # 原创性相似度与命名双门禁
```

---

## 原创性、灵感声明与许可

- 本项目为 **100% 独立原创开发**，采用 [MIT License](./LICENSE) 开源。
- 光学桌面 UI 的交互与分层美学理念受到社区开源项目（如光学桌面主题思路）的启发，但本项目全部源码、样式表、蓝宝石色板、组件结构、图标与架构实现均基于 DeepSeek Harness 官方插件体系完全从零自研，**未复制任何第三方项目的代码、样式表或素材**。
- **可选桌宠联动致谢**：若本机已独立安装社区桌宠插件 [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet)，输入框上沿主角会在运行期按需读取宿主本地提供的透明动作资源实现联动演出（本仓库不包含、不分发任何 `dsh-pet` 原始素材，未安装时自动降级为原创蓝宝石像素小鲸鱼）；其原始角色素材版权归原作者所有，仅供非商用互动。
- 本项目为非官方社区插件，与 DeepSeek 官方及任何参考项目无从属或关联关系。
