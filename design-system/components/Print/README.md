# Print

보고서형 화면(사업계획 · 월간 보고)을 종이 · PDF 로 낼 때. **따로 PDF 를 만들지 않고 브라우저 인쇄(PDF 로 저장)** 를 쓴다. 공용 CSS(`wyatt.css`)의 `@media print` 가 아래를 해 준다.

- 셸(상단바 · 사이드바 · 목차 · 도구 버튼 · 토스트)을 숨기고 본문만. `w-no-print` 를 붙인 것도 숨긴다.
- **A4 가로**, 여백 12mm, 바탕 흰색, 색은 그대로(`print-color-adjust: exact`, 증감 빨강 · 파랑 유지).
- 첫 쪽 머리: 화면 이름 · 범위(PageHeader) · 데이터 기준 시각(DataStamp) · 출력 시각. 쪽 아래 `3 / 12`.
- 카드 · 표 행 · 차트가 쪽 사이에서 잘리지 않게(`break-inside: avoid`), 큰 구역(h2)은 새 쪽에서 시작해도 된다.
- 접어 둔 내용(Collapsible)은 펼쳐서 인쇄. 가로로 넘치는 표는 줄여 맞추지 말고 열을 나눠 다음 쪽으로.
- 버튼 이름은 `인쇄`(`⌘ P`), "PDF 다운로드" 같은 따로 된 버튼을 만들지 않는다.

**참고한 디자인** `GOV.UK Print styles` · `Atlassian 페이지 인쇄` · `MDN @page`
