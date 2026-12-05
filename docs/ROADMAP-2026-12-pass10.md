# Aleph 文档站路线图（2026-12 pass10）

> 基线：Aleph `386fec4f9`（相对上一轮基线 `d1db4300b` 前进 39 个提交，206 个文件，+11452 / -3491）
> 文档站基线：`c9258df`（pass 9 终验报告）
> 门禁：九道门，基线 `scripts/baseline.json` 全段为空

## 一、本轮为什么必要

上一轮（pass 9）结束时，上游 Aleph 在我们校对期间又推进了 39 个提交。这一批提交不是边角修补，而是四条主线的落地，站点当前对它们的描述已经落后：

1. **插件摄取（plugin ingestion）成为一条独立主线。** 14 个提交把「装插件」从一条命令扩成一条链路：先测（`ad791b2b4`）、再选格式（`77c03a080`）、再校验候选（`e8b5990fb`）、再钉住原生启动字节并处理吊销（`698061740`）、最后把原生审批绑到「已备好的包」上（`124c5f2ff`）。站点现在只有 `capabilities/plugin-package.mdx` 一页在讲这件事，缺了「摄取」这个阶段本身。
2. **外部代理命令第一次进入审批面。** `82b6d397a` 让 Cordis 的工具走一个受限 ACP 代理暴露出来，`9b545fdef` 让 Pi 的命令走受限 provider 租约执行。这两条都落在 `concepts/approval.mdx` 的「谁能被批准」这条主线上，而站点目前只描述了本进程内的执行审批门。
3. **聊天呈现收敛到共享模型层。** `f24183c6a` 把转录折叠与自适应 diff 从 Panel 侧搬到 `shared/ui_logic/src/transcript/`，`b1556c766` 再把它合进 NSH 桌面工作台。站点因此有一处硬错误：`concepts/conversation-presentation.mdx` 仍指向已被删除的 `interfaces/panel/modules/chat/toolGroups.ts`。
4. **Windows 计算机使用有了有界遍历。** `916a8d6d1` 修好了 Windows UIA 的遍历边界，`214f61cd3` 补了观测证据。站点 `tools/builtin.mdx` 与 `architecture/desktop-bridge.mdx` 只写了 Linux/GTK 一侧。

另外，本轮还有一件**上一轮明确欠下的工程债**：站点门禁无法判断 `#fragment` 是否真的存在——因为标题 id 由 fumadocs 的 `remarkHeading` 加 `github-slugger` 决定，标点会被整片删掉、中文全角括号会被吃掉，手抄规则必然出错。上一轮把它记在路线图第八节，本轮必须还掉。

## 二、真值分层

沿用既有分层，本轮新增一条硬约束：

| 层级 | 含义 | 本轮约束 |
|---|---|---|
| T1 | 代码 | 一切「已实现」的断言以代码为准 |
| T2 | 上游仓文档 | `docs/reference/*.md` 是上游自述，用于交叉验证，不覆盖代码 |
| T3 | 站点 | 站点是本轮被校对的对象 |
| T4 | 记忆 | 只记决策与教训，不作为事实来源 |
| T5 | 历史段落 | 允许记录已退役的实现，但必须显式标注 |
| T6 | 架构主轴 | 请求路径（Prompt → Context → Harness → Loop）+ 横切面 + 图治理层 |
| T7 | 能力口径 | 凡是外部可组合的都是 Capability |
| **T8（新增）** | **版本锚定** | 凡是「已上线 / 已退役」的断言必须带提交号；本轮所有新增断言至少引用 39 个提交中的一个 |

## 三、三态标注

- **现状**：代码里能指到具体文件与行。
- **规划中**：上游 `docs/superpowers/specs/` 与 `plans/` 里写明、但代码未落地。
- **历史**：曾经存在、已删除或已替换；写进「历史」小节，不作为现状。

本轮的两条纪律：

1. **不把上游的设计文档当成已发货。** 上游这一批有 8 个提交是 `docs(...)`，其中「摄取分阶段」「MCP 目录重构」都还是设计阶段，站点只能标「规划中」。
2. **不把测量结果当成产品保证。** 上游 `b97c6b000` 记录了 Zahir MCP 目录的测量数字，站点引用时必须写成「上游测得」，不能写成「保证」。

## 四、九道门

门数不变，仍是九道。本轮只**扩展**已有门的覆盖面，不新增门：

| 门 | 名称 | 本轮变化 |
|---|---|---|
| G1 | 锚点门 | 基线从 `d1db4300b` 重新对齐到 `386fec4f9` |
| G1b | 方法册 | 无变化 |
| G1c | 符号门 | 无变化 |
| G1d | 工具名门 | 无变化 |
| G1e | 规划中门 | 无变化 |
| G1f | 对账门 | 无变化 |
| G2 | 事实门 | 无变化 |
| G3 | 结构门 | **新增片段校验**：所有相对链接、绝对链接与同页锚点的 `#fragment`，都必须落在目标页面真实渲染出来的标题 id 上 |
| G4 | 双语门 | 无变化 |
| G5 | 构建门 | 无变化 |

G3 的片段校验怎么做到「真」：不手抄 slug 规则，而是调用站点构建时用的同一套工具链。`scripts/slug_ids.mjs` 用站点自己的 frontmatter 解析器与 remark 管线（`remark-parse` + `remark-mdx` + `remark-gfm` + `remarkHeading`）把每个页面编译一遍，取出每个标题的 `id`，于是离线算出来的 id 与渲染产物逐字相同。已对当前构建产物核对：342 个页面全部一致。

这条校验不允许「算不出来就放过」：`node` 缺失或解析失败时，门直接报错。

## 五、分阶段路线

