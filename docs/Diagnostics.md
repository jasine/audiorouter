# 应用诊断与 Sentry

## 项目与开关

- Organization: `context-tech-gq`；team: `context-tech`；project: `audio-selector`。
- Platform: `apple-macos`；project ID: `4512317680451584`；region: US。
- 公共客户端 DSN 固定在 `Sources/AudioRouterDiagnostics/Diagnostics.swift`。DSN 不是后台管理 token；不要把 `SENTRY_AUTH_TOKEN` 放到应用、源码或配置包。
- Cocoa SDK 固定为 `9.31.0`；GUI 和自有 `audio-router` helper 共用一个隐私封装，各进程分别初始化。
- **默认关闭**。首次启动征求选择；设置 → 诊断可随时更改。普通界面不提供制造测试错误的功能。
- 普通 CLI 即使磁盘已有 consent 也不会自动启用；只有应用启动 helper 时传入启用环境标志，并且 helper 再次验证磁盘 consent 才启动 SDK。
- 同意记录：`~/Library/Application Support/AudioRouter/Diagnostics/consent.json`，目录 0700、文件 0600、原子提交；无效/缺失文件均视为不同意。
- GUI 使用独立 SDK cache；helper 使用最多 32 个带 flock 排他锁的持久 cache 槽位，退出或崩溃后释放锁，后续 helper 复用并重试离线 envelope（不按 PID 创建永不复用的孤立 cache；超出槽位容量时不启动 SDK）；运行中的 helper 每秒检查撤回。撤回会停止新的上报并清理诊断 cache；已经上传或已在传输中的报告不能撤回，不修改路由、音频或 Keychain。保存失败会在设置中反馈，不谎称已修改持久偏好。

- helper 正常完成或主动终止时最多等待 2 秒 flush；仅顶层异常退出最多等待 10 秒，以提高冷启动时错误送达机会。这会增加失败退出的等待时间，但不在实时音频回调执行，也不保证网络不可用时立即送达；未送达 envelope 留在可复用缓存中供后续重试。

## 覆盖范围

| 路径 | 诊断信号 | 边界 |
|---|---|---|
| GUI 生命周期 | 启动、可见性、退出及退出清理失败 | 不记录窗口内容 |
| 权限 | 授权结果、状态变化、通知权限 API 错误 | 不增加权限请求；用户拒绝不是异常 |
| 设置/连接配置 | 载入、保存、删除失败与损坏数据 | 不发送配置原文 |
| 标准路由 | 启停、失败状态、控制失败、回退和进程重绑定 | 不发送源应用 bundle ID 或设备身份 |
| 网络/发现 | 网络可用性变化、重连开始、发现结果数量、解析/执行失败 | 不发送 IP、MAC、设备名或 Bonjour 原文 |
| 文件/缓冲播放 | 输入准备、启动、控制、停止、生命周期错误 | 不发送文件名、音频、标签或封面；主动停止过滤错误 |
| 配对 | begin/verify/PIN 提交/完成/取消，存储错误及失败状态 | 不发送 PIN、密码、Keychain 或配对材料；不自动配对 |
| 直接实时播放 | 启动请求、helper 生命周期、手动停止、接管、恢复失败 | 不在音频渲染回调埋点 |
| helper | launch、timeout、非零退出、强制清理、CLI 顶层异常 | 不发送 arguments、stdout/stderr 或原始日志 |
| Swift 路由 helper | 子进程启动、路由控制、退出/清理错误在宿主侧归类 | 默认无 OwnTone 或特权 PTP daemon；不采集原始协议/媒体内容 |
| Sparkle | 启动错误、检查、找到更新、准备安装、更新周期错误 | 无更新、取消安装不是 issue；不发送 appcast 内容 |
| Native SDK | 崩溃、未处理 NSException、GUI 超过 5 秒的 hang 配置 | SIGKILL、被 OS 强行杀死等不可保证捕获；未通过主动崩溃验证 |

