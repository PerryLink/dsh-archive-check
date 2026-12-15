import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { loadRuleset } from '../src/shared/ruleset.ts'
import { localDate } from '../src/shared/datetime.ts'
import { parseMaterial } from '../src/parse.ts'
import { runCheck } from '../src/check.ts'
import type { Ruleset } from '../src/shared/rules.ts'

const here = dirname(fileURLToPath(import.meta.url))
const rulesPath = join(here, '..', 'rules', 'archive-check.yaml')

async function loadPack(): Promise<Ruleset> {
  return loadRuleset(await readFile(rulesPath, 'utf8'))
}

function runOptions(overrides: { checkedAt?: string; disabledRules?: string[]; onlyRules?: string[] } = {}) {
  return {
    plugin: 'dsh-archive-check',
    checkedAt: overrides.checkedAt ?? '2026-12-14T00:00:00.000Z',
    disabledRules: overrides.disabledRules ?? [],
    onlyRules: overrides.onlyRules ?? [],
  }
}

async function run(material: unknown, overrides: Parameters<typeof runOptions>[0] = {}, ruleset?: Ruleset) {
  const pack = ruleset ?? (await loadPack())
  return runCheck(parseMaterial(JSON.stringify(material), 'inline'), pack, runOptions(overrides))
}

const DUPLICATE = {
  year: 2026,
  items: [
    { 档号: 'A-1', 题名: 'x' },
    { 档号: 'A-1', 题名: 'y' },
  ],
}

describe('regression: rule selection and dates', () => {
  it('does not execute a disabled rule', async () => {
    const report = await run(DUPLICATE, { disabledRules: ['AR-002'] })
    expect(report.issues.filter((issue) => issue.ruleId === 'AR-002')).toHaveLength(0)
    expect(report.skipped.some((entry) => entry.rule === 'AR-002')).toBe(true)
  })

  it('runs only the selected rule', async () => {
    const report = await run(DUPLICATE, { onlyRules: ['AR-002'] })
    expect(report.issues.length).toBeGreaterThan(0)
    expect(report.issues.every((issue) => issue.ruleId === 'AR-002')).toBe(true)
  })

  it('uses the local calendar date for today', () => {
    const iso = new Date(2026, 9, 6, 0, 30).toISOString()
    expect(localDate(iso)).toBe('2026-10-06')
  })

  it('computes the transfer deadline in calendar years', async () => {
    const pack = await loadPack()
    const ruleset: Ruleset = {
      ...pack,
      rules: pack.rules.map((rule) =>
        rule.id === 'AR-007' ? { ...rule, params: { ...rule.params, transferAfterYears: 20 } } : rule,
      ),
    }
    const material = {
      year: 2026,
      items: [
        { 档号: 'A', 题名: 'due', 形成日期: '2006-12-14' },
        { 档号: 'B', 题名: 'not-due', 形成日期: '2006-12-15' },
      ],
    }
    const checkedAt = new Date(2026, 11, 14, 12, 0).toISOString()
    const report = await run(material, { checkedAt, onlyRules: ['AR-007'] }, ruleset)
    const issues = report.issues.filter((issue) => issue.ruleId === 'AR-007')
    expect(issues).toHaveLength(1)
    expect(issues[0]?.found).toContain('2006-12-14')
  })
})
