# AudioRouter / Swift AirPlay 2 当前状态

更新：2026-11-08（Asia/Shanghai）。本文汇总实现与验收边界；历史实机观察不追认当前代码，集中结论见 [验证结论](AirPlay2Verification.md)。

## 结论

默认应用已从 OwnTone 迁到内置 Swift AirPlay 2 / NTP。音频路由、真实歌曲图文及进度展示已经集成，手机暂停/恢复已有成功实测。**手机 HomePod 音量条仍为空且不可拖动，目标未完成。** 反向定位、启动偶发网络错误和生产质量也有剩余验收边界。

## 工作区改动梳理

| 范围 | 当前改动与作用 |
|---|---|
| `AirPlay2` | 媒体展示/时长/位置、反向媒体事件、音量 capability/value/写入通路、独立控制 stream、真实接收端身份校验、请求关联与清理；另有图片与接收端时钟的显式诊断能力 |
| `AudioRouterCLI` | 新默认 `NativeHomePodRoute`、内存捕获、控制 mailbox、展示 updater、系统媒体 provider；删除原 OwnTone 启动/状态/FIFO 发送链 |
| `AudioRouterApp` | 标准路由接入 Swift helper、连接状态/接收端音量同步、默认文件展示与控制；高级直连配置移入设置 |
| `SystemNowPlayingReader` | 新动态库与 Perl launcher，读取系统当前媒体并核对源 Bundle ID / PID；按歌曲刷新，丢失时降级 |
| 构建 / CI / 脚本 | 默认包不再复制或构建 OwnTone/PTP helper；完整打包媒体读取资源；便捷路由脚本使用包内 Swift helper |
| Tests / Fixtures | 捕获队列、重试、媒体/标签、图文刷新、seek、反向事件、音量身份/合包/framing、App 默认后端及打包等回归；保留实际覆盖，不以删测试掩盖失败 |
| 文档 / Evidence | 收敛状态入口，保留关键成功与决定性失败，删除重复阶段日志和未引用过渡截图 |

版本化历史资料的恢复方式见 [维护说明](AirPlay2RepositoryCleanup.md)。旧清理报告中的仓库外备份无法通过 Git 恢复，未核验原备份前不能宣称当前工作树已有完整备份。

## 功能与验证边界

| 功能 | 当前状态 |
|---|---|
| Process Tap → Swift → HomePod 可听播放 | 已实现、已有单设备实测；不更改系统默认输出，不调用原生 AVPlayer 代播 |
| 本机输出、混合输出、规则、DSP、电平 | 保留并整合；多接收端实现不等于跨房间声学同步验收 |
| 系统歌曲 title / cover | 已集成，11/07 默认包手机仍显示真实歌曲图文；匹配失败才回退应用名称/图标 |
| 封面清晰度 | 本机系统快照约 100×100；未取得可信高清源 |
| 手机进度显示 | 已集成且实测推进；是源端时间线，不是 HomePod 播放头 ACK |
| 手机暂停 / 恢复 | 11/07 同页实测通过，typed media-command modern=1/0 到达发送器，不经 DACP |
| 手机反向定位 | 文件/源应用通路与能力准入已实现；历史 `SEEK completed=false` 仍需针对源应用验收，不能写为全面已修好 |
| App 接收端音量 | 查询/显式写入通路存在，11/07 真正回读 0.2；与源端 gain 分离 |
| 手机音量显示 / 拖动反控 | **未通过**；当前播放 source-parent endpoint 无可用音量能力，未见对应手机音量写入请求 |
| queue target / Connecting | 已修复容量验证和连接成功状态更新；仍需长播回归 |
| 首次连接 `No route to host` | 有有限启动重试，11/07 仍出现后自动恢复的记录，偶发弹窗保持开放 |
| 文件播放器 / 高级诊断 | 有真实入口，保留；高级 buffered / PTP / 图文实验不冒充默认能力 |
| 菜单栏音源音量、跳过短音频 | 当前工作树已实现；开关持久化且不重启路由，最新修改仍需离线回归 |
| 音源退出与 HomePod 会话回收 | 当前工作树已实现按源 PID 停止及会话清理；手机播放占位消失仍需实机验收 |
| 多 Mac 让位与有限恢复 | 当前工作树已实现协作所有权、有限重连和让位暂停；两台 Mac 及非协作 Apple 发送端仍需实机验收，详见 [所有权说明](HomePodOwnership.md) |

## 手机音量排查的确切进展

保留确定的协议缺口修正：真实 MRP receiver UID 绑定、控制合包逐消息分发、MRRelay 第一包 raw type133、后续 varint framing、支持消息上限 134、通道及 correlation 所有权。收到真实配置 ACK、发布已知音量，并没有让当前手机播放端点可控。

已尝试并撤回无效的 descriptor/成员拓扑/角色标志、field49、订阅上下文和端点覆盖实验。显式 DACP 对照 listener 已开启但 requests/rejected/submitted 全为 0；手机暂停/恢复走既有媒体事件，音量仍空，因此撤回新增 DACP 诊断入口，不扩展无请求证据的 handler。原有显式 Probe DACP 支持保留。

2026-11-07 的同机、同手机 Apple 原生播放对照同样未出现可反控音量，因此先核验环境并取得可用正向对照，再定位 sender 与端点差异；不因此宣称根因已经确定。详见 [手机音量结论](AirPlay2Verification.md#phone-volume)。

## 剩余工作

1. 手机同页音量条填充值、可拖动，真实 HomePod 音量变化，App 同步；不破坏歌曲图文/进度。
2. 在实际源应用中逐项验收反向 seek，成功后从源时间线读回；能力不足不宣告支持。
3. 再现首次 TCP 路由错误与弹窗，区分可重试建立阶段与最终失败。
4. 长播、休眠/断网/重启、多接收端及跨机器验证；原有 PTP 严格误差门禁与 buffered 高级模式分开记账。
5. 高清封面仅在系统/播放器确实给出高分辨率源时采用，不为此侵入播放器私有数据。

开放问题编号及通过条件见 [Known Issues](AirPlay2KnownIssues.md)。

## 验证与历史资料

当前最新修改仍需离线回归和重新打包；单次选择回归、历史测试数量或 ad-hoc 签名不等于全仓通过、实机兼容或正式公证发布。

- [验证结论与通过条件](AirPlay2Verification.md)：集中保存有效观察、已排除假设与未完成验收。
- [协议来源索引](AirPlay2References.json)：固定来源、独立语料与生成规则；不是实机日志。
- [维护与历史恢复](AirPlay2RepositoryCleanup.md)：逐日报告从当前树移除后，仍可通过清理前 Git 提交查看。

本轮不连接 HomePod、不操作手机、不覆盖正在使用的默认 App，不声称新增实机验收。
