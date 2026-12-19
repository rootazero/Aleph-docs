# Aleph 近期架构文档同步实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 按 Aleph 最近一周的提交和当前源码，同步修订中英文架构文档并验证文档站点。

**Architecture:** 以 `main@e9e2c78a4255d46ea7cd4ebb945b999f07ee7797` 为事实基线，按模式、Capability、NSH、构建、上下文与思考五个主题核对源码。每个主题同时修改 `content/docs/zh` 和 `content/docs/en`，历史报告保持原时点不变。

**Tech Stack:** MDX、Fumadocs、Next.js、TypeScript、pnpm、Git、现有 Python 文档审计脚本。

**Spec:** `docs/superpowers/specs/2026-12-19-weekly-architecture-doc-sync-design.md`

## Global Constraints

- 用户选择器是 `auto` 加五个固定执行模式；不得写成六个固定执行模式。
- 中英文对应页面同步更新，保留仍准确的细节和既有写作风格。
- 当前状态与历史证据分开；不得把规划、诊断构建或单次实验写成当前生产能力。
- 不宣称未证实的墙钟提速，不虚构测试或跨平台验收。
- 不修改 Aleph 产品代码，不提交或推送 Git commit。

## Review Focus

- Auto 在恢复、Task/Subagent、空输入、模型错误和超时时是否选择正确路径；由 Task 1 的源码核对与 stale-phrase 检查覆盖。
- 同 ID 能力替换、树身份和调用 reservation 是否被写成可扩张权限；由 Task 2 的所有权边界检查覆盖。
- Windows IPC 的生产状态是否与平台认证和 opt-in 条件一起说明；由 Task 3 的条件矩阵检查覆盖。
- crate 拆分、IR 降幅和墙钟结果是否被混为性能结论；由 Task 4 的证据措辞检查覆盖。
- 旧会话 `max` 兼容与新版 `max` 是否混淆，上下文插件是否被写成绕过授权；由 Task 5 的兼容与授权检查覆盖。

---

### Task 1: 会话模式与自动路由

**Files:**
- Modify: `content/docs/{zh,en}/concepts/session-modes.mdx`
- Modify: `content/docs/{zh,en}/index.mdx`
- Modify: `content/docs/{zh,en}/getting-started/quick-start.mdx`
- Modify: `content/docs/{zh,en}/philosophy/{overview,agent-thinking}.mdx`
- Modify: `content/docs/{zh,en}/terminology.mdx`
- Modify: `content/docs/{zh,en}/architecture/routing.mdx`

**Interfaces:**
- Consumes: `ModeChoice::{Auto,Fixed}`、`SessionMode::ALL`、`ModeHost::{snapshot,route,install_profile}`、`resolve_turn_mode`、`ModeBindingGuard`。
- Produces: 六种选择器项、五种固定执行模式、Auto 路由与模式工具分区的统一文档表述。

- [ ] **Step 1: 建立会失败的现状检查**
  运行 `rg -n '四档|默认是 `work`|按消息选模式|All four modes|default mode is `work`' content/docs/{zh,en}`，确认旧表述命中；记录 `auto/chat/work/code/design/research` 与 `SessionMode::ALL` 的源码依据。
- [ ] **Step 2: 重写两种语言的模式主文档**
  保留工具分区、Code worker 和 Design 工作流等仍准确内容；更新 Research 工具面、Auto 默认值、逐轮解析、路由上下文、5 秒上限、fallback、私有模式能力、模型绑定、恢复与后台任务规则、客户端命令。
- [ ] **Step 3: 同步交叉引用**
  将首页、快速开始、设计理念和术语表改为 Auto + 五固定模式；在架构路由页区分 SessionKey/provider 路由与 Auto 模式路由，并链接模式主文档。
- [ ] **Step 4: 验证主题**
  重跑 Step 1，确认旧表述不再作为当前状态出现；`rg` 核对两种语言都包含 `research`、Auto 和五个固定模式，检查新增相对链接目标存在。

### Task 2: Capability 生命周期与替换

