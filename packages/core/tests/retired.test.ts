import { describe, expect, it } from 'vitest'
import { join } from 'node:path'
import semver from 'semver'
import {
  isRetiredBundle,
  MIGRATED_BUNDLE_VERSIONS,
  RETIRED_BUNDLES,
  RETIRED_BUNDLES_MIN_VERSION,
  retiredBundleVersion,
  scanProfile,
} from '../src/index.js'
import { makeHome, writeProfile, writeLockfile, writeJson, type HomeFixture } from './helpers.js'

const RETIRED = '@deepseek-ai/dsh-experimental-schedule-bundle'
const AGENT_TEAM = '@deepseek-ai/dsh-experimental-agent-team-profile'
const RECOMMENDATIONS = '@deepseek-ai/dsh-personalized-recommendations'
const CHAT_IMPORT = '@deepseek-ai/dsh-deepseek-chat-import'
const CUA_BUNDLE = '@deepseek-ai/dsh-cua-bundle'

/**
 * The official `RETIRED_BUNDLES` set as shipped by dsh 0.3.0-rc.2
 * (`@deepseek-ai/dsh-official-bundles`, imported by app-boot's profile.ts).
 * Update this snapshot and {@link RETIRED_BUNDLE_VERSIONS} together when a
 * release retires another bundle; the contract test fails on drift. Bundles a
 * release removes through a startup migration instead (0.3.0-rc.2's
 * `migrateCuaBundle`) live in `MIGRATED_BUNDLE_VERSIONS`, not in the official
 * set.
 */
const OFFICIAL_RETIRED_AT_RC2: readonly string[] = [
  '@deepseek-ai/dsh-experimental-schedule-bundle',
  '@deepseek-ai/dsh-experimental-agent-team-profile',
  '@deepseek-ai/dsh-personalized-recommendations',
  '@deepseek-ai/dsh-deepseek-chat-import',
].sort()

/** Write the dsh installation anchor (the shared closure's @deepseek-ai/dsh link). */
function writeDshInstall(fixture: HomeFixture, version: string): void {
  writeJson(join(fixture.paths.sharedProfilesDir, '@deepseek-ai', 'dsh', 'package.json'), {
    name: '@deepseek-ai/dsh',
    version,
  })
}

/** A profile that still lists the retired bundle (the pre-upgrade shape). */
async function scanWithRetired(fixture: HomeFixture, bundle: string = RETIRED) {
  writeProfile(fixture.paths, { dependencies: {}, bundles: [bundle] })
  writeLockfile(fixture.paths, {})
  return scanProfile({ paths: fixture.paths, profileName: 'web' })
}

describe('official retired-bundle contract', () => {
  it('matches the dsh 0.3.0-rc.2 retired set', () => {
    expect([...RETIRED_BUNDLES].sort()).toEqual([...OFFICIAL_RETIRED_AT_RC2])
  })

  it('keeps the migration-retired bundles out of the official set', () => {
    expect(MIGRATED_BUNDLE_VERSIONS).toEqual({ [CUA_BUNDLE]: '0.3.0-rc.2' })
    expect(RETIRED_BUNDLES.has(CUA_BUNDLE)).toBe(false)
  })

  it('gives every retired bundle a readable boundary at or after the earliest retirement', () => {
    for (const name of OFFICIAL_RETIRED_AT_RC2) {
      const boundary = retiredBundleVersion(name)
      expect(boundary).not.toBeNull()
      expect(semver.gte(boundary!, RETIRED_BUNDLES_MIN_VERSION)).toBe(true)
    }
  })
})

