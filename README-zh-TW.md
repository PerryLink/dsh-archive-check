# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **隱私雙軸聲明**：`軸1 執行隔離：Plugin Local-Only（外掛零外聯）` × `軸2 端到端資料邊界：Egress: Unknown (Host-Managed)`（非 `E2E-Airgapped` 自證，取決於宿主機模型端點）。

逐列核對歸檔登記表的著錄完整性、檔號唯一性、件號連續性、保管期限用詞與形成日期，按版本化規則包（AR-001…AR-007）輸出可追溯差異清單。

![dsh-archive-check 工具卡片](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## 簡介

`dsh-archive-check` 是面向檔案員與辦公室文秘的 DeepSeek Harness（DSH）純本機核查外掛。它唯讀解析 JSON/YAML 歸檔登記表（包含全宗、年度與逐筆歸檔條目），依據隨包規則包 `rules/archive-check.yaml` 自動核對必填著錄欄位、檔號唯一性、純數字件號連續性、本機構保管期限用詞、形成日期與登記年度一致性以及移交到期提醒，為人工覆核提供精準列號與欄名定位。

## 快速上手

### 1. 安裝外掛

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. 使用內建範例試跑

在 DeepSeek Harness 對話中直接輸入：

> 用自帶範例跑一次這項檢查，告訴我發現了幾條問題、分別是什麼級別。

或在本倉庫執行內建快速驗證腳本：

```bash
node samples/quickstart/run.mjs --check
```

外掛將讀取內建範例 `samples/quickstart/input/AR-001-unsafe.json`，傳回命中差異條目與未設定規則的 `skipped` 清單。

![dsh-archive-check 快速上手範例](docs/assets/quickstart.png)

## 核心能力

- **7 條資料化規則（AR-001…AR-007）**：規則集中在 `rules/archive-check.yaml`，載入期自動驗證規則包結構，換規則無需改程式碼。
- **檔號與件號機械驗證**：`AR-002` 忽略空白字元檢查同一登記範圍內檔號唯一性；`AR-004` 核對純數字件號的唯一性與連續性，迅速定位漏登記或跳號。
- **保管期限與移交期限按需設定**：`AR-003` 區分無法辨識的期限用詞與不在本機構期限表中的用詞；`AR-007` 按接收館級別（如 20 年/10 年）核對移交到期情況。
- **證據分級與空清單保護**：`derived-from-principle` 封頂 `warn`，`institutional-configuration` 封頂 `info`；未設定必填欄位或期限表時顯式列入 `skipped`，絕不靜默通過。

## 工作原理

外掛以純 ESM 本機唯讀模式運作，無網路請求、不呼叫模型：讀取歸檔登記表後按 `AR-001…AR-007` 逐條評估，彙總 `findings`、`skipped`、`warnings` 與免責聲明傳回對話。

![dsh-archive-check 工作流程圖](docs/assets/dsh-archive-check-flow-v5-light.svg)

## 命令、工具與介面

| 工具名 | 風險等級 | 作用 |
|---|---|---|
| `archive_check` | R0（唯讀） | 讀取歸檔登記表 JSON/YAML，執行 AR-001…AR-007 並傳回結構化核對報告與解析提示 |

7 條規則詳情與規則級參數見 [docs/configuration.md](docs/configuration.md)。

## 設定

預設開箱即用，載入 `rules/archive-check.yaml`。可在 `cordis.patch.yml` 中按需覆寫 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 與 `timeoutMs`（預設 `120000`）。完整設定與規則級參數說明見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本機唯讀**：僅讀取使用者提供的 JSON/YAML 登記表，不修改原件、不聯網、不呼叫外部模型。
- **僅列字面與結構差異**：報告不作合規裁決或責任認定，也不判斷具體檔案應劃歸哪一保管期限或年度。
- **日期與件號格式邊界**：`AR-005` 不解析中文漢字日期，將明確報「無法解析」；`AR-004` 僅對純數字件號檢查連續性。

## 相容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） · Node.js `^24.22.3 || >=26.13.1` · 純本機唯讀規則核查
<!-- /automd:compat -->

## 擴充與進階

- 若登記表為 Excel，可先在對話中轉為 JSON/YAML 再呼叫 `archive_check`。
- 針對不同級別檔案館，可在規則包中設定 `AR-007` 的 `transferAfterYears`（中央/省/副省級館通常為 `20`，縣級館為 `10`）。
- 如需批次部署公文與政務核查套件，可透過 `dsh-check-pack` 執行 `./install-pack.sh --pack gongwen`。

## FAQ

**Q：沒設定必填著錄欄位或保管期限表時，會直接顯示「全部通過」嗎？**
A：不會。`AR-001` 的 `requiredFields` 與 `AR-003` 的 `retentionTerms` 出廠均為空，未設定時會明確列入 `skipped` 並說明原因。

**Q：兩筆記錄的檔號只是中間多了一個空格，能查出來重複嗎？**
A：可以，`AR-002` 比較檔號時會自動忽略空白字元。

**Q：原件會被改動或上傳嗎？**
A：不會，外掛全程本機唯讀，零網路請求。

## 生態與互通

- 屬於 `dsh-check-pack` 的 `gongwen`（公文與政務）分域成員之一。
- 瀏覽全部 PerryLink 外掛請見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

`pnpm run check` 將依序執行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本倉庫採用 [Apache-2.0](LICENSE) 授權條款開源。