**Files:**
- Modify: `content/docs/{zh,en}/capabilities/capability-model.mdx`
- Modify: `content/docs/{zh,en}/capabilities/capability-plane.mdx`
- Modify: `content/docs/{zh,en}/capabilities/slots-and-replacement.mdx`
- Modify: `content/docs/{zh,en}/architecture/overview.mdx`

**Interfaces:**
- Consumes: `RegistrationToken.tree`、`TreeIdentity`、`RunningCapabilityCall`、`CallReservation`、`ModeHost`、`ZahirFacade`。
- Produces: 描述、解析、租约、替换、调用完成和撤销边界的统一生命周期说明。

- [ ] **Step 1: 建立过期概念检查**
  用 `rg` 找出“受控激活”、`SlotId`、`ContractVersion`、`HookDescriptor` 等表述；逐项对照当前 `src/capability/`，区分已删除接口、内部实现和仍是目标的通用 SlotResolver。
- [ ] **Step 2: 修订中英文 Capability 页面**
  补模式能力私有租约、同 ID replacement 的快照与失败边界、注册令牌树身份、调用 reservation 持有至异步操作结束；移除 Zahir 激活语义，不把未来通用插槽写成现有生产接口。
- [ ] **Step 3: 更新架构总览中的能力边界**
  将 Zahir 描述为描述、解析、租约校验、调用分发和订阅宿主；同步核心模块与 crate 边界的链接。
- [ ] **Step 4: 验证主题**
  重跑过期概念检查，确认保留内容只出现在明确的历史/规划语境；核对 `RegistrationToken`、`RunningCapabilityCall`、`ModeHost` 等符号存在。

### Task 3: NSH 0.10、Windows IPC 与本地视图生命周期

**Files:**
- Modify: `content/docs/{zh,en}/desktop-hosts/overview.mdx`
- Modify: `content/docs/{zh,en}/desktop-hosts/panel.mdx`
- Modify: `content/docs/{zh,en}/desktop-hosts/panel-runtime.mdx`
- Modify: `content/docs/{zh,en}/development/building.mdx`
- Modify: `content/docs/{zh,en}/index.mdx`
- Modify: `content/docs/{zh,en}/terminology.mdx`

**Interfaces:**
- Consumes: `nsh =0.10.0` workspace 依赖、`local_ipc::AVAILABLE`、Windows named-pipe 实现、NSH 本地 view/enrollment/child ownership 测试。
- Produces: 当前 NSH 发布、连接、IPC opt-in 和本地视图生命周期的双语文档。

- [ ] **Step 1: 建立版本与平台状态检查**
  运行 `rg -n '0\.8\.0|生产是否可用.*关闭|production.*disabled' content/docs/{zh,en}`；对照 workspace manifest 和 `shared/client/src/local_ipc.rs`，确认旧状态命中。
- [ ] **Step 2: 更新 NSH 与 Windows IPC 文档**
  全部当前版本引用改为 0.10.0；将 Windows 矩阵改为已实现且生产可用，同时保留 `--desktop-ipc` 显式 opt-in、账户认证、端点校验和协议白名单，不写成默认监听。
- [ ] **Step 3: 补本地视图生命周期**
  在桌面宿主/Panel 适当位置说明离开或隐藏视图使进行中选择和配对回调退役，菜单刷新不继承陈旧结果，重启只作用于当前窗口拥有的 child；保持现有宿主函数与 QA 限制说明。
- [ ] **Step 4: 验证主题**
  重跑版本/平台检查；核对 Windows 条件矩阵两端一致，检查所有 NSH manifest 和源码链接仍有目标。

### Task 4: Core crate 边界与编译优化

**Files:**
- Modify: `content/docs/{zh,en}/development/building.mdx`
- Modify: `content/docs/{zh,en}/architecture/overview.mdx`

**Interfaces:**
- Consumes: workspace `crates/*`、`aleph-framing`、`[profile.dev] incremental=true`、`just nsh-dev`、`just nsh-dev-fast`、`report.md` 的测量限制。
- Produces: Core 内模块与独立 crate 的依赖方向，以及可复现、有限定的开发构建说明。

