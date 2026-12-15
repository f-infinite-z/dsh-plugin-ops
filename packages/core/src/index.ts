export { resolveDshPaths, MEMORY_DIR_NAME, MEMORY_FILENAME, KNOWLEDGE_DIR_NAME, type DshPaths } from './paths.js'
export { isDesktopProfile, detectDesktop, detectDesktopInstall, readDesktopVersion, desktopLogsDir, resolveDesktopCliLauncher, resolveDesktopAppExecutable, desktopCliSupportsPluginManagement, DESKTOP_PROFILE_NAME, DESKTOP_CLI_MIN_VERSION, type DesktopInfo } from './desktop.js'
export {
  DESKTOP_VERIFY_PROFILE_NAME,
  DESKTOP_PORT_ZERO_MIN_VERSION,
  desktopVerifyProfileFiles,
  desktopNeedsPortPatch,
  desktopPortPatchYaml,
  desktopWebserverConfig,
  classifyDesktopReadiness,
  type DesktopReadinessProbe,
  type DesktopReadinessOutcome,
} from './desktop-verify.js'
export { readLatestCrashReport, type CrashReport } from './crash-report.js'
export { diagnoseIncompatibility, classifyPeerRisk, renderAdaptDiagnosis, type AdaptDiagnosis, type AdaptRisk } from './adapt.js'
export { readGlobalDshVersion } from './dsh-version.js'
export { RETIRED_BUNDLE_VERSIONS, RETIRED_BUNDLES, MIGRATED_BUNDLE_VERSIONS, RETIRED_BUNDLES_MIN_VERSION, isRetiredBundle, retiredBundleVersion } from './retired.js'
export { KNOWN_VERSION_BOUNDARIES, LATEST_KNOWN_VERSION, decisionVersion, boundariesFrom, boundaryNote, checkVersionFreshness, freshnessFromDistTags, type VersionView, type VersionFreshness } from './versions.js'
export { DSH_NODE_REQUIREMENTS, dshNodeRequirement, nodeSatisfiesRequirement } from './node-requirement.js'
export { readLatestStartupReport, type StartupReport, type StartupReportEntry } from './startup-log.js'
export {
  scanSessions,
  repairSessionPaths,
  quarantineSessions,
  type SessionFinding,
  type SessionScanResult,
  type SessionMove,
  type SessionRepairResult,
} from './session-repair.js'
export { OPS_VERSION } from './version.js'
export { readProfileManifest, profileBundles, registryDependencies, resolveBundles, anchorFiles, type ProfileManifest, type ResolvedBundle, type BundleResolution } from './profile.js'
export { packageDirFromAnchor, packageDirFromAnchors, readPackageManifest, type PackageManifest } from './package-tree.js'
export {
  buildResolutionGeneration,
  locateInstallAnchor,
  resolvePackageDir,
  dshVersionOf,
  toleratesOptionalBundles,
  OPTIONAL_TOLERANCE_MIN_VERSION,
  PROFILE_MODULE_FALLBACK_DIR,
  type GenerationEntry,
  type ResolutionGeneration,
  type ResolvedPackage,
} from './generation.js'
export { readLockedDirectDeps, type LockedDirectDeps } from './lockfile.js'
export { readAllowBuildsState, setAllowBuilds, type AllowBuildsState, type AllowBuildsWrite } from './build-options.js'
export { appendMemory, lastSuccessSnapshot, recentEvents, diffSnapshots, type MemoryEvent } from './memory.js'
export { scanProfile, ScanError, type ScanInput } from './scan.js'
export { renderHuman, renderJson, reportOk, countSeverities } from './report.js'
export { readPatchFile, appendDisabledRow, appendActivationRow, appendConfigRow, removeDisabledRow, PROFILE_PATCH_FILENAME, type PatchRow, type PatchFileState, type PatchWriteResult } from './patch-layer.js'
export {
  readRuntimeVerifyPlan,
  runtimeRowId,
  classifyBootOutcome,
  type RuntimeVerifyPlan,
  type RuntimeBootOutcome,
} from './runtime-verify.js'
export { allVisibleRows, rowIdsForPackage, type RowRef } from './rows.js'
export { runCommand, runPnpm, alignToLockfile, disableRow, type RunResult, type AlignResult, type DisableResult } from './fix.js'
export { checkOutdated, type OutdatedState, type OutdatedEntry } from './outdated.js'
export { discoverRegistry } from './registry.js'
export { readOpsConfig, applyConfig, DEFAULT_CONFIG_FILENAME, type OpsConfig, type RuleOverride } from './config.js'
export { CORE_PACKAGES } from './peers.js'
export { ruleBundleDeclaration, ruleDependencyDrift, ruleSessionMemory, ruleRegistryVersion, ruleReleaseAgeExclude, type RuleContext } from './rules.js'
export { rulePeerGap, rulePeerDrift } from './peers.js'
export { rulePatchResolution } from './patchres.js'
export { ruleStructure } from './structure.js'
export {
  rulePluginCompatibility,
  readProfileVersionExemptions,
  writeVersionExemption,
  removeVersionExemption,
  removeExemptionsForPackage,
  incompatibleDshPeers,
  unmetDshRequirements,
  PROFILE_COMPATIBILITY_FILENAME,
  COMPATIBILITY_MIN_VERSION,
  ENGINES_DSH_MIN_VERSION,
  type ExemptionWriteResult,
} from './compatibility.js'
export { ruleDuplicateCopies } from './duplicates.js'
export { locateCliInstallAnchor, resetCliAnchorCache } from './cli-anchor.js'
export { verifyPluginPackage, verifyOk, type VerifyReport, type VerifyFinding, type VerifyRuleId } from './verify.js'
export {
  buildPreviewReport,
  renderPreviewReport,
  renderPreviewMatrix,
  PreviewError,
  type PreviewInput,
  type PreviewReport,
  type PreviewEntry,
  type PreviewCounts,
  type PreviewTarget,
  type PreviewVerdict,
  type PreviewFix,
} from './preview.js'
export { buildVerifyMatrix, renderVerifyMatrix, dshPeersOf, dshRequirementsOf, type VerifyMatrix, type VerifyMatrixInput, type VerifyMatrixLifecyclePhase, type MatrixRuntimeResult } from './matrix.js'
export { fetchNpmPackage, packLocalPackage, type FetchedPackage, type PackedPackage } from './npm-fetch.js'
export { runSelfTest, type SelfTestResult } from './selftest.js'
export { handlePanelApi, PanelApiError, type PanelApiOptions, type RowView } from './panel-api.js'
export { resolveModelConfig, lookupSecret, OpenAiCompatibleChannel, buildSystemPrompt, buildChatContext, type ChatMessage, type ChatContext, type ChatReply, type ModelChannel, type ResolvedModelConfig } from './chat.js'
export {
  listKnowledge,
  readKnowledge,
  writeKnowledge,
  upsertKnowledge,
  deleteKnowledge,
  retrieveKnowledge,
  bm25Search,
  tokenize,
  recordFixKnowledge,
  formatKnowledgeContext,
  buildDepositPrompt,
  parseDepositReply,
  type KnowledgeEntry,
  type KnowledgeHit,
  type KnowledgeSource,
  type KnowledgeInput,
  type EmbeddingConfig,
  type DepositDraft,
} from './knowledge.js'
export type { Severity, RuleId, Finding, Fix, PackageState, PackageSnapshot, SnapshotDiffEntry, MemoryInfo, ScanReport } from './types.js'
