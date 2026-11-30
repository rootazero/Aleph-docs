# Aleph 文档站第五轮对齐执行计划（2026-11-30）

> 对应设计：`docs/superpowers/specs/2026-11-30-runtime-layers-docs-design.md`
> 真值基线：Aleph `main` = `ec32aeb0c`
> 方法沿用前几轮：spec → 逐阶段过门 → 终验报告 → 本地提交（不推送）
> 完成：2026-12-01，S0–S6 全部完成，九门（含构建门）全绿，基线十二段全 0；
> 终验报告 `docs/VERIFICATION-2026-11-pass5.md`，台账 `docs/ROADMAP-2026-11-pass5.md`。
> 实施偏差两处（已在上文对应位置标注）：S0.2 的 `just shell-build` 判为**门禁假阳性**而非失效目标，
> 处置改为修 `scripts/symbol_check.py` 的 just 目标正则；S0.3 的 `artifacts.read_image` 落在
> `gateway/methods/session.mdx`（而非 chat.mdx）。

## 阶段总览

| 阶段 | 目标 | Task |
|---|---|---|
| S0 | 闸门漂移修复（锚点 / 符号 / 方法册） | S0.1、S0.2、S0.3 |
| S1 | 运行分层主轴页（双语） | S1.1、S1.2 |
| S2 | 退役 L1–L5：导航、重定向、引用点 | S2.1 |
| S3 | 请求路径页与 1-2-3-4 骨架改定位 | S3.1 |
| S4 | Capability 原则全线对齐 | S4.1 |
| S5 | NSH 分阶段迁移现状 | S5.1 |
| S6 | 终验：门禁、生产路由、报告、提交 | S6.1 |

---

## S0 — 闸门漂移修复

现状：`python3 scripts/run_gates.py --repo ../Aleph` 有三门失败（G1 锚点 8 条、G1b 方法册缺 2 条、G1c 符号 14 条）。

### Task S0.1 终端能力重构带来的锚点漂移

**Files:**
- Modify: `content/docs/{en,zh}/concepts/supervisor-verification.mdx`（PTY 代码位置小节）
- Modify: `content/docs/{en,zh}/gateway/methods/pty.mdx`（history 实现位置）
- Modify: `content/docs/{en,zh}/terminology.mdx`（Bounded Scrollback 行）

**做什么：**
1. 先查代码再改文档。PTY 已重构为「终端能力 + 独立 provider 进程」：
   - `src/gateway/pty/mod.rs`：终端能力元数据与 workspace 根（不再 re-export `PtySession` / `SpawnOptions`）
   - `src/gateway/pty/types.rs`：`SessionOwner` / `owner_admits` 所有权判定
   - `src/gateway/pty/manager.rs`：`PtyManager`（会话表）
   - `src/gateway/pty/provider.rs` / `provider_install.rs`：provider 进程监督与带 manifest+digest 的安装
   - `src/gateway/handlers/pty.rs`：`pty.*` RPC（attach / history / close / input / list / resize / spawn）
   - `src/capability/tool_adapters.rs`：`TerminalCapabilitySource`
   - `crates/aleph-terminal-provider/src/session.rs`：`PtySession::spawn(options: &TerminalSpawn, sink: ExitSink)`（原生进程，不再用 portable_pty）
   - `crates/aleph-terminal-provider/src/screen/history.rs`：屏幕历史环
   - `crates/aleph-terminal-provider-ipc/src/`：provider IPC framing
2. 把失效锚点 `src/gateway/pty/session.rs` → `crates/aleph-terminal-provider/src/session.rs`；`src/gateway/pty/screen/history.rs` → `crates/aleph-terminal-provider/src/screen/history.rs`。
3. 顺带把「PTY 由 Gateway 内嵌实现」的旧叙述改成「provider 进程内实现、Gateway 经能力面调用」。