- [ ] **Step 1: 核对 crate 年代与依赖方向**
  用 `git log -- crates/*/Cargo.toml` 区分既有 crate 与 `59b61ff558` 新增的 `aleph-framing`；检查 `crates/aleph-framing/Cargo.toml` 和 Core 依赖。
- [ ] **Step 2: 修订中英文构建与架构文档**
  补 workspace crate 表、开发增量编译及磁盘代价、两个 NSH 开发入口；解释帧依赖隔离和非泛型 RPC 内核，明确墙钟提速未被证明，IR 降幅只限相关函数。
- [ ] **Step 3: 验证主题**
  核对 crate 名称、命令和路径；`rg` 确认没有“整体提速 61.939%”“帧拆分稳定提速”等过度结论。

### Task 5: 七档思考与可重建上下文

**Files:**
- Modify: `content/docs/{zh,en}/architecture/thinker.mdx`
- Modify: `content/docs/{zh,en}/philosophy/{overview,agent-thinking}.mdx`
- Modify: `content/docs/{zh,en}/interfaces/tui.mdx`
- Modify: `content/docs/{zh,en}/architecture/runtime-layers.mdx`
- Modify: `content/docs/{zh,en}/concepts/prompt-system.mdx`（仅在模式行或上下文接口需要同步时）

**Interfaces:**
- Consumes: `ThinkLevel::ALL`、`stored_level`、`ThinkingProfile`、`RawSnapshot`、`ViewFold`、`commit_folds`、`ContextMode`、`ContextProgress`。
- Produces: 七档思考词汇与兼容规则，以及授权原文、折叠提交、运行中续跑和进度恢复的架构说明。

- [ ] **Step 1: 核对新接口**
  确认七档为 `off/minimal/low/medium/high/xhigh/max`，默认 `minimal`；旧会话无版本或版本 1 的 `max` 读作 `high`，版本 2 才读作 `max`。确认上下文各类型仍在当前源码中。
- [ ] **Step 2: 更新中英文思考文档**
  更新 Thinker、设计理念和 TUI 命令表；说明模型目录按实际协议/型号解析，不能把固定 budget 表或 Gemini `thinkingPreface` 当作所有提供商的当前行为；保留旧客户端六档列表的兼容说明。
- [ ] **Step 3: 更新上下文运行分层**
  补授权原文视图、选择性折叠、原子版本提交、压缩控制操作独立排序、同运行继续、双通道进度与重连；明确 Core 管授权，插件替换不扩大可见内容。
- [ ] **Step 4: 验证主题**
  `rg` 核对七档与兼容规则，确认旧六档只作为 legacy 合约出现；核对上下文符号和授权边界，无“保存隐藏推理”或“插件可读取全部原文”之类扩张表述。

### Task 6: 全站校对与验证

**Files:**
- Modify: 仅修复验证发现的本轮相关文档问题。
- Create: `docs/superpowers/runs/2026-12-19-weekly-architecture-doc-sync.md`

**Interfaces:**
- Consumes: Task 1–5 的全部变更。
- Produces: 可审查 diff、验证记录和未覆盖项清单。

- [ ] **Step 1: 运行静态检查**
  执行 stale-phrase、内部链接、`git diff --check`；按现有脚本用途运行适用的 anchor/symbol/freshness 审计，不用修改 baseline 来隐藏本轮问题。
- [ ] **Step 2: 运行站点验收**
  依次运行 `pnpm typecheck`、`pnpm lint`、`pnpm build`；记录命令、退出码和真实失败，不把既有失败归为本轮通过。
- [ ] **Step 3: 审查最终差异**
  查看 `git diff --stat`、逐主题 diff 与 `git status --short`；检查中英文事实一致、历史文档未被误改、没有产品代码或无关格式化。
- [ ] **Step 4: 编写验证记录**
  在运行报告列出代码基线、修改主题、已通过检查、未运行的运行时/跨平台验证及其影响，交付给用户。
