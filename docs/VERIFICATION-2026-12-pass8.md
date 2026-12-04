# Aleph 文档站终验报告（2026-12 pass8）

> 本文件由 `scripts/verification_report.py` 生成**机器部分**，逐阶段结论由主 agent 撰写。
> 复核命令：`python3 scripts/run_gates.py --repo ../Aleph --build`。

## 门禁结果

| 门 | 结果 | 明细 |
|----|------|------|
| G1 锚点门 | PASS | 页面 340，锚点 6519，失效 0（路径 0，裸文件名 0；新增 0，基线旧债 0；历史免检行 2027） |
| G1b 方法册 | PASS | census methods: 422   documented dotted tokens: 506<br>ghost (documented, absent from code): 0（新增 0，基线旧债 0）<br>missing (registered, undocumented): 0（新增 0，基线旧债 0） |
| G1c 符号门 | PASS | 页面 340，失效 0（新增 0，基线旧债 0） |
| G1d 工具名门 | PASS | registered builtin tools: 209   documented tool claims: 175<br>ghost (documented, not registered): 0（新增 0，基线旧债 0）<br>missing (registered, undocumented): 0（新增 0，基线旧债 0） |
| G1e 规划中门 | PASS | 规划中小节 12（zh 6 / en 6），引用提交 0 次、分支 0 次，失效 0（新增 0，基线旧债 0） |
| G1f 对账门 | PASS | 上游版本 40 个，站点 zh 11 / en 11 个，覆盖边界 26.6.29，失效 0（新增 0，基线旧债 0） |
| G2 事实门 | PASS |  |
| G3 结构门 | PASS |  |
| G4 双语门 | PASS |  |
| G5 构建门 | PASS | `next build` / `tsc --noEmit` / `eslint` 退出码 0（55.3s） |

## 规模

- 页面：zh 170 页 / en 170 页
- 代码锚点：6519 个被检查，0 个失效

## 基线棘轮

`scripts/baseline.json` 各段剩余条数（全 0 表示无存量债务）：

| 段 | 条数 |
|----|------|
| `anchor` | 0 |
| `bare_name` | 0 |
| `bilingual` | 0 |
| `changelog_drift` | 0 |
| `facts` | 0 |
| `method_ghost` | 0 |
| `method_missing` | 0 |
| `planned_stale` | 0 |
| `structure` | 0 |
| `symbol` | 0 |
| `tool_ghost` | 0 |
| `tool_missing` | 0 |

## 逐页判定表

