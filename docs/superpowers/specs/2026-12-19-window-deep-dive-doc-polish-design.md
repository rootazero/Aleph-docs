# Aleph 十日窗口深度校对与文档打磨设计

日期：2026-12-19

## 目标与依据

把 Aleph-docs 从「上一轮同步后的准确状态」推进到「可以公开展示的工程质量文档」：逐条核对站点对上游行为的断言，补齐被省略的边界条件与失败模式，统一体例与术语。

代码基线：`rootazero/Aleph` 的 `main@e9e2c78a4255d46ea7cd4ebb945b999f07ee7797`（2026-12-18 20:31）。
文档基线：`Aleph-docs` 的 `main@26916d7fd70ae96c8f6c44a27d2f9e6a626d8ccc`（2026-12-19 10:47，上一轮同步后的提交）。
核对窗口：2026-12-09 → 2026-12-18。

两条必须先说清的事实：

1. **上游 HEAD 与上一轮校对基线相同**，窗口内没有「尚未追平」的提交。因此本轮不是增量同步，而是对窗口内变更过的子系统做深度复核——找的是站点断言与源码行为之间的偏差，以及源码里存在、文档里没写的边界条件。
2. **站点当前九道门基线零旧债**（`scripts/baseline.json` 全部为空数组）。本轮不允许新增旧债：任何新写的断言都要经得起同一批门禁。

证据层级沿用既有纪律：T1 代码 > T2 上游 `docs/reference/*.md` > T3 站点。提交标题、实验结果、历史规划都不能当作当前事实。

## 方案

采用「窗口相关子系统深挖 + 内容级重写 + 边界与失败模式章 + 沿用九道门与终验报告」。

被否方案与原因：

- **全站逐页事实核对**：346 页双语全部对源码核查，工作量与窗口收益不成比例，产出以清单为主而不是可读文档；留作后续轮次。
- **仅增量追平**：上游无新提交，且增量同步发现不了边界条件与逻辑漏洞。
- **信息架构重构**（重排导航树、拆分长页、补导读路径）：与内容准确性是两件事，混在一轮会让回归面过宽；另起一轮。

## 校对范围：九个深挖子系统

每个子系统列出「上游证据路径 → 站点现状 → 本轮动作」。路径已核对存在于代码基线。

### 1. 外观偏好（Appearance）

- 上游：`shared/ui_logic/src/prefs/appearance.rs`、`shared/ui_logic/src/prefs/tui_theme.rs`、`shared/ui_logic/src/transcript/theme_tokens.rs`、`interfaces/panel/shell/{prefs.ts,ThemePicker.tsx,SettingsAppearance.tsx,appearance.ts}`、`interfaces/tui/src/tui/{appearance.rs,theme.rs,appearance_scope.rs}`、`desktop/nsh-shell/src/panel_host/appearance.rs`、`shared/client/src/connection/local_gateway/appearance_scope.rs`
- 站点现状：`interfaces/panel.mdx`、`interfaces/tui.mdx`、`desktop-hosts/panel-runtime.mdx` 里只有零散提及，没有说明「Desktop 与 TUI 各自独立持有外观设置」「按字段独立回滚」「未知字段不拖垮整组」。
- 本轮动作：新建 `desktop-hosts/appearance.mdx`（双语），把字段级恢复、面板与终端的 precedence、原生宿主的读写边界写清；从 `interfaces/panel.mdx`、`interfaces/tui.mdx`、`desktop-hosts/panel-runtime.mdx` 交叉链接过去。

### 2. Shell 授权与身份生命周期

- 上游：`desktop/shared/src/shell_auth/identity/release.rs`、`crates/aleph-sandbox-provider/src/sandbox/shell_lifecycle.rs`、`crates/aleph-sandbox-provider/src/sandbox/windows_init/imp/app_container.rs`、`desktop/linux/src/shell_auth.rs`、`desktop/macos/src/shell_auth.rs`
- 站点现状：`security/exec-approval.mdx` 覆盖「单次执行审批」，未覆盖 enroll → 授予 → 撤销 → 成员准入这条生命周期，也没有「谁被撤销后仍持有会话权限」这类边界。
- 本轮动作：新建 `security/shell-authorization.mdx`（双语）；`security/exec-approval.mdx` 保留原职责并补链接与边界章。

### 3. 上下文分层、压缩与折叠

- 上游：`src/context/compact/`（34 个文件，含 `commit.rs`、`folds.rs`、`fold_ledger.rs`、`progress.rs`、`rescue.rs`、`view.rs`、`fit.rs`、`directive.rs`、`preserve.rs`、`session_split.rs`）、`src/context/budget/{pressure.rs,preflight.rs}`、`src/context/fabric/`、`src/tools/result_processing/delivery.rs`
- 站点现状：只有 `architecture/runtime-layers.mdx` 与 `capabilities/overview.mdx` 出现「context layer」字样，机制未展开——授权原文视图、条件折叠、压缩预算压力、进度共享、抢救与恢复都没有对应页面。
- 本轮动作：新建 `architecture/context-layers.mdx`（双语），按「触发条件 → 实际行为 → 使用者可见结果 → 源码路径」写每一层；在 `architecture/overview.mdx`、`architecture/runtime-layers.mdx`、`concepts/messages.mdx` 补交叉引用与边界章。

