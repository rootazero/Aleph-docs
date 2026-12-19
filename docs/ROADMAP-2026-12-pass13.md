# Aleph 文档全站知识深化 Roadmap — 2026-12 Pass 13

> 状态：**11 / 11 个执行任务已实施，最终门禁全绿；未提交（用户约定）**
> 执行日期：2026-12-19
> 文档仓库：`/home/zou/data/Worksapce/Aleph-docs`
> 上游源码钉版：`/home/zou/data/Worksapce/Aleph`，`main` @ `4cf7da2956`
> 设计：[2026-12-19-window-deep-dive-doc-polish-design.md](./superpowers/specs/2026-12-19-window-deep-dive-doc-polish-design.md)
> 计划：[2026-12-19-window-deep-dive-doc-polish.md](./superpowers/plans/2026-12-19-window-deep-dive-doc-polish.md)

## 目标

把本窗口确定的首轮深化范围落实为可检索、可维护、双语一致的文档：四个新主页面承载外观、Shell 授权、上下文分层和项目目录作用域；Panel、消息投影、能力 facade 与 exec 审批补齐边界；术语表、首页交叉引用和边界清单形成统一入口。所有结论以指定上游源码为依据，不用旧文档或记忆补空白。

## 范围与非目标

### 已完成范围

1. 外观配置链与 Desktop/TUI 两作用面。
2. `shell.exec` 授权、委托、超时、并发与现有审批链。
3. raw / fold / view / deliverable 四层上下文，以及 pressure、fold、split、rescue。
4. Panel 原子模块、宿主三 tab、fallback、事件进度与发现协议。
5. 消息投影、事件快照与实时恢复。
6. 项目列表、目录作用域、旁路预览与工作区切换。
7. 能力 facade、owned resources、租约、组织/individual 作用域。
8. exec 审批与 Ask / Auto / Full。
9. 六组术语及索引交叉引用。
10. 统一边界与失败模式清单。
11. 全站门禁、双语内容审校、验证报告与后续建议。

### 非目标

- 不修改上游 Aleph 产品源码、协议或运行时行为。
- 不把本窗口扩大成全站所有页面的重写。
- 不补做 GUI、桌面端、TUI、移动端或端到端运行验证。
- 不提交、推送或合并；工作树保留供用户审阅。

## 任务进度

| 任务 | 主要交付 | 验证 | 状态 |
|---|---|---|---|
| 1. 外观配置链 | 新增 `desktop-hosts/appearance`，补齐 TUI、CLI、构建与测试引用 | 22/22 | 已完成 |
| 2. Shell 授权 | 新增 `security/shell-authorization`，补齐 security、routing 等交叉链接 | 44/44 | 已完成 |
| 3. 上下文分层 | 新增 `architecture/context-layers`，连接 overview 与 session-recovery | 52/52 | 已完成 |
| 4. Panel 模块 | 补齐 `desktop-hosts/panel-runtime` 与导航 | 87/87 | 已完成 |
| 5. 消息与事件 | 补齐 `interfaces/panel`、`gateway/methods/events`、`concepts/event-system` | 56/56 | 已完成 |
| 6. 项目目录作用域 | 新增 `concepts/projects`，补齐发现、消息、channel 文档 | 36/36 | 已完成 |
| 7. 能力 facade | 补齐 capability-model、slots-and-replacement、overview | 55/55 | 已完成 |
| 8. exec 审批 | 补齐 `security/exec-approval` 与导航 | 48/48 | 已完成 |
| 9. 术语与索引 | 六组术语、首页四个 deep-dive 入口 | 45/45 | 已完成 |
| 10. 边界清单 | [BOUNDARY-CASES-2026-12-19.md](./BOUNDARY-CASES-2026-12-19.md)，111 条 | 561/561 | 已完成 |
| 11. 全站门禁与报告 | 九道门全绿、逐页审校、ROADMAP 与 VERIFICATION | 见验证报告 | 已完成 |

所有任务检查脚本与日志位于 `.superpowers/sdd/2026-12-19-window-deep-dive-doc-polish/`；该目录保留为本地执行证据。

## 主要变更记录

- 新增 4 个英文主页面及对应中文页面，共 8 个 MDX 文件。
- 更新 35 组英中对应页面/导航文件；Task 11 另补齐 upstream 新增但尚未文档化的 16 个 Gateway 方法与内置工具 `context_status` 的入口说明。
- 修正审校中发现的失效锚点和表述：`chat.history` 处理器路径、事件 emitter 路径、`HistoricalImageStrippingStage`、`snap_past_tool_results` 的真实切口语义，以及绝对/相对链接错误。
- 规划中的 `session.get_snapshot` 只作为规划名出现，不再伪装为已注册 RPC；规划中的 host/resolver 名称不再以已存在代码符号的格式呈现。
- 边界清单按编号回链英文主页面；中文镜像只保留一份事实源，清单本身不被站点反向链接。

## 验收摘要

- G1 锚点、G1b 方法、G1c 符号、G1d 工具、G1e 规划中、G1f 对账：PASS。
- G2 事实、G3 结构、G4 双语、G5 构建：PASS。
- 最终 G5 构建耗时 30.9 秒；完整输出见验证报告所列日志。
- 双语内容审校由执行 Agent 逐页完成，覆盖本任务新增/修改页面；**没有独立人类审校者签核**。G4 的结构一致不能替代语义审校，两者的范围分别记录在验证报告中。

## 已知边界与后续入口

1. **运行时未验证。** 本轮是文档与源码静态核对，没有启动 Aleph 服务、Panel、TUI 或桌面宿主；文档中的 UI 行为和恢复路径不构成实机验收。
2. **独立人工签核未做。** 若发布流程要求独立于执行 Agent 的双语 reviewer，需在合并前安排；当前结论不冒充人类签核。
3. **边界清单需要随源页面再生成。** 新增、删除或改名 `AP/SH/CL/PP/PJ/CP/BD` 条目时，应同步更新清单并运行 Task 10 检查，避免断链或陈旧描述。
4. **上游继续前进时需重新钉版。** 本轮结论只保证对 `4cf7da2956` 成立；后续同步应重跑锚点、方法、符号和工具门，而不是沿用本次 PASS。
5. **既有文档旧债不由本任务背书。** 基线中的历史问题没有被本轮新增失败掩盖；本次没有放宽基线或新增豁免来取得全绿。

详细证据、逐页判定和未覆盖项见 [VERIFICATION-2026-12-pass13.md](./VERIFICATION-2026-12-pass13.md)。
