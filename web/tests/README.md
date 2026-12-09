# Browser queue regression tests

From the repository root, run:

```sh
node web/tests/queue-behavior.cjs web/public/app.js
```

The 29 offline behavior cases execute the actual browser script in a Node VM with DOM, audio, and network fixtures. They cover album pagination, cross-page playback, queue isolation, stale responses, failure handling, and saved state. They do not validate real media decoding, account entitlements, upstream availability, or long-duration playback.


## 专辑目录 v2 契约

运行 `node web/tests/album-tracks-contract.mjs`。13 项测试导入真实 `web/lib/xmly.js` 的 `albumTracks`，只替换 fetch；覆盖主接口、单页按需、字段归一、未知总数、动态后续页及网络/HTTP/JSON/API/空目录降级。不使用真实账号、Cookie 或媒体签名 URL。

传入一个源码路径可作行为对照：`node web/tests/album-tracks-contract.mjs /path/to/baseline/xmly.js`。离线通过不等于上游全部内容或长时间收听已经验证。
