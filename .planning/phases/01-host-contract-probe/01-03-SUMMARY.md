---
phase: 01-host-contract-probe
plan: 03
status: complete
completed: 2026-12-11
requirements: [QUAL-06]
---

# 01-03 摘要：副作用账本、幂等与无残留

## 交付

- `lib/client.js`：模块级 `activeTeardown`（重复 `apply` 前先还原上一次）；`createLedger()` 收集所有清理函数，逆序执行；`ctx.effect(teardown, 'dsh-skin: teardown')` 托管；DOM 侧先清历史标记作为第二层保险。
- `test/harness.mjs`：假宿主。`new Function('window', code)` 执行 bundle，捕获 `__ModuleLoader__.load`，提供 `require` 桩、最小 DOM（`createElement` / `appendChild` / `remove` / 属性 / `querySelectorAll('[attr]')`）、`ctx`（`theme` / `slots` / `configForms` / `effect`）。
- `test/probe.test.mjs`：9 项测试。

## 验证

`node --test "test/**/*.test.mjs"` → 9 pass / 0 fail，覆盖：

1. 以 `id: 'dsh-skin'` 注册并导出 `apply`
2. `apply` 挂唯一标记 + 根属性 + 报告
3. 主题探针四项链路通过，令牌数 107，空覆盖层已撤销（覆盖层计数归零）
4. slot 与设置能力被记录
5. 连续 `apply` 三次仍只有一个标记
6. 停用后标记、根属性、全局报告全部消失
7. 停用后再 `apply` 仍只有一个标记
8. 缺 `ctx.theme` 不抛错
9. 宿主模块缺失只记录不抛出

## 决策

- 测试脚本用 `node --test "test/**/*.test.mjs"`：本机 Node v22 下 `node --test test/` 会把目录当模块解析而失败。
- 账本清理函数逐个 try/catch：单个清理失败不应阻断其余还原。
