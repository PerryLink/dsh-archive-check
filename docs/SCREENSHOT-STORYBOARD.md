# dsh-archive-check 截图分镜与视觉素材清单

## 现有实机与视觉资产

| 资产路径 | 用途 | 备注 |
|---|---|---|
| `docs/assets/dsh-archive-check-tool-card-2026-12-14.png` | 工具卡片主图 | 展示 `archive_check` 7 条规则核对摘要与分级定位 |
| `docs/assets/quickstart.png` | 快速上手示例截图 | 基于 `samples/quickstart/input/AR-001-unsafe.json` |
| `docs/assets/dsh-archive-check-flow-v5-light.svg` | 工作流程图 | 展示归档登记表解析 -> `AR-001`–`AR-007` 核对 -> `findings` / `skipped` 输出 |

## 推荐分镜（如重新采集）

1. **分镜 1 — 自带样例首跑**：输入 `samples/quickstart/input/AR-001-unsafe.json`，展示命中差异与未配置规则的 `skipped` 清单。
2. **分镜 2 — 档号查重与件号跳号**：展示 `AR-002`（忽略空白查重）与 `AR-004`（纯数字件号跳号）定位效果。
3. **分镜 3 — 机构期限表与移交到期**：展示配置 `retentionTerms` 与 `transferAfterYears` 后的 `AR-003`、`AR-007` 核对输出。
