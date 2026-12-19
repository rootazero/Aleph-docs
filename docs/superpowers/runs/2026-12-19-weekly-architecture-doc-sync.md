# 2026-12-19 一周架构文档校对运行记录

## 范围与基线

- 文档仓库：`/home/zou/data/Worksapce/Aleph-docs`，分支 `docs/2026-12-19-weekly-architecture-doc-sync`，初始 HEAD `5cea7ab90a98ebdcfda23229f4a6a0d465dfc89d`。
- 产品代码基线：`/home/zou/data/Worksapce/Aleph` 的 `a58312a634`，主核对的 7 天提交范围为 `d5331f6a68^1..a58312a634`。
- 修改仅限 Aleph-docs 的中英文 MDX 文档和本次设计/计划/运行记录；未修改 Aleph 产品代码，未提交或推送。

## 已校对主题

1. **会话模式与自动路由**：默认 Auto、五个固定执行模式（chat/work/code/design/research）、新用户轮路由、恢复与后台规则、5 秒上限、失败回退、provider/model 绑定和私有 capability lease。
2. **Capability**：descriptor、provider、owner binding、BackendLease、RunningCapabilityCall 分层；注册身份与精确替换；订阅失效；ModeHost 与 ContextLayerHost 控制面；ThinkLevel 不属于 Capability 激活生命周期。
3. **NSH**：统一当前版本 0.10.0；补本地视图、连接代际和 child ownership 生命周期；纠正 Windows 命名管道生产状态与同账户认证边界。
4. **Core 构建**：区分 `alephcore` 内部模块与独立 workspace crate；记录 `aleph-framing` 的依赖隔离、共享 RPC 非泛型内核的 IR 证据、增量编译和 NSH 开发入口，不把局部指标夸大为整体提速。
5. **思考与上下文**：七档 ThinkLevel 与旧客户端六档兼容；provider/model 目录解析；授权原文视图、选择性折叠、原子版本提交、同运行继续和双通道恢复。
6. **全站交叉校对**：同步快速开始、向导、术语、设计理念、路由、架构概览、Panel 和 1-2-3-4 模型；历史 changelog 与明确标注的删除路径保持原样。

最终内容差异为 46 个 MDX 文件，中文 23 个、英文 23 个，文件集合一一对应；共 629 行新增、297 行删除。

## 验证证据

以下命令均在文档仓库执行并通过：

- `python .superpowers/sdd/2026-12-19-weekly-architecture-doc-sync/verify_task1.py`
- `python .superpowers/sdd/2026-12-19-weekly-architecture-doc-sync/verify_task2.py`
- `python .superpowers/sdd/2026-12-19-weekly-architecture-doc-sync/verify_task3.py`
- `python .superpowers/sdd/2026-12-19-weekly-architecture-doc-sync/verify_task4.py`
- `python .superpowers/sdd/2026-12-19-weekly-architecture-doc-sync/verify_task5.py`
- `python .superpowers/sdd/2026-12-19-weekly-architecture-doc-sync/verify_symbols.py`
- 355 个变更文档内部链接检查：0 个断链。
- 1635 个源码路径引用检查：仅 15 个指向文档明确标注为已删除的历史路径，0 个意外缺失。
- 当前状态旧表述扫描（不含历史 changelog）：0 个命中。
- `git diff --check`：通过。
- `npm run typecheck`：退出码 0。
- `npm run lint`：退出码 0；`scripts/slug_ids.mjs:32` 有一个未使用变量的既有 warning，0 errors，本次未修改该脚本。
- `npm run build`：退出码 0，Next.js 完成静态生成。

环境没有可用的 `pnpm` 命令，初次 `pnpm typecheck/lint/build` 均以 127 失败；随后使用现有 `node_modules` 通过 `npm run` 执行 `package.json` 中相同的 `tsc --noEmit`、`eslint` 和 `next build` 脚本，未安装或更新依赖。日志保存在 `.superpowers/sdd/2026-12-19-weekly-architecture-doc-sync/`。

## 未覆盖项与影响

- 本次是文档与静态站点验收，没有运行 Aleph Rust 测试、真实桌面端、Windows 命名管道或跨平台 UI 测试；文档中的这些行为以指定产品源码和提交为证据，不表示本机重新验证了对应运行时。
- 保留历史版本、已删除模块和旧客户端协议时均明确标为历史或兼容信息，未将旧 changelog 改写成当前状态。