| 阶段 | 目标 | 主要产出 |
|---|---|---|
| S0 | 路线图与基线核对 | 本文件；上游 39 提交的主题清单 |
| S1 | 解决 slug 复刻，把片段校验接进 G3 | `scripts/slug_ids.mjs`；`scripts/freshness_audit.py` 片段校验；十个 `](#)` 空链接改为真实目标 |
| S2 | 对齐聊天呈现与 NSH 桌面工作台 | `concepts/conversation-presentation.mdx`、`desktop-hosts/panel.mdx` 修正 |
| S3 | 补齐插件摄取与外部代理审批 | `capabilities/plugin-package.mdx`、`concepts/approval.mdx`、插件与审批相关页 |
| S4 | 补齐 Windows 遍历与 MCP 目录 | `tools/builtin.mdx`、`architecture/desktop-bridge.mdx`、MCP 相关页 |
| S5 | 客户端面逐个对到专页 | 桌面 / Web / 终端 / CLI / 消息平台 / ACP / A2A 的覆盖审计与补页 |
| S6 | 终验 | `docs/VERIFICATION-2026-12-pass10.md`、九道门与构建门全绿 |

解锁关系：

```
S0 ─▶ S1 ─▶ S2 ─▶ S3 ─▶ S4 ─▶ S5 ─▶ S6
       (门禁能力) (内容基线)
```

S1 必须先落地：没有片段校验，后面每一轮的内容改动都可能在站点里留下「点得动但点不到」的链接。

## 六、本轮不做的事

- **不改 Aleph 代码仓。** 只读上游，不提交、不改分支。
- **不为让门变绿而放宽门。** 片段校验发现问题就改内容；不允许把失效链接写进基线。
- **不新增门禁。** 门数仍是九道。
- **不把手册草稿当成已发货。** 上游设计文档里的能力一律标「规划中」。
- **不引用上游的测量数字当保证。** 引用时写明「上游测得」。
- **不追上游的新提交。** 本轮基线锁定 `386fec4f9`；上游再动，下一轮再说。

## 七、完成状态

| 阶段 | 提交 | 状态 |
|---|---|---|
| S0 | `53c4a4a` | 完成：基线核对（`merge-base --is-ancestor` + reflog）并落盘本路线图 |
| S1 | `dd6bfdb` | 完成：`scripts/slug_ids.mjs` + G3 片段校验；十个 `](#)` 空链接改为真实目标 |
| S2 | `98c580f` | 完成：会话呈现三节改写（分组 / 折行 / 自适应 diff）；Panel 宿主页补桌面工作台、隐藏标题栏与 `aleph.windowTop` |
| S3 | `b668162`、`1e3f09f`、`ef47d15` | 完成：插件 RPC 真值、原生插件宿主、清单适配器注册表、原生宿主审批 |
| S4 | `91cbd35` | 完成：Windows 角色查询与观测证据、MCP 目录读取路径、安装候选发布前校验 |
| S5 | `86ef731` | 完成：渠道适配器与 Protocol v1 客户端分离，新增客户端界面总表 |
| S6 | `031644f` 与本提交 | 完成：更新日志 2026-12-05 条目、终验报告、九道门 + 构建门全绿 |

与上一轮不同，本轮每个阶段提交后都单独跑过九道门，因此各提交自身是门禁全绿的（只有构建门留到最后统一跑）。

## 八、遗留状态与下一轮的入口

### 遗留状态

| 项 | 状态 |
|---|---|
| `scripts/baseline.json` | 十二段全 0，本轮没有抬高任何基线 |
| 门禁变化 | 门数仍是九道。新增 `scripts/slug_ids.mjs`；`scripts/freshness_audit.py` 增加片段校验；`scripts/method_audit.py` 与 `scripts/gate_exempt.py` 加固 |
| 页面数 | zh 171 / en 171，与上一轮相同 |
| 规划中小节 | 12 个（zh 6 / en 6），与上一轮相同 |
| scout 子代理 | 两个因上游 Token Plan 限流（HTTP 429）失败，Windows 遍历与审批 / MCP 目录的查证由主 agent 直接完成，没有留下覆盖缺口 |
| 与路线图的偏差 | S4 原计划改 `tools/builtin.mdx`，实际写进 `architecture/desktop-bridge.mdx`——工具表已列出 `desktop_ax_query_by_role`，批量回执的 `not_started` 与 `delivered_count` 在前一轮已写全 |
| 上游残留 | `interfaces/panel/src/lib.rs` 的 `renderer()` 仍返回遗留的 `"dom"`（pass6 已记）；站点没有断言依赖未合入的上游工作 |

### 下一轮的入口

1. **先核对基线再写路线图**：`git merge-base --is-ancestor <上一轮基线> HEAD` 加 reflog 时间戳。本轮开工时上游已经快进了 39 个提交，快进发生在上一轮干活的中途。
2. **片段校验已进 G3，剩下的是把 slug 复刻的范围与站点构建保持一致**：站点若改了 `source.config.ts` 的 remark 插件或换掉 fumadocs 版本，`scripts/slug_ids.mjs` 要跟着改；改完用 `.next/server/app/**/*.html` 里的标题 id 做一次全量对照。
3. **插件方向仍值得再复核**：`capabilities/plugin-package.mdx` 的八适配器表与原生宿主小节是本轮新写的，上游接下来若继续推进插件摄取（`88dc5cf7d` 的分阶段摄取设计、`3007ac2c3` 之后的设计文档都还没合入实现），这张表会很快过期。
4. **不要把上游测量写成保证**：本轮刻意只写了机制与常量，没有把 Zahir MCP 目录的测量数字搬上站点，后续保持这个口径。
