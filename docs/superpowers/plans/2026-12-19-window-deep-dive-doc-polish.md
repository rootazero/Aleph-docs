# Aleph 窗口深挖文档打磨实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 以 `main@e9e2c78a4255d46ea7cd4ebb945b999f07ee7797` 为事实基线，深挖 2026-12-09→12-18 窗口内变更的九个子系统，把中英文文档打磨成「每条断言可指到源码、每个边界条件有专章」的状态。

**Architecture:** 九个子系统各占一个 Task，每个 Task 先用只读脚本核对上游源码事实，再用失败检查锁定要改的页面，最后改页面并让检查转绿。第 10 个 Task 汇总跨子系统的边界条件清单，第 11 个 Task 跑全站九道门并产出终验报告。新页面是唯一完整事实源，既有页面保留摘要 + 链接，避免同一事实两处漂移。

**Tech Stack:** MDX、Fumadocs、Next.js 16、TypeScript、pnpm、Git、现有 Python 文档审计脚本（`scripts/*.py`）。

**Spec:** `docs/superpowers/specs/2026-12-19-window-deep-dive-doc-polish-design.md`

## Global Constraints

- 事实基线固定为上游 `main@e9e2c78a4255d46ea7cd4ebb945b999f07ee7797`；引用更早或更晚的提交都要在页面注明来源时点。
- 源码引用一律写成 `path::symbol`；单冒号写法 `path.rs:symbol` 会被 `anchor_check.py` 判为失效锚点（C1）。
- 新页面必须登记进所在目录的 `meta.json`（根 `meta.json` 只列一级目录），否则 `freshness_audit.py` 判为 orphan（C2）。
- 站点页面不链接 `docs/BOUNDARY-CASES-2026-12-19.md`；清单只作为仓库内审阅件，页面对应关系写在清单里（C3）。
- 边界章统一使用 `## 边界与失败模式` / `## Boundaries and failure modes`；既有 `## 已知限制`、`### Boundaries`、`## Fallback and failure semantics` 的条目并入该节，不重复表述。
- 当前能力与历史证据分开写：不把规划、诊断构建或单次实验写成当前生产能力。
- 不修改 `/home/zou/data/Worksapce/Aleph` 产品代码；不执行 git commit / push（用户约定保留未提交改动）。
- 每个 Task 结束必须留下可复核证据：`.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task<N>.py` 的通过输出 + `.log`。

## Review Focus

- Auto 模式在恢复、Task/Subagent、空输入、模型错误、超时下选的是哪条路径，且边界章与 `concepts/session-modes.mdx` 说法一致（Task 4）。
- 上下文分层里 view fold、budget pressure、rescue 三者的触发顺序与用户可见差异是否被写成互相矛盾的机制（Task 3）。
- 项目作用域绑定在目录切换、resume、scoped 工具三条路径上是否真的一致（Task 6）。
- Capability 槽位替换的 lease 语义是否被写成「可扩张权限」（Task 7）。
- 边界条件清单每行是否都能在页面找到对应小节，且没有与页面表述冲突（Task 10）。

---

### Task 1: 1外观偏好与主题作用域

**Files:**
- Create: `content/docs/en/desktop-hosts/appearance.mdx`
- Create: `content/docs/zh/desktop-hosts/appearance.mdx`
- Modify: `content/docs/en/desktop-hosts/meta.json`
- Modify: `content/docs/zh/desktop-hosts/meta.json`
- Modify: `content/docs/{en,zh}/interfaces/tui.mdx`
- Modify: `content/docs/{en,zh}/desktop-hosts/panel-runtime.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task1.py`

**Interfaces:**
- 上游只读事实源：`shared/ui_logic/src/prefs/appearance.rs`、`shared/ui_logic/src/prefs/tui_theme.rs`、`shared/ui_logic/src/transcript/theme_tokens.rs`、`interfaces/panel/shell/{prefs.ts,ThemePicker.tsx,SettingsAppearance.tsx,appearance.ts}`、`interfaces/tui/src/tui/{appearance.rs,theme.rs,appearance_scope.rs}`、`desktop/nsh-shell/src/panel_host/appearance.rs`、`shared/client/src/connection/local_gateway/appearance_scope.rs`。

