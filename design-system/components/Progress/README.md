# Progress

끝이 정해진 작업(파일 올리기 · 엑셀 내보내기 · 일괄 반영)이 **얼마나 됐는지** 보이는 막대. 끝을 모르면 Spinner 나 Skeleton.

- 높이 6, 바탕 `muted`, 채움은 상태색: 진행 중 `info` · 끝 `success` · 실패 `destructive`. 모서리 둥글게.
- 막대 위 한 줄: 왼쪽 무엇을 하는지(`엑셀 반영 중`), 오른쪽 숫자(`120 / 480행 · 25%`, `tabular-nums`).
- 10초가 넘을 작업만 막대를 보인다(그보다 짧으면 버튼 Spinner). 1분이 넘으면 `약 2분 남음` + "닫아도 계속됩니다(끝나면 알림)".
- 끝나면 success 로 바꾸고 결과 한 줄(`480행 반영`), 실패는 몇 행이 왜 실패했는지 + 실패 행 내려받기.
- `role="progressbar"` + `aria-valuenow`. 움직임은 `prefers-reduced-motion` 에서 끈다.

**참고한 디자인** `shadcn/ui Progress` · `Atlassian Progress bar` · `WOS 로딩 규칙 2026-11-09`
