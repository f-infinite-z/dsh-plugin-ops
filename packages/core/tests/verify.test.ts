import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { describe, expect, it } from 'vitest'
import { verifyOk, verifyPluginPackage } from '../src/index.js'

function makePkg(files: Record<string, string>): string {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-ops-verify-'))
  for (const [rel, content] of Object.entries(files)) {
    const file = join(dir, rel)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content, 'utf8')
  }
  return dir
}

const GOOD_FILES: Record<string, string> = {
  'package.json': JSON.stringify({
    name: 'good-plugin',
    version: '1.0.0',
    type: 'module',
    main: 'lib/index.js',
    exports: {
      '.': { default: './lib/index.js' },
      './client': { default: './lib/client.js' },
    },
    dsh: { bundle: { patch: './cordis.patch.yml' }, client: { platform: 'web' } },
  }),
  'cordis.patch.yml': '- insert:\n    - id: good\n      name: good-plugin\n',
  'lib/index.js': 'export function apply() {}\n',
  'lib/client.js': 'window.__ModuleLoader__.load({ id: "good-plugin", factory: () => ({}) });\n',
}

function withPkg<T>(files: Record<string, string>, fn: (dir: string) => T): T {
  const dir = makePkg(files)
  try {
    return fn(dir)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

describe('verifyPluginPackage', () => {
  it('passes a complete plugin package', () => {
    withPkg(GOOD_FILES, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings).toEqual([])
      expect(verifyOk(report)).toBe(true)
      expect(report.packageName).toBe('good-plugin')
      expect(report.version).toBe('1.0.0')
    })
  })

  it('errors when package.json is missing', () => {
    withPkg({}, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings).toHaveLength(1)
      expect(report.findings[0]?.severity).toBe('error')
      expect(verifyOk(report)).toBe(false)
    })
  })

  it('errors without dsh.bundle.patch', () => {
    withPkg(
      {
        'package.json': JSON.stringify({ name: 'x', version: '1.0.0', type: 'module', main: 'i.js' }),
        'i.js': 'export function apply() {}\n',
      },
      (dir) => {
        const report = verifyPluginPackage(dir)
        expect(report.findings.some((f) => f.ruleId === 'bundle-patch' && f.severity === 'error')).toBe(true)
      },
    )
  })

  it('warns for client-only packages', () => {
    withPkg(
      {
        'package.json': JSON.stringify({
          name: 'client-only',
          version: '1.0.0',
          type: 'module',
          main: 'i.js',
          exports: { './client': { default: './c.js' } },
          dsh: { client: { platform: 'web' } },
        }),
        'i.js': 'export function apply() {}\n',
        'c.js': 'window.__ModuleLoader__.load({ id: "client-only", factory: () => ({}) });\n',
      },
      (dir) => {
        const report = verifyPluginPackage(dir)
        expect(report.findings.some((f) => f.ruleId === 'bundle-patch' && f.severity === 'warn')).toBe(true)
        expect(verifyOk(report)).toBe(true)
        expect(verifyOk(report, true)).toBe(false)
      },
    )
  })

  it('errors when the patch file is missing or not a list', () => {
    withPkg(
      { 'package.json': JSON.stringify({ name: 'x', version: '1.0.0', type: 'module', main: 'i.js', dsh: { bundle: { patch: './cordis.patch.yml' } } }), 'i.js': '' },
      (dir) => {
        expect(verifyPluginPackage(dir).findings.some((f) => f.message.includes('missing file'))).toBe(true)
      },
    )
    withPkg(
      {
        'package.json': JSON.stringify({ name: 'x', version: '1.0.0', type: 'module', main: 'i.js', dsh: { bundle: { patch: './cordis.patch.yml' } } }),
        'i.js': '',
        'cordis.patch.yml': 'id: not-a-list\n',
      },
      (dir) => {
        expect(verifyPluginPackage(dir).findings.some((f) => f.message.includes('not a YAML list'))).toBe(true)
      },
    )
  })

  it('checks patch rows: own package and official packages pass, undeclared third parties error', () => {
    withPkg(
      {
        'package.json': JSON.stringify({
          name: 'row-test',
          version: '1.0.0',
          type: 'module',
          main: 'i.js',
          dsh: { bundle: { patch: './cordis.patch.yml' } },
        }),
        'i.js': 'export function apply() {}\n',
        'cordis.patch.yml':
          '- insert:\n    - id: self\n      name: row-test\n    - id: official\n      name: "@deepseek-ai/dsh-web-app/startup"\n    - id: third\n      name: some-third-party\n',
      },
      (dir) => {
        const report = verifyPluginPackage(dir)
        expect(report.findings.some((f) => f.ruleId === 'patch-resolution' && f.severity === 'error' && f.message.includes('some-third-party'))).toBe(true)
        expect(report.findings.some((f) => f.ruleId === 'patch-resolution' && f.severity === 'info' && f.message.includes('@deepseek-ai/'))).toBe(true)
        expect(verifyOk(report)).toBe(false)
      },
    )
  })

  it('passes declared third-party patch rows and missing relative modules error', () => {
    withPkg(
      {
        'package.json': JSON.stringify({
          name: 'row-ok',
          version: '1.0.0',
          type: 'module',
          main: 'i.js',
          dependencies: { 'some-third-party': '^1.0.0' },
          dsh: { bundle: { patch: './cordis.patch.yml' } },
        }),
        'i.js': 'export function apply() {}\n',
        'cordis.patch.yml': '- insert:\n    - id: third\n      name: some-third-party\n',
      },
      (dir) => {
        expect(verifyPluginPackage(dir).findings).toEqual([])
      },
    )
    withPkg(
      {
        'package.json': JSON.stringify({
          name: 'row-rel',
          version: '1.0.0',
          type: 'module',
          main: 'i.js',
          dsh: { bundle: { patch: './cordis.patch.yml' } },
        }),
        'i.js': 'export function apply() {}\n',
        'cordis.patch.yml': '- insert:\n    - id: rel\n      name: ./missing-entry.js\n',
      },
      (dir) => {
        expect(verifyPluginPackage(dir).findings.some((f) => f.ruleId === 'patch-resolution' && f.severity === 'error')).toBe(true)
      },
    )
  })

  it('errors on a CommonJS or missing default entry', () => {
    withPkg(
      {
        'package.json': JSON.stringify({ name: 'cjs', version: '1.0.0', main: 'lib/index.js', dsh: { bundle: { patch: './p.yml' } } }),
        'lib/index.js': 'module.exports = {}\n',
        'p.yml': '- insert:\n    - id: cjs\n      name: cjs\n',
      },
      (dir) => {
        expect(verifyPluginPackage(dir).findings.some((f) => f.ruleId === 'esm-entry' && f.severity === 'error')).toBe(true)
      },
    )
    withPkg(
      {
        'package.json': JSON.stringify({ name: 'no-entry', version: '1.0.0', type: 'module', dsh: { bundle: { patch: './p.yml' } } }),
        'p.yml': '- insert:\n    - id: x\n      name: no-entry\n',
      },
      (dir) => {
        const report = verifyPluginPackage(dir)
        expect(report.findings.some((f) => f.ruleId === 'esm-entry' && f.severity === 'warn')).toBe(true)
        expect(verifyOk(report, true)).toBe(false)
      },
    )
  })

  it('errors when dsh.client has no ./client export or the file is missing', () => {
    withPkg(
      {
        'package.json': JSON.stringify({
          name: 'bad-client',
          version: '1.0.0',
          type: 'module',
          main: 'i.js',
          dsh: { bundle: { patch: './p.yml' }, client: { platform: 'web' } },
        }),
        'i.js': 'export function apply() {}\n',
        'p.yml': '- insert:\n    - id: x\n      name: bad-client\n',
      },
      (dir) => {
        expect(verifyPluginPackage(dir).findings.some((f) => f.ruleId === 'client-export' && f.severity === 'error')).toBe(true)
      },
    )
    withPkg(
      {
        'package.json': JSON.stringify({
          name: 'missing-client-file',
          version: '1.0.0',
          type: 'module',
          main: 'i.js',
          exports: { './client': { default: './lib/client.js' } },
          dsh: { bundle: { patch: './p.yml' }, client: { platform: 'web' } },
        }),
        'i.js': 'export function apply() {}\n',
        'p.yml': '- insert:\n    - id: x\n      name: missing-client-file\n',
      },
      (dir) => {
        expect(verifyPluginPackage(dir).findings.some((f) => f.ruleId === 'client-export' && f.message.includes('does not exist'))).toBe(true)
      },
    )
  })

  it('reads a package.json written with a UTF-8 BOM (Windows editors)', () => {
    const withBom = `\uFEFF${GOOD_FILES['package.json']}`
    withPkg({ ...GOOD_FILES, 'package.json': withBom }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.packageName).toBe('good-plugin')
      expect(verifyOk(report)).toBe(true)
    })
  })

  it('does not warn on a default-only export entry (V4)', () => {
    withPkg({ ...GOOD_FILES, 'lib/index.js': 'export default { apply() {} }\n' }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'entry-exports')).toBe(false)
    })
  })

  it('does not warn on a named non-apply export entry (V4)', () => {
    withPkg(
      { ...GOOD_FILES, 'lib/index.js': 'export function applyWalletPlugin() {}\nexport default applyWalletPlugin\n' },
      (dir) => {
        const report = verifyPluginPackage(dir)
        expect(report.findings.some((f) => f.ruleId === 'entry-exports')).toBe(false)
      },
    )
  })

  it('does not warn on a re-export entry (V4)', () => {
    withPkg({ ...GOOD_FILES, 'lib/index.js': "export * from 'some-dep'\n" }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'entry-exports')).toBe(false)
    })
  })

  it('warns when the entry has no export statements at all (V4)', () => {
    withPkg({ ...GOOD_FILES, 'lib/index.js': 'console.log("not a plugin")\n' }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'entry-exports' && f.severity === 'warn')).toBe(true)
    })
  })

  it('skips entry checks for a pure bundle meta-package (V3/V4)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    delete manifest.main
    delete manifest.exports
    delete (manifest.dsh as Record<string, unknown>).client
    manifest.dependencies = { '@scope/child-plugin': '^1.0.0' }
    withPkg(
      {
        'package.json': JSON.stringify(manifest),
        'cordis.patch.yml': "- insert:\n    - id: child\n      name: '@scope/child-plugin'\n",
      },
      (dir) => {
        const report = verifyPluginPackage(dir)
        expect(report.findings.some((f) => f.ruleId === 'esm-entry')).toBe(false)
        expect(report.findings.some((f) => f.ruleId === 'entry-exports')).toBe(false)
      },
    )
  })

  it('treats lib/**/*.js as covering lib/index.js (V7)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.files = ['lib/**/*.js', 'lib/**/*.d.ts', 'cordis.patch.yml']
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.filter((f) => f.ruleId === 'files-completeness')).toHaveLength(0)
    })
  })

  it('warns when the client bundle lacks the module-loader registration (V6)', () => {
    withPkg({ ...GOOD_FILES, 'lib/client.js': 'console.log("hi")\n' }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'client-bundle' && f.severity === 'warn')).toBe(true)
    })
  })

  it('warns when files excludes critical artifacts (V7)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.files = ['lib/index.js']
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      const findings = report.findings.filter((f) => f.ruleId === 'files-completeness')
      expect(findings.length).toBeGreaterThanOrEqual(2)
      expect(findings.every((f) => f.severity === 'warn')).toBe(true)
    })
  })

  it('covers critical artifacts through a files directory entry (V7)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.files = ['lib', 'cordis.patch.yml']
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.filter((f) => f.ruleId === 'files-completeness')).toEqual([])
    })
  })

  it('errors on file:/link: protocols and warns on workspace: (V8)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.dependencies = { 'local-dep': 'file:../local-dep' }
    manifest.peerDependencies = { 'ws-dep': 'workspace:*' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'dependency-protocol' && f.severity === 'error')).toBe(true)
      expect(report.findings.some((f) => f.ruleId === 'dependency-protocol' && f.severity === 'warn')).toBe(true)
    })
  })

  it('passes a declared semver peer without peer-contract findings (V9)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.peerDependencies = { 'react': '^18.0.0', '@deepseek-ai/dsh': '>=0.1.5-rc.2' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.filter((f) => f.ruleId === 'peer-contract')).toEqual([])
    })
  })

  it('errors when a peer key is a protocol or path, not a package name (V9)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.peerDependencies = { 'file:../local-dep': '*' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'peer-contract' && f.severity === 'error')).toBe(true)
    })
  })

  it('warns when a peer range is not a semver range (V9)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.peerDependencies = { 'react': 'not-a-range' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'peer-contract' && f.severity === 'warn')).toBe(true)
    })
  })

  it('does not double-report workspace: peer ranges under peer-contract (V9)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.peerDependencies = { 'ws-dep': 'workspace:*' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.filter((f) => f.ruleId === 'peer-contract')).toEqual([])
    })
  })

  it('accepts an engines.dsh range covering every modern release and notes the legacy gap (V10)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.engines = { dsh: '>=0.2.1-alpha.4 <0.4.0' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.filter((f) => f.ruleId === 'requirement-contract' && f.severity !== 'info')).toEqual([])
      expect(report.findings.some((f) => f.ruleId === 'requirement-contract' && f.severity === 'info')).toBe(true)
    })
  })

  it('warns when engines.dsh excludes the 0.3.0 line (V10)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.engines = { dsh: '>=0.2.1-alpha.4 <0.3.0-alpha.1' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      const finding = report.findings.find((f) => f.ruleId === 'requirement-contract' && f.severity === 'warn')
      expect(finding).toBeDefined()
      expect(finding?.message).toContain('0.3.0-alpha.1')
      expect(finding?.message).toContain('0.3.0-rc.2')
    })
  })

  it('warns when engines.dsh does not cover the newest release (V10)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    manifest.engines = { dsh: '>=0.2.1-alpha.4 <0.2.1-rc.1' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'requirement-contract' && f.severity === 'warn' && f.message.includes('0.2.1-rc.1'))).toBe(true)
    })
  })

  it('errors on a malformed engines object or a workspace engines.dsh (V10)', () => {
    const malformed = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    malformed.engines = 'not-an-object'
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(malformed) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'requirement-contract' && f.severity === 'error')).toBe(true)
    })
    const workspace = JSON.parse(GOOD_FILES['package.json']!) as Record<string, unknown>
    workspace.engines = { dsh: 'workspace:^' }
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(workspace) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'requirement-contract' && f.severity === 'error' && f.message.includes('workspace:'))).toBe(true)
    })
  })

  it('rejects a malformed dsh.bundle.platforms declaration (V11)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as {
      dsh: { bundle: Record<string, unknown>; client: Record<string, unknown> }
    }
    manifest.dsh.bundle.platforms = 'win32'
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'bundle-metadata' && f.severity === 'error')).toBe(true)
    })
  })

  it('rejects unsupported platform values (V11)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as {
      dsh: { bundle: Record<string, unknown>; client: Record<string, unknown> }
    }
    manifest.dsh.bundle.platforms = ['win32', 'solaris']
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'bundle-metadata' && f.severity === 'error' && f.message.includes('solaris'))).toBe(true)
    })
  })

  it('warns that wsl is accepted only from dsh 0.2.2-rc.2 on (V11)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as {
      dsh: { bundle: Record<string, unknown>; client: Record<string, unknown> }
    }
    manifest.dsh.bundle.platforms = ['wsl', 'linux']
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'bundle-metadata' && f.severity === 'warn' && f.message.includes('0.2.2-rc.2'))).toBe(true)
    })
  })

  it('accepts Node platform names without a finding (V11)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as {
      dsh: { bundle: Record<string, unknown>; client: Record<string, unknown> }
    }
    manifest.dsh.bundle.platforms = ['win32', 'darwin', 'linux']
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.filter((f) => f.ruleId === 'bundle-metadata')).toEqual([])
    })
  })

  it('warns when dsh.bundle.listedByDefault is not a boolean (V11)', () => {
    const manifest = JSON.parse(GOOD_FILES['package.json']!) as {
      dsh: { bundle: Record<string, unknown>; client: Record<string, unknown> }
    }
    manifest.dsh.bundle.listedByDefault = 'yes'
    withPkg({ ...GOOD_FILES, 'package.json': JSON.stringify(manifest) }, (dir) => {
      const report = verifyPluginPackage(dir)
      expect(report.findings.some((f) => f.ruleId === 'bundle-metadata' && f.severity === 'warn' && f.message.includes('listedByDefault'))).toBe(true)
    })
  })
})
