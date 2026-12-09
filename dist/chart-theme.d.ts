// Wyatt 차트 테마 타입
export declare const chartColors: { series: string[]; compare: string; grid: string; up: string; down: string; year: { past: string; prev: string; current: string; next: string }; share: string[] }
export declare const chartValues: Record<string, string>
export declare const rechartsTheme: Record<string, any>
export declare function chartConfig(labels: Record<string, string>): Record<string, { label: string; color: string }>
export declare const vegaLiteConfig: Record<string, any>
