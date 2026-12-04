# Aleph 文档站对齐路线图（2026-12 pass8）

基线：Aleph `d1db4300b`（`Merge remote-tracking branch 'origin/main'`），相对上一轮基线 `e9c68d3fa` 前进了 **60 个提交**。

> **勘误（pass9 补记）**：本文件初稿写的基线是 `8acf824cb`（57 个提交）。那是本轮开工时的 `HEAD`，但能力启停的三个提交 `1c5ed34f7`、`d8f664e2e`、`d1db4300b` 是在 2026-12-04 23:40 的一次 `merge origin/main` 快进之后才进入工作树的——本轮实际查证的代码是 `d1db4300b`。基线与提交数在此更正。
上一轮成果见 [pass7 路线图](./ROADMAP-2026-12-pass7.md) 与 [pass7 终验报告](./VERIFICATION-2026-12-pass7.md)。

---

## 一、为什么这一轮是必要的

上游这一段提交改的不是措辞，而是产品形状。站点里有四处已经与代码相反。

1. **桌面不再挂 WebView。** `7d704a797` "Complete desktop browser handoff and retire embedded WebView" 删掉了桌面壳的 WebView 分支：`desktop/nsh-shell/nsh.json` 的 `webview` 能力块整体移除，`desktop/nsh-shell/src/app.rs` 只在 QA 启动时才会走 `web_view`，其余路径一律是 `panel_surface::render(gateway)`。站点仍写着"把 `ALEPH_SHELL_PANEL` 留空就会挂 WebView""桌面 IPC 今天只支持 Unix，Windows 继续用 WebView"。
2. **浏览器从内嵌视图变成原生工作区。** `396845b63` "render native browser workspace in Chat" 与 `f4411f123` "add owner-scoped desktop tab handoff" 引入了 `browser.workspace` 与按属主隔离的桌面标签；`ac4651eb7` 与 `eaa779915` 把 Canvas HTML 和社区 DOM 改由同一 Gateway 的浏览器 Panel 在隔离框架中呈现，桌面提供浏览器入口。站点完全没有这个工作区的概念页。
3. **会话呈现成为共享模型。** `7c8ea1255`（工具分组 + 统一 diff 行号）、`fb54bf631`（计划与子活动）、`c32ab2d45`（回到最新）、`c047c87a7`（TUI 保留子事件）把 Panel 与 TUI 拉到同一套 `shared/ui_logic` 呈现模型上。站点没有对应页面。
4. **能力启停统一到一套设置。** `d8f664e2e` 新增 `capabilities.settings.list` / `capabilities.settings.set` 与 `aleph config capabilities`，把 Terminal、Memory、Sandbox、Browser、A2A/ACP、子代理与语音、通道、能力组、插件与技能、MCP 服务、内置斜杠命令的持久开关聚到一处。这是本轮唯一的**硬漂移**：方法册门（G1b）在基线上直接失败，两个方法已注册却无人写。
5. **子会话历史恢复授权落地。** `aceea5e46` / `918573c0c` 让子会话从持久 `SubagentRelation` 继承根会话的属主与作用域；`9d4010a34` 让已提交的后台子运行在工具返回后继续存活。

## 二、真值分层

沿用既有分层，不新增层级：

| 层级 | 权威来源 | 本轮的用法 |
|---|---|---|
| T1 | 代码 | 一切"已实现"的判定以 HEAD `d1db4300b` 的源码为准 |
| T2 | 仓库文档 | `docs/reference/*` 作为解释层；与代码冲突时以代码为准并记录漂移 |
| T3 | 站点 | 本轮的产出 |
| T4 | 记忆 | 只用于定位，不作为断言来源 |

**T6 版本锚定（本轮沿用）**：每个"已落地 / 已退役"的断言必须能落到一个提交号。

## 三、三态标注

- **现状**：本轮代码里可读到的行为。
- **规划中**：上游写明尚未实现的部分。规划中小节里不得引用已经合入 main 的提交号，否则 G1e 门会判定该状态已经过期。
- **历史**：已经退役的形态。历史小节可以保留旧路径与旧术语，因为它们记录的是发生过的事。

## 四、九道门

| 门 | 含义 | 本轮基线状态 |
|---|---|---|
| G1 | 锚点门：反引号里的仓库路径必须真实存在 | PASS |
| G1b | 方法册门：登记的方法必须有文档，文档的方法必须存在 | **FAIL**（2 个方法缺文档） |
| G1c | 符号门：反引号里的符号必须在代码里存在 | PASS |
| G1d | 工具名门 | PASS |
| G1e | 规划中门 | PASS |
| G1f | 对账门 | PASS |
| G2 | 事实门 | PASS |
| G3 | 结构门 | PASS |
| G4 | 双语门：zh/en 页面与标题层级一致 | PASS |

`scripts/baseline.json` 保持全 0：本轮的每一处失配都必须靠改文档修掉，不靠基线掩盖。

## 五、分阶段路线

| 阶段 | 目标 | 主要产出 |
|---|---|---|
| S0 | 路线图 | `docs/ROADMAP-2026-12-pass8.md` |
| S1 | 补齐能力启停的方法册 | `capabilities/activation.mdx`（en+zh）、导航、CLI 与方法页交叉引用 |
| S2 | 退役嵌入式 WebView 的错误断言 | `desktop-hosts/{panel,overview,plugin-ui,panel-runtime}`、`interfaces/panel`、`architecture/{overview,1-2-3-4-model}`、`gateway/protocol-v1`（en+zh） |
| S3 | 新增浏览器工作区页面 | `concepts/browser-workspace.mdx`（en+zh）、导航、交叉引用 |
| S4 | 新增会话呈现页面 | `concepts/conversation-presentation.mdx`（en+zh）、导航、交叉引用 |
| S5 | 唤醒扫描上限与后台子代理存活 | `concepts/session-wakeups.mdx`、子代理相关页面（en+zh） |
| S6 | 更新日志、终验报告与推门 | `changelog.mdx`、`docs/VERIFICATION-2026-12-pass8.md`、九道门与构建门 |

