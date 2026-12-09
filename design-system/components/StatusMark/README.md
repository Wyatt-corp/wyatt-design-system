# StatusMark

상태를 점(8px)으로 보이는 표시. 반드시 글자와 함께 쓴다(색만으로 뜻을 전하지 않는다).

- 상태 점: neutral, primary(진행, 완료), warning, danger(Badge 와 같은 뜻).
- 달성률 신호등(BM): 100% 초과 파랑(`up`), 90% 초과 ~ 100% 이하 세이지(`primary`), 90% 이하 빨강(`destructive`). 따로 둔 신호색 토큰은 없앴다(2026-12-09). 점, 진척 막대 전용.
- 빨강 채움은 버튼이 아니라 이런 점, 막대에만.

참고한 디자인: WOS StatusMark, BM-01 신호등