- [x] **Step 1**: 用 `grep -rn 'portable_pty\|PtySession\|SpawnOptions' ../Aleph/src ../Aleph/crates` 确认新结构与旧符号归属。
- [x] **Step 2**: 改 en/zh 两份 `supervisor-verification.mdx` 的 PTY 代码位置小节。
- [x] **Step 3**: 改 en/zh 两份 `gateway/methods/pty.mdx` 的 history 实现位置。
- [x] **Step 4**: 改 en/zh 两份 `terminology.mdx` 的 Bounded Scrollback 行。
- [x] **Step 5**: 跑 `python3 scripts/run_gates.py --repo ../Aleph --files content/docs/en/concepts/supervisor-verification.mdx content/docs/zh/concepts/supervisor-verification.mdx content/docs/en/gateway/methods/pty.mdx content/docs/zh/gateway/methods/pty.mdx content/docs/en/terminology.mdx content/docs/zh/terminology.mdx`，确认这几个文件的锚点/符号发现清零。

### Task S0.2 其余锚点与符号漂移

**Files:**
- Modify: `content/docs/{en,zh}/changelog.mdx`（`src/providers/registry.rs`）
- Modify: `content/docs/{en,zh}/development/building.mdx`（`just shell-build`）
- Modify: `content/docs/{en,zh}/concepts/voice-streaming.mdx`（`portable_pty`）
- Modify: `content/docs/en/gateway/protocol-v1.mdx` + `content/docs/zh/gateway/protocol-v1.mdx`（`native_tls_router`）
- Modify: `content/docs/{en,zh}/gateway/methods/pty.mdx`（`register_pty_handlers` / `require_owned_session`）

**做什么：**
1. `ProviderRegistry` 现位于 `src/capability/provider_registry.rs`（`struct ProviderRegistryState` / `pub struct ProviderRegistry`），changelog 里那条历史记录改指新路径。
2. `just shell-build` **仍然存在**（`justfile` 里带参数：`shell-build server="" provider="" out="target/nsh-out":`），
   失效的是门禁的正则而不是目标——G1c 的 just 目标正则只认无参 recipe，把合法目标判成幽灵。
   处置方式改为**修门禁**（放宽正则），不改文档里的 `just shell-build`。
3. `portable_pty` 依赖已从 Core 移除（PTY 改由 provider 进程原生实现），voice-streaming 的相关引用按现状改写。
4. `native_tls_router`、`register_pty_handlers`、`require_owned_session` 在当前代码中不存在：按现行等价实现改写或删除该句，**不得**保留失效符号。
5. 逐条以代码为准：改之前先 `grep -rn '<symbol>' ../Aleph/src` 确认新的落点。

- [x] **Step 1**: 对四个符号与一个路径逐个 grep 现行落点并记录。
- [x] **Step 2**: 改 `changelog.mdx`（en/zh）。
- [x] **Step 3**: 改 `development/building.mdx`（en/zh）与 `concepts/voice-streaming.mdx`（en/zh）。
- [x] **Step 4**: 改 `gateway/protocol-v1.mdx`（en/zh）与 `gateway/methods/pty.mdx`（en/zh）的剩余符号。
- [x] **Step 5**: 跑全量 `python3 scripts/run_gates.py --repo ../Aleph`，G1 与 G1c 转绿。

### Task S0.3 方法册补两条

**Files:**
- Modify: `content/docs/{en,zh}/gateway/methods/teams.mdx`（`teams.task.get`）
- Modify: `content/docs/{en,zh}/gateway/methods/chat.mdx` 或 `concepts/artifacts-deliverables.mdx`（`artifacts.read_image`，落点以盘点为准）

**做什么：**
1. 从 `../Aleph/src/gateway/method_census.rs` 取 `artifacts.read_image` 与 `teams.task.get` 的分类与参数，再对照实现写方法条目。
2. 参数与返回以 `shared/protocol` / handler 的实际结构为准。

- [x] **Step 1**: grep census 里这两条方法的分类与邻近方法。
- [x] **Step 2**: 读 handler 与 protocol 里对应参数结构。
- [x] **Step 3**: 写 en/zh 两条方法条目（含参数、返回、错误）。
- [x] **Step 4**: 跑全量门禁，G1b 转绿。

