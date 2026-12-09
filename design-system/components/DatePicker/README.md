# DatePicker

날짜를 고르는 상자와 달력. 상자를 누르면 달력이 팝오버로 열리고, 날짜를 누르면 닫힌다.

- 표기: `2026. 12. 09.`(점 · 공백). 요일이 필요하면 `12. 9.(수)`.
- 일요일 숫자는 빨강(`down` 과 같은 값), 오늘은 테두리 · 굵게, 고른 날은 **초록 채움(`control-on-strong`) + 흰 글자**.
- 기간은 시작 · 끝 두 날짜를 고르고, 사이 날은 옅은 회색(muted).
- 자주 쓰는 기간(이번 달 · 지난 달 · 최근 3개월)은 달력 옆이 아니라 SegmentedControl 이나 FilterChips 로 먼저 고르게 한다.
- 휴대폰에서는 네이티브 날짜 입력을 써도 된다.

참고한 디자인: shadcn/ui Calendar · Date Picker · react-day-picker
