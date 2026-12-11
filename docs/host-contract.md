# 宿主契约结论

阶段 1 的目标是把"DSH 插件到底长什么样"这件事从猜测变成证据。本文记录三类信息：已确认的契约、假宿主验证覆盖的范围、以及**尚未在真实宿主验证**的项。

## 1. 已确认的契约

每条都标注了来源文件，均为本机已安装的官方包或社区插件（只读取其形态，未复制其代码）。

| 契约 | 结论 | 来源 |
|------|------|------|
| 包类型 | `"type": "module"`，`main` 指向宿主半入口 | `~/.dsh/profiles/desktop/node_modules/dsh-pet/package.json`、`dsh-better-sidebar/package.json` |
| 浏览器半入口 | `exports["./client"]` 指向 `lib/client.js` | 同上 |
| bundle 声明 | `dsh.bundle.patch: "./cordis.patch.yml"` | 同上 |
| patch 写法 | `- insert:` 块内 `id`（必须等于包名、该行不能有行尾注释）+ `name` | `dsh-pet/cordis.patch.yml` 的注释说明 |
| 客户端 bundle 形态 | 最外层 IIFE，末尾 `window.__ModuleLoader__.load({ id, factory })`；工厂签名为 `(require) => { const module = { exports: {} }; ...; module.exports = { apply, inject, name }; return module.exports }` | `dsh-pet/lib/client.js`（第 18551 行起与文件末尾） |
| 工厂内取宿主模块 | `require("react")`、`require("react/jsx-runtime")`、`require("@deepseek-ai/dsh-client-ui-primitives")` 可用，缺失时自行 try/catch 降级 | `dsh-pet/lib/client.js` 第 18552–18580 行 |
| 副作用回收 | `ctx.effect(fn, label)`，停用时由宿主调用 | `dsh-pet/lib/client.js` 末尾 |
| 宿主半导出 | ESM，末尾 `export { apply, inject, name }` | `dsh-pet/lib/index.js`、`dsh-better-sidebar/lib/index.js` |
| 客户端清单字段 | `dsh.client` 支持 `inject` / `platform: "web"` / `immediately: true` | `@deepseek-ai/dsh-client-ui-theme/package.json` |
| 两个 inject 的语义（真机踩坑后修正） | `package.json` 的 `dsh.client.inject` 写**包名**，宿主据此把依赖行提前加载进模块图；bundle 里 `module.exports.inject` 写**客户端 ctx 的服务名**，客户端 Loader 等这些服务全部就绪才激活 fiber。写成包名会让 fiber 永远 pending、`apply` 永不执行 | `@deepseek-ai/dsh-client-modules/lib/index.js` 的 `resolveMeta` / `graphRow`；`dsh-pet/lib/client.js` 第 18586–18594 行（`["slots","locale","connection","remote","remote.commands","commandUi"]`） |
| 主题服务 | `ctx.theme` 是 `ThemeRuntime`：`register(definition) => dispose`、`overrideTokens(source, tokens) => dispose`、`getTheme()`、`setTheme(id)`、`setFontSize(px)`、`exportInspectTokens()`；变更事件为 `theme/change` | `@deepseek-ai/dsh-client-ui-theme/lib/types/client/index.d.ts` 第 84–178 行 |
| 令牌目录 | 别名层为 `--dsw-alias-*`，本机版本共 107 个 | 从 `@deepseek-ai/dsh-client-ui-theme/lib/client.js` 提取 |
| slot 注册 | `ctx.slots.register(slotId, options, component)` | `@deepseek-ai/dsh-client-ui-slots/README.zh.md` |

本仓库据此实现的对应物：`package.json`、`cordis.patch.yml`、`lib/index.js`、`lib/client.js`，并由 `scripts/verify-bundle.mjs` 持续校验形态。

## 2. 假宿主验证覆盖了什么

`test/harness.mjs` 在 Node 里加载 `lib/client.js`，提供 `window.__ModuleLoader__`、最小 DOM、`ctx`（`theme` / `slots` / `configForms` / `effect`）与 `require` 桩。`test/probe.test.mjs` 共 9 项，全部通过：

- bundle 以 `id: 'dsh-skin'` 注册并导出 `apply`
- `apply` 挂出唯一标记、写入根属性、发布 `window.__dshSkinProbe` 报告
- 主题探针：`getTheme` / `exportInspectTokens`（107 个令牌）/ `overrideTokens` 空层立即撤销，覆盖层计数归零
- slot 与设置能力被记录
- 重复 `apply` 三次仍只有一个标记
- 停用后标记、根属性、全局报告全部消失
- 停用后再 `apply` 仍只有一个标记
- 缺少 `ctx.theme` 时不抛错，报告标记失败
- 宿主模块（react 等）缺失时只记录不抛出

这些测试证明的是**我们自己的代码**在契约假设成立时的行为，不等于宿主行为已被证实。

## 3. 真机验证进展

**当前状态：宿主半已在真机加载；客户端半曾因 inject 语义用错而未激活，已修正待复验。**

已确认的事实：

- 桌面端自带 CLI 在 `...\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`（0.2.2-rc.5）；PATH 上的 `deepseek-harness\bin\dsh.ps1` 是旧 shim，指向已删除的 `DSH Tauri` 目录。
- `desktop` profile 原本残留 8 个指向已删除目录的旧 Tauri 依赖与 bundle 条目，导致插件管理器的 reconcile 报 `cannot resolve profile bundle "dsh-taiwind"`；清理这些条目与失效 junction 后，`dsh plugin --profile desktop add link:D:/skins` 成功。
- `dsh plugin` 只是把参数转发给 profile 目录里的 pnpm，**不会**登记 bundle；把 `dsh-skin` 写进 `dsh.profile.bundles` 后，应用的「插件」页面能看到 `dsh-skin` 且为启用状态 —— 说明宿主半（`lib/index.js`）已被 Loader 加载。
- 客户端半当时**没有**出现探针标记。根因：bundle 里 `module.exports.inject` 写成了包名，而客户端 Loader 把它当成 ctx 服务名等待，fiber 永远 pending，`apply` 从未执行。已改为 `inject: []`（阶段 1 不依赖任何服务），并在探针里用 `ctx.get(name)` 记录真实存在的服务名。

## 4. 待真机验证清单

按 `docs/dev-install.md` 执行并逐条打勾：

- [x] `dsh plugin --profile desktop add link:D:/skins` 成功，`dsh.profile.bundles` 出现 `dsh-skin`，应用插件页可见且启用
- [ ] 刷新页面后右下角出现蓝宝石色的 `dsh-skin probe 0.1.0` 标记
- [ ] 控制台输出 `[dsh-skin] probe`，且 `theme.service` / `theme.getTheme` / `theme.exportInspectTokens` / `theme.overrideTokens` 全部为 `ok: true`
- [ ] `window.__dshSkinProbe.tokens` 是正数（本机预期 107）
- [ ] `window.__dshSkinProbe.services` 记录真实存在的服务名（`theme` / `slots` / `configForms` / `locale` / `settings` / `modules` / `connection` / `remote`）
- [ ] `require:react` 与 `require:react/jsx-runtime` 为 `ok: true`
- [ ] 在插件页停用后标记消失、`html` 上的 `data-dsh-skin-probe` 属性消失；重新启用后恢复
- [ ] `dsh plugin --profile web add link:D:/skins` 同样通过

若插件仍然没有标记，优先看控制台是否有 `client-modules: could not load "dsh-skin"` 之类的报错：那是模块图或 bundle 传输层面的问题，而不是我们的代码。