解锁链：

```
S0 路线图
  └─▶ S1 方法册漂移（否则每轮都带着 FAIL 进门）
        └─▶ S2 WebView 退役（桌面宿主的形状变了）
              └─▶ S3 浏览器工作区（新的原生能力面）
                    └─▶ S4 会话呈现（共享呈现模型）
                          └─▶ S5 唤醒与子代理（运行时语义收尾）
                                └─▶ S6 对账与终验
```

阶段之间不互相阻塞，但 S3、S4 都依赖 S2 确定的桌面形状：先说清楚"桌面不再挂 WebView"，才说得清楚"浏览器工作区是什么"。

## 六、范围边界

- **不改动 Aleph 代码仓**。本轮只在文档站提交。
- **不把上游的测量数据写成产品保证**。上游 `docs/reference/CAPABILITY_SETTINGS.md` 的 Windows p95 表格是那一次验证的记录，站点只描述语义，不复述性能结论。
- **不把一个能力的实现细节推广成通用契约**。例如 `browser.workspace` 目前只在桌面 Local 上可达，站点必须写明这个前提。
- **不为让门变绿而放宽门**，也不新增门禁。
- **不改品牌资产**，不新造术语：产品里没有的名字不进站点。

## 七、完成状态

| 阶段 | 提交 | 状态 |
|---|---|---|
| S0 | `45d14ba` | 完成（路线图） |
| S1 | `6b9edb0` | 完成（能力启停页 + RPC 计数刷新） |
| S2 | `7a7f698` | 完成（WebView 退役与桌面平台矩阵更正） |
| S3 | `2d271e1` | 完成（浏览工作区概念页 en+zh） |
| S4 | `7e3c042` | 完成（会话呈现概念页 en+zh） |
| S5 | `46c0cfc` | 完成（唤醒扫描上限、后台子代理存活） |
| S6 | `63818f3` + 本报告 | 完成（更新日志、终验报告、九道门与构建门） |

与上一轮一样，本轮的改动按阶段分批提交，但门禁是在每一阶段结束时整体跑的：
**中间提交单独看不一定门禁全绿**（例如 S1 之前的基线带着方法册 FAIL 进门），
最终树才是验收对象。G1b 在 S1 结束时第一次转绿。

本轮产出：

- 新页面 `capabilities/activation.mdx`（en+zh）
- 新页面 `concepts/browser-workspace.mdx`（en+zh）
- 新页面 `concepts/conversation-presentation.mdx`（en+zh）
- 改写 `desktop-hosts/panel.mdx`、`interfaces/panel.mdx`、`architecture/overview.mdx`、`architecture/1-2-3-4-model.mdx`、`desktop-hosts/overview.mdx`、`gateway/protocol-v1.mdx`（en+zh）
- 扩写 `concepts/session-wakeups.mdx`、`concepts/agent-runtime.mdx`、`concepts/browser-automation.mdx`、`desktop-hosts/plugin-ui.mdx`、`architecture/session-service.mdx`、`gateway/methods/chat.mdx`、`gateway/methods/index.mdx`、`capabilities/overview.mdx`、`capabilities/capability-model.mdx`、`cli/config.mdx`、`cli/commands.mdx`、`changelog.mdx`（en+zh）
- 站点页面从 167 增至 170（每种语言），锚点与 RPC 计数同步刷新

## 八、遗留状态与下一轮的入口

| 遗留项 | 状态 | 说明 |
|---|---|---|
| `scripts/baseline.json` | 全零 | 本轮没有放宽任何门，基线十二段仍为空；下一轮若出现真实的漂移，先判断是代码漂移还是文档漂移。 |
| `browser.workspace` 的可达范围 | 仅桌面 Local | RPC 处理器要求 `current_local_desktop_owner()`，站点已写明这个前提，不要推广成通用契约。 |
| Windows Local | 仍被闸住 | 桌面 IPC 在 Windows 上是命名管道，`aleph_client::local_ipc::AVAILABLE` 仍为 `cfg!(unix)`；站点写的是"等待验证"，不是"已支持"。 |
| 站点 RPC 计数 | 422 | 由 `scripts/method_audit.py` 的 census 得出，与 `capabilities.settings.list` / `capabilities.settings.set` 的加入同步。 |
| 上游 `docs/reference/CAPABILITY_SETTINGS.md` 的 Windows p95 表格 | 未复述 | 那是那一次验证的记录，站点只描述语义，不把性能数字写成产品保证。 |

下一轮的入口：

1. 基线推进到 `d1db4300b` 之后的上游提交；先重跑九道门确认没有漂移。
2. 观察上游是否把 `browser.workspace` 推广到 Remote 或 Web，以及 `capabilities.settings.*` 是否引入新的行类型。
3. 观察 `shared/ui_logic` 的呈现模型是否继续扩展（新的行类型或新的分组规则），必要时扩写 `concepts/conversation-presentation.mdx`。
4. 观察 Panel 与 TUI 的能力是否继续收敛到同一套模型；若上游引入第三个客户端，这一页要补。
5. 保持 `concepts/session-wakeups.mdx` 的运行时扫描描述与 `src/looping/store.rs` 同步。
