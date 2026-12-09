# AppHeader

앱 맨 위 한 줄(높이 56, 흰 바탕, 아래 1px 선). 왼쪽 로고(잠금 로고 높이 22) · 오른쪽 도구(검색 · 알림 · 내 정보).

- 지금 화면 이름은 상단바에 다시 쓰지 않는다(PageHeader 가 쓴다).
- 오른쪽 도구 순서: 검색 → 알림(CountBadge 겹침) → 내 계정(Avatar 32). 아이콘 버튼은 ghost 32 + 툴팁.
- 휴대폰에서는 사이드바 대신 왼쪽 ☰ 버튼과 가로 스크롤 탭.
- OS 안에 넣은(iframe) 앱은 자기 상단바를 숨긴다(OS 셸이 그린다).

**참고한 디자인** `shadcn/ui Blocks · Dashboard` · `HR Header` · `WOS 셸 상단바`
