# Map

나라별 값을 세계 지도 위 단계색으로 보여 준다. 원천은 **[topojson/world-atlas](https://github.com/topojson/world-atlas)**(Natural Earth 1:110m, 퍼블릭 도메인)이고, 빌드할 때 [d3-geo](https://github.com/d3/d3-geo)로 SVG 경로를 만들어 둔 `assets/map/world-110m.json`(177개 나라, ISO 알파-2 키, 85KB, 남극 뺌)을 쓴다. 타일 지도(Leaflet · Mapbox · Google Maps)는 쓰지 않는다.

| 항목 | 규칙 |
|---|---|
| 투영 | 정거원통. `x = (경도 + 180) × 1200 / 360`, `y = (90 − 위도) × 1200 / 360`, viewBox `0 -30 1200 513`(남극 아래는 자름) |
| 색 | 바다 없음(바탕 그대로) · 값 없는 나라 `border`(옅은 회색) · 경계 흰 선 0.5 · 값은 `chart-1` 5단계(옅음 → 진함) · 고른 나라는 전경색 테두리 |
| 단계 | 구간은 화면이 정하고 범례에 구간 숫자를 적는다. 5단계를 넘기지 않는다 |
| 증감 | 증감을 칠할 때는 빨강(늘음) · 파랑(줄음) 두 계열(증감 색) |
| 확대 | 권역 단위만(SegmentedControl): 전체 · 국내 · 일본 · 중화권 · 동남아 · 북미 · EU. 자유 확대 · 끌기 없음. 바뀔 때 360ms(`ease-enter`), 동작 줄이기면 바로 |
| 작은 나라 | 싱가포르 · 홍콩처럼 작은 곳은 모양이 거의 안 보이니 값 표에서 고른다 |
| 상호작용 | 마우스 · 키보드 포커스에 Tooltip(나라 이름 + 값), 누르면 고름(표의 같은 행도 고름) |
| 접근성 | `<svg role="group" aria-label="…지도">`, 값 있는 나라만 탭으로 이동, **값은 지도 옆 표로도** 보여 준다 |
| 출처 | 지도 아래 작은 글 "지도: Natural Earth" |

예시 값은 모두 지어낸 값이다.

참고한 디자인: topojson/world-atlas(Natural Earth 110m) · d3-geo · 글로벌 비즈니스 진출 현황 지도
