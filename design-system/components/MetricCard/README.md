# MetricCard

화면 맨 위의 핵심 숫자 줄. **숫자마다 따로 카드**를 같은 폭으로 3 ~ 6개 나란히 둔다(사이 16 = `block-gap`, 좁으면 줄바꿈). 한 상자 안에 칸을 세로 선으로 나누는 모양은 쓰지 않는다(2026-12-09 결정: 숫자 하나하나가 따로 읽히고, 카드 · 차트 카드와 같은 모양으로 맞는다).

- 칸: 이름(13 흐림) → 값(metric-md 26 굵게 + 단위 13 흐림) → 아래 설명 한 줄(13, 증감은 DeltaNumber).
- 숫자는 `tabular-nums`, 천 단위 쉼표, 단위는 값 뒤 작게(`1,500억`).
- 화면 대표 숫자가 하나면 metric-lg 30.
- 값을 아직 못 받았으면 Skeleton, 비교 못 하면 `—`.

참고한 디자인: shadcn/ui Dashboard blocks · Atlassian Typography metric
