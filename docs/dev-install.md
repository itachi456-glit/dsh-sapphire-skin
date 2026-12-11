# 本地联调与安装

## 前置条件

- 已安装 DSH 桌面端，并用它自带的 `dsh` 命令操作 profile。
- Node.js ≥ 22（只用于跑校验与测试；插件本身零运行期依赖）。
- 本仓库已克隆到本地，下文以 `D:/skins` 为例。

### `dsh` 命令用哪个

桌面端自带的 CLI 在应用安装目录里，**不在 PATH 上**：

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
& $dsh --version   # 0.2.2-rc.5
```

PATH 上若存在 `deepseek-harness\bin\dsh.ps1`，那是旧版桌面端留下的 shim，会报 `Runtime not found`，不要用。用 npm 单独安装的 `dsh` 也不能操作 `desktop` profile。

## 本地联调（推荐）

`link:` 安装不经过构建脚本，也不会触发 pnpm 的 `allowBuilds` 拦截。

```powershell
# 1) 装依赖（dsh plugin 只是把参数转发给 profile 目录里的 pnpm）
& $dsh plugin --profile desktop add link:D:/skins

# 2) 登记 bundle —— 这一步 CLI 不会做，二选一：
#    a) 在应用内「插件管理」里启用 dsh-skin
#    b) 手动把 "dsh-skin" 加进 ~/.dsh/profiles/desktop/package.json 的 dsh.profile.bundles

# 3) 完全退出并重新打开桌面端，然后在界面右下角找蓝宝石色的 "dsh-skin probe 0.1.0" 标记
#    打开开发者工具，在控制台查看 [dsh-skin] probe 报告，或执行 window.__dshSkinProbe

# 卸载
& $dsh plugin --profile desktop remove dsh-skin
# 记得同时从 dsh.profile.bundles 里删掉 dsh-skin
```

Web 端回归用同一份 `lib/client.js`：

```powershell
& $dsh plugin --profile web add link:D:/skins
```

## 常见故障

| 现象 | 原因 | 处理 |
|------|------|------|
| `cannot resolve profile bundle "xxx"` | profile 里残留指向已删除目录的 `link:` 依赖或 bundle 条目 | 从 profile `package.json` 的 `dependencies` 与 `dsh.profile.bundles` 里删掉这些条目 |
| `ERR_PNPM_EPERM ... rename 'xxx_tmp' -> 'xxx'` | `node_modules` 里存在指向已删除目录的 junction，pnpm 覆盖不了 | 关掉桌面端后删除这些失效 junction，再重跑安装 |
| 装完依赖但插件不加载 | 包名没进 `dsh.profile.bundles` | 在应用内启用，或手动加进 bundles |

排查时注意：profile 的 `cordis.patch.yml` 只放用户级覆盖，插件自己的 patch 由各 bundle 包自带（`dsh.bundle.patch`），不需要手工抄进去。

## 用户安装

```powershell
# GitHub
& $dsh plugin --profile desktop add github:itachi456-glit/dsh-skin

# npm
& $dsh plugin --profile desktop add dsh-skin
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

真机验证清单见 `docs/host-contract.md` 第 4 节。
