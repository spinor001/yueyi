# 悦己 · iPhone 与 iPad

想在手机上直接阅读，请用 Safari 打开[悦己在线版](https://thinking-machine-reader-zh8.duskyhymn8.chatgpt.site/)，轻点「分享」→「添加到主屏幕」。首次联网启动以缓存内容。

本目录是 iOS 16 / iPadOS 16 及以上的通用应用工程。SwiftUI 管理窗口和安全区域，WKWebView 加载包内 www 目录。无需服务器即可打开引言、23 章解析和交互图表。外部资料链接通过系统浏览器打开。笔记仅在本机保存，在读书笔记页选择「下载 Markdown 笔记」，再用系统分享菜单保存到「文件」。网页版、原生版和其他设备之间不自动同步。

## 在 Mac 上运行 iPhone 或 iPad 版

1. 下载并解压 [Xcode 工程](https://github.com/spinor001/yueji/releases/download/v1.0.0/Yueji-iPhone-iPad-Xcode.zip)，或克隆仓库的 main 分支。保留 apple 和 www 两个目录的相对位置。
2. 使用 Xcode 16 或更高版本打开 apple/Yueji.xcodeproj，选择 Yueji 和 iPhone 或 iPad 模拟器，按 ⌘R 运行。
3. 如要在自己的真机运行，在 Xcode 中登录 Apple 账号，选择 Yueji Target 的 Signing & Capabilities，选中自动签名，指定自己的 Team 和可用的 Bundle Identifier。连接并选择设备，按 ⌘R，按系统提示完成设备授权。

## 在 iPad 上打开工程

下载 [Swift Playgrounds 工程](https://github.com/spinor001/yueji/releases/download/v1.0.0/Yueji-iPad.swiftpm.zip)，在「文件」里解压，使用支持 App 工程的 Swift Playgrounds 打开 Yueji.swiftpm，点击运行。此包仅供开发测试。iPhone 无法直接安装这个 ZIP。

## 校验与打包

在 macOS 上可从仓库根目录执行以下命令检查模拟器构建。

```bash
xcodebuild -project apple/Yueji.xcodeproj -scheme Yueji -configuration Debug -destination 'generic/platform=iOS Simulator' CODE_SIGNING_ALLOWED=NO build
```

完整仓库中运行 `python3 apple/package.py` 可重新生成两个工程压缩包。发布页提供源码，不含 Apple 签名、IPA 或 TestFlight 邀请。当前版本仅通过静态检查，尚未在 Xcode、Swift Playgrounds 或苹果真机中验证。
