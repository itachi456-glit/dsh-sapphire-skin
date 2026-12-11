---
phase: 01-host-contract-probe
plan: 02
status: complete-with-blocker
completed: 2026-12-11
requirements: [QUAL-04]
---

# 01-02 摘要：宿主契约探针

## 交付

- `lib/client.js` 内的探针：逐项检测 `ctx.theme`（`getTheme` / `exportInspectTokens` / `overrideTokens` 空层立即撤销 / `register` / `setTheme`）、`ctx.slots.register`、`ctx.configForms`、`ctx.locale`（信息性），以及工厂内 `require` 的 `react` / `react/jsx-runtime` / `@deepseek-ai/dsh-client-ui-primitives`。结果汇总为 `window.__dshSkinProbe`，并 `console.info('[dsh-skin] probe', report)`。
- 可见标记：右下角蓝宝石色 `dsh-skin probe 0.1.0`（独立属性 `data-dsh-skin-probe-marker`），根元素写 `data-dsh-skin-probe="loaded"`。
- `docs/host-contract.md`：已确认契约（逐条标注来源文件）、假宿主验证范围、未验证项与原因、待真机验证清单。

## 验证

- 假宿主 9 项测试全部通过（见 01-03）
- 探针对缺失的 `ctx.theme` 与缺失的宿主模块只记录不抛出

## 阻塞

**真机验证未完成。** 本机 DSH 桌面运行时缺失（`%LOCALAPPDATA%\DSH Tauri` 不存在，`dsh` 报 `Runtime not found`；用系统 Node 绕过时 CLI 的 `asar-native.cjs` 依赖 Electron 专有的 `original-fs`）。因此"link 安装后出现探针标记"与"真实宿主里主题 API 可用"两条成功标准尚未验证，状态记为 `complete-with-blocker`。

## 决策

- 探针调用 `overrideTokens('dsh-skin', {})` 传**空覆盖层**并立即撤销：既验证 API 形态与 disposer，又不产生任何外观改动。
- 标记元素与根元素使用**不同属性**：早期版本两者共用 `data-dsh-skin-probe`，导致清理逻辑的 `querySelectorAll` 会匹配到根元素（真实 DOM 里等于删掉整个文档），已改为 `data-dsh-skin-probe-marker`。
