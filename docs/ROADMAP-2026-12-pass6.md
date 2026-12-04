# Aleph 文档对齐 Roadmap · 第六轮（2026-12）

> 第五轮（pass5）把站点对齐到 Aleph `main` 的 `ec32aeb0c`，终验报告 `docs/VERIFICATION-2026-11-pass5.md`。
> 第六轮基线推进到 `39e863d5e`（2026-12-04）：期间代码侧完成了 **Panel 渲染层整体换代**、
> **八个子系统 provider 化并拆成独立 crate**、**Gateway 服务层重组**、
> **会话唤醒（session wakeup）成为能力**、**Zahir 工具投影与生产回放**等一批改动。
> 文档站上一轮校准的锚点与叙述在这一段里整体失配。

## 一、这一轮为什么必须做

pass5 收口时九道门全绿，但那是**对着 `ec32aeb0c` 绿**的。基线往前走 801 个提交之后，
三道门同时变红，而且红色的规模远超以往任何一轮：

| 门 | 失败量 | 性质 |
|---|---|---|
| G1 锚点门 | 320 条新失效 | 路径整体搬家（`interfaces/webchat/` 整棵树被删、`src/gateway/control_plane/` 被删、八个子系统的实现被搬进 `crates/`） |
| G1b 方法册 | 3 个幽灵方法 + 23 个未记录方法 | Gateway 重组后注册表新增一批方法，旧的三个方法已注销 |
| G1c 符号门 | 120 条新失效 | 符号随模块搬家或被删除 |

但本轮真正的问题不止于门。门只能查「你写的路径存不存在」，查不出「你写的架构是不是代码现在真的那套」。
本轮有四处结构性错位，全部落在门的射程之外：

1. **Panel 渲染层整体换代，站点还在讲上一代。**
   `f9b5b0ce5`（2026-12-02）删掉了 `interfaces/webchat/` 整棵 Leptos/WASM 树，
   连同 `src/gateway/control_plane/`（含 `assets.rs` / `server.rs`）一起退役；
   现在的 Panel 是 TypeScript 实现的 `interfaces/panel/`（56 个模块 + `shell/` + `web/host.js`），
   由 NSH（原生 shell host，`desktop/nsh-shell`，NSH 0.8.0）承载。
   站点仍有 174 处锚点指向 `interfaces/webchat/…` 或 `src/platform/wide/…`，
   `interfaces/webchat.mdx` 整页、`terminology.mdx` 的 Panel / Panel Runtime / Phone-Tablet Platform 三条词条、
   `architecture/overview.mdx` 的「所有产品 UI 在 Leptos Panel」都在描述一个已经不存在的产品。
2. **八个子系统从 Core 内嵌改成 provider 进程 + 独立 crate。**
   2026-12-01 至 12-02 之间，browser、sandbox、terminal、mcp、voice、skills、subagents、graph、webhook、
   computer-use、feishu、a2a 依次被抽成 `crates/aleph-*-provider` 与 `crates/aleph-*-provider-ipc` 两件套，
   Core 侧对应目录（`src/browser/`、`src/sandbox/`、`src/mcp/`、`src/gateway/voice/`、`src/generation/`）**整棵消失**。
   站点的 `security/sandboxing.mdx`、`concepts/voice-streaming.mdx`、`tools/mcp.mdx`、`concepts/browser-automation.mdx`
   仍按「Core 内嵌实现」叙述，包括已经搬走的 `src/sandbox/platforms/linux/bwrap.rs`、
   `src/gateway/voice/streaming/deepgram.rs` 这类具体锚点。
3. **Gateway 的服务层换了骨架。**
   `src/gateway/control_plane/` 退役后，路由与连接管理落到 `src/gateway/server/`
   （`handler.rs`、`connection/`、`panel_asset_route.rs`、`canvas_asset_route.rs`、
   `artifact_route.rs`、`attachment_route.rs`、`byte_range.rs`、`flood_guard.rs`、`per_client_buffer.rs` …），
   进程监护落到 `src/gateway/provider_process/`。
   站点 `gateway/protocol.mdx`、`gateway/protocol-v1.mdx`、`architecture/gateway.mdx` 仍以旧骨架叙述。
4. **会话唤醒成为一等能力，站点完全没有这条线。**
   `333775e3f`（设计）→ `6b20330fd`（实现）→ `e9d787be5`（Panel 界面）这一串，
   把「排程唤醒会话」做成了走 Gateway 能力、按运行所有权绑定的持久能力，
   并且新增了 `loop.wakeup.manage` 等 RPC 方法；站点对此一无所知。

