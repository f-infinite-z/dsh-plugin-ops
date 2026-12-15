# Changelog

All notable changes are tracked here.

## 0.21.5 — 2026-12-15

### dsh 0.3.0-rc.2 adaptation: the 0.3.0 rc line, retired and migrated bundles

- **The known-release table learns `0.2.3-alpha.4`, `0.3.0-alpha.1`,
  `0.3.0-rc.1`, and `0.3.0-rc.2`.** The npm `alpha` channel carried
  `0.2.3-alpha.4` (2026-12-05) and `0.3.0-alpha.1` (2026-12-11), then `next`
  and `latest` moved to `0.3.0-rc.2` (2026-12-14; rc.1 on 2026-12-12).
  `check --freshness` reports fresh again and `preview`, the compatibility
  matrix, and rule 8 judge rc.2.
- **`0.2.3-alpha.4` advances the runtime line without changing boot
  semantics.** Cordis 4.2.0-alpha.3 / Loader 1.2.0-alpha.3 / Include
  1.2.0-alpha.3 / schemastery 3.20.0-alpha.3, failure stacks written before
  the fail-loud summary line, dsh-base's session row swapped to
  `dsh-session-store` plus `session-data-persisted`, client-module `provides`
  registration, and new optional bundles. The verified boot, plugin-manager,
  requirement, and retired-bundle sources are unchanged from alpha.3.
- **`0.3.0-alpha.1` opens the 0.3.0 line.** The Web composition mounts the
  DeepSeek chat import row itself, retiring `@deepseek-ai/dsh-deepseek-chat-import`;
  the shipped templates add `sdk-preset`; dsh-base adds
  `working-directory-context` and drops declarative agent config from
  `dsh-agent-loop`; `dsh-client-ui-environment` becomes
  `dsh-client-ui-exec-host`; host-authentication-token adds browser login
  management and logout providers.
- **`0.3.0-rc.1` closes the line on stable runtimes.** Cordis 4.2.0 / Loader
  1.2.0 / Include 1.2.0 / schemastery 3.20.0, and the experimental
  `@deepseek-ai/dsh-client-ui-rewind` is removed outright (not a
  RETIRED_BUNDLES entry: a profile that still selects it fails to load, which
  the scan reports as an unresolvable bundle).
- **`0.3.0-rc.2` retires Computer Use through a startup migration.** app-boot's
  `migrateCuaBundle` removes `@deepseek-ai/dsh-cua-bundle` from a profile's
  bundles and dependencies and writes the built-in `ui-cua` setting (plus the
  cua rows for a custom profile without the Web composition) while loading it;
  the shipped templates gain `cua-mcp` and `dsh-web-app` ships `cua.patch.yml`.
  `RETIRED_BUNDLES` itself is unchanged from rc.1.
- **dsh-plugin-ops answers in kind.** The retired table gains
  `@deepseek-ai/dsh-deepseek-chat-import` (`0.3.0-alpha.1`), and a new
  `MIGRATED_BUNDLE_VERSIONS` table records `@deepseek-ai/dsh-cua-bundle`
  (`0.3.0-rc.2`); `retiredBundleVersion` and `isRetiredBundle` resolve both, so
  a leftover selection is reported at info as self-healing on the next start
  instead of blocking the gate, and `preview` marks it retired at the target.
  The official contract snapshot now matches the rc.2 `RETIRED_BUNDLES` set
  (schedule, agent-team profile, personalized recommendations, DeepSeek chat
  import). The static pre-boot checks keep their 0.2.1-alpha.4+ judgment and
  the Node.js floor (`^24.22.3 || >=26.13.1`, unchanged through rc.2).
- **Runtime contracts kept compatible.** The `/dsh-ops` route, the auth guard
  (official `webserver/authorize` channel), `tools.register`, the plugin-manager
  methods used by adapt, and the client slots contracts are unchanged in
  0.3.0-rc.2, so the bundle required no runtime change. The `verify` V11
  platform note is verified against the rc.2 sources, and the author-side
  requirement check still covers all known boundaries.
- **Verification:** typecheck passes; core 329 + bundle 50 + cli 40 (1
  POSIX-only test skipped) = 419 tests; build succeeds; `selftest` 6/6;
  `check --freshness` (npmmirror) reports `covers <= 0.3.0-rc.2; registry
  newest 0.3.0-rc.2` fresh. The global dsh was upgraded to `0.3.0-rc.2` on
  Node.js 24.22.3, and an isolated web profile booted with the adapted bundle:
  the entry URL issued a cookie, `/dsh-ops/api/info` answered 401 without it
  and 200 with `opsVersion: 0.21.5` after the token exchange, and the scan and
  sandbox routes answered. On the real web profile `preview` now targets
  rc.2 and flags the two third-party plugins whose ranges stop before 0.3.0
  (`dsh-lsp-actions@0.5.12`, `dsh-mcp-connector@0.2.75`) before the next boot.

## 0.21.4 — 2026-12-01

### dsh 0.2.3-alpha.3 adaptation: alpha.2 completion, bundle-row binding, official catalogs

- **The known-release table learns `0.2.3-alpha.3`.** The npm `alpha` channel
  moved to it on 2026-11-28 while `latest`/`next` stay at `0.2.2-rc.5`;
  `check --freshness` reports fresh again and `preview`, the compatibility
  matrix, and rule 8 judge alpha.3.
- **alpha.3 completes the alpha.2 line rather than changing boot semantics.**
  The packed tarball now carries the generated `v0.2.3-alpha.2` upgrade
  guides, the runtime line moves to Cordis 4.2.0-alpha.2 / Loader
  1.2.0-alpha.2 / Include 1.2.0-alpha.2 / schemastery 3.20.0-alpha.2, and the
  CLI fixes the config-dump argument checks and returns `{ mode: 'exit' }`
  instead of calling `process.exit` after `--version`/`--help` usage errors.
- **Bundle-inserted rows now load their bundle's package.** `app-boot` builds
  a `bundlePlugins` table: the first bundle layer that inserts a row for a
  package and declares it as its own dependency owns that package's rows, and
  a later bundle that reaches a different copy warns at startup. The rows
  still resolve (or fail) exactly as rule 5 judges them, so the severity
  contract is unchanged; the rule's narrative now cites the alpha.3 binding.
- **`plugin-manager` adds plugin-reference installs and update build
  approvals.** `installPluginReference` resolves `name@version`-style
  references, `updateBundle` accepts optional `approvedBuilds` (saved before
  the old version is removed), `unsupported-platform` errors carry the
  supported platform list, and `listBundles` reads a single name without
  walking the whole inventory. All additions are optional fields or new
  methods, so the adapted-install path keeps working against older managers.
- **Official bundle lists grow without retiring anything.** The optional list
  adds `@deepseek-ai/dsh-office-frame-forwarding-bundle`,
  `@deepseek-ai/dsh-read-aloud-bundle`, and
  `@deepseek-ai/dsh-client-ui-connectors`; a new `CONNECTOR_BUNDLES` catalog
  lists the seven connector bundles (Feishu, WeCom, DingTalk, Tencent
  Meeting, Notion, Tencent Docs, Linear), and `DESKTOP_ONLY_BUNDLES` marks the
  Office frame-forwarding cards. `RETIRED_BUNDLES` (schedule, agent-team
  profile, personalized recommendations), the shipped profile templates, and
  `dsh-base`/`dsh-home-paths`/`dsh-launch-environment` are unchanged.
- **Verification:** typecheck passes; core, bundle, and cli suites pass; build
  succeeds; `selftest` 6/6; `check --freshness` reports
  `covers <= 0.2.3-alpha.3` fresh. The global dsh is upgraded to
  `0.2.3-alpha.3` on Node.js 24.22.3 and the real web profile boots with the
  adapted bundle; `preview --profile web` targets alpha.3 with no plugin
  skipped.

## 0.21.3 — 2026-11-25

### dsh 0.2.3-alpha.1 / alpha.2 adaptation: runtime-auth channel, Node floor, retired set

- **The known-release table learns `0.2.3-alpha.1` and `0.2.3-alpha.2`.**
  alpha.1 opens the next alpha line: the Web composition mounts personalized
  recommendations itself (the bundle retires), dsh-base adds the deepseek-auth,
  cli-account, and upstream-skills rows and drops tool-working-directory, the
  Web server moves browser authentication to `webserver/authorize` plus
  per-route `auth` (host-authentication-token owns the launch token and
  cookies; the public `connection.requestRejection` is gone), Include's
  `applyEntryPatches` returns `{ data }` while `parseEntryYaml` replaces the
  raw js-yaml dialect, the Loader reports invalid entry options through the
  startup audit, the plugin manager throws typed `PluginManagerError` codes,
  and dsh-home-paths adds the category resolver `dshPath`. alpha.2 raises
  Node.js to `^24.22.3 || >=26.13.1` (the bundled-undici security floor;
  earlier 24.x and 26.x releases are unsupported) and moves the runtime line
  to Cordis 4.2.0-alpha.1 / Loader 1.2.0-alpha.1 / Include 1.2.0-alpha.1 /
  schemastery 3.20.0-alpha.1; the verified boot, plugin-manager,
  requirement, and retired sources are byte-identical to alpha.1.
  `check --freshness` reports fresh again, and `preview`, the compatibility
  matrix, and rule 8 judge alpha.2.
- **The panel route uses the official authorize channel.** dsh 0.2.3-alpha.1
  removed `connection.requestRejection`, so `/dsh-ops` registers with
  `auth: 'required'` (ignored by older Web servers) and, when the connection
  service no longer exposes the old method, treats the Web server's own
  admission as the gate; trees without a connection service stay fail-closed
  403. The bundle's Cordis peer now admits the 4.2.0-alpha.1 line
  (`^4.0.0 || >=4.2.0-alpha.1 <5.0.0`).
- **The retired set gains personalized recommendations.** The official alpha.1
  `RETIRED_BUNDLES` adds `@deepseek-ai/dsh-personalized-recommendations`; the
  per-bundle table maps it to `0.2.3-alpha.1`, a profile that still lists it
  reports info (self-healing) from that release on and fatal before it, and
  the contract snapshot now cites the alpha.2 set.
