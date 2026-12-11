---
phase: 01-host-contract-probe
plan: 05
status: complete
completed: 2026-12-11
requirements: [ORIG-01, ORIG-02, ORIG-03]
---

# 01-05 摘要：原创性基线检查

## 交付

- `scripts/originality-check.mjs`：
  - 参考仓库来源优先级：`--ref <path>` > `DSH_SKIN_REF_REPO` > 克隆到系统临时目录；**克隆失败以退出码 2 结束，不允许"跳过即通过"**。
  - 扫描本仓库 `lib/`、`src/`、`scripts/`、`test/` 与根目录的 `.json` / `.yml` / `.css` / `.js` / `.mjs` / `.ts`（排除 `.planning/`、`docs/`、`node_modules/`、`.git/`）。
  - 去注释与空白后按 5 词滑窗取 shingle，逐文件对参考仓库计算包含率与 Jaccard；包含率 ≥ 0.6 或 Jaccard ≥ 0.35 判命中。
  - 命名检查：实现代码中不得出现参考项目的产品名与主题名（脚本自身豁免，因为它必须写出参考仓库地址）。
- `LICENSE`：MIT，版权行 `Copyright (c) 2026 dsh-skin contributors`。

## 验证

- 当前仓库：`originality ok（扫描 8 个文件，对照 605 个参考文件）`
- 反向验证：把参考仓库 `style.css` 前 80 行植入 `lib/__planted.js` 后，脚本以非 0 退出并报告 `相似度命中：lib/__planted.js ↔ style.css (包含率 1.00，Jaccard 0.08)` 与两条命名命中；删除植入文件后恢复 `originality ok`。

## 决策

- 相似度用**包含率**为主判据：整段复制时 Jaccard 会被参考文件的大体量稀释（实测仅 0.08），包含率能稳定抓到"我们的文件整段来自参考文件"。
- `docs/` 与 `.planning/` 不参与扫描：文档需要正当引用参考项目名称，规划文档记录的是研究结论而非实现。
