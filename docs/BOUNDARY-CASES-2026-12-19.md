# 跨子系统边界案例清单（2026-12-19）

> 仓库审阅件：汇总本次文档窗口的边界案例，供代码审查与后续回归定位使用。本文不属于站点导航，站点页面不得链接到此文件。

## 使用说明

- 每条案例保留任务中的原始编号；编号在本文及对应中英文页面中一致。
- “触发条件 / 不变量”和“失败或恢复方式”摘自英文页面的源码锚定表述，避免二次转译改变语义；中文页面含对应条目。
- “对应页面”指向英文权威页；中文页面位于同路径的 `content/docs/zh/` 下。
- 本文只汇总文档结论，没有修改、测试或重新验证 Aleph 运行时代码。

## 外观存储与主题（AP）

| 编号 | 触发条件 / 不变量 | 失败或恢复方式 | 对应页面 |
|---|---|---|---|
| AP-01 | The appearance file does not exist | An empty snapshot at revision 0 is returned; this is not an error | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-02 | The file is over 16 KiB, unparseable, or fails validation | The read fails with a message telling you to restore from backup. Nothing is silently reset to defaults | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-03 | Another window is mid-save | The lock is retried every 10 ms for up to 500 ms, then the write fails with `WouldBlock`: "Appearance is being saved in another window. Retry shortly." | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-04 | The connection dies during a save | The write is re-authorized before locking, while waiting, before reading, and before persisting; any failure returns `PermissionDenied("local connection changed")` | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-05 | A stored axis value is unknown to this build | Only that axis falls back to its default; the rest of the file is preserved | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-06 | Browser storage is unreadable, or its version is unknown | `preserveLegacy` blocks every write-back: edits apply to this session only, and the Panel tells you to restore the data and reopen | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-07 | Linux renderer | `backdropBlurred()` is `false`, so any non-solid translucency renders at alpha `0xE6` | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-08 | Editing TUI preferences over a remote connection — including a remote `localhost` | Refused: the TUI surface needs local Desktop IPC on the same connection generation | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-09 | TUI edits Desktop preferences without a verified local Gateway | Refused with "Desktop settings require a verified local Gateway and Desktop IPC" | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-10 | Only the Desktop IPC handshake succeeded | Not sufficient on its own; the `aleph-server status` and `gateway.identity.get` cross-checks must also pass | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-11 | The Gateway reconnects, or the IPC connection retires | The existing `LocalGatewayProof` stops being current and desktop access is revoked until re-verified | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-12 | `ALEPH_TUI_THEME` and a stored theme both exist | The environment variable wins; whichever fails is logged as a boot warning, and the fallback is `amber` | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-13 | A community theme uses a built-in name | Loading is rejected; the built-in always wins | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-14 | A theme file is over 128 KiB, not UTF-8, or not a regular file | Loading fails and the currently applied theme is left untouched | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-15 | `/config` is given multiple lines or control characters | Multiple lines are treated as ordinary chat input, not a command; control characters are an error | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-16 | More than eight appearance commands are queued in the TUI | The new command is refused with "Appearance commands busy, try again shortly" | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-17 | The host has no `aleph.appearance` handler | The Panel silently uses browser storage instead | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |
| AP-18 | The `pixelCompanion` axis | Always written to browser-local storage, never to `appearance/desktop.json` | [Appearance](../content/docs/en/desktop-hosts/appearance.mdx#boundaries-and-failure-modes) |

## Shell 命令授权（SH）

| 编号 | 触发条件 / 不变量 | 失败或恢复方式 | 对应页面 |
|---|---|---|---|
| SH-01 | No signed launcher on this platform | `PlatformUnavailable`; the request is denied rather than served by an unsigned helper | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-02 | Unsupported OS or architecture | `PlatformUnavailable`; only macos-aarch64, linux-x86_64, windows-x86_64 have a release asset | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-03 | Zero or several matching operator sessions | `NeedsOperator`; no session is guessed | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-04 | The approval card exceeds 8192 bytes or the target is invalid | The operation is refused with `InvalidProof`; it is not offered in truncated form | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-05 | The observation is unknown, pending or ambiguous | Preflight stops at `Unknown` and never issues a second external grant | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-06 | The same release is attempted twice | The second attempt returns `false`; authorization is single-use | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-07 | The wait times out or the connection drops | The attempt is discarded and fresh authorization is required | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-08 | Process, installation or desktop evidence changes while waiting | `revalidate()` returns `EndpointUnverified`; the peer identity stops being usable | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-09 | A role edge outside the allowed set, e.g. Core↔Helper | `EndpointUnverified` | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-10 | The challenge's account, session or connection disagrees with the peer | `InvalidProof`; arbitrary IPC-supplied bytes are never signed | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-11 | On Linux the broker key differs from the key being verified | `InvalidProof`; a key that changes during use reports `Retired` | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-12 | GitHub scopes are empty, more than 32, unsorted, or contain illegal characters | The target is invalid and the request is not constructed | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-13 | `gh auth status` exits 0 with an empty host map or a failed check | Treated as not authorized; the parsed JSON decides, not the exit code | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-14 | The live Shell source does not confirm process creation, or the confirmation expires while waiting for the fence | `CapabilityDenied` and no process is created | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-15 | The child exists but the acknowledgement write fails | The child is not dropped or killed | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-16 | AppContainer setup fails (`AppContainerSetupFailed`) and it is not required | The reason is logged and launch falls back to the restricted-token path, then to the host token with the Job Object still applied | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-17 | `protected_read_paths` is configured on Windows | `require_app_container` is forced on; an AppContainer failure exits 64 with no downgrade | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-18 | A protected metadata directory such as `.git` does not exist yet | An empty stub is created before the deny ACE is stamped, so the sandbox cannot create a fully-writable directory itself | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |
| SH-19 | Reading the Windows sandbox init's exit code | 64 = a required capability was unavailable, 65 = setup/wait failure, 66 = argv parse failure, 67 = every spawn path failed, 78 = not Windows | [Shell authorization](../content/docs/en/security/shell-authorization.mdx#boundaries-and-failure-modes) |

## 上下文分层、折叠与救援（CL）

| 编号 | 触发条件 / 不变量 | 失败或恢复方式 | 对应页面 |
|---|---|---|---|
| CL-01 | A fold is proposed while the policy, branch or generation has changed | `SessionError::FoldChanged`; the projection is reloaded and retried, never patched in place | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-02 | A fold would not shrink the projection (`before <= after`), or its totals drifted | Rejected as `invalid, unauthorized or stale view fold` before any write | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-03 | A fold's producer version no longer matches the registry's implementation version | Rejected; a replaced producer cannot commit new folds | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-04 | Pressure is critical, or the compaction circuit breaker has tripped with splits exhausted | `CompactToFit`; the deterministic floor drops the oldest non-tail messages. A run does not terminate merely because the context filled | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-05 | The LLM compactor is unwired, or its summary still overflows | `truncate_to_fit` still guarantees the list fits, with zero LLM calls | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-06 | A preflight rewrite frees less than 2% of the budget below the flush ratio | The rewrite is discarded and candidates stay pending; the prefix is not invalidated for a rounding error | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-07 | Both rescue slots are spent, or no budget is wired | `mark_rescue_exhausted` marks rescue exhausted and the original error surfaces; rescue does not loop | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-08 | An overflow response still carries tool calls | Fails with `context overflow with unresolved tool calls`; the discarded response is still billed and accounted once | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-09 | The run advanced while the retry projection was being built | `run advanced during model request`; no replacement decision is issued for work in progress | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-10 | A provider returns `length` with zero output and no overflow error | Treated as silent overflow only when the reported prompt tokens meet the budget; otherwise the response is accepted as-is | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-11 | The view is built from a stale revision | The revision is an optimistic read fence, not a grant; hydration re-reads and the projection is rebuilt rather than trusted | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-12 | A tool result is only a fork preview | Rendered as `[Fork preview only. Original unavailable. Do not repeat the action.]`; a preview never becomes an original | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-13 | A session key has no epoch, or the run is private | `SplitError::NotSplittable`; the run stays on the in-session compact-to-fit path | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-14 | The parent log has no open `RunStarted` to inherit | `SplitError::NoOpenRun`, refused before any batch is written | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-15 | A crash lands between the parent close and the routing write | The log says split, routing says parent; `ProjectionReconciler::heal_split_epochs` registers the child at boot before resume | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-16 | The split's fresh tail would begin on an orphaned tool result | The boundary snaps forward, keeping more verbatim; a snap never increases what is compacted | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-17 | A deterministic truncation produced no summary | No fold is recorded; `AutoDeterministic` is never recorded because there is no summary artifact to address | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |
| CL-18 | A fold was written before the registry existed, or its strategy word is unknown | A `Legacy` fold with zeroed token accounting keeps the span addressable, with provenance unknown | [Context layers](../content/docs/en/architecture/context-layers.mdx#boundaries-and-failure-modes) |

## 桌面 Provider 面板（PP）

| 编号 | 触发条件 / 不变量 | 失败或恢复方式 | 对应页面 |
|---|---|---|---|
| PP-01 | A progress frame names another session or run, or its `seq` is not newer | Dropped by `interfaces/panel/modules/chat/contextProgress.ts::acceptContextProgress`; the previous state is kept | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-02 | A non-committed frame carries a `version`, or a committed one does not | Dropped by `interfaces/panel/modules/chat/contextProgress.ts::readProgress`; recovery reads accept only committed frames | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-03 | Two receipts claim the same `version` with different request ids | `reduceContextProgress` keeps the prior frame, so interleaved requests cannot tear one receipt | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-04 | The run already ended and a queued/running frame arrives late | Ignored; `endContextProgress` has sealed the run | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-05 | The run is interrupted or the session is being recovered | `interruptContextProgress` clears the active frame to null; no Committed receipt is fabricated | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-06 | The history read returns no progress for a receipt already shown | The request id is added to `revokedRequests` and the withdrawn usage and continuation flag are discarded | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-07 | Frames are duplicated or reordered | A `seq` at or below the last seen one is ignored; there is no replay buffer to re-sort from | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-08 | A window update carries an empty `omitted` list | The previous omission notice is cleared, without inventing a fold receipt | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-09 | The gauge has no usable window (`window <= 0`, or a non-finite number) | `vialState` reports `unknown`: dashed outline, no liquid, and never a `NaN%` label | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-10 | Usage passes the window | The level is not capped at 1; the vial draws `overflow` and reads `>100%` | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-11 | The Gateway's retained event buffer overflows | `InMemoryEventStream::snapshot` counts the loss in `EventSnapshot.dropped`; the Panel does not consume that snapshot, so a gap shows up as a reconnect and history re-read, not as a fabricated receipt | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-12 | The client wants a snapshot of what it missed | There is no snapshot subscription: recovery is `chat.history` plus a live subscription, and the Protocol v1 `system.hello` contract offers live events and chat transcript features for exactly that. See [Replay and Snapshots](../gateway/methods/events#replay-and-snapshots) | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-13 | Local Desktop IPC | Enabled on Unix and Windows by `aleph_client::local_ipc::AVAILABLE` (`shared/client/src/local_ipc.rs`); the Gateway still requires explicit `--desktop-ipc`. Windows uses named pipes with same-account authentication, while Remote WebSocket remains the cross-machine option | [Provider panel](../content/docs/en/interfaces/panel.mdx#boundaries-and-failure-modes) |
| PP-14 | Community module descriptor unavailable | The tab remains a placeholder; see [Plugin UI](./plugin-ui) for the distribution and authorization boundaries | [Provider panel](../content/docs/en/desktop-hosts/panel-runtime.mdx#boundaries-and-failure-modes) |
| PP-15 | A tool result has escaped the current prompt window | `src/context/compact/event_snap.rs::snap_past_tool_results` replaces the persisted stale tool result with a hash plus text preview inside its open run, and increments `session.snapshot_count` | [Provider panel](../content/docs/en/concepts/event-system.mdx#boundaries-and-failure-modes) |
| PP-16 | A session split occurs | `session_split` deliberately does not call `snap_out_of_open_run`; the new session re-reads the pinned summary as active evidence | [Provider panel](../content/docs/en/concepts/event-system.mdx#boundaries-and-failure-modes) |
| PP-17 | An event emitter fails to publish | `src/emitter/mod.rs` logs a warning and returns an `EmitterResult` with failures; permissions and the run are unchanged | [Provider panel](../content/docs/en/concepts/event-system.mdx#boundaries-and-failure-modes) |
| PP-18 | An event is outside the subscriber's `TrustedEventScope` | `src/capability/events.rs::ScopedEventSubscription::recv` filters it out before delivery | [Provider panel](../content/docs/en/concepts/event-system.mdx#boundaries-and-failure-modes) |
| PP-19 | The session runs with `ContextMode::Off` | `recover` returns no receipt, so the vial shows no compaction state | [Provider panel](../content/docs/en/desktop-hosts/panel-runtime.mdx#boundaries-and-failure-modes) |
| PP-20 | The event stream is closed | Publishing returns `EventError::Closed` and receivers are woken; the Panel falls back to its reconnect path | [Provider panel](../content/docs/en/desktop-hosts/panel-runtime.mdx#boundaries-and-failure-modes) |

## 项目目录作用域（PJ）

| 编号 | 触发条件 / 不变量 | 失败或恢复方式 | 对应页面 |
|---|---|---|---|
| PJ-01 | The session has no directory binding | `DirectoryBinding::into_run` returns `None`; the run is unscoped and works in the agent's own workspace | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-02 | Stored binding has revision 0, a relative `project_root`, or a `cwd` outside its root | `DirectoryBinding::from_custom` reports `invalid session directory` instead of using the record | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-03 | The model requests a switch whose path is not the exact absolute path in the current user request | Refused by `src/tools/directory_transition.rs::switch`; the remedy is quoting the path or choosing it with `/cwd` | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-04 | A switch is batched with other tool calls | `isolate` runs it alone; if the switch does not complete, the remaining calls are not run | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-05 | The session is a room, a team session, unattended, or a side question | `switch_with_approval` refuses; the RPC handler answers room and non-personal sessions as not found | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-06 | Approval was given, but the revision changed, the turn was cancelled, or the window expired | The second validation fails with "Directory switch cancelled, expired or changed" and nothing is committed | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-07 | `expected_revision` does not match the stored revision | `error: "conflict"`; `commit_directory` loses the compare-and-swap rather than overwriting a newer choice | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-08 | The target directory does not exist | `not_found` plus a `confirmation` token and suggestions; creation happens only through an explicit `create`, and a bad result becomes `created_but_not_selected` | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-09 | The caller is not loopback and the parent is outside the browsable roots, or a deny rule matches | `candidate` rejects the path, and `checked_selection` reports `permission_denied` | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-10 | A run is resumed after an interrupted switch | `verify_directory_handoff` fails the resume and asks for the directory to be verified with `/cwd` | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-11 | A `RunStarted` has no `DIRECTORY_KEY` in its identity | The submission directory was not recorded, so the resume is refused and the message must be submitted again | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-12 | A resume carries only the legacy `project_root` | The run resumes unscoped; it does not reconstruct a binding from the legacy field | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-13 | The directory changes after a run was submitted | Scoped tools still see the submission-time binding captured in `WorkspaceEvidence`, not the new directory | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |
| PJ-14 | A member is removed from a room | `publish_changed` sets `affected_user` for that one mutation so the removed user is notified; other mutations pass `None` | [Project scope](../content/docs/en/concepts/projects.mdx#boundaries-and-failure-modes) |

## 能力发现与槽位替换（CP）

| 编号 | 触发条件 / 不变量 | 失败或恢复方式 | 对应页面 |
|---|---|---|---|
| CP-01 | A slot id is not a grant | `SlotId` / `ContractVersion` in `crates/aleph-slot-api/src/slot.rs` are correlation newtypes; being expressible by any plugin is not an authorization. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-02 | The Hook@1 gate runs before the implementation | `validate_hook_request` rejects version, event-tag and envelope mismatches before `Hook::execute`; the legacy 24-variant `HookEvent` is not the Hook@1 wire tag, and the new contract is not the production hook dispatcher. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-03 | One callable source, one owner source | `ZahirFacade` keeps no second descriptor or handler map: discovery results, descriptors and snapshots describe state, they do not duplicate it. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-04 | Resolve mints a lease, and use re-validates it | A held `BackendLease` is valid only while `owner`, `owner_generation` and provider generation still match; `validate_lease` fails closed otherwise. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-05 | Replacement invalidates; it never extends | After an owner bump, revoke, dispose or provider restart, previously minted leases fail with `StaleOwner` / `StaleProvider`. There is no grace path that lets a pre-replacement lease keep calling. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-06 | Notifications are not recovery | The 256-slot broadcast can drop events under lag; subscribers resync from a snapshot on `Invalidated` and keep their committed cursor instead of replaying from zero. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-07 | User-facing slot configuration is still planned | `SlotResolver`, `SlotPlan`, the `[slots."<slot-id>"]` section and the `slots` branch of `config::live_apply` do not exist; today's `register` / `replace` / `unregister` callers are internal registration paths. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-08 | A stale handle cannot delete a newer entry | Exact registration handles, provider generations and owner tokens fence the ABA case where an old implementation tries to unregister or overwrite a newer revision. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-09 | An unavailable dependency is a refusal, not a disappearance | `DependencyUnavailable` keeps the capability listed and returns the dependency's `ProviderState`, so the model can see why and retry later. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-10 | Discovery output is descriptive | A scanned skill directory, an MCP server entry or a marketplace record becomes callable only after registration and resolve produce a lease. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-11 | Configured is not running | Editing a channel or MCP backend in configuration changes the declared state; the running backend still obeys the same registry revision and lease generation discipline. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |
| CP-12 | Revoke and dispose are irreversible | Ownership removal clears effect claims and adds the id or scope to an irreversible set; there is no undo that resurrects old leases. | [Capability slots](../content/docs/en/capabilities/slots-and-replacement.mdx#boundaries-and-failure-modes) |

## 增量构建与产物边界（BD）

| 编号 | 触发条件 / 不变量 | 失败或恢复方式 | 对应页面 |
|---|---|---|---|
| BD-01 | Incremental compilation is dev-only | `Cargo.toml::[profile.dev]` sets `incremental = true`; the release profile does not opt in and uses `strip = true`. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-02 | A first or clean build is still a full build | With no prior `target/` state there is nothing to reuse. This page describes reuse mechanics and makes no promise that build time necessarily drops by any amount. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-03 | Cache invalidation means recompilation, not staleness | Changing the toolchain, feature flags, profile settings, or a dependency rebuilds the affected units; cached artifacts are never a source of correctness that overrides the current sources. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-04 | Incremental state costs disk | `target/debug/incremental` grows with repeated builds, and deleting `target/` removes both artifacts and the reuse state, so the next build is full again. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-05 | Line tables are not full debug info | `debug = "line-tables-only"` keeps backtrace function names and line numbers but drops debugger local-variable inspection; `Cargo.toml::[profile.dev.package."*"]` sets `debug = 0` for dependencies. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-06 | Release binaries are stripped | `Cargo.toml::[profile.release]` sets `strip = true`; do not expect a release binary to carry the symbols a dev binary has. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-07 | Test binaries multiply artifact size | Each integration-test binary statically links the core library, which is why debug-info policy matters more than any single binary's size. Test targets with `required-features` are skipped without the feature rather than failing to compile. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-08 | The NSH config is a patch mirror, not a cache config | `desktop/nsh-shell/.cargo/config.toml` only carries `[patch.crates-io]` entries for the generated `.nsh/rust` workspace; keep those patches in sync with the root manifest and expect no incremental or cache setting from it. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-09 | Framing has a recommended cap, endpoints enforce their own | `crates/aleph-framing/src/lib.rs::DEFAULT_MAX_PAYLOAD_BYTES` is 8,388,608 bytes excluding the 4-byte header; each endpoint applies its own limit, so the constant is not a promise that every peer accepts 8 MiB. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |
| BD-10 | Framing fails closed on malformed streams | `decode_header` validates the declared length before the body is read or allocated; `split_frame` returns `Ok(None)` when more bytes are needed and `Err` (`Empty`, `Oversize`, `InvalidUtf8`) ends framing for that stream. | [Build artifacts](../content/docs/en/development/building.mdx#boundaries-and-failure-modes) |

## 覆盖统计

- 共 111 条：AP 18、SH 19、CL 18、PP 20、PJ 14、CP 12、BD 10。
- 交叉页面（如 `concepts/event-system.mdx`、`gateway/methods/events.mdx`、`development/testing.mdx`）保留相同编号；本文以承载完整定义的主页面为准。
