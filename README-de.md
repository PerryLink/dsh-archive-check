# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Zwei-Achsen-Datenschutzhinweis**: `Achse 1 Ausführungsisolation: Plugin Local-Only (kein Netzwerk)` × `Achse 2 E2E-Datengrenze: Egress: Unknown (Host-Managed)`.

Prüft Archivregister zeilenweise auf Vollständigkeit der Metadaten, Eindeutigkeit der Archivnummern, lückenlose Laufnummern, Aufbewahrungsfristen und Entstehungsdaten anhand eines versionierten Regelpakets (AR-001…AR-007).

![dsh-archive-check Tool-Karte](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Überblick

`dsh-archive-check` ist ein lokales Nur-Lese-Plugin für DeepSeek Harness (DSH) für Archivare und Verwaltungsteams. Es prüft JSON/YAML-Archivregister gegen `rules/archive-check.yaml` und lokalisiert Abweichungen bei Pflichtfeldern, Archivnummern, Zahlenfolgen, Aufbewahrungsbegriffen, Entstehungsdaten und Abgabefristen nach Zeile und Spalte.

## Schnellstart

### 1. Plugin installieren

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. Mit dem mitgelieferten Beispiel ausführen

Fragen Sie DeepSeek Harness im Chat:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Oder führen Sie das Skript aus:

```bash
node samples/quickstart/run.mjs --check
```

Prüft `samples/quickstart/input/AR-001-unsafe.json` und gibt Befunde sowie `skipped`-Einträge aus.

![dsh-archive-check Schnellstartbeispiel](docs/assets/quickstart.png)

## Kernfunktionen

- **7 datengetriebene Regeln (AR-001…AR-007)**: In `rules/archive-check.yaml` definiert und beim Laden validiert.
- **Mechanische Code- & Sequenzprüfung**: `AR-002` ignoriert Leerzeichen bei der Eindeutigkeitsprüfung; `AR-004` erkennt Duplikate und Lücken in rein numerischen Laufnummern.
- **Konfigurierbare Aufbewahrungs- & Abgabefristen**: `AR-003` trennt unbekannte Begriffe von `retentionTerms`; `AR-007` prüft Fristen über `transferAfterYears`.
- **Evidenzgedeckelte Schweregrade & kein stilles Bestehen**: `derived-from-principle` max. `warn`, `institutional-configuration` max. `info`; unkonfigurierte Listen erscheinen explizit in `skipped`.

## Funktionsweise

Läuft vollständig offline als reines Nur-Lese-ESM ohne Netzwerk- oder Modellaufrufe, wertet `AR-001…AR-007` aus und liefert `findings`, `skipped`, `warnings` sowie einen Haftungshinweis.

![dsh-archive-check Ablauf](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Befehle, Werkzeuge & Oberfläche

| Werkzeug | Risikostufe | Zweck |
|---|---|---|
| `archive_check` | R0 (Nur Lesen) | Prüft JSON/YAML-Archivregister mit AR-001…AR-007 und gibt einen strukturierten Abweichungsbericht zurück |

Alle 7 Regeln und Parameter finden Sie in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Sofort einsatzbereit mit `rules/archive-check.yaml`. Überschreiben Sie `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` oder `timeoutMs` (Standard `120000`) in `cordis.patch.yml`. Details siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Nur Lesen & Offline**: Ändert keine Quelldateien, keine Netzwerkanfragen, keine externen Modelle.
- **Nur Abweichungshilfe**: Meldet formale Unterschiede ohne rechtliche Compliance-Bewertung oder Fristzuweisung.
- **Formatgrenzen**: `AR-005` meldet chinesische Zahlzeichen-Daten als nicht parsbar; `AR-004` prüft nur rein numerische Laufnummern.

## Kompatibilität

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Lokaler Offline-Regelprüfer (Nur Lesen)
<!-- /automd:compat -->

## Erweiterungen & fortgeschrittene Nutzung

- Wandeln Sie Excel-Register im Chat in JSON/YAML um, bevor Sie `archive_check` aufrufen.
- Konfigurieren Sie `AR-007` `transferAfterYears` je Archivstufe (`20` oder `10` Jahre).
- Zusammen mit dem `gongwen`-Paket über `dsh-check-pack` (`./install-pack.sh --pack gongwen`) installierbar.

## FAQ

**F: Bestehen unkonfigurierte `requiredFields` oder `retentionTerms` stillschweigend?**
A: Nein. Beide sind standardmäßig leer und werden explizit in `skipped` gemeldet.

**F: Erkennt `AR-002` doppelte Archivnummern mit unterschiedlichen Leerzeichen?**
A: Ja. Leerzeichen werden beim Vergleich ignoriert.

**F: Werden meine Archivdateien geändert oder hochgeladen?**
A: Nein. Das Plugin arbeitet strikt lokal und nur lesend.

## Ökosystem & Interoperabilität

- Teil des `gongwen`-Domänenpakets in `dsh-check-pack`.
- Alle PerryLink-DSH-Plugins finden Sie in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm run check
```

`pnpm run check` führt `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` aus.

Lizenziert unter [Apache-2.0](LICENSE).