**提交（S0）：** `docs: realign terminal capability and gateway method references`

---

## S1 — 运行分层主轴页

### Task S1.1 新页 `architecture/runtime-layers.mdx`（en + zh）

**Files:**
- Create: `content/docs/en/architecture/runtime-layers.mdx`
- Create: `content/docs/zh/architecture/runtime-layers.mdx`

**做什么：** 双语同构、同章节顺序。每层「职责 / 代码锚点 / 边界红线」三段式：

| 层 | 代码锚点（必须与代码一致） |
|---|---|
| Prompt | `src/harness/agent/prompt.rs`、`src/thinker/prompt_builder/`、`src/agents/prompts/` |
| Context | `src/context/`（`budget/`、`compact/`、`fabric.rs`、`retrieval/`） |
| Harness | `src/harness/`（`src/harness/CLAUDE.md` 的 12 文件 + 行数棘轮） |
| Loop | `src/looping/`（`pursuit.rs`、`types.rs`）、`src/harness/agent/{think,act,guardrails}.rs` |
| Graph | `src/loop_graph/`（`events.rs`、`export.rs`、`inspector.rs`、`service.rs`、`snapshot.rs`、`store.rs`、`templates.rs`） |

外加三节：能力平面（横切，`src/capability/`、`CapabilityDescriptor` / `CapabilityKind` / `CapabilityFacet`、所有权与租约，原则句「一切外部可组合之物都是 Capability」，链到 `/capabilities/overview` 与 `/capabilities/capability-model`）；「请求路径不是构建主轴」（链到 `/architecture/overview`）；「红线」（R1 大脑与四肢分离、R9 智慧在 Prompt 中、R10 薄 Harness 笨循环，链到 `/philosophy/redlines`）。

**边界：** 每层写「这一层不做什么」；Graph 层必须写明零每轮成本、只管拓扑、语义裁决仍归 LLM 轮次。

- [x] **Step 1**: 读 `../Aleph/docs/reference/FEATURE_LOCATOR.md` 首段与 §1–§7，抄准各层归属与混称对照。
- [x] **Step 2**: 读 `../Aleph/docs/reference/GRAPH_LAYER.md` §3 代码地图与 §7 NOT-build，抄准 Graph 层边界。
- [x] **Step 3**: 读 `../Aleph/src/capability/descriptor.rs` 与 `src/capability/mod.rs`，抄准 kind / facet 名称。
- [x] **Step 4**: 写英文页；跑锚点门确认新页零失效。
- [x] **Step 5**: 写中文页，逐节对齐标题结构。
- [x] **Step 6**: 跑 `python3 scripts/run_gates.py --repo ../Aleph --files content/docs/en/architecture/runtime-layers.mdx content/docs/zh/architecture/runtime-layers.mdx`。

### Task S1.2 导航挂载与入口

**Files:**
- Modify: `content/docs/en/architecture/meta.json`
- Modify: `content/docs/zh/architecture/meta.json`

**做什么：** 在 `overview` 之后插入 `runtime-layers`，两语言位置相同。

- [x] **Step 1**: 改两份 meta.json。
- [x] **Step 2**: 跑 G3 结构门与 G4 双语门。

**提交（S1）：** `docs: add the runtime layers architecture page`

---

## S2 — 退役 L1–L5

### Task S2.1 删除、重定向与引用点修正

**Files:**
- Delete: `content/docs/en/philosophy/five-layers.mdx`、`content/docs/zh/philosophy/five-layers.mdx`
- Modify: `content/docs/{en,zh}/philosophy/meta.json`
- Modify: `next.config.ts`
- Modify: `content/docs/{en,zh}/philosophy/overview.mdx`、`philosophy/domain-modeling.mdx`、`philosophy/agent-thinking.mdx`
- Modify: `content/docs/{en,zh}/index.mdx`
- Modify: `content/docs/{en,zh}/architecture/overview.mdx`、`architecture/1-2-3-4-model.mdx`（与 S3 合并改动）

