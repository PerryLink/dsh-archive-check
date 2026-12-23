import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadExternalRulepackDir, loadRulesetOrPack } from '../src/rulepack-loader.ts'

describe('external rulepack-spec v0.1 loader', () => {
  const archivePackDir = resolve(process.cwd(), '..', 'dsh-rulepacks', 'packs', 'pack-cn-archive')

  it('loads and verifies pack-cn-archive with SHA-256 checksums', async () => {
    const ruleset = await loadExternalRulepackDir(archivePackDir, 'dsh-archive-check')
    expect(ruleset.plugin).toBe('dsh-archive-check')
    expect(ruleset.version).toBe('2027.1.0')
    expect(ruleset.rules.length).toBeGreaterThanOrEqual(15)
  })

  it('supports directory auto-detection via loadRulesetOrPack', async () => {
    const ruleset = await loadRulesetOrPack(archivePackDir, 'dsh-archive-check')
    expect(ruleset.rules.length).toBeGreaterThanOrEqual(15)
  })
})
