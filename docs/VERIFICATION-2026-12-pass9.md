# Aleph 文档站终验报告（2026-12 pass9）

> 本文件由 `scripts/verification_report.py` 生成**机器部分**，逐阶段结论由主 agent 撰写。
> 复核命令：`python3 scripts/run_gates.py --repo ../Aleph --build`。

## 门禁结果

| 门 | 结果 | 明细 |
|----|------|------|
| G1 锚点门 | PASS | 页面 342，锚点 6537，失效 0（路径 0，裸文件名 0；新增 0，基线旧债 0；历史免检行 2027） |
| G1b 方法册 | PASS | census methods: 422   documented dotted tokens: 506<br>ghost (documented, absent from code): 0（新增 0，基线旧债 0）<br>missing (registered, undocumented): 0（新增 0，基线旧债 0） |
| G1c 符号门 | PASS | 页面 342，失效 0（新增 0，基线旧债 0） |
| G1d 工具名门 | PASS | registered builtin tools: 209   documented tool claims: 175<br>ghost (documented, not registered): 0（新增 0，基线旧债 0）<br>missing (registered, undocumented): 0（新增 0，基线旧债 0） |
| G1e 规划中门 | PASS | 规划中小节 12（zh 6 / en 6），引用提交 0 次、分支 0 次，失效 0（新增 0，基线旧债 0） |
| G1f 对账门 | PASS | 上游版本 40 个，站点 zh 11 / en 11 个，覆盖边界 26.6.29，失效 0（新增 0，基线旧债 0） |
| G2 事实门 | PASS |  |
| G3 结构门 | PASS |  |
| G4 双语门 | PASS |  |
| G5 构建门 | PASS | `next build` / `tsc --noEmit` / `eslint` 退出码 0（52.2s） |

## 规模

