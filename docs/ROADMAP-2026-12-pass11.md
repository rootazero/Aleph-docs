# Aleph 文档站路线图（2026-12 pass11）

> 基线：Aleph `fd032793f7`（相对上一轮基线 `386fec4f9` 前进 623 个提交，1073 个文件，+103319 / -19053）
> 文档站基线：`e85adb9`（pass 10 终验报告）
> 门禁：九道门，基线 `scripts/baseline.json` 全段为空
> 本轮主题：harness、zahir、capability、plugins 四个概念

## 一、本轮为什么必要

上一轮（pass 10）结束时，上游 Aleph 在我们校对期间又推进了 623 个提交。这一批提交不是边角修补，而是**四个概念的关系被上游重新定义了一次**。站点当前对它们的描述已经落后，而且落后的地方恰好是硬错误：

1. **上游给这四个概念立了一条共同的主轴。** `docs/reference/ARCHITECTURE.md` 的「Capability Plane」一节现在用一张四行表把 Capability、Harness、Zahir、Plugin 并排放进同一张架构图：Capability 是契约，Zahir 是 Core 的访问接口，Harness 是 Agent 执行循环，Plugin 是包与装配机制，四者共享「生产来源持有发布与撤销」这条纪律（`src/tools/registry.rs`、`src/capability/ownership.rs`、`src/capability/projection_host.rs`）。站点把四个概念分散在五六个页面上，彼此之间没有一页说清边界。
2. **Harness 页面有两处硬错误。** `architecture/harness.mdx` 仍写 `CEILING = 5535`（上游 `src/harness/tests/budget.rs` 当前是 `5077`），仍把 `hit_limit: AtomicBool` 列为 `AgentHarness` 字段（该字段不存在），仍把 `Sandbox` 列为 harness 依赖（当前 `HarnessDeps` 没有这个字段）。
3. **Capability 页面还在描述一个已被删除的 API。** `capabilities/capability-model.mdx` 仍写「活实现的 `project` 返回 `ProjectionMetadata::default()`」，仍把 `TransportTarget` 与 `Zahir::project` 列进「协议即投影」的现状列。上游 `d318d79b89`（合入 `e84d992598`）已经删掉 `Zahir::project`、`TransportTarget` 与 `Projection` 三个 API——它们在仓内的生产调用数是 0。
4. **插件页面停在「插件发布自己的 Tool」这个旧阶段。** `d6f5b47521` 让 Agent 侧的插件 Tool 收敛到规范能力，`b1077f4093` 给插件 Tool 调用加了围栏并让项目级卸载原子化，`3b6d93bf1f` 让静态插件可见性变化真正通知到 MCP 会话（`notifications/tools/list_changed`）。站点的插件页没有这三件事。

另外，本轮开工时门禁是**红的**，不是绿的：G1 锚点门有 9 处失效锚点（上游把 `src/agents/swarm/tasks/` 移到了 `src/tasks/coordination/`），G1b 方法册有 7 个已注册未写进文档的方法，G3 结构门因为 `node_modules` 缺失而无法计算 `#fragment` 目标。这三件事都属于「站点欠上游的账」，本轮必须一起还掉。

## 二、真值分层

沿用既有分层，本轮不新增层级：

| 层级 | 含义 | 本轮约束 |
|---|---|---|
| T1 | 代码 | 一切「已实现」的断言以代码为准 |
| T2 | 上游仓文档 | `docs/reference/*.md` 是上游自述，用于交叉验证，不覆盖代码 |
| T3 | 站点 | 站点是本轮被校对的对象 |
| T4 | 记忆 | 只记决策与教训，不作为事实来源 |
| T5 | 历史段落 | 允许记录已退役的实现，但必须显式标注 |
| T6 | 架构主轴 | 请求路径（Prompt → Context → Harness → Loop）+ 横切面 + 图治理层 |
| T7 | 能力口径 | 凡是外部可组合的都是 Capability |
| T8 | 版本锚定 | 凡是「已上线 / 已退役」的断言必须带提交号 |

本轮的一条新纪律：**上游 `docs/reference/ARCHITECTURE.md` 的「Capability Plane」是这四个概念之间的权威关系图**，但它本身是自述，不是代码。站点引用它时写「上游架构文档这样定义」，凡是落到具体行为的断言仍回到 T1。

## 三、三态标注

- **现状**：代码里能指到具体文件与行。
- **规划中**：上游 `docs/superpowers/specs/` 与 `plans/` 里写明、但代码未落地。
- **历史**：曾经存在、已删除或已替换；写进「历史」小节，不作为现状。

本轮的两条纪律：

1. **不把上游的设计文档当成已发货。** `90501bd2e7` 的「分阶段插件能力收敛」设计、`2026-12-10-plugin-tool-cross-interface.md` 的跨入口验收矩阵都还在推进，站点只能标「规划中」或「上游已排期」。
2. **不把上游的测量结果当成产品保证。** 上游 `2026-12-10-zahir-interface-narrowing.md` 记录了投影 P50/P95 的配对测量，引用时必须写成「上游测得」。

## 四、九道门

