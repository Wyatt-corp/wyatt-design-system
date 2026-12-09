# Chart

차트 색은 세 벌이다. 화면이 색 값을 직접 쓰지 않고 토큰만 쓴다.

**기준색은 세이지 그린**(`chart-1` #81988a, W-BMS 지도 색, 2026-12-09 결정). 막대 · 선 · 폭포 · 지도 · 순위 막대의 기본 칠이다. 차트를 검정 · 진회색으로 칠하지 않는다. 브랜드 초록(#00a055)은 버튼 · 성공 표시 전용이라 차트에 쓰지 않는다.

1. **분류색** `chart-1` ~ `chart-6`(세이지 · 파랑 · 주황 · 옅은 파랑 · 보라 · 분홍): 서로 다른 계열(브랜드 · 채널 · 나라). 순서대로 쓰고, 7번째부터는 1번부터 다시 쓰되 **점선**으로 구분한다. 계열이 하나면 chart-1.
2. **연도 중요도** `chart-rank-1` · `2` · `3` · `rest`: 연도 막대 · 연도 선. 중요한 해일수록 진한 세이지, 그 밖의 해는 회색이라 주요 색이 잘 보인다. 1순위 해 뒤에는 muted 띠, 눈금 글자도 굵게.
3. **구성 세이지** `chart-share-1` ~ `8`: 쌓인 막대 · 비중처럼 "나눈 몫"은 세이지 단계로, 큰 항목이 진하다.

**연도 중요도 순서(매출 트렌드 · 사업계획)**

| 기준 시점 | 1순위(가장 진함) | 2순위 | 3순위 | 회색 |
|---|---|---|---|---|
| **10 ~ 12월**(다음 해 계획을 세우는 때) | 내년 | 내후년 | 올해 | 그 밖의 해 |
| **1 ~ 9월**(올해 계획을 집행하는 때) | 올해 | 내년 | 내후년 | 그 밖의 해 |

- 바뀌는 달은 **10월**(`plan-switch-month`, 2026-12-09 확정)이고, 화면은 오늘 날짜로 고른다. 사업계획 화면처럼 "어느 해 계획인지"가 정해진 화면은 그 계획 해를 1순위로 고정한다.
- 순서는 색 진하기로만 보인다. 1순위는 막대 위 값 라벨 · 선 두께 2.5, 2 · 3순위는 2, 회색 해는 1.5 · 라벨 없음.

- 비교 · 기준(전년 · 목표선)은 `chart-compare` 점선. 격자선은 `chart-grid` 1px.
- 증감이 함께 나오는 차트에서 빨강 · 파랑 계열 색을 분류색으로 쓰지 않는다(up · down 과 헷갈린다). 적자 막대만 빨강 단계.
- 브랜드끼리 비교할 때만 브랜드 구분색(`brand-unove` 등).
- 축 눈금 · 범례 13px 흐린 글자, 값 라벨 13px 전경색. 숫자는 천 단위 쉼표.
- 범례는 차트 위 왼쪽, 계열 켜고 끄기는 Checkbox.
- 차트 위에 제목을 다시 쓰지 않는다(카드 제목이 한다). 단위는 카드 제목 옆 흐린 글자.

**라이브러리(2026-12-09 결정)**

| 차트 | 라이브러리 | 테마 |
|---|---|---|
| 화면에 만들어 두는 차트(대시보드 · 사업계획 · HR · 글로벌 비즈니스) | **Recharts**(shadcn/ui Chart) | `rechartsTheme` · `chartColors` |
| AI · 사용자가 그때 만드는 차트(OS Chat 답변 · 맞춤 대시보드) | **Vega-Lite**(vega-embed) | `vegaLiteConfig` 를 `config` 로 |

- 둘 다 `@wyattcorp/design-system/chart-theme` 한 파일에서 가져온다. 이 파일은 `tokens.json` 에서 만들어져 색 · 글자 · 축 모양이 같다.
- 그 밖의 라이브러리(ECharts · Chart.js · Nivo · 직접 그리는 canvas)를 새로 들이지 않는다. 지금 canvas 로 그린 차트는 손댈 때 Recharts 로 옮긴다.

**축 · 격자 · 막대 · 선**
- x 축은 1px `border` 선 하나, y 축은 선 없음. 눈금 표시(작은 막대)는 그리지 않는다. 눈금 글자 13 흐림, y 축 눈금 4 ~ 6개, 막대는 0 부터.
- 격자는 가로선만 `chart-grid` 1px 실선.
- 막대: 위 두 모서리만 4 라운드, 최대 폭 48, 막대 사이 = 폭의 40%. 선: 2px, 점은 마우스를 올린 곳에만 반지름 4.
- **그려지는 애니메이션 없음**(`isAnimationActive={false}`, Motion 규칙). 데이터가 바뀌어도 바로 바꾼다.
- 높이: 카드 안 기본 240, 작은 카드 160. 폭은 카드에 맞춘다.

**툴팁**
- 흰 카드(`border` · `shadow-md` · 모서리 8), 머리 = x 값 굵게, 줄마다 색 점 8 · 계열 이름 · 값(오른쪽 정렬, `tabular-nums`, 단위). 증감이 있으면 마지막 줄에 DeltaNumber.
- 마우스 위치 표시: 막대 차트는 그 묶음 뒤 `muted` 띠, 선 차트는 세로 1px `border` 선.

```tsx
import { chartColors, rechartsTheme as t } from '@wyattcorp/design-system/chart-theme'

<BarChart data={rows}>
  <CartesianGrid {...t.grid} />
  <XAxis dataKey="year" {...t.xAxis} />
  <YAxis {...t.yAxis} />
  <Tooltip {...t.tooltip} />
  <Bar dataKey="sales" fill={chartColors.series[0]} {...t.bar} />
</BarChart>

// Vega-Lite
vegaEmbed(el, spec, { config: vegaLiteConfig, actions: false })
```

참고한 디자인: Recharts · shadcn/ui Chart · Vega-Lite config · Astryx 데이터 분류색 · Okabe–Ito 명도 차 원칙