- [ ] **Step 1: 提取上游外观偏好事实**
  在只读模式下 grep 上述路径，产出 `appearance-facts.md`：字段名、取值域、持久化位置、Panel/TUI/NSH 各自读取哪份、scope 的多端 precedence 顺序、失败时的默认值。每条附 `path::symbol`。
- [ ] **Step 2: 写失败检查 `verify_task1.py`**
  断言：新页双语存在并注册进 meta.json；新页包含 `## Boundaries and failure modes` / `## 边界与失败模式`；新页至少含 4 条 `path::symbol` 引用；`interfaces/tui.mdx` 与 `desktop-hosts/panel-runtime.mdx` 含指向新页的相对链接；新页不含 `docs/BOUNDARY-CASES` 字样。
- [ ] **Step 3: 运行检查确认失败**
  `python3 .superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task1.py` 打印缺失项清单（预期失败）。
- [ ] **Step 4: 写新页正文**
  双语各一版：偏好模型总览 → 各宿主实现差异 → scope precedence 决策表 → 常见失败模式（写入统一边界章，字段=触发条件/实际行为/使用者可见结果/源码路径）。TUI 细节只留一句摘要并链接 `interfaces/tui.mdx`（裁定 6）。
- [ ] **Step 5: 注册页面并补既有页链接**
  在 `content/docs/en/desktop-hosts/meta.json` 与 `content/docs/zh/desktop-hosts/meta.json` 登记 `appearance`；在 TUI 页与 panel-runtime 页加入链接与边界章指针。
- [ ] **Step 6: 运行检查确认通过**
  同一命令应全绿；输出存 `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/task1.log`。

---

### Task 2: 2Shell 授权、身份与沙箱边界

**Files:**
- Create: `content/docs/en/security/shell-authorization.mdx`
- Create: `content/docs/zh/security/shell-authorization.mdx`
- Modify: `content/docs/en/security/meta.json`
- Modify: `content/docs/zh/security/meta.json`
- Modify: `content/docs/{en,zh}/security/overview.mdx`
- Modify: `content/docs/{en,zh}/security/exec-approval.mdx`
- Modify: `content/docs/{en,zh}/desktop-hosts/panel-runtime.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task2.py`

**Interfaces:**
- 上游只读事实源：`desktop/shared/src/shell_auth/identity/release.rs`、`crates/aleph-sandbox-provider/src/sandbox/shell_lifecycle.rs`、`crates/aleph-sandbox-provider/src/sandbox/windows_init/imp/app_container.rs`、`desktop/linux/src/shell_auth.rs`、`desktop/macos/src/shell_auth.rs`。

- [ ] **Step 1: 提取授权与身份事实**
  产出 `shell-auth-facts.md`：授权模型（谁授予、授予粒度、持久化位置）、身份派生链、Windows AppContainer 与 Linux/macOS 差异、失败时降级行为。每条附 `path::symbol`。
- [ ] **Step 2: 写失败检查 `verify_task2.py`**
  断言：新页双语存在且注册；含统一边界章标题；含至少 5 条 `path::symbol`；`security/overview.mdx`、`security/exec-approval.mdx`、`desktop-hosts/panel-runtime.mdx` 链接到新页；页面不出现「无条件授权」「始终允许」这类绝对化表述（用禁用词表匹配）。
- [ ] **Step 3: 运行检查确认失败**
- [ ] **Step 4: 写新页正文**
  双语：授权模型 → 身份与 scope → 平台差异矩阵 → 边界章（至少 4 条：授权缺失、身份过期、平台不支持、沙箱初始化失败）。
- [ ] **Step 5: 同步既有页摘要并链接**
  `desktop-hosts/panel-runtime.mdx` 等相关页保留摘要，指向新页。
