# dsh-archive-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **프라이버시 이중 축 안내**: `축1 실행 격리: Plugin Local-Only(플러그인 무네트워크)` × `축2 E2E 데이터 경계: Egress: Unknown (Host-Managed)`(호스트 모델 엔드포인트에 따라 달라짐).

기록물 등록 대장을 행 단위로 검증해 메타데이터 완전성, 문서번호 유일성, 건번호 연속성, 보존기간 용어 및 생산일자를 버전 관리 규칙 팩(AR-001…AR-007)으로 점검하고 추적 가능한 차이 목록을 출력합니다.

![dsh-archive-check 도구 카드](docs/assets/dsh-archive-check-tool-card-2026-12-14.png)

## 개요

`dsh-archive-check`는 기록물 관리자와 행정 담당자를 위한 로컬 읽기 전용 DeepSeek Harness(DSH) 플러그인입니다. JSON/YAML 기록물 등록 대장을 `rules/archive-check.yaml`과 대조해 필수 항목, 문서번호 중복, 순수 숫자 건번호 누락, 기관 보존기간 용어, 생산일자 정합성 및 이관 기한을 행·컬럼 단위로 보고합니다.

## 빠른 시작

### 1. 플러그인 설치

```bash
dsh plugin --profile <name> add dsh-archive-check
```

### 2. 기본 샘플 실행

DeepSeek Harness 채팅에서 다음과 같이 요청하세요:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

또는 내장 스크립트를 실행하세요:

```bash
node samples/quickstart/run.mjs --check
```

`samples/quickstart/input/AR-001-unsafe.json`을 평가하고 검출 결과와 미설정 규칙의 `skipped` 목록을 반환합니다.

![dsh-archive-check 빠른 시작 예시](docs/assets/quickstart.png)

## 핵심 기능

- **7개 데이터 기반 규칙(AR-001…AR-007)**: `rules/archive-check.yaml`에 정의되며 로드 시 구조 검증을 수행합니다.
- **문서번호 및 건번호 기계 검증**: `AR-002`는 공백을 무시하고 문서번호 유일성을 점검하며, `AR-004`는 순수 숫자 건번호의 중복과 건너뜀을 탐지합니다.
- **보존기간 및 이관 기한 설정**: `AR-003`은 미인식 용어와 기관 `retentionTerms` 외 용어를 구분하고, `AR-007`은 `transferAfterYears`(예: 20년/10년)로 이관 도래 여부를 확인합니다.
- **근거 기반 심각도 상한 및 침묵 통과 방지**: `derived-from-principle`은 `warn`, `institutional-configuration`은 `info` 상한이며 미설정 목록은 반드시 `skipped`로 보고합니다.

## 동작 방식

네트워크나 외부 모델 호출 없이 로컬 읽기 전용 ESM으로 동작하며 `AR-001…AR-007`을 실행해 `findings`, `skipped`, `warnings`와 면책 안내를 반환합니다.

![dsh-archive-check 워크플로](docs/assets/dsh-archive-check-flow-v5-light.svg)

## 명령어, 도구 및 UI

| 도구 | 위험 등급 | 용도 |
|---|---|---|
| `archive_check` | R0(읽기 전용) | JSON/YAML 기록물 등록 대장을 AR-001…AR-007로 평가해 구조화 보고서 반환 |

전체 7개 규칙과 세부 파라미터는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 구성

기본으로 `rules/archive-check.yaml`을 사용합니다. `cordis.patch.yml`에서 `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, `timeoutMs`(기본값 `120000`)를 재정의할 수 있습니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 확인하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **로컬 읽기 전용**: 원본을 수정하지 않으며 네트워크 요청이나 외부 모델 호출이 없습니다.
- **차이 점검 보조 전용**: 법적 준수 판정이나 보존기간 결정을 대신하지 않습니다.
- **형식 경계**: `AR-005`는 한자 날짜를 파싱 불가로 보고하며, `AR-004`는 순수 숫자 건번호만 연속성을 검사합니다.

## 호환성

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · 오프라인 읽기 전용 규칙 검사기
<!-- /automd:compat -->

## 확장 및 고급 사용법

- Excel 대장은 채팅에서 JSON/YAML로 변환한 뒤 `archive_check`를 호출할 수 있습니다.
- 이관 대상 기록관 등급에 맞춰 `AR-007`의 `transferAfterYears`(20년/10년 등)를 설정할 수 있습니다.
- `dsh-check-pack`의 `./install-pack.sh --pack gongwen`으로 공문서 검증 팩을 일괄 설치할 수 있습니다.

## FAQ

**Q: `requiredFields`나 `retentionTerms`를 설정하지 않으면 그대로 통과되나요?**
A: 아니요. 기본값은 비어 있으며 미설정 시 사유와 함께 `skipped`에 기록됩니다.

**Q: 공백만 다른 중복 문서번호도 찾아내나요?**
A: 네. `AR-002`는 공백 문자를 무시하고 비교합니다.

**Q: 원본 파일이 수정되거나 업로드되나요?**
A: 아니요. 완전 로컬 읽기 전용입니다.

## 생태계 및 상호운용성

- `dsh-check-pack`의 `gongwen` 도메인 팩 구성원입니다.
- 전체 PerryLink 플러그인 목록은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

`pnpm run check`는 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`을 실행합니다.

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
