# Aleph 文档站终验报告（2026-12 pass11）

> 本文件由 `scripts/verification_report.py` 生成**机器部分**，逐阶段结论由主 agent 撰写。
> 复核命令：`python3 scripts/run_gates.py --repo ../Aleph --build`。

## 门禁结果

| 门 | 结果 | 明细 |
|----|------|------|
| G1 锚点门 | PASS | 页面 344，锚点 6692，失效 0（路径 0，裸文件名 0；新增 0，基线旧债 0；历史免检行 2309） |
| G1b 方法册 | PASS | census methods: 444   documented dotted tokens: 527<br>ghost (documented, absent from code): 0（新增 0，基线旧债 0）<br>missing (registered, undocumented): 0（新增 0，基线旧债 0） |
| G1c 符号门 | PASS | 页面 344，失效 0（新增 0，基线旧债 0） |
| G1d 工具名门 | PASS | registered builtin tools: 209   documented tool claims: 175<br>ghost (documented, not registered): 0（新增 0，基线旧债 0）<br>missing (registered, undocumented): 0（新增 0，基线旧债 0） |
| G1e 规划中门 | PASS | 规划中小节 12（zh 6 / en 6），引用提交 0 次、分支 0 次，失效 0（新增 0，基线旧债 0） |
| G1f 对账门 | PASS | 上游版本 40 个，站点 zh 11 / en 11 个，覆盖边界 26.6.29，失效 0（新增 0，基线旧债 0） |
| G2 事实门 | PASS |  |
| G3 结构门 | PASS |  |
| G4 双语门 | PASS |  |
| G5 构建门 | PASS | `next build` / `tsc --noEmit` / `eslint` 退出码 0（63.3s） |

## 规模

- 页面：zh 172 页 / en 172 页
- 代码锚点：6692 个被检查，0 个失效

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
| `content/docs/zh/architecture/1-2-3-4-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/a2a.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/acp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/cluster.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/design-patterns.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/desktop-bridge.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/executor.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/groupchat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/harness.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/memory-evolution.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/orchestrator.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/proactive-dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/resilience.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/routing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/runtime-layers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/sandbox.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/session-service.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/sessions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/teams.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/workflow.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/worldmodel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/automation/cron-jobs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/automation/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/automation/hooks.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/activation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/capability-model.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/capability-plane.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/hooks-and-prompts.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/overview.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/plugin-package.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/slots-and-replacement.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/trust-and-backends.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/changelog.mdx` | 本轮改写 | S6：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/agent.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/cli/commands.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/cli/config.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/cli/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/a2a-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/acp-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/agent-components.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/agent-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/ai-providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/artifacts-deliverables.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/browser-automation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/browser-workspace.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/builtin-tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/bundled.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/clarification.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/conversation-presentation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/core-types.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/discovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/domain-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/error-handling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/event-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/execution-engine.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/extensions-store.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/extensions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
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
| `content/docs/zh/concepts/session-wakeups.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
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
| `content/docs/zh/desktop-hosts/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/panel-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/plugin-ui.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/development/building.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/development/contributing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/development/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/development/testing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/auth.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/agent.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/channels.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/chat.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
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
| `content/docs/zh/gateway/methods/index.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/logs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/memory.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/plugins.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/providers.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/pty.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/runs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/services.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/session.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/skills.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/teams.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/workspace.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/protocol-v1.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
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
| `content/docs/zh/interfaces/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/telegram.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/tui.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/agent-thinking.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/domain-modeling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/redlines.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/exec-approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/ipc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/pairing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/sandboxing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/terminology.mdx` | 本轮改写 | S6：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/tools/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/builtin.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/creating.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/api/jsonrpc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/api/rust.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/1-2-3-4-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/a2a.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/acp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/cluster.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/design-patterns.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/desktop-bridge.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/executor.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/groupchat.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/harness.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/memory-evolution.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/orchestrator.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/proactive-dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/resilience.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/routing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/runtime-layers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/sandbox.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/session-service.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/sessions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/teams.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/workflow.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/worldmodel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/automation/cron-jobs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/automation/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/automation/hooks.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/activation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/capability-model.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/capability-plane.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/hooks-and-prompts.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/overview.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/plugin-package.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/slots-and-replacement.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/trust-and-backends.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/changelog.mdx` | 本轮改写 | S6：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/agent.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/cli/commands.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/cli/config.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/cli/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/a2a-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/acp-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/agent-components.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/agent-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/ai-providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/artifacts-deliverables.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/browser-automation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/browser-workspace.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/builtin-tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/bundled.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/clarification.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/conversation-presentation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/core-types.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/discovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/domain-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/error-handling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/event-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/execution-engine.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/extensions-store.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/extensions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/gateway.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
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
| `content/docs/en/concepts/session-wakeups.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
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
| `content/docs/en/desktop-hosts/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/panel-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/plugin-ui.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/development/building.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/development/contributing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/development/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/development/testing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/auth.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/agent.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/arena.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/channels.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/chat.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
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
| `content/docs/en/gateway/methods/index.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/logs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/memory.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/plugins.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/providers.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/pty.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/runs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/services.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/session.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/skills.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/teams.mdx` | 本轮改写 | S5：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/tools.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/wizard.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/workspace.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/protocol-v1.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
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
| `content/docs/en/interfaces/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/telegram.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/tui.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/agent-thinking.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/domain-modeling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/redlines.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/exec-approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/ipc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/pairing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/sandboxing.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/terminology.mdx` | 本轮改写 | S6：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/tools/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/builtin.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/creating.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |

