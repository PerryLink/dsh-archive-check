# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **プライバシー二軸宣言**：`軸1 実行隔離：Plugin Local-Only（プラグイン通信なし）` × `軸2 E2E データ境界：Egress: Unknown (Host-Managed)`（ホスト側モデルエンドポイントに依存）。

アーカイブ登録台帳を行単位で検査し、書誌項目の網羅性・文書番号の一意性・連番の連続性・保存年限用語・作成日をバージョン管理ルールパック（AR-001…AR-007）で検証して追跡可能な差異リストを出力します。

![dsh-archive-check ツールカード](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## 概要

`dsh-archive-check` はアーカイブ担当者・事務担当者向けの完全ローカル読み取り専用 DeepSeek Harness（DSH）プラグインです。JSON/YAML 形式の登録台帳を `rules/archive-check.yaml` に照合し、必須項目・文書番号重複・数値連番の欠番・組織保存年限語彙・作成日整合性・移管期限を行・列単位で報告します。

## クイックスタート

### 1. プラグインをインストール

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. 同梱サンプルで実行

DeepSeek Harness のチャットで次のように入力します：

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

または同梱スクリプトを実行します：

```bash
node samples/quickstart/run.mjs --check
```

`samples/quickstart/input/AR-001-unsafe.json` を評価し、検出項目と未設定ルールの `skipped` リストを返却します。

![dsh-archive-check クイックスタート例](docs/assets/quickstart.png)

## 主な機能

- **7 つのデータ駆動ルール（AR-001…AR-007）**：`rules/archive-check.yaml` で管理され、ロード時に構造検証されるためコード変更なしでルール差替え可能です。
- **文書番号・連番の機械検証**：`AR-002` は空白を無視して文書番号の重複を検出し、`AR-004` は数値件番号の重複と飛び番を検出します。
- **保存年限と移管期限の設定**：`AR-003` は未定義語彙と組織期限表外の語彙を区別し、`AR-007` は `transferAfterYears`（例：20 年/10 年）で移管期限を確認します。
- **根拠に基づく重要度上限とサイレントパス防止**：`derived-from-principle` は `warn`、`institutional-configuration` は `info` が上限。未設定の組織リストは `skipped` として明示報告します。

## 動作の仕組み

ネットワーク通信や外部モデル呼び出しを一切行わない純 ESM 読み取り専用で動作し、`AR-001…AR-007` を評価して `findings`・`skipped`・`warnings` と免責注記を返却します。

![dsh-archive-check ワークフロー](docs/assets/dsh-archive-check-flow-v5-light.svg)

## コマンド・ツール・UI

| ツール | リスクレベル | 用途 |
|---|---|---|
| `archive_check` | R0（読み取り専用） | JSON/YAML 登録台帳を AR-001…AR-007 で評価し構造化差異レポートを返却 |

全 7 ルールとルール別パラメータは [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

`rules/archive-check.yaml` でそのまま動作します。`cordis.patch.yml` で `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes`、`timeoutMs`（既定 `120000`）を上書き可能です。詳細は [docs/configuration.md](docs/configuration.md) をご覧ください。

## セキュリティ境界・権限・既知の制限

- **完全ローカル・読み取り専用**：元ファイルを変更せず、ネットワーク通信や外部モデル呼び出しを行いません。
- **差異検出補助のみ**：法令適合性判断や保存年限の決定は行いません。
- **形式境界**：`AR-005` は漢数字日付を解析不能として明示報告し、`AR-004` は純数値件番号のみ連続性検査を行います。

## 互換性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） · Node.js `^24.22.3 || >=26.13.1` · オフライン読み取り専用ルールチェッカー
<!-- /automd:compat -->

## 拡張と高度な使い方

- Excel 台帳はチャット上で JSON/YAML へ変換してから `archive_check` に渡せます。
- 移管先公文書館の区分に応じて `AR-007` の `transferAfterYears`（20 年 / 10 年等）を設定できます。
- `dsh-check-pack` の `./install-pack.sh --pack gongwen` で公文書チェック群と一括導入できます。

## FAQ

**Q：`requiredFields` や `retentionTerms` が未設定でも合格になりますか？**
A：いいえ。既定では空であり、未設定時は理由付きで `skipped` に記録されます。

**Q：空白の有無だけが異なる文書番号の重複も検出できますか？**
A：はい。`AR-002` は空白文字を無視して重複判定を行います。

**Q：元ファイルが変更・アップロードされることはありますか？**
A：ありません。完全ローカル・読み取り専用です。

## エコシステムと相互運用

- `dsh-check-pack` の `gongwen` ドメインパック所属プラグインです。
- すべての PerryLink プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

`pnpm run check` は `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` を実行します。

ライセンスは [Apache-2.0](LICENSE) です。
