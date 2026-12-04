# Aleph 文档对齐 Roadmap · 第七轮（2026-12）

> 真值基线：Aleph `e9c68d3fa`（`39e863d5e` 之后 11 个提交）
> 文档仓基线：`a11a032`（第六轮收口）
> 本轮性质：**语义升级轮**。九道门在新基线上仍然全绿——没有锚点漂移、没有符号漂移、方法册也没有增减。这一轮要修的不是「文档写错了路径」，而是「文档说的事实本身过期了」。

## 一、这一轮为什么必须做

第六轮结束时，站点对「生产重放」的表述是：

> **Status: designed, not shipped** — 有界生产重放只在 `docs/superpowers/specs/2026-12-04-zahir-production-replay-design.md` 里有规格；活路径仍然是快照加通知。

这句话在 `39e863d5e` 上是真的。11 个提交之后它不再是：

| 提交 | 事实 |
|---|---|
| `da4f986e5` | `feat(capability): wire scoped Zahir tool replay` — 按权限域约束的生产重放接进了活路径 |
| `2d9818d4a` / `059ca9712` / `d5806f544` / `084ed1c88` | 计划、审批、行为记录、Gateway 进程内验证 |
| `638b5c752` / `4be8261eb` / `3f6c70181` | Gateway 恢复的 A/B 测量、复用 ID 与并发恢复测量 |
| `e9c68d3fa` | `Merge Zahir durable runtime into main` — 整条耐久运行时合进 main |

所以本轮要处理三处结构性事实变化：

1. **重放从「设计」变成「已交付但被严格限定」**。落地的范围是**一个**内置工具：`memory_runtime_status`。它有带版本的实现契约 `aleph.builtin.memory_runtime_status` v1、空对象入参、只读。通用重放、外部副作用 exactly-once、通用持久调度、完整 ACP server gate 与其余 kind backend 仍然待实现。
2. **恢复链路本身是新的可观察对象**。站点此前完全没有 `ReplayAttestation` / `ReplayCandidate` / `ReplayClaim` / `ReplayPermit` 这条链路的词汇，而它是「崩溃后那次工具调用到底能不能重放」的答案所在。
3. **桌面批量语义变了**。`src/builtin_tools/desktop/mod.rs` 的批量从「首个失败即中断、整体一个布尔」改成**逐步回执**：每步一个 `status`（`completed` / `failed` / `delivery_unknown` / `aborted` / `not_started`）、`delivered_count`、以及只有真交付过的步骤才带的批量级 `effect` 等级。同时 `desktop/linux/src/ax/walk.rs` 修了缓存路径上的预算记账，并把角色查询接进同一棵受限树。

另外，上一轮列出的「下一轮入口」还有两项要落地：provider IPC 契约页会最先过期（要标清哪些是契约、哪些是实现），以及 RPC 方法的三处注册点必须同改（这一轮方法册没有变化，但要在页面里写清楚）。

## 二、真值来源分层

沿用第六轮的分层（T1 代码 > T2 仓库文档 > T3 站点 > T4 记忆），本轮新增一条硬约束：

> **T6 版本锚定（本轮强化）**：任何「已交付 / 已退役」的断言必须给出提交号或代码位置。凡是写「已落地」而不写「落地在哪、限定的范围是什么」的，本轮一律按未交付处理。

本轮取证的三份上游文档：`docs/reference/TOOL_SYSTEM.md`（§Scoped production replay）、`docs/reference/ARCHITECTURE.md`（§Durable tool execution and recovery）、`docs/superpowers/runs/2026-12-04-zahir-production-replay.md`（端到端 A/B 证据）。

## 三、内容三态约定（沿用前六轮）

| 状态 | 用法 | 本轮典型例子 |
|---|---|---|
| 现状 | 已经跑在生产路径上 | `memory_runtime_status` 的受限重放 |
| 规划中 | 有规格、无实现 | 通用重放、外部副作用 exactly-once、持久调度 |
| 历史 | 曾经存在、已删除 | 旧 `Shadow Replay` 子模块 |

**本轮的关键纪律**：两种「恢复」不能混为一谈。

- **运行恢复**（`src/gateway/resume_coordinator.rs`）：崩溃后重新触发整段 agent run。
- **工具重放**（`src/session/replay.rs`）：一次工具调用的结果丢了，只重放这一次调用。

第六轮之前的站点把前者写成「Shadow Replay」，那是更早一代的机制名，站点已经注明历史子模块不存在。本轮要把两者的边界写清楚。

## 四、九道门

沿用第六轮：`python3 scripts/run_gates.py --repo ../Aleph --docs content/docs --build`。本轮开工时的实测结果是**九门全绿**，因此门禁在本轮的角色是**回归防护**，不是修复目标。`scripts/baseline.json` 十二段继续保持全 0。

## 五、阶段路线（逐级解锁）