- **`check` reports the Node.js floor the installed dsh declares.** A new
  `environment` block compares the running Node.js with the dsh release's own
  `engines.node` (tracked from `0.2.3-alpha.2` on), so a Node 24.22.1 machine
  sees the 24.22.3 requirement before the launcher refuses to start; unknown
  dsh versions or releases before the floor report nothing.
- **Verification:** typecheck passes; core, bundle, and cli suites pass;
  build succeeds; `selftest` 6/6; `check --freshness` reports
  `covers <= 0.2.3-alpha.2` fresh. The local web profile still boots the
  released dsh 0.2.2-rc.5 line; the alpha.2 in-place smoke is deferred until
  the machine's Node.js is at or above 24.22.3.

## 0.21.2 — 2026-11-21

### dsh 0.2.2-rc.4 / rc.5 adaptation: known-release table

- **The known-release table learns `0.2.2-rc.4` and `0.2.2-rc.5`.** rc.4 is a
  version-only republish: the `@deepseek-ai/dsh` sources and lib files are
  byte-identical to rc.3, and every checked runtime subpackage (`app-boot`,
  `base`, `plugin-manager`, `official-bundles`, `launch-environment`,
  `home-paths`) changes only its manifest version; the release documents the
  DeepSeek `CONTENT_REFUSED` refusal code. rc.5 stops pinning
  `web.searchProvider` in `dsh-base`; `dsh-web` now prefers the legacy
  Messages search (`deepseek-official`) on DeepSeek model routes and the
  DeepSeek Search API elsewhere. Boot, plugin-manager, dsh-requirement,
  startup-diagnostic, and retired-bundle semantics are unchanged from rc.3,
  so no rule branch changes. `check --freshness` reports fresh again, and
  `preview`, the compatibility matrix, and rule 8 judge rc.5.
- **Freshness, contract, and compatibility tests re-anchored to rc.5.** The
  freshness cases cover rc.4 and rc.5, the retired-set snapshot matches the
  official rc.5 `RETIRED_BUNDLES` (schedule and agent-team-profile, unchanged),
  and the requirement-rule test exercises rc.5. `verify`'s platform comment
  now cites the rc.5 sources.
- **Verification:** typecheck passes; core 308 + bundle 49 + cli 37 (1
  POSIX-only test skipped) = 394 tests; build succeeds; `selftest` 6/6;
  `check --freshness` reports `covers <= 0.2.2-rc.5; registry newest
  0.2.2-rc.5 — fresh`.

## 0.21.1 — 2026-11-14

### Author checks, official install verification, retired-set contract (dsh 0.2.2-rc.3)

- **`verify` gains V11: bundle metadata.** A malformed `dsh.bundle.platforms`
  (non-array, empty, or non-string values) and any unsupported platform value
  are errors on every release; `wsl` is accepted from `0.2.2-rc.2` on and warns
  for the older releases it would break. A non-boolean
  `dsh.bundle.listedByDefault` warns: rc.2+ reports it as a metadata
  diagnostic, earlier releases fail to list the bundle.
- **Adapted installs carry the official `expected` verification.** When the
  panel installs through the official plugin-manager service and the spec is
  pinned (or the diagnosis already names the version), the call passes
  `expected: { name, version }`; dsh 0.2.2-rc.2+ then rolls back a run that
  lands another package or version instead of installing a surprise, while
  older managers ignore the unknown option. CLI adapt and the sandbox still
  drive the official CLI, which exposes no expected option.
- **Retired-set contract test.** A snapshot of the official rc.3
  `RETIRED_BUNDLES` (schedule, agent-team-profile) fails the suite when the
  implementation or the official set drifts apart, so the next retirement
  cannot be missed silently.
- **In-place rc.3 smoke.** The global dsh was upgraded to `0.2.2-rc.3`; an
  isolated home and the real web profile both booted (25s/30s alive,
  `/dsh-ops/api/info` 401), `preview` targets rc.3 with no plugin skipped, and
  `check --freshness` reports fresh.

## 0.20.10 — 2026-11-14

### dsh 0.2.2-rc.3 adaptation: known-release table + retired bundle

- **The known-release table learns `0.2.2-rc.2` and `0.2.2-rc.3`.** rc.2 is
  the next release on the merged line: the launcher accepts `wsl` in
  `dsh.bundle.platforms`, the plugin manager gains `expected` install
  verification and Git updates (`updatable: boolean` becomes
  `update?: 'registry' | 'git'`), and the official bundle set retires
  `dsh-experimental-agent-team-profile`; rc.3 adds the DeepSeek chat-import
  bundle and CI fixes. `check --freshness` reports fresh again, and
  `preview`, the compatibility matrix, and rule 8 judge the newest release.
- **Retired bundles carry per-bundle boundaries.**
  `RETIRED_BUNDLE_VERSIONS` maps each retired bundle to the first release
  that drops it (`schedule` since `0.2.1-alpha.1`, `agent-team-profile`
  since `0.2.2-rc.2`), and `retiredBundleVersion` exposes the boundary the
  `--version-view all` note renders. A profile that still lists the
  agent-team profile reports `info` (self-healing) from rc.2 on and stays
  fatal before it.
- **The static pre-boot checks keep their 0.2.1-alpha.4+ semantics.** Boot,
  `engines.dsh`-first requirements, and the startup-diagnostic layout are
  unchanged across rc.1 → rc.3 (verified file-by-file on `app-boot`,
  `package-manifest`, `launch-environment`, and the startup log writer).
  The bundle's existing host calls remain compatible:
  `tools.register(definition, options?)`, `pluginManager` (`installBundle` /
  `removeBundle` / `setVersionExemption` / `listVersionExemptions`),
  `webServer.register`, `connection.requestRejection`, `ctx.llm`, and the
  client `slots` surface. The plugin manager's new `expected` install
  verification and `update: 'registry' | 'git'` field are not read by
  dsh-ops, so no source change is needed.
- **Regression coverage pins the newest release.** The engines.dsh-first
  requirement rules and the freshness target are tested against
  `0.2.2-rc.3`; the per-bundle retirement boundary is tested for the
  agent-team profile.

## 0.20.9 — 2026-11-08

### dsh 0.2.2-rc.1 adaptation: known-release table

- **The known-release table learns `0.2.2-alpha.3` and `0.2.2-rc.1`.**
  alpha.3 is the alpha line's patch release (UI and session-view fixes);
  rc.1 opens the 0.2.2 release-candidate line with the largest runtime
  change since 0.2.1-alpha.4: Cordis 4.1.0 / Loader 1.1.0 / Include 1.1.0,
  a Node.js 24.9+ floor, step-conditional tools and the native/PTC
  execution split, asynchronous Session Projection registration, and the
  official bundle list moving to `@deepseek-ai/dsh-official-bundles`.
  `check --freshness` reports fresh again, and `preview`, the compatibility
  matrix, and rule 8 judge the newest release.
- **The static pre-boot checks keep their 0.2.1-alpha.4+ semantics.** The
  launcher still reads a plugin's own `engines.dsh` range first (falling
  back to `@deepseek-ai/dsh*` peers), still skips incompatible bundles, and
  still writes `startup-<timestamp>-<uuid>.log` in the same inspected
  layout; the desktop crash report keeps its `crash-<time>-<source>.log`
  header fields (rc.1 only appends an operation-history section). Rule 8,
  `preview`, and the startup attribution need no source change beyond the
  table.
- **The bundle keeps its existing host calls.** `tools.register(definition,
  options?)`, `pluginManager` (`installBundle` / `removeBundle` /
  `setVersionExemption` / `listVersionExemptions`), `webServer.register`,
  `connection.requestRejection`, `ctx.llm`, and the client `slots` surface
  all remain compatible with rc.1; the new `updateBundle` / `listVersions`
  and the `resolve` / `executable` activation APIs are not adopted in this
  release. Cordis 4.1.0 still satisfies the bundle's `^4.0.0` peer.
- **dsh 0.2.2 requires Node.js 24.9+ for its own runtime.** The dsh-ops CLI
  keeps its `^22.19.0 || >=24.0.0` engine range; only the dsh process it
  launches (gate, sandbox, verify, adapt) needs the newer runtime.
- **Regression coverage pins the newest release.** The engines.dsh-first
  requirement rules and the freshness target are tested against
  `0.2.2-alpha.3` and `0.2.2-rc.1`, so a future table change cannot
  silently regress the 0.2.2 line.

## 0.20.8 — 2026-11-01

### dsh 0.2.2-alpha.2 adaptation: known-release table (alpha line)

- **The known-release table learns `0.2.2-alpha.2`.** The release starts a new
  alpha line with plugin-runtime API changes (tool activation/execution split,
  session projections, Cordis Timer/Fiber); the boot, plugin-manager, and
  dsh-requirement semantics remain those of 0.2.1-alpha.4+. `check --freshness`
  reports fresh again, and `preview`, the compatibility matrix, and rule 8 judge
  the newest release.
- **Alpha-line scope.** This is a compatibility declaration, not a stability
  claim. The bundle's existing `tools.register` and `pluginManager` calls and
  its Cordis `ctx.effect` / `ctx.inject` usage remain compatible with 0.2.2 and
  are smoke-tested against the alpha build. The new tool-activation APIs
  (`register(definition, { when })`, `resolve` / `executable`) are intentionally
  not adopted in this release.
- **Regression coverage pins the 0.2.2-alpha.2 behavior.** The engines.dsh-first
  requirement rules and freshness target are tested against `0.2.2-alpha.2`, so
  a future table change cannot silently regress the newest release.
- **dsh 0.2.2 requires Node.js 24.9+ for its own runtime.** The dsh-ops CLI
  keeps its `^22.19.0 || >=24.0.0` engine range; only the adaptation smoke
  environment needs the newer runtime.

## 0.20.7 — 2026-11-01

### dsh 0.2.1-rc.5 adaptation: known-release table

- **The known-release table learns `0.2.1-rc.5`.** rc.5 refines how thinking
  content is displayed in conversations; the boot, plugin-manager, and
  requirement sources are unchanged from rc.4. `check --freshness` reports
  fresh again, and `preview`, the compatibility matrix, and rule 8 judge the
  newest release.
