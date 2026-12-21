# Getting Started

AudioRouter 是 macOS 菜单栏应用，可以把单个应用的音频送到指定输出，而不改变系统默认输出。本文介绍安装、权限和第一次路由的完整流程。

## 1. 下载与安装

1. 前往 [Latest release](https://github.com/jasine/audiorouter/releases/latest)。
2. 下载 `AudioRouter-<version>.dmg`。
3. 打开 DMG，把 `AudioRouter.app` 拖入 `/Applications`。
4. 从「应用程序」启动 AudioRouter。它之后会继续在菜单栏运行；关闭窗口通常不会退出应用。
5. 发布页附有 `SHA256SUMS.txt`。发布 DMG 已使用 Developer ID 签名并通过 Apple 公证。

## 2. 系统要求

- macOS 14.2 或更高版本
- Apple Silicon Mac
- 使用 HomePod/AirPlay 输出时，需要同一局域网中的设备
- 需要屏幕与系统录音权限来捕获并转发选定应用音频
- 只有使用可选应用控制、HomePod 播放控制等功能时，才需要辅助功能权限

## 3. 第一次路由

1. 启动 AudioRouter，并在提示时允许所需权限。
2. 在来源列表中选择正在播放音频的应用。
3. 选择输出：本机扬声器/耳机，或局域网中的 HomePod。
4. 开始这条路由。
5. 如果 macOS 提示授权，请到「系统设置 > 隐私与安全性」中允许，然后返回 AudioRouter 重新开始路由。

## 4. 保存规则与自动接管

AudioRouter 会保存应用到输出的路由规则。下次该应用开始播放时，AudioRouter 会尝试恢复对应输出；可以在菜单栏中查看状态、调整音量或停止路由。

## 5. 了解边界

- 系统默认输出不会被改变；未被选择的应用继续走原输出。
- HomePod 不需要先设成 macOS 系统输出。
- 实时通话、游戏和 AirPlay 延迟不匹配的场景不适合 HomePod 输出。
- 受 DRM 保护的内容、无法可靠归属的浏览器进程，或 WebKit 共享进程场景可能无法路由或需要额外确认。
- 跨 Mac 接管和自动重连依赖本地网络、Bonjour 与两台 Mac 上的新版 AudioRouter。

## 6. 常见问题排查

- **应用没有出现**：先让该应用开始播放，再查看/刷新 AudioRouter 的来源列表。
- **权限已打开但仍失败**：完全退出并重新打开 AudioRouter，然后重新开始路由。
- **找不到 HomePod**：确认 Mac 和 HomePod 在同一局域网，检查本地网络权限，稍后重新扫描。
- **浏览器无法路由**：部分浏览器进程共享音频归属，AudioRouter 会提示风险或限制；详情见 [Known issues](AirPlay2KnownIssues.md)。
- **需要隐私与诊断信息**：见 [Diagnostics and privacy](Diagnostics.md)。
