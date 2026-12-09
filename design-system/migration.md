# 앱별 이전 목록

2026-12-09 에 확인한 각 앱의 차이다. 앱을 이 시스템으로 옮길 때 이 목록을 하나씩 지운다.

## 공통 결정에 따른 변경

| 결정 | 지금 | 바꿀 앱 |
|---|---|---|
| 증감 늘면 파랑, 줄면 빨강 | OS 사업계획은 이미 같음, BM 대시보드 DeltaText 초록/빨강 | OS(AGENTS.md 색 규칙, `DeltaText`, `SignedText`) |
| 초록은 세이지 하나(`primary` #81988a, `primary-strong` #4f6858, `primary-soft` #eef2ef): 기본 버튼, 체크박스, 라디오, 스위치, 탭 밑줄, 고른 칩, 날짜, 성공, 진행, 툴팁 바탕 | 브랜드 #00c268, #00a055, #007a41, 정보 파랑, 체크박스 검정, 툴팁 검정 | OS(`wos-shadcn` colors.css, Button, Checkbox, Badge, Tooltip, AGENTS.md 색 규칙) |
| 모든 버튼 1px 테두리(ghost 포함) | ghost, 기본 버튼 테두리 없음 | OS(`wos-shadcn` Button) |
| SegmentedControl 회색 트랙 + 미끄러지는 흰 알약 | OS shadcn 규칙은 "회색 트랙 세그먼트 금지"(테두리 칸), BM(Astryx)은 회색 트랙 | OS(`apps/wos/AGENTS.md` 탭, 칩 절, 세그먼트 부품), HR, 글로벌 비즈니스 세그먼트 |
| 포커스 링 진하게 | OS `--ring` oklch(0.708) 흰 바탕 2.59(3:1 미달) | OS(`colors.css` `--ring` → oklch(0.556)), HR, RA, 글로벌 비즈니스 링 색 |
| 기본 글자 15, 작은 글 13, 제목 26 / 22 / 17(2026-12-09, 14 가 작아 한 단계 키움) | OS 본문 14, 작은 글 12, Astryx 테마 본문 14, 작은 글 12 | 모든 앱(역할 토큰 값만 바꾸면 따라온다) |
| 표 글자 16 하나(조밀 표도 16, 행 38) | OS `Table density="compact"`, `tableDensityClass.compact` 가 12, 글로벌 비즈니스 표 `12px` 9곳, `13px` 5곳 | OS(wos-shadcn `Table` compact, AGENTS.md 조밀한 표 규칙), 글로벌 비즈니스 표 CSS |
| 셸 사이드바 흰색, 앱 사이드바 회색 | OS 셸 사이드바 `--sidebar` 는 `oklch(0.985)` 회색 | OS(`colors.css` `--sidebar` → 흰색), 앱 안 사이드바는 `app-sidebar` |
| 제목 아래 설명 줄 없음 | OS PageHeader `description`, 사업계획 "수정 중인 자료라…" | OS(PageHeader, NextPage description) |
| 말투 합니다체 | HR 해요체(약 30곳), OS 해요체 약 360곳, 글로벌 비즈니스 약 26곳 섞임 | HR, OS, 글로벌 비즈니스 문구 |
| 굵기 400/500/653 | HR, 글로벌 비즈니스 600 | HR, 글로벌 비즈니스(`typography.css`) |

## 앱별 변경

### 사업계획(OS `/wos/bm/plan`)
- "’27년 수치 기준" 안내 상자가 진한 파랑 바탕 → 회색 Notice.
- 목차가 왼쪽 범위 트리 아래 → PageHeader 아래 가로 목차(TableOfContents).
- 제목 아래 설명 줄 삭제.

### 글로벌 비즈니스(wyatt-global-market, OS 안 iframe)
- OS 안에서 앱 자체 사이드바가 보여 메뉴가 세 겹(OS, 앱, 목차) → iframe 일 때 앱 사이드바 숨김.
- 목차가 화면 세로 가운데 고정 → PageHeader 아래 가로 목차(머리와 함께 위에 붙음).
- 글자 크기 단계(11, 11.5, 12.5, 13, 13.5 px 등 임의값 다수) → 역할 스타일.
- 페이지 제목 30px → `heading-lg` 24, KPI 28 → `metric-md` 24.

### HR
- 페이지 제목 30px → 24, 굵기 600 → 653.
- 증감, 상태 색을 토큰으로.

### RA
- Tailwind 단계를 덮어쓴 크기(`text-xs` 13, `text-sm` 15) → 역할 스타일(12, 14).
- 임의 크기 `text-[10px]`, `text-[11px]` → `body-sm` 12.
- OS 안(iframe)에서 앱 사이드바 맨 아래 프로필 줄(이름, 계정 메뉴)이 OS 프로필과 겹쳐 보임 → OS 안이면 프로필 줄을 그리지 않음(사이드바는 설정, 개발자 설정까지).

### OS 전체
- 위 공통 결정을 `packages/wos-shadcn/src/styles/colors.css`, `globals.css` 와 `docs/design-guidelines.md`, `AGENTS.md` 에 반영한다. Astryx(/next) 화면 테마는 담당자와 맞춘다.
