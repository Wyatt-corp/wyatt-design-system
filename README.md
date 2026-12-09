# Wyatt 디자인 시스템

Wyatt 업무 앱(OS · BM · 사업계획 · SCM · 글로벌 비즈니스 · HR · RA, 앞으로 만들 앱)이 같은 글자 · 색 · 부품 · 문구를 쓰도록 하는 원본이다. 값은 `design-system/tokens.json` 한 곳에서 정하고, 앱은 `dist/` 의 파일을 가져다 쓴다.

- 한 장짜리 쇼케이스: `showcase/index.html`(브라우저로 열기)
- 규칙 문서(사내 공유 페이지): Design System · 한눈에 보기 아티팩트

## 기본 결정

| 항목 | 값 |
|---|---|
| 글꼴 | Noto Sans KR(가변, `dist/fonts`, SIL OFL) |
| 글자 크기 | OS 역할 표 — 본문 14 · 작은 글 12 · 제목 24 / 20 / 16 · KPI 24 |
| 굵기 | 400 · 500 · 653 |
| 증감 색 | 늘면 빨강(`up`) · 줄면 파랑(`down`), 위험 빨강(`destructive`)과 다른 토큰 |
| 사이드바 | 셸 사이드바 흰색(`sidebar`) · 앱 안 사이드바 페이지 바탕과 같은 회색(`app-sidebar`) |
| 말투 | 합니다체, 제목 · 라벨은 명사형 |

## 폴더

| 경로 | 내용 |
|---|---|
| `design-system/tokens.json` | 토큰 원본(색 · 글자 · 간격 · 크기 · 모서리 · 그림자) |
| `design-system/README.md` | 규칙 문서(원칙 · 색 · 글자 · 용도별 컨트롤 · 페이지 구성) |
| `design-system/writing.md` | 말투 · 라벨 · 이름 규칙 |
| `design-system/migration.md` | 앱별 이전 목록 |
| `design-system/components/<부품>/` | 부품별 쓰는 기준(README.md)과 미리보기(preview.html) |
| `design-system/assets/Logos/` | 로고 원본 |
| `dist/` | 앱이 쓰는 빌드 결과(직접 고치지 않음): tokens.css · theme.css · wyatt.css · wyatt.js · chart-theme.js · fonts |
| `showcase/index.html` | 모든 부품 한 장 보기(빌드 결과) |
| `scripts/` | 빌드 스크립트 |

## 앱에서 쓰기

설치:

```sh
pnpm add github:Wyatt-corp/wyatt-design-system
```

Tailwind v4 앱(shadcn):

```css
@import "tailwindcss";
@import "@wyattcorp/design-system/theme.css"; /* tokens.css 포함 */
```

이렇게 하면 `bg-brand-soft` · `text-brand-strong` · `text-up` · `bg-app-sidebar` · `text-heading-lg` · `text-body-sm` · `font-bold`(653) · `rounded-lg` 같은 유틸리티가 토큰 값으로 잡힌다. shadcn 부품은 그대로 쓰고, 모양 규칙(soft 기본 버튼 · 무채색 선택 · 칸 높이 24 / 28 / 32 / 36)은 각 부품 README 를 따른다.

차트(화면은 Recharts, AI · 사용자 차트는 Vega-Lite):

```ts
import { chartColors, rechartsTheme, chartConfig, vegaLiteConfig } from '@wyattcorp/design-system/chart-theme'
```

지도 데이터: `@wyattcorp/design-system/map/world-110m.json`

Tailwind 를 쓰지 않는 앱:

```html
<link rel="stylesheet" href=".../dist/tokens.css">
<link rel="stylesheet" href=".../dist/wyatt.css">  <!-- w- 접두사 부품 모양 -->
<script src=".../dist/wyatt.js"></script>          <!-- Wyatt.init(root) -->
```

## 바꾸기

1. `design-system/tokens.json`(값) · `scripts/gen-components.mjs`(부품 미리보기 · 쓰는 기준) · `design-system/*.md`(규칙)를 고친다.
2. `pnpm build`(Node 20 이상 · Python 3) — `design-system/components` · `dist` · `showcase` 를 다시 만든다.
3. 브랜치에서 PR 을 연다. 색 · 글자 · 말투처럼 모든 앱에 닿는 값은 PR 본문에 바뀌는 앱을 적는다.
4. **공개 레포다.** 예시에 실제 매출 · 이익 · 인원 · 목표 숫자, 사람 이름, 내부 주소를 넣지 않는다. 숫자는 지어낸 값(1,500억 · 브랜드 A 처럼)만 쓴다. 한 번 올리면 커밋 기록에 남아 지울 수 없다.

## 이용 범위

- 이 레포는 Wyatt 업무 앱을 위해 공개해 둔 것이다. 규칙과 코드는 누구나 볼 수 있지만, 따로 정한 라이선스가 없으므로 Wyatt 밖에서 가져다 쓰는 것은 허락하지 않는다.
- Wyatt 로고 · 이름 · 앱 아이콘(`design-system/assets/Logos`)은 Wyatt 의 상표다. Wyatt 앱에서만 쓴다.
- 글꼴 Noto Sans KR 은 SIL Open Font License 1.1 이다(`design-system/fonts/OFL.txt`).
- 예시의 숫자 · 브랜드 · 사람 이름은 모두 지어낸 값이다.
