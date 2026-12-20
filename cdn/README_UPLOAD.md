# 《断弦海峡》远程脚本与世界书上传说明

把本目录下 `scripts/` 与 `worldbook/` 文件夹推送到你的 GitHub 仓库对应路径即可：

- 仓库：`https://github.com/AsakuraLime/1`
- 分支 / 标签：`v3.2.2`
- 脚本路径：`cdn/scripts/`
- 世界书路径：`cdn/worldbook/fe2049_worldbook.json`

## 需要上传的文件

- `scripts/fe2049_core.js`（637.6 KB，短哈希 `4e1c311769`）
- `scripts/fe2049_armory.js`（430.8 KB，短哈希 `eae75f3ac9`）
- `scripts/fe2049_ui.js`（2021.8 KB，短哈希 `a0bc771177`）
- `scripts/manifest.json`（清单、更新说明与校验哈希）
- `worldbook/fe2049_worldbook.json`（3243.4 KB，982 条，短哈希 `fd9640e058`）

## 热更新与刷新缓存提示

- 终端打开后会自动读取 `raw.githubusercontent.com/.../main/cdn/scripts/manifest.json` 检测新版本；无更新静默不弹窗，有更新弹窗提示玩家确认拉取世界书与脚本。
- 每次发版同步推送 `main` 并打上对应 Git 标签（如 `v3.2.2`），即可避免 jsDelivr `@main` 陈旧镜像缓存。

## 本地调试 / 临时换源

- 在浏览器控制台执行 `localStorage.setItem("fe2049_cdn_base", "http://127.0.0.1:PORT/cdn/scripts/")` 后刷新即可临时切到本地或 GitHub Pages 源；执行 `localStorage.removeItem("fe2049_cdn_base")` 恢复默认 4 镜像轮询。