- [ ] **Step 6: 运行检查确认通过**，输出存 `task2.log`。

---

### Task 3: 3上下文分层、折叠与救援

**Files:**
- Create: `content/docs/en/architecture/context-layers.mdx`
- Create: `content/docs/zh/architecture/context-layers.mdx`
- Modify: `content/docs/en/architecture/meta.json`
- Modify: `content/docs/zh/architecture/meta.json`
- Modify: `content/docs/{en,zh}/architecture/runtime-layers.mdx`
- Modify: `content/docs/{en,zh}/architecture/overview.mdx`
- Modify: `content/docs/{en,zh}/concepts/messages.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task3.py`

**Interfaces:**
- 上游只读事实源：`src/context/compact/`（`commit.rs`、`folds.rs`、`fold_ledger.rs`、`progress.rs`、`rescue.rs`、`view.rs`、`fit.rs`、`directive.rs`、`preserve.rs`、`session_split.rs`、`compaction_window.rs`、`cheap_poison.rs`、`event_snap.rs`）、`src/context/budget/{pressure.rs,preflight.ts,preflight.rs}`、`src/context/fabric/`、`src/tools/result_processing/delivery.rs`。

- [ ] **Step 1: 提取上下文分层事实**
  产出 `context-layers-facts.md`：分层模型（raw / folded / view / deliverable 各自的产物与消费者）、fold 触发与提交条件、budget pressure 与 preflight 的先后、rescue 的触发与不可恢复情形、session_split 与 cheap_poison 的边界。每条附 `path::symbol`。
- [ ] **Step 2: 写失败检查 `verify_task3.py`**
  断言：新页双语存在且注册；含统一边界章；含 ≥6 条 `path::symbol`；`runtime-layers.mdx` 含指向新页链接且保留原有 RawSnapshot/ViewFold/预算压力段落；`architecture/overview.mdx` 含链接；新页对 fold 与 rescue 的描述不同时出现「无条件」与「从不」等绝对词。
- [ ] **Step 3: 运行检查确认失败**
- [ ] **Step 4: 写新页正文**
  双语：分层总览表 → 每层产物/消费者 → 折叠与救援时序 → 边界章（至少 5 条：折叠触发但不可提交、预算压力下仍超限、rescue 失败、视图与原文不一致、切分后引用断裂）。
- [ ] **Step 5: 既有页改为摘要 + 链接**
  `runtime-layers.mdx` 保留既有 Context 段落并补「详见」；`overview.mdx` 与 `concepts/messages.mdx` 补链接与边界指针。
- [ ] **Step 6: 运行检查确认通过**，输出存 `task3.log`。

---

### Task 4: 4Auto 模式与路由边界

**Files:**
- Modify: `content/docs/{en,zh}/concepts/session-modes.mdx`
- Modify: `content/docs/{en,zh}/architecture/routing.mdx`
- Modify: `content/docs/{en,zh}/concepts/session-recovery.mdx`
- Modify: `content/docs/{en,zh}/philosophy/agent-thinking.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task4.py`

**Interfaces:**
- 上游只读事实源：`src/harness/agent/think.rs`、`src/gateway/execution_engine/slash_command.rs`、`src/orchestrator/harness_bridge/callback.rs`、`src/config/`（个人模式默认与已安装模式校验）。

- [ ] **Step 1: 提取 Auto 路由事实**
  产出 `auto-routing-facts.md`：Auto 判定顺序、与 Task/Subagent 的分界、空输入/模型错误/超时/恢复场景各自的实际路径、配置校验的失败行为。每条附 `path::symbol`。
- [ ] **Step 2: 写失败检查 `verify_task4.py`**
  断言：`session-modes.mdx` 含统一边界章，且提到 auto 与固定模式的区别；不含「六个固定执行模式」类表述（禁用词表）；`routing.mdx`、`session-recovery.mdx` 含边界章或指向新锚点；四页含 ≥3 条 `path::symbol`；双语对应页的边界情形编号集合一致。
