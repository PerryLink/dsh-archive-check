# dsh-archive-check 配置与规则参考

## 插件配置项（Schemastery `Config`）

在 `cordis.patch.yml` 或宿主配置中覆盖以下字段（定义于 `src/config.ts`）：

| 键 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `rulesFile` | `string` | `rules/archive-check.yaml` | 规则库文件路径（相对插件根目录） |
| `disabledRules` | `string[]` | `[]` | 停用的规则 ID 列表；停用项会显式列入 `skipped` |
| `onlyRules` | `string[]` | `[]` | 仅执行指定的规则 ID；留空表示执行全部规则 |
| `skipNotes` | `string` | `""` | 附加到每条 `skipped` 说明后的备注文本 |
| `timeoutMs` | `number` | `120000` | 工具协作式超时预算（毫秒） |

## 规则一览（AR-001…AR-007）

| 规则 | 核对内容 | 严重级 | 依据类别 | 默认状态 |
|---|---|---|---|---|
| `AR-001` | 每条记录是否填写本机构配置的必填著录栏目（`requiredFields`） | `info` | `institutional-configuration` | 默认 `skipped`（`requiredFields` 为空） |
| `AR-002` | 档号在同一登记范围内唯一（忽略空白字符） | `warn` | `derived-from-principle` | 启用 |
| `AR-003` | 保管期限使用本机构期限表用词（`retentionTerms`） | `info` | `institutional-configuration` | 默认 `skipped`（`retentionTerms` 为空；支持调用时传入） |
| `AR-004` | 纯数字件号在同一登记范围内唯一且连续无缺号（`checkSequence`） | `warn` | `derived-from-principle` | 启用 |
| `AR-005` | 形成日期可解析且年度与登记年度一致 | `warn` | `derived-from-principle` | 启用 |
| `AR-006` | 登记表声明全宗（`fonds`）与年度（`year`）（`requireHeader`） | `warn` | `derived-from-principle` | 启用 |
| `AR-007` | 形成日期是否超过本机构移交期限（`transferAfterYears`） | `info` | `institutional-configuration` | 默认 `skipped`（`transferAfterYears: 0`） |

## 规则级参数说明

- `AR-001` `requiredFields`：本机构必填著录栏目列表（如 `[档号, 题名, 保管期限, 责任者]`）。
- `AR-003` `retentionTerms`：本机构期限表合法用词（如 `[永久, 定期30年, 定期10年]`）。
- `AR-004` `checkSequence`：设为 `false` 可关闭纯数字件号连续性核对。
- `AR-006` `requireHeader`：登记表不含全宗或年度表头时可设为 `false`。
- `AR-007` `transferAfterYears` / `requireFormedAt`：按接收馆级别配置移交年限（中央/省/副省级馆通常为 `20`，县级馆为 `10`；`0` 表示不执行）；`requireFormedAt: true` 时缺失形成日期会直接报出而非跳过。