**做什么：**
1. 删两份 five-layers 页，从两份 `philosophy/meta.json` 移除条目。
2. `next.config.ts` 加 308：`/philosophy/five-layers` → `/architecture/runtime-layers`，`/zh/philosophy/five-layers` → `/zh/architecture/runtime-layers`（沿用既有 capability/extension 重定向写法）。
3. 全站盘点「五层 / five layers / 五层涌现架构 / 五层请求流」的出现位置，按语境改写：描述 agent 构建的改为「运行分层（Prompt → Context → Harness → Loop → Graph）」，描述请求经过路径的改为「请求路径」。
4. `philosophy/overview.mdx` 与 `index.mdx` 的首页导航块同步改成主轴措辞。

- [x] **Step 1**: `grep -rn '五层\|five-layers\|five layers\|Five Layers' content/docs` 列全清单。
- [x] **Step 2**: 删页 + 改两份 meta.json。
- [x] **Step 3**: 改 `next.config.ts` 重定向。
- [x] **Step 4**: 逐条改引用点（en/zh 成对）。
- [x] **Step 5**: 跑 G1（链接锚点）与 G3、G4 门禁。

**提交（S2）：** `docs: retire the five layers model in favor of the runtime axis`

---

## S3 — 请求路径页与代码骨架改定位

### Task S3.1 `architecture/overview.mdx` 与 `1-2-3-4-model.mdx`

**Files:**
- Modify: `content/docs/{en,zh}/architecture/overview.mdx`
- Modify: `content/docs/{en,zh}/architecture/1-2-3-4-model.mdx`

**做什么：**
1. `overview.mdx`：frontmatter title/description 与首段从「五层系统架构」改为「请求路径」；保留管线图；新增一节「请求路径不是构建主轴」并链到 `/architecture/runtime-layers`。
2. `1-2-3-4-model.mdx`：写明 1/2/3/4（Core / Faces / Limbs / Nerves）是**代码归属骨架**，与运行分层正交；把「loop_graph Layered on Top of 1」改写为 Graph 是横切治理层，不是「第五层」；链到主轴页。

- [x] **Step 1**: 改 en 两页。
- [x] **Step 2**: 改 zh 两页。
- [x] **Step 3**: 跑 G1 / G2 / G3 / G4。

**提交（S3）：** `docs: reframe the architecture overview as the request path`

---

## S4 — Capability 原则全线对齐

### Task S4.1 原则入口与旧口径盘点

**Files:**
- Modify: `content/docs/{en,zh}/capabilities/overview.mdx`
- Modify: `content/docs/{en,zh}/capabilities/capability-model.mdx`
- Modify: 按盘点结果：`content/docs/{en,zh}/concepts/builtin-tools.mdx`、`concepts/tool-infrastructure.mdx`、`concepts/agent-components.mdx`、`concepts/extensions.mdx`、`tools/overview.mdx`

**做什么：**
1. `capabilities/overview.mdx` 补一节「能力平面在运行分层中的位置」，并明确「工具是能力的一种」。
2. `capabilities/capability-model.mdx` 补终端能力实例（终端是能力，provider 进程是可替换实现）。
3. 盘点把「工具 / 插件」当成唯一可组合单元的旧口径段落，改写为能力口径。

- [x] **Step 1**: 读 `../Aleph/docs/research/Everything-externally-composable-is-a-Capability.md` 与 `../Aleph/CLAUDE.md:34` 附近原则原文。
- [x] **Step 2**: grep 旧口径关键词列清单（tool/plugin + compose/replace/extend 组合类表述）。
- [x] **Step 3**: 改 en 两页。
- [x] **Step 4**: 改 zh 两页。
- [x] **Step 5**: 按清单改旧口径段落（en/zh 成对）。
- [x] **Step 6**: 跑 G1 / G2 / G3 / G4。

