# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Aviso de privacidad en dos ejes**: `Eje 1 Aislamiento de ejecución: Plugin Local-Only (cero red)` × `Eje 2 Frontera de datos E2E: Egress: Unknown (Host-Managed)`.

Verifica registros de archivo fila por fila en cuanto a integridad de metadatos, unicidad de código de archivo, continuidad secuencial, plazos de conservación y fechas de formación frente a un paquete de reglas versionado (AR-001…AR-007).

![Tarjeta de herramienta dsh-archive-check](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Descripción general

`dsh-archive-check` es un complemento local de solo lectura de DeepSeek Harness (DSH) para archivistas y personal administrativo. Evalúa registros JSON/YAML (`fonds`, `year` y filas) con `rules/archive-check.yaml`, señalando fila y columna exactas en campos obligatorios, unicidad de códigos, saltos de numeración, vocabulario institucional de conservación, fechas y plazos de transferencia.

## Inicio rápido

### 1. Instala el complemento

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. Ejecuta con el ejemplo incluido

Pide a DeepSeek Harness en el chat:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

O ejecuta el script del repositorio:

```bash
node samples/quickstart/run.mjs --check
```

Evalúa `samples/quickstart/input/AR-001-unsafe.json` e informa hallazgos y entradas `skipped`.

![Ejemplo de inicio rápido dsh-archive-check](docs/assets/quickstart.png)

## Capacidades principales

- **7 reglas basadas en datos (AR-001…AR-007)**: Definidas en `rules/archive-check.yaml` y validadas al cargar.
- **Verificación mecánica de códigos y secuencias**: `AR-002` valida unicidad ignorando espacios; `AR-004` detecta duplicados y saltos en números de elemento puramente numéricos.
- **Conservación y transferencia configurables**: `AR-003` separa términos desconocidos de los ajenos a `retentionTerms`; `AR-007` señala vencimientos según `transferAfterYears`.
- **Severidad acotada por evidencia y sin aprobaciones silenciosas**: `derived-from-principle` tope `warn`, `institutional-configuration` tope `info`; las listas sin configurar se reportan en `skipped`.

## Cómo funciona

Se ejecuta completamente sin conexión como ESM de solo lectura sin llamadas de red ni a modelos externos, evaluando `AR-001…AR-007` y devolviendo `findings`, `skipped`, `warnings` y descargo de responsabilidad.

![Flujo de trabajo dsh-archive-check](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `archive_check` | R0 (Solo lectura) | Evalúa registros JSON/YAML con AR-001…AR-007 y devuelve informe estructurado de discrepancias |

Consulta [docs/configuration.md](docs/configuration.md) para las 7 reglas y sus parámetros.

## Configuración

Funciona con `rules/archive-check.yaml`. Sobrescribe `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` o `timeoutMs` (predeterminado `120000`) en `cordis.patch.yml`. Detalles completos en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y sin conexión**: Nunca modifica registros originales, no realiza llamadas de red ni invoca modelos externos.
- **Solo apoyo de discrepancias**: Señala diferencias literales y estructurales sin emitir dictámenes legales ni asignar plazos de conservación.
- **Límites de formato**: `AR-005` reporta fechas en numerales chinos como no analizables; `AR-004` verifica continuidad solo en números puramente numéricos.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado al modo predeterminado PTC `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Verificador local de reglas de solo lectura
<!-- /automd:compat -->

## Extensiones y uso avanzado

- Convierte registros Excel a JSON/YAML en el chat antes de invocar `archive_check`.
- Configura `AR-007` `transferAfterYears` según el nivel del archivo receptor (`20` o `10` años).
- Instálalo junto al paquete `gongwen` mediante `dsh-check-pack` (`./install-pack.sh --pack gongwen`).

## FAQ

**P: ¿Pasan en silencio `requiredFields` o `retentionTerms` si no se configuran?**
R: No. Ambos vienen vacíos por defecto y se listan explícitamente en `skipped`.

**P: ¿Detecta `AR-002` códigos duplicados que solo difieren por espacios?**
R: Sí. Los espacios en blanco se ignoran al comparar unicidad.

**P: ¿Se modifican o suben mis archivos de archivo?**
R: No. El complemento es estrictamente local y de solo lectura.

## Ecosistema e interoperabilidad

- Parte del paquete de dominio `gongwen` en `dsh-check-pack`.
- Explora todos los complementos PerryLink DSH en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado bajo [Apache-2.0](LICENSE).