- **Regression coverage pins the rc.5 behavior.** The engines.dsh-first
  requirement rules and freshness target are tested against `0.2.1-rc.5`, so
  a future table change cannot silently regress the newest release.
- **The alpha-only `0.2.2-alpha.2` line is not covered by this table
  update.** It carries plugin-runtime API changes (tools/session/Cordis) and
  remains a separate adaptation task; `check --freshness` still reports the
  newest registry release across all channels, so an alpha tag can surface
  as stale while that work is pending.

## 0.20.6 — 2026-10-27

### dsh 0.2.1-rc.4 adaptation: known-release table

- **The known-release table learns `0.2.1-rc.4`.** Compared `rc.3` to
  `rc.4` file-by-file on the packages that carry boot and
  plugin-compatibility semantics (`dsh`, `dsh-app-boot`,
  `dsh-plugin-manager`, `dsh-base`), plus the shared requirement and launch
  dependencies (`dsh-package-manifest`, `dsh-launch-environment`,
  `dsh-headless`), the sources are byte-identical: rc.4 republishes the rc
  line with version bumps only. `check --freshness` reports fresh again, and
  `preview`, the compatibility matrix, and rule 8 judge the newest release.
- **Regression coverage pins the rc.4 behavior.** The engines.dsh-first
  requirement rules and freshness target are tested against `0.2.1-rc.4`, so
  a future table change cannot silently regress the newest release.

## 0.20.5 — 2026-10-23

### Sandbox install: bounded waits, stalled detection, and the real output

