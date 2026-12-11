# 本地联调与安装

## 前置条件

- 已安装 DSH 桌面端。桌面版自带 `dsh` 命令（应用菜单里有 "Manage dsh Command…"）；**用 npm 单独安装的 `dsh` 不能操作 `desktop` profile**。
- Node.js ≥ 22（只用于跑校验与测试；插件本身零运行期依赖）。
- 本仓库已克隆到本地，下文以 `D:/skins` 为例。

## 本地联调（推荐）

`link:` 安装不经过构建脚本，也不会触发 pnpm 的 `allowBuilds` 拦截。

```powershell
# 桌面端
dsh plugin --profile desktop add link:D:/skins

# 重启桌面端，然后在界面右下角找蓝宝石色的 "dsh-skin probe 0.1.0" 标记
# 打开开发者工具，在控制台查看 [dsh-skin] probe 报告，或执行 window.__dshSkinProbe

# 卸载
dsh plugin --profile desktop remove dsh-skin
```

Web 端回归用同一份 `lib/client.js`：

```powershell
dsh plugin --profile web add link:D:/skins
```

## 用户安装

```powershell
# GitHub
dsh plugin --profile desktop add github:itachi456-glit/dsh-skin

# npm
dsh plugin --profile desktop add dsh-skin
```

git 安装时，如果包带构建脚本，pnpm 会拦截并打印需要批准的 key；本仓库**不依赖任何安装期构建脚本**（没有 `prepare` / `prepack`），所以正常情况下不会被拦。若仍然被拦，把 pnpm 打印的 key 加进对应 profile 的 `pnpm-workspace.yaml` 的 `allowBuilds`。

## 预构建产物约定

- `lib/index.js` 与 `lib/client.js` 是**手写并随仓库提交**的产物，v1 不引入打包器。
- 仓库里的 `scripts/` 只有校验与测试脚本（`verify-bundle.mjs`、`originality-check.mjs`），没有任何安装期必须执行的构建步骤。
- 改动 `lib/client.js` 后请运行：

```powershell
npm run verify            # bundle 形态校验 + 假宿主测试
npm run check:originality # 原创性检查（可用 --ref 指定本地参考仓库）
```

## 当前环境限制

如果执行 `dsh` 报 `Runtime not found. Please run DeepSeekRuntime Desktop to install it first.`，说明本机的 DSH 桌面运行时缺失（`%LOCALAPPDATA%\DSH Tauri` 不存在）。此时：

- 无法做真机验证，`link:` 安装也执行不了；
- 仍然可以运行 `npm run verify` 做形态与行为自检；
- 恢复方式：重新安装 / 启动 DSH 桌面端，让它重新生成运行时与 `dsh` 命令。

真机验证清单见 `docs/host-contract.md` 第 4 节。
