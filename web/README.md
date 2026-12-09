# XMPlus 浏览器网页版

本 fork 的 `web/` 是独立的 Node.js 服务，使用浏览器原生页面，不是 Flutter Web。仓库同步上游 Android / Windows 源码，并不表示上游的每项原生功能都已移植到网页。

## 使用

需要 Node.js 20.19.2 或更高版本，以及 `zip` 命令（用于批量下载打包）。不需要 npm 安装或 Flutter 编译。

在仓库根目录运行：

```sh
HOST=127.0.0.1 PORT=38110 XMPLUS_DATA_DIR=/path/to/private-state node web/server.mjs
```

然后打开 `http://127.0.0.1:38110/`。局域网部署时，把 `HOST` 改为服务器实际的内网 IPv4 地址；只在可信内网使用，不要直接开放到公网。示例服务文件位于 `web/deploy/xmplus-web.service`，使用前核对其中路径、监听地址和状态目录。

网页本身不另设访问密码，也不强制 HTTPS。喜马拉雅扫码登录是内容账号登录，与网页访问密码不同；未登录可收听允许匿名访问的内容，已购或会员内容仍以账号实际权益为准。

账号会话、收藏、听过记录和下载任务保存在 `XMPLUS_DATA_DIR`。每个浏览器使用独立会话；不同服务器之间不会自动共享账号或记录。请勿提交状态目录、Cookie、令牌或真实账号备份。

## 目录与连续播放

- 搜索专辑或声音，按需读取专辑目录，不一次抓取整本音频。
- 专辑播放队列与当前浏览的专辑分离；支持跨页上一集、下一集和自然结束续播。
- 总集数未知时依照动态后续页提示继续，不把当前页条数当作全书集数；重复页或空末页停止，不循环回第一集。
- 可以按目录序号定位页码；目录序号不一定与节目标题中的章节编号一致。
- 本地收藏、历史、倍速、音量、主题和下载功能保留。批量下载仍限每批 40 首，不照搬原生客户端的整本下载机制。

## 验证

从仓库根目录执行：

```sh
node --check web/server.mjs
node --check web/lib/xmly.js
node --check web/public/app.js
node web/tests/queue-behavior.cjs web/public/app.js
node web/tests/album-tracks-contract.mjs
```

跨页行为回归有 29 项，执行实际前端脚本；目录接口契约另有 13 项，执行真实 `albumTracks` 函数并替换网络请求。目录主路已同步到 `/mobile/v1/album/track/v2`；失败保留 revision 降级，总数为 0 时按未知处理。离线回归不等于真实喜马拉雅账号、全部作品、实体手机或整夜播放的验收；这些需按实际部署环境另测。

许可及第三方来源见仓库根 `LICENSE`、`NOTICE` 与 `web/licenses/`。请遵守内容版权与平台规则，不绕过付费或账号权限。
