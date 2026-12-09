# MetricCard

화면 맨 위의 핵심 숫자 줄. 한 카드 안에 같은 폭 칸 4 ~ 6개, 칸 사이 세로 선.

- 칸: 이름(12 흐림) → 값(metric-md 24 굵게 + 단위 12 흐림) → 아래 설명 한 줄(12, 증감은 DeltaNumber).
- 숫자는 `tabular-nums`, 천 단위 쉼표, 단위는 값 뒤 작게(`1,500억`).
- 화면 대표 숫자가 하나면 metric-lg 28.
- 값을 아직 못 받았으면 Skeleton, 비교 못 하면 `—`.

**참고한 디자인** `shadcn/ui Dashboard blocks` · `Atlassian Typography metric`
