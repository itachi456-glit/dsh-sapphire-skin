# 本地联调与安装（dsh-sapphire-skin）

## 前置条件

- 已安装 DSH 桌面端，并使用它自带的 `dsh` 命令操作 profile。
- Node.js ≥ 22（仅用于本地构建与跑测试；插件本身零运行期依赖）。
- 仓库已克隆至本地，下文以 `D:/skins` 为例。

### 桌面端自带 `dsh` 命令

```powershell
$dsh = "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd"
& $dsh --version
```

> 若 PATH 中残留旧版 `deepseek-harness\bin\dsh.ps1`，请勿使用；用 npm 单独装的 `dsh` 也无法操作 `desktop` profile。

## 本地 `link:` 联调

如果此前曾安装过旧名 `dsh-skin`，请先卸载旧条目以避免冲突：

```powershell
& $dsh plugin --profile desktop remove dsh-skin
```

再安装新包 `dsh-sapphire-skin`：

```powershell
# 1) 关联本地源码目录
& $dsh plugin --profile desktop add link:D:/skins

# 2) 在 DSH 应用「插件管理」中启用 dsh-sapphire-skin
#    或将 "dsh-sapphire-skin" 加入 ~/.dsh/profiles/desktop/package.json 的 dsh.profile.bundles

# 3) 完全退出并重新打开 DSH 桌面端
#    界面切换为「深海蓝宝」，右上角顶栏出现默认收起的蓝宝石切面微按钮（按 Alt+Shift+S 呼出工作台）
#    开发者工具控制台可通过 window.__dshSapphireSkin 调试，window.__dshSapphireSkinProbe 查看宿主探针
```

Web 端使用同一份 `lib/client.js`：

```powershell
& $dsh plugin --profile web add link:D:/skins
```

## 卸载

```powershell
& $dsh plugin --profile desktop remove dsh-sapphire-skin
```

如手动修改过 `dsh.profile.bundles`，记得同步删除 `"dsh-sapphire-skin"`。

## 修改源码后的开发命令

源码位于 `src/client/*.js`，宿主只读取预构建的 `lib/client.js`：

```powershell
npm run build              # 重新生成 lib/client.js（自动同步 package.json 版本号）
npm run verify             # 校验构建同步性、体积预算、禁止模式 + 跑全部 24 项门禁测试
npm run check:originality  # 原创性门禁（离线可加 --naming-only）
```
