---
phase: 01-host-contract-probe
plan: 04
status: complete
completed: 2026-12-11
requirements: [DOC-03]
---

# 01-04 摘要：联调链路与预构建约定

## 交付

- `docs/dev-install.md`：前置条件（桌面版自带 `dsh`、npm 装的 `dsh` 不能操作 `desktop` profile、Node ≥ 22）；`link:` 联调与卸载命令；Web 端回归；GitHub / npm 安装命令与 `allowBuilds` 说明；预构建产物约定；当前环境限制与恢复方式。
- 确认 `package.json` 无 `prepare` / `prepack`，`files` 含 `lib`，`lib/index.js` 与 `lib/client.js` 已纳入 git。

## 验证

- `git ls-files lib` 列出两个入口文件
- 文档命令与本机 profile 名称一致（`desktop` / `web`）

## 备注

- 文档明确写出当前限制：本机桌面运行时缺失时 `dsh` 报 `Runtime not found`，此时无法真机验证，只能跑 `npm run verify`。
