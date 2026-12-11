# 宿主契约结论（dsh-sapphire-skin）

本文记录 `dsh-sapphire-skin` 依赖的 DSH 客户端宿主契约、自动化假宿主验证覆盖范围与真机验收清单。

## 1. 已确认的核心契约

| 契约 | 结论 |
|------|------|
| 包形态 | `"type": "module"`，`main: "lib/index.js"`，`exports["./client"]: "./lib/client.js"`，`dsh.bundle.patch: "./cordis.patch.yml"` |
| Patch 写法 | `- insert:` 中 `id: dsh-sapphire-skin`（必须等于包名且该行末尾无注释） |
| 客户端 bundle | 最外层 IIFE，末尾 `window.__ModuleLoader__.load({ id: 'dsh-sapphire-skin', factory })`，工厂签名 `(require) => module.exports` |
| 双 `inject` 语义 | `package.json` 的 `dsh.client.inject` 写**包名**（模块图预载）；`module.exports.inject` 写**客户端 ctx 服务名** `['theme', 'slots']` |
| `ctx.effect` 契约 | `ctx.effect(fn, label)` **立即执行 `fn`** 并要求返回 disposer 函数，因此写作 `ctx.effect(() => teardown, label)` |
| React 渲染 | 通过 `require('react')` 获取 `createElement`、`useState`、`useEffect`、`useRef`，严格使用 `React.createElement`（不误用 `react/jsx-runtime.jsx`） |
| 主题覆盖 | `ctx.theme.overrideTokens('dsh-sapphire-skin', overrides)`，每个令牌必须映射为 `{ light, dark }` 字符串对 |
| 插槽注册 | `ctx.slots.inject(slotName, function* () { yield slots.register(options, Component) })`，返回的清理函数纳入 `ledger` |

## 2. 自动化门禁覆盖（`npm run verify`）

共 23 项自动化测试 + bundle 同步校验：

- Bundle ID、版本号一致性、`lib/client.js` 与 `src/client/*` 逐字节同步、体积预算（≤ 120 KB）、零 `!important`、零 `:has()`、零全树 `subtree: true` 观察
- 4 套蓝宝石主题 × 2 明暗 × 5 强调色 = 40 组全量 WCAG 2.1 对比度数学门禁
- 真实 `React.createElement` 递归树渲染验证（悬浮微按钮默认收起、展开完整工作台、原生设置页、中英文双语切换）
- 一键还原官方外观（`restoreOfficial`）与重新启用（`enable`）
- 停用/卸载 100% 零残留断言（DOM、双样式表、根属性、CSS 变量 `--dss-right-offset`、插槽数量、监听器、快捷键、全局对象）
- 宿主切字号后字体管理器不冲回旧字号竞态回归
- `ctx.configForms` + `localStorage` 双通道持久化、JSON 导入导出、令牌漂移自检与多皮肤冲突告警

## 3. 真机验收清单

安装至本机 DSH 桌面端（详见 `docs/dev-install.md`）后逐项目测确认：

- [ ] 启动即呈现「深海蓝宝」配色，无首帧闪烁，右下角显示默认收起的蓝宝石微按钮
- [ ] 点击微按钮或按 `Alt+Shift+S` 流畅展开工作台，实时切换 4 套主题 / 5 档强调色 / 3 档圆角 / 动效 / 质感强度
- [ ] 在宿主「外观」切换 浅色 / 深色 / 跟随系统，皮肤与文字可读性无缝跟随
- [ ] 在「沉浸壁纸工作室」测试 3 套蓝宝石预设及导入本地图片/视频，调节模糊 / 亮度 / 护眼遮罩三滑杆
- [ ] 在宿主「设置 → 蓝宝石光学皮肤」测试配置导入导出与中英文切换
- [ ] 点击「一键还原官方外观」立即回到 DSH 原生界面，再点重新启用恢复皮肤
- [ ] 在「插件管理」停用 `dsh-sapphire-skin`，确认所有样式、微按钮、设置页与属性彻底消失无残留
