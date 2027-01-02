# 《断弦海峡》远程脚本与世界书上传说明

把本目录下 `scripts/` 与 `worldbook/` 文件夹推送到你的 GitHub 仓库对应路径即可：

- 仓库：`https://github.com/AsakuraLime/1`
- 分支 / 标签：`52f8dfde6b02ed3e3dd07de6cdd776dd3ec2e27b`
- 脚本路径：`cdn/scripts/`
- 世界书路径：`cdn/worldbook/fe2049_worldbook.json`

## 需要上传的文件

- `scripts/fe2049_core.js`（832.2 KB，短哈希 `97784f0863`）
- `scripts/fe2049_armory.js`（478.1 KB，短哈希 `229721ec61`）
- `scripts/fe2049_ui.js`（2437.7 KB，短哈希 `9ebc13844f`）
- `scripts/manifest.json`（清单、更新说明与校验哈希）
- `worldbook/fe2049_worldbook.json`（3301.6 KB，981 条，短哈希 `16b7f00fae`）

## 热更新与刷新缓存提示

- 远程脚本直连 GitHub 自动静默同步最新版本：启动引导器与终端后台会自动读取 `raw.githubusercontent.com/.../main/cdn/scripts/manifest.json` 并加载最新脚本包。
- 终端「检查更新」专门检测远端世界书内容哈希是否变更；仅改脚本时静默同步不弹窗，只有世界书内容真正改动时才弹窗提示玩家拉取替换酒馆世界书。
- 每次小更新递增小版本号（如 `1.4.1`、`1.4.2`），同步推送 `main` 并打上对应 Git 标签（如 `v1.4.1`），即可避免 jsDelivr `@main` 陈旧镜像缓存。

## 本地调试 / 临时换源

- 在浏览器控制台执行 `localStorage.setItem("fe2049_cdn_base", "http://127.0.0.1:PORT/cdn/scripts/")` 后刷新即可临时切到本地或 GitHub Pages 源；执行 `localStorage.removeItem("fe2049_cdn_base")` 恢复默认 4 镜像轮询。