## 逐阶段结论

<!-- MANUAL:BEGIN -->
### 本轮范围

基线 `fd032793f7`（`Merge branch 'refactor/team-coordination-architecture'`，2026-12-10），相对上一轮基线 `386fec4f9` 前进了 **623 个提交**（1073 个文件，+103319 / -19053）。基线用 `git merge-base --is-ancestor 386fec4f9 fd032793f7` 核对通过。

这一批提交不是边角修补：上游把 **harness、zahir、capability、plugins** 四个概念的关系重新定义了一次。站点开工时有四处硬错误——Harness 页的 `CEILING = 5535`、被当成字段的 `hit_limit`、被当成依赖的 `Sandbox`；Capability 页仍在描述上游已经删掉的 `Zahir::project` 与 `TransportTarget`；插件页停在「插件发布自己的 Tool」的旧阶段。门禁本身也是红的：G1 有 9 处失效锚点（上游把 `src/agents/swarm/tasks/` 移到了 `src/tasks/coordination/`），G1b 有 7 个已注册未写进文档的方法，G3 因为 `node_modules` 缺失而算不出 `#fragment` 目标。

本轮的落点因此是**四个概念的分工**：

1. **新增能力平面页**（zh + en）——上游 `docs/reference/ARCHITECTURE.md` 的「Capability Plane」一节把四个概念并排放进同一张架构图。站点照着这张关系图写了一页：Capability 描述能力、Zahir 解析能力、Harness 执行能力、Plugin 供给能力；发布与撤销由生产来源持有（`ToolHandlerRegistry` / `ChannelRegistry` / `OwnershipTree`）。
2. **Harness 页**——行数棘轮从 5535 更正为 5077，`hit_limit` 从「字段」更正为「由 `terminate_reason` 派生的方法」，`Sandbox` 从依赖清单里删掉，并补上薄 Harness 哲学、编排器桥接与三态成本结算。
3. **Capability / Zahir 页**——删掉上游 `d318d79b89` 已经删除的 `Zahir::project`、`TransportTarget`、`Projection`，列出 Zahir 今天的九个方法，并写清「投影」现在指「挂载来源并跟踪成员关系」，不是「按传输类型投影一份目录」。
4. **插件页**——补上规范能力收敛（`d6f5b47521`）、围栏调用与原子项目卸载（`b1077f4093`）、MCP 目录通知（`3b6d93bf1f`）。

### 真值分层

沿用既有分层，不新增层级：

| 层级 | 权威来源 | 本轮的用法 |
|---|---|---|
| T1 | 代码 | 一切「已实现」的判定以 HEAD `fd032793f7` 的源码为准 |
| T2 | 上游仓文档 | `docs/reference/*.md` 作为解释层；与代码冲突时以代码为准并记录漂移 |
| T3 | 站点 | 本轮的产出 |
| T4 | 记忆 | 只用于定位，不作为断言来源 |

**T8 版本锚定**：每个「已落地 / 已退役」的断言都落到一个提交号或一个可指认的源文件；上游设计文档里的能力一律标「规划中」，上游测量数字不写成产品保证。

本轮新增的一条口径：上游 `docs/reference/ARCHITECTURE.md` 的「Capability Plane」是四个概念之间的**关系图**，但它是自述不是代码；站点引用它时写「上游架构文档这样定义」，凡是落到具体行为的断言仍回到 T1。

### 逐阶段结论

| 阶段 | 提交 | 结论 |
|---|---|---|
| S0 | `eaf4a0a` | 基线核对（`merge-base --is-ancestor` + 主题清单）并落盘 `docs/ROADMAP-2026-12-pass11.md`。 |
| S1 | `d1ef67c` | 9 处失效锚点（`src/agents/swarm/tasks/` → `src/tasks/coordination/`）改指新路径；补写 7 个已注册未写进文档的方法（聊天队列 3 个、团队创建 2 个、嵌入运行态 1 个、重嵌入状态 1 个）；恢复 `node_modules` 让 G3 的片段校验重新可用。 |
| S2 | `d17b969` | `architecture/harness.mdx` 改写行数棘轮（`CEILING = 5077`、`BUDGETED` 十二文件、顶格 `#[cfg(test)]` 计法）、`AgentHarness` 结构体（删掉不存在的 `hit_limit` 字段）、25 字段的 `HarnessDeps`、薄 Harness 哲学、编排器桥接与 `RunUsageSink` 的三态成本结算。 |
| S3 | `264b484` | `capabilities/capability-model.mdx` 删除已退役 API 并列出 Zahir 今天的九个方法；新增 `capabilities/capability-plane.mdx`（zh + en）。 |
| S4 | `d67517e` | `capabilities/plugin-package.mdx` 新增「插件工具与能力契约」；`capabilities/overview.mdx` 与 `terminology.mdx` 补交叉链接与四个新术语；`capabilities/meta.json` 把能力平面页放进导航。 |
| S6 | `d942718` 与本提交 | 更新日志新增 2026-12-10 条目（en+zh）；本报告；九道门与构建门全绿。 |