| 页面 | 判定 | 依据 | 门结果 |
|------|------|------|--------|
| `content/docs/zh/api/jsonrpc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/api/rust.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/1-2-3-4-model.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/a2a.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/acp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/cluster.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/desktop-bridge.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/executor.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/groupchat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/harness.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/memory-evolution.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/orchestrator.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/overview.mdx` | 本轮改写 | S1、S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/proactive-dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/resilience.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/routing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/runtime-layers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/sandbox.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/session-service.mdx` | 本轮改写 | S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/sessions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/teams.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/workflow.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/worldmodel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/automation/cron-jobs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/automation/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/automation/hooks.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/activation.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/capability-model.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/hooks-and-prompts.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/overview.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/plugin-package.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/slots-and-replacement.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/trust-and-backends.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/changelog.mdx` | 本轮改写 | S6：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/agent.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/commands.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/config.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/gateway.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/a2a-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/acp-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/agent-components.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/agent-runtime.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/ai-providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/artifacts-deliverables.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/browser-automation.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/browser-workspace.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/builtin-tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/bundled.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/clarification.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/conversation-presentation.mdx` | 本轮改写 | S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/core-types.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/discovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/domain-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/error-handling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/event-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/execution-engine.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/extensions-store.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/extensions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/gateway.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/generation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/group-chat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/identity-context.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/intent-detection.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/logging.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/looping-goal-strategy.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/markdown-utils.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/mcp-integration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/media-processing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/messages.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/pii-protection.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/prompt-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/protocol-adapters.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/resilience.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/search.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/secret-management.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/security-primitives.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/session-recovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/session-wakeups.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/skill-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/skills.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/supervisor-verification.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/task-scheduling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/teams.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/tool-infrastructure.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/voice-streaming.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/workspaces.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/overview.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/panel-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/panel.mdx` | 本轮改写 | S2、S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/plugin-ui.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/development/building.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/development/contributing.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/development/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/development/testing.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/auth.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/agent.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/channels.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/chat.mdx` | 本轮改写 | S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/config.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/cron.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/exec.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/extensions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/graph.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/group_chat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/heartbeat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/identity.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/index.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/logs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/plugins.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/pty.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/runs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/services.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/session.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/skills.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/teams.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/workspace.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/protocol-v1.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/deployment.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/installation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/quick-start.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/index.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/discord.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/imessage.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/panel.mdx` | 本轮改写 | S2、S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/telegram.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/agent-thinking.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/domain-modeling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/redlines.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/exec-approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/ipc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/pairing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/sandboxing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/terminology.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/builtin.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/creating.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/api/jsonrpc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/api/rust.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/1-2-3-4-model.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/a2a.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/acp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/cluster.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/desktop-bridge.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/executor.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/groupchat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/harness.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/memory-evolution.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/orchestrator.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/overview.mdx` | 本轮改写 | S1、S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/proactive-dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/resilience.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/routing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/runtime-layers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/sandbox.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/session-service.mdx` | 本轮改写 | S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/sessions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/teams.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/workflow.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/worldmodel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/automation/cron-jobs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/automation/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/automation/hooks.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/activation.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/capability-model.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/hooks-and-prompts.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/overview.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/plugin-package.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/slots-and-replacement.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/trust-and-backends.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/changelog.mdx` | 本轮改写 | S6：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/agent.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/commands.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/config.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/gateway.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/a2a-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/acp-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/agent-components.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/agent-runtime.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/ai-providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/artifacts-deliverables.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/browser-automation.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/browser-workspace.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/builtin-tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/bundled.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/clarification.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/conversation-presentation.mdx` | 本轮改写 | S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/core-types.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/discovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/domain-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/error-handling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/event-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/execution-engine.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/extensions-store.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/extensions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/gateway.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/generation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/group-chat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/identity-context.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/intent-detection.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/logging.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/looping-goal-strategy.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/markdown-utils.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/mcp-integration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/media-processing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/messages.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/pii-protection.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/prompt-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/protocol-adapters.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/resilience.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/search.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/secret-management.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/security-primitives.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/session-recovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/session-wakeups.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/skill-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/skills.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/supervisor-verification.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/task-scheduling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/teams.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/tool-infrastructure.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/voice-streaming.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/workspaces.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/overview.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/panel-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/panel.mdx` | 本轮改写 | S2、S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/plugin-ui.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/development/building.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/development/contributing.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/development/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/development/testing.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/auth.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/agent.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/channels.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/chat.mdx` | 本轮改写 | S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/config.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/cron.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/exec.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/extensions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/graph.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/group_chat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/heartbeat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/identity.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/index.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/logs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/plugins.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/pty.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/runs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/services.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/session.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/skills.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/teams.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/workspace.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/protocol-v1.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/deployment.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/installation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/quick-start.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/index.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/discord.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/imessage.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/panel.mdx` | 本轮改写 | S2、S4：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/telegram.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/agent-thinking.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/domain-modeling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/redlines.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/exec-approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/ipc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/pairing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/sandboxing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/terminology.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/builtin.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/creating.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |

## 逐阶段结论

<!-- MANUAL:BEGIN -->
### 本轮范围

基线 `d1db4300b`，相对上一轮基线 `e9c68d3fa` 前进了 **60 个提交**。

> **勘误（pass9 补记）**：本文件初稿写的基线是 `8acf824cb`（57 个提交）。能力启停的三个提交 `1c5ed34f7`、`d8f664e2e`、`d1db4300b` 是在 2026-12-04 23:40 的一次快进之后才进入工作树的，本轮实际查证的代码是 `d1db4300b`。基线与提交数在此更正。这一段上游改的是产品形状，不是措辞，站点里有四处与代码相反，外加一处硬漂移：

1. **桌面不再挂 WebView**（`7d704a797`、`ac4651eb7`）——`desktop/nsh-shell/nsh.json` 的 `webview` 能力块整体移除；`desktop/nsh-shell/src/app.rs` 只在 QA 启动时走 `web_view`，其余路径一律 `panel_surface::render(gateway)`。站点原写着"把 `ALEPH_SHELL_PANEL` 留空就会挂 WebView""桌面 IPC 今天只支持 Unix，Windows 继续用 WebView"，两句都与代码相反。
2. **浏览器从内嵌视图变成原生工作区**（`396845b63`、`f4411f123`、`ac4651eb7`）——`browser.workspace` 与按属主隔离的桌面标签页；Canvas HTML 与社区 DOM 改由同一 Gateway 的浏览器 Panel 在隔离框架中呈现，桌面提供浏览器入口。站点原本没有这个概念。
3. **会话呈现成为共享模型**（`7c8ea1255`、`fb54bf631`、`c32ab2d45`、`c047c87a7`）——Panel 与 TUI 落到同一套 `shared/ui_logic` 呈现模型：工具分组、统一 diff 行号槽、会话计划与子活动、回到最新。站点原本没有对应页面。
4. **能力启停统一到一套设置**（`d8f664e2e`）——`capabilities.settings.list` / `capabilities.settings.set` 与 `aleph config capabilities` 把 Terminal、Memory、Sandbox、Browser、Computer Use、A2A/ACP、子代理与语音、通道、能力组、插件与技能、MCP 服务、内置斜杠命令的持久开关聚到一处。**这是本轮唯一的硬漂移**：G1b 方法册门在基线上直接失败（422 个方法里缺 2 个已注册方法）。
5. **子会话历史恢复授权落地**（`aceea5e46`、`918573c0c`、`6e8f4690a`）与**后台子运行存活**（`9d4010a34`）——子会话从持久 `SubagentRelation` 继承根会话的属主与作用域；已提交的后台子运行把取消令牌交给会话的 tracker，工具返回不再让它停下。

### 真值分层

沿用既有分层，不新增层级：

| 层级 | 权威来源 | 本轮的用法 |
|---|---|---|
| T1 | 代码 | 一切"已实现"的判定以 HEAD `d1db4300b` 的源码为准 |
| T2 | 仓库文档 | `docs/reference/*` 作为解释层；与代码冲突时以代码为准并记录漂移 |
| T3 | 站点 | 本轮的产出 |
| T4 | 记忆 | 只用于定位，不作为断言来源 |

**T6 版本锚定**：每个"已落地 / 已退役"的断言都落到一个提交号；上游文档与代码冲突时以代码为准，并在本报告里显式记下漂移。

### 逐阶段结论

| 阶段 | 提交 | 结论 |
|---|---|---|
| S0 | `45d14ba` | 路线图 `docs/ROADMAP-2026-12-pass8.md` 落盘，五处结构性变化各带提交号。 |
| S1 | `6b9edb0` | 新增 `capabilities/activation.mdx`（en+zh），G1b 首次转绿；同时把站点的 RPC 计数从 396 刷新为 422（`scripts/method_audit.py` 的 census 口径），并按 census 重写架构总览里的命名空间计数。 |
| S2 | `7a7f698` | 撤掉"留空 `ALEPH_SHELL_PANEL` 就挂 WebView""桌面 IPC 只支持 Unix"等反向表述；把桌面平台的真实形状写清：原生表面是默认路径，WebView 只在 QA 启动时存在，Windows Local 仍被命名管道验证闸住，Remote 永远需要 Panel 凭据。 |
| S3 | `2d271e1` | 新增 `concepts/browser-workspace.mdx`（en+zh）：RPC 形状、代际与文档纪元、Provider 侧的双引擎交接、显式恢复、Panel 表面与浏览器入口、属主隔离。 |
| S4 | `7e3c042` | 新增 `concepts/conversation-presentation.mdx`（en+zh）：行模型、工具分组、统一 diff 行号槽、阅读位置、回到最新、会话计划、子活动、打开子会话、更早消息。 |
| S5 | `46c0cfc` | 补写唤醒运行时扫描的上限（部分索引 `session_loops_runtime`，只扫仍可能产生影响的行）与后台子代理的存活语义。 |
| S6 | `63818f3`、`4fdcbc5`、本报告 | 更新日志两条 2026-12-04 条目、路线图第七/八节、九道门 + 构建门全绿。 |

### 本轮查证并写进文档的关键代码事实

- `desktop/nsh-shell/src/cli.rs`：`ALEPH_SHELL_PANEL` 未设置或为 `tsx` 且带 `tsx-panel` 特性时注册原生表面；其它值直接退出并打印 "NSH host refused ALEPH_SHELL_PANEL: only \"tsx\", in a tsx-panel build, without QA"。
- `desktop/nsh-shell/src/app.rs`：`panel(launch, window)` 先看 `panel_surface::registered() && launch.qa.is_none()`，其次对非 QA 启动打印 "Native Panel is unavailable in this build."，只有 QA 启动才构造 `web_view`。
- `desktop/nsh-shell/src/panel_host.rs`：可用性判据是 `aleph_client::local_ipc::AVAILABLE`（其值仍为 `cfg!(unix)`），不是"只支持 Unix"的表述；Windows 端点必须是本地命名管道；`aleph.connection` 事件新增 `native_browser_workspace`、`token_authorization`、`browser_origin`。
- `src/gateway/server/browser_workspace.rs`：`install_browser_workspace` 注册 `browser.workspace`，处理器要求 `current_local_desktop_owner()`（否则 PERMISSION_DENIED "desktop owner required"），请求解析失败回 INVALID_PARAMS "invalid browser workspace request"，执行失败回 INTERNAL_ERROR 并带 `{disposition, kind}`；生产接线在 `src/bin/aleph-server/commands/start/mod.rs`。
- `shared/protocol/src/browser_workspace.rs`：`WorkspaceRequest { List, Open { url }, Tab { tab, generation, command } }`、`TabCommand { Frame, Navigate, Reload, RecoverChromium, Input, Close }`、`WorkspaceReply { Tabs, Tab, Frame, Closed }`。
- `crates/aleph-browser-provider/src/workspace.rs`：视口 1024×640，单帧上限 1 MB，分块 48 KB，最多 16 个标签页；开页先走 Obscura；自动交接要求 Obscura 对 `Page.captureScreenshot` 明确回 CDP `-32601`，且新的 Chromium 首帧必须能解码成恰好视口大小的 JPEG；`RecoverChromium` 在非 Obscura 上回 "Chromium is already in use"。
- `shared/ui_logic/src/transcript/`：呈现模型是纯数据，`group_entries` 只合并只读行，Edit/Write/Bash 永不分组且总是打断一个 run；`COLLAPSED_DIFF_ROWS` = 2、`EXPANDED_DIFF_ROWS` = 400、LCS 单元预算 20 万 / 100 万、`MAX_INLINE_LINE_CHARS` = 700；删除行显示旧行号，新增与上下文行显示新行号。
- `shared/protocol/src/plan.rs` 与 `interfaces/panel/modules/chat/Activity.tsx`：会话计划来自 `chat.history` 的 `plan` 与 `RunSummary.plan`，子活动来自共享的 `shared/ui_logic/src/subagent_tree.rs`。
- `src/gateway/session_projector/child_relations.rs` 与 `src/gateway/session_store/child.rs`：子会话从持久关系继承属主与作用域；没有可信归属的 Group 父节点仍然拒绝。
- `src/looping/store.rs`：`RUNTIME_ROW` 只保留状态非 `stopped` 或仍带 wakeup / workflow watch / process watch / batch watch 的行；JSON 解析不了的行保留给既有解码器；部分索引 `session_loops_runtime` 让扫描走索引。
- `src/agents/subagent_tool/spawn.rs` 与 `src/gateway/execution_engine/engine.rs`：已提交的后台子运行把自己的取消令牌交给会话 tracker；前台子运行仍挂在工具调用上。
- `src/capability/settings.rs` 与 `src/gateway/handlers/capability_settings.rs`：能力启停目录、`SetCapabilitySetting`、四种回执结果与两种错误形态（`unknown_setting` / `revision_conflict`）。

### 仍标「规划中」的条目

规划中小节 12 个（zh 6 / en 6），引用提交 0 次。数量与上一轮持平：插件 UI 的两条「规划中」在上一轮已落地，本轮没有新增，也没有减少。

### 遗留债务状态

- `scripts/baseline.json` 十二段仍全为 0 —— 本轮没有放宽任何门，也没有新增门禁。
- 站点规模从每种语言 167 页增至 170 页；锚点 6519 个，失效 0；方法册 422 个方法，ghost 0、missing 0；基线十二段全 0；构建门 `next build` / `tsc --noEmit` / `eslint` 退出码 0（55.3s）。
- `browser.workspace` 目前只在桌面 Local 可达，站点明确写了"处理器要求当前桌面属主"这个前提，没有把它推广成通用契约。
- Windows Local 仍被命名管道验证闸住，站点写的是"等待验证"，不是"已支持"。
- 上游 `docs/reference/CAPABILITY_SETTINGS.md` 里的 Windows p95 表格是那一次验证的记录，站点只描述语义，没有把性能数字写成产品保证。

### 复核方法

```sh
cd /home/zou/data/workspace/Aleph-docs
python3 scripts/run_gates.py --repo ../Aleph --docs content/docs --build
python3 scripts/verification_report.py --repo ../Aleph --docs content/docs \
  --out docs/VERIFICATION-2026-12-pass8.md --since b78da5f \
  --title "Aleph 文档站终验报告（2026-12 pass8）" --build
```

单门复查用同一组参数去掉 `--build` 并指定门名，例如 `python3 scripts/method_audit.py --repo ../Aleph --docs content/docs --raw`。
基线棘轮只在确认某条漂移属于既有债务时才允许下调，且必须同步改 `scripts/baseline.json` 与本报告。
<!-- MANUAL:END -->