- [ ] **Step 3: 运行检查确认失败**
- [ ] **Step 4: 重写 `session-modes.mdx` 并补边界章**
  双语：以「auto + 固定模式」结构重写，auto 段落列出判定顺序表与五条边界情形；其余三页补边界章指针与摘要。
- [ ] **Step 5: 中英对照检查**
  确认两语边界情形编号一一对应、术语一致（`terminology.mdx` 词条在 Task 9 统一）。
- [ ] **Step 6: 运行检查确认通过**，输出存 `task4.log`。

---

### Task 5: 5Panel 上下文进度与事件快照

**Files:**
- Modify: `content/docs/{en,zh}/desktop-hosts/panel-runtime.mdx`
- Modify: `content/docs/{en,zh}/interfaces/panel.mdx`
- Modify: `content/docs/{en,zh}/concepts/event-system.mdx`
- Modify: `content/docs/{en,zh}/gateway/methods/events.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task5.py`

**Interfaces:**
- 上游只读事实源：`interfaces/panel/modules/chat/contextProgress.ts`、`interfaces/panel/modules/chat/ContextVial.tsx`、`src/context/compact/progress.rs`、`src/context/compact/event_snap.rs`、`shared/protocol/src/events.rs`、`src/gateway/handlers/session/db_handlers/`。

- [ ] **Step 1: 提取进度与快照事实**
  产出 `panel-progress-facts.md`：进度事件字段与状态机、快照的生成时机与内容、事件在协议层的定义位置、失败/丢包时 UI 表现。每条附 `path::symbol`。
- [ ] **Step 2: 写失败检查 `verify_task5.py`**
  断言：涉及页面均含统一边界章；panel-runtime 与 interfaces/panel 页含 ≥3 条 `path::symbol`；事件快照相关页面提到快照的生成方与消费方两端；双语边界编号一致。
- [ ] **Step 3: 运行检查确认失败**
- [ ] **Step 4: 改写页面**
  补「上下文进度」小节（事件 → 状态 → 可见结果）与「事件快照」小节，各带边界条目；旧小节（`## Known limits`）条目并入统一边界章。
- [ ] **Step 5: 运行检查确认通过**，输出存 `task5.log`。

---

### Task 6: 6项目目录与作用域绑定

**Files:**
- Create: `content/docs/en/concepts/projects.mdx`
- Create: `content/docs/zh/concepts/projects.mdx`
- Modify: `content/docs/en/concepts/meta.json`
- Modify: `content/docs/zh/concepts/meta.json`
- Modify: `content/docs/{en,zh}/security/sandboxing.mdx`
- Modify: `content/docs/{en,zh}/cli/config.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task6.py`

**Interfaces:**
- 上游只读事实源：`src/projects/{events.rs,authz.rs}`、`src/builtin_tools/project_manage.rs`、`src/tools/directory_transition.rs`、`src/gateway/handlers/projects.rs`、`src/gateway/handlers/session/db_handlers/directory.rs`、`src/gateway/resume_coordinator.rs`、`interfaces/panel/modules/chat/ComposerProjects.tsx`、`src/tools/scoped/dispatch.rs`。

- [ ] **Step 1: 提取项目事实**
  产出 `projects-facts.md`：项目与目录的绑定语义、切换目录时的授权检查、resume 后绑定如何恢复、scoped 工具如何套用绑定、事件流与面板呈现。每条附 `path::symbol`。
- [ ] **Step 2: 写失败检查 `verify_task6.py`**
  断言：新页双语存在且注册；含统一边界章且 ≥4 条 `path::symbol`；`security/sandboxing.mdx` 与 `cli/config.mdx` 含指向新页链接；双语边界编号一致。
- [ ] **Step 3: 运行检查确认失败**
- [ ] **Step 4: 写新页正文**
  双语：项目概念与绑定模型 → 目录切换流程 → 授权与恢复 → 边界章（至少 4 条：绑定缺失、切换被拒、resume 后绑定丢失、scoped 工具越界）。