- **A killed or stalled install no longer surfaces as `exit 1`.** One attempt
  is bounded to 5 minutes by default (`timeoutMs`, up to 15 minutes), and a
  watchdog declares the attempt stalled when no output arrives for 2 minutes
  (`idleTimeoutMs`, configurable). The step names the bound that fired, how
  long it ran, and how many log lines were collected ("stopped after 120s
  without output (idle bound 120s); the log stopped at line 0") instead of
  masquerading as a package-manager failure. A kill resolves with a null
  exit code, and the failure classification separates "dependency
  resolution stalled (no output)" from "dependency resolution timed out".
- **The captured pnpm output is attached to failures.** The install pipes
  the official CLI, whose pnpm child inherits stdout/stderr; the output is
  streamed into the sandbox log while the command runs and the full capture
  (bounded at 32 KB, both ends kept) is added as an `output` step. The
  plugin manager's own `pnpm.log` is attached as a second step when present
  — in CLI mode it holds only the diagnostic line, so it complements the
  capture rather than replacing it.
- **The retry shares one total budget.** A timeout or stall is retried once
  with the registry metadata already cached, but the retry may only use what
  is left of `2 × timeoutMs` (capped at 30 minutes): the worst case is a
  10-minute tool call by default, and a stall (2 minutes) leaves most of
  that budget for the retry instead of piling a second full timeout on top.
- **`dsh_ops_sandbox_install` gains the speed controls** — `idleTimeoutMs`,
  a per-call `registry`, and opt-in pnpm flags `fetchTimeoutMs`,
  `fetchRetries`, `networkConcurrency`, `preferOffline` (nothing is sent
  unless asked). The fetch flags make a dead network fail fast; the registry
  override points one install at a mirror. The HTTP
  `/api/sandbox/install` route accepts the same fields. Uninstall and repair
  removals keep their own bounded window.

### dsh 0.2.1-rc.3 adaptation: known-release table

- **The known-release table learns `0.2.1-rc.3`.** Compared `rc.2` to
  `rc.3` on the packages that carry boot and plugin-compatibility semantics
  (`dsh`, `dsh-app-boot`, `dsh-plugin-manager`, `dsh-base`), the sources are
  byte-identical: rc.3 republishes the rc line with version bumps only.
  `check --freshness` reports fresh again, and `preview`, the compatibility
  matrix, and rule 8 judge the newest release.
- **Regression coverage pins the rc.3 behavior.** The engines.dsh-first
  requirement rules and freshness target are tested against
  `0.2.1-rc.3`, so a future table change cannot silently regress the newest
  release.

## 0.20.4 — 2026-10-20

### dsh 0.2.1-rc.2 adaptation: known-release table

- **The known-release table learns `0.2.1-rc.2`.** Compared `rc.1` to
  `rc.2` file-by-file, the harness's boot and plugin-compatibility sources
  are unchanged: rc.2 adds DeepSeek Search/Fetch and the Flash 1017 label.
  `check --freshness` reports fresh again, and `preview`, the compatibility
  matrix, and rule 8 judge the newest release.
- **Regression coverage pins the rc.2 behavior.** The engines.dsh-first
  requirement rules and freshness target are tested against
  `0.2.1-rc.2`, so a future table change cannot silently regress the newest
  release.

## 0.20.3 — 2026-10-17

### dsh 0.2.1-rc.1 adaptation: engines.dsh comes first

- **The known-release table learns `0.2.1-alpha.4` and `0.2.1-rc.1`.**
  From 0.2.1-alpha.4 on the harness reads a plugin's own `engines.dsh`
  range first and ignores its dsh peer ranges; `alpha.5` and `rc.1`
  refined UI, PTC, and terminal behavior without changing boot or
  requirement semantics. `check --freshness` reports fresh again, and
  `preview`, the compatibility matrix, and rule 8 judge the newest
  releases.
- **Rule 8 mirrors the engines.dsh-first rules, version by version.**
  `unmetDshRequirements` (the new name; `incompatibleDshPeers` stays as a
  deprecated alias) switches on the runtime release: from
  `0.2.1-alpha.4` on an own `engines.dsh` range decides alone — a
  malformed `engines` object, a non-string `engines.dsh`, a `workspace:`
  value, or an empty range is unmet — while older releases keep judging
  `@deepseek-ai/dsh*` peers only. Findings now say "requirements", the
  terminology the harness reports.
- **`preview` reports both keys while the transition is in flight.**
  Each entry carries `requirements` (keyed `engines.dsh` or by peer name)
  and the legacy `peers` alias with the same object; the registry update
  check reads `engines.dsh` from the newest release so an update that
  widens only the engines range is recognized as compatible. The text
  report and Markdown matrix say "unmet requirements".
- **`verify` gains V10 (`requirement-contract`)** for plugin authors: a
  malformed `engines` object, a non-string `engines.dsh`, a `workspace:`
  value, or a range that misses a modern release is reported (errors for
  what dsh refuses, warnings for gaps). Declaring `engines.dsh` without a
  dsh peer is an info: releases before 0.2.1-alpha.4 ignore the engines
  range and see no dsh peer. The matrix names `engines.dsh` and notes the
  boundary.
- **The embedded panel reads the renamed refusal field.** dsh 0.2.1-rc.1
  returns `requirements` on `incompatible-version`; the panel accepts
  `requirements` or the legacy `peers`, and its label is now "Unmet
  requirements".
- Verified against dsh 0.2.1-rc.1 in an isolated home: engines.dsh
  rejection is fatal, engines.dsh acceptance overrides a rejecting peer,
  and the official `dsh plugin add` refuses/accepts with the same
  structured results.

## 0.20.2 — 2026-10-15

### dsh 0.2.1-alpha.3 adaptation, pre-release field fixes, and two new commands' worth of polish

- **The known-release table learns `0.2.1-alpha.3`** (released 2026-10-14).
  Its boot-time loading semantics are unchanged from `alpha.2` — verified
  file-by-file against the tagged sources (`plugin-compatibility.ts`,
  `profile.ts`, and the compatibility preflight carry no changes) — so the
  table gains one boundary: `check --freshness` reports fresh again, and the
  compatibility matrix, `verify`, and `preview` judge the newest release.
- **Diagnosis-chat and embedding keys follow the harness's stored-first
  precedence** (reversed upstream in 0.2.1-alpha.3: the managed
  `.credentials.yaml` store wins over the inherited environment). The direct
  channel now probes `$DSH_HOME/.credentials.yaml` refs, then the process
  environment, then `$DSH_HOME/.env` — a key saved in the product wins here
  too, matching the harness.
- **Sandbox removals name their registry with pnpm's generic
  `--config.registry=` flag** — the form the official plugin-manager sends
  since 0.2.1-alpha.3, and one pnpm accepts for every command (`remove`
  rejects `--registry`). Uninstalling through the sandbox console now
  reaches the configured mirror.
- **`dsh-ops --version` / `-v`** prints the CLI version (scripts call it).
- **Rule 8 never evaluates official `@deepseek-ai/*` bundles, under any
  version view.** The actual view previously judged whatever copy static
  resolution found, and on legacy homes the shared mirror holds a stale
  physical copy whose peers describe an era that is not running — `fix`
  reported an official bundle as FATAL while `scan`/`check` stayed clean.
  The install anchor is now the `dsh` shim on PATH (the installation the
  version probe already reads), with the shared mirror as the fallback for
  homes whose launcher is not on PATH.
- **Rule 5 severity follows the actual install** (mirroring rule 8): under
  the `all` view a patch row the running release tolerates is reported at
  warn with the cross-release note, instead of a fatal claiming the boot
  aborts while its own note says the release skips the row.
- **The registry-version advisory actually runs.** `pnpm outdated` exits 1
  when updates exist and prints its answer as multi-line JSON — both were
  treated as failure, so the check always reported "unavailable". The
  output now decides (anything from the first `{` parses), and the check
  receives the same registry the installs use through one shared discovery
  chain: dsh-ops config → `npm_config_registry` → the profile's `.npmrc` →
  the user's `.npmrc`.
- **Sandbox installs fail fast on an unreachable registry.** Before a
  sandbox install, the effective registry gets a 5-second reachability
  probe; an unroutable registry (the frequent case behind a GUI-launched
  host with no configured registry) returns an actionable diagnostic naming
  the `registry:` key in `<DSH_HOME>/dsh-ops.yml` instead of a package
  manager run that hangs through its retry tail and dies as an aborted tool
  call.

## 0.20.1 — 2026-10-13

### Duplicate physical copies, detected before they break a boot

- **New scan rule 10 (`duplicate-copies`)**: an installation tree can
  accumulate several same-version physical copies of one package across
  installs and upgrades. Packages that register process-global names at
  module evaluation — native bindings, koffi types — fail on the second copy,
  and the plugin loader swallows the reason: the boot only reports
  "failed to import", while the official static gate (`--dump-config`)
  passes. Field case (2026-10-13, reported by the session-audit author):
  four copies of `@deepseek-ai/dsh-win32-process` made koffi throw
  `Duplicate type name 'DSH_STARTUPINFOW'` at load. The rule reports
  `@deepseek-ai/*` packages (warn) and framework-core packages (fatal)
  carrying same-version copies inside one physical tree; pnpm store entities
  behind symlinks count once, different-version nesting is ordinary npm
  resolution and stays silent, and the legacy shared-closure mirror — which
  no launcher since 0.1.6 reads — is excluded. Disabling the rule in config
  skips the tree walk entirely.
- Findings carry `nextAction: reinstall-tree`; a fresh install of the same
  version carries exactly one copy.

## 0.20.0 — 2026-10-13

### Upgrade preview: rehearse the next release before committing to it

- **New `dsh-ops preview`** rehearses a profile upgrade without touching it.
  Against a target dsh release (`--target <version>`; the newest known release
  by default; `--updates` resolves the newest registry release as the target
  and asks the registry for each skipped plugin's newest release), it judges
  every installed third-party bundle with the launcher's own compatibility
  semantics — the same `incompatibleDshPeers` judgment rule 8 and the official
  gate use — and reports which bundles that release would skip. Each skipped
  bundle gets its fix as a runnable command: **update** to the newest release
  when that release accepts the target, the official **exact-version
  exemption** (`dsh plugin --profile <p> allow-version ... --accept-risk`,
  naming the target release), or disable. Official bundles ship with the
  installation and are never judged; retired entries are named as such;
  bundles whose active exemption already covers the target are reported as
  exempted. Read-only; nothing is written, and no new write channel exists.
  Exit code 1 means "at least one plugin would be skipped", not a failure.
- **`--report <file.md>`** writes the rehearsal as a profile-level Markdown
  matrix — the companion to `verify --report`'s package-level one. `--json`
  carries the same model.
- **Both panels** (the serve panel and the embedded bundle's health section)
  gain an upgrade-preview card: a target-version input, an optional registry
  check, and the verdict list with copy-ready fix commands.
- **Field feedback from the round-trip sandbox test** (folded in before the
  release): command-output tails resume at a word boundary and mark the
  elision instead of cutting mid-word; a managed stop/restart kill records
  `lastExit.terminated` so a Windows forced-exit code no longer reads like a
  crash; once the `allowBuilds` map is fully decided, historical
  `ERR_PNPM_IGNORED_BUILDS` lines carry a `[resolved]` prefix; a failed
  install records its classified reason (build gate / network / registry /
  package manager) in the session report; the sandbox isolation wording and
  the permissions table name user-level npm (`~/.npmrc` auth token) and git
  credentials as readable from the sandbox; the config docs state that the
  embedded host reads `dsh-ops.yml` once at activation (restart dsh after
  changing `registry`).

327 tests (core 251 + bundle 39 + cli 37; one POSIX-only test skipped on
Windows). The real-profile rehearsal matched the field observation: on the
web profile the 0.2.1-alpha.2 gate would skip `dsh-lsp-actions@0.4.5` and
`dsh-mcp-connector@0.2.37`, and the update check named their compatible
successors (0.5.12 / 0.2.70).

## 0.19.2 — 2026-10-12

### The change half lands: install, verify, approve, recover — inside the sandbox

- **Install and uninstall tools**: `dsh_ops_sandbox_install` / `_uninstall`
  (plus the panel's install box) drive the official plugin manager against
  the sandbox profile — the desktop shape through the app's own bundled CLI,
  the web shape through the running CLI. After every install the profile is
  read back: the outcome follows `dsh.profile.bundles` registration, not the
  exit code, and a half-registered residue (declared in dependencies, missing
  from the activation list — the aftermath of a failed install that the
  official reconcile keeps treating as a user choice) is repaired
  automatically with remove + add.
- **The pnpm build gate is resolvable in place**: installs blocked by
  `ERR_PNPM_IGNORED_BUILDS` report the placeholder `allowBuilds` entries
  (the field case named `@google/genai` and `protobufjs`), and
  `dsh_ops_sandbox_approve_builds` sets them to true/false — a backed-up,
  structure-preserving write — so the retry succeeds. Verified end to end
  against a real plugin: block → detect → approve → retry → half-registered →
  auto-repair → registered.
- **The registry comes from config**: a GUI-launched desktop host carries no
  `npm_config_registry`, so sandbox installs silently fell back to the default
  registry; `dsh-ops.yml` gains a `registry` field (config, then environment,
  then default) used by installs and the sandbox profile scaffold alike.
- **Session reports**: every change action and installed package@version is
  persisted under the host home (`cache/dsh-ops/sandbox-reports`, newest 20
  kept), readable through `dsh_ops_sandbox_report` and shown in the panel —
  the conclusion survives the sandbox home's cleanup, so "what did I verify
  in there?" outlives the session.
- **RESTART, exposed** as `dsh_ops_sandbox_restart` (the panel already had it).
- **Field-reported polish**: the known-release table gains `0.2.1-alpha.2`
  with a `check --freshness` registry comparison ("table covers ≤ x; newest
  seen y"); the desktop profile no longer evaluates pre-desktop boundaries it
  can never run; findings carry `nextAction` and `versionContext` (the
  evaluated version set plus the running release); `remove` is never handed
  `--registry` (the CLI rejects it); the isolation wording states plainly
  that nothing outside the DSH home — the OS home directory included — is
  isolated.

310 tests (core 238 + bundle 39 + cli 33; one POSIX-only test skipped on
Windows). The end-to-end desktop run covers the full change story against a
real registry plugin: install → build gate → approval → auto-repair →
uninstall → session report.

## 0.19.1 — 2026-10-12

### Desktop sandbox console: the second window

- **The sandbox console now covers the desktop host.** The shape follows the
  host profile: a `desktop` profile drives a **second desktop window** of the
  installed app through the verified desktop-sandbox recipe — a scaffolded
  desktop profile under a temporary DSH home, an isolated `--user-data-dir`,
  and an isolated webserver port pin for the fixed-port releases. The scaffold
  boots with no install step (~5s to its Web UI line, which the desktop host
  forwards on stdout exactly like the web shape).
- **Electron child environments are cleaned before the second window
  starts.** The host half itself runs inside an Electron child process whose
  environment carries `ELECTRON_RUN_AS_NODE`; inherited, it made the second
  executable start as a Node script and die on `--user-data-dir` (exit 9).
  The desktop spawn strips the Electron-injected variables.
- **Desktop-shape repair semantics.** `scan` judges the desktop profile with
  the official packages trusted inside the packaged asar; `fix` resolves
  visible rows without the official bundles (their patch files are unreadable
  inside the asar), so official rows are refused as "no visible row" while
  third-party rows and the user patch layer keep working; `diagnose` reads the
  newest crash report from the sandbox user-data logs (macOS degrades
  gracefully: the shared log directory is never read) alongside the
  error-looking output lines.
- **Peer-gap stops judging a bundle's own client-injected modules** (field
  report): a browser half receives whatever it lists in `dsh.client.inject`
  from the client module table, so a host-side resolution of those peers
  (e.g. `@deepseek-ai/dsh-client-runtime`) is never expected — two
  independent client plugins tripped the warning with no legal absence
  marker of their own.
- **Empty-dependency profiles no longer warn about a missing lockfile**
  (field report from a four-profile self-check): the waiver for a
  dependency-free profile was scoped to the desktop profile, so the shipped
  headless/tui/web templates (an empty dependency table, no lockfile by
  design) tripped the "versions are not locked against drift" warning; the
  waiver now follows the empty table itself, whatever the profile.
- **A damaged lockfile is reported as damaged**: the unusable-lockfile
  message claimed an "unsupported format version" even when the file could
  not be parsed at all (the field case had its first 16 KiB filled with NUL
  bytes after a partial write, with `lockfileVersion` gone entirely). The
  reader now keeps the two apart and names the version it found when the
  format really is the problem.
- **Launch tokens never enter the log** (field report): the sandbox log ring
  stored raw output lines, so the `token=` of the boot URL leaked into tool
  output and session logs while the status URL was already masked; masking
  now happens at storage time and covers every exit.
- **A bundle that is installed but not activated is named** (field report
  from the desktop sandbox): a dependency that ships a bundle patch while
  missing from `dsh.profile.bundles` is never loaded — either the user
  disabled it on purpose, or a failed install/remove left it half-registered
  (the official reconcile then treats the residue as a user choice, and
  re-running `add` alone does not recover it). The scan reports it as an info
  naming both readings and the remove + add recovery.
- **Shape-aware surfaces**: status and panel carry the shape (`kind`), the
  panel names the second window and shows the crash-report file, and the
  `dsh_ops_sandbox_start` tool describes the desktop shape.
- 297 tests (core 227 + bundle 37 + cli 33; one POSIX-only test skipped on
  Windows). The end-to-end desktop smoke passes on the real app: an isolated
  desktop number-1 installs the bundle through the app's own CLI, boots the
  second window, installs a bad plugin into it, scans it, refuses an official
  row, disables the bad row, restarts to prove the repair, and stops with
  full cleanup — never touching the real desktop profile or instance.

## 0.19.0 — 2026-10-11

### Sandbox console: drive an isolated number-2 dsh from the panel, behind an authenticated API

- **Isolated sandbox instance**: a new manager starts a second dsh in a
  temporary DSH home (the running installation's own CLI entry, sandbox home
  as cwd), observes its boot, keeps a bounded output log, reads its official
  startup diagnostics, scans its profile, and stops with full cleanup. The
  sandbox is configuration-level isolation for plugin work — it runs this
  user's environment and file-system access, stated as such in the tool and
  panel copy.
- **Agent tools**: `dsh_ops_sandbox_start` / `_stop` / `_status` / `_scan` /
  `_fix` — start, observe, scan, and repair the sandbox from the running
  agent; the launch token is redacted in tool output.
- **Panel surfaces**: a sidebar footer entry opens a right-column sandbox
  panel (start / restart-keeping-state / stop, open in a new tab, live log,
  diagnostics, scan findings, disable-row repair), with tab title and guide
  capsule; hosts without the right column keep the settings section and skip
  the surfaces silently.
- **Honest repair semantics**: `fix` resolves visible rows through the
  running installation's closure (the fresh sandbox home has no anchor of its
  own), reports "cannot resolve the closure" separately from "no such row",
  and claims a successful restart only when one actually happened.
- **`/dsh-ops/*` is authenticated**: every route passes the harness
  connection's admission (Host/Origin trust fence + launch-token/cookie
  browser authentication — the same gate the harness API uses); a host
  without the connection service is refused (fail-closed). The surface was
  previously open to any local process (external security review).
- **Hardening from three external verification rounds**: teardown kills whole
  POSIX process groups and surfaces an unexpected sandbox exit in the status;
  a kill that outlives SIGTERM+SIGKILL keeps the home for diagnosis;
  cleanup retries are bounded and timers are unref'd; peer-gap honors
  `peerDependenciesMeta.optional` and resolves through the anchor chain only.
- 275 tests (core 221 + bundle 27 + cli 33; one POSIX-only test skipped on
  Windows); three external verification rounds passed (auth matrix,
  fresh-sandbox repair, fake-success wording, isolation and cleanup).
- The release workflow now rejects a tag whose name disagrees with the
  package manifests.

## 0.18.1 — 2026-10-11

### Peer-gap false positives fixed (field report from a real desktop user)

- **Desktop profiles**: the official packages live inside the packaged asar
  and a plain Node process can never observe them; the peer-gap rule now
  trusts official peers there exactly like rules 1/2/5 already did. This
  removes the bulk of a reported 14-warning wall against installed 0.2.x
  plugins.
- **Client bundles**: `react` and `react-dom` reach every bundle with a
  browser half (`dsh.client`) through the client module table, so host-side
  resolution of them is never expected; they are exempt from the gap
  judgment.
- **Anchor-chain-only resolution**: the Node lookup now ignores
  environment-injected search paths (NODE_PATH, global paths,
  loader-supplied chains) — the official launcher resolves through its own
  package table and never through them, and neither do we.
- When no installation anchor can be located, official peers are no longer
  judged against an unknown closure; one info finding states the
  degradation instead of a wall of phantom gaps.
- 219 core tests (+5) pin the new behavior.

## 0.18.0 — 2026-10-11

### Sandbox-verified gate recovery + compatibility matrix report

- **Gate fix verification in a copied profile**: before a disable-fix touches
  the real profile, it is applied to an isolated copy and booted. Web profiles
  boot the copy in a temporary DSH home (official `plugin install
  --frozen-lockfile` from the copied lockfile, then the copied patch plus the
  proposed rows, observed on a host port); the desktop profile reuses the
  reusable desktop sandbox through a new `profileCopyFrom` mode. Only a
  surviving sandbox boot writes the real profile; a failed or unavailable
  sandbox falls back to applying the fix directly — the verifier never blocks
  recovery. The desktop gate offers the same flow from the latest crash
  report's third-party entries.
- **Profile copies mirror relative `file:` dependencies**: pnpm records a
  `file:` dependency's resolution relative to the profile directory, so a copy
  elsewhere resolved those references to nowhere and the install failed
  (ENOENT). Copies now re-create relative targets at the same relative
  location (files are copied, directories junctioned/symlinked).
- **`verify --report <file.md>` compatibility matrix**: one verification run
  renders as a marketplace-style matrix — static check counts, dsh peer
  declaration coverage against the known release boundaries, measured runtime
  targets with their versions, and an explicit lifecycle coverage list
  (visibility/uninstall/rollback named as not covered). `--json` carries the
  same model under `matrix`.
- **macOS teardown and crash detection hardened**: process trees are killed
  as POSIX process groups (SIGTERM, then a SIGKILL sweep) so Electron helpers
  and pnpm grandchildren cannot survive teardown; macOS desktop readiness
  explicitly degrades to process liveness, exit code, and the host port, and
  never reads the shared `~/Library/Logs` (its crash reports cannot be
  attributed to one instance).
- The session audit and core pnpm timeouts share the same group-kill
  behavior; the patch layer's structural appends share one helper
  (`appendDisabledRow` / `appendActivationRow` / `appendConfigRow`).
- 273 tests (core 214 + bundle 26 + cli 33; one POSIX-only test skipped on
  Windows). Real-machine smoke: fix verification BOOTED on both targets
  (web 4.1s, desktop 45.4s), a broken required row was observed as
  exited/crashed, and the `--report` matrix was written and verified.

## 0.17.1 — 2026-10-09

### Output and help cleanups

- Fix a leftover `—?` in the `verify --runtime` result line and in the
  startup-diagnostics entry line (an em dash followed by a stray question
  mark, present since the runtime check was introduced).
- The CLI usage text now documents `dev` — static checks plus the isolated
  web boot (`--runtime`) and the isolated desktop sandbox (`--desktop`)
  after each clean pass.
- 255 tests (core 204 + bundle 26 + cli 25).

## 0.17.0 — 2026-10-09

### Reusable desktop sandbox + `dev --desktop` + multi-target verify + desktop adapt canary

- **Fresh-home install anchor (the unreleased 0.16.2 fix, folded in)**:
  `locateInstallAnchor` recognized only the legacy
  `$DSH_HOME/profiles/node_modules/@deepseek-ai/dsh` mirror. Modern dsh
  (runtime resolution, 0.1.6+) reads, writes, and deletes no physical links
  there — the launcher derives its own anchor from the running CLI's real
  path — so a freshly installed home reported `dsh-base`/`dsh-web-app` as
  unresolvable bundle fatals and flagged installation-closure peers as gaps.
  The anchor now falls back to the `dsh` shim on PATH (the same command the
  version probe runs): the ancestor `node_modules` chain around the shim
  (npm and npx layouts, Unix `lib/node_modules`), then the shim text whose
  generated forms name the target relative to their own directory (`%dp0%`,
  `$basedir`) or absolutely. Found by the 0.2.1-alpha.2 upgrade smoke on an
  isolated home; there the scan now reports 0 fatal / 0 warn.
- **Reusable desktop sandbox**: the `verify --desktop` orchestration is now
  one internal capability (`desktop-sandbox.ts`) shared by every consumer
  instead of a verify-only path.
- **Sandbox registry inheritance**: the sandbox profile receives an `.npmrc`
  with the caller's `npm_config_registry` when one is set, so a mirror-only
  network installs through the desktop's bundled pnpm (found by the first
  end-to-end sandbox run against a registry package).
- **`dev --desktop`**: the development watcher can boot each clean pass in an
  isolated desktop sandbox, side by side with `--runtime` (the isolated web
  boot); the startup banner lists what each pass runs.
- **Multi-target verify**: `verify --runtime --desktop` checks both surfaces
  in one run and reports a per-target matrix; JSON carries a
  `runtimes: { web, desktop }` map for the combined run (single-target runs
  keep the existing `runtime` field).
- **Desktop adapt canary**: the `adapt` canary for a desktop profile now
  boots the package in a real desktop sandbox (the exemption is written into
  the sandbox profile) instead of a web home driven by the desktop CLI.
- Verified end to end against the 0.2.0-rc.2 desktop: `verify --desktop`
  BOOTED, `verify --runtime --desktop` BOOTED on both targets, `dev
  --desktop` BOOTED.
- 255 tests (core 204 + bundle 26 + cli 25).

## 0.16.1 — 2026-10-06

### Version-view exposure in both panels

- The `serve` panel and the embedded desktop bundle now scan under the same
  version view as the CLI (`config.versionView ?? 'all'`) and render the
  `versionNote` on version-sensitive findings — previously both panels judged
  against the actual install and dropped the note, so the 0.16.0 version view
  was CLI-only.
- 248 tests (core 198 + bundle 26 + cli 24).

## 0.16.0 — 2026-10-06

### Patch-row composition correctness + reporting version views + desktop verification

- **Patch-row semantics (rule 5)**: the composition now mirrors the include's
  own patch algorithm exactly. An `insert` directive is the only form that
  creates an entry; a flat id-targeted row is a configuration patch that
  merges into an entry an earlier insert created and is skipped (with the
  launcher's warning) when no earlier layer introduces its id — its `name`
  is only a match assertion, never the row's identity. The rule judges each
  id's effective row (the last insert with later configuration patches
  merged) and reports an unresolvable inserted row; relative module paths
  resolve against the patch file's own directory (bundle directory or profile
  directory); a flat row whose id no visible layer introduces is reported at
  info ("does not apply") instead of being misjudged as a row. Verified
  against the vendored include sources (0.1.7-rc.2 and 0.2.1-alpha.1) and by
  `--dump-config` runs on an isolated home.