### 4. Auto 模式与每轮路由

- 上游：`src/harness/agent/think.rs`、`src/gateway/execution_engine/slash_command.rs`、`src/orchestrator/harness_bridge/callback.rs`、`src/gateway/execution_engine/`（每轮只路由一次并从运行标记回放具体模式）、`src/config`（个人模式默认与已安装模式校验）
- 站点现状：`concepts/session-modes.mdx` 上一轮已重写（六个选择器、`auto` 非执行模式）。缺口在失败路径：路由失败回退、读回、陈旧 provider 代际拒绝、指令冻结时机、模式在子上下文中的隔离。
- 本轮动作：重写 `concepts/session-modes.mdx` 的失败与边界章；核对 `architecture/routing.mdx`、`architecture/thinker.mdx`、`concepts/session-recovery.mdx` 中的相关断言。

### 5. Panel 上下文进度与恢复

- 上游：`interfaces/panel/modules/chat/contextProgress.ts`、`interfaces/panel/modules/chat/ContextVial.tsx`、`src/context/compact/progress.rs`、`src/gateway/handlers/session/db_handlers/`（chat history 请求）
- 站点现状：`desktop-hosts/panel-runtime.mdx` 与 `interfaces/panel.mdx` 未描述进度条的可恢复语义（刷新后从历史请求重建、延迟合成的就绪信号）。
- 本轮动作：重写 `desktop-hosts/panel-runtime.mdx` 的进度相关段落并补边界章；`interfaces/panel.mdx` 补对应小节。

### 6. 项目目录与切换

- 上游：`src/projects/{events.rs,authz.rs}`、`src/builtin_tools/project_manage.rs`、`src/tools/directory_transition.rs`、`src/gateway/handlers/projects.rs`、`src/gateway/handlers/session/db_handlers/directory.rs`、`src/gateway/resume_coordinator.rs`、`interfaces/panel/modules/chat/ComposerProjects.tsx`、`src/tools/scoped/dispatch.rs`
- 站点现状：只有散落提及（`security/sandboxing.mdx`、`capabilities/trust-and-backends.mdx` 等），没有页面说明目录绑定如何跨发送与自动续跑保持、切换如何被授权。
- 本轮动作：新建 `concepts/projects.mdx`（双语）；在 `security/sandboxing.mdx`、`cli/config.mdx` 补边界章与链接。

### 7. Zahir 发现、原子发布与替换

- 上游：`src/capability/zahir_facade.rs`、`crates/aleph-slot-api/src/{slot.rs,tool.rs,ai.rs}`、`src/capability/`（模式经私有 Zahir 租约路由）
- 站点现状：上一轮已更新能力模型/能力平面/插槽与替换三页。缺口在竞争与失败：发现期注册表锁顺序、原子发布可见性、替换写锁期间的读行为、租约过期与空闲租约释放。
- 本轮动作：为 `capabilities/capability-model.mdx`、`capabilities/capability-plane.mdx`、`capabilities/slots-and-replacement.mdx`、`capabilities/overview.mdx` 补边界章；核对 `concepts/discovery.mdx`、`gateway/methods/channels.mdx` 的相关断言。

### 8. 增量开发构建

- 上游：`.cargo/config.toml`、`desktop/nsh-shell/.cargo/config.toml`、`Cargo.toml`、共享客户端 RPC 异步内核与帧协议依赖隔离（`crates/aleph-framing`）
- 站点现状：`development/building.mdx` 上一轮已更新。本轮只复核措辞纪律：帧拆分是依赖隔离；样本重叠时不宣称稳定提速；IR 行数下降不等于构建时间下降。
- 本轮动作：复核 `development/building.mdx` 与 `development/testing.mdx` 的性能表述，必要时收敛为「上游已启用」+「实测数据见上游记录」。

### 9. 事件面与上下文快照

- 上游：`shared/protocol/src/events.rs`、`src/context/compact/event_snap.rs`、`src/context/compact/event_snap` 相关快照与恢复
- 站点现状：`automation/events.mdx`、`concepts/event-system.mdx` 未覆盖压缩期间的事件快照语义（事件被折叠后读取到的是什么）。
- 本轮动作：补边界章并交叉引用 `architecture/context-layers.mdx`。

## 边界与失败模式章体例

每个受影响页面新增统一小节：英文 `## Boundaries and failure modes`，中文 `## 边界与失败模式`。每条固定四要素：

