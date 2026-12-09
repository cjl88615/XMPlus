<div align="center">
  <img width="160" height="160" src="assets/branding/xmplus.png" alt="XMPlus">
  <h1>XMPlus</h1>
  <p>使用 Flutter 开发的喜马拉雅第三方下载与收听客户端</p>

  [![Android CI](https://github.com/teikengstudio/XMPlus/actions/workflows/android.yml/badge.svg)](https://github.com/teikengstudio/XMPlus/actions/workflows/android.yml)
  [![GitHub release](https://img.shields.io/github/v/release/teikengstudio/XMPlus)](https://github.com/teikengstudio/XMPlus/releases/latest)
  [![GitHub downloads](https://img.shields.io/github/downloads/teikengstudio/XMPlus/total)](https://github.com/teikengstudio/XMPlus/releases)
  [![License](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue)](LICENSE)
</div>

<br/>

> [!IMPORTANT]
> 请不要在国内社交媒体(包括但不限于Bilibili 小红书 贴吧)传播本应用。
> 您将本应用分享给他人时应当主动告知此事！

## 下载

从 [Releases](https://github.com/teikengstudio/XMPlus/releases) 下载。

从[莘应用资源站](https://xinappstore.qiumingsanyu.top/app/1661)下载(大陆推荐)

## 编译

```sh
flutter pub get --enforce-lockfile
bash tool/build_android_media.sh
flutter build apk --release --split-per-abi --no-pub
```


Windows 构建命令见 `licenses/native/SOURCE-MATERIALS-INCOMPLETE.txt`。


## 许可与安全

项目按 [AGPL-3.0-or-later](LICENSE) 提供。第三方组件保留各自许可与版权声明，详见 [NOTICE](NOTICE) 和 `licenses/`。

本项目与喜马拉雅无隶属、合作或背书关系。请遵守平台规则、版权及当地法律。反馈问题时请附应用日志

## 致谢与交流

- [PiliPlus](https://github.com/bggRGjQaUbCoE/PiliPlus)：界面与 Windows runner 参考。
- [LinuxDo](https://linux.do/)
- [Flutter](https://flutter.dev/) · [media-kit](https://github.com/media-kit/media-kit) · [Dio](https://pub.dev/packages/dio) · [FFmpeg](https://ffmpeg.org/)
- [GitHub Issues](https://github.com/teikengstudio/XMPlus/issues) · [Telegram](https://t.me/+csbfHjIyqkoyNDA1)


## 本 fork 的浏览器网页版

本仓库在上游 Android / Windows 客户端之外保留独立的 `web/` 服务，可在可信局域网用浏览器搜索、收听、收藏和下载。无需 Flutter 编译，网页不另设访问密码，也不强制 HTTPS；喜马拉雅内容账号仍通过正规扫码登录，收听范围以实际权益为准。

本次已同步上游 v1.2.7 源码；网页版本独立为 1.0.1，更新专辑目录 v2 接口，并保留跨页连续播放与旧接口降级。两者版本和功能范围不同，不能将原生客户端的全部改动视为网页已实现。安装、状态目录、功能边界和测试命令见 [网页版说明](web/README.md)。