- [ ] **Step 5: 既有页改为摘要 + 链接**（`security/sandboxing.mdx`、`cli/config.mdx`）。
- [ ] **Step 6: 运行检查确认通过**，输出存 `task6.log`。

---

### Task 7: 7Capability 发现与槽位替换

**Files:**
- Modify: `content/docs/{en,zh}/capabilities/slots-and-replacement.mdx`
- Modify: `content/docs/{en,zh}/concepts/discovery.mdx`
- Modify: `content/docs/{en,zh}/gateway/methods/channels.mdx`
- Modify: `content/docs/{en,zh}/capabilities/capability-model.mdx`（facade 语义归入本页）
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task7.py`

**Interfaces:**
- 上游只读事实源：`src/capability/zahir_facade.rs`、`crates/aleph-slot-api/src/{slot.rs,tool.rs,ai.rs}`。

- [ ] **Step 1: 提取能力事实**
  产出 `capability-facts.md`：发现 → 注册 → 槽位占用 → lease → 替换 → 释放的完整链路、替换时旧身份的失效语义、并发占用时的失败行为、Zahir facade 对上层的边界。每条附 `path::symbol`。
- [ ] **Step 2: 写失败检查 `verify_task7.py`**
  断言：四个页面均含统一边界章；`slots-and-replacement.mdx` 含 ≥5 条 `path::symbol`；页面不含「替换后旧权限继续有效」类表述（禁用词表）；双语边界编号一致；`concepts/discovery.mdx`、`gateway/methods/channels.mdx`、`capabilities/capability-model.mdx` 三个文件确实存在。
- [ ] **Step 3: 运行检查确认失败**
- [ ] **Step 4: 改写四个页面**
  以 lease 语义为主线重写 `capabilities/slots-and-replacement.mdx`；`concepts/discovery.mdx`、`gateway/methods/channels.mdx`、`capabilities/capability-model.mdx` 改为摘要 + 链接，边界条目并入统一边界章。
- [ ] **Step 5: 运行检查确认通过**，输出存 `task7.log`。

---

### Task 8: 8增量构建与产物边界

**Files:**
- Modify: `content/docs/{en,zh}/development/building.mdx`
- Modify: `content/docs/{en,zh}/development/testing.mdx`
- Modify: `content/docs/{en,zh}/architecture/overview.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task8.py`

**Interfaces:**
- 上游只读事实源：`.cargo/config.toml`、`desktop/nsh-shell/.cargo/config.toml`、根 `Cargo.toml`、`crates/aleph-framing/`。

- [ ] **Step 1: 提取构建事实**
  产出 `build-facts.md`：哪些 crate 启用增量/缓存、哪些产物受其影响、增量失效的边界、framing crate 的角色。每条附 `path::symbol`（配置类来源写 `path::key`）。
- [ ] **Step 2: 写失败检查 `verify_task8.py`**
  断言：三页含统一边界章；页面不出现「构建时间必然下降」「性能提升 X%」类承诺（禁用词表）；`architecture/overview.mdx` 含链接；双语边界编号一致。
- [ ] **Step 3: 运行检查确认失败**
- [ ] **Step 4: 改写三页**
  描述机制与适用范围，不写未实测的提速结论；边界章写明「缓存失效 / 首次构建仍为全量」。
- [ ] **Step 5: 运行检查确认通过**，输出存 `task8.log`。

---

### Task 9: 9术语表补齐与全站交叉引用

**Files:**
- Modify: `content/docs/en/terminology.mdx`
- Modify: `content/docs/zh/terminology.mdx`
- Modify: `content/docs/{en,zh}/index.mdx`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task9.py`

**Interfaces:**
- 新增词条对：appearance scope、project binding、Zahir lease、event snapshot、fold 与 rescue、context layer；词条定义必须与 Task 1/3/5/6/7 的页面表述一致。

