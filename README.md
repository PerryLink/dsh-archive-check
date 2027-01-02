# dsh-archive-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **隐私双轴声明**：`轴1 执行隔离：Plugin Local-Only（插件零外联）` × `轴2 端到端数据边界：Egress: Unknown (Host-Managed)`（非 `E2E-Airgapped` 自证，取决于宿主机模型端点）。

逐行核对归档登记表的著录完整性、档号唯一性、件号连续性、保管期限用词与形成日期，按版本化规则包（AR-001…AR-007）输出可追溯差异清单。

![dsh-archive-check 工具卡片](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)


### 装完后第一句试试

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

## 简介

`dsh-archive-check` 是面向档案员与办公室文秘的 DeepSeek Harness（DSH）纯本地核查插件。它只读解析 JSON/YAML 归档登记表（包含全宗、年度与逐条归档条目），依据随包规则包 `rules/archive-check.yaml` 自动核对必填著录栏目、档号唯一性、纯数字件号连续性、本机构保管期限用词、形成日期与登记年度一致性以及移交到期提醒，为人工复核提供精准行号与栏名定位。

## 快速上手

### 1. 安装插件

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. 使用自带样例试跑

在 DeepSeek Harness 对话中直接输入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

或在本仓库运行自带快速验证脚本：

```bash
node samples/quickstart/run.mjs --check
```

插件将读取自带样例 `samples/quickstart/input/AR-001-unsafe.json`，返回命中差异条目与未配置规则的 `skipped` 清单。

![dsh-archive-check 快速上手示例](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **7 条数据化规则（AR-001…AR-007）**：规则集中在 `rules/archive-check.yaml`，加载期自动校验规则包结构，换规则无需改代码。
- **档号与件号机械校验**：`AR-002` 忽略空白字符检查同一登记范围内档号唯一性；`AR-004` 核对纯数字件号的唯一性与连续性，迅速定位漏登记或跳号。
- **保管期限与移交期限按需配置**：`AR-003` 区分不可识别的期限用词与不在本机构期限表中的用词（支持调用时临时传入）；`AR-007` 按接收馆级别（如 20 年/10 年）核对移交到期情况。
- **证据分级与空清单保护**：`derived-from-principle` 封顶 `warn`，`institutional-configuration` 封顶 `info`；未配置必填栏目或期限表时显式列入 `skipped`，绝不静默通过。

## 工作原理

插件以纯 ESM 本地只读模式运行，无网络请求、不调用模型：读取归档登记表后按 `AR-001…AR-007` 逐条评估，汇总 `findings`、`skipped`、`warnings` 与免责声明返回对话。

![dsh-archive-check 工作流程图](docs/assets/dsh-archive-check-flow-v5-light.svg)

## 命令、工具与界面

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `archive_check` | R0（只读） | 读取归档登记表 JSON/YAML，运行 AR-001…AR-007 并返回结构化核对报告与解析提示 |

7 条规则详情、规则级参数（`requiredFields`、`retentionTerms`、`checkSequence`、`requireHeader`、`transferAfterYears`、`requireFormedAt`）见 [docs/configuration.md](docs/configuration.md)。

## 配置

默认开箱即用，加载 `rules/archive-check.yaml`。可在 `cordis.patch.yml` 中按需覆盖 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 与 `timeoutMs`（默认 `120000`）。完整配置与规则级参数说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地只读**：仅读取用户交出的 JSON/YAML 登记表，不修改原件、不联网、不调用外部模型。
- **仅列字面与结构差异**：报告不作合规裁决或责任认定，也不判断具体文件应划归哪一保管期限或年度，结论留给档案审核人。
- **日期与件号格式边界**：`AR-005` 不解析中文汉字日期（如“二〇二六年三月十五日”），将明确报“无法解析”；`AR-004` 仅对纯数字件号检查连续性。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 纯本地只读规则核查
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**6,016**（2026-10-07 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-archive-check)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 若登记表为 Excel，可先在对话中转为 JSON/YAML 再调用 `archive_check`。
- 针对不同级别档案馆，可在规则包中配置 `AR-007` 的 `transferAfterYears`（中央/省/副省级馆通常为 `20`，县级馆为 `10`）。
- 如需批量部署公文与政务核查套件，可通过 [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) 运行 `./install-pack.sh --pack gongwen`。

## FAQ

**Q：没配置必填著录栏目或保管期限表时，会直接显示“全部通过”吗？**
A：不会。`AR-001` 的 `requiredFields` 与 `AR-003` 的 `retentionTerms` 出厂均为空，未配置时会明确列入 `skipped` 并说明原因。

**Q：两条记录的档号只是中间多了一个空格，能查出来重复吗？**
A：可以，`AR-002` 比较档号时会自动忽略空白字符。

**Q：原件会被改动或上传吗？**
A：不会，插件全程本地只读，零网络请求。

## 生态与互操作

- 属于 [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) 的 `gongwen`（公文与政务）分域成员之一。
- 浏览全部 99 个 PerryLink 插件请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

`pnpm run check` 将依次执行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