describe('retired bundles', () => {
  it('gates each retirement on its own launcher version', () => {
    expect(isRetiredBundle(RETIRED, '0.2.1-alpha.1')).toBe(true)
    expect(isRetiredBundle(RETIRED, '0.2.1')).toBe(true)
    expect(isRetiredBundle(RETIRED, '0.2.0-rc.2')).toBe(false)
    expect(isRetiredBundle(RETIRED, null)).toBe(false)
    expect(isRetiredBundle(RETIRED, 'not-a-version')).toBe(false)
    expect(isRetiredBundle(AGENT_TEAM, '0.2.2-rc.1')).toBe(false)
    expect(isRetiredBundle(AGENT_TEAM, '0.2.2-rc.2')).toBe(true)
    expect(isRetiredBundle(AGENT_TEAM, '0.2.2-rc.5')).toBe(true)
    expect(isRetiredBundle(RECOMMENDATIONS, '0.2.2-rc.5')).toBe(false)
    expect(isRetiredBundle(RECOMMENDATIONS, '0.2.3-alpha.1')).toBe(true)
    expect(isRetiredBundle(CHAT_IMPORT, '0.2.3-alpha.4')).toBe(false)
    expect(isRetiredBundle(CHAT_IMPORT, '0.3.0-alpha.1')).toBe(true)
    expect(isRetiredBundle(CHAT_IMPORT, '0.3.0-rc.2')).toBe(true)
    expect(isRetiredBundle(CUA_BUNDLE, '0.3.0-rc.1')).toBe(false)
    expect(isRetiredBundle(CUA_BUNDLE, '0.3.0-rc.2')).toBe(true)
    expect(isRetiredBundle('@deepseek-ai/dsh-base', '0.2.1-alpha.1')).toBe(false)
  })

  it('exposes the per-bundle retirement boundary', () => {
    expect(retiredBundleVersion(RETIRED)).toBe('0.2.1-alpha.1')
    expect(retiredBundleVersion(AGENT_TEAM)).toBe('0.2.2-rc.2')
    expect(retiredBundleVersion(RECOMMENDATIONS)).toBe('0.2.3-alpha.1')
    expect(retiredBundleVersion(CHAT_IMPORT)).toBe('0.3.0-alpha.1')
    expect(retiredBundleVersion(CUA_BUNDLE)).toBe('0.3.0-rc.2')
    expect(retiredBundleVersion('@deepseek-ai/dsh-base')).toBeNull()
  })

  it('downgrades the unresolvable retired bundle to info (the launcher self-heals)', async () => {
    const fixture = makeHome()
    try {
      writeDshInstall(fixture, '0.2.1-alpha.1')
      const report = await scanWithRetired(fixture)
      const finding = report.findings.find((f) => f.ruleId === 'bundle-declaration')
      expect(finding?.severity).toBe('info')
      expect(finding?.packageName).toBe(RETIRED)
      expect(finding?.message).toContain('retired upstream')
      expect(finding?.detail).toContain('dsh.profile.bundles')
      expect(report.findings.some((f) => f.severity === 'fatal')).toBe(false)
    } finally {
      fixture.dispose()
    }
  })

  it('keeps the fatal before the retiring release', async () => {
    const fixture = makeHome()
    try {
      writeDshInstall(fixture, '0.2.0-rc.2')
      const report = await scanWithRetired(fixture)
      const finding = report.findings.find((f) => f.ruleId === 'bundle-declaration')
      expect(finding?.severity).toBe('fatal')
    } finally {
      fixture.dispose()
    }
  })

  it('downgrades the agent-team profile from 0.2.2-rc.2 on', async () => {
    const fixture = makeHome()
    try {
      writeDshInstall(fixture, '0.2.2-rc.1')
      const before = await scanWithRetired(fixture, AGENT_TEAM)
      expect(before.findings.find((f) => f.ruleId === 'bundle-declaration')?.severity).toBe('fatal')
      writeDshInstall(fixture, '0.2.2-rc.2')
      const after = await scanWithRetired(fixture, AGENT_TEAM)
      const finding = after.findings.find((f) => f.ruleId === 'bundle-declaration')
      expect(finding?.severity).toBe('info')
      expect(finding?.message).toContain('retired upstream')
    } finally {
      fixture.dispose()
    }
  })

  it('downgrades the chat-import bundle from 0.3.0-alpha.1 on', async () => {
    const fixture = makeHome()
    try {
      writeDshInstall(fixture, '0.2.3-alpha.4')
      const before = await scanWithRetired(fixture, CHAT_IMPORT)
      expect(before.findings.find((f) => f.ruleId === 'bundle-declaration')?.severity).toBe('fatal')
      writeDshInstall(fixture, '0.3.0-alpha.1')
      const after = await scanWithRetired(fixture, CHAT_IMPORT)
      const finding = after.findings.find((f) => f.ruleId === 'bundle-declaration')
      expect(finding?.severity).toBe('info')
      expect(finding?.message).toContain('retired upstream')
    } finally {
      fixture.dispose()
    }
  })

  it('downgrades the migration-retired Computer Use bundle from 0.3.0-rc.2 on', async () => {
    const fixture = makeHome()
    try {
      writeDshInstall(fixture, '0.3.0-rc.1')
      const before = await scanWithRetired(fixture, CUA_BUNDLE)
      expect(before.findings.find((f) => f.ruleId === 'bundle-declaration')?.severity).toBe('fatal')
      writeDshInstall(fixture, '0.3.0-rc.2')
      const after = await scanWithRetired(fixture, CUA_BUNDLE)
      const finding = after.findings.find((f) => f.ruleId === 'bundle-declaration')
      expect(finding?.severity).toBe('info')
      expect(finding?.message).toContain('retired upstream')
      expect(finding?.detail).toContain('dsh.profile.bundles')
    } finally {
      fixture.dispose()
    }
  })
})

