# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Aviso de privacidade em dois eixos**: `Eixo 1 Isolamento de execução: Plugin Local-Only (zero rede)` × `Eixo 2 Fronteira de dados E2E: Egress: Unknown (Host-Managed)`.

Verifica registros de arquivamento linha por linha quanto à completude de metadados, unicidade de código de arquivo, continuidade sequencial, termos de guarda e datas de formação com um pacote versionado de regras (AR-001…AR-007).

![Cartão da ferramenta dsh-archive-check](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Visão geral

`dsh-archive-check` é um plugin local somente leitura do DeepSeek Harness (DSH) para arquivistas e equipe administrativa. Avalia registros JSON/YAML com `rules/archive-check.yaml`, apontando linha e coluna exatas para campos obrigatórios, unicidade de códigos, lacunas numéricas, vocabulário institucional de guarda, datas e prazos de recolhimento.

## Início rápido

### 1. Instale o plugin

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. Execute com o exemplo incluído

Peça ao DeepSeek Harness no chat:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Ou execute o script do repositório:

```bash
node samples/quickstart/run.mjs --check
```

Avalia `samples/quickstart/input/AR-001-unsafe.json` e retorna achados e entradas `skipped`.

![Exemplo de início rápido dsh-archive-check](docs/assets/quickstart.png)

## Capacidades principais

- **7 regras orientadas a dados (AR-001…AR-007)**: Definidas em `rules/archive-check.yaml` e validadas ao carregar.
- **Verificação mecânica de códigos e sequências**: `AR-002` verifica unicidade ignorando espaços; `AR-004` detecta duplicatas e saltos em números puramente numéricos.
- **Guarda e recolhimento configuráveis**: `AR-003` diferencia termos desconhecidos dos fora de `retentionTerms`; `AR-007` sinaliza vencimentos segundo `transferAfterYears`.
- **Severidade limitada por evidência e sem aprovações silenciosas**: `derived-from-principle` teto `warn`, `institutional-configuration` teto `info`; listas não configuradas entram em `skipped`.

## Como funciona

Executa totalmente offline como ESM somente leitura, sem chamadas de rede nem modelos externos, avaliando `AR-001…AR-007` e retornando `findings`, `skipped`, `warnings` e aviso legal.

![Fluxo de trabalho dsh-archive-check](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `archive_check` | R0 (Somente leitura) | Avalia registros JSON/YAML com AR-001…AR-007 e retorna relatório estruturado de discrepâncias |

Veja [docs/configuration.md](docs/configuration.md) para todas as 7 regras e parâmetros.

## Configuração

Pronto para uso com `rules/archive-check.yaml`. Substitua `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Detalhes completos em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e offline**: Nunca altera registros originais, sem rede nem modelos externos.
- **Apenas apoio de discrepâncias**: Aponta diferenças literais e estruturais sem emitir parecer legal nem definir prazos de guarda.
- **Limites de formato**: `AR-005` sinaliza datas em numerais chineses como não analisáveis; `AR-004` verifica continuidade apenas em números puramente numéricos.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo padrão PTC `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador local de regras somente leitura
<!-- /automd:compat -->

## Extensões e uso avançado

- Converta registros Excel para JSON/YAML no chat antes de chamar `archive_check`.
- Configure `AR-007` `transferAfterYears` conforme o nível do arquivo receptor (`20` ou `10` anos).
- Instale com o pacote `gongwen` via `dsh-check-pack` (`./install-pack.sh --pack gongwen`).

## FAQ

**P: `requiredFields` ou `retentionTerms` não configurados passam em silêncio?**
R: Não. Ambos começam vazios e aparecem explicitamente em `skipped`.

**P: `AR-002` detecta códigos duplicados que diferem apenas por espaços?**
R: Sim. Espaços em branco são ignorados na comparação.

**P: Meus arquivos são modificados ou enviados para fora?**
R: Não. O plugin é estritamente local e somente leitura.

## Ecossistema e interoperabilidade

- Parte do pacote de domínio `gongwen` em `dsh-check-pack`.
- Veja todos os plugins PerryLink DSH em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).
