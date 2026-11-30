# Aleph 文档站第五轮对齐设计：运行分层主轴（Runtime Layers）

## 目标与依据

以 Aleph `main` 当前 HEAD `ec32aeb0c` 为事实基线，让中英文读者读到的架构与代码一致。三条主线来自用户 2026-11-30 的判断：

- 文档站的「五层架构」早已过时；当前的主轴是 **Prompt → Context → Harness → Loop → Graph**。
- **Everything externally composable is a Capability** 是 Aleph 的总原则，文档站要把它作为贯穿性原则，而不是某一个页面的介绍。
- Aleph 正通过 NSH 逐段替换 Leptos/WASM Panel，文档必须描述这个进行中的迁移，而不是把某一阶段的入口说成终局。

用户已确认：**采用「另立主轴页」方案**；本轮同时覆盖闸门漂移修复、Capability 原则全线对齐、NSH 分阶段迁移现状三件事。

## 已核对的现状事实

1. **L1–L5 只存在于文档站。** `philosophy/five-layers.mdx`（Sea of Knowledge → Polymorphic Agents）在 Aleph 代码里没有任何对应物；它自述的 L3→`src/memory/dreaming/`、L4→`src/teams/dispatcher/` 映射在当前 `main` 上已不存在，L5→`src/harness/` 只对了一半。
2. **`architecture/overview.mdx` 的五条横向层仍准确，但定位错了。** Interface → Gateway → Orchestrator → Harness → Storage 与上游 `docs/reference/ARCHITECTURE.md` 的 System Diagram 一致，它描述的是**一条请求走过的路径**，不是**agent 被搭起来的方式**。
3. **代码的真实主轴**写在 `docs/reference/FEATURE_LOCATOR.md` 首行：Aleph agent 按 Prompt → Context → Harness → Loop 四层构建，另加 `src/loop_graph/` 治理层与 `src/capability/` 能力平面。
4. **Capability 总原则**写在 `CLAUDE.md:34`，研究文档为 `docs/research/Everything-externally-composable-is-a-Capability.md`。
5. **桌面 Panel 的真实现状**：`docs/reference/DESKTOP_SHELL.md:36` 写明「Leptos/WASM 是生产入口」，浏览器与桌面 WebView 共用同一构件；NSH 0.7.2 的 TSX Panel 是 opt-in 候选；`docs/superpowers/plans/2026-11-30-nsh-panel-s6-cutover.md` 的任务全部未勾选，S6 切换与旧入口退役尚未发生。
6. **终端能力已经重构。** PTY 实现现在是「终端能力 + 独立 provider 进程」：`src/gateway/pty/{mod,types,manager,provider,jail,provider_install}.rs`、`src/capability/tool_adapters.rs` 的 `TerminalCapabilitySource`、`aleph_protocol::terminal_provider::TERMINAL_PROVIDER_PROTOCOL`。`src/gateway/pty/session.rs`、`src/gateway/pty/screen/history.rs` 与 `PtySession` / `SpawnOptions` 已不存在，`pty.*` 仍注册但实现路径已换。

## 方案 / Approaches

- **A（采用）— 退役 L1–L5，另立主轴页，请求路径页改定位。** 删除 L1–L5，新增 `architecture/runtime-layers.mdx` 讲 Prompt → Context → Harness → Loop → Graph 与横切的能力平面；`architecture/overview.mdx` 保留管线图但改写为「请求路径」并与主轴页双向交叉链接。
  - 代价：导航与引用点改动面最大；风险是 overview 仍读起来像主轴——用明确措辞和双向链接消解。
- **B（未采用）— 主轴写进 `architecture/overview.mdx`。** 新页更少，但 overview 会同时承担主轴与管线两件事而变大；大块 ASCII 管线图搬家还会打断既有入链。
- **C（未采用）— L1–L5 保留为带日期的历史页。** 改动最小，但过时模型仍占据导航显眼位置，与用户「早就过时」的判断相悖。

选 A 的理由：用户要的是「主轴换掉五层」，A 让主轴有一个专属落点并把五层从导航里清掉，同时不丢弃仍然准确的请求路径图。

## 交付 / Deliverables

### 1. 新主轴页 `architecture/runtime-layers.mdx`（en + zh）

双语同构，同章节顺序。每层给出「这一层负责什么 / 代码锚点 / 边界红线」三段式：

| 层 | 职责 | 代码锚点 |
|---|---|---|
| Prompt | 把智慧写进 Prompt；模型看到的世界 | `src/harness/agent/prompt.rs`、`src/thinker/prompt_builder/`、`src/agents/prompts/` |
| Context | 预算、压缩、检索、fabric | `src/context/`（`budget/`、`compact/`、`fabric.rs`、`retrieval/`） |
| Harness | 薄壳：think → act → guardrails → compact | `src/harness/`（12 文件 + 行数棘轮，`src/harness/CLAUDE.md`） |
| Loop | 一轮推进、目标与策略 | `src/looping/`（`pursuit.rs`、`types.rs`）、`src/harness/agent/{think,act,guardrails}.rs` |
| Graph（治理层） | 只管拓扑：锚点、冻结、根参照；零每轮成本；语义裁决仍归 LLM 轮次 | `src/loop_graph/`（`events.rs`、`export.rs`、`inspector.rs`、`service.rs`、`snapshot.rs`、`store.rs`、`templates.rs`） |

