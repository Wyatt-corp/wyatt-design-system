# Astryx 비교표

Wyatt 디자인 시스템(`tokens.json`)과 OS 가 지금 쓰는 Astryx 테마(`wos-pretendard`, `@astryxdesign/core` 0.7.11 + `theme-neutral` 위에 덮은 값)를 한 줄씩 비교한 표. 2026-12-09 기준.

- **같음**: 그대로 둔다. **다름(결정 있음 · 정함)**: 오른쪽 끝 칸대로 Wyatt 테마가 바꾼다. 2026-12-09 에 미정이던 항목을 모두 정했다(근거는 각 줄).
- 오른쪽 끝 칸은 공용 **Wyatt Astryx 테마**(`defineTheme({ extends: neutralTheme })`)에서 할 일이다. OS 테마 파일은 Astryx 담당자가 고친다.

## 한눈에

**가장 큰 차이 여섯**: 기본 글자(14 → **15**, 작은 글 12 → 13) · 글꼴(Pretendard → Noto Sans KR) · 증감 색(Astryx 에 없음) · 조밀 표 글자(OS 테마 12 → 15) · 기본 컨트롤 높이(32 → 36) · 굵기(600 · 700 → 653).

## 글자

| 항목 | 디자인 시스템 | OS Astryx 테마 | 비교 | Wyatt 테마에서 |
|---|---|---|---|---|
| 글꼴 | **Noto Sans KR** | Pretendard Variable | 다름(결정 있음) | `typography.body · heading.family` = Noto Sans KR, 글꼴 파일은 디자인 시스템 `fonts/` |
| 숫자 글꼴 | Noto Sans KR + `tabular-nums` | Pretendard | 다름(결정 있음) | 위와 같이 바뀐다 |
| 코드 글꼴 | 시스템 고정폭(ui-monospace · SF Mono · Consolas) | ui-monospace · SF Mono | **같음**(12-09 정함: 글꼴 파일을 더 싣지 않는다) | — |
| 본문 | **15 / 22** | 14 / 20(`text-body`) | 다름(결정 있음, 12-09 한 단계 키움) | `--font-size-base` 15 · `text-body-leading` 22 |
| 라벨(버튼 · 탭) | 15 / 22 · 500 | 14 / 20 · 500(`text-label`) | 다름(결정 있음) | 본문과 함께 15 |
| 작은 글 | 13 / 18 | 12 / 20(`text-supporting`) | 다름(결정 있음) | `--font-size-sm` 13 · 줄 18 |
| 페이지 제목 | 26 / 32 · 653 | 24 / 32 · 600(`heading-1`) | 다름(결정 있음) | 26, 굵기 653 |
| 섹션 · 창 제목 | 22 / 28 · 653 | 20 / 28 · 600(`heading-2`) | 다름(결정 있음) | 22, 굵기 653 |
| 카드 제목 | 17 / 24 · 653 | 17 / 24 · 600(`heading-3`) | 크기 **같음**, 굵기만 다름 | 굵기 653 |
| 가장 작은 글자 | 13(그 아래 없음) | 10 · 8 · 7 · 6 단계가 있음(`font-size-xs` 이하) | 다름(결정 있음) | 화면에서 xs 이하를 쓰지 않는다(검사) |
| 굵기 | 400 · 500 · **653** | 400 · 500 · 600 · 700 | 다름(결정 있음) | `--font-weight-semibold` · `bold` 를 653 하나로 |
| 표 글자 | **15 하나**(조밀 표도 15) | 기본 14, **조밀 12**(OS 테마가 일부러 줄임) | 다름(결정 있음) | `table-cell density:compact` 의 12 덮기를 빼고 15 |

## 색