| 阶段 | 目标 | 代码依据 | 主要产出 |
|---|---|---|---|
| **S0** | 取证与路线图 | `39e863d5e..e9c68d3fa` 全量 diff | 本文件 |
| **S1** | 修正「尚未落地」的断言 | `da4f986e5`、`e9c68d3fa` | `capabilities/capability-model.mdx`（en/zh）重放状态块改写；`capabilities/slots-and-replacement.mdx` 描述符表补重放字段 |
| **S2** | 新增会话恢复页 | `src/session/replay.rs`、`src/session/store.rs`、`src/session/tool_execution.rs` | 新增 `concepts/session-recovery.mdx`（en/zh） |
| **S3** | 重放契约词汇与内置试点 | `crates/aleph-slot-api/src/descriptor.rs`、`src/builtin_tools/runtime_control.rs`、`src/tools/scoped/dispatch.rs` | `tools/builtin.mdx`、`concepts/memory.mdx`、`architecture/tools.mdx`（en/zh） |
| **S4** | 桌面批量回执与角色查询 | `src/builtin_tools/desktop/mod.rs`、`desktop/linux/src/ax/walk.rs` | `tools/builtin.mdx`、`architecture/desktop-bridge.mdx`（en/zh） |
| **S5** | 会话与韧性页对齐 | `src/gateway/resume_coordinator.rs`、`src/session/reduction.rs` | `architecture/session-service.mdx`、`architecture/resilience.mdx`、`concepts/resilience.mdx`（en/zh） |
| **S6** | 终验报告与提交 | — | `changelog.mdx` 2026-12-04 条目、`docs/VERIFICATION-2026-12-pass7.md`、本文件 |

### 阶段解锁规则

S1 只能改已有页面的状态块，不得引入新术语；S2 的新页必须先有 S1 承认「这条链路存在」，否则新页会自己变成孤岛；S3 与 S4 只做词汇补齐，不重新描述架构；S5 负责把「运行恢复」和「工具重放」的边界写死；S6 只在前面阶段全部落盘后生成。

## 六、范围边界（本轮明确不做）

- **不改动 Aleph 代码仓**：本轮仍然只改文档站。
- **不把上游的 A/B 测量写成产品保证**：`docs/superpowers/runs/2026-12-04-zahir-production-replay.md` 里的测量值是某次实验的读数，不是 SLA，站点不引用具体数字。
- **不把「重放已落地」推广成「Core 有了通用重放」**：通用重放、外部副作用 exactly-once、持久调度、完整 ACP server gate 仍然是规划中。
- **不为让门变绿而放宽门**：`scripts/baseline.json` 保持全 0。
- **不新增门禁**：本轮不改门禁逻辑，除非某个门在新基线上误报（届时修门并单独提交）。
- **不覆盖用户的私人文档**：文档站自己的 `docs/` 目录之外不动。

## 七、完成状态

| 阶段 | 提交 | 状态 |
|---|---|---|
| S0 路线图 | `docs/ROADMAP-2026-12-pass7.md`（本文件） | 完成 |
| S1 纠正重放状态断言 | `8b3940b` | 完成 |
| S2 会话恢复新页 | `c54e82a` | 完成 |
| S3 重放契约词汇 | `32ae4eb` | 完成 |
| S4 桌面批量回执与 Linux 角色查询 | `cc188d7` | 完成 |
| S5 运行续跑与工具重放边界 | `e554210` | 完成 |
| S6 更新日志、终验报告与收口 | `c937273` + 本次提交 | 完成 |

本轮是一次会话内连续作业，同一页面的门修复与内容改写落在同一提交里，因此中间提交不是逐个门绿的快照；验收对象只能是最终树。

## 八、遗留状态与下一轮的入口

| 遗留项 | 状态 | 下一轮怎么处理 |
|---|---|---|
| `scripts/baseline.json` 十二段全 0 | 无存量债务 | 继续保持；任何违规都算新增，只能修，不能进基线 |
| 上游 `DESKTOP_BRIDGE.md` 的 `total_searched` 与代码里的 `node_count` 不一致 | 站点按代码写 | 下轮核对上游是否已修 |
| 通用重放、外部副作用 exactly-once、持久调度、完整 ACP server gate、其余 kind backend | 规划中 | 等上游落地再改口，不要提前写成现状 |
| 上游 A/B 测量数值 | 未引用 | 站点不引用实验读数，它们不是 SLA |
| `memory_runtime_status` 之外的 replay-safe 工具 | 尚不存在 | 下轮重新普查 `ReplayPolicy::Safe` 的工具集合 |
| 页数 166 → 167（每种语言） | 新增 `concepts/session-recovery.mdx` | 下轮继续按「先路线图钉范围，再按阶段解锁」的顺序推进 |

下一轮入口：基线是收口时的 `e9c68d3fa`，上游仍在前进，先重跑九道门确认无漂移，再按上游新提交挑选主题；每一阶段的改动都要能说清它对应上游哪个提交。
