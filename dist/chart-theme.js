// Wyatt 차트 테마 — design-system/tokens.json 에서 만든 파일. 직접 고치지 말고 python3 scripts/build.py
// 화면 차트 = Recharts(shadcn/ui Chart), AI, 사용자 차트 = Vega-Lite. 그려지는 애니메이션은 끈다.

/** CSS 변수로 칠하는 색(Recharts, SVG). 순서대로 계열에 쓴다. */
export const chartColors = {
  "series": [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
    "var(--chart-6)"
  ],
  "compare": "var(--chart-compare)",
  "grid": "var(--chart-grid)",
  "up": "var(--up)",
  "down": "var(--down)",
  "rank": {
    "1": "var(--chart-rank-1)",
    "2": "var(--chart-rank-2)",
    "3": "var(--chart-rank-3)",
    "rest": "var(--chart-rank-rest)"
  },
  "share": [
    "var(--chart-share-1)",
    "var(--chart-share-2)",
    "var(--chart-share-3)",
    "var(--chart-share-4)",
    "var(--chart-share-5)",
    "var(--chart-share-6)",
    "var(--chart-share-7)",
    "var(--chart-share-8)"
  ]
}

/** 값 그대로(canvas, Vega-Lite, 엑셀 내보내기처럼 CSS 변수를 못 읽는 곳). */
export const chartValues = {
  "chart-1": "#81988a",
  "chart-2": "#eba366",
  "chart-3": "#a690e3",
  "chart-4": "#c9a23f",
  "chart-5": "#3fa3a0",
  "chart-6": "#e597b8",
  "chart-share-1": "#4f6858",
  "chart-share-2": "#66806f",
  "chart-share-3": "#81988a",
  "chart-share-4": "#97aa9d",
  "chart-share-5": "#adbdb2",
  "chart-share-6": "#c5d0c9",
  "chart-share-7": "#d6ded9",
  "chart-share-8": "#e5eae7",
  "chart-compare": "#b6bec7",
  "chart-grid": "oklch(0.922 0 0)",
  "chart-rank-1": "#4f6858",
  "chart-rank-2": "#81988a",
  "chart-rank-3": "#adbdb2",
  "chart-rank-rest": "#d4d8db",
  "up": "#2563eb",
  "down": "#dc2626",
  "foreground": "oklch(0.145 0 0)",
  "muted-foreground": "oklch(0.547 0 0)",
  "border": "oklch(0.922 0 0)",
  "muted": "oklch(0.97 0 0)",
  "background": "oklch(1 0 0)",
  "destructive": "#dc2626"
}

const tick = { fontSize: 14, fill: 'var(--muted-foreground)' }

/** Recharts 부품에 펼쳐 넣는 기본 props: <XAxis {...rechartsTheme.xAxis} /> */
export const rechartsTheme = {
  grid: { vertical: false, stroke: 'var(--chart-grid)' },
  xAxis: { axisLine: { stroke: 'var(--border)' }, tickLine: false, tick, tickMargin: 8 },
  lineXAxis: { padding: { left: 28, right: 28 } },
  yAxis: { axisLine: false, tickLine: false, tick, tickMargin: 4, width: 48, tickCount: 6, tickFormatter: (v) => Number(v).toLocaleString('en-US') },
  tooltip: {
    isAnimationActive: false,
    cursor: { fill: 'var(--muted)' },
    contentStyle: { background: 'var(--primary-strong)', border: 0, borderRadius: 8, padding: '8px 10px', fontSize: 14, fontWeight: 500, color: 'var(--primary-foreground)' },
    labelStyle: { fontWeight: 653, color: 'var(--primary-foreground)', marginBottom: 4 },
    itemStyle: { padding: 0, color: 'var(--primary-foreground)' },
    formatter: (v) => (typeof v === 'number' ? v.toLocaleString('en-US') : v),
  },
  lineCursor: { stroke: 'var(--border)', strokeWidth: 1 },
  legend: { verticalAlign: 'top', align: 'left', iconType: 'circle', iconSize: 8, wrapperStyle: { fontSize: 14, color: 'var(--muted-foreground)', paddingBottom: 8 } },
  bar: { radius: [4, 4, 0, 0], maxBarSize: 48, isAnimationActive: false },
  barChart: { barCategoryGap: '40%' },
  line: { type: 'monotone', strokeWidth: 2, dot: false, activeDot: { r: 4 }, isAnimationActive: false },
  area: { type: 'monotone', strokeWidth: 2, fillOpacity: 0.12, isAnimationActive: false },
  compareLine: { stroke: 'var(--chart-compare)', strokeDasharray: '4 4', strokeWidth: 1.5, dot: false, isAnimationActive: false },
  height: { default: 240, small: 160 },
}

/** shadcn/ui ChartContainer 의 config: chartConfig({ sales: '매출', target: '목표' }) */
export function chartConfig(labels) {
  return Object.fromEntries(Object.entries(labels).map(([key, label], i) => [key, { label, color: chartColors.series[i % chartColors.series.length] }]))
}

/** vega-embed 의 config: vegaEmbed(el, spec, { config: vegaLiteConfig, actions: false }) */
export const vegaLiteConfig = {
  "font": "\"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
  "background": "transparent",
  "padding": 0,
  "view": {
    "stroke": null
  },
  "axis": {
    "labelFont": "\"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "titleFont": "\"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "labelFontSize": 14,
    "titleFontSize": 14,
    "labelColor": "oklch(0.547 0 0)",
    "titleColor": "oklch(0.547 0 0)",
    "titleFontWeight": 500,
    "gridColor": "oklch(0.922 0 0)",
    "domainColor": "oklch(0.922 0 0)",
    "ticks": false,
    "labelPadding": 8
  },
  "axisX": {
    "grid": false
  },
  "axisY": {
    "domain": false,
    "tickCount": 5,
    "format": ","
  },
  "legend": {
    "orient": "top",
    "direction": "horizontal",
    "labelFont": "\"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "labelFontSize": 14,
    "labelColor": "oklch(0.547 0 0)",
    "symbolType": "circle",
    "symbolSize": 64,
    "title": null
  },
  "title": {
    "font": "\"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "fontSize": 18,
    "fontWeight": 653,
    "color": "oklch(0.145 0 0)",
    "anchor": "start"
  },
  "range": {
    "category": [
      "#81988a",
      "#eba366",
      "#a690e3",
      "#c9a23f",
      "#3fa3a0",
      "#e597b8"
    ],
    "ordinal": [
      "#4f6858",
      "#66806f",
      "#81988a",
      "#97aa9d",
      "#adbdb2",
      "#c5d0c9",
      "#d6ded9",
      "#e5eae7"
    ],
    "diverging": [
      "#dc2626",
      "oklch(1 0 0)",
      "#2563eb"
    ]
  },
  "bar": {
    "cornerRadiusTopLeft": 4,
    "cornerRadiusTopRight": 4,
    "maxBandSize": 48
  },
  "line": {
    "strokeWidth": 2
  },
  "point": {
    "size": 32,
    "filled": true
  },
  "rule": {
    "color": "#b6bec7",
    "strokeDash": [
      4,
      4
    ]
  },
  "text": {
    "font": "\"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "fontSize": 14,
    "color": "oklch(0.145 0 0)"
  },
  "tooltip": {
    "content": "data"
  }
}