| 항목 | 디자인 시스템 | OS Astryx 테마 | 비교 | Wyatt 테마에서 |
|---|---|---|---|---|
| 카드 · 표면 | 흰색 | 흰색 | **같음** | — |
| 페이지 바탕 | **`#f5f5f5`**(12-09 정함) | `#f1f1f1`(`background-body`) | 다름(정함) | `--color-background-body` #f5f5f5. #fafafa 는 흰 카드와 구분이 거의 안 보이고, #f1f1f1 은 흐린 글자가 4.5:1 아래로 내려간다 |
| 글자 | `#0a0a0a` 근처(oklch 0.145) | `#000000` | 다름(정함: 디자인 시스템) | `--color-text-primary` #0a0a0a. 순수 검정은 흰 바탕에서 눈이 부시다(shadcn · Apple 관례) |
| 흐린 글자 | `#707070` 근처(oklch 0.547) | `#474747`(`text-secondary`) | 다름(정함: 디자인 시스템) | `--color-text-secondary` oklch 0.547. 페이지 바탕 위에서도 4.5:1 을 지키는 가장 옅은 값이라 본문과 위계가 분명하다. #474747 은 본문과 구분이 약하다 |
| 테두리 | `#e5e5e5` 근처 | 검정 8%(`#ebebeb` 근처) | **같음**(차이 작음) | — |
| 브랜드 강조 글자 · 링크 | `#007a41`(brand-strong) | `#007A41`(`text-accent`) | **같음** | — |
| 기본 버튼 | 옅은 초록 바탕 + 진한 초록 글자 | 같음(`#E6F9EF` · `#007A41`) | **같음** | — |
| 강조 채움(켜진 스위치 · 성공 점) | **`#00a055`**(brand-mid, 12-09 정함) | `#00A055` | **같음** | — (#00c268 은 흰 바탕 2.3:1 이라 채움 · 선에는 쓰지 않고 로고 · 브랜드 순간에만) |
| 체크박스 | 전경색(검정) | 강조 초록(`--color-accent`) | 다름(결정 있음: 선택 표시는 초록 아님) | Checkbox indicator 를 전경색으로 |
| 고른 줄 · 고른 항목 바탕 | 검정 7%(`#ededed` 근처) | `#d4d4d4`(`accent-muted`) | 다름(정함: 디자인 시스템) | `--color-accent-muted` 검정 7%. #d4d4d4 는 고른 줄 글자 대비를 떨어뜨리고 표에서 너무 무겁다 |
| 포커스 테두리 | 회색 oklch 0.556(`#737373` 근처) | 회색 `#6A6A6A` | **같음**(둘 다 회색 3:1 이상) | — |
| 성공 | 브랜드 초록(`#00a85a` · 글자 `#007a41`) | neutral 초록 `#198100` | 다름(결정 있음) | `--color-success` · `text-success` 를 브랜드 초록으로 |
| 위험 | oklch(0.561 0.23 28.5) | `#c9303a` | **같음**(차이 작음) | — |
| 주의 | 노랑 + 글자 warning-deep | `#ffce2f` + 글자 `#836700` | **같음**(차이 작음) | — |
| 정보 | 파랑 oklch(0.55 0.16 255) | `#0074e2` | **같음**(차이 작음) | — |
| **증감** | 늘면 빨강 `#dc2626` · 줄면 파랑 `#2563eb` | 없음 | 디자인 시스템에만 | `localTokens` `--w-up` · `--w-down` (+ soft · strong) |
| **차트 색** | chart-1 ~ 6 · 연도 단계 · 구성 회색 | 없음(OS 테마 주석: "별도 결정 대기") | 디자인 시스템에만 | `localTokens` `--w-chart-*`, 차트는 `chart-theme.js` |
| 사이드바 | 셸 흰색 · 앱 = 페이지 바탕(`#f5f5f5`) | 셸 · 앱 바탕은 화면 코드가 칠함 | 다름(정함: 디자인 시스템) | 셸 SideNav 흰색, 앱 사이드바 페이지 바탕 |
| 다크 모드 | 없음(밝은 화면만) | 값은 있으나 확인 안 함(라이트 고정) | **같음**(둘 다 밝은 화면만) | dark 값을 적지 않는다 |

## 크기 · 모서리 · 그림자 · 움직임

| 항목 | 디자인 시스템 | OS Astryx 테마 | 비교 | Wyatt 테마에서 |
|---|---|---|---|---|
| 간격 단계 | 4 의 배수(4 · 8 · 12 · 16 · 20 · 24 · 32 · 40) | 4 의 배수(`spacing-1` = 4 …) | **같음** | 자리별 간격(layout 토큰)만 더한다 |
| 컨트롤 높이 | xs 24 · sm 32 · **기본 36** · lg 40 | sm 28 · **md 32** · lg 36 | 다름(결정 있음) | `--size-element-sm` 32 · `md` 36 · `lg` 40, 표 칸 24 는 지금처럼 |
| 컨트롤 모서리 | 8 | 10(`radius-element`) | 다름(정함: 디자인 시스템) | `--radius-element` 8. 숫자 · 표가 많은 업무 화면이라 덜 둥근 쪽(shadcn · Atlassian 관례), HR · RA 지금 값과도 같다 |
| 카드 모서리 | 10 | 12(`radius-container`) | 다름(정함: 디자인 시스템) | `--radius-container` 10 |
| 작은 모서리 | 6 | 6(`radius-inner`) | **같음** | — |
| 그림자 | xs · md · lg | low · med · high | 다름(정함: 값은 디자인 시스템) | `--shadow-low` = xs · `med` = md · `high` = lg |
| 짧은 움직임 | 150ms | 125ms(`duration-fast`) | 다름(결정 있음) | 150 |
| 창 · 패널 | 200ms | 300ms(`duration-medium`) | 다름(결정 있음) | 200 |
| 들어오는 곡선 | (.22, .61, .36, 1) | (0.24, 1, 0.4, 1) | 다름(결정 있음) | 디자인 시스템 값 |
| 표 칸 안 컨트롤 | 24 | 24(OS 테마가 맞춤) | **같음** | — |
| 작은 체크박스 | 16 | 14(OS 테마) | 다름(정함: 디자인 시스템) | `checkbox-indicator size:sm` 16. 글자가 15 로 커져 14 는 작아 보이고, 표 행도 38 로 커져 들어간다 |

## Astryx 에만 있는 것

| 항목 | 할 일 |
|---|---|
| 색 이름 단계(red · orange · yellow · green · teal · cyan · blue · purple · pink · gray, 바탕 · 테두리 · 글자 · 아이콘) | **쓰지 않는다**(12-09 정함). 배지는 상태 여섯 가지만, 분류 구분은 차트 분류색. 색이 많아지면 상태색과 헷갈린다 |
| AI 표시(`--wos-ai-*`: 초록 → 청록 그라데이션 테두리 · AI 배지) | **가져온다**(12-09 정함). OS 값 그대로 디자인 시스템 토큰 `ai-*` 로 옮겨 모든 앱이 같은 AI 표시를 쓴다 |
| 디스플레이 글자(29 · 35 · 42) | 쓰지 않는다(KPI 숫자는 metric 단계) |

## 디자인 시스템에만 있는 것

| 항목 | 할 일 |
|---|---|
| 증감 색 · 차트 색 | Wyatt 테마 `localTokens` 로 |
| 자리별 간격(page-pad · section-gap 등) · 틀 폭(사이드바 256 / 220 · 상단바 56) | `localTokens` 로, 셸이 읽는다 |
| KPI 숫자(metric-lg 28 · md 24 · sm 16) | `localTokens` 또는 Text type 더하기 |
| 말투 · 라벨 · 탭 대신 목차 · iframe 규칙 | 테마가 아니라 규칙이라 그대로 디자인 시스템 문서 |

## 부품 이름

| 디자인 시스템 | Astryx |
|---|---|
| Button · ToggleButton | Button · Icon Button · Toggle Button |
| Input · Select · Combobox | Text Input · Selector · Typeahead |
| DatePicker | Date Input · Date Range Input · Calendar |
| Checkbox · RadioGroup · Switch · Slider | Checkbox Input · Radio List · Switch · Slider |
| SegmentedControl · Tabs | Segmented Control · Tab List |
| FilterChips | Toggle Button Group |
| Collapsible | Collapsible · Collapsible Group |
| DropdownMenu · Tooltip · Popover | Dropdown Menu · Tooltip · Popover |
| Dialog · Sheet · CommandPalette | Dialog · Alert Dialog · Drawer · Command Palette |
| Toast · Notice | Toast · Banner |
| Badge · CountBadge · StatusMark | Token · Badge · Status Dot |
| Avatar | Avatar |
| Card · MetricCard | Card · Metadata List |
| Table | Table(+ Selection Toolbar) |
| Progress · Spinner · Skeleton · EmptyState | Progress Bar · Spinner · Skeleton · Empty State |
| Stepper · Kbd · Pagination | Stepper · Kbd · Pagination |
| FileUpload | File Input |
| AppShell · Sidebar · AppHeader | App Shell · Side Nav · Top Nav |
| OrgTree | Tree List |
| Separator | Divider |
| Form | Field · Form Layout |
| Map · Chart · DeltaNumber · DataStamp · Permission · Print · TableOfContents · ErrorPage · Logo | **없음**: Wyatt 가 만든다(차트는 Recharts · Vega-Lite) |

## 다음 순서

1. ~~미정 항목 정하기~~ 2026-12-09 모두 정함(위 표의 "정함"). Astryx 담당자에게 결과를 공유한다.
2. 디자인 시스템 레포에 `@wyattcorp/design-system/astryx-theme`(tokens.json 에서 만든 `defineTheme`)을 둔다. OS · RA 가 이 테마를 가져다 쓰고, OS 만의 덮기(AI 표시 · Chat 여백 등)는 그 위에 얹는다.
3. HR · 글로벌 비즈니스는 React 18 이라 19 로 올린 뒤 Astryx 를 쓴다.
