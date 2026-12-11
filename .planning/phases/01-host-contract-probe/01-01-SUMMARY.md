---
phase: 01-host-contract-probe
plan: 01
status: complete
completed: 2026-12-11
requirements: [QUAL-04, DOC-03]
---

# 01-01 摘要：双面包骨架与形态校验

## 交付

- `package.json`：双面包清单。`dsh.bundle.patch` → `cordis.patch.yml`；`dsh.client` 声明 `inject`（theme / slots / settings / locale）、`platform: "web"`、`immediately: true`；`exports["./client"]` → `lib/client.js`；无 `dependencies`、无 `prepare` / `prepack`。
- `cordis.patch.yml`：单个 `insert` 块，`id: dsh-skin`（行尾无注释）+ `name: 'dsh-skin'`。
- `lib/index.js`：宿主半，ESM，末尾 `export { apply, inject, name }`，`apply` 无任何宿主侧副作用。
- `lib/client.js`：手写 bundle（IIFE + `window.__ModuleLoader__.load({ id: 'dsh-skin', factory })`），工厂签名 `(require) => module`。
- `scripts/verify-bundle.mjs`：形态门禁（清单字段、patch id、bundle 注册方式、禁 `import`/`export`/`node:`/`!important`、120 KB 体积预算、宿主半导出）。
- `.gitignore`。

## 验证

- `node scripts/verify-bundle.mjs` → `bundle ok`
- 零运行期依赖：无 `dependencies`，`files` 仅含 `lib` / `cordis.patch.yml` / `README.md` / `LICENSE`

## 决策

- **不写 `peerDependencies`**：宿主包由 DSH 提供，参照本机已装插件 `dsh-whale-widget` 的做法，避免安装期 peer 校验失败。宿主模块通过 bundle 工厂的 `require` 获取。
- **v1 不引入打包器**：`lib/client.js` 手写并随仓库提交，形态由校验脚本守住；源码超过约 1500 行时再评估拆分 `src/` + 构建脚本。

## 备注

- 校验脚本首次运行曾误报"宿主半必须导出 apply"：原因是当时 `lib/index.js` 用的是分散的 `export const/function`，已改为与社区一致的 `export { apply, inject, name }`。