横切面一节讲能力平面：`src/capability/`、`CapabilityDescriptor` / `CapabilityKind` / `CapabilityFacet`、所有权树与租约，并给出原则句「一切外部可组合之物都是 Capability」；工具只是能力的一种，终端、浏览器、语音、插件贡献同样是能力。指向 `/capabilities/overview` 与 `/capabilities/capability-model`。

另设两节：「请求路径不是构建主轴」（与 `architecture/overview` 对照）与「红线」（R1 大脑与四肢分离、R9 智慧在 Prompt 中、R10 薄 Harness 笨循环 + 棘轮，指向 `philosophy/redlines`）。

### 2. 退役 L1–L5

- 删除 `content/docs/{en,zh}/philosophy/five-layers.mdx`，并从 `philosophy/meta.json` 移除条目。
- `next.config.ts` 增加 308：`/philosophy/five-layers` → `/architecture/runtime-layers`，`/zh/philosophy/five-layers` → `/zh/architecture/runtime-layers`（沿用既有 capability/extension 重定向的写法）。
- 修正全部引用点（en/zh 成对）：`philosophy/overview.mdx`、`philosophy/domain-modeling.mdx`、`philosophy/agent-thinking.mdx`、`index.mdx`、`architecture/overview.mdx`、`architecture/1-2-3-4-model.mdx` 及盘点中发现的其余位置。正文里的「五层涌现架构」「五层请求流」等措辞按语境分别改为「运行分层」或「请求路径」。

### 3. `architecture/overview.mdx` 改定位

- frontmatter title/description 与首段：从「五层系统架构」改为「请求路径」。
- 保留管线图；新增一节说明它与主轴页的关系，避免读者把两条轴混为一谈。zh 同步。

### 4. `architecture/1-2-3-4-model.mdx` 校准

明确 1/2/3/4（Core / Faces / Limbs / Nerves）是**代码归属骨架**，与运行分层正交；把「loop_graph Layered on Top of 1」改写为 Graph 是横切治理层而非「第五层」。zh 同步。

### 5. Capability 原则全线对齐

- `capabilities/overview.mdx` 保持原则入口，补充「能力平面在运行分层中的位置」一节。
- 盘点并修正把「工具 / 插件」当成唯一可组合单元的旧口径（以 `concepts/builtin-tools.mdx`、`concepts/tool-infrastructure.mdx`、`concepts/agent-components.mdx`、`concepts/extensions.mdx`、`tools/overview.mdx` 等实际内容为准）。
- 终端能力的新结构正是原则的实例：终端是能力，provider 进程是可替换实现。在 `gateway/methods/pty.mdx` 与 `capabilities/capability-model.mdx` 中体现。

### 6. NSH 分阶段迁移现状

- `desktop-hosts/panel-runtime.mdx`：改写现状段——Leptos/WASM Panel 是当前生产默认（浏览器与桌面 WebView 共用同一构件），NSH 0.7.2 的 TSX Panel 是候选，S6 切换与旧入口退役待办；附迁移设计与 S6 计划链接；「Planned」小节保持 G1e 认可的规划措辞。
- `desktop-hosts/overview.mdx`、`desktop-hosts/panel.mdx`、`interfaces/webchat.mdx` 中相关措辞同步。
- 不把尚未发生的切换写成现状。

### 7. 闸门漂移修复

当前 `python3 scripts/run_gates.py --repo ../Aleph` 有三门失败，逐条修：

- **G1 锚点（8 条）**：`src/providers/registry.rs`、`src/gateway/pty/session.rs`、`src/gateway/pty/screen/history.rs` 在两个语言各出现于 `changelog.mdx`、`concepts/supervisor-verification.mdx`、`gateway/methods/pty.mdx`、`terminology.mdx`。按当前代码改写（终端能力新结构、provider 注册表位置以代码为准）。
- **G1b 方法册（缺 2）**：`artifacts.read_image`、`teams.task.get` 未文档化，补到对应方法页/概念页（落点以盘点为准）。
- **G1c 符号（14 条）**：`portable_pty::native_pty_system()`、`SpawnOptions`、`portable_pty`、`register_pty_handlers`、`require_owned_session`、`native_tls_router`、已不存在的 `just shell-build` 目标，按当前代码改写或删除。

不得用 `--update-baseline` 掩盖发现；基线各段必须保持 0。

## 约束 / Constraints

- 事实基线：Aleph `main` `ec32aeb0c`；上游文档与研究文档只读，不改。
- 双语同路由、同导航覆盖、同标题结构、同章节顺序。
- 每条事实断言都要有代码锚点支撑；规划性内容必须使用 G1e 认可的措辞。
- 不修改 `../Aleph` 的任何代码或文档。
- 沿用前几轮惯例：本地提交，不推送。

## 验证 / Verification

- `python3 scripts/run_gates.py --repo ../Aleph --build` 全绿（九门）。
- 生产路由验证：`next start --hostname localhost`（用 `localhost` 而非 `127.0.0.1`，否则 Fumadocs 的英文 locale rewrite 会触发 307 回环），确认两种语言的 308 与受影响页面的 200、渲染标题与链接正确。
- `git diff --check` 无空白问题。
- 终验报告写入 `docs/VERIFICATION-2026-11-pass5.md`，机器部分由 `scripts/verification_report.py` 生成，结论部分由执行者撰写。

## 留给执行者 / What's left for the builder

1. 盘点「五层 / five layers」在两个语言的全部出现位置，逐处按语境改写或删除。
2. 盘点 Capability 旧口径段落（把工具/插件当唯一可组合单元），逐处改写。
3. 逐条核对第 7 节的漂移，先查代码再改文档。
4. 新页每层的三段式内容需从代码读出，不从旧文档搬运。
