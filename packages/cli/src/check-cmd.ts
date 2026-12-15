import { existsSync, readdirSync } from 'node:fs'
import {
  scanProfile, ScanError, reportOk, countSeverities, resolveDshPaths, checkVersionFreshness, readGlobalDshVersion,
  dshNodeRequirement, nodeSatisfiesRequirement,
  type OpsConfig, type ScanReport, type DshPaths, type Finding, type VersionView, type VersionFreshness,
} from 'dsh-plugin-ops-core'

export interface CheckCommandOptions {
  paths: DshPaths
  json: boolean
  config: OpsConfig
  updates: boolean
  versionView?: VersionView
  /** Compare the known-release table against the registry (network; off by default). */
  freshness?: boolean
}

interface CheckProfile {
  name: string
  ok: boolean
  counts: { fatal: number; warn: number; info: number }
  findings: Finding[]
  profileDir: string
  error?: string
}

/** Node.js vs the npm-installed dsh's own engines.node floor. */
export interface CheckEnvironment {
  /** The running Node.js version. */
  node: string
  /** The npm-installed dsh version, or null when no global dsh was found. */
  dshVersion: string | null
  /** The engines.node range that dsh version declares, or null when the table has none. */
  nodeRange: string | null
  /** Whether Node satisfies the range; null when there is nothing to check. */
  ok: boolean | null
}

/**
 * Compare the running Node.js with the requirement the installed dsh release
 * declares. A dsh upgrade can raise the floor (0.2.3-alpha.2 and later,
 * through the 0.3.0 rc line, require ^24.22.3 || >=26.13.1), and the launcher
 * then refuses to start, so the check reports the gap before the next boot.
 * @param dshVersion - npm-installed dsh version, or null when unknown.
 * @param nodeVersion - running Node.js version (`process.version`-shaped).
 */
export function buildEnvironment(dshVersion: string | null, nodeVersion: string): CheckEnvironment {
  const nodeRange = dshNodeRequirement(dshVersion)
  return {
    node: nodeVersion,
    dshVersion,
    nodeRange,
    ok: nodeRange === null ? null : nodeSatisfiesRequirement(nodeVersion, nodeRange),
  }
}

export interface CheckResult {
  checkedAt: string
  profiles: CheckProfile[]
  ok: boolean
  /** Present only with `--freshness`: the known-release table vs the registry. */
  freshness?: VersionFreshness
  /** Node.js vs the installed dsh's engines.node floor (npm installations). */
  environment: CheckEnvironment
}

function listProfileNames(paths: DshPaths): string[] {
  if (!existsSync(paths.profilesDir)) return []
  const out: string[] = []
  for (const entry of readdirSync(paths.profilesDir, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== 'node_modules') out.push(entry.name)
  }
  return out.sort()
}

/**
 * Full health check across every profile. Defaults to no network (registry
 * update check off) so the command stays fast enough for in-conversation
 * agents; pass --updates to include the advisory check.
 */
export async function runCheckCommand(options: CheckCommandOptions): Promise<number> {
  const names = listProfileNames(options.paths)
  const checkedAt = new Date().toISOString()
  const profiles: CheckProfile[] = []
  for (const name of names) {
    const paths = resolveDshPaths(name, options.paths.home)
    try {
      const report: ScanReport = await scanProfile({ paths, profileName: name, config: options.config, updateCheck: options.updates, versionView: options.versionView })
      profiles.push({
        name,
        ok: reportOk(report),
        counts: countSeverities(report),
        findings: report.findings,
        profileDir: report.profileDir,
      })
    } catch (error) {
      if (error instanceof ScanError) {
        profiles.push({ name, ok: false, counts: { fatal: 0, warn: 0, info: 0 }, findings: [], profileDir: paths.profileDir, error: error.message })
      } else {
        throw error
      }
    }
  }
  const result: CheckResult = {
    checkedAt,
    profiles,
    ok: profiles.every((p) => p.ok),
    environment: buildEnvironment(await readGlobalDshVersion(), process.version),
    ...(options.freshness === true
      ? { freshness: await checkVersionFreshness({ registry: process.env.npm_config_registry ?? process.env.NPM_CONFIG_REGISTRY ?? null }) }
      : {}),
  }

  if (options.json) {
    process.stdout.write(JSON.stringify(result, null, 2))
    return result.ok ? 0 : 1
  }

  const summary: string[] = []
  for (const profile of profiles) {
    const state = profile.error !== undefined ? `ERROR — ${profile.error}` : profile.ok ? 'OK' : 'BLOCKED'
    const counts = `fatal ${profile.counts.fatal}, warn ${profile.counts.warn}, info ${profile.counts.info}`
    summary.push(`${profile.name.padEnd(16)} ${state} — ${counts}`)
  }
  process.stdout.write(`dsh-ops check @ ${checkedAt}\nprofiles: ${profiles.length === 0 ? '(none found)' : profiles.map((p) => p.name).join(', ')}\n\n`)
  process.stdout.write(summary.join('\n'))
  process.stdout.write('\n')
  if (result.environment.ok === false) {
    process.stdout.write(`\nnode: ${result.environment.node} does not satisfy dsh ${result.environment.dshVersion}'s engines.node (${result.environment.nodeRange}); the launcher refuses to start until Node is upgraded\n`)
  }
  if (result.freshness !== undefined) {
    const fresh = result.freshness
    const state = fresh.fresh === null
      ? `unchecked (${fresh.problem ?? 'unknown problem'})`
      : fresh.fresh ? 'fresh' : 'STALE — update KNOWN_VERSION_BOUNDARIES'
    process.stdout.write(`\nversion table: covers <= ${fresh.tableCovers}; registry newest ${fresh.registryNewest ?? 'unknown'} — ${state}\n`)
  }
  for (const profile of profiles) {
    if (profile.error !== undefined) continue
    const fatals = profile.findings.filter((f) => f.severity === 'fatal')
    for (const finding of fatals) {
      const pkg = finding.packageName === undefined ? '' : ` (${finding.packageName})`
      process.stdout.write(`\nfatal [${profile.name}] ${finding.message}${pkg}`)
      if (finding.fix.kind === 'align-lockfile') process.stdout.write(`\n  fix: dsh-ops fix --profile ${profile.name} --yes`)
      else if (finding.fix.kind === 'write-disabled') process.stdout.write(`\n  fix: disable the offending row (panel or dsh-ops gate)`)
      else process.stdout.write(`\n  fix: manual — see dsh-ops scan --profile ${profile.name} --json`)
    }
  }
  process.stdout.write(`\n\n${result.ok ? 'ALL PROFILES OK' : 'BLOCKED: fatal findings present (run the suggested fixes, then dsh-ops check again)'}\n`)
  return result.ok ? 0 : 1
}
