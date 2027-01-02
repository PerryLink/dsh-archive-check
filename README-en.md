# dsh-archive-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Check archival filing registers row by row for metadata completeness, archival code uniqueness, item sequence continuity, retention terms, and formation dates against a versioned rule pack (AR-001…AR-007).

![dsh-archive-check tool card](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Overview

`dsh-archive-check` is a local, read-only DeepSeek Harness (DSH) checker plugin for archivists and administrative staff. It evaluates JSON/YAML archival registers (`fonds`, `year`, and item rows) against `rules/archive-check.yaml`, surfacing exact row-and-column discrepancies across required metadata fields, archival code uniqueness, numeric sequence gaps, institutional retention vocabularies, formation dates, and transfer deadlines.

## Quick Start

### 1. Install the plugin

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### Try this first after install

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Bundled sample: `samples/quickstart/input/AR-001-unsafe.json`)*


### 2. Run with the bundled sample

Ask DeepSeek Harness in chat:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Or run the repository quickstart script:

```bash
node samples/quickstart/run.mjs --check
```

The plugin evaluates `samples/quickstart/input/AR-001-unsafe.json` and reports findings alongside explicit `skipped` entries.

![dsh-archive-check quickstart example](docs/assets/quickstart.png)

## Core Capabilities

- **7 data-driven rules (AR-001…AR-007)**: Defined in `rules/archive-check.yaml` and validated on load, allowing rule swaps without code changes.
- **Mechanical ID & sequence checks**: `AR-002` checks archival code uniqueness ignoring whitespace; `AR-004` detects duplicates and gaps in purely numeric item sequences.
- **Configurable retention & transfer terms**: `AR-003` separates unrecognizable retention terms from terms outside your institutional `retentionTerms` list (also passable per call); `AR-007` flags records past your configured `transferAfterYears`.
- **Evidence-capped severities & no silent passes**: `derived-from-principle` caps at `warn` and `institutional-configuration` caps at `info`; unconfigured institutional lists report `skipped` rather than passing silently.

## How It Works

Running entirely offline as read-only ESM with zero network or LLM calls, the tool parses the register, runs `AR-001…AR-007`, and outputs structured `findings`, `skipped`, `warnings`, and a mandatory disclaimer.

![dsh-archive-check workflow](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Commands, Tools & UI

| Tool | Risk Level | Purpose |
|---|---|---|
| `archive_check` | R0 (Read-only) | Evaluates JSON/YAML archival registers against AR-001…AR-007 and returns a structured discrepancy report |

See [docs/configuration.md](docs/configuration.md) for all 7 rules and rule-level parameters (`requiredFields`, `retentionTerms`, `checkSequence`, `requireHeader`, `transferAfterYears`, `requireFormedAt`).

## Configuration

Works out of the box with `rules/archive-check.yaml`. Override `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, or `timeoutMs` (default `120000`) in `cordis.patch.yml`. Full details are in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only & offline**: Never modifies source registers, makes zero network calls, and calls no external models.
- **Discrepancy aid only**: Flags literal and structural differences without issuing legal compliance rulings or assigning retention periods.
- **Format boundaries**: `AR-005` flags Chinese-numeral dates as unparseable; `AR-004` checks sequence continuity on purely numeric item numbers only.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · Offline read-only rule checker
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **6,016** (2026-10-07 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-archive-check); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Convert Excel registers to JSON/YAML in chat before invoking `archive_check`.
- Configure `AR-007` `transferAfterYears` per receiving archive tier (e.g., `20` for central/provincial archives, `10` for county archives).
- Install alongside other official-document checkers via [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack gongwen`).

## FAQ

**Q: Will unconfigured `requiredFields` or `retentionTerms` pass silently?**
A: No. Both default to empty and explicitly report `skipped` until configured (and `AR-003` also accepts one-off terms at call time).

**Q: Does `AR-002` catch duplicate archival codes that differ only by spaces?**
A: Yes. Whitespace is ignored during uniqueness comparison.

**Q: Are my archival files ever modified or uploaded?**
A: No. The plugin is strictly local and read-only.

## Ecosystem & Interoperability

- Part of the `gongwen` domain pack in [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack).
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

`pnpm run check` executes `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
