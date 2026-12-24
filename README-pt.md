# dsh-archive-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

Verifica linha por linha registros de arquivo quanto à completude de metadados, unicidade do código arquivístico, continuidade da sequência numérica, prazos de guarda e datas de formação usando um pacote de regras versionado (AR-001…AR-007).

![dsh-archive-check tool card](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Visão geral

`dsh-archive-check` é um plugin verificador local e somente leitura para DeepSeek Harness (DSH), voltado a arquivistas e equipes administrativas. Ele avalia registros arquivísticos em JSON/YAML (`fonds`, `year` e linhas de itens) frente a `rules/archive-check.yaml`, exibindo discrepâncias exatas por linha e coluna em campos obrigatórios, unicidade de códigos arquivísticos, lacunas em sequências numéricas, vocabulários institucionais de guarda, datas de formação e prazos de transferência.

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. Executar com o exemplo incluído

Peça ao DeepSeek Harness no chat:

> Execute esta verificação no exemplo incluído e informe quantos problemas foram encontrados e seus níveis de severidade.

Ou execute o script de início rápido do repositório:

```bash
node samples/quickstart/run.mjs --check
```

O plugin avalia `samples/quickstart/input/AR-001-unsafe.json` e reporta achados junto com entradas `skipped` explícitas.

![dsh-archive-check quickstart example](docs/assets/quickstart.png)

## Recursos principais

- **7 regras orientadas a dados (AR-001…AR-007)**: Definidas em `rules/archive-check.yaml` e validadas na carga, permitindo trocar regras sem alterar código.
- **Verificações mecânicas de ID e sequência**: `AR-002` verifica a unicidade do código arquivístico ignorando espaços; `AR-004` detecta duplicatas e lacunas em sequências puramente numéricas.
- **Prazos configuráveis de guarda e transferência**: `AR-003` separa termos irreconhecíveis de termos fora da sua lista institucional `retentionTerms` (também passável por chamada); `AR-007` sinaliza registros que excedem `transferAfterYears`.
- **Severidades limitadas por evidência e sem aprovações silenciosas**: `derived-from-principle` tem teto `warn` e `institutional-configuration` tem teto `info`; listas institucionais não configuradas reportam `skipped` em vez de passarem silenciosamente.

## Como funciona

Executando totalmente offline como ESM somente leitura sem chamadas de rede ou LLM, a ferramenta analisa o registro, executa `AR-001…AR-007` e retorna `findings`, `skipped`, `warnings` estruturados e um aviso obrigatório.

![dsh-archive-check workflow](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `archive_check` | R0 (Somente leitura) | Avalia registros arquivísticos JSON/YAML contra AR-001…AR-007 e retorna um relatório estruturado de discrepâncias |

Consulte [docs/configuration.md](docs/configuration.md) para todas as 7 regras e parâmetros por regra (`requiredFields`, `retentionTerms`, `checkSequence`, `requireHeader`, `transferAfterYears`, `requireFormedAt`).

## Configuração

Funciona pronto para uso com `rules/archive-check.yaml`. Substitua `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Detalhes completos em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e offline**: Nunca modifica registros de origem, faz zero chamadas de rede e não invoca modelos externos.
- **Apenas auxílio para discrepâncias**: Aponta diferenças literais e estruturais sem emitir parecer jurídico nem definir prazos de guarda.
- **Limites de formato**: `AR-005` sinaliza datas em numerais chineses como não analisáveis; `AR-004` verifica continuidade apenas em números de item puramente numéricos.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Offline read-only rule checker
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **6,016** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-archive-check); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Converta registros Excel em JSON/YAML no chat antes de chamar `archive_check`.
- Configure `AR-007` `transferAfterYears` conforme o nível do arquivo receptor (ex.: `20` para arquivos centrais/provinciais, `10` para arquivos municipais/condados).
- Instale junto com outros verificadores de documentos oficiais via [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack gongwen`).

## Perguntas frequentes

**P: `requiredFields` ou `retentionTerms` não configurados passam silenciosamente?**
R: Não. Ambos começam vazios e reportam explicitamente `skipped` até serem configurados (`AR-003` também aceita termos avulsos na chamada).

**P: `AR-002` detecta códigos arquivísticos duplicados que diferem apenas por espaços?**
R: Sim. Espaços em branco são ignorados na comparação de unicidade.

**P: Meus arquivos arquivísticos são modificados ou enviados?**
R: Não. O plugin é estritamente local e somente leitura.

## Ecossistema e interoperabilidade

- Parte do pacote de domínio `gongwen` em [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack).
- Explore todos os 99 plugins DSH da PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