- **Activation rows are inserts now**: `verify --runtime` mounted plain
  plugins with a flat `id + name` row, which the include silently skips
  ("patch: entry not found") — the row never activated, so the runtime check
  reported a boot that had never loaded the plugin. `appendActivationRow`
  now writes an `insert` directive; an end-to-end probe (a plugin that writes
  a marker file from `apply`) confirms the row activates.
- **Reporting version views (`--version-view all|latest`, config
  `versionView`)**: version-sensitive rules (bundle declaration, patch
  resolution, plugin compatibility) can judge every known dsh release
  boundary (`all`, the CLI default) or only the newest (`latest`). `all`
  findings carry a `versionNote` naming the releases on each side of the
  semantic boundary. Severity follows the actual install: a bundle the running
  release rejects is fatal, and when the release is unknown only a bundle
  every evaluated release rejects (no supported install can load it) is fatal;
  a partial gap is a warning. Official `@deepseek-ai/` bundles (which ship and
  evolve with the installation) are not evaluated under a cross-release view.
  Gate keeps the actual-install judgment and exposes no view.
- **Author-side version coverage**: `verify` now checks that a declared
  `@deepseek-ai/dsh*` peer range covers every known release boundary, naming
  the uncovered releases (a compatibility-matrix requirement for marketplace
  listings).
