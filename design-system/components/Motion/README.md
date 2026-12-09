# Motion

화면이 바뀔 때 툭 끊기지 않게 하는 공통 움직임. 값은 글로벌 비즈니스에서 쓰던 것을 그대로 올렸다(`tokens.json` motion).

| 일 | 움직임 | 값 |
|---|---|---|
| 페이지 이동(사이드바 메뉴 · 상세 열기) | 본문 틀이 아래 8px 에서 올라오며 나타남 | `duration-page` 360ms · `ease-enter` |
| 페이지 안 섹션(KPI 줄 · 카드 묶음) | 위에서부터 차례로 진입, 60ms 시차 · 최대 4단계 | `duration-section` 420ms · `stagger-step` |
| 스켈레톤 → 내용 | 페이지 진입과 같은 움직임(로딩 → 내용이 튀지 않게) | 360ms |
| 탭 · 보기 전환 | 내용만 흐리게 나타남(이동 없음) | `duration-overlay` 200ms |
| 메뉴 · 팝오버 · 툴팁 · 다이얼로그 · 토스트 | 나타날 때 200ms, 사라질 때 150ms | `ease-enter` · `ease-exit` |
| hover · 펼침 화살표 · 스위치 · 체크 | 색 · 회전만 | `duration-fast` 150ms |

**하지 않는 것**
- 셸(상단바 · 사이드바) · PageHeader 는 움직이지 않는다. 바뀌는 본문만 움직인다.
- 필터 · 기간을 바꿔 다시 불러올 때는 진입 움직임을 다시 틀지 않는다(이전 값을 흐리게 두고 얇은 진행 줄, 로딩 상태 규칙).
- 옆으로 미는 페이지 전환 · 튀는(spring · bounce) 곡선 · 확대 축소 · 숫자 굴리기 · 차트 그려지기 애니메이션은 쓰지 않는다. 지도 나라 들어올림(700ms)만 지도 전용 예외.
- 한 움직임은 420ms 를 넘지 않는다(섹션 시차까지 더해 전체 660ms 안).
- 끝난 뒤 `transform` 을 남기지 않는다(`animation-fill-mode: backwards`). 남기면 그 안의 고정 목차 · 머리가 스크롤에 밀린다.
- 운영체제의 "동작 줄이기"(`prefers-reduced-motion`)가 켜져 있으면 모두 끈다.

**쓰는 법**: 본문 틀에 `w-enter`, 섹션을 감싼 요소에 `w-enter-sections`, 탭 패널에 `w-tab-panel-enter`. 라우트가 바뀔 때만 본문 틀의 key 를 바꿔 다시 그린다(React: `<main key={pathname} className="w-enter">`).

**참고한 디자인** `글로벌 비즈니스 motion.css 2026-11` · `Material 3 Easing and duration` · `Atlassian Motion`
