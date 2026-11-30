# Aleph 文档对齐 Roadmap · 第五轮（2026-11）
> 第四轮（pass4）把站点对齐到 Aleph `main` 的 `7fb540b44`，终验报告 `docs/VERIFICATION-2026-11-pass4.md`。
> 第五轮基线推进到 `ec32aeb0c`：期间代码侧完成了记忆原始迁移与 wiki 契约、桌面能力与受控原生分发、
> 多用户权威统一、Terminal provider 化等一批改动；文档站上一轮校准的锚点与叙述开始整体失配。
## 一、这一轮为什么必须做
前四轮的门禁覆盖的是**站点的硬伤**：路径锚点（G1）、RPC 方法名（G1b）、代码符号（G1c）、
工具名（G1d）、规划中状态（G1e）、changelog 对账（G1f）、事实句式（G2）、结构与双语（G3/G4）。
四轮下来基线十二段全 0，站点在「提到某个东西」这件事上没有硬伤。

但有一类差距从来不在门的射程内：**站点讲的是不是代码现在真的那套架构**。门只能查「你写的路径存不存在」，
查不出「你写的分层模型代码里根本没有」。这一轮的三个错位都属于这一类：

1. **构建主轴整段过时**。站点用「五层涌现」（L1 知识之海 → L5 多态 Agent）解释 agent 是怎么造出来的，
   但 Aleph `main` 里**没有这个模型**——它只活在文档站与 `docs/brand/aleph_brand_identity.tsx`。
   代码自己的口径在 `docs/reference/FEATURE_LOCATOR.md:6`：**Prompt → Context → Harness → Loop** 四层，
   外加横切关注点；Graph 层（`src/loop_graph/`）是只管拓扑的治理层。
   站点同时还把「请求路径」（Interface → Gateway → Orchestrator → Harness → Storage）当成了构建主轴，
   于是两套互不相干的东西在一页里各说各话。
2. **能力口径被收窄成「工具 / 插件」**。代码的总原则（`CLAUDE.md:34`）是
   **Everything externally composable is a Capability**：工具只是 `CapabilityKind` 的一种，
   终端会话、UI 面、事件源、订阅、插件同样在契约之内。站点把原则写在 `capabilities/overview.mdx` 里，
   却在工具页、插件页、扩展页上仍按旧口径叙述。
3. **终端的实现骨架换了**。PTY 已从 Gateway 内嵌的 `portable_pty` 拆成「能力面 + 独立 provider 进程」，
   Core 不再持有伪终端，provider 由 manifest + SHA-256 摘要校验后启动。
   站点仍写「Gateway 内嵌 PTY、`PtySession::spawn`、`portable_pty`」，连同已经消失的
   `src/gateway/pty/session.rs` 锚点。

## 二、真值来源分层
沿用前四轮的 T1–T5（代码 > 仓库文档 > 站点 > 记忆），本轮追加两条：

6. **T6 架构主轴**：构建主轴以 `docs/reference/FEATURE_LOCATOR.md` 首段的四层 + 横切关注点 + Graph 治理层为准；
   请求路径是消息流向，不是构建主轴；「五层涌现」在 Aleph `main` 中无对应实现，不作为事实来源。
7. **T7 能力口径**：任何「可被外部发现、调用、替换、订阅、管理」的东西都是 Capability，
   以 `src/capability/descriptor.rs`（`CapabilityKind` / `CapabilityFacet`）与
   `src/capability/ownership.rs`（`LifetimeScope` / `OwnerRef` / `VisibilityScope` / `EffectClaim`）为准。

## 三、内容三态约定（沿用前四轮）
- **现状**：代码里读得到的，按代码写。
- **规划中**：在 spec / plan 里但未落地的，写出处、状态与边界；引用的提交与分支必须尚未合入 `main`。
- **历史**：已经退役的实现，写清退役原因与替代物。

## 四、九道门
门禁本身沿用第四轮的九道（G1 / G1b / G1c / G1d / G1e / G1f / G2 / G3 / G4 / G5 构建），
本轮**不新增门**，但修了一处门自身的漏洞：G1c 的 just 目标正则只认无参 recipe，
把合法的 `just shell-build`（`shell-build server="" provider="" out="target/nsh-out":`）判成幽灵目标。
正则放宽为带参形式后，`shell-build` / `shell-tsx-dev` / `nsh-package` 都算已知目标。

