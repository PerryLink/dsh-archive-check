# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Двухосевое заявление о конфиденциальности**: `Ось 1 Изоляция выполнения: Plugin Local-Only (без сети)` × `Ось 2 Сквозная граница данных: Egress: Unknown (Host-Managed)`.

Построчно проверяет архивные описи на полноту метаданных, уникальность архивных шифров, непрерывность нумерации дел, сроки хранения и даты формирования по версионированному пакету правил (AR-001…AR-007).

![Карточка инструмента dsh-archive-check](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## Обзор

`dsh-archive-check` — локальный плагин DeepSeek Harness (DSH) только для чтения для архивистов и делопроизводителей. Он проверяет JSON/YAML-описи по `rules/archive-check.yaml`, точно указывая строку и столбец для пропущенных полей, дублей шифров, разрывов нумерации, терминов хранения, дат и сроков передачи в архив.

## Быстрый старт

### 1. Установите плагин

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. Запустите на встроенном примере

Напишите в чате DeepSeek Harness:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Или запустите скрипт репозитория:

```bash
node samples/quickstart/run.mjs --check
```

Плагин проверит `samples/quickstart/input/AR-001-unsafe.json` и выведет замечания и список `skipped`.

![Пример быстрого старта dsh-archive-check](docs/assets/quickstart.png)

## Основные возможности

- **7 правил, управляемых данными (AR-001…AR-007)**: Заданы в `rules/archive-check.yaml` и валидируются при загрузке.
- **Механическая проверка шифров и нумерации**: `AR-002` проверяет уникальность шифра без учёта пробелов; `AR-004` находит дубликаты и пропуски в чисто числовых номерах единиц.
- **Настраиваемые сроки хранения и передачи**: `AR-003` отделяет неизвестные термины от отсутствующих в `retentionTerms`; `AR-007` проверяет срок передачи по `transferAfterYears`.
- **Ограничение серьёзности и отсутствие скрытых пропусков**: `derived-from-principle` ограничен `warn`, `institutional-configuration` — `info`; ненастроенные списки явно выводятся в `skipped`.

## Как это работает

Работает полностью автономно как чистый ESM только для чтения без сети и внешних моделей, оценивает `AR-001…AR-007` и возвращает `findings`, `skipped`, `warnings` и дисклеймер.

![Схема работы dsh-archive-check](docs/assets/dsh-archive-check-flow-v5-light.svg)

## Команды, инструменты и интерфейс

| Инструмент | Уровень риска | Назначение |
|---|---|---|
| `archive_check` | R0 (Только чтение) | Проверяет JSON/YAML-опись по AR-001…AR-007 и возвращает структурированный отчёт о расхождениях |

Подробное описание 7 правил и параметров см. в [docs/configuration.md](docs/configuration.md).

## Конфигурация

Готов к работе с `rules/archive-check.yaml`. В `cordis.patch.yml` можно переопределить `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes` и `timeoutMs` (по умолчанию `120000`). Подробнее — в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и известные ограничения

- **Только чтение и автономность**: Не изменяет исходные описи, не делает сетевых запросов и не вызывает внешние модели.
- **Только выявление расхождений**: Не выносит юридических заключений и не назначает сроки хранения.
- **Ограничения форматов**: `AR-005` помечает даты китайскими иероглифами как нераспознаваемые; `AR-004` проверяет непрерывность только для чисто числовых номеров.

## Совместимость

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (адаптировано к режиму PTC по умолчанию `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Локальный автономный проверщик правил только для чтения
<!-- /automd:compat -->

## Расширения и продвинутое использование

- Преобразуйте Excel-опись в JSON/YAML в чате перед вызовом `archive_check`.
- Задайте `AR-007` `transferAfterYears` под уровень принимающего архива (`20` или `10` лет).
- Устанавливается в составе набора `gongwen` через `dsh-check-pack` (`./install-pack.sh --pack gongwen`).

## FAQ

**В: Пройдут ли ненастроенные `requiredFields` или `retentionTerms` без предупреждения?**
О: Нет. По умолчанию оба списка пусты и явно отражаются в `skipped`.

**В: Найдёт ли `AR-002` дубли шифров, различающиеся только пробелами?**
О: Да. Пробельные символы при сравнении игнорируются.

**В: Изменяются или отправляются ли мои архивные файлы?**
О: Нет. Плагин работает строго локально в режиме чтения.

## Экосистема и совместимость

- Входит в доменный набор `gongwen` в `dsh-check-pack`.
- Полный каталог плагинов PerryLink DSH см. в [docs/family.md](docs/family.md).

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

`pnpm run check` выполняет `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Распространяется под лицензией [Apache-2.0](LICENSE).
