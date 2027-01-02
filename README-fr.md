# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Déclaration de confidentialité à deux axes** : `Axe 1 Isolation d'exécution : Plugin Local-Only (zéro réseau)` × `Axe 2 Frontière de données E2E : Egress: Unknown (Host-Managed)`.

Vérifie ligne par ligne les registres de versement d'archives : complétude des métadonnées, unicité des cotes, continuité de la numérotation, durées de conservation et dates de création selon un jeu de règles versionné (AR-001…AR-007).

![Carte outil dsh-archive-check](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Présentation

`dsh-archive-check` est un plugin local en lecture seule pour DeepSeek Harness (DSH) destiné aux archivistes et équipes administratives. Il contrôle les registres JSON/YAML avec `rules/archive-check.yaml` et localise précisément par ligne et colonne les champs manquants, doublons de cotes, ruptures de séquence, termes de conservation hors référentiel et échéances de versement.

## Démarrage rapide

### 1. Installer le plugin

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. Exécuter avec l'échantillon fourni

Demandez à DeepSeek Harness dans le chat :

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Ou lancez le script du dépôt :

```bash
node samples/quickstart/run.mjs --check
```

Évalue `samples/quickstart/input/AR-001-unsafe.json` et renvoie les écarts ainsi que les entrées `skipped`.

![Exemple de démarrage rapide dsh-archive-check](docs/assets/quickstart.png)

## Capacités principales

- **7 règles pilotées par les données (AR-001…AR-007)** : Définies dans `rules/archive-check.yaml` et validées au chargement.
- **Contrôle mécanique des cotes et séquences** : `AR-002` vérifie l'unicité en ignorant les espaces ; `AR-004` détecte doublons et trous dans les numéros purement numériques.
- **Conservation et versement configurables** : `AR-003` distingue termes inconnus et termes absents de `retentionTerms` ; `AR-007` signale les échéances via `transferAfterYears`.
- **Sévérité plafonnée et aucun passage silencieux** : `derived-from-principle` plafonné à `warn`, `institutional-configuration` à `info` ; les listes non configurées sont signalées dans `skipped`.

## Fonctionnement

Exécuté hors ligne en ESM pur lecture seule, sans réseau ni modèle externe, il évalue `AR-001…AR-007` et renvoie `findings`, `skipped`, `warnings` et une mention de non-responsabilité.

![Flux dsh-archive-check](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Commandes, outils et interface

| Outil | Niveau de risque | Rôle |
|---|---|---|
| `archive_check` | R0 (Lecture seule) | Évalue un registre JSON/YAML selon AR-001…AR-007 et renvoie un rapport structuré d'écarts |

Voir [docs/configuration.md](docs/configuration.md) pour les 7 règles et paramètres.

## Configuration

Prêt à l'emploi avec `rules/archive-check.yaml`. Surchargez `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` ou `timeoutMs` (par défaut `120000`) dans `cordis.patch.yml`. Détails complets dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et restrictions connues

- **Lecture seule et hors ligne** : Ne modifie jamais les fichiers source, aucun appel réseau ni modèle externe.
- **Aide au repérage d'écarts uniquement** : Ne rend aucun avis juridique de conformité et n'attribue pas de durée de conservation.
- **Limites de format** : `AR-005` signale les dates en chiffres chinois comme non analysables ; `AR-004` vérifie uniquement les séquences purement numériques.

## Compatibilité

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Vérificateur local de règles en lecture seule
<!-- /automd:compat -->

## Extensions et usage avancé

- Convertissez vos registres Excel en JSON/YAML dans le chat avant d'appeler `archive_check`.
- Paramétrez `AR-007` `transferAfterYears` selon le niveau d'archives (`20` ou `10` ans).
- Installez-le avec le pack `gongwen` via `dsh-check-pack` (`./install-pack.sh --pack gongwen`).

## FAQ

**Q : Les listes `requiredFields` ou `retentionTerms` non configurées passent-elles silencieusement ?**
R : Non. Elles sont vides par défaut et explicitement listées dans `skipped`.

**Q : `AR-002` détecte-t-il des doublons de cotes ne différant que par des espaces ?**
R : Oui. Les espaces sont ignorés lors de la comparaison.

**Q : Mes fichiers d'archives sont-ils modifiés ou envoyés à l'extérieur ?**
R : Non. Le plugin est strictement local et en lecture seule.

## Écosystème et interopérabilité

- Membre du pack de domaine `gongwen` dans `dsh-check-pack`.
- Parcourez tous les plugins PerryLink DSH dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

`pnpm run check` exécute `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Distribué sous licence [Apache-2.0](LICENSE).