门数不变，仍是九道。本轮只**扩展**已有门的覆盖面，不新增门：

| 门 | 名称 | 本轮变化 |
|---|---|---|
| G1 | 锚点门 | 基线从 `386fec4f9` 重新对齐到 `fd032793f7`；修掉 9 处失效锚点 |
| G1b | 方法册 | 补写 7 个已注册方法（聊天队列 3 个、团队创建 2 个、嵌入运行态 1 个、重嵌入状态 1 个） |
| G1c | 符号门 | 无变化 |
| G1d | 工具名门 | 无变化 |
| G1e | 规划中门 | 无变化 |
| G1f | 对账门 | 无变化 |
| G2 | 事实门 | 无变化 |
| G3 | 结构门 | 恢复 `node_modules` 后，`scripts/slug_ids.mjs` 的 `#fragment` 校验重新可用；新增页面的锚点必须过它 |
| G4 | 双语门 | 无变化 |
| G5 | 构建门 | 无变化 |

本轮不允许「算不出来就放过」：G3 的片段校验只要解析失败就报错。

## 五、分阶段路线

| 阶段 | 目标 | 主要产出 |
|---|---|---|
| S0 | 路线图与基线核对 | 本文件；上游 623 提交中与四个概念相关的主题清单 |
| S1 | 修掉开工时的三处红灯 | 9 处锚点、7 个方法、G3 依赖恢复 |
| S2 | 对齐 Harness 页 | `architecture/harness.mdx`：行数棘轮、结构体、依赖、薄工具链立场、编排器桥接 |
| S3 | 对齐 Capability 与 Zahir | `capabilities/capability-model.mdx`：删除已退役 API、更新 Zahir 方法面；新增能力平面页 |
| S4 | 对齐 Plugins 页 | `capabilities/plugin-package.mdx`：规范能力收敛、围栏调用、MCP 目录通知 |
| S5 | 交叉链接与发现性 | 能力平面页进入导航；四个概念互相可达；术语表补齐 |
| S6 | 终验 | `docs/VERIFICATION-2026-12-pass11.md`、九道门与构建门全绿 |

解锁关系：

```
S0 ─▶ S1 ─▶ S2 ─▶ S3 ─▶ S4 ─▶ S5 ─▶ S6
       (还债) (内容基线)
```

S1 先落地：本轮的内容改动量很大，先把门禁恢复成可信状态，后面的每一步才有反馈。

## 六、本轮不做的事

- **不改 Aleph 代码仓。** 只读上游，不提交、不改分支。
- **不为让门变绿而放宽门。** 发现失效锚点或缺失方法就补内容；不允许把失效链接写进基线。
- **不新增门禁。** 门数仍是九道。
- **不把上游的设计文档当已发货。** 未落地的能力一律标「规划中」。
- **不把上游的测量数字当保证。** 引用时写明「上游测得」。
- **不追上游的新提交。** 本轮基线锁定 `fd032793f7`；上游再动，下一轮再说。

## 七、完成状态

| 阶段 | 提交 | 状态 |
|---|---|---|
| S0 | `eaf4a0a` | 完成：基线核对（`merge-base --is-ancestor` + 主题清单）并落盘本路线图 |
| S1 | `d1ef67c` | 完成：9 处锚点、7 个方法、G3 依赖恢复 |
| S2 | `d17b969` | 完成：Harness 页对齐 |
| S3 | `264b484` | 完成：Capability / Zahir 页对齐 + 能力平面页 |
| S4 | `d67517e` | 完成：Plugins 页对齐 |
| S5 | `d67517e` | 完成：交叉链接与导航 |
| S6 | `d942718` 与终验提交 | 完成：终验报告、九道门 + 构建门全绿 |

## 八、遗留状态与下一轮的入口

### 遗留状态

| 项 | 状态 |
|---|---|
| `scripts/baseline.json` | 十二段全 0，本轮没有抬高任何基线 |
| 门禁变化 | 门数仍是九道；无新增脚本 |
| 页面数 | 见终验报告（本轮新增 1 组双语页面） |
| 规划中小节 | 见终验报告 |
| 与路线图的偏差 | S5 的交叉链接与导航与 S4 的插件页改动共享同一组文件（`capabilities/overview.mdx`、`terminology.mdx`、`meta.json`），因此合并为一次提交 `d67517e`；其余阶段与路线图一致 |

### 下一轮的入口

1. 上游 `2026-12-10-plugin-tool-cross-interface.md` 的跨入口验收矩阵（Agent Harness 目录 ↔ MCP 授权目录）尚未完成，站点对「插件 Tool 生命周期」的描述会在那轮之后需要再校一次。
2. `HarnessDeps` 仍在长（上游 623 个提交里它换了多次），页面里的依赖清单需要带基线提交号。
3. `Zahir::lookup_descriptor_for_cache` 与 `descriptor_revision` 这两个缓存提示接口的活实现覆盖度还需要上游确认；站点目前只描述契约。
4. 上游的模型目录与用量结算系列（`e7528e71b0` 等）改变了根运行的用量归集位置，站点只在 Harness 页记录了一次结算入口。
