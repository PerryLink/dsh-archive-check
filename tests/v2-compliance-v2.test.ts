import { describe, it, expect } from 'vitest';
import { runArchiveComplianceV2 } from '../src/v2-compliance-v2.js';

describe('dsh-archive-check v2 compliance', () => {
  it('enforces offlineOnly PII guard and validates retention period', () => {
    expect(() =>
      runArchiveComplianceV2(
        { docId: 'AR-1', text: 'Personnel dossier', fields: { retentionPeriod: '30y' } },
        undefined,
        { asOfDate: '2026-06-01', offlineOnly: true, remoteLlmAllowed: true },
      ),
    ).toThrow(/offlineOnly/);

    const res = runArchiveComplianceV2(
      { docId: 'AR-2', text: 'Case file', fields: { retentionPeriod: '' } },
      undefined,
      { asOfDate: '2026-06-01' },
    );
    expect(res.offlineOnlyEnforced).toBe(true);
    expect(res.passedDeterministicGate).toBe(false);
  });
});
