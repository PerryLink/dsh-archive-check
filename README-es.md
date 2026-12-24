# dsh-archive-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

Revisa fila por fila los registros de archivo para comprobar la integridad de los metadatos, la unicidad del código archivístico, la continuidad numérica de secuencia, los plazos de conservación y las fechas de formación mediante un paquete de reglas versionado (AR-001…AR-007).

![dsh-archive-check tool card](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Resumen

`dsh-archive-check` es un plugin verificador local y de solo lectura para DeepSeek Harness (DSH) dirigido a archivistas y personal administrativo. Evalúa registros archivísticos en JSON/YAML (`fonds`, `year` y filas de elementos) frente a `rules/archive-check.yaml`, mostrando discrepancias exactas por fila y columna en campos de metadatos obligatorios, unicidad del código archivístico, huecos en secuencias numéricas, vocabularios institucionales de conservación, fechas de formación y plazos de transferencia.

## Inicio rápido

### 1. Instalar el plugin

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. Ejecutar con el ejemplo incluido

Pregunta a DeepSeek Harness en el chat:

> Ejecuta esta comprobación sobre el ejemplo incluido e indica cuántos problemas se encontraron y sus niveles de severidad.

O ejecuta el script de inicio rápido del repositorio:

```bash
node samples/quickstart/run.mjs --check
```

El plugin evalúa `samples/quickstart/input/AR-001-unsafe.json` e informa los hallazgos junto con entradas `skipped` explícitas.

![dsh-archive-check quickstart example](docs/assets/quickstart.png)

## Capacidades principales

- **7 reglas basadas en datos (AR-001…AR-007)**: Definidas en `rules/archive-check.yaml` y validadas al cargar, permitiendo cambiar reglas sin modificar código.
- **Comprobaciones mecánicas de ID y secuencia**: `AR-002` verifica la unicidad del código archivístico ignorando espacios; `AR-004` detecta duplicados y huecos en secuencias puramente numéricas.
- **Plazos configurables de conservación y transferencia**: `AR-003` separa términos irreconocibles de términos fuera de tu lista institucional `retentionTerms` (también pasable por llamada); `AR-007` señala registros que superan `transferAfterYears`.
- **Severidades limitadas por evidencia y sin aprobaciones silenciosas**: `derived-from-principle` tiene tope `warn` e `institutional-configuration` tiene tope `info`; las listas institucionales sin configurar reportan `skipped` en lugar de aprobarse silenciosamente.

## Cómo funciona

Ejecutándose completamente sin conexión como ESM de solo lectura sin llamadas de red ni LLM, la herramienta analiza el registro, ejecuta `AR-001…AR-007` y devuelve `findings`, `skipped`, `warnings` estructurados y un descargo obligatorio.

![dsh-archive-check workflow](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `archive_check` | R0 (Solo lectura) | Evalúa registros archivísticos JSON/YAML frente a AR-001…AR-007 y devuelve un informe estructurado de discrepancias |

Consulta [docs/configuration.md](docs/configuration.md) para las 7 reglas y parámetros por regla (`requiredFields`, `retentionTerms`, `checkSequence`, `requireHeader`, `transferAfterYears`, `requireFormedAt`).

## Configuración

Funciona listo para usar con `rules/archive-check.yaml`. Sobrescribe `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` o `timeoutMs` (por defecto `120000`) en `cordis.patch.yml`. Todos los detalles están en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y sin conexión**: Nunca modifica registros fuente, no realiza llamadas de red ni invoca modelos externos.
- **Solo ayuda para discrepancias**: Señala diferencias literales y estructurales sin emitir dictámenes legales ni asignar plazos de conservación.
- **Límites de formato**: `AR-005` señala fechas con numerales chinos como no analizables; `AR-004` comprueba la continuidad únicamente en números de elemento puramente numéricos.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Offline read-only rule checker
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **6,016** (2026-10-07 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-archive-check); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Convierte registros Excel a JSON/YAML en el chat antes de invocar `archive_check`.
- Configura `AR-007` `transferAfterYears` según el nivel del archivo receptor (p. ej., `20` para archivos centrales/provinciales, `10` para archivos de condado).
- Instálalo junto con otros verificadores de documentos oficiales mediante [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) (`./install-pack.sh --pack gongwen`).

## Preguntas frecuentes

**P: ¿Se aprobarán silenciosamente `requiredFields` o `retentionTerms` sin configurar?**
R: No. Ambos están vacíos por defecto y reportan explícitamente `skipped` hasta configurarse (`AR-003` también acepta términos puntuales al invocar).

**P: ¿`AR-002` detecta códigos archivísticos duplicados que solo difieren en espacios?**
R: Sí. Los espacios en blanco se ignoran al comparar unicidad.

**P: ¿Se modifican o suben mis archivos archivísticos?**
R: No. El plugin es estrictamente local y de solo lectura.

## Ecosistema e interoperabilidad

- Forma parte del paquete de dominio `gongwen` en [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack).
- Explora los 99 plugins DSH de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Con licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