## 五、阶段路线（逐级解锁）
```
S0 闸门漂移 ─▶ S1 运行分层主轴页 ─▶ S2 退役 L1–L5 ─▶ S3 请求路径改定位
                                                        │
                                                        ▼
S6 终验 ◀── S5 NSH 迁移现状 ◀── S4 能力口径对齐
```
| 阶段 | 目标 | 主要产出 |
|---|---|---|
| **S0** | 闸门漂移修复（锚点 / 符号 / 方法册）+ 门自身修正 | `concepts/supervisor-verification.mdx`、`gateway/methods/pty.mdx`、`terminology.mdx`、`changelog.mdx`、`development/building.mdx`、`concepts/voice-streaming.mdx`、`gateway/protocol-v1.mdx`、`gateway/methods/{session,teams}.mdx`、`gateway/methods/index.mdx`（zh + en）、`scripts/symbol_check.py` |
| **S1** | 新增运行分层主轴页 | `architecture/runtime-layers.mdx`（zh + en）、`architecture/meta.json`（两份） |
| **S2** | 退役 L1–L5 | 删 `philosophy/five-layers.mdx`（两语言）、`philosophy/meta.json`（两份）、`next.config.ts` 的 308、`philosophy/{overview,domain-modeling,agent-thinking}.mdx`、`index.mdx`（zh + en） |
| **S3** | 请求路径与代码骨架改定位 | `architecture/overview.mdx`、`architecture/1-2-3-4-model.mdx`（zh + en） |
| **S4** | 能力口径全线对齐 | `capabilities/{overview,capability-model}.mdx`、`concepts/{builtin-tools,tool-infrastructure,agent-components,extensions}.mdx`、`tools/overview.mdx`（zh + en） |
| **S5** | NSH 分阶段迁移现状 | `desktop-hosts/{panel,panel-runtime,overview}.mdx`、`interfaces/webchat.mdx`（zh + en） |
| **S6** | 终验报告与提交 | `docs/VERIFICATION-2026-11-pass5.md`、本文件 |

## 六、范围边界（本轮明确不做）
- **不**改动 Aleph 代码仓任何文件；本轮只读 `../Aleph`，所有产出落在文档站仓库。
- **不**改上游 `docs/brand/aleph_brand_identity.tsx`（仍写 L1–L5 涌现模型）；它属于品牌资产，
  站点侧已不再把它当事实来源。
- **不**把未发生的迁移写成现状：S6 切换计划 18 个任务框全未勾选，站点必须写「S6 未开始」。
- **不**为「让门变绿」而放宽门：本轮唯一的门改动是修 just 目标正则的假阳性，
  改动理由写在本文件与终验报告里。
- **不**新增门禁：本轮没有新的可回归判定需要建立。

## 七、完成状态（2026-12-01 收口）
起点 `45e6a4b`（第四轮后的 Capability / NSH 对齐），终点为本轮 S6。

| 阶段 | 提交 | 状态 |
|---|---|---|
| S0 闸门漂移 | `9df36d7` | 完成 |
| S1 运行分层主轴页 | `f24ddd8` | 完成 |
| S2 退役 L1–L5 | `68cd1bf` | 完成 |
| S3 请求路径改定位 | `c7671ac` | 完成 |
| （Thinker 层数订正） | `dccdab7` | 完成 |
| S4 能力口径对齐 | `8f9e140` | 完成 |
| S5 NSH 迁移现状 | `84011c2` | 完成 |
| S6 终验报告 | `docs/VERIFICATION-2026-11-pass5.md` | 完成 |

收口时的门禁数字：九门全绿（含 G5 构建门），基线十二段全 0；站点页数每语言 164 页
（删除 `philosophy/five-layers.mdx` 后由 165 变 164；`architecture/runtime-layers.mdx` 为净新增对冲）。

## 八、遗留状态与下一轮的入口
- **上游品牌资产仍写 L1–L5**：站点的五层涌现叙述已清空，`../Aleph/docs/brand/aleph_brand_identity.tsx` 仍在。
  若上游品牌页要改，需要在 Aleph 仓单独一轮。
- **Gate 与语义之间仍有缝**：九道门查的是「存在性」，不是「描述是否准确」。
  本轮的主要工作量恰恰落在语义层（架构主轴、能力口径、迁移状态），这部分靠人工读代码核对，
  不进门禁。
- **代码侧仍在前进**：本轮基线是 `ec32aeb0c`；代码继续推进后，锚点门会在下一轮变红，
  按本轮的做法照旧处理即可。