## 二、真值来源分层

沿用 pass5 的 T1–T5（代码 > 仓库文档 > 站点 > 记忆），本轮追加一条：

- **T6 版本锚定**：本轮起，所有「某功能已上线 / 某实现已退役」的表述必须落到具体 commit 上
  （例如「Leptos Panel 于 `f9b5b0ce5` 退役」「NSH 于 `3d664d67e` 升级到 0.8.0」），
  而不是只写「当前是 TSX」。代码仓还在高速前进，没有 commit 号的「现状」陈述会在下一轮立刻变假。

## 三、内容三态约定（沿用前五轮）

- **现状**：代码里此刻存在、能指到路径与符号。
- **规划中**：代码里还没有，且有明确设计文档或 issue 支撑；本轮共 16 个规划中小节（zh 8 / en 8）。
- **历史**：曾经存在、现已退役的实现；保留在「历史」小节里，**只作为迁移证据**，不作事实来源。

## 四、九道门

沿用 pass5：`run_gates.py` 跑 G1 锚点、G1b 方法册、G1c 符号、G1d 工具名、G1e 规划中状态、
G1f changelog 对账、G2 事实句式、G3 结构、G4 双语；G5 构建门需 `--build` 显式开启。
基线在 `scripts/baseline.json`，只许向下棘轮，不许为了变绿而放宽。

## 五、阶段路线（逐级解锁）

阶段由 Aleph 的 git 历史切分，每一阶段对应一段真实发生过的代码变更。

```
S0 闸门漂移 ─▶ S1 Panel 主轴换代 ─▶ S2 provider crate 化 ─▶ S3 Gateway 服务层重组
                                                        │
                                                        ▼
S6 终验 ◀── S5 子系统页面对齐 ◀── S4 能力口径与 session wakeup
```

| 阶段 | 目标 | 对应代码历史 | 主要产出 |
|---|---|---|---|
| **S0** | 闸门漂移修复（锚点 / 方法册 / 符号） | — | 全站锚点与符号回填；三幽灵方法与二十三个未记录方法的处置 |
| **S1** | Panel 主轴换代 | `f9b5b0ce5`、`3d664d67e`、约 60 个 `feat(panel): migrate …` | 退役 `interfaces/webchat.mdx`；重写 `desktop-hosts/{panel,panel-runtime}.mdx`；新增 `interfaces/panel.mdx` |
| **S2** | provider crate 化 | `48dcd7994`、`705422210`、`85aa119b1`、`68219faa2`、`423da83a3` 等 | 新增 `capabilities/providers.mdx`；重写 `security/sandboxing.mdx`、`tools/mcp.mdx`、`concepts/voice-streaming.mdx`、`concepts/browser-automation.mdx` |
| **S3** | Gateway 服务层重组 | `f9b5b0ce5`、`e3dbdd0cc`、`4b72afb20`、`64d82c0b6` | 重写 `gateway/{protocol,protocol-v1}.mdx`、`architecture/gateway.mdx`；方法册补全 |
| **S4** | 能力口径与 session wakeup | `39e863d5e`、`b54443fe7`、`34402678a`、`c5b820719`、`6b20330fd`、`333775e3f` | 新增 `concepts/session-wakeups.mdx`；重写 `capabilities/capability-model.mdx` |
| **S5** | 子系统页面对齐 | 全部 | memory、artifacts、tools、security、architecture 各页对齐 |
| **S6** | 终验报告与提交 | — | `docs/VERIFICATION-2026-12-pass6.md`、本文件 |

### 阶段解锁规则

S0 必须先绿：门红着写文档，等于在错误事实上叠叙述。
S1 完成后 `interfaces/webchat.mdx` 退役，其入口加 308 跳转到新的 Panel 页（沿用 pass5 退役
`philosophy/five-layers` 的做法），避免外链断裂。
S2–S5 可并行取证，但**提交**按阶段串行，每阶段一次提交，提交信息带 `docs(phase-SN)` 前缀
（终验报告的逐页判定表靠这个前缀反推页面所属阶段）。

## 六、范围边界（本轮明确不做）