1. **触发条件**——什么输入或状态进入这个分支；
2. **实际行为**——代码实际做了什么；
3. **使用者可见结果**——错误码、错误消息、降级路径、是否静默；
4. **源码路径**——`文件:符号`（必要时带行号）。

纪律：只写 T1 证据；并发、超时、部分失败、平台差异必须显式写出；不用「可能」「也许」这类模糊措辞；不把上游实验结论写成产品保证。

## 交付物

1. **页面改动**：新建 4 页（`desktop-hosts/appearance.mdx`、`security/shell-authorization.mdx`、`architecture/context-layers.mdx`、`concepts/projects.mdx`），重写/扩写约 12 页，中英文成对同步；每页补边界章。
2. **`docs/BOUNDARY-CASES-2026-12-pass13.md`**：《边界与失败模式清单》——每条注明源码路径、触发条件、可见结果与所属页面，页面与清单一一对应。
3. **`docs/ROADMAP-2026-12-pass13.md`** 与 **`docs/VERIFICATION-2026-12-pass13.md`**：沿用既有体例（范围表 + 门禁结果表 + 未覆盖项）。
4. **门禁**：`python3 scripts/run_gates.py --repo ../Aleph --build` 退出码 0 且 `scripts/baseline.json` 仍全空；`pnpm build`、`pnpm lint`、`pnpm typecheck` 退出码 0。

## 约束与非目标

- 历史审计、既有路线图与验证回执按原时点保留，不改写成当前状态。
- 不虚构性能、测试或跨平台验收结论；未实测内容明确标注「上游测得」。
- 中英文对应页面保持事实一致，同步修改，不做单语更新。
- 不修改上游 Aleph 任何代码。
- 不提交、不推送 Git commit；交付时列出全部改动由用户决定入库时机。
- 不重排导航树、不拆分超长页、不改首页导读——IA 另起一轮。

## 裁定（设计评审后由我确定，偏离时以用户指示为准）

1. **页面集合**：九个子系统点名的 23 个既有页 + 4 个新页全部纳入（共 27 对双语）。原计划里「约 12 页」是低估，以本条为准；「核对」型页面若发现漂移，同样可编辑并补边界章。
2. **内容归属**：新页面是唯一完整事实源；旧页面保留摘要 + 指向新页的链接，不重复完整表述（迁移并去重）。
3. **边界章统一**：一律使用 `## 边界与失败模式` / `## Boundaries and failure modes`。既有 `## 已知限制`、`### Boundaries`、`## Fallback and failure semantics` 中的条目并入该节，不重复表述。
4. **清单粒度**：一条边界情形一行（编号 `B-01`…），字段为触发条件 / 实际行为 / 使用者可见结果 / 源码路径 / 所属页面；只收录已写入页面的条目。
5. **术语表纳入**：`content/docs/{zh,en}/terminology.mdx` 本轮修改，新增 appearance scope、project binding、Zahir lease、event snapshot、fold 与 rescue、context layer 六组术语。
6. **TUI 外观归属**：`desktop-hosts/appearance.mdx` 写宿主侧行为与跨端 precedence 对照，TUI 细节留在 `interfaces/tui.mdx`，新页链接过去。
7. **报告体例**：`ROADMAP` / `VERIFICATION` 沿用 pass11/pass12 骨架；因本轮不提交，提交列写「未提交（用户约定）」，并继承 pass12 留下的下一轮入口。
8. **范围外漂移**：深挖中撞见的其他页面的矛盾，记入清单的「发现未修」附表与 `VERIFICATION` 的未覆盖项，本轮不改无关页面。

## 门禁硬约束（已从 `scripts/` 源码核对）

- **C1** 源码引用必须写成 `path::symbol`；单冒号写法 `path.rs:symbol` 不会被 `anchor_check.py` 归一化，会被当作失效锚点。
- **C2** 新页面必须同时注册进 `content/docs/en/meta.json` 与 `content/docs/zh/meta.json`，否则 `freshness_audit.py` 报 orphan。
- **C3** 站点页面不能链接 `docs/BOUNDARY-CASES-*.md`（该路径不是内容路由），对应关系只存在于清单内部。
- **C4** 机器段由 `python3 scripts/verification_report.py --out docs/VERIFICATION-2026-12-pass13.md --since 26916d7 --title "…" --build` 重新生成，结论段由主 agent 撰写。

## 验收

1. 新增与重写页面中的每条事实断言可指到上游源码路径；清单与页面边界章一一对应。
2. 九道门退出码 0，`scripts/baseline.json` 无新增条目。
3. `pnpm build` / `pnpm lint` / `pnpm typecheck` 退出码 0。
4. 中英双语页面事实一致，抽查新页面的段落级对应。
5. `git status` 列出全部改动且未提交；报告通过项与未覆盖项。
