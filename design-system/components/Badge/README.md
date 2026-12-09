# Badge

한두 단어의 상태 표시. 옅은 바탕 + 진한 글자 + 같은 색 옅은 테두리, 13px.

| tone | 뜻 |
|---|---|
| neutral(회색) | 할 일 · 대기 · 해당 없음 · 분류 |
| info(파랑) | 진행 중 · 집계 중 · 이번 달 · 예정 |
| success(초록) | 완료 · 확정 · 고정 · 반영됨 · 정상 |
| warning(노랑, 글자 warning-deep) | 주의 |
| danger(빨강) | 위험 · 오류 |
| primary(브랜드) | 상태가 아닌 브랜드 강조(NEW 등) |

- 개수는 Badge 가 아니라 CountBadge. 숫자 증감은 DeltaNumber.
- 상태 글자는 늘 같은 낱말을 쓴다(완료/완료됨 섞지 않기).

**참고한 디자인** `Atlassian Lozenge` · `Jira 상태 관례` · `shadcn/ui Badge`
