# Badge

한두 단어의 상태 표시. 옅은 바탕 + 진한 글자 + 같은 색 옅은 테두리, 14px. tone 은 넷: neutral, primary, warning, danger. primary(초록) 배지는 포인트 초록: 옅은 `success-soft` 바탕 + 진한 `success-strong` 글자 + `success` 45% 테두리(2026-12-10). 파랑은 증감(늘었다) 전용이라 상태에 쓰지 않는다.

| tone | 뜻 |
|---|---|
| neutral(회색) | 할 일, 대기, 해당 없음, 분류 |
| primary(세이지 초록) | 진행 중, 집계 중, 반영 중, 예정, 완료, 확정, 반영됨, 정상(2026-12-09: 진행과 끝을 한 색으로 통일, 글자로 구분) |
| warning(노랑, 글자 warning-deep) | 주의 |
| danger(빨강) | 위험, 오류 |

- 개수는 Badge 가 아니라 CountBadge. 숫자 증감은 DeltaNumber.
- 상태 글자는 늘 같은 낱말을 쓴다(완료/완료됨 섞지 않기).

참고한 디자인: Atlassian Lozenge, Jira 상태 관례, shadcn/ui Badge