### 本轮查证并写进文档的关键代码事实

- **Harness 行数棘轮**：`src/harness/tests/budget.rs:825` 的 `CEILING = 5077`；`BUDGETED`（`budget.rs:45`）点名 12 个文件（8 个顶层 + `agent/` 下 4 个）；`budgeted_lines`（`budget.rs:843`）按**首个顶格** `#[cfg(test)]` 截断，`l.starts_with("#[cfg(test)]")` 是刻意的——历史上的宽松匹配把 `agent.rs` 尾部 846 行生产代码算成了测试代码。
- **Harness 文件集与预算已经不同步**：`src/harness/` 现在实际有 15 个生产 `.rs` 文件，`agent/control.rs`、`agent/phases.rs`、`agent/remote.rs` 没有进入 `BUDGETED`；因此 `the_harness_is_still_exactly_the_twelve_files_r10_names`（`budget.rs:875`）在当前上游树上会失败，行数断言仍成立。站点如实记录，没有为了好看去改上游。
- **`AgentHarness` 的状态**：`src/harness/agent.rs:64` 的结构体有 12 个字段，没有 `hit_limit`；`hit_limit` 是 `agent.rs:237` 的方法，由 `terminate_reason` 派生。
- **`HarnessDeps`**：`src/harness/deps.rs:20` 起共 25 个字段；沙箱不在其中，准入与隔离在 `src/tools/scoped/dispatch.rs`。
- **薄 Harness 边界**：`src/harness/tests/budget.rs:951` 的 `the_harness_names_no_concrete_backend` 用文本扫描守住「循环不出现具体后端路径」；`src/harness/CLAUDE.md` 要求新代码先回答三问。
- **Zahir 的九个方法**：`describe`、`lookup_descriptor`、`lookup_descriptor_for_cache`、`descriptor_revision`、`resolve`、`validate_lease`、`activate`、`subscribe`、`subscribe_events`（`src/capability/facade.rs`）。`resolve` 返回带 owner generation 的租约而不是活的 handler；`descriptor_revision` 是新鲜度提示不是授权结论。
- **已退役的投影轴**：`d318d79b89` 删除 `Zahir::project`、`TransportTarget` 与 `Projection` trait，三者仓内生产调用数为 0；`ProjectionMetadata.surface` 在生产路径上恒为 `None`。保留下来的是 `ProjectionHost` / `ProjectionHandle`。
- **插件工具的规范能力路径**：`RuntimeOwner`（`src/extension/runtime_owner.rs`）把 WASM 的 Cold 声明与 Ready 处理器写进 `ToolHandlerRegistry`（`src/tools/registry.rs`）；`ToolBackendAdapter`（`src/capability/backend.rs`）是 Zahir 侧把注册表条目适配成可调用工具的适配器；卸载是一次注册表修订；MCP 侧发 `notifications/tools/list_changed`。
- **插件能力收敛的三个提交**：`d6f5b47521`（2026-12-09，收敛到规范能力）、`b1077f4093`（2026-12-10，围栏调用 + 原子项目卸载）、`3b6d93bf1f`（2026-12-10，MCP 会话通知）。

### 仍标「规划中」的条目

12 个小节（zh 6 / en 6），与上一轮相同；本轮没有新增，也没有消除。

### 遗留债务状态

- `scripts/baseline.json` 十二段全 0。
- 门禁变化：无。门数仍是九道；本轮只扩展了已有门的覆盖面（新增页面的 `#fragment` 目标必须过 G3）。
- 页面数：zh 172 / en 172（本轮新增 1 组双语页面：能力平面）。
- 上游残留：站点没有断言依赖未合入的上游工作；`src/harness/` 的十二文件断言在上游仍是红的，站点如实记录而没有替上游修。
- 与路线图的偏差：S5 原计划单独提交「能力平面页进入导航」，实际与 S4 的插件页改动一起提交（`d67517e`），因为两者共享同一组交叉链接改动。

### 复核方法

```sh
cd <Aleph-docs 仓库根目录>

# 九道门 + 构建门
python3 scripts/run_gates.py --repo ../Aleph --docs content/docs --build

# 单门
python3 scripts/anchor_check.py   --repo ../Aleph --docs content/docs
python3 scripts/method_audit.py   --repo ../Aleph --docs content/docs
python3 scripts/symbol_check.py   --repo ../Aleph --docs content/docs
python3 scripts/freshness_audit.py --repo ../Aleph --docs content/docs --gate structure

# 重新生成本报告的机器部分（必须在内容提交之后跑）
python3 scripts/verification_report.py --repo ../Aleph --docs content/docs \
  --out docs/VERIFICATION-2026-12-pass11.md --since e85adb9 \
  --title "Aleph 文档站终验报告（2026-12 pass11）" --build
```
<!-- MANUAL:END -->