手动 transaction 采样率 **20%**，主要测量发现、播放启动调用、配对命令、控制命令、更新初始化和 helper 运行生命周期。它们不是物理发声延迟或精确实时音频性能测量。自动 UI/network/file-IO tracing、自动 breadcrumbs、SDK logs/metrics、截图/视图树均未启用（截图/视图树选项在 macOS 本身不可用）。

错误采样 100%，但同一进程相同 operation/reason/type/code **每分钟最多一次**，限流键容量 256，离线 cache 最多 30 个 envelope、breadcrumbs 最多 150 条。取消保留固定状态 breadcrumb，不制造异常。

## 数据最小化

只允许：固定 operation、phase、mode、reason、component、布尔状态、数值计数/退出码/错误码、静态错误类型、应用和 OS 版本、时间与符号化必需的二进制标识/地址。

- 原始 `Error` 不传给 SDK；捕获前创建安全的 synthetic NSError，仅保留类型、数值 code 和固定业务分类。
- `beforeSend` 清除 user/request/serverName/extra、敏感 context、异常详情、thread name、绝对路径、源码片段和局部变量；debug image 仅保留 basename 与 UUID/地址。固定的 exception title 让 issue 仍可识别业务路径。
- breadcrumbs 同样经过闭集白名单，不接受任意键值或自定义类别。异常消息、原始日志、路径、用户/设备名称、IP、音频内容和配对材料不会进入手动诊断 payload。
- SDK v9 的 `beforeSend` 同时处理错误与 transaction；升级到 v10 必须重新验证其独立 transaction hook，不能只改版本号。
- 网络服务本身仍能看到连接的来源网络信息，Sentry 后台也可能据此补充大致地区/城市（实收事件中已观察到 user.geo；不能把客户端清除 user 说成后台完全没有任何推导信息）；这里的“不上传设备地址”指应用不会把局域网接收器地址写入诊断事件。
- 数据精简有成本：没有原始 NSError 描述、用户音频和硬件数据，仅凭后台信息不一定能还原所有协议/音频问题。需要进一步资料时应另行征得用户同意。

## 发布与符号

`Scripts/build-app.sh` 给 GUI/CLI release 构建保留 debug 信息，通过 dsymutil 生成 `.build/SentrySymbols/{AudioRouter,audio-router}.dSYM`，核对各自 Mach-O UUID。SDK 静态链接，不需要给应用新增 Sentry 动态 framework。

每次发布保存**对应实际发布二进制**的 dSYM，并执行：

```bash
# 在发布终端安全设置 SENTRY_AUTH_TOKEN，不要把值写进源码或文档。
Scripts/sentry-upload-symbols.sh
```

需预先安装 `sentry-cli`，token 最小权限使用 `project:releases`、`org:read`。脚本固定 organization/project，只上传上述两个 bundle，不使用 `--include-sources`，不扫描其他目录。生成 dSYM 并不等于后台已接收或 native crash 已完全可读。

## 测试与验证

```bash
swift test --filter AudioRouterDiagnosticsTests
swift test --filter 'AudioRouter(Core|App|CLI)Tests'
swift build --product AudioRouter
swift build --product audio-router
```

单元测试使用临时目录与构造事件，覆盖 consent、权限、损坏文件、cache 隔离、白名单、脱敏、取消和限流，不启动 SDK、不发真实事件。

后台验收需要实际应用失败路径及对应 MCP 查询证据；单独运行 `capture(error:)` 的脚本不能证明应用调用链已接入。开发验证使用 DEBUG-only `AUDIO_ROUTER_DIAGNOSTICS_DIRECTORY` 隔离真实偏好：人为损坏一个隔离 UserDefaults profile，让真正 `AirPlayFilePlayerModel.loadConnectionProfile()` 失败；让真正 ProcessRunner 启动 CLI 在参数解析阶段失败。验证不得播放、连接 HomePod、修改系统音量或写真实 Keychain。临时触发器在验证后删除。

验证结果与剩余限制记录在 `Documentation/DiagnosticsVerification.md`。未完成端到端验收前，不把“SDK 已初始化/flush 返回”写成“云端已收到”。默认关闭场景下没有 telemetry 是预期行为，不证明应用没有错误。
