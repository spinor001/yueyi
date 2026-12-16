# 悦己

《思维机器》中文精读应用，收录全书总结、引言与 23 章解析、黄仁勋的人生与财富曲线、英伟达发展历程和管理战略。支持连续阅读、搜索、收藏、划线、批注与 Markdown 导出。

**[下载 Android 安装包](https://github.com/spinor001/yueji/releases/download/v1.0.0/ThinkingMachine.apk)**　·　**[打开手机网页版](https://thinking-machine-reader-zh8.duskyhymn8.chatgpt.site/)**　·　[查看发布记录](https://github.com/spinor001/yueji/releases)

Android 和网页版的图标名称为「思维机器」，苹果原生工程的显示名称为「悦己」。

## 安装方式

### Android 手机和平板

适用于 Android 8.0 及以上，建议使用更新版 Android System WebView。已在 Android 15 模拟器上验证安装与启动。

1. 无需登录 GitHub。点击上方 **下载 Android 安装包**，或在 [v1.0.0 的 Assets](https://github.com/spinor001/yueji/releases/tag/v1.0.0) 中选择 `ThinkingMachine.apk`。两个 Source code 压缩包仅供开发者使用。
2. 下载完成后，从「文件」的「下载」目录打开 APK。若系统提示安装权限，确认来源后按系统提示允许本次使用的浏览器或文件管理器安装，完成后可关闭该权限。
3. 点击「安装」，完成后打开「思维机器」。内容已内置，首次打开即可离线阅读。

如果设备不允许安装 APK，可用 Chrome 打开[公开网站](https://thinking-machine-reader-zh8.duskyhymn8.chatgpt.site/)，点击「安装应用」或从浏览器菜单选择「安装应用」「添加到主屏幕」。

### iPhone 和 iPad

**直接使用** · 通过 Safari 安装网页应用（PWA），无需下载 ZIP。

1. 用 **Safari** 打开[悦己在线版](https://thinking-machine-reader-zh8.duskyhymn8.chatgpt.site/)。如果在微信等应用内打开，请先切换到 Safari。
2. 轻点「分享」，选择「添加到主屏幕」。如有「作为网页 App 打开」选项，请保持开启，然后点「添加」。
3. 回到主屏幕，联网启动「思维机器」让资源完成缓存。首次离线使用前，可断网重新打开确认。系统清理缓存后需再次联网加载。

**苹果原生工程** · 面向开发者，适配 iOS 16 和 iPadOS 16 及以上。支持离线阅读、横竖屏和系统分享导出。以下 ZIP 需要编译，尚未签名或经过苹果设备验证。

- [iPhone 与 iPad 通用 Xcode 工程](https://github.com/spinor001/yueji/releases/download/v1.0.0/Yueji-iPhone-iPad-Xcode.zip)
- [iPad Swift Playgrounds 工程](https://github.com/spinor001/yueji/releases/download/v1.0.0/Yueji-iPad.swiftpm.zip)
- [编译、签名与真机运行步骤](apple/README.md)

### 其他设备

在浏览器中打开[在线版](https://thinking-machine-reader-zh8.duskyhymn8.chatgpt.site/)。浏览器支持安装时可通过菜单安装，否则可以直接在线阅读。外部参考链接需要网络连接。

## 阅读与备份

- 打开「逐章精读」可连续滚动。安装版顶部「目录」可直接定位章节。
- 选中正文，点击「划线」或「写笔记」。在「读书笔记」中可以查看、编辑或跳回原文。
- 在「读书笔记」的「离线复习」下点击「下载 Markdown 笔记」，选择保存位置。APK、浏览器与主屏幕应用之间不会自动同步。卸载或清除应用数据前请先导出。导出的文件可直接阅读，暂不支持回导。

<img src="preview.png" width="300" alt="思维机器安卓首页和底部导航">

## 开发与校验

`www/` 是共享网页及离线资源，`android/` 是 Android 外壳和图标。仓库不包含签名私钥、用户笔记或原书 PDF。

在 Linux 上，把发行页中的 APK 和 SHA256SUMS 下载到同一目录，运行 `sha256sum -c SHA256SUMS` 可校验文件完整性。

本地预览可在项目根目录执行 `python3 -m http.server 8000 --directory www`，打开 http://localhost:8000 。网页应用部署需使用 HTTPS，站点根目录对应 `www/`。更新离线资源时同步递增 `www/sw.js` 中的缓存版本。

Android 构建使用 Linux、JDK 11、Android SDK Platform 35、Build Tools 35.0.0 和 zip。在 Bash 中设置好 ANDROID_HOME 后，使用自己的签名密钥构建。

```bash
export SIGNING_KEY="$HOME/reader.p12"
# 仅首次生成个人测试密钥时运行下一行
keytool -genkeypair -alias reader -keyalg RSA -keysize 3072 -validity 10000 -keystore "$SIGNING_KEY" -storetype PKCS12
read -rsp "签名密码 " KEY_PASS
export KEY_PASS
./build.sh
unset KEY_PASS
```

输出为 `ThinkingMachine.apk`。更新已安装的发行版需要使用相同签名并递增版本号。个人测试密钥构建的包不能覆盖原签名版本。

## 支持悦己

如果「悦己」对你有帮助，欢迎用微信或支付宝扫码打赏，支持后续开发与维护。感谢你的支持！

<p align="center">
  <img src="docs/support.jpg" width="560" alt="悦己打赏二维码，左侧微信，右侧支付宝">
</p>