- [ ] **Step 1: 写失败检查 `verify_task9.py`**
  断言：两语术语表都含上述 6 组词条的英文键；每个词条给出定义与「见页面」链接；索引页链接到 4 个新页；两语词条键集合相同。
- [ ] **Step 2: 运行检查确认失败**
- [ ] **Step 3: 补术语表与索引**
- [ ] **Step 4: 运行检查确认通过**，输出存 `task9.log`。

---

### Task 10: 10边界条件清单与一致性核对

**Files:**
- Create: `docs/BOUNDARY-CASES-2026-12-19.md`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task10.py`

**Interfaces:**
- 清单行格式：`| 编号 | 子系统 | 触发条件 | 实际行为 | 使用者可见结果 | 源码路径 | 所属页面 |`；编号 `B-01` 起连续。

- [ ] **Step 1: 写失败检查 `verify_task10.py`**
  断言：清单存在；编号连续无重复；每行源码路径匹配 `path::symbol` 且对应文件在 `/home/zou/data/Worksapce/Aleph` 中存在；每个「所属页面」路径在 `content/docs/{en,zh}` 中存在且包含同一条边界情形描述关键词；清单含「发现未修」附表且非空。
- [ ] **Step 2: 运行检查确认失败**（清单尚不存在）
- [ ] **Step 3: 汇总各 Task 的边界条目成清单**
  从 Task 1–9 的页面边界章逐条抄录，不新增页面里没有的条目；附「发现未修」表（记录深挖中撞见但本轮未改的页面矛盾）。
- [ ] **Step 4: 运行检查确认通过**，输出存 `task10.log`。

---

### Task 11: 11全站门禁与终验报告

**Files:**
- Create: `docs/ROADMAP-2026-12-pass13.md`
- Create: `docs/VERIFICATION-2026-12-pass13.md`
- Modify: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/progress.md`
- Create: `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/verify_task11.py`

**Interfaces:**
- 门禁命令：`python3 scripts/run_gates.py`（G1–G4，必要时 `--build` 触发 G5）；报告生成：`python3 scripts/verification_report.py --out docs/VERIFICATION-2026-12-pass13.md --since 26916d7 --title "…" --build`。

- [ ] **Step 1: 写失败检查 `verify_task11.py`**
  断言：两份报告存在；ROADMAP 沿用 pass11/12 骨架小节（目标 / 范围 / 进度 / 变更 / 后续入口）；提交列写「未提交（用户约定）」；VERIFICATION 含机器段结论行且列出未覆盖项；`progress.md` 记录 11 个 Task 状态。
- [ ] **Step 2: 运行检查确认失败**
- [ ] **Step 3: 跑全站门禁**
  `python3 scripts/run_gates.py`（如需构建产物再 `--build`），保存输出到 `gates.log`；任何失败逐条修到通过，并把无法修的记入报告未覆盖项。
- [ ] **Step 4: 生成机器段并撰写结论段**
  先用 `scripts/verification_report.py --out … --since 26916d7 --title "窗口深挖文档打磨" --build` 生成机器段，再在其后补写人类结论段（覆盖范围、方法、证据、局限、后续入口继承 pass12）。
- [ ] **Step 5: 写 ROADMAP pass13**，并更新 `progress.md` 与本计划复选框。
- [ ] **Step 6: 运行检查确认通过**，输出存 `task11.log`。

---

## 自审记录

- Spec 覆盖：九个子系统 → Task 1–8；4 个新页 → Task 1/2/3/6；术语表 → Task 9；边界清单 → Task 10；门禁与报告 → Task 11；报告体例与提交策略 → Task 11 + Global Constraints。
- 门禁硬约束 C1–C4 落在 Global Constraints，并在对应 Task 的检查脚本中具体化。
- Review Focus 五项分别由 Task 4/3/6/7/10 覆盖。
- 步骤结构一致：每个 Task 均为「提取事实 → 写失败检查 → 见失败 → 改写 → 见通过」。