- **`verify --desktop`**: boots a package in an isolated desktop sandbox — a
  temporary `DSH_HOME` with its own desktop profile plus an isolated Electron
  `--user-data-dir`, installed through the desktop app's own bundled CLI
  (absolute launcher path, `DSH_HOME` pointed at the sandbox) and observed on
  an isolated host port (the 0.2.0-rc fixed-port line gets a webserver port
  patch; 0.2.1+ binds a system-assigned port). A crash report or an early
  exit fails the check; teardown kills only the sandbox's own process tree.
  Verified end-to-end against 0.2.0-rc.2 (BOOTED, no residue, live instance
  and real profile untouched).
- 246 tests (core 196 + bundle 26 + cli 24).

## 0.15.2 — 2026-10-03

### Bundle packaging fix: publish lib/adapt.js

- The published `dsh-plugin-ops-bundle` tarball was missing `lib/adapt.js`
  since 0.14.0: the module entered the source tree with the in-panel
  adaptation feature, but the `files` list never gained it (`lib/*.d.ts` only
  covered its declaration). The host half then failed to import in the desktop
  app — "1 entry did not activate: dsh-ops-bundle (failed to import)" — and
  the settings panel never appeared. Every workspace-style test ran against
  the linked source tree, so the gap stayed invisible until a published
  install (found on 0.15.1 after the upgrade; confirmed by restoring the file
  in an isolated sandbox and by `npm pack --dry-run`).
- Fixed by adding `lib/adapt.js` to `files`, plus a packaging test that
  requires the built file of every host-half source module to be covered by
  the `files` list.
- Affected published versions: 0.14.0, 0.14.1, 0.15.0, 0.15.1. Upgrade to
  0.15.2 to get the desktop panel back.
- 220 tests (core 170 + bundle 26 + cli 24).

## 0.15.1 — 2026-10-03

### dsh 0.2.1-alpha.1 compatibility + housekeeping

- **Retired-bundle awareness**: dsh 0.2.1-alpha.1 retires
  `@deepseek-ai/dsh-experimental-schedule-bundle` and drops a leftover entry
  from `dsh.profile.bundles` while loading a profile (its upgrade guide asks
  other profile-writing tools to drop the entry themselves). Rule 1 now
  recognizes a retired bundle under a launcher that removes it
  (0.2.1-alpha.1+), reporting it at info with a self-heal note instead of
  blocking a boot the launcher would fix on its own; unknown or older launcher
  versions keep the previous judgment (verified against an isolated
  0.2.1-alpha.1 install).
- **Selftest machine-independence**: the built-in fault samples now pin the
  dsh version they judge against (pre-0.1.7 semantics), so a machine with a
  newer global dsh no longer flips the case outcomes; `runSelfTest` is covered
  by a unit test and passes 6/6.
- **Housekeeping**: removed dead code (five unused exports plus several unused
  imports), dropped the unused `yaml` dependency from the CLI package, and
  stopped re-exporting two internal-only core helpers. Compiled with
  `noUnusedLocals`/`noUnusedParameters` clean on all three packages. No
  behavior change beyond the rules above.
- 219 tests (core 170 + bundle 25 + cli 24).

## 0.15.0 — 2026-10-01

### Desktop CLI for adaptation + pnpm release-age exclusion hygiene

- **Desktop-profile adaptation now drives the app's own CLI**: when the
  installed desktop release ships a launcher (0.2.0-rc.1+) and it is reachable,
  `dsh-ops adapt` runs `dsh plugin --profile desktop add` (or `remove`)
  directly — the app must be fully exited; a failed install rolls the exemption
  back and says so — instead of only writing the exemption and pointing at the
  Plugins page. The isolated canary boots through the same launcher, so the
  probed runtime matches the install target. The launcher path and the version
  gate are unit-tested; an end-to-end run on a machine with the desktop CLI
  registered is still pending.
- **New rule 9 (`release-age-exclude`)**: pnpm 11 appends a `name@version`
  entry to `minimumReleaseAgeExclude` for each fresh release it installs; once
  a package has two versioned entries there, pnpm's lockfile exemption breaks
  and every later install in that profile fails with
  `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION` (reproduced against the packaged
  pnpm 11.7). The rule reports the state at warn with three fixes, recommended
  first: replace the entries with the bare package name, set
  `minimumReleaseAge: 0`, or keep only the newest entry. Bare names, a single
  versioned entry, and an explicitly disabled policy stay silent.
- 214 tests (core 165 + bundle 25 + cli 24).

## 0.14.1 — 2026-09-30

### Panel adapt flow: in-card errors with package-manager output

- The adapt card now reports failures **inside the card** (message plus a
  collapsible raw package-manager output tail) instead of only the section-level
  error line at the top, which was easy to miss while scrolled to the card.
- Operational failures carry the last pnpm run's output tail
  (`AdaptOutcome.detail`, bounded to 1500 characters), so causes like the
  minimum-release-age lockfile refusal are visible without opening logs.
- 205 tests (core 156 + bundle 25 + cli 24).

## 0.14.0 — 2026-09-30

### In-panel installation adaptation + desktop CLI path

- **Panel adapt card** (`dsh-plugin-ops-bundle`): the settings-page panel now
  installs adapted plugins directly. "Check & install" calls the official
  `pluginManager` service through the same host process; a refusal for
  incompatible peers is shown with the offending peers and a risk class
  (narrow versus cross-breaking), and "Exempt & install" grants the official
  exact-version exemption, retries the install, and revokes the exemption
  automatically when the retry fails. Works in the desktop app, where the
  official CLI cannot install at all.
- **Exemptions card**: lists active exact-version exemptions with revoke and
  uninstall-and-clean actions, closing the install → adapt → remove loop.
- **CLI desktop branch** (`dsh-ops adapt`): the official CLI refuses profile
  `desktop`, so the command now writes the exemption and canary result and
  directs the user to finish the install in the desktop Plugins page; `--remove`
  drops the exemption only after the plugin is gone from profile dependencies.
- **Select popup hardening**: `<select>` dropdowns force `color-scheme: light`
  on top of the explicit option colors, so option text stays readable whatever
  the page or OS color scheme.
- 203 tests (core 156 + bundle 23 + cli 24).

## 0.13.0 — 2026-09-30

### Installation adaptation (`dsh-ops adapt`) + authoritative dsh version

- **`dsh-ops adapt <pkg>`**: when the official gate rejects a plugin over
  incompatible `@deepseek-ai/dsh*` peer ranges, the new command diagnoses the
  offending peers, classifies the risk (narrow bound versus a cross-major /
  0.x-minor jump), grants the official exact-version exemption in an isolated
  boot first (canary), and only writes the real profile and installs once that
  boot survives. A failed canary or install rolls the exemption back, so the
  profile is left unchanged.
- **`dsh-ops adapt <pkg> --remove`**: uninstall an adapted package and drop its
  exact-version exemptions in one step, so a removal never leaves a stale
  compatibility grant behind.
- **Exemption writes**: `writeVersionExemption`, `removeVersionExemption`, and
  `removeExemptionsForPackage` mirror the official `compatibility.json`
  contract with a backup and an atomic write; the exemption remains the
  launcher's own escape hatch, confined to the whitelisted profile file.
- **Authoritative dsh version**: `scan`/`check` now read the running dsh
  version from the global CLI (`dsh --version`), with the shared-closure mirror
  as fallback. Under runtime resolution (0.1.6+) that mirror goes stale (it no
  longer heals), which previously made rule 8 (plugin compatibility) skip
  silently against an outdated mirror version.
- 194 tests (core 156 + bundle 14 + cli 24).

## 0.12.1 — 2026-09-30

### Embedded panel: readable select options on dark themes

- The `Profile` and row-filter `<select>` dropdowns inherited the theme's light
  text color, so their options rendered blank against the browser's default
  white popup on dark themes (text only appeared on hover). Options now carry an
  explicit readable foreground/background, so the dropdown lists are legible on
  both light and dark themes.

## 0.12.0 — 2026-09-30

### Official desktop adaptation (dsh desktop 0.2.0+)

- **Desktop profile recognition.** The official desktop app ships dsh inside its
  packaged `resources/app.asar` and runs its own profile (`$DSH_HOME/profiles/desktop`)
  without a CLI launch point. `scan`/`check` now recognize the desktop profile,
  read its release version from the primary-runtime manifest (`runtime.json`
  `desktopVersion`), and stop misreporting official bundles and rows that only
  live inside the compressed asar.
- **Official-package trust on desktop.** Rules 1 (bundle declaration), 5
  (patch resolution), and 8 (plugin compatibility) no longer report official
  `@deepseek-ai/*` bundles and patch rows on the desktop profile: the shared
  closure may hold a different (CLI) version of them, and the launcher verifies
  the packaged runtime before boot. Third-party plugins are still scanned.
- **Desktop gate.** `dsh-ops gate --profile desktop` pre-checks without exec'ing
  a boot (the desktop app has no CLI launch point) and attributes the latest
  desktop crash report (`crash-*.log` in the Electron logs directory; overridable
  via the `desktopCrashReportDir` config key).
- **Desktop crash-report reader.** New `readLatestCrashReport` parses the
  desktop recovery report's header facts and inactive loader entries the way the
  CLI startup report is parsed, so a desktop boot failure can be attributed.
- 181 tests (core 143 + bundle 14 + cli 24).

## 0.11.1 — 2026-09-27

### Plugin-author peer contract (verify V9) + dev watcher polish

- **V9 `peer-contract` check**: `dsh-ops verify` now validates the
  `peerDependencies` table before publishing. A peer key that is not a bare
  package name (a `file:`/`link:`/`workspace:`/`npm:`/`git:` protocol, a URL,
  a filesystem path, or whitespace) reports an error; a peer range that is not
  a semver range reports a warning. Protocol-prefixed specs stay with the
  existing V8 dependency-protocol check, so they are not double-reported.