**提交（S4）：** `docs: align the capability principle across the site`

---

## S5 — NSH 分阶段迁移现状

### Task S5.1 桌面 Panel 与渲染器现状改写

**Files:**
- Modify: `content/docs/{en,zh}/desktop-hosts/panel-runtime.mdx`
- Modify: `content/docs/{en,zh}/desktop-hosts/overview.mdx`
- Modify: `content/docs/{en,zh}/desktop-hosts/panel.mdx`
- Modify: `content/docs/{en,zh}/interfaces/webchat.mdx`

**做什么：**
1. 先读 `../Aleph/docs/reference/DESKTOP_SHELL.md`（尤其 §「Leptos/WASM 是生产入口」段）、`../Aleph/docs/superpowers/specs/2026-11-28-nsh-panel-full-migration-design.md`、`../Aleph/docs/superpowers/plans/2026-11-30-nsh-panel-s6-cutover.md`。
2. 改写现状段：**Leptos/WASM Panel 是当前生产默认**（浏览器与桌面 WebView 共用同一构件）；**NSH 0.7.2 的 TSX Panel 是候选**，S6 切换与旧入口退役待办；给出 spec/plan 出处。
3. 「Planned」小节保持 G1e 认可的规划措辞，不把未发生的切换写成现状。
4. 其余三页同步措辞。

- [x] **Step 1**: 读三份上游文档，抄准入口状态与措辞。
- [x] **Step 2**: 改 en 四页。
- [x] **Step 3**: 改 zh 四页。
- [x] **Step 4**: 跑 G1 / G1e / G2 / G3 / G4。

**提交（S5）：** `docs: describe the NSH panel staged migration status`

---

## S6 — 终验

### Task S6.1 门禁、生产路由、报告与提交

**Files:**
- Create: `docs/VERIFICATION-2026-11-pass5.md`
- Modify: `docs/ROADMAP-2026-11-pass5.md`（新建）

**做什么：**
1. `python3 scripts/run_gates.py --repo ../Aleph --build`：九门全绿，基线各段保持 0（不得用 `--update-baseline` 掩盖）。
2. 生产路由验证：`next start --hostname localhost`（用 `localhost` 而非 `127.0.0.1`，否则英文 locale rewrite 会触发 307 回环），确认两语言：旧 `/philosophy/five-layers` → 308 到 `/architecture/runtime-layers`；新页 200；受影响页面 200 且渲染标题正确。
3. `git diff --check` 无空白问题。
4. 写 `docs/VERIFICATION-2026-11-pass5.md`（机器部分由 `scripts/verification_report.py` 生成，结论部分自撰）与 `docs/ROADMAP-2026-11-pass5.md`。
5. 本地提交（不推送）。

- [x] **Step 1**: 全量门禁 + build。
- [x] **Step 2**: 生产路由检查（两种语言）。
- [x] **Step 3**: `git diff --check`。
- [x] **Step 4**: 生成终验报告与 roadmap。
- [x] **Step 5**: 提交。

**提交（S6）：** `docs: verify the runtime layers documentation pass`

---

## Review Focus

- 「五层」一词在文档里有多义：涌现模型（L1–L5）与请求路径层。改写时必须逐处判断语境，不得批量替换。
- 术语一致性：`prompt-context-harness-loop-graphy` 是口语说法，正式页面统一写「运行分层（Prompt → Context → Harness → Loop → Graph）」，Graph 层称「治理层」。
- 新页每层的代码锚点必须逐一核对存在（G1 锚点门只查路径形状，查不出「锚点存在但描述错了」）。
- 中英双语必须同结构：同章节数、同标题层级、同表格行数；否则 G4 会红。
- NSH 迁移状态是时间点事实：写「当前」必须与 `DESKTOP_SHELL.md` 与 S6 计划的勾选状态一致，不得把计划写成已发生。
- 闸门通过不等于内容正确：G2 事实门只覆盖句式断言，语义错误要靠人工读。