- **不**改动 Aleph 代码仓任何文件；本轮只读 `../Aleph`，所有产出落在文档站仓库。
- **不**把 provider 进程化写成「Core 不再拥有这些能力」：Core 仍然**拥有**能力契约、
  仍然做准入判断、仍然挂载能力；变的是**实现落在独立进程**。这一条写错会误导读者以为能力边界后撤了。
- **不**为「让门变绿」而放宽门：本轮唯一的门改动若有必要，必须写明理由。
- **不**新增门禁：没有新的可回归判定需要建立。
- **不**重写品牌资产（`../Aleph/docs/brand/aleph_brand_identity.tsx`）——那是上游另一轮的事。

## 七、完成状态

| 阶段 | 提交 | 状态 |
|---|---|---|
| **S0** 闸门漂移修复 | 随 S1–S5 一起落地（锚点 / 符号 / 方法册修复分散在各阶段提交里） | 完成 |
| **S1** Panel 主轴换代 | `e88cd16`、`96d0e0d` | 完成 |
| **S2** provider crate 化 | `85dcf5d` | 完成 |
| **S3** Gateway 服务层重组 | `841ee3f`、`a692f33` | 完成 |
| **S4** 能力口径与 session wakeup | `ef5e2d9` | 完成 |
| **S5** 子系统页面对齐 | `681c535`、`4875eae` | 完成 |
| **S6** 终验报告与提交 | 本文件与 `docs/VERIFICATION-2026-12-pass6.md` 所在提交 | 完成 |

提交顺序与阶段编号不是一一对应的：S5 的子系统对齐在 S4 之前落地，因为两者改的是不同页面；
逐页判定表以提交信息里的 `docs(phase-SN)` 前缀为准。

九道门在本轮**收口时**全绿（`python3 scripts/run_gates.py --repo ../Aleph --docs content/docs`，
构建门 `npx next build` 亦通过，334 条预渲染路由）。中间提交**不是**逐个门绿的快照：
这一轮是一次会话内连续作业，同一页面的门修复与内容重写落在同一个提交里，
因此「每个阶段提交单独跑一遍门」并不是本轮的验收方式——验收对象是**最终树**。

## 八、遗留状态与下一轮的入口

### 遗留债务

| 项 | 现状 | 影响 |
|---|---|---|
| `scripts/baseline.json` 各段全空 | 本轮没有产生任何存量债务，门是零失效零基线 | 下一轮仍然「全绿起步」 |
| `interfaces/panel/src/lib.rs` 的 `renderer()` 仍返回 `"dom"` | Leptos DOM ABI 已退役，这个返回值是遗留字符串，站点如实记录为 vestigial | 低：不影响运行 |
| `src/capability/projection_host.rs` 的广播仍无持久重放 | 有界生产重放只有设计（`39e863d5e`），活路径仍是「快照 + 通知」 | 中：落后订阅方只能靠 `Invalidated` 重同步 |
| 旧 Panel 词条在历史小节里仍密集出现 | 有意保留：它们是迁移证据，且被门豁免 | 低 |
| `tools/mcp.mdx` 的 `add_scoped_server` | 真实方法名是 `McpManagerHandle::add_scoped_server`（`pub(crate)`），站点按对外语义叙述 | 低 |

### 下一轮的入口

1. **基线推进到 `e2bbe2f75`**：本轮基线是 `39e863d5e`，收口时 Aleph 已前进到 `e2bbe2f75`
   （桌面批量回执与 Linux 角色查询；本轮已确认站点无相关断言，门亦在 `e2bbe2f75` 上全绿）。
2. **优先复核 provider crate 的 IPC 契约页**：`capabilities/providers.mdx` 是本轮新增页，
   其中 IPC 帧格式与 token 环境变量来自实现细节，provider 侧继续演进时最容易先过期。
3. **Panel 页面随 NSH 演进**：`interfaces/panel/` 是 2026-12-02 之后的新代码，
   `desktop-hosts/panel.mdx` 与 `desktop-hosts/panel-runtime.mdx` 的常量与函数表需要跟着 `nsh` 0.8.x 更新。
4. **方法册的注册点三处并存**：`src/gateway/handlers/mod.rs` 的占位注册、
   `src/bin/aleph-server/commands/start/builder/handlers/*.rs` 的生产接线、
   以及散落的 `server.handlers_mut().register(...)`。新增 RPC 方法必须同时改生产接线，
   否则 census 会记一个「注册了但没挂上」的方法——这是方法册最容易出错的地方。