- **`dev` watcher polish**: the header now shows the package identity
  (`name@version`) and the watched directory; each check is numbered and
  tagged with the identity; a skipped isolated boot (static errors still
  present) is called out explicitly; and shutdown prints a summary of checks
  run, failures, and elapsed time.
- 169 tests (core 131 + bundle 14 + cli 24).

## 0.11.0 — 2026-09-24

### dsh 0.1.7-rc.2 compatibility: multi-patch bundles and plugin version compatibility

- **Multi-patch-file bundles (rules 1/5, verify V1/V7)**: `dsh.bundle.patch` now
  accepts an ordered list of files in addition to a single path (the official
  `bundlePatchFiles` contract). Rule 1 reports each missing file; rule 5 composes
  rows from every declared file in order; `verify` parses each file and merges its
  rows; `runtime-verify` recognizes a list as a bundle declaration.
- **New rule 8 (`plugin-compatibility`)**: a static port of the official
  `evaluatePluginCompatibility`. On dsh 0.1.7-rc.1+ a bundle whose
  `@deepseek-ai/dsh*` peer ranges reject the running dsh version is skipped by the
  launcher, so the scan reports it as fatal; `workspace:^`/`workspace:~`/
  `workspace:*` are always-compatible, prereleases participate in ranges, and an
  exact-version exemption read from the profile's `compatibility.json` demotes the
  finding to info.
- **Session V4 verified**: the sessions repair command's filename pattern
  (`session*.jsonl[.zstd]`) and header-id probe are generation-agnostic, so the V4
  log format needs no code change.
- 163 tests (core 127 + bundle 14 + cli 22).

## 0.10.1 — 2026-09-22

### Version-aware severity for the 0.1.7 optional tolerance

- dsh 0.1.7-alpha.1 continues Profile loading past unreadable optional bundles
  and entries (skipped with a warning; the plugin manager keeps disable/remove
  controls). Rule 5 (patch-row resolution) and rule 1 (bundle declaration) now
  read the installed dsh version: on 0.1.7+ an optional entry or bundle that
  cannot be read reports `warn` with the version in the message, while a
  required entry id (`agent-loop`, `webserver`, `modules`, `connection`,
  `headless-runner`, `acp`, `sdk-jsonrpc-server`) stays `fatal`. Older releases
  keep the `fatal` severity because they abort the whole boot (verified
  against 0.1.6-alpha.2 and 0.1.7-alpha.1 with an isolated corrupt-bundle
  profile).
- Rule 1 now resolves bundles through the same installation anchor as the
  generation (it previously used the profile anchors only).

## 0.10.0 — 2026-09-21

### Development watcher for plugin directories

- **New `dsh-ops dev <dir>` command**: watches one plugin directory
  (debounced; `node_modules`, `.git`, and the dsh fallback projection are
  ignored) and reruns the static publish checks after every change, so plugin
  authors see a broken entry, patch, or bundle shape without a manual scan.
  `--runtime` additionally boots the package in an isolated DSH home after
  each clean pass — nothing touches a running dsh, and the isolated home is
  removed afterwards. The command runs until interrupted.
- `runRuntimeVerify` is exported from the verify command so `dev` reuses the
  same isolated-boot path.

## 0.9.0 — 2026-09-20

### Session-container repair and gate session-audit integration

- **New `dsh-ops sessions` command**: repairs the two session-container
  corruption classes that abort a dsh boot — an artifact whose first frame
  cannot be decoded (Node's built-in zstd probes the header frame, so no
  external dependency is needed) and a session directory that does not match
  its header id. Read-only by default (a plan with exit 1 when anything needs
  attention); `--repair-paths` moves a renamed directory back to its header id
  (an existing target is refused), `--quarantine` moves unreadable session
  directories into `$DSH_HOME/cache/dsh-ops/quarantine` (never deleted). Deep
  event-level diagnostics (seq gaps, unknown types, empty text blocks, ...)
  stay with `@argszero/cordis-plugin-session-audit`, and the command points
  there for them.
- **Gate runs session-audit before launching dsh** when the tool is on PATH
  (config `sessionAudit: { enabled, command }`): exit 1 blocks the gate like a
  fatal finding (`--bypass` stays the escape hatch); a missing tool, a missing
  sessions root, a tool error, or a timeout skips the check without blocking.

## 0.8.2 — 2026-09-20

### Patch-layer override semantics, container-failure attribution, ecosystem cross-reference

- **Rule 5 honors patch-layer overrides**: patch layers apply in order (bundle
  patches first, the user layer last) and a later row with the same id
  overrides earlier rows — only the last occurrence of an id decides whether
  the row resolves. A user-layer guard or static disable now neutralizes a
  bundle-layer row instead of leaving a false-positive fatal behind. Rows
  without an id are judged individually, as before.
- **Gate attribution recognizes session-container failures**: when the official
  startup diagnostics name a corrupt session container (`corrupt session log` /
  `corrupt Zstandard session log`), the gate reports it as a workspace-registry
  failure (with the artifact path when present), points at
  `@argszero/cordis-plugin-session-audit` for a pre-boot audit of the sessions
  tree, and skips the changed-package diff that would misattribute the boot
  failure to plugins.
- README ecosystem section cross-references session-audit as the complementary
  surface (plugin tree vs session containers), aligning with the maintainer
  discussion in deepseek-harness discussions#7161.

## 0.8.1 — 2026-09-19

### Fix: selected bundles resolve through the installation anchor

- The runtime generation removed every selected bundle root from its package
  table, but the launcher resolves a bundle root through the installation
  anchor first (official `resolveBundleDir`: installation anchor, then the
  profile directory) — so a patch row referencing an in-box bundle
  (`@deepseek-ai/dsh-web-app`, `@deepseek-ai/dsh-headless`) reported a
  false-positive fatal on healthy profiles. Bundle roots are now recorded in
  their own layer and resolved through it; only profile-only bundle roots
  leave the fallback entries, matching the official
  `healProfileModuleFallback` (an installation-closure bundle keeps its
  installation entry).
- Verified against the real 0.1.6-alpha.2 web/headless profiles: 0 fatal after
  the fix. dsh-tui's remaining findings are genuine `package.json` corruption
  in the local tree, which the tool reports correctly.

## 0.8.0 — 2026-09-19

### dsh 0.1.6-alpha.2 compatibility: runtime resolution, official diagnostics, runtime verification

- **Runtime resolution table (rules 1/4/5)**: dsh 0.1.6-alpha.2 defaults to
  runtime resolution — the launcher builds one immutable package table from the
  installation manifest plus the selected bundles and installs it into Node's
  resolvers without materializing the `$DSH_HOME/profiles/node_modules` mirror.
  Static checks now rebuild the same table on disk (`generation.ts`, a port of
  the official `resolveModuleFallbackEntries` / `healProfileModuleFallback`):
  the profile's own tree wins natively (fallback projections excluded), then
  the generation table decides. The frozen disk mirror no longer decides; an
  explicit `installAnchor` config value covers runtime-only installs that never
  materialized the shared mirror.
- **Patch-row failures stay fatal — verified against the real launcher**: a bad
  bundle patch row aborts the whole boot (`failed to apply loader entry
  include`), because patch rows apply through the required bootstrap Include.
  The 0.1.6 optional-plugin tolerance covers activation failures of already
  imported plugins, not this import stage; rule 5 keeps the fatal severity
  (resolve-guarded rows stay at info).
- **Official startup diagnostics in gate attribution**: a failed boot reads the
  CLI's saved report (`$DSH_HOME/logs/startup-*.log`), extracts the dsh
  version, profile, and inactive-entry list, and marks changed packages the
  launcher already reported as failed.
- **`verify --runtime` (isolated boot check)**: packs the plugin — a local
  directory is packed with `pnpm pack` so `workspace:` protocols resolve and
  the package's own dependencies install (a directory install only links it) —
  installs it into an isolated DSH home through the official `dsh plugin`
  command, boots a web profile, and reports whether the boot survives. A failed
  boot names the failed loader entries extracted from the output and reads the
  official diagnostics when present. The Windows `.cmd` launch goes through a
  fixed, fully quoted `cmd.exe` argv (Node refuses `.cmd` without a shell).

## 0.7.0 — 2026-09-17

### False-positive triage against a real-plugin corpus

- **`verify` accepts npm package specs**:
  `dsh-ops verify <name|@scope/name|name@version>` downloads the published
  tarball through `npm pack` and runs the same static checks, so authors can
  validate what they actually shipped instead of a local checkout. Specs are
  validated before reaching the command line; ranges are rejected because
  Windows runs `npm pack` through `cmd.exe`.
- **Three false-positive classes removed**, found by scanning 30 real ecosystem
  plugins (10 hot tier / 20 ordinary tier):
  - `entry-exports` no longer requires an `apply` named export. Cordis accepts
    a default export, any named export, or a re-export; the rule now reports
    only an entry with no export statement at all. Previously it warned on
    dsh-im, dsh-tui, dsh-whale-widget, dsh-aimail and dsh-web3 — all healthy.
  - `esm-entry`/`entry-exports` skip pure bundle meta-packages (a patch whose
    rows all reference other packages, e.g. dsh-undo-plugin): they have no
    entry by design.
  - `files-completeness` glob matching: `lib/**/*.js` now covers
    `lib/index.js` (`**/` matches zero or more directory levels).
- Result: 28/30 corpus plugins report zero findings (the other 2 are not
  published on npm).

## 0.6.4 — 2026-09-16

### Runtime resolve guards are no longer fatal

- Rule 5 (patch resolution) recognizes rows whose `disabled` expression probes
  the row's own package through `require.resolve`/`import.meta.resolve` and
  reports them at info level when the package is absent: the Loader skips such
  rows at boot, so they cannot fail the tree. `@deepseek-harness-tui/dsh-tui`
  guards its `code-runtime` row this way after dsh 0.1.6 replaced
  `@deepseek-ai/dsh-code-runtime-worker-thread` with the PTC runtime — the row
  previously surfaced as a false-positive fatal on an otherwise healthy
  profile. Rows without the guard keep the fatal severity.
