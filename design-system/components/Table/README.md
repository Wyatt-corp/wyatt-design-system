# Table

행과 열로 보는 데이터. 기본 14, 열이 많아 가로로 넘치는 운영 표만 `data-density="compact"`(12, 행 32).

- 머리글 굵게(653) · 흐린 글자. 숫자 열은 오른쪽 정렬 · `tabular-nums` · 같은 단위면 머리에 한 번만.
- 고른 행 · 고른 열(이번 해)은 무채색 muted 바탕. 초록으로 칠하지 않는다.
- 합계 행은 굵게, 맨 위 또는 맨 아래 한 곳에.
- 넓은 표는 첫 열을 고정한다. 칸 안 컨트롤은 xs(24).
- 행이 없으면 EmptyState, 불러오는 중이면 Skeleton 행.

**참고한 디자인** `shadcn/ui Table` · `TanStack Table`
