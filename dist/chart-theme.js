// Wyatt 차트 테마 — design-system/tokens.json 에서 만든 파일. 직접 고치지 말고 python3 scripts/build.py
// 화면 차트 = Recharts(shadcn/ui Chart), AI · 사용자 차트 = Vega-Lite. 그려지는 애니메이션은 끈다.

/** CSS 변수로 칠하는 색(Recharts · SVG). 순서대로 계열에 쓴다. */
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
  "year": {
    "past": "var(--chart-year-past)",
    "prev": "var(--chart-year-prev)",
    "current": "var(--chart-year-current)",
    "next": "var(--chart-year-next)"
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

/** 값 그대로(canvas · Vega-Lite · 엑셀 내보내기처럼 CSS 변수를 못 읽는 곳). */
export const chartValues = {
  "chart-1": "#3f78e6",
  "chart-2": "#8ccfab",
  "chart-3": "#eba366",
  "chart-4": "#8aaee6",
  "chart-5": "#a690e3",
  "chart-6": "#e597b8",
  "chart-share-1": "#2f3439",
  "chart-share-2": "#4b5563",
  "chart-share-3": "#6b7280",
  "chart-share-4": "#8e949c",
  "chart-share-5": "#a3abb6",
  "chart-share-6": "#b9bfc8",
  "chart-share-7": "#cfd3d9",
  "chart-share-8": "#dde1e6",
  "chart-compare": "#b6bec7",
  "chart-grid": "oklch(0.922 0 0)",
  "chart-year-past": "#ccd3db",
  "chart-year-prev": "#8e949c",
  "chart-year-current": "#2f3439",
  "chart-year-next": "#6b7280",
  "up": "#dc2626",
  "down": "#2563eb",
  "foreground": "oklch(0.145 0 0)",
  "muted-foreground": "oklch(0.547 0 0)",
  "border": "oklch(0.922 0 0)",
  "muted": "oklch(0.97 0 0)",
  "background": "oklch(1 0 0)",
  "destructive": "oklch(0.561 0.23 28.5)"
}

const tick = { fontSize: 12, fill: 'var(--muted-foreground)' }

/** Recharts 부품에 펼쳐 넣는 기본 props: <XAxis {...rechartsTheme.xAxis} /> */
export const rechartsTheme = {
  grid: { vertical: false, stroke: 'var(--chart-grid)' },
  xAxis: { axisLine: { stroke: 'var(--border)' }, tickLine: false, tick, tickMargin: 8 },
  yAxis: { axisLine: false, tickLine: false, tick, tickMargin: 4, width: 48, tickCount: 5, tickFormatter: (v) => Number(v).toLocaleString('en-US') },
  tooltip: {
    isAnimationActive: false,
    cursor: { fill: 'var(--muted)' },
    contentStyle: { background: 'var(--background)', border: '1px solid var(--border)', borderRadius: 8, boxShadow: 'var(--shadow-md)', padding: '8px 10px', fontSize: 12 },
    labelStyle: { fontWeight: 653, color: 'var(--foreground)', marginBottom: 4 },
    itemStyle: { padding: 0, color: 'var(--secondary-foreground)' },
    formatter: (v) => (typeof v === 'number' ? v.toLocaleString('en-US') : v),
  },
  lineCursor: { stroke: 'var(--border)', strokeWidth: 1 },
  legend: { verticalAlign: 'top', align: 'left', iconType: 'circle', iconSize: 8, wrapperStyle: { fontSize: 12, color: 'var(--muted-foreground)', paddingBottom: 8 } },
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
  "font": "\"Noto Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
  "background": "transparent",
  "padding": 0,
  "view": {
    "stroke": null
  },
  "axis": {
    "labelFont": "\"Noto Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "titleFont": "\"Noto Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "labelFontSize": 12,
    "titleFontSize": 12,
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
    "labelFont": "\"Noto Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "labelFontSize": 12,
    "labelColor": "oklch(0.547 0 0)",
    "symbolType": "circle",
    "symbolSize": 64,
    "title": null
  },
  "title": {
    "font": "\"Noto Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "fontSize": 16,
    "fontWeight": 653,
    "color": "oklch(0.145 0 0)",
    "anchor": "start"
  },
  "range": {
    "category": [
      "#3f78e6",
      "#8ccfab",
      "#eba366",
      "#8aaee6",
      "#a690e3",
      "#e597b8"
    ],
    "ordinal": [
      "#2f3439",
      "#4b5563",
      "#6b7280",
      "#8e949c",
      "#a3abb6",
      "#b9bfc8",
      "#cfd3d9",
      "#dde1e6"
    ],
    "diverging": [
      "#2563eb",
      "oklch(1 0 0)",
      "#dc2626"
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
    "font": "\"Noto Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    "fontSize": 12,
    "color": "oklch(0.145 0 0)"
  },
  "tooltip": {
    "content": "data"
  }
}