- Verified against the real dsh-tui profile on dsh 0.1.6-alpha.1: the scan
  drops the fatal and reports the guarded row at info level.

## 0.6.3 — 2026-09-16

### dsh 0.1.6 compatibility: flat installation layouts

- Resolution anchors now include the physical target of the shared closure's
  `@deepseek-ai/dsh` link (`realpath`). `npx` (the documented way to run dsh)
  and local installs hoist official packages next to the dsh package instead
  of nesting them under it; the link path alone walks the mirror's parents and
  never reaches the installation's own `node_modules`, so a scan between a
  dsh upgrade and the first boot reported every bundle as unresolvable (fatal).
  Rules 1/4/5/7 now resolve flat layouts through the resolved link target.
- Verified against dsh 0.1.6-alpha.1: `check` reports the profile clean before
  and after the boot heal; the embedded panel (bundle 0.6.2) renders in the
  0.1.6 settings page unchanged.

## 0.6.2 — 2026-09-14

### dsh 0.1.5 compatibility: installation-closure resolution

- Resolution anchors now include the dsh installation manifest, reached
  through the shared closure's `@deepseek-ai/dsh` link. npm's nested
  installation layout keeps every official package inside the dsh package's
  own `node_modules`, and the shared closure mirror only links them at the
  next dsh boot — a scan between a dsh upgrade and the first boot reported
  official patch rows (for example
  `@deepseek-ai/dsh-client-ui-sidebar-documentpreview` after the 0.1.5
  upgrade) as unresolvable fatals. Rules 1/4/5/7 now resolve them from the
  installation while the mirror is still one generation behind.
- Verified against dsh 0.1.5-rc.2: `check` reports all profiles clean before
  and after the boot heal; the embedded panel renders in the 0.1.5 settings
  page unchanged.

## 0.6.1 — 2026-09-13

### Documentation transparency and CLI help

- README (en/zh): the stale status line now tracks the published version, and
  the documented test count matches the suite. A new **Permissions and data
  access** section spells out every sensitive surface — profile files, the
  patch layer, command execution, the local server, LLM credentials, and
  network use — with its guardrails, as the human-readable counterpart of the
  dsh-xray capability card. The card and the awesome-dsh-plugin listing now
  appear as badges.
- CLI: `--help`/`-h` after a subcommand prints usage instead of executing the
  command (`dsh-ops check --help`); a help flag after the `gate --`
  passthrough separator still belongs to the dsh command.

## 0.6.0 — 2026-09-11

### In-panel feedback entry

- Both panels (`serve` and the embedded bundle) gain a **Feedback** button that
  opens a pre-filled GitHub issue (bug template) with the environment summary:
  dsh-ops version, surface, OS, current profile, and scan counts. Users do not
  collect diagnostics by hand; attaching the full scan report stays the user's
  choice (it may contain local paths).
- `GET /api/info` reports `opsVersion` (read from the engine's own
  package.json) so the pre-fill is accurate per release.
- GitHub Discussions enabled for questions and general feedback; issues stay
  for bugs and compatibility reports.

## 0.5.0 — 2026-09-11

### Plugin-author CI (reusable workflow) + cross-platform hardening

- **Reusable workflow** `.github/workflows/plugin-smoke.yml`: one job for a
  plugin repository — `dsh-ops verify` plus a boot smoke that installs dsh,
  installs the plugin into an isolated profile, boots `dsh web`, and prints
  the boot log on failure. Usage: [docs/plugin-author-ci.md](docs/plugin-author-ci.md).
- **Cross-platform hardening**: the `node_modules` rebuild retries transient
  file locks (Windows antivirus/editors) and reports a friendly error instead
  of crashing; the BOM fix covers Windows editors.
- **CI now runs on Ubuntu, Windows, and macOS** (build, typecheck, unit tests,
  and the offline e2e suite on all three; the network sandbox stays on Linux).
- README: platform support section and the plugin-author CI pointer (en/zh).

## 0.4.0 — 2026-09-11

### `dsh-ops verify`: four more publish-time checks

- **V4 entry exports** (warn): the default entry contains an `apply` named
  export — static detection, so re-exports and minified build artifacts may
  need a manual look.
- **V6 client bundle** (warn/info): the client entry registers through
  `window.__ModuleLoader__.load` and carries the package id.
- **V7 files completeness** (warn): a declared `files` field covers the bundle
  patch, the default entry, and the client entry (literal paths, directories,
  and simple globs are understood).
- **V8 dependency protocols** (error/warn): `file:`/`link:` specs error —
  consumers cannot resolve local protocols; `workspace:` specs warn — pnpm
  publish rewrites them, npm publish does not.
- Dogfooding: our own bundle reports exactly one warning (`workspace:*` on the
  core dependency, expected under pnpm publishing); four real ecosystem
  plugins pass without noise.

## 0.3.0 — 2026-09-11

### Publish-time verification for plugin authors (`dsh-ops verify`)

- New command: `dsh-ops verify [<dir>] [--json] [--strict]` — static checks
  over a plugin package directory (no dsh, no profile, no network), for
  running before `npm publish` or in plugin-author CI.
- Core checks:
  - **V1** `dsh.bundle.patch` declaration exists, the file parses, and it is
    a YAML list;
  - **V2** patch rows resolve — relative modules must exist, third-party bare
    packages must be declared in `dependencies`/`peerDependencies`, the
    bundle's own host row and official `@deepseek-ai/*` references are
    recognized (info: a peer entry pins the contract);
  - **V3** the default entry exists and is ESM (CommonJS entries fail, per the
    Loader's named-export requirement);
  - **V5** `dsh.client` declares a `web` platform and `exports["./client"]`
    resolves to an existing file.
- Exit codes: `0` pass / `1` errors (or warnings under `--strict`) / `2` usage.
- Issue templates for compatibility reports and bug reports; README feedback
  section (en/zh).

## 0.2.0 — 2026-09-10

### RAG knowledge base for the diagnosis chat

- **Knowledge deposit**: troubleshooting experience (bug symptom, cause, fix)
  lands as human-readable Markdown under `$DSH_HOME/cache/dsh-ops/knowledge/`.
  Two capture paths: a "deposit as knowledge" button that summarizes the
  current chat via the model, and automatic recording after successful
  `fix`/`gate` repairs.
- **Hybrid retrieval**: BM25 (self-contained, offline, CJK bigrams) runs by
  default; when an embedding key is configured the lexical top candidates are
  re-ranked by blending normalized BM25 with cosine similarity. Any embedding
  failure silently degrades to BM25.
- **Repeated problems merge**: identical tag sets (or titles) update the
  existing entry — occurrences +1, symptoms unioned, last seen refreshed —
  instead of appending duplicates; frequent entries rank slightly higher.
- **Panels** (`serve` and the embedded bundle) gain an "enhanced retrieval"
  toggle plus a knowledge manager (list / search / delete); when the toggle is
  on, the chat retrieves matching entries into the system prompt.
- New panel API: `GET /api/knowledge` (list / search), `POST /api/knowledge`,
  `POST /api/knowledge/delete`, `POST /api/knowledge/deposit`.

## 0.1.2 — 2026-09-10

- `fix` now rebuilds `node_modules` before realigning. pnpm trusts its
  workspace/module state files (`.pnpm-workspace-state-v1.json`,
  `.modules.yaml`, `.pnpm/lock.yaml`) and skipped reinstalling deleted or
  mutated packages even under `--force`, so drift repair silently did
  nothing on POSIX hardlink layouts (Windows passed only by accident, where
  pnpm copies across volumes). The rebuild links from the
  content-addressable store; nothing is re-downloaded.
- CI: build before typecheck/test, because fresh checkouts resolve workspace
  types through built artifacts.
- CI: e2e scripts are cross-platform (`pnpm` through `cmd.exe` only on
  Windows); the drift fixture write is atomic so the pnpm store is never
  corrupted through hardlinks.
- Release workflow skips versions already present on the registry, so tag
  pushes are safe to re-run.

## 0.1.1 — 2026-09-10

- Republish: the 0.1.0 CLI tarball did not become available on the registry
  CDN; all three packages are republished as 0.1.1. No functional changes.

## 0.1.0 — 2026-09-10

First public release: the startup-lifecycle guard for DeepSeek Harness plugins.

### v0.1 — pre-boot health gate core

- Rules 1/2/6: bundle declaration integrity, three-way dependency drift
  (manifest vs lockfile vs disk), session fault memory (JSONL, per-profile,
  success baseline + diff)
- `scan` / `fix` (auto-fix set: lockfile realign, disabled-row writes) /
  `gate` (block-first graded disposition, boot-failure attribution with
  interactive disable-and-retry, `--bypass` escape hatch)
- Real-environment smoke validated on shipped profiles

### v0.2 — full rule set and config

- Rules 3/4/5/7: registry versions via pnpm outdated (advisory, cached),
  peer gaps and framework double-instance detection, patch-row resolution,
  structure integrity (missing/CJS default entries fatal)
- User config `$DSH_HOME/dsh-ops.yml`: rule toggles, severity demotion,
  ignorePackages
- Gate platform grading: one-shot profiles (headless) pass exit codes through
  without attribution; `--no-attribution` override

### v0.3 — panels, embedded bundle, self-checks

- `selftest`: six built-in fault cases through the real rule engine
- Standalone local web panel (`dsh-ops serve`, zh/en): scans, findings,
  auto-fix preview/execute, plugin-row management (health badges, severity
  filter, 10-per-page paging, official-row protection, enable/disable), fault
  timeline
- Diagnosis chat over a model-channel seam (DeepSeek / ARK / DashScope /
  OpenAI-compatible probing; env, `$DSH_HOME/.env`, or `.credentials.yaml`)
- Embedded dsh bundle (`dsh-plugin-ops-bundle`): settings-page health panel;
  host half over `ctx.webServer` with optional `ctx.llm` routing, browser half
  registered through `dsh.client`; engine shipped as a self-contained file so
  the plugin tree carries no dependency-tree risk

### v1.0 — publish-ready

- Self-contained single-file builds (CLI `dist/index.js`, engine `dist/index.js`)
- npm packaging metadata, CI, governance files
- Public release
