# ToggleButton

한 번 누르면 켜지고 다시 누르면 꺼지는 도구 버튼. 켜진 상태는 세이지(`primary-soft` 바탕 + `primary-strong` 글자)다.

- 예: 범례 보기, 표 펼치기, 굵게, 그래프 확대 도구.
- 여러 개를 붙여 도구 묶음으로 쓴다(테두리 상자 하나).
- 같은 데이터의 보기 기준 고르기는 SegmentedControl(무채색), 설정은 Switch.
- 아이콘만이면 `aria-label` + 툴팁.

참고한 디자인: shadcn/ui Toggle, WOS 켜진 도구 primary-soft
