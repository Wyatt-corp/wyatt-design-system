# Spacing

간격은 4 단위 숫자(`space-1` 4 ~ `space-10` 40)를 직접 고르지 않고 **자리 이름**(`tokens.json` layout)으로 쓴다. 같은 자리는 어느 앱이든 같은 간격이다.

| 자리 | 토큰 | 값 |
|---|---|---|
| 본문 좌우 · 위 | `page-pad-x` · `page-pad-top` | 24 · 20 |
| 페이지 머리 → 첫 내용 | `page-head-gap` | 20 |
| 페이지 머리 → 탭 줄 | `page-head-tabs` | 12 |
| 탭 줄 → 탭 내용 | `tabs-gap` | 20 |
| 섹션 사이 | `section-gap` | 32 |
| 섹션 소제목 → 내용 | `section-title-gap` | 12 |
| 같은 섹션 안 카드 · KPI 줄 · 표 사이(가로 · 세로) | `block-gap` | 16 |
| 카드 안쪽 | `card-pad` | 20(좁은 카드 · 패널 16) |
| 카드 머리 → 내용 | `card-head-gap` | 16 |
| 폼 필드 사이 · 라벨 → 입력 | `field-gap` · `label-gap` | 16 · 6 |
| 나란한 버튼 · 칩 사이 · 아이콘 → 글자 | `inline-gap` · `icon-gap` | 8 · 6 |

**원칙**
- 가까울수록 한 묶음이다: 라벨 6 < 카드 안 16 = 카드 사이 16 < 머리 아래 20 < 섹션 사이 32. 묶음이 클수록 간격이 크다.
- 섹션을 나눌 때 선 · 바탕색을 더하지 않고 간격(32)과 소제목으로 나눈다.
- 카드 사이 간격은 가로 · 세로 모두 16. 카드 안쪽(20)보다 작거나 같게 둔다(카드 밖이 안보다 넓으면 카드가 흩어져 보인다).
- 화면 CSS 에 `margin-top: 16px` 같은 숫자를 쓰지 않고 `w-blocks` · `w-section` 같은 틀(또는 토큰)을 쓴다.

**참고한 디자인** `Atlassian Spacing` · `Material 3 Layout spacing` · `WOS 본문 머리 A 규칙`
