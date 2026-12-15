import { describe, expect, it } from 'vitest'
import { freshnessFromDistTags, LATEST_KNOWN_VERSION } from '../src/versions.js'

describe('freshnessFromDistTags', () => {
  it('reads every channel and finds the newest release', () => {
    const fresh = freshnessFromDistTags({ alpha: '0.2.1-alpha.2', latest: '0.2.0-rc.2', next: '0.2.0-rc.2' })
    expect(fresh.registryNewest).toBe('0.2.1-alpha.2')
    expect(fresh.problem).toBeNull()
    expect(fresh.fresh).toBe(true)
  })

  it('flags a stale table when any channel carries a newer release', () => {
    const fresh = freshnessFromDistTags({ alpha: '0.3.1-alpha.1', latest: '0.2.0-rc.2' })
    expect(fresh.registryNewest).toBe('0.3.1-alpha.1')
    expect(fresh.fresh).toBe(false)
    expect(fresh.tableCovers).toBe(LATEST_KNOWN_VERSION)
  })

  it('covers the rc.2 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.1-rc.2' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.1-rc.2')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the rc.3 release from the next channel', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.1-rc.2', next: '0.2.1-rc.3' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.1-rc.3')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the rc.4 release from the next channel', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.1-rc.2', next: '0.2.1-rc.4' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.1-rc.4')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the rc.5 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.1-rc.4', next: '0.2.1-rc.5' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.1-rc.5')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.2-alpha.2 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.1-rc.5', alpha: '0.2.2-alpha.2' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.2-alpha.2')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.2-alpha.3 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.1-rc.5', alpha: '0.2.2-alpha.3' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.2-alpha.3')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.2-rc.1 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.1', alpha: '0.2.2-alpha.3' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.2-rc.1')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.2-rc.2 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.1', next: '0.2.2-rc.2' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.2-rc.2')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.2-rc.3 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.1', next: '0.2.2-rc.3' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.2-rc.3')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.2-rc.4 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.3', next: '0.2.2-rc.4' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.2-rc.4')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.3-alpha.1 release from the alpha channel', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.5', next: '0.2.2-rc.5', alpha: '0.2.3-alpha.1' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.3-alpha.1')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.2.3-alpha.4 release from the alpha channel', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.5', next: '0.2.2-rc.5', alpha: '0.2.3-alpha.4' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.2.3-alpha.4')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.3.0-alpha.1 release from the alpha channel', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.5', next: '0.2.2-rc.5', alpha: '0.3.0-alpha.1' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.3.0-alpha.1')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the 0.3.0-rc.1 release from the next channel', () => {
    const fresh = freshnessFromDistTags({ latest: '0.2.2-rc.5', next: '0.3.0-rc.1' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.3.0-rc.1')
    expect(fresh.fresh).toBe(true)
  })

  it('covers the current 0.3.0-rc.2 release', () => {
    const fresh = freshnessFromDistTags({ latest: '0.3.0-rc.2', next: '0.3.0-rc.2', alpha: '0.3.0-alpha.1' })
    expect(fresh.tableCovers).toBe('0.3.0-rc.2')
    expect(fresh.registryNewest).toBe('0.3.0-rc.2')
    expect(fresh.fresh).toBe(true)
  })

  it('degrades when the registry reports no valid versions', () => {
    const fresh = freshnessFromDistTags({ weird: 'not-a-version' })
    expect(fresh.registryNewest).toBeNull()
    expect(fresh.fresh).toBeNull()
    expect(fresh.problem).toContain('no valid versions')
  })
})

