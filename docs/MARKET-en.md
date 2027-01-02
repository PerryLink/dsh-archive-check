# dsh-archive-check (Marketplace Details)

## Summary

Offline, read-only DeepSeek Harness checker plugin for archivists and administrative staff. Evaluates JSON/YAML archival filing registers row by row against 7 data-driven rules (`AR-001`–`AR-007`), covering required metadata fields, archival code uniqueness, numeric item sequence continuity, retention vocabulary, formation dates, and transfer deadlines.

## Try This First

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

## Core Tool & Capabilities

| Tool | Risk Level | Description |
|---|---|---|
| `archive_check` | R0 (Offline read-only) | Evaluates a JSON/YAML filing register against `AR-001`–`AR-007` and returns `findings`, `skipped`, `warnings`, and a disclaimer |

- **Mechanical code & sequence checks (`AR-002`, `AR-004`)**: Checks whitespace-insensitive archival code uniqueness and purely numeric item sequence continuity.
- **Configurable retention & transfer terms (`AR-003`, `AR-007`)**: Separates unknown terms from institutional `retentionTerms` and checks transfer deadlines via `transferAfterYears` (e.g., 20 or 10 years).
- **Evidence-capped severities & explicit skips**: `derived-from-principle` caps at `warn` and `institutional-configuration` caps at `info`; unconfigured institutional lists explicitly report `skipped`.

## Privacy & Security Boundaries

- **Dual-axis privacy notice**: Axis 1 Execution Isolation: `Plugin Local-Only` (zero plugin network calls) × Axis 2 E2E Data Boundary: `Egress: Unknown (Host-Managed)`.
- **Read-only & discrepancy aid only**: `network: false`, `writes: []`, `external: []`; never modifies files or issues legal compliance verdicts.

## Compatibility

- DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- Node.js `^24.22.3 || >=26.13.1`
- License: Apache-2.0