- 页面：zh 171 页 / en 171 页
- 代码锚点：6537 个被检查，0 个失效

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
| `content/docs/zh/api/rust.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/1-2-3-4-model.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/a2a.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/acp.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/clawhub.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/cluster.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/desktop-bridge.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/executor.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/gateway.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/groupchat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/harness.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/memory-evolution.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/orchestrator.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/proactive-dispatcher.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/providers.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/resilience.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/routing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/runtime-layers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/sandbox.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/session-service.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/sessions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/teams.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/tools.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/workflow.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/architecture/worldmodel.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/automation/cron-jobs.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/automation/events.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/automation/hooks.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/activation.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/capability-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/hooks-and-prompts.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/plugin-package.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/slots-and-replacement.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/capabilities/trust-and-backends.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/changelog.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/cli/agent.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/commands.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/config.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/cli/gateway.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/a2a-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/acp-protocol.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/agent-components.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/agent-runtime.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/ai-providers.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/arena.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/artifacts-deliverables.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/browser-automation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/browser-workspace.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/builtin-tools.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/bundled.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/clarification.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/conversation-presentation.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/core-types.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/daemon.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/discovery.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/domain-model.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/error-handling.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/event-system.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/execution-engine.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/extensions-store.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/extensions.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/gateway.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/generation.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/group-chat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/identity-context.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/intent-detection.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/logging.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/looping-goal-strategy.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/markdown-utils.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/mcp-integration.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/media-processing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/memory.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/messages.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/pii-protection.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/prompt-system.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/protocol-adapters.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/resilience.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/search.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/secret-management.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/security-primitives.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/session-recovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/session-wakeups.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/skill-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/skills.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/supervisor-verification.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/task-scheduling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/teams.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/thinker.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/tool-infrastructure.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/voice-streaming.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/wizard.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/concepts/workspaces.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/panel-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/desktop-hosts/plugin-ui.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/development/building.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/development/contributing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/development/design-patterns.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/development/testing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/auth.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/agent.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/arena.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/browser.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/channels.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/chat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/config.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/cron.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/exec.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/extensions.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/graph.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/group_chat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/heartbeat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/identity.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/index.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/logs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/mcp.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/memory.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/plugins.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/providers.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/pty.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/runs.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/services.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/session.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/skills.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/teams.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/tools.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/wizard.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/methods/workspace.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/protocol-v1.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/gateway/protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/configuration.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/deployment.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/installation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/quick-start.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/getting-started/wizard.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/index.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/discord.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/imessage.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/overview.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/telegram.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/interfaces/tui.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/agent-thinking.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/domain-modeling.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/philosophy/redlines.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/exec-approval.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/security/ipc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/security/pairing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/security/sandboxing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/terminology.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/tools/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/builtin.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/zh/tools/creating.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/zh/tools/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/api/jsonrpc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/api/rust.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/1-2-3-4-model.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/a2a.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/acp.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/clawhub.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/cluster.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/design-patterns.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/desktop-bridge.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/dispatcher.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/executor.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/gateway.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/groupchat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/harness.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/memory-evolution.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/memory.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/orchestrator.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/proactive-dispatcher.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/providers.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/resilience.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/routing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/runtime-layers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/sandbox.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/session-service.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/sessions.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/teams.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/thinker.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/architecture/tools.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/workflow.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/architecture/worldmodel.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/automation/cron-jobs.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/automation/events.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/automation/hooks.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/activation.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/capability-model.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/hooks-and-prompts.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/plugin-package.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/providers.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/slots-and-replacement.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/capabilities/trust-and-backends.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/changelog.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/cli/agent.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/commands.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/config.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/cli/gateway.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/a2a-protocol.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/acp-protocol.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/agent-components.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/agent-runtime.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/ai-providers.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/approval.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/arena.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/artifacts-deliverables.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/browser-automation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/browser-workspace.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/builtin-tools.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/bundled.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/clarification.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/clawhub.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/configuration.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/conversation-presentation.mdx` | 本轮改写 | S1：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/core-types.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/daemon.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/discovery.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/domain-model.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/error-handling.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/event-system.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/execution-engine.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/extensions-store.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/extensions.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/gateway.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/generation.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/group-chat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/identity-context.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/intent-detection.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/logging.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/looping-goal-strategy.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/markdown-utils.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/mcp-integration.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/media-processing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/memory.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/messages.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/pii-protection.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/prompt-system.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/protocol-adapters.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/resilience.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/search.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/secret-management.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/security-primitives.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/session-recovery.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/session-wakeups.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/skill-system.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/skills.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/supervisor-verification.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/task-scheduling.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/concepts/teams.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/thinker.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/tool-infrastructure.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/voice-streaming.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/wizard.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/concepts/workspaces.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/panel-runtime.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/desktop-hosts/plugin-ui.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/development/building.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/development/contributing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/development/design-patterns.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/development/testing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/auth.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/agent.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/arena.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/browser.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/channels.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/chat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/config.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/cron.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/daemon.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/events.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/exec.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/extensions.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/graph.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/group_chat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/heartbeat.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/identity.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/index.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/logs.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/mcp.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/memory.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/plugins.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/providers.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/pty.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/runs.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/services.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/session.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/skills.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/teams.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/tools.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/wizard.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/methods/workspace.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/gateway/protocol-v1.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/gateway/protocol.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/configuration.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/deployment.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/installation.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/quick-start.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/getting-started/wizard.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/index.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/discord.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/imessage.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/overview.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/panel.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/telegram.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/interfaces/tui.mdx` | 本轮改写 | S2：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/agent-thinking.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/domain-modeling.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/philosophy/redlines.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/exec-approval.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/security/ipc.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/overview.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/security/pairing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/security/sandboxing.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/terminology.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/tools/browser.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/builtin.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |
| `content/docs/en/tools/creating.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/mcp.mdx` | 沿用前轮 | 前轮已校准，本轮未改动，站内复查零失效 | G1–G4 通过 |
| `content/docs/en/tools/overview.mdx` | 本轮改写 | S3：改写后符号 / 锚点 / 方法册零失效 | G1–G4 通过 |

## 逐阶段结论

<!-- MANUAL:BEGIN -->### 本轮范围

基线 `d1db4300b`（`Merge remote-tracking branch 'origin/main'`），相对上一轮基线 `e9c68d3fa` 前进了 **60 个提交**。上游在这 60 个提交里做完了能力启停（`1c5ed34f7`、`d8f664e2e`），本轮开工时 `HEAD` 已经是 `d1db4300b`，因此这一轮不是追漂移，而是**纠错 + 复核 + 补覆盖 + 修链接**：

1. **上一轮的基线标签是错的，必须勘误。** pass8 的路线图与终验报告把基线写成 `8acf824cb`（57 个提交），但能力启停那两个提交是在 2026-12-04 23:40 的一次 `merge origin/main` 快进之后才进入工作树的——而 pass8 的上游查证正是在那次快进之后做的。结论是 pass8 的内容结论成立（它读的确实是 `d1db4300b` 的代码），但基线标签错了。本轮第一件事就是把它改对，否则后面每一轮都从错误的锚点起算。
2. **复核上一轮新增的三张页面。** `capabilities/activation.mdx`、`concepts/browser-workspace.mdx`、`concepts/conversation-presentation.mdx`（各 en+zh）断言密度最高——枚举值、字段名、ID 形态、判定顺序，最容易抄错。本轮逐条对回代码，改掉了 4 类不符（能力启停页的 `origin` 归属、`Applied live?` 的映射、CLI 的终端要求、slash 命令的 `mcp:<server-id>` 条目；浏览器工作区页的 Close 是否排队；会话呈现页的阅读位置与"更早消息"）。
3. **补上缺席的一整类客户端：终端客户端。** `interfaces/tui`（crate `aleph-tui`）59 个 Rust 文件、一套斜杠命令、一套主题、一套配对流程，站点此前**一页都没有**。
4. **站内链接几乎全部指向不存在的路径。** 831 条绝对站内链接全部带 `/docs` 前缀，而站点路由里没有 `/docs` 段、英文站又不带前缀——实测 **831 条全部 404**。另有 23 个死目标、19 处失效片段、3 条死相对链接、英文 API Reference 整页不可达。

### 真值分层

沿用既有分层，不新增层级：

| 层级 | 权威来源 | 本轮的用法 |
|---|---|---|
| T1 | 代码 | 一切"已实现"的判定以 HEAD `d1db4300b` 的源码为准 |
| T2 | 仓库文档 | `docs/reference/*` 作为解释层；与代码冲突时以代码为准并记录漂移 |
| T3 | 站点 | 本轮的产出 |
| T4 | 记忆 | 只用于定位，不作为断言来源 |

**T6 版本锚定**：每个"已落地 / 已退役"的断言都落到一个提交号或一个可指认的源文件。

### 逐阶段结论

| 阶段 | 提交 | 结论 |
|---|---|---|
| S0 | `33cc868` | 勘误 pass8 的基线标签（`8acf824cb` → `d1db4300b`，57 → 60 个提交，两份文件加勘误说明），并落盘 `docs/ROADMAP-2026-12-pass9.md`。 |
| S1 | `4b6ccef`、`a64605b` | 三张新页面逐条对回代码；`a64605b` 修掉 S1 自己引入的 MDX 表达式错误（正文里的 `{id}` 被 MDX 当 JS 表达式，页面在预渲染期崩溃——只有构建门能看见）。 |
| S2 | `3f9cf9e` | 新增 `interfaces/tui.mdx`（en+zh，13 节）：它是什么、怎么起、怎么配对、怎么连、斜杠命令、会话旋钮、命令树、外观、鼠标与剪贴板、浏览器查看器、它不做什么。接入 `interfaces/meta.json` 与 `interfaces/overview.mdx`。 |
| S3 | `e162be2`、`5b3ee53`、`f080d2d` | 831 条绝对链接去掉 `/docs` 前缀；23 个死目标重定向到真实页面并改掉对应的链接文字；3 条死相对链接修正；19 处失效片段修正；英文 API Reference 的 `/api` 段不可达修复；G3 结构门扩展到绝对链接，并把相对链接从"按文件解析"改成"按路由解析"。 |
| S4 | `e039871`、本报告 | 路线图第七/八节落盘，九道门 + 构建门全绿，终验报告成文。 |

### 本轮查证并写进文档的关键代码事实

**能力启停页（`capabilities/activation.mdx`）**

- `src/capability/settings.rs`：核心行的 `kind` = memory / sandbox / browser / computer-use / a2a / acp / subagents / voice，`category` = memory / execution / protocols / voice；技能、插件、通道、MCP、内置命令、能力组各成一族。ID 形态是 `mcp:<server.id>`、`plugin:<selector>`、`skill:<metadata.id>`、`channel:<instance.id>`、`group:<id>`、`builtin:<tool.id>`（例如 `builtin:cron_manage`）。
- `src/config/reload_impact.rs`：live 段只有 `policies.spend`、`policies.computer_use`、`policies.terminal`、`policies.browser`、`general.browser`、`memory.dreaming.graph_recompute`、`skills.provider`、`mcp_provider`、`mcp_server.expose`、`voice.enabled`、`sandbox`。所以"立刻生效"的是 terminal / computer-use / browser / voice / sandbox / subagents，需要重启的是 memory / a2a / acp——站点表格的"Applied live?"一列是照这份分类写的，不是手抄的清单。
- `src/capability/settings.rs:341-369`：回执结果由 `live_apply::classify_verified` 推出——落到 live 且被确认是 `Applied`，改动生效但不在 live 段是 `RestartRequired`，在 live 段但没被确认是 `ApplyFailed`，没改动是 `Unchanged`。MCP 一族只有 `Applied` / `Unchanged`。
- `src/config/capability_groups.rs:143-151`：能力组的 `enabled` **默认是 false**，写下来但没显式 `enabled = true` 的组是关的；有效规则是 `native_enabled && group_enabled`。
- `src/capability/settings.rs:868` 与 `src/mcp/manager/provider_definitions.rs:105-118`：MCP 行的写入只落配置并触发 reconcile，不会顺手启停进程；被禁用的服务其在途启动会被取消。站点因此写成"写配置，不负责起停"。
- `src/config/structs.rs:61-67`：`builtin:help` / `builtin:stop` / `builtin:abort` 是恢复命令，永远开启且不可编辑。
- `interfaces/cli/src/commands/capability_settings.rs`：终端要求只在"既没有 `--list`、也没有 `--set`、也没有 `--json`"时触发；`--set` 会先读一遍当前行，把刚读到的 revision 一起发出去。

**浏览器工作区页（`concepts/browser-workspace.mdx`）**

- `shared/protocol/src/browser_workspace.rs`：`WorkspaceRequest { List, Open { url }, Tab { tab, generation, command } }`、`TabCommand { Frame, Navigate, Reload, RecoverChromium, Input, Close }`、`WorkspaceReply { Tabs, Tab, Frame, Closed }`。
- `src/gateway/server/browser_workspace.rs:15`：`install_browser_workspace` 注册 `browser.workspace`，处理器要求 `current_local_desktop_owner()`，否则 PERMISSION_DENIED "desktop owner required"。
- `crates/aleph-browser-provider/src/workspace.rs`：视口 1024×640，单帧上限 1 MB，分块 48 KB，最多 16 个标签页；开页先走 Obscura，交接要求 Obscura 对 `Page.captureScreenshot` 明确回 CDP `-32601`，且新的 Chromium 首帧必须能解出恰好视口大小的 JPEG。
- 一处修正：原页面写 Close"在标签页的操作闸之前被受理，所以永远不会排在运行中的命令后面"——**与代码相反**。`workspace.rs:219` 的 Close 分支同样要走标签页的操作许可。两份语言都改成"Close 走在自己的路径上，先退役标签页并回 `Closed`，但仍要拿标签页的操作许可"。

**会话呈现页（`concepts/conversation-presentation.mdx`）**

- `shared/ui_logic/src/state/chat_scroll.rs`：`scroll_action(prev, next, stuck_to_bottom) -> ScrollAction`，`ScrollAction { PinToBottom, MarkUnseen, Leave }`；`ListCursor { conv, sends, rows }` 里的 `sends` 属于查看者自己的发送路径，所以项目房间里别人的发言不会把视口拽走。TUI 每轮主循环应用一次（`interfaces/tui/src/tui/app/mod.rs:1339`）。
- `src/gateway/handlers/chat.rs:150`：`chat.history` 的 `scrollback` 对象带不透明的 `before` 令牌与上限 200 行的 `limit`；回答里带 `scrollback { requested_before, next_before, status }`，`ScrollbackStatus { Ready, StaleBoundary, ContinuationUnavailable }`。Panel 按页加载，终端只读尾部。
- `shared/protocol/src/plan.rs`：`PlanSnapshot { objective, items, complete }`，`PlanItemStatus { Pending, InProgress, Completed }`。

**终端客户端页（`interfaces/tui.mdx`）**

- `interfaces/tui/Cargo.toml`：crate `aleph-tui`，注释明确写着"MUST NOT depend on alephcore"——它只通过 WebSocket 与 Gateway 说话。
- `interfaces/tui/src/main.rs`：`--server/-s`、`--session/-k`、`--continue`、`--verbose/-v`、`--config/-c`、`--paired`、`--pair`；`--continue` 没有短参数，因为 `-c` 已经是 `--config`。
- `interfaces/tui/src/pairing.rs`：配对票据只能从隐藏输入的交互式终端提示读入（`PAIR_PROMPT = "Pairing ticket (input hidden): "`、`MAX_TICKET_LEN = 512`），管道或重定向时回 `--pair needs an interactive terminal to read the pairing ticket; refusing to read it from a pipe or redirect`；长期令牌存进系统钥匙串。
- `interfaces/tui/src/viewer_launcher.rs`：`ViewerLauncherConfig::default()` 是关闭的，`ViewerLauncher::launch` 直接回 `LaunchError::Disabled`——**终端客户端一个浏览器都不会起**。启动 URL 的 nonce 只在 fragment 里，不上线、不进 `Referer`、不进服务端日志。站点写"默认关闭"。
- `interfaces/tui/src/tui/slash.rs`：本地命令目录与 `ToolProgressMode { Off, New, All, Verbose }`；`SessionKnob` 有 ExecTier / Mode / Think / Memory 四项，**模型固定项被刻意排除**，因为 `select_model` 才是它的权威写入方。
- `docs/reference/TUI_THEMES.md`：内置 Amber（默认）/ Tide / Jade / Iris / Paper；`/theme`、`/theme list`、`/theme <name>`、`/theme reload`；启动优先级 `ALEPH_TUI_THEME` → `<ALEPH_HOME>/tui-theme` → `amber`；社区主题是纯数据 JSON（`extends` 一份内置色板，颜色可写 `#rrggbb` / `"terminal"` / ANSI 0–255，128 KiB 上限）。
- `src/gateway/handlers/commands.rs:16-24`：命令树按接口名分流——`panel`/`webchat`/`web` 走面板通道，`tui`/`cli`/`terminal` 走 CLI 通道。

**链接与路由（`next.config.ts`、`scripts/freshness_audit.py`）**

- 站点路由是 `src/app/[lang]/[[...slug]]`，英文不带前缀、中文挂 `/zh`（`src/lib/i18n.ts` 的 `hideLocale: "default-locale"`）。
- `/api` 是 Next.js 的路由段（搜索接口 `src/app/api/search/route.ts` 住在这里），`[lang]/[[...slug]]` 因此永远接不到 `/api/rust` 与 `/api/jsonrpc`；`src/proxy.ts` 的 i18n matcher 又把 `/api` 排除在外，英文两页 404 而 `/zh/api/rust` 正常。修法是 `next.config.ts` 里把 `/api/:path*` 改写到 `/en/api/:path*`，`/api/search` 命中真实路由不受影响。
- G3 结构门此前把相对链接解析成文件路径（`../tools` 因为"目录存在"而通过、`../gateway/methods/index` 因为"`index.mdx` 存在"而通过，但站点没有 `/tools` 这个路由），现在按路由解析。

### 仍标「规划中」的条目

规划中小节 12 个（zh 6 / en 6），引用提交 0 次。数量与上一轮持平，本轮没有新增，也没有减少。

### 遗留债务状态

- `scripts/baseline.json` 十二段仍全为 0 —— 本轮没有放宽任何门，门数也没有增加（G3 的覆盖被扩展两次，不是新增门）。
- 站点规模 171 页 / 语言（原 170），锚点 6537 个，失效 0；方法册 422 个方法，ghost 0、missing 0；内置工具 209 个登记、175 条声明，0/0；构建门 `next build` / `tsc --noEmit` / `eslint` 退出码 0（52.2s）。
- **站内片段没有门禁覆盖**：标题 id 由 fumadocs 的 slug 规则生成（中文标题保留中文、连接符被吃掉、括号变 `-`），离线复刻这套规则只会误报。本轮改用构建产物实测（起服务、抓渲染 HTML 里的 `id` 逐条比对），脚本留在 `.pi/verify_links.py`，不进仓库。要把它收进 G3，得先解决 slug 复刻。
- 英文 API Reference 的修法是 `next.config.ts` 的改写而不是改目录名；将来若在 `api/` 下新增真实路由，改写规则需要让位。
- TUI 的浏览器查看器默认禁用（缺可证明的远程 User 发行方认证），站点写"默认关闭"，不写"已支持"。
- TUI 的拖选与剪贴板：Windows Terminal 已用真实 `user32.SendInput` 验证，legacy conhost / macOS / Linux 仍需人工验收。
- 站点仍没有 Remote / Web 专页，"客户端面"是否齐了留给下一轮。

### 复核方法

```sh
cd /home/zou/data/workspace/Aleph-docs
python3 scripts/run_gates.py --repo ../Aleph --docs content/docs --build
python3 scripts/verification_report.py --repo ../Aleph --docs content/docs \
  --out docs/VERIFICATION-2026-12-pass9.md --since 988533c \
  --title "Aleph 文档站终验报告（2026-12 pass9）" --build
```

单门复查用同一组参数去掉 `--build` 并指定门名，例如 `python3 scripts/method_audit.py --repo ../Aleph --docs content/docs --raw`。
站内链接与片段的实测：`pnpm exec next build && pnpm exec next start -p 3199`，然后跑 `.pi/verify_links.py`（该脚本依赖起服务，因此不进仓库）。
基线棘轮只在确认某条漂移属于既有债务时才允许下调，且必须同步改 `scripts/baseline.json` 与本报告。
<!-- MANUAL:END -->
