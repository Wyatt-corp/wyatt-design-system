// Wyatt 디자인 시스템: components/<Comp>/README.md, preview.html 을 만든다. node gen.mjs
import fs from 'node:fs'
import path from 'node:path'

const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), '../design-system/components')
const P = {
  chevronDown: 'M6 9l6 6 6-6', chevronLeft: 'M15 18l-6-6 6-6', chevronRight: 'M9 18l6-6-6-6', check: 'M20 6L9 17l-5-5',
  x: 'M18 6L6 18M6 6l12 12', plus: 'M12 5v14M5 12h14', search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  calendar: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01', alert: 'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3', trash: 'M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4h6v2',
  copy: 'M20 9h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
  home: 'M3 10l9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z', chart: 'M3 3v18h18M7 16v-4M12 16V8M17 16v-7',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6', settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  inbox: 'M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z',
  bold: 'M6 4h8a4 4 0 0 1 0 8H6zM6 12h9a4 4 0 0 1 0 8H6z', list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  filter: 'M22 3H2l8 9.5V19l4 2v-8.5z', bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',
  refresh: 'M21 12a9 9 0 1 1-2.6-6.4L21 8M21 3v5h-5', arrowLeft: 'M19 12H5M12 19l-7-7 7-7', arrowUp: 'M12 19V5M5 12l7-7 7 7', arrowDown: 'M12 5v14M19 12l-7 7-7-7', arrowUpDown: 'M7 15l5 5 5-5M7 9l5-5 5 5', upload: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12', sheet: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8M10 9H8', lock: 'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4', searchX: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3M8.5 8.5l5 5M13.5 8.5l-5 5', serverOff: 'M5 3h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 13h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM7 7h.01M7 17h.01', panelLeft: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18', refresh: 'M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M3 21v-5h5'
}
const I = (n, cls = '') => `<svg class="w-ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`
const B = { hr: '/_blob/1ab13aa3d22d6cdbdf67aad9a246fc6c', ra2: '/_blob/3e9e79073bc3cc5b2a8923e014383dbf', ra: '/_blob/79d71172ed1fe880ef70ef34a7bbc969', icon: '/_blob/459c577dbc36b9b32b698bdf01e7233e', os: '/_blob/a26903c97d1ef11af01deabc40c146a2' }
const ref = (...r) => `<div class="w-ref">참고 ${r.join(', ')}</div>`
const preview = (group, height, subtitle, refs, body, { gray = false, stage = true, width = 0 } = {}) => `<!-- @dsCard group="${group}" height=${height}${width ? ` width=${width}` : ''} subtitle="${subtitle}" -->
<!doctype html>
<html lang="ko">
<head><meta charset="utf-8"></head>
<body>
<div id="root"${stage ? ` class="w-stage${gray ? ' is-gray' : ''}"` : ''} style="position:relative">
${stage ? ref(...refs) : ''}
${body}
</div>
<script>Wyatt.init(document.getElementById('root'))</script>
</body>
</html>
`
const C = []
const add = (name, group, height, subtitle, refs, readme, body, opt) => C.push({ name, group, height, subtitle, refs, readme, body, opt })
const refLine = (refs) => `참고한 디자인: ${refs.join(', ')}`

/* ───────── 동작 ───────── */
add('Button', '동작', 230, '기본, 보조, 위험, 크기', ['shadcn/ui Button', 'WOS 버튼 규칙 2026-11-06'],
`누르면 무언가를 하는 단추. 기본(저장) 버튼은 옅은 세이지 바탕(\`primary-soft\`) + 진한 세이지 글자(\`primary-strong\`) + 세이지 테두리이고, 꽉 채우지 않는다. **모든 버튼은 1px 테두리가 있다**(2026-12-09 통일). 글 안 link 와, 아이콘 하나만 있는 outline, ghost 버튼(펼침 화살표, 사이드바 접기, 도구 줄 아이콘)은 테두리 없음(2026-12-10).

| variant | 쓰는 곳 |
|---|---|
| 기본(soft) | 화면의 주 동작 하나: 저장, 일정 추가, 확인 창의 확정 |
| outline | 보조 동작: 취소, 내보내기, 필터 열기 |
| ghost | 도구 줄, 목록 안의 조용한 동작. outline 과 같은 회색 테두리, 바탕만 투명(아이콘만 있으면 테두리 없음) |
| destructive | 삭제 같은 위험 동작(테두리 + 빨강 글자). 빨강으로 채우지 않는다 |
| link | 글 안의 이동 |

- 크기는 \`size\` 로만 고른다: xs 24(표 칸 안, 그림자 없음, 글자 14), toolbar 28(도구 줄), sm 32(카드, 페이지 머리, 대화상자), default 36, lg 40. 같은 줄의 입력, 선택 상자와 같은 size 를 쓴다.
- 글자는 동사로 끝낸다: "저장", "내보내기", "삭제". 아이콘만 있는 버튼은 \`aria-label\` 과 툴팁을 둔다.
- 기다리는 동안은 글자 앞에 Spinner + \`disabled\`. 글자를 "저장 중…"으로 바꾸지 않는다.
- 한 화면에 기본 버튼은 하나. 화면 CSS 로 버튼을 초록, 빨강으로 칠하지 않는다.
- 예외: Chat 보내기 버튼만 진한 세이지 채움(\`primary-strong\` + 흰 아이콘).

${refLine(['shadcn/ui Button', 'WOS 버튼 규칙 2026-11-06'])}`,
`<div class="w-row"><button class="w-btn">저장</button><button class="w-btn is-outline">${I('download')}내보내기</button><button class="w-btn is-ghost">${I('plus')}행 추가</button><button class="w-btn is-destructive">${I('trash')}삭제</button><button class="w-btn is-link">자세히 보기</button></div>
<div class="w-row"><button class="w-btn size-xs">xs 24</button><button class="w-btn size-toolbar is-outline">toolbar 28</button><button class="w-btn size-sm is-outline">sm 32</button><button class="w-btn is-outline">default 36</button><button class="w-btn size-lg is-outline">lg 40</button></div>
<div class="w-row"><button class="w-btn" disabled><span class="w-spinner"></span>저장</button><button class="w-btn is-outline is-icon size-sm" aria-label="복사">${I('copy')}</button><button class="w-btn is-ghost is-icon size-sm" aria-label="더 보기">${I('more')}</button><button class="w-btn is-outline" disabled title="권한이 없습니다">비활성</button></div>`)

/* ───────── 입력 ───────── */
add('Input', '입력', 290, '글자 입력, 검색, 오류', ['shadcn/ui Input', 'shadcn/ui Textarea'],
`한 줄, 여러 줄 글자를 받는 칸. 라벨은 칸 위(굵게), 도움말, 오류는 칸 아래 14px.

- 라벨은 늘 보인다. placeholder 를 라벨 대신 쓰지 않는다(예시 값만).
- 오류는 테두리 \`destructive\` + 아래 한 줄 이유("2026-12-31 이전 날짜만 넣을 수 있습니다"). 색만으로 알리지 않는다.
- 숫자 입력은 오른쪽 정렬, 천 단위 쉼표, \`inputmode="decimal"\`(휴대폰 숫자판). 단위는 칸 오른쪽 바깥에 흐리게.
- 높이는 Button 과 같은 size 단계(xs 24, sm 32, default 36). 표 칸 안은 xs.
**검색 칸(어디서나 하나, 2026-12-09)**
- 목록, 표, 상단바, 사이드바, 패널에서 "걸러 찾는" 칸은 모두 같다: **높이 32, 글자 16, 왼쪽 돋보기 16, 폭 240**(사이드바, 패널, 좁은 화면은 꽉 채움 \`is-block\`). 화면마다 높이, 폭, 글자를 바꾸지 않는다.
- placeholder 는 찾을 대상만 명사로(\`이름, 사번, 조직\`, \`브랜드, 나라\`). "검색어를 입력하세요" 같은 문장은 쓰지 않는다.
- 입력하면 바로 거른다(누르는 버튼 없음, 300ms 기다렸다가). 값이 있으면 오른쪽 끝에 지우기 X.
- 같은 줄의 버튼, 필터도 32 로 맞춘다. 표 위 도구 줄은 검색 칸이 기준이다.
- 폼 안에서 값을 고르는 칸(Combobox, Select)은 검색 칸이 아니라 폼 칸이라 다른 폼 칸과 같은 36 이다.

${refLine(['shadcn/ui Input', 'shadcn/ui Textarea'])}`,
`<div class="w-row" style="align-items:flex-start;gap:24px">
<label class="w-field"><span class="w-field-label">브랜드 이름</span><input class="w-input" placeholder="예: 어노브"><span class="w-field-help">사업계획 범위 트리에 표시되는 이름.</span></label>
<label class="w-field"><span class="w-field-label">’27 매출 목표(억원)</span><input class="w-input is-invalid w-num" value="-12" style="text-align:right" inputmode="decimal"><span class="w-field-error">0 이상만 넣을 수 있습니다.</span></label>
<div class="w-field"><span class="w-field-label">검색</span><span class="w-search">${I('search')}<input class="w-input" type="search" placeholder="품번, 상품명" aria-label="검색"></span><span class="w-field-help">옆 입력 칸과 같은 높이.</span></div>
</div>
<label class="w-field" style="max-width:480px"><span class="w-field-label">메모</span><textarea class="w-input" placeholder="바뀐 이유를 적어 주세요"></textarea></label>`)

add('Select', '입력', 415, '단일 선택 목록', ['shadcn/ui Select', 'Radix Select'],
`정해진 목록에서 값 하나를 고르는 상자. 눌러서 열고, 고른 값에는 오른쪽 체크가 붙는다.

- 6개 이상이거나 자리가 좁을 때 쓴다. 2 ~ 5개이고 바로 화면이 바뀌면 SegmentedControl, 폼 안에서 모두 보여야 하면 RadioGroup.
- 화살표는 부품이 그린다: ChevronDown 16px, 흐린 회색, 오른쪽 여백 = 왼쪽 여백. 브라우저 기본 화살표, ▾ 글자를 쓰지 않는다.
- 왼쪽에 14px 흐린 라벨("기준월")을 붙이면 필터 줄에서 무엇을 고르는지 보인다.
- 서버 폼(\`name\` 제출), 빈 값 선택지, 아주 긴 목록은 네이티브 select 를 같은 모양으로(NativeSelect).
- 열린 목록은 Esc, 바깥 클릭으로 닫힌다.

${refLine(['shadcn/ui Select', 'Radix Select'])}`,
`<div class="w-row" style="align-items:flex-start;gap:24px">
<div class="w-col"><span class="w-label">기준월</span>
<div class="w-dd" data-w-dd data-w-select><button class="w-select" aria-haspopup="listbox" aria-expanded="false"><span class="w-select-value">2026년 12월</span>${I('chevronDown')}</button>
<div class="w-menu" role="listbox">${['2026년 12월', '2026년 11월', '2026년 10월', '2026년 9월'].map((m, i) => `<button class="w-menu-item" role="option" aria-selected="${i === 0}">${m}${I('check', 'w-check-mark')}</button>`).join('')}</div></div></div>
<div class="w-col"><span class="w-label">나라</span>
<div class="w-dd is-open" data-w-dd data-w-select><button class="w-select" aria-haspopup="listbox" aria-expanded="true"><span class="w-select-value is-placeholder">나라 고르기</span>${I('chevronDown')}</button>
<div class="w-menu" role="listbox"><div class="w-menu-label">중화권</div>${['중국', '대만', '홍콩'].map((m) => `<button class="w-menu-item" role="option" aria-selected="false">${m}${I('check', 'w-check-mark')}</button>`).join('')}<div class="w-menu-sep"></div><div class="w-menu-label">앵글로</div>${['미국', '영국', '캐나다'].map((m) => `<button class="w-menu-item" role="option" aria-selected="false">${m}${I('check', 'w-check-mark')}</button>`).join('')}</div></div></div>
</div>`)

add('Combobox', '입력', 360, '검색 선택', ['shadcn/ui Combobox', 'Radix Popover + cmdk', 'HR OrgCombobox, PersonPicker'],
`목록이 길어 **입력해서 찾아 고르는** 상자(조직, 사람, 품번). 글자를 칠 때마다 목록을 거르고, 고르면 상자가 고른 값으로 바뀐다.

- 목록이 20개를 넘거나 서버에서 찾아 와야 하면 Combobox, 그보다 적으면 Select.
- 항목은 두 줄까지: 이름(16) + 흐린 부가 정보(14, “인사팀, 매니저, 2021031”).
- 고른 뒤에는 회색(muted) 상자에 이름 + 부가 정보 + 오른쪽 ✕(다시 고르기). 고른 상태를 초록으로 칠하지 않는다.
- 찾는 중은 목록 자리에 Spinner + “찾는 중…”, 결과가 없으면 “‘홍길’과 맞는 사람이 없습니다”.
- 서버 검색은 입력이 멈추고 200ms 뒤에 보낸다. ↑ ↓ Enter 로 고르고 Esc 로 닫는다.
- 높이, 모서리는 Input 과 같다(36, 표 칸 안 24).

${refLine(['shadcn/ui Combobox', 'Radix Popover + cmdk', 'HR OrgCombobox, PersonPicker'])}`,
`<div class="w-row" style="gap:32px;align-items:flex-start">
<div class="w-col" style="padding-bottom:200px"><span class="w-label">사람 고르기, 입력 가능</span>
<div class="w-combo is-open" data-w-combo><div class="w-input-wrap">${I('search')}<input class="w-input" placeholder="이름, 사번, 조직으로 찾기" role="combobox" aria-expanded="true" value=""></div>
<div class="w-combo-value" hidden><span class="w-combo-name"></span><span class="w-combo-meta"></span><button type="button" aria-label="다시 고르기">${I('x')}</button></div>
<div class="w-menu" role="listbox">${[['김민지', '인사팀, 매니저, 2021031'], ['김도윤', '브랜드전략실, 리드, 2019114'], ['박서연', '글로벌사업팀, 매니저, 2022087'], ['이준호', 'SCM팀, 사원, 2023012']].map(([n, m]) => `<button class="w-menu-item w-combo-opt" role="option" data-name="${n}" data-meta="${m}">${n}<small>${m}</small></button>`).join('')}<div class="w-combo-empty" hidden>맞는 사람이 없습니다</div></div></div></div>
<div class="w-col" style="margin-left:40px"><span class="w-label">고른 뒤</span>
<div class="w-combo" data-w-combo><div class="w-input-wrap" hidden>${I('search')}<input class="w-input" placeholder="조직 이름 입력"></div>
<div class="w-combo-value"><span class="w-combo-name">브랜드전략실</span><span class="w-combo-meta">Wyatt › 경영지원본부</span><button type="button" aria-label="다시 고르기">${I('x')}</button></div>
<div class="w-menu" role="listbox">${['브랜드전략실', '인사팀', '글로벌사업팀', 'SCM팀'].map((n) => `<button class="w-menu-item w-combo-opt" role="option" data-name="${n}" data-meta="Wyatt">${n}</button>`).join('')}</div></div></div>
</div>`)

add('DatePicker', '입력', 860, '달력, 날짜, 월, 연 선택', ['shadcn/ui Calendar, Date Picker', 'react-day-picker'],
`날짜를 고르는 상자와 달력. 상자를 누르면 달력이 팝오버로 열리고, 날짜를 누르면 닫힌다.

- 표기: \`2026. 12. 09.\`(점, 공백). 요일이 필요하면 \`12. 9.(수)\`.
- 일요일 숫자는 빨강(\`down\` 과 같은 값), 오늘은 테두리, 굵게, 고른 날은 **진한 세이지 채움(\`primary-strong\`) + 흰 글자**.
- 기간은 시작, 끝 두 날짜를 고르고, 사이 날은 옅은 회색(muted).
- 자주 쓰는 기간(이번 달, 지난 달, 최근 3개월)은 달력 옆이 아니라 SegmentedControl 이나 FilterChips 로 먼저 고르게 한다.
- **월 화면, 연 화면**(2026-12-09): 일 단위로 고를 필요가 없는 기간(월 실적, 연 계획)은 달력 대신 12칸 격자로 고른다. 월 화면은 머리에 \`2026년\` + 1월 ~ 12월 4열 3줄, 연 화면은 \`2016년 – 2027년\` 처럼 12해를 같은 격자로 보인다. 고른 칸은 진한 세이지 채움 + 흰 글자, 이번 달, 올해는 테두리.
- 단위를 바꿔 쓰는 곳(기간 설정)은 팝오버 머리 오른쪽에 \`일 / 월 / 년\` SegmentedControl(sm). 단위를 바꿔도 고른 값의 앞부분(해, 달)은 이어진다.
- 아직 오지 않은 달, 해는 데이터가 없으면 \`disabled\`(흐린 글자, 누를 수 없음). 닫힌 상자 표기: 일 \`2026. 09. 18.\`, 월 \`2026년 9월\`, 연 \`2026년\`.
- 휴대폰에서는 네이티브 날짜 입력을 써도 된다.

${refLine(['shadcn/ui Calendar, Date Picker', 'react-day-picker'])}`,
`<div class="w-row" style="align-items:flex-start;gap:32px">
<div class="w-col"><span class="w-label">기준일</span>
<div class="w-dd is-open" data-w-dd><button class="w-select" aria-haspopup="dialog" aria-expanded="true" style="min-width:200px"><span style="display:flex;gap:8px;align-items:center">${I('calendar')}<span class="w-select-value w-num">2026. 12. 09.</span></span>${I('chevronDown')}</button>
<div class="w-pop"><div class="w-cal" data-w-cal="2026-12" data-selected="2026-12-09" data-today="2026-12-09"></div></div></div></div>
<div class="w-col" style="margin-left:290px"><span class="w-label">달력만(페이지 안)</span><div class="w-cal" data-w-cal="2027-01" data-selected="2027-01-15" data-today="2026-12-09"></div></div>
</div>
<div class="w-row" style="align-items:flex-start;gap:32px;margin-top:64px">
<div class="w-col"><span class="w-label">월 화면(단위 바꾸기 포함)</span><div class="w-cal" data-w-cal="2026-09" data-mode="month" data-units="day,month,year" data-selected="2026-09" data-today="2026-09-18" data-max="2026-09"></div></div>
<div class="w-col"><span class="w-label">연 화면</span><div class="w-cal" data-w-cal="2026" data-mode="year" data-selected="2026" data-today="2026-09-18" data-max="2027"></div></div>
</div>`)

add('Checkbox', '입력', 190, '다중 선택, 폼 켜고 끄기', ['shadcn/ui Checkbox'],
`여러 개를 고르거나, 나중에 저장하는 폼에서 켜고 끄는 칸. 고르면 **진한 포인트 초록 채움(\`success-strong\` #1f7a50) + 흰 체크**(2026-12-10). 라디오, 스위치, 초록 배지와 같은 색이다. 표에서 고른 행 바탕은 초록이 아니라 회색(\`bg-muted\`).

- 바로 적용되는 설정이면 Switch. 하나만 고르면 RadioGroup.
- 라벨을 눌러도 바뀐다(라벨이 칸 오른쪽, 간격 8).
- 일부만 고른 묶음 머리는 \`indeterminate\`(가로줄).
- 크기는 16px 하나. 표 칸 안에서도 그대로 둔다.
- 차트 범례에서 계열을 켜고 끌 때도 이 체크박스다(색은 옆 견본 색으로 보인다).

${refLine(['shadcn/ui Checkbox'])}`,
`<div class="w-row" style="gap:32px;align-items:flex-start">
<div class="w-col"><label class="w-choice"><input type="checkbox" class="w-check" data-indeterminate> 전체 브랜드</label>
<div class="w-col" style="padding-left:24px"><label class="w-choice"><input type="checkbox" class="w-check" checked> 어노브</label><label class="w-choice"><input type="checkbox" class="w-check" checked> 닥터포헤어</label><label class="w-choice"><input type="checkbox" class="w-check"> 탱글엔젤</label></div></div>
<div class="w-col"><label class="w-choice"><input type="checkbox" class="w-check" checked> 약관에 동의</label><label class="w-choice" style="opacity:.45"><input type="checkbox" class="w-check" disabled> 권한 없음</label></div>
</div>`)

add('RadioGroup', '입력', 184, '폼 단일 선택', ['shadcn/ui Radio Group'],
`2 ~ 5개 선택지를 **모두 보여 주며** 하나를 고르는 폼 컨트롤. 고르면 테두리와 가운데 점이 진한 포인트 초록(\`success-strong\`, 체크박스, 스위치와 같은 색).

- 폼 안에서 저장 전에 고를 때 쓴다. 고르는 즉시 화면이 바뀌면 SegmentedControl.
- 선택지가 6개 이상이면 Select.
- 기본값을 하나 미리 고른다(빈 상태로 두지 않는다).
- 세로로 쌓는 게 기본, 짧은 2 ~ 3개만 가로.

${refLine(['shadcn/ui Radio Group'])}`,
`<div class="w-row" style="gap:40px;align-items:flex-start">
<fieldset class="w-col" style="border:0;margin:0;padding:0"><legend class="w-field-label" style="margin-bottom:8px">환산 통화</legend>
<label class="w-choice"><input type="radio" name="c" class="w-radio" checked> 원화(KRW)</label><label class="w-choice"><input type="radio" name="c" class="w-radio"> 달러(USD)</label><label class="w-choice"><input type="radio" name="c" class="w-radio"> 엔화(JPY)</label></fieldset>
<fieldset class="w-col" style="border:0;margin:0;padding:0"><legend class="w-field-label" style="margin-bottom:8px">알림 받기</legend>
<div class="w-row" style="gap:16px"><label class="w-choice"><input type="radio" name="n" class="w-radio" checked> 매일</label><label class="w-choice"><input type="radio" name="n" class="w-radio"> 매주</label></div></fieldset>
</div>`)

add('Switch', '입력', 201, '즉시 적용 설정', ['shadcn/ui Switch', 'Apple HIG Toggles'],
`누르는 순간 적용되는 설정. 저장 버튼이 없는 곳에 쓴다. 켜지면 진한 포인트 초록(\`success-strong\`, 체크박스, 라디오와 같은 색).

- 라벨은 켜지는 것을 쓴다("알림 받기"). "켜기/끄기" 글자를 따로 붙이지 않는다.
- 폼 안에서 저장 뒤에 적용되면 Checkbox.
- 설정 목록은 한 줄에 라벨(+ 설명) 왼쪽, 스위치 오른쪽.
- 켜는 데 시간이 걸리면 스위치는 그대로 두고 옆에 Spinner.

${refLine(['shadcn/ui Switch', 'Apple HIG Toggles'])}`,
`<div style="max-width:440px">
<div class="w-switch-row"><div><div style="font-weight:var(--weight-medium)">W-시그널 알림 받기</div><div class="w-label">감지되면 알림센터와 Slack 으로 보냅니다.</div></div><button class="w-switch" role="switch" aria-checked="true" aria-label="W-시그널 알림 받기"></button></div>
<div class="w-switch-row"><div><div style="font-weight:var(--weight-medium)">주말 제외</div><div class="w-label">일별 차트에서 토, 일 제외.</div></div><button class="w-switch" role="switch" aria-checked="false" aria-label="주말 제외"></button></div>
</div>`)

/* ───────── 고르기 ───────── */
add('SegmentedControl', '선택', 278, '보기 전환', ['shadcn/ui Tabs(회색 트랙)', 'Apple HIG Segmented controls', 'BM 월드맵 권역 선택'],
`같은 데이터를 **다른 기준으로 다시 보는** 전환(2 ~ 5개, 하나만 고름). 누르면 그 자리의 표, 차트가 바로 바뀐다.

- 예: 연간/월별, 직접이익/공헌이익/영업이익, 수량/매출, 원화/달러, 전체/팀별/국가별.
- 모양(2026-12-09 결정): **회색 트랙(\`muted\`) 안의 흰 알약**. 고른 칸만 흰 바탕 + 옅은 그림자 + 전경색 글자, 나머지는 흐린 글자. 칸 사이 선은 없다.
- 움직임: 다른 칸을 누르면 흰 알약이 그 칸으로 **미끄러져 간다**(위치, 폭 200ms, \`ease-enter\`). 글자색은 150ms. 동작 줄이기면 바로 옮긴다. 알약은 부품이 그린다(\`w-seg-thumb\`, 화면이 따로 그리지 않음).
- 칸이 많아도(권역 8개 등) 한 줄. 넘치면 Select 로 바꾼다.
- **트랙 없는 모양**(\`is-plain\`, 2026-12-09): 회색 페이지 바탕(\`surface-page\`) 위에서는 회색 트랙이 바탕에 묻히므로 트랙을 그리지 않고 고른 칸만 흰 알약으로 둔다. 이 모양은 알약이 **미끄러지지 않고 바로 바뀐다**(움직임 없음). 트랙 여백이 없으니 칸 높이는 컨트롤 높이 그대로(32, 도구 줄 28)다. 미끄러지는 움직임은 트랙이 보이는 흰 바탕(카드, 흰 머리 띠) 위 기본 모양에만.
- 높이는 같은 줄 컨트롤과 같다: 카드 머리 32, 도구 줄 28.
- **다른 내용**으로 옮겨 가면 Tabs, **걸러 내면** FilterChips.
- 선택 상태는 \`aria-pressed\` 로 표시한다.

${refLine(['shadcn/ui Tabs(회색 트랙)', 'Apple HIG Segmented controls', 'BM 월드맵 권역 선택'])}`,
`<div class="w-card" style="max-width:560px"><div class="w-card-head"><h3 class="w-card-title">매출 트렌드<small>단위 억원</small></h3>
<div class="w-seg" data-w-single data-w-out="#seg-out"><button aria-pressed="false">연간</button><button aria-pressed="true">월별</button></div></div>
<div class="w-label">지금 보기: <b id="seg-out" style="color:var(--foreground)">월별</b></div></div>
<div class="w-row"><span class="w-label">트랙 없는 모양, 권역 8칸</span><div class="w-seg is-plain" data-w-single>${['전체', '국내', '일본', '중화권', '앵글로', '동남아', 'EU', 'ROW'].map((n, i) => `<button aria-pressed="${i === 4}">${n}</button>`).join('')}</div></div>
<div class="w-row"><span class="w-label">트랙 없는 모양, 도구 줄 28</span><div class="w-seg is-plain size-toolbar" data-w-single><button aria-pressed="true">직접이익</button><button aria-pressed="false">공헌이익</button><button aria-pressed="false">영업이익</button></div></div>`, { gray: true })

add('Tabs', '선택', 220, '하위 화면 이동(밑줄 탭)', ['Primer UnderlineNav', 'shadcn/ui Tabs', 'WOS 선택 컨트롤 2026-10-25'],
`같은 화면 안에서 **다른 내용**(하위 화면, 목록)으로 옮겨 가는 밑줄 탭. 한 가지 모양만 쓴다.

- 예: 목록 / 승인 대기 / 완료, sell-out / sell-in, 구성원 / 조직.
- **탭으로 나누지 않는 것**: 한 문서의 이어지는 부분(사업계획의 요약, 매출, 손익, 손익 계산기 등)은 탭이 아니라 **한 페이지에 세로로 이어 두고 본문 위 가로 목차**(TableOfContents)로 옮겨 간다. 탭은 서로 따로 쓰는 하위 화면이 둘 이상일 때만.
- 글자 16 medium, 고른 탭만 전경색 글자 + **2px 진한 세이지 밑줄**(\`primary-strong\`), 나머지는 흐린 글자, 줄 아래 1px 구분선.
- **선 두께(2026-12-10)**: 구분선 1px \`border\`, 고른 표시 2px \`primary-strong\`. 고른 표시는 구분선 **위를 덮는다**: 두 선의 바닥이 같고, 고른 탭 아래에는 세이지 2px 만 보인다(세이지 1px 아래 회색 1px 가 쌓여 보이면 틀림). 구분선은 줄의 안쪽 그림자(\`inset 0 -1px 0\`)로 그려, 줄이 넘쳐 가로로 스크롤해도(overflow) 고른 표시가 잘리지 않게 한다. 줄 밖으로 내민 선(\`bottom: -1px\`, \`margin-bottom: -1px\` + 줄의 \`border-bottom\`)은 overflow 에 잘려 1px 만 남는다.
- 탭 옆 개수는 CountBadge(neutral).
- 같은 데이터를 다르게 보는 것이면 SegmentedControl 이다(탭으로 만들지 않는다).
- 페이지 머리 바로 아래에 두고, 고른 탭은 주소(\`?tab=\`)에 남겨 새로 고침, 링크 공유에도 유지한다.
- ← → 키로 옮긴다.

${refLine(['Primer UnderlineNav', 'shadcn/ui Tabs', 'WOS 선택 컨트롤 2026-10-25'])}`,
`<div><div class="w-tabs" role="tablist"><button class="w-tab" role="tab" aria-selected="true" aria-controls="t1">목록</button><button class="w-tab" role="tab" aria-selected="false" aria-controls="t2" tabindex="-1">완료</button><button class="w-tab" role="tab" aria-selected="false" aria-controls="t3" tabindex="-1">승인 대기 <span class="w-count tone-neutral">3</span></button></div>
<div class="w-tab-panel" id="t1" role="tabpanel">진행 중인 요청 12건.</div><div class="w-tab-panel" id="t2" role="tabpanel" hidden>완료한 요청 48건.</div><div class="w-tab-panel" id="t3" role="tabpanel" hidden>승인 대기 3건.</div></div>`)

add('FilterChips', '선택', 204, '목록 필터', ['Material 3 Filter chips', 'WOS 칩 .wos-chips'],
`도구 줄, 필터 영역에서 목록을 **걸러 내는** 짧은 선택지(대략 6개 이하). 여러 개를 함께 고를 수 있다.

- 고르면 **진한 세이지 채움(\`primary-strong\`) + 흰 글자**(고른 상태는 모두 세이지). 안 고른 칩은 흰 바탕 + 테두리 + 흐린 글자.
- 높이 32, 도구 줄 안은 28.
- 값이 많거나 길면 Select(검색 가능한 목록)로.
- "전체" 칩을 두면 다른 칩과 함께 켜지지 않게 한다.

${refLine(['Material 3 Filter chips', 'WOS 칩 .wos-chips'])}`,
`<div class="w-col"><span class="w-label">상태(여러 개)</span><div class="w-chips" data-w-multi><button class="w-chip" aria-pressed="true">진행 중</button><button class="w-chip" aria-pressed="true">대기</button><button class="w-chip" aria-pressed="false">완료</button><button class="w-chip" aria-pressed="false">보류</button></div></div>
<div class="w-col"><span class="w-label">권역(하나), 도구 줄 28</span><div class="w-chips" data-w-single><button class="w-chip size-toolbar" aria-pressed="true">전체</button><button class="w-chip size-toolbar" aria-pressed="false">국내</button><button class="w-chip size-toolbar" aria-pressed="false">중화권</button><button class="w-chip size-toolbar" aria-pressed="false">앵글로</button></div></div>`)

add('ToggleButton', '선택', 150, '도구 켜고 끄기 버튼', ['shadcn/ui Toggle', 'WOS 켜진 도구 primary-soft'],
`한 번 누르면 켜지고 다시 누르면 꺼지는 도구 버튼. 켜진 상태는 세이지(\`primary-soft\` 바탕 + \`primary-strong\` 글자)다.

- 예: 범례 보기, 표 펼치기, 굵게, 그래프 확대 도구.
- 여러 개를 붙여 도구 묶음으로 쓴다(테두리 상자 하나).
- 같은 데이터의 보기 기준 고르기는 SegmentedControl(무채색), 설정은 Switch.
- 아이콘만이면 \`aria-label\` + 툴팁.

${refLine(['shadcn/ui Toggle', 'WOS 켜진 도구 primary-soft'])}`,
`<div class="w-row" style="gap:16px"><div class="w-toolbar"><button class="w-toggle" data-w-toggle aria-pressed="true" aria-label="굵게">${I('bold')}</button><button class="w-toggle" data-w-toggle aria-pressed="false" aria-label="목록">${I('list')}</button><button class="w-toggle" data-w-toggle aria-pressed="false" aria-label="필터">${I('filter')}</button></div>
<button class="w-toggle" data-w-toggle aria-pressed="false">${I('chart')}범례 보기</button></div>`)

add('Collapsible', '선택', 340, '토글, 접기 펼치기', ['Notion 토글 블록', 'shadcn/ui Accordion, Collapsible', 'Radix Accordion'],
`제목을 누르면 아래 내용이 펼쳐지고 다시 누르면 접히는 토글(노션 토글 블록과 같은 동작). 자주 안 보는 자세한 내용을 숨겨 화면을 짧게 한다.

| 모양 | 쓰는 곳 |
|---|---|
| 토글 줄 | 글, 목록 안에서 한 덩어리를 접기(“산식 보기”, “바뀐 내역 12건”) |
| 묶음(Accordion) | 같은 수준 항목 여러 개를 한 상자에(자주 묻는 질문, 권역별 세부 전략) |

- 앞쪽 ▸ 화살표(ChevronRight 16, 흐린 회색)가 펼치면 아래로 90° 돈다. +/− 기호를 쓰지 않는다.
- 제목 줄 44(묶음), 32(토글 줄), 글자 16 medium. 오른쪽에 개수, 기준을 흐린 14px 로.
- 펼친 내용은 제목 글자 선에 맞춰 들여 쓴다. 펼친 상태 바탕을 칠하지 않는다(선택이 아니다).
- 핵심 숫자, 오류는 접어 두지 않는다. 처음부터 펼쳐 둘 것은 \`open\`.
- **보고서형에서 처음 접어 두는 것**(2026-12-09): 차트 계열 고르기 목록(매출, 손익 트렌드), 구성 목록의 하위 단계(국가 › 채널), 긴 설명 카드(주요 전략). 화면은 요약 → 숫자가 먼저 보이게 한다.
- 묶음은 여러 개를 함께 펼칠 수 있게 둔다(하나만 펼치기는 비교가 어려울 때만).
- 켜고 끄는 설정은 Switch, 도구 켜고 끄기는 ToggleButton — 이름이 같아도 다른 부품이다.
- 마크업은 \`<details>/<summary>\` 로 두면 키보드, 화면 낭독기가 그대로 된다.

${refLine(['Notion 토글 블록', 'shadcn/ui Accordion, Collapsible', 'Radix Accordion'])}`,
`<div class="w-row" style="gap:24px;align-items:flex-start">
<div class="w-col" style="flex:1;min-width:280px"><span class="w-label">토글 줄</span>
<details class="w-toggle-line" open><summary>${I('chevronRight')}공헌이익 산식 보기</summary><div>매출 − 매출원가 − 변동 판매비(마케팅비, 물류비, 수수료)</div></details>
<details class="w-toggle-line"><summary>${I('chevronRight')}바뀐 내역 <span class="w-count tone-neutral">12</span></summary><div>12월 8일 브랜드 A 국내 목표 1,500억으로 바뀜 외 11건</div></details></div>
<div class="w-col" style="flex:1.4;min-width:320px"><span class="w-label">묶음(Accordion)</span>
<div class="w-acc"><details open><summary>${I('chevronRight')}국내<span class="w-acc-meta">전략 3</span></summary><div class="w-acc-body">올리브영 채널 확대, 자사몰 재구매 강화, 신제품 2종 출시</div></details>
<details><summary>${I('chevronRight')}중화권<span class="w-acc-meta">전략 2</span></summary><div class="w-acc-body">티몰 글로벌 입점, 왕홍 협업</div></details>
<details><summary>${I('chevronRight')}앵글로<span class="w-acc-meta">전략 0</span></summary><div class="w-acc-body">등록된 전략이 없습니다.</div></details></div></div>
</div>`)

add('DropdownMenu', '선택', 302, '동작 메뉴', ['shadcn/ui Dropdown Menu', 'Radix Dropdown Menu'],
`버튼을 누르면 열리는 **동작** 목록(값을 고르는 것은 Select). 더 보기(⋯), 내보내기, 행 동작에 쓴다.

- 항목은 동사: "복사", "엑셀로 내보내기", "삭제". 위험 동작은 맨 아래, 구분선 뒤, 빨강 글자.
- 묶음 머리(14px bold 흐림)와 구분선으로 나눈다. 단축키는 오른쪽 흐린 글자.
- 메뉴 상자: radius-lg, shadow-md, 항목 32px, hover accent.
- 오른쪽 끝 버튼에서 열리면 오른쪽에 맞춘다.

${refLine(['shadcn/ui Dropdown Menu', 'Radix Dropdown Menu'])}`,
`<div class="w-row" style="gap:16px">
<div class="w-dd is-open" data-w-dd><button class="w-btn is-outline size-sm" aria-haspopup="menu" aria-expanded="true">${I('download')}내보내기${I('chevronDown')}</button>
<div class="w-menu" role="menu" style="min-width:220px"><div class="w-menu-label">파일</div><button class="w-menu-item" role="menuitem">${I('file')}엑셀로 내보내기</button><button class="w-menu-item" role="menuitem">${I('file')}CSV 로 내보내기</button><div class="w-menu-sep"></div><button class="w-menu-item" role="menuitem">${I('copy')}표 복사<span class="w-kbd">⌘C</span></button><div class="w-menu-sep"></div><button class="w-menu-item is-danger" role="menuitem">${I('trash')}이 보기 지우기</button></div></div>
<div class="w-dd" data-w-dd style="margin-left:260px"><button class="w-btn is-ghost is-icon size-sm" aria-haspopup="menu" aria-expanded="false" aria-label="더 보기">${I('more')}</button>
<div class="w-menu align-end" role="menu" style="min-width:160px"><button class="w-menu-item" role="menuitem">이름 바꾸기</button><button class="w-menu-item" role="menuitem">복제</button></div></div>
</div>`)

/* ───────── 겹쳐 뜨는 것 ───────── */
add('Tooltip', '오버레이', 273, '짧은 설명, 원래 값 표시', ['shadcn/ui Tooltip', 'Radix Tooltip'],
`가리키거나 포커스하면 뜨는 한두 줄 설명. **진한 세이지 바탕(\`primary-strong\` #4f6858, 2026-12-09)**. 툴팁은 이 한 가지 색이다(차트 툴팁, 지도 툴팁, ⓘ 툴팁 모두, 2026-12-10), 흰 글자 14px, 모서리 radius-md, 대상 쪽 작은 화살표, 0.3초 뒤에 뜬다.

- 쓰는 곳: 아이콘만 있는 버튼의 이름, 줄인 숫자의 원래 값(“1,512억” → “151,234,500,000원”), 용어 풀이(제목 옆 ⓘ), 차트 막대, 점의 값.
- 자리: 기본은 대상 **위**, 위가 화면 끝이면 아래. 대상과 6px 띄운다. 폭은 240 까지, 넘으면 줄바꿈.
- 내용: 첫 줄 굵게(무엇) + 둘째 줄 흐리게(기준, 산식)까지. 세 줄을 넘기면 툴팁이 아니라 Notice 나 ⓘ 를 눌러 여는 Popover.
- 꼭 알아야 하는 내용은 툴팁에 숨기지 않는다(화면에 적는다). 제목 아래 설명 글을 없앤 대신 기준, 단위는 여기로 옮긴다.
- 링크, 버튼을 툴팁 안에 넣지 않는다. 터치 기기에서는 눌러서 연다.
- **어두운 바탕 위 글자는 한 단계 굵게**(500 medium, 2026-12-09). 진한 바탕에 흰 400 글자는 획이 번져 가늘고 흐려 보인다. 툴팁, 지도 툴팁(둘 다 진한 세이지), 고른 필터 칩, 검정 원 안 숫자에 같다.

${refLine(['shadcn/ui Tooltip', 'Radix Tooltip'])}`,
`<div class="w-row" style="gap:56px;padding:56px 8px 8px;align-items:center">
<span class="w-tip is-open"><button class="w-btn is-outline is-icon size-sm" aria-label="새로 고침">${I('refresh')}</button><span class="w-tip-body" role="tooltip">새로 고침</span></span>
<span class="w-tip is-open"><span style="display:inline-flex;align-items:center;gap:4px;font-weight:var(--weight-bold)">공헌이익률<button class="w-info-btn" aria-label="공헌이익률 설명">${I('info')}</button></span><span class="w-tip-body" role="tooltip"><b>공헌이익률</b><span class="w-tip-sub">공헌이익 ÷ 같은 해 매출</span></span></span>
<span class="w-tip is-open"><span class="w-num" style="font-size:var(--text-metric-md);line-height:28px;font-weight:var(--weight-bold)">1,512<small style="font-size:var(--text-body-sm);color:var(--muted-foreground)">억</small></span><span class="w-tip-body" role="tooltip"><b>151,234,500,000원</b><span class="w-tip-sub">’27년(T) 브랜드 계</span></span></span>
</div>
<div class="w-row" style="gap:56px;padding:0 8px 48px 120px;align-items:center">
<span class="w-tip is-bottom is-open"><button class="w-btn is-ghost is-icon size-sm" aria-label="더 보기">${I('more')}</button><span class="w-tip-body" role="tooltip">아래에 뜨는 툴팁(위가 화면 끝일 때)</span></span>
<span class="w-tip"><button class="w-btn is-outline size-sm">${I('download')}내보내기</button><span class="w-tip-body" role="tooltip">엑셀, CSV</span></span><span class="w-label">← 가리키면 표시</span>
</div>`)

add('Dialog', '오버레이', 360, '확인 창', ['shadcn/ui Dialog', 'shadcn/ui Alert Dialog'],
`하던 일을 멈추고 답을 받아야 할 때만 쓰는 창. 제목 22, 설명 흐린 글자, 버튼은 오른쪽 아래.

- 제목은 질문이 아니라 할 일: "계획을 삭제할까요?" 보다 "’27 계획 삭제". 설명에 되돌릴 수 없는 결과를 적는다.
- 버튼: 오른쪽이 확정(기본 또는 destructive), 왼쪽이 취소(outline). 확정 글자는 동사("삭제").
- Esc, 바깥 클릭, 취소로 닫힌다. 열리면 첫 버튼에 포커스.
- 긴 폼은 창 대신 페이지나 옆 시트로.

${refLine(['shadcn/ui Dialog', 'shadcn/ui Alert Dialog'])}`,
`<div style="position:relative;height:280px;border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;background:var(--surface-page);padding:16px"><div class="w-row"><button class="w-btn is-destructive" data-w-open="#dlg">${I('trash')}계획 삭제</button><span class="w-label">누르면 열림</span></div>
<div class="w-scrim is-open" id="dlg"><div class="w-dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-t"><h2 class="w-dialog-title" id="dlg-t">’27 어노브 국내 계획 삭제</h2><p class="w-dialog-desc">월별 목표 12개와 주요 전략 3개가 함께 지워집니다. 되돌릴 수 없습니다.</p><div class="w-dialog-foot"><button class="w-btn is-outline" data-w-close>취소</button><button class="w-btn is-destructive" data-w-close>삭제</button></div></div></div></div>`)

add('Motion', '피드백', 446, '화면 전환, 진입 움직임', ['글로벌 비즈니스 motion.css 2026-11', 'Material 3 Easing and duration', 'Atlassian Motion'],
`화면이 바뀔 때 툭 끊기지 않게 하는 공통 움직임. 값은 글로벌 비즈니스에서 쓰던 것을 그대로 올렸다(\`tokens.json\` motion).

| 일 | 움직임 | 값 |
|---|---|---|
| 페이지 이동(사이드바 메뉴, 상세 열기) | 본문 틀이 아래 8px 에서 올라오며 나타남 | \`duration-page\` 360ms, \`ease-enter\` |
| 페이지 안 섹션(KPI 줄, 카드 묶음) | 위에서부터 차례로 진입, 60ms 시차, 최대 4단계 | \`duration-section\` 420ms, \`stagger-step\` |
| 스켈레톤 → 내용 | 페이지 진입과 같은 움직임(로딩 → 내용이 튀지 않게) | 360ms |
| 탭, 보기 전환 | 내용만 흐리게 나타남(이동 없음) | \`duration-overlay\` 200ms |
| 메뉴, 팝오버, 툴팁, 다이얼로그, 토스트 | 나타날 때 200ms, 사라질 때 150ms | \`ease-enter\`, \`ease-exit\` |
| hover, 펼침 화살표, 스위치, 체크 | 색, 회전만 | \`duration-fast\` 150ms |

**하지 않는 것**
- 셸(상단바, 사이드바), PageHeader 는 움직이지 않는다. 바뀌는 본문만 움직인다.
- 필터, 기간을 바꿔 다시 불러올 때는 진입 움직임을 다시 틀지 않는다(이전 값을 흐리게 두고 얇은 진행 줄, 로딩 상태 규칙).
- 옆으로 미는 페이지 전환, 튀는(spring, bounce) 곡선, 확대 축소, 숫자 굴리기, 차트 그려지기 애니메이션은 쓰지 않는다. 지도 나라 들어올림(700ms)만 지도 전용 예외.
- 한 움직임은 420ms 를 넘지 않는다(섹션 시차까지 더해 전체 660ms 안).
- 끝난 뒤 \`transform\` 을 남기지 않는다(\`animation-fill-mode: backwards\`). 남기면 그 안의 고정 목차, 머리가 스크롤에 밀린다.
- 운영체제의 "동작 줄이기"(\`prefers-reduced-motion\`)가 켜져 있으면 모두 끈다.

**쓰는 법**: 본문 틀에 \`w-enter\`, 섹션을 감싼 요소에 \`w-enter-sections\`, 탭 패널에 \`w-tab-panel-enter\`. 라우트가 바뀔 때만 본문 틀의 key 를 바꿔 다시 그린다(React: \`<main key={pathname} className="w-enter">\`).

${refLine(['글로벌 비즈니스 motion.css 2026-11', 'Material 3 Easing and duration', 'Atlassian Motion'])}`,
`<div class="w-row" style="gap:8px"><button class="w-btn is-outline size-sm" data-w-replay="#mo-page">${I('refresh')}다시 재생</button></div>
<div class="w-motion-stage"><div id="mo-page" class="w-enter"><div class="w-page-head" style="background:var(--background);margin:-16px -16px 16px;padding:16px;border-bottom:1px solid var(--border)"><div><h1 class="w-page-title">’27년 사업계획</h1></div></div>
<div id="mo-sec" class="w-enter-sections w-blocks"><div class="w-kpis"><div class="w-kpi"><span class="w-kpi-name">’27년 매출 목표</span><span class="w-kpi-value">1,500<small>억</small></span></div><div class="w-kpi"><span class="w-kpi-name">성장률</span><span class="w-kpi-value"><span class="w-delta is-up">+25</span><small>%</small></span></div><div class="w-kpi"><span class="w-kpi-name">영업이익률</span><span class="w-kpi-value">5.0<small>%</small></span></div></div>
<div class="w-card"><span class="w-skel" style="height:40px" aria-hidden="true"></span></div></div></div></div>
<div class="w-motion-curve"><span><b>150ms</b> hover, 화살표, 스위치</span><span><b>200ms</b> 메뉴, 툴팁, 다이얼로그, 탭 내용</span><span><b>360ms</b> 페이지 진입, 스켈레톤 → 내용</span><span><b>420ms + 60ms</b> 섹션 차례 진입(최대 4단계)</span><span><b>ease-enter</b> cubic-bezier(.22, .61, .36, 1)</span><span><b>8px</b> 아래에서 올라오는 거리</span></div>`)

add('Toast', '오버레이', 280, '결과 알림', ['shadcn/ui Sonner'],
`동작이 끝났다는 짧은 알림. 오른쪽 아래에 쌓이고 3초 뒤 사라진다.

- 결과만 한 줄: "저장했습니다", "엑셀 파일을 만들었습니다". 실패는 이유 + 다시 시도.
- 사용자가 꼭 읽어야 하는 오류는 토스트가 아니라 그 영역의 Notice(오류), ErrorState 로.
- 되돌리기가 있으면 토스트 안 "되돌리기" 링크.
- \`role="status"\` 로 화면 낭독기에 알린다.

${refLine(['shadcn/ui Sonner'])}`,
`<div style="position:relative;height:200px;border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;background:var(--surface-page);padding:16px"><div class="w-row"><button class="w-btn is-outline" data-w-toast="저장했습니다" data-desc="’27 사업계획, 어노브 국내">성공 알림</button><button class="w-btn is-outline" data-w-toast="저장하지 못했습니다" data-tone="danger" data-desc="연결이 끊겼습니다. 다시 시도해 주세요.">실패 알림</button></div>
<div class="w-toasts"><div class="w-toast" role="status">${I('check', 'is-success')}<div><div class="w-toast-title">저장했습니다</div><div class="w-toast-desc">’27 사업계획, 어노브 국내</div></div></div></div></div>`)

/* ───────── 데이터 표시 ───────── */
add('Badge', '데이터 표시', 170, '상태, 분류 표시', ['Atlassian Lozenge', 'Jira 상태 관례', 'shadcn/ui Badge'],
`한두 단어의 상태 표시. 옅은 바탕 + 진한 글자 + 같은 색 옅은 테두리, 14px. tone 은 넷: neutral, primary, warning, danger. primary(초록) 배지는 포인트 초록: 옅은 \`success-soft\` 바탕 + 진한 \`success-strong\` 글자 + \`success\` 45% 테두리(2026-12-10). 파랑은 증감(늘었다) 전용이라 상태에 쓰지 않는다.

| tone | 뜻 |
|---|---|
| neutral(회색) | 할 일, 대기, 해당 없음, 분류 |
| primary(세이지 초록) | 진행 중, 집계 중, 반영 중, 예정, 완료, 확정, 반영됨, 정상(2026-12-09: 진행과 끝을 한 색으로 통일, 글자로 구분) |
| warning(노랑, 글자 warning-deep) | 주의 |
| danger(빨강) | 위험, 오류 |

- 개수는 Badge 가 아니라 CountBadge. 숫자 증감은 DeltaNumber.
- 상태 글자는 늘 같은 낱말을 쓴다(완료/완료됨 섞지 않기).

${refLine(['Atlassian Lozenge', 'Jira 상태 관례', 'shadcn/ui Badge'])}`,
`<div class="w-row"><span class="w-badge tone-neutral">대기</span><span class="w-badge tone-primary">집계 중</span><span class="w-badge tone-primary">확정</span><span class="w-badge tone-warning">주의</span><span class="w-badge tone-danger">지연</span><span class="w-badge tone-primary">NEW</span></div>
<div class="w-row"><span style="font-weight:var(--weight-bold)">Wyatt ’27년 사업계획</span><span class="w-badge tone-neutral">브랜드 계 + 회사고정비 반영</span></div>`)

add('CountBadge', '데이터 표시', 160, '개수 알약', ['WOS CountBadge 2026-11-10'],
`처리할 일, 새로 온 것의 개수. 20px 알약, 14px 굵게, 99 를 넘으면 \`99+\`, 0 이면 그리지 않는다.

- \`alert\`(빨강 채움) = 처리할 일, 새로 옴. \`neutral\`(회색) = 탭, 묶음 옆 단순 개수.
- 아이콘 위에 겹칠 때만 바탕색 2px 링(overlay).
- 상태 글자 표시는 Badge, 개수 없는 새 소식은 점(Dot).
- 숫자는 원의 **가운데**에 온다. 줄 높이를 배지 높이와 같게(20) 두어 글꼴의 위아래 여백 차이로 숫자가 아래로 처지지 않게 한다(\`line-height: 1\` 금지).

${refLine(['WOS CountBadge 2026-11-10'])}`,
`<div class="w-row" style="gap:28px"><span style="position:relative;display:inline-flex">${I('bell', 'w-ico-md')}<span class="w-count tone-alert is-overlay">3</span></span><span style="position:relative;display:inline-flex">${I('inbox', 'w-ico-md')}<span class="w-count tone-alert is-overlay">99+</span></span>
<span style="display:inline-flex;gap:6px;align-items:center">승인 대기 <span class="w-count tone-neutral">12</span><span class="w-count tone-alert">2</span></span></div>`)

add('Avatar', '데이터 표시', 188, '사람 표시(이름 첫 글자, 이름별 색)', ['OS PersonAvatar 2026-10-25', 'shadcn/ui Avatar'],
`사람을 나타내는 동그라미. 사진이 있으면 사진, 없으면 **이름 첫 글자를 이름마다 정해진 색** 위에 굵게 쓴다(OS 와 같음, 2026-12-09 결정).

- 색은 8가지 색조(\`avatar-0\` ~ \`avatar-7\`, 옅은 바탕 + 진한 글자)이고, 이름으로 계산한다: 문자 코드를 ×31 하며 더해 8로 나눈 나머지. 같은 사람은 어느 앱, 목록에서든 같은 색이다(\`Wyatt.avatarTone(이름)\`, OS \`avatarTone\` 과 같은 식).
- 색에 뜻(상태, 부서)을 싣지 않는다. 사람을 빨리 구분하는 용도만.
- "이름, 팀" 문자열이면 이름 부분만 쓴다.
- 크기: sm 24(표 칸, 겹친 목록), 기본 32(목록, 상단바), lg 40(사이드바 프로필, 프로필 화면).
- 여러 명은 겹쳐 쌓고(바탕색 2px 테두리) 넘치면 회색 "+N".
- 사진은 개인 설정에서 올린 것, 없으면 Google 계정 사진.
- 혼자 쓰지 않고 이름과 함께 둔다. 이름이 없으면 \`aria-label\`.

${refLine(['OS PersonAvatar 2026-10-25', 'shadcn/ui Avatar'])}`,
`<div class="w-row" style="gap:12px">${['김민지', '김도윤', '박서연', '이준호', '최유나', '정하은', '한지우', '오세훈'].map((n) => `<span class="w-col" style="align-items:center;gap:4px"><span class="w-avatar" data-w-avatar="${n}"></span><span class="w-label">${n}</span></span>`).join('')}</div>
<div class="w-row" style="gap:20px"><span class="w-avatar size-sm" data-w-avatar="김민지"></span><span class="w-avatar" data-w-avatar="김민지"></span><span class="w-avatar size-lg" data-w-avatar="김민지"></span>
<span class="w-avatars"><span class="w-avatar size-sm" data-w-avatar="김민지"></span><span class="w-avatar size-sm" data-w-avatar="박서연"></span><span class="w-avatar size-sm" data-w-avatar="이준호"></span><span class="w-avatar size-sm is-more">+3</span></span>
<div class="w-me"><span class="w-avatar size-lg" data-w-avatar="김민지, 인사팀"></span><div><div class="w-me-name">김민지</div><div class="w-me-sub">인사팀, 매니저</div></div></div></div>`)

add('Separator', '데이터 표시', 233, '구분선', ['shadcn/ui Separator'],
`영역을 나누는 1px \`border\` 선. 가로(위아래 여백 16), 세로(도구 줄 안 높이 20), 글자가 든 선 세 가지.

- 카드 안 묶음 사이, 메뉴 묶음 사이, 도구 줄의 버튼 묶음 사이에 쓴다.
- 여백만으로 나뉘면 선을 긋지 않는다. 두껍거나 색 있는 선을 쓰지 않는다.
- 글자 든 선은 “또는”, “이전 알림” 같은 짧은 말만.

${refLine(['shadcn/ui Separator'])}`,
`<div style="max-width:520px"><div>기본 정보</div><hr class="w-sep"><div>근무 정보</div></div>
<div class="w-row"><button class="w-btn is-ghost size-toolbar">${I('copy')}복사</button><button class="w-btn is-ghost size-toolbar">${I('download')}내보내기</button><span class="w-sep is-vertical" role="separator"></span><button class="w-btn is-ghost size-toolbar">${I('trash')}삭제</button></div>
<div class="w-sep-label" style="max-width:520px">이전 알림</div>`)

add('StatusMark', '데이터 표시', 160, '상태 점, 신호등', ['WOS StatusMark', 'BM-01 신호등'],
`상태를 점(8px)으로 보이는 표시. 반드시 글자와 함께 쓴다(색만으로 뜻을 전하지 않는다).

- 상태 점: neutral, primary(진행, 완료), warning, danger(Badge 와 같은 뜻).
- 달성률 신호등(BM): 100% 초과 파랑(\`up\`), 90% 초과 ~ 100% 이하 세이지(\`primary\`), 90% 이하 빨강(\`destructive\`). 따로 둔 신호색 토큰은 없앴다(2026-12-09). 점, 진척 막대 전용.
- 빨강 채움은 버튼이 아니라 이런 점, 막대에만.

${refLine(['WOS StatusMark', 'BM-01 신호등'])}`,
`<div class="w-row" style="gap:20px"><span class="w-row" style="gap:6px"><i class="w-dot tone-neutral"></i>대기</span><span class="w-row" style="gap:6px"><i class="w-dot tone-primary"></i>진행 중</span><span class="w-row" style="gap:6px"><i class="w-dot tone-primary"></i>완료</span><span class="w-row" style="gap:6px"><i class="w-dot tone-warning"></i>주의</span><span class="w-row" style="gap:6px"><i class="w-dot tone-danger"></i>위험</span></div>
<div class="w-row" style="gap:20px"><span class="w-row" style="gap:6px"><i class="w-dot sig-blue"></i>달성 104%</span><span class="w-row" style="gap:6px"><i class="w-dot sig-green"></i>달성 96%</span><span class="w-row" style="gap:6px"><i class="w-dot sig-red"></i>달성 82%</span></div>`)

add('DeltaNumber', '데이터 표시', 260, '증감 숫자(늘면 파랑, 줄면 빨강)', ['Wyatt 2026-12-09 결정', 'global-market numeric-colors'],
`늘었다, 줄었다를 보이는 숫자. **늘면 파랑(up), 줄면 빨강(down), 0 은 회색**(2026-12-09 결정. 한때 국내 증권식 + 빨강으로 정했다가 같은 날 바꿈 — OS 사업계획과 같다).

- 색은 **부호**만 따른다. 비용이 늘어도 파랑, 이익이 목표에 못 미쳐도 늘었으면 파랑이다. 좋고 나쁨(목표 달성)은 Badge, StatusMark 로 따로 보인다.
- 색만으로 뜻을 전하지 않는다: 늘 \`+\`, \`−\` 부호(빼기는 키보드 하이픈 \`-\` 이 아니라 더하기와 폭이 같은 마이너스 기호 \`−\`, 유니코드 U+2212), 필요하면 ▲ ▼ 를 함께.
- 단위: 비율 차이는 \`%p\`, 금액 차이는 단위 그대로(\`+300억\`), 성장률은 \`%\`.
- 비교할 수 없으면(전년 0, 없음) \`—\` 회색 + 툴팁에 이유.
- 칩 모양(옅은 바탕)은 요약 줄, 표 머리처럼 눈에 띄어야 할 때만. 칩 글자는 up-strong, down-strong.
- 위험, 오류 빨강(destructive)과 다른 토큰이다. 증감에 destructive 를 쓰지 않는다.

${refLine(['Wyatt 2026-12-09 결정', 'global-market numeric-colors'])}`,
`<div class="w-row" style="gap:28px;font-size:var(--text-body)"><span class="w-delta is-up">+25%</span><span class="w-delta is-down">−7%</span><span class="w-delta is-flat">0%</span><span class="w-delta is-up">+2.0%p</span><span class="w-delta is-down">−3.6%p</span><span class="w-delta is-up">+300억</span><span class="w-delta is-flat" title="전년 값이 없습니다">—</span></div>
<div class="w-row" style="gap:28px"><span class="w-delta is-up"><span class="w-arrow">▲</span>12.4%</span><span class="w-delta is-down"><span class="w-arrow">▼</span>4.1%</span><span class="w-delta is-chip is-up">+41%</span><span class="w-delta is-chip is-down">−22%</span><span class="w-delta is-chip is-flat">0%</span></div>
<div class="w-kpi" style="max-width:280px"><span class="w-kpi-name">’27년 마케팅비</span><span class="w-kpi-value">390<small>억</small></span><span class="w-kpi-sub">투입률 26.0% <span class="w-delta is-up">증감 +1.0%p</span></span></div>`)

add('MetricCard', '데이터 표시', 342, 'KPI 요약 줄', ['shadcn/ui Dashboard blocks', 'Atlassian Typography metric'],
`화면 맨 위의 핵심 숫자 줄. **숫자마다 따로 카드**를 같은 폭으로 3 ~ 6개 나란히 둔다(사이 16 = \`block-gap\`, 좁으면 줄바꿈). 한 상자 안에 칸을 세로 선으로 나누는 모양은 쓰지 않는다(2026-12-09 결정: 숫자 하나하나가 따로 읽히고, 카드, 차트 카드와 같은 모양으로 맞는다).

- 칸: 이름(14 흐림) → 값(metric-md 26 굵게 + 단위 14 흐림) → 아래 설명 한 줄(14, 증감은 DeltaNumber).
- **설명 줄 모양은 \`비율  증감 값\`**(2026-12-09): \`공헌이익률 53.5%\` 와 \`증감 −0.6%p\` 를 한 줄에 12px 띄워 둔다. 가운데 점(U+00B7)으로 잇지 않는다.
- **한 줄의 칸은 높이가 같다**: 어떤 칸만 설명이 두 줄이면 설명을 큰 숫자 **옆**(\`w-kpi-line\`, 큰 숫자 밑선에 맞춤)으로 옮겨 줄 수를 맞춘다. 예: 마케팅 비용 칸은 \`390억\` 옆에 \`전년비 +12%, ’26년 비율 25.0%, 증감 +1.0%p\`.
- 숫자는 \`tabular-nums\`, 천 단위 쉼표, 단위는 값 뒤 작게(\`1,500억\`).
- 화면 대표 숫자가 하나면 metric-lg 30.
- 값을 아직 못 받았으면 Skeleton, 비교 못 하면 \`—\`.

${refLine(['shadcn/ui Dashboard blocks', 'Atlassian Typography metric'])}`,
`<div class="w-kpis">
<div class="w-kpi"><span class="w-kpi-name">’27년 매출 목표</span><span class="w-kpi-value">1,500<small>억</small></span><span class="w-kpi-sub">’26년 1,200억</span></div>
<div class="w-kpi"><span class="w-kpi-name">’27년 성장률</span><span class="w-kpi-value"><span class="w-delta is-up">+25</span><small>%</small></span><span class="w-kpi-sub">늘어난 매출 <span class="w-delta is-up">+300억</span></span></div>
<div class="w-kpi"><span class="w-kpi-name">’27년 공헌이익</span><span class="w-kpi-value">780<small>억</small></span><span class="w-kpi-sub">공헌이익률 52.0%<i class="w-kpi-gap"></i>증감 <span class="w-delta is-up">+2.0%p</span></span></div>
<div class="w-kpi"><span class="w-kpi-name">’27년 영업이익</span><span class="w-kpi-value">75<small>억</small></span><span class="w-kpi-sub">영업이익률 5.0%<i class="w-kpi-gap"></i>증감 <span class="w-delta is-down">−2.0%p</span></span></div>
</div>
<div class="w-kpis" style="margin-top:16px">
<div class="w-kpi"><span class="w-kpi-name">’27년 마케팅비</span><div class="w-kpi-line"><span class="w-kpi-value">390<small>억</small></span><span class="w-kpi-sub">전년비 <span class="w-delta is-up">+12%</span>, ’26년 비율 25.0%, 증감 <span class="w-delta is-up">+1.0%p</span></span></div></div>
<div class="w-kpi"><span class="w-kpi-name">퍼포먼스</span><div class="w-kpi-line"><span class="w-kpi-value">240<small>억</small></span><span class="w-kpi-sub">비중 61.5%</span></div></div>
</div>`, { gray: true })

add('Card', '데이터 표시', 230, '내용 묶음 상자', ['shadcn/ui Card', 'WOS 한 변 테두리 금지'],
`차트, 표, 목록 하나를 담는 상자. 네 변 1px **\`card-border\`**(\`border\` 보다 한 단계 진한 회색, 2026-12-09), radius-lg, 안쪽 20, 회색 페이지 바탕(surface-page) 위 흰 바탕.

- 머리: 제목(heading-sm 18) + 옆 흐린 설명(단위, 기준) + 오른쪽 동작(SegmentedControl \`연간 | 월별\`, 펼치기, 더 보기).
- **제목 줄 높이는 제목 글자 줄(26)로 고정**(2026-12-09): 오른쪽 동작이 줄 높이를 키우지 않는다(sm 이하 컨트롤, 넘치는 높이는 위아래로 겹쳐 둔다). 그래서 나란한 카드끼리 제목, 첫 내용 높이가 같다.
- **제목 → 첫 내용 12**(\`card-head-gap\`): 그래프, 범례, 구성 막대, 표 어느 것이 와도 같다.
- 긴 설명 카드(주요 전략 등)는 처음 **접힌** 채로 두고 제목 줄 오른쪽 펼치기(▸)로 연다(Collapsible).
- 강조는 아이콘, 배지, 제목, 상자 전체의 옅은 상태 바탕으로. **한 변만 다른 테두리**(왼쪽 색 막대, 위쪽 두꺼운 선)는 쓰지 않는다.
- 카드 안에 카드를 겹치지 않는다(구분은 1px 선, 여백).

${refLine(['shadcn/ui Card', 'WOS 한 변 테두리 금지'])}`,
`<div class="w-card" style="max-width:520px"><div class="w-card-head"><h3 class="w-card-title">브랜드 구성<small>’27년(T) 매출 기준, 단위 억원</small></h3><button class="w-btn is-ghost is-icon size-sm" aria-label="더 보기">${I('more')}</button></div>
<div style="display:flex;height:10px;border-radius:3px;overflow:hidden"><i style="flex:60;background:var(--chart-share-1)"></i><i style="flex:30;background:var(--chart-share-4)"></i><i style="flex:10;background:var(--chart-share-7)"></i></div>
<div class="w-legend"><span><i class="w-swatch" style="background:var(--chart-share-1)"></i>브랜드 A 900</span><span><i class="w-swatch" style="background:var(--chart-share-4)"></i>브랜드 B 450</span><span><i class="w-swatch" style="background:var(--chart-share-7)"></i>브랜드 C 150</span></div></div>`, { gray: true })

add('Table', '데이터 표시', 1437, '데이터 표', ['shadcn/ui Table', 'TanStack Table'],
`행과 열로 보는 데이터. 모양은 **W-BMS 경영 현황 표**와 같다(2026-12-09 결정). **표 글자는 15**, 보조 줄(YoY 등)만 13. 밀도는 행 높이로만 고른다: 기본 행 46, 열이 많은 운영 표, 숫자 격자는 \`data-density="compact"\`(행 38). 표 칸에 글자 크기를 직접 붙이지 않는다.

**머리글(모든 표가 같다, 밀도와 관계없음)**
- 높이 42, 글자 16, 굵기 500(medium), \`muted-foreground\`, 바탕 없음, **아래 1px 전경색 선**(머리글과 몸통을 한 줄로 나눈다), 좌우 여백 12.
- 한 줄로만(줄바꿈하지 않음). 넘치면 열 폭을 넓히고, 그래도 넘치면 말줄임 + Tooltip.
- 글자 열은 왼쪽, 숫자 열은 오른쪽 정렬(머리글과 값이 같은 쪽). 체크박스, 아이콘 열은 가운데.
- 단위는 같은 단위면 **카드 제목 옆 작은 흐린 글**(\`항목별 표  금액 억\`)이나 바닥 줄에 한 번, 행마다 다르면 첫 열 이름 뒤 괄호(\`셀인 매출 (억)\`, \`총 쿼리수 (만)\`), 열마다 다르면 머리글 뒤 괄호. 값 칸에는 단위를 붙이지 않는다.
- 이름은 명사, 짧게(\`’27년(T)\`, \`증감\`, \`담당자\`). 물음, 문장, 콜론 없음.
- **한 열에는 한 가지 데이터만**(2026-12-09). \`브랜드, 나라\`, \`담당자 / 팀\` 처럼 두 가지를 쉼표, 빗금, 가운데 점으로 묶은 열을 만들지 않고 \`브랜드\` | \`나라\` 두 열로 나눈다. 열마다 따로 정렬, 필터, 엑셀 내보내기가 되어야 한다. 값 칸도 같다(\`브랜드 A, 한국\` ✕ → \`브랜드 A\` | \`한국\`).
  - 예외: 한 값을 이루는 표기(\`2026.09.01 – 09.18\` 기간, \`+95.0%\` 증감)는 한 열. 보조 정보는 열을 늘리지 말고 행 아래 보조 줄(\`is-sub\`)이나 Tooltip 으로.
- 고른 열(이번 해)만 \`muted\` 바탕. 머리글에 색, 아이콘 장식을 넣지 않는다(정렬 아이콘만).

**몸통**
- 숫자 열은 \`tabular-nums\`, 천 단위 쉼표. 행 사이 1px \`border\` 선만, 세로 선, 줄무늬 없음.
- **핵심 행**(\`tr.is-total\`: 매출, 공헌이익, 직접이익, 영업이익 같은 합계, 단계 이익): 행 전체 굵게 + 아주 옅은 회색 바탕. 그 사이 **세부 행**은 보통 굵기, 흰 바탕이고, 펼칠 수 있으면 이름 앞 ▸(\`is-group\`, 펼치면 ▾), 펼친 하위 행은 들여 쓴다(\`is-indent\`).
- **보조 줄**(\`tr.is-sub\`: 바로 위 행의 YoY, 비중): 높이 32, 글자 14, 흐린 글자, 이름 앞 \`ㄴ\`. 위 행과 한 묶음으로 읽힌다.
- 값이 없으면 \`—\` 를 옅게(\`is-empty\`). 0 과 구분한다.
- 고른 행, 고른 열(이번 해)은 무채색 muted 바탕. 초록으로 칠하지 않는다.
- **카드 안 표**: 카드 제목(+ 단위) 바로 아래, 테두리 없이(\`w-table-wrap is-plain\`). 접을 수 있는 표는 제목 앞 ▾ 로 접는다(Collapsible).

**기간 열: 분기로 접고 월로 펼친다(2026-12-09)**
- 12개월이 넘는 기간 표는 처음에 **분기 열**(1Q ~ 4Q + 연간)로 보인다. 분기 머리 앞 ▸ 를 누르면 그 분기의 3개월 열이 분기 열 왼쪽에 펼쳐지고(흐린 글자), 다시 누르면 접힌다. 여러 분기를 함께 펼칠 수 있다.
- **범위가 넓은 화면(회사, 여러 브랜드)은 분기로, 한 브랜드 화면은 월로** 처음 연다(2026-12-09 W-BMS). 같은 표라도 범위에 따라 처음 모양만 다르다.
- 펼친 분기는 주소에 남긴다(\`?open=1,3\`). 엑셀 내보내기는 펼침과 관계없이 월, 분기를 모두 담는다.
- 같은 데이터를 차트로 볼 때는 카드 오른쪽 SegmentedControl \`월별 | 분기별\` 로 바꾼다.
- 넓은 표는 첫 열을 고정한다. 칸 안 컨트롤은 xs(24).
- 행이 없으면 EmptyState, 불러오는 중이면 Skeleton 행.

**정렬**
- 정렬할 수 있는 열만 머리글이 버튼이다. 글자 오른쪽에 아이콘 14: 정렬 안 함 \`ChevronsUpDown\`(흐림, 마우스를 올릴 때만), 오름차순 \`ArrowUp\`, 내림차순 \`ArrowDown\`(전경색). 숫자 열은 아이콘이 글자 **왼쪽**(오른쪽 정렬이라).
- 누를 때마다 내림차순 → 오름차순 → 기본 순서. 숫자, 날짜 열은 처음 누르면 내림차순(큰 값 먼저), 글자 열은 오름차순(가나다).
- 한 번에 한 열만. \`<th aria-sort="ascending | descending | none">\`. 정렬 상태는 주소(\`?sort=매출:desc\`)에 남긴다.

**고정**
- 세로로 넘치면 머리글 행을 고정(\`position: sticky; top: 0\`), 가로로 넘치면 **첫 열(식별 열)** 을 고정한다. 둘 다 바탕을 칠하고, 고정 열 오른쪽에 스크롤했을 때만 옅은 그림자.
- 고정은 첫 열 하나, 머리글 한 줄까지. 여러 열 고정, 마지막 열(합계) 고정은 하지 않는다.

**도구 줄, 내보내기**
- 표 바로 위 도구 줄(높이 32): 왼쪽 검색 칸(\`w-search size-sm\` 32, 폭 240), 필터, **오른쪽 끝 "엑셀 내보내기"**(outline, \`Download\` 아이콘, size sm 32). 화면 전체를 내보내면 PageHeader 오른쪽 "내보내기".
- 파일은 지금 보이는 필터, 정렬 그대로, 이름은 \`{화면}_{기준}_{YYYYMMDD}.xlsx\`(예: \`브랜드별매출_월별_20261209.xlsx\`). 숫자는 숫자 칸으로(쉼표, 단위 글자 없이), 머리에 단위.
- 아래 바닥 줄: 왼쪽 단위, 기준, 오른쪽 행 수(\`1–20 / 248건\`).

${refLine(['shadcn/ui Table', 'TanStack Table'])}`,
`<div class="w-card"><div class="w-card-head"><h3 class="w-card-title">항목별 표<small>단위 억</small></h3></div><div class="w-table-wrap is-plain"><table class="w-table"><thead><tr><th>항목</th><th class="is-num">금액</th><th class="is-num">매출 대비</th><th class="is-num">YoY</th><th class="is-num">목표 대비</th><th class="is-num">매출 성장률 대비</th></tr></thead><tbody>
<tr class="is-total"><td class="is-indent">매출</td><td class="is-num">211.0</td><td class="is-num">100.0%</td><td class="is-num">+95.0%</td><td class="is-num">110.9%</td><td class="is-num is-empty">—</td></tr>
<tr><td><button class="is-group" aria-expanded="false">${I('chevronRight')}변동비</button></td><td class="is-num">92.8</td><td class="is-num">44.0%</td><td class="is-num">+78.5%</td><td class="is-num is-empty">—</td><td class="is-num">−16.5%p</td></tr>
<tr class="is-total"><td class="is-indent">공헌이익</td><td class="is-num">118.2</td><td class="is-num">56.0%</td><td class="is-num">+109.9%</td><td class="is-num">127.6%</td><td class="is-num is-empty">—</td></tr>
<tr><td><button class="is-group" aria-expanded="false">${I('chevronRight')}직접고정비</button></td><td class="is-num">49.1</td><td class="is-num">23.3%</td><td class="is-num">+13.9%</td><td class="is-num is-empty">—</td><td class="is-num">−81.1%p</td></tr>
<tr class="is-total"><td class="is-indent">직접이익</td><td class="is-num">69.1</td><td class="is-num">32.7%</td><td class="is-num">+423.5%</td><td class="is-num">207.5%</td><td class="is-num is-empty">—</td></tr>
<tr><td><button class="is-group" aria-expanded="false">${I('chevronRight')}회사고정비</button></td><td class="is-num">25.0</td><td class="is-num">11.8%</td><td class="is-num">+33.0%</td><td class="is-num is-empty">—</td><td class="is-num">−62.0%p</td></tr>
<tr class="is-total"><td class="is-indent">영업이익</td><td class="is-num">44.0</td><td class="is-num">20.9%</td><td class="is-num is-empty">—</td><td class="is-num">637.7%</td><td class="is-num is-empty">—</td></tr>
</tbody></table></div></div>
<div class="w-card"><div class="w-card-head"><h3 class="w-card-title">매출 상세<small>단위 억</small></h3></div><div class="w-table-wrap is-plain"><table class="w-table" data-density="compact"><thead><tr><th>구분</th><th class="is-num">26.04</th><th class="is-num">26.05</th><th class="is-num">26.06</th><th class="is-num">26.07</th><th class="is-num">26.08</th><th class="is-num">26.09</th></tr></thead><tbody>
<tr class="is-total"><td>셀인 매출 (억)</td><td class="is-num">193</td><td class="is-num">170</td><td class="is-num">161</td><td class="is-num">171</td><td class="is-num">189</td><td class="is-num">211</td></tr>
<tr class="is-sub"><td>YoY</td><td class="is-num">+94.3%</td><td class="is-num">+45.1%</td><td class="is-num">+51.4%</td><td class="is-num">+89.2%</td><td class="is-num">+78.7%</td><td class="is-num">+95.0%</td></tr>
<tr class="is-total"><td>영업이익 (억)</td><td class="is-num">35</td><td class="is-num">24</td><td class="is-num">−1</td><td class="is-num">17</td><td class="is-num">24</td><td class="is-num">44</td></tr>
<tr class="is-sub"><td>YoY</td><td class="is-num">+218.3%</td><td class="is-num">+29.6%</td><td class="is-num is-empty">—</td><td class="is-num is-empty">—</td><td class="is-num">+304.5%</td><td class="is-num is-empty">—</td></tr>
</tbody></table></div></div>
<div class="w-card"><div class="w-card-head"><h3 class="w-card-title">’27 월별 계획<small>단위 억</small></h3></div><div class="w-table-wrap is-plain"><table class="w-table" data-density="compact" data-open="1"><thead><tr><th>항목</th><th class="is-num" data-month="1">1월</th><th class="is-num" data-month="1">2월</th><th class="is-num" data-month="1">3월</th><th class="is-num"><button class="is-quarter" data-q="1" aria-expanded="true">${I('chevronRight')}1Q</button></th><th class="is-num" data-month="2">4월</th><th class="is-num" data-month="2">5월</th><th class="is-num" data-month="2">6월</th><th class="is-num"><button class="is-quarter" data-q="2" aria-expanded="false">${I('chevronRight')}2Q</button></th><th class="is-num" data-month="3">7월</th><th class="is-num" data-month="3">8월</th><th class="is-num" data-month="3">9월</th><th class="is-num"><button class="is-quarter" data-q="3" aria-expanded="false">${I('chevronRight')}3Q</button></th><th class="is-num" data-month="4">10월</th><th class="is-num" data-month="4">11월</th><th class="is-num" data-month="4">12월</th><th class="is-num"><button class="is-quarter" data-q="4" aria-expanded="false">${I('chevronRight')}4Q</button></th><th class="is-num">연간</th></tr></thead><tbody><tr class="is-total"><td>매출</td><td class="is-num" data-month="1">80</td><td class="is-num" data-month="1">95</td><td class="is-num" data-month="1">110</td><td class="is-num">285</td><td class="is-num" data-month="2">120</td><td class="is-num" data-month="2">118</td><td class="is-num" data-month="2">130</td><td class="is-num">368</td><td class="is-num" data-month="3">140</td><td class="is-num" data-month="3">150</td><td class="is-num" data-month="3">160</td><td class="is-num">450</td><td class="is-num" data-month="4">170</td><td class="is-num" data-month="4">180</td><td class="is-num" data-month="4">200</td><td class="is-num">550</td><td class="is-num">1,653</td></tr><tr><td>영업이익</td><td class="is-num" data-month="1">2</td><td class="is-num" data-month="1">4</td><td class="is-num" data-month="1">5</td><td class="is-num">11</td><td class="is-num" data-month="2">6</td><td class="is-num" data-month="2">6</td><td class="is-num" data-month="2">8</td><td class="is-num">20</td><td class="is-num" data-month="3">9</td><td class="is-num" data-month="3">10</td><td class="is-num" data-month="3">12</td><td class="is-num">31</td><td class="is-num" data-month="4">13</td><td class="is-num" data-month="4">15</td><td class="is-num" data-month="4">18</td><td class="is-num">46</td><td class="is-num">108</td></tr></tbody></table></div></div>
<div class="w-blocks"><div class="w-table-tools"><span class="w-search size-sm">${I('search')}<input class="w-input" type="search" placeholder="브랜드나 나라 검색" aria-label="검색"></span><button class="w-btn is-outline size-sm" style="margin-left:auto">${I('download')}엑셀 내보내기</button></div>
<div class="w-table-wrap is-scroll" style="max-height:220px"><table class="w-table is-sticky" data-density="compact" data-w-sort><thead><tr><th aria-sort="none"><button class="w-sort">브랜드${I('arrowUpDown', 'w-sort-ico')}</button></th><th aria-sort="none"><button class="w-sort">나라${I('arrowUpDown', 'w-sort-ico')}</button></th>${['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'].map((m) => `<th class="is-num" aria-sort="none"><button class="w-sort">${I('arrowUpDown', 'w-sort-ico')}${m}</button></th>`).join('')}<th class="is-num" aria-sort="descending"><button class="w-sort">${I('arrowDown', 'w-sort-ico')}합계</button></th></tr></thead><tbody>
${[['브랜드 A, 한국', 62], ['브랜드 A, 일본', 18], ['브랜드 B, 한국', 30], ['브랜드 A, 미국', 14], ['브랜드 B, 중국', 11], ['브랜드 C, 한국', 9], ['브랜드 B, 베트남', 4], ['브랜드 C, 태국', 3]].map(([n, b], r) => { const ms = Array.from({ length: 12 }, (_, i) => Math.round(b * (0.8 + ((i * 7 + r * 3) % 9) / 20))); return [n, ms, ms.reduce((a, c) => a + c, 0)] }).sort((a, z) => z[2] - a[2]).map(([n, ms, s]) => `<tr><td>${n.split(', ')[0]}</td><td>${n.split(', ')[1]}</td>${ms.map((v) => `<td class="is-num">${v}</td>`).join('')}<td class="is-num">${s.toLocaleString('en-US')}</td></tr>`).join('')}
</tbody></table></div><div class="w-label">조밀한 표(글자 16, 행 38), 머리글과 첫 열 고정, 합계 내림차순. 머리글을 누르면 정렬이 바뀝니다. ’27 월별 계획은 분기 머리(› 1Q)를 누르면 그 분기의 월이 펼쳐집니다. 예시 값은 모두 지어낸 값입니다.</div></div>`)

const bars = [['’23', 500, 'rest'], ['’24', 700, 'rest'], ['’25', 900, 'rest'], ['’26(E)', 1200, '3'], ['’27(T)', 1500, '1'], ['’28(T)', 1900, '2']]
const barSvg = (() => {
  const W = 520, H = 200, top = 24, base = 170, max = 2000, L = 52, bw = 44, gap = (W - L - bars.length * bw) / bars.length
  let s = `<svg class="w-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="연도별 매출 막대 차트">`
  for (const v of [0, 500, 1000, 1500, 2000]) { const y = base - (v / max) * (base - top); s += `<line class="grid" x1="${L}" x2="${W}" y1="${y}" y2="${y}"/><text x="${L - 8}" y="${y + 4}" text-anchor="end">${v.toLocaleString('en-US')}</text>` }
  bars.forEach(([l, v, k], i) => { const x = L + gap / 2 + i * (bw + gap), h = (v / max) * (base - top); if (k === '1') s += `<rect x="${x - gap / 2 + 4}" y="${top - 8}" width="${bw + gap - 8}" height="${base - top + 8}" fill="var(--muted)"/>`; s += `<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="2" fill="var(--chart-rank-${k})"/><text class="val" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${v.toLocaleString()}</text><text x="${x + bw / 2}" y="${base + 18}" text-anchor="middle"${k === '1' ? ' style="fill:var(--foreground);font-weight:653"' : ''}>${l}</text>` })
  return s + '</svg>'
})()
const lineSvg = (() => {
  const W = 520, H = 150, series = [[30, 42, 38, 55, 61, 58, 72], [22, 28, 35, 33, 40, 46, 44], [12, 15, 14, 20, 26, 24, 31]], cols = ['chart-1', 'chart-2', 'chart-3']
  let s = `<svg class="w-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="계열 세 개 선 차트">`
  for (const v of [0, 20, 40, 60, 80]) { const y = 130 - v * 1.4; s += `<line class="grid" x1="30" x2="${W}" y1="${y}" y2="${y}"/><text x="22" y="${y + 4}" text-anchor="end">${v}</text>` }
  series.forEach((d, j) => { s += `<polyline fill="none" stroke="var(--${cols[j]})" stroke-width="2" points="${d.map((v, i) => `${40 + i * 78},${130 - v * 1.4}`).join(' ')}"/>` })
  s += `<polyline fill="none" stroke="var(--chart-compare)" stroke-width="1.5" stroke-dasharray="4 4" points="${[26, 30, 30, 40, 44, 45, 50].map((v, i) => `${40 + i * 78},${130 - v * 1.4}`).join(' ')}"/>`
  return s + '</svg>'
})()
const WORLD = JSON.parse(fs.readFileSync(path.join(OUT, '../assets/map/world-110m.json'), 'utf8'))
// 지어낸 값(억원). 실제 값이 아니다.
const MAPV = [['KR', '한국', 900], ['JP', '일본', 220], ['US', '미국', 180], ['CN', '중국', 160], ['VN', '베트남', 50], ['TW', '대만', 40], ['TH', '태국', 35], ['GB', '영국', 30], ['ID', '인도네시아', 25], ['AU', '호주', 20], ['MY', '말레이시아', 20], ['HK', '홍콩', 18], ['SG', '싱가포르', 15], ['DE', '독일', 12], ['FR', '프랑스', 10]]
const MAPT = MAPV.reduce((s, x) => s + x[2], 0)
const mapLevel = (v) => (v >= 500 ? 5 : v >= 150 ? 4 : v >= 40 ? 3 : v >= 20 ? 2 : 1)
const MAPR = [['전체', '0 -30 1200 513'], ['국내', '985 150 80 60'], ['일본, 중화권', '900 110 210 150'], ['동남아', '880 200 180 140'], ['북미', '150 70 360 170'], ['EU', '545 85 170 100']]
add('Map', '데이터 표시', 511, '세계 지도, 나라별 값', ['topojson/world-atlas(Natural Earth 110m)', 'd3-geo', '글로벌 비즈니스 진출 현황 지도'],
`나라별 값을 세계 지도 위 단계색으로 보여 준다. 원천은 **[topojson/world-atlas](https://github.com/topojson/world-atlas)**(Natural Earth 1:110m, 퍼블릭 도메인)이고, 빌드할 때 [d3-geo](https://github.com/d3/d3-geo)로 SVG 경로를 만들어 둔 \`assets/map/world-110m.json\`(177개 나라, ISO 알파-2 키, 85KB, 남극 뺌)을 쓴다. 타일 지도(Leaflet, Mapbox, Google Maps)는 쓰지 않는다.

| 항목 | 규칙 |
|---|---|
| 투영 | 정거원통. \`x = (경도 + 180) × 1200 / 360\`, \`y = (90 − 위도) × 1200 / 360\`, viewBox \`0 -30 1200 513\`(남극 아래는 자름) |
| 색 | 바다 없음(바탕 그대로), 값 없는 나라 \`border\`(옅은 회색), 경계 흰 선 0.5, 값은 \`chart-1\` 5단계(옅음 → 진함), 고른 나라는 전경색 테두리 |
| 단계 | 구간은 화면이 정하고 범례에 구간 숫자를 적는다. 5단계를 넘기지 않는다 |
| 증감 | 증감을 칠할 때는 파랑(늘음), 빨강(줄음) 두 계열(증감 색) |
| 확대 | 권역 단위만(SegmentedControl): 전체, 국내, 일본, 중화권, 동남아, 북미, EU. 자유 확대, 끌기 없음. 바뀔 때 360ms(\`ease-enter\`), 동작 줄이기면 바로 |
| 작은 나라 | 싱가포르, 홍콩처럼 작은 곳은 모양이 거의 안 보이니 값 표에서 고른다 |
| 상호작용 | 마우스, 키보드 포커스에 Tooltip(나라 이름 + 값), 누르면 고름(옆 목록의 같은 줄도 고름) |
| 옆 목록 | 지도 오른쪽(폭 240)에 **상위 나라 5 ~ 6개** 순위 목록: 순위, 나라, 값(굵게) + 비중(흐림), 아래 얇은 막대(1위 대비 길이, \`chart-1\`). 선, 칸 없이 줄 간격으로 나누고, 나머지는 "그 밖 N개 나라, 합계" 한 줄. 전체 표가 필요하면 카드 아래 Table 로 |
| 범례 | 지도 바로 아래 가로 한 줄(색 칸 12 + 구간 숫자) |
| 접근성 | \`<svg role="group" aria-label="…지도">\`, 값 있는 나라만 탭으로 이동, **값은 옆 목록으로도** 보여 준다 |
| 출처 | 지도 아래 작은 글 "지도: Natural Earth" |

예시 값은 모두 지어낸 값이다.

${refLine(['topojson/world-atlas(Natural Earth 110m)', 'd3-geo', '글로벌 비즈니스 진출 현황 지도'])}`,
`<div class="w-card w-map-card" data-w-map><div class="w-card-head"><h3 class="w-card-title">나라별 매출<small>단위 억원</small></h3>
<div class="w-seg" data-w-single role="group" aria-label="권역">${MAPR.map(([n, vb], i) => `<button aria-pressed="${i === 0}" data-w-map-box="${vb}">${n}</button>`).join('')}</div></div>
<div class="w-map-body"><div class="w-map-frame"><svg class="w-map" viewBox="${WORLD.viewBox}" role="group" aria-label="나라별 매출 지도">${Object.entries(WORLD.shapes).map(([k, d]) => { const v = MAPV.find((x) => x[0] === k); return v ? `<path d="${d}" class="lv${mapLevel(v[2])}" data-code="${k}" data-name="${v[1]}" data-value="${v[2]}" tabindex="0" aria-label="${v[1]} ${v[2]}억"/>` : `<path d="${d}"/>` }).join('')}</svg><div class="w-map-legend" aria-label="범례"><span><i class="lv1"></i>20 미만</span><span><i class="lv2"></i>20–40</span><span><i class="lv3"></i>40–150</span><span><i class="lv4"></i>150–500</span><span><i class="lv5"></i>500 이상</span></div><div class="w-map-tip" role="tooltip" hidden></div></div>
<div class="w-map-side"><div class="w-map-side-head"><span>상위 나라</span><span>매출, 비중</span></div><ol class="w-map-rank">${MAPV.slice(0, 6).map(([k, n, v], i) => `<li data-code="${k}" tabindex="0"><span class="w-map-rank-n">${i + 1}</span><span class="w-map-rank-name">${n}</span><span class="w-map-rank-val"><b>${v.toLocaleString('en-US')}</b>${(v / MAPT * 100).toFixed(1)}%</span><span class="w-map-rank-bar"><i style="width:${(v / MAPV[0][2] * 100).toFixed(1)}%"></i></span></li>`).join('')}</ol><div class="w-map-rest">그 밖 ${MAPV.length - 6}개 나라, ${MAPV.slice(6).reduce((s, x) => s + x[2], 0)}</div></div></div>
<span class="w-label">지도: Natural Earth</span></div>`, { gray: true })

add('Chart', '데이터 표시', 762, '차트 색, 막대, 선', ['Recharts, shadcn/ui Chart', 'Vega-Lite config', 'Astryx 데이터 분류색', 'Okabe–Ito 명도 차 원칙'],
`차트 색은 세 벌이다. 화면이 색 값을 직접 쓰지 않고 토큰만 쓴다.

**기준색은 세이지 그린**(\`chart-1\` #81988a, W-BMS 지도 색, 2026-12-09 결정). 막대, 선, 폭포, 지도, 순위 막대의 기본 칠이다. 차트를 검정, 진회색으로 칠하지 않는다. 이 색이 곧 기준 초록 \`primary\` 다(2026-12-09 브랜드, 상태 초록을 이 색 하나로 통일).

1. **분류색** \`chart-1\` ~ \`chart-6\`(세이지, 주황, 보라, 황토, 청록, 분홍, **파랑, 빨강 없음** — 증감 색과 겹치지 않게, 2026-12-09): 서로 다른 계열(브랜드, 채널, 나라, **여러 해의 선**). 선이 여러 개인 차트는 초록 한 가지로 칠하지 않고 분류색을 쓴다(2026-12-10). 순서대로 쓰고, 7번째부터는 1번부터 다시 쓰되 **점선**으로 구분한다. 계열이 하나면 chart-1.
2. **연도 중요도** \`chart-rank-1\`, \`2\`, \`3\`, \`rest\`: 연도 막대(연도 선은 분류색, 아래 순서대로 chart-1 부터). 중요한 해일수록 진한 세이지, 그 밖의 해는 회색이라 주요 색이 잘 보인다. 1순위 해 뒤에는 muted 띠, 눈금 글자도 굵게.
3. **구성 세이지** \`chart-share-1\` ~ \`8\`: 쌓인 막대, 비중처럼 "나눈 몫"은 세이지 단계로, 큰 항목이 진하다.

**연도 중요도 순서(매출 트렌드, 사업계획)**

| 기준 시점 | 1순위(가장 진함) | 2순위 | 3순위 | 회색 |
|---|---|---|---|---|
| **10 ~ 12월**(다음 해 계획을 세우는 때) | 내년 | 내후년 | 올해 | 그 밖의 해 |
| **1 ~ 9월**(올해 계획을 집행하는 때) | 올해 | 내년 | 내후년 | 그 밖의 해 |

- 바뀌는 달은 **10월**(\`plan-switch-month\`, 2026-12-09 확정)이고, 화면은 오늘 날짜로 고른다. 사업계획 화면처럼 "어느 해 계획인지"가 정해진 화면은 그 계획 해를 1순위로 고정한다.
- 막대는 순서를 색 진하기로 보인다. 1순위는 막대 위 값 라벨, 그 밖의 해는 라벨 없음.
- 연도 선은 이 순서대로 분류색 chart-1, 2, 3 …(1 ~ 3순위 다음은 최근 해부터)을 쓰고, 1순위 선만 두께 2.5 + 값 라벨, 나머지 2.

- 비교, 기준(전년, 목표선)은 \`chart-compare\` 점선. 격자선은 \`chart-grid\` 1px.
- 증감이 함께 나오는 차트에서 파랑, 빨강 계열 색을 분류색으로 쓰지 않는다(up, down 과 헷갈린다). 적자 막대만 빨강 단계.
- 브랜드끼리 비교할 때만 브랜드 구분색(\`brand-unove\` 등).
- 축 눈금, 범례 14px 흐린 글자, 값 라벨 14px 전경색. 숫자는 천 단위 쉼표.
- 범례는 차트 위 왼쪽, 계열 켜고 끄기는 Checkbox.
- 차트 위에 제목을 다시 쓰지 않는다(카드 제목이 한다). 단위는 카드 제목 옆 흐린 글자.

**라이브러리(2026-12-09 결정)**

| 차트 | 라이브러리 | 테마 |
|---|---|---|
| 화면에 만들어 두는 차트(대시보드, 사업계획, HR, 글로벌 비즈니스) | **Recharts**(shadcn/ui Chart) | \`rechartsTheme\`, \`chartColors\` |
| AI, 사용자가 그때 만드는 차트(OS Chat 답변, 맞춤 대시보드) | **Vega-Lite**(vega-embed) | \`vegaLiteConfig\` 를 \`config\` 로 |

- 둘 다 \`@wyattcorp/design-system/chart-theme\` 한 파일에서 가져온다. 이 파일은 \`tokens.json\` 에서 만들어져 색, 글자, 축 모양이 같다.
- 그 밖의 라이브러리(ECharts, Chart.js, Nivo, 직접 그리는 canvas)를 새로 들이지 않는다. 지금 canvas 로 그린 차트는 손댈 때 Recharts 로 옮긴다.

**축, 격자, 막대, 선**
- x 축은 1px \`border\` 선 하나, y 축은 선 없음. 눈금 표시(작은 막대)는 그리지 않는다. 눈금 글자 14 흐림, 막대는 0 부터.
- **y 축 눈금(2026-12-09)**: 눈금 간격은 1, 2, 2.5, 5 × 10ⁿ 중 하나, 칸은 **3 ~ 6개**(높이 240 차트, 2026-12-10. 작은 160 차트는 3 ~ 4개). 칸이 많으면 눈금 글자가 붙어 읽기 어렵다. 축 끝 = 그 안에서 최대값보다 큰 **가장 가까운 눈금**(최대 680 → 0 ~ 750, 0 ~ 800 아님). 축 끝을 여유 비율(+15% 등)로 올리지 않는다.
- **글자 겹침 없음**(2026-12-10): 값 라벨이 y 축 눈금 글자, 다른 라벨, 범례와 겹치지 않게 한다. 선 차트는 x 축 양 끝에 28 여백(Recharts \`padding={{ left: 28, right: 28 }}\`)을 두어 첫, 마지막 점 라벨이 축 글자에 닿지 않게 하고, 그래도 겹치면 겹치는 라벨을 뺀다(툴팁으로 본다).
- **막대 위 여유 없음**: 막대 위 값 라벨은 범례 아래 여백에 들어가게 두고, 라벨 자리 때문에 축을 키우지 않는다. 범례 없는 차트는 위 여백을 맨 위 값 라벨이 들어갈 만큼만 둔다(빈 공간 없음).
- **선 차트 축**: 축 끝은 실제 최대값 기준(최소값을 1억 등으로 고정하지 않는다, 작은 계열이 바닥에 붙는다). 위 여유는 4%, 맨 위 점이 잘리지 않을 만큼.
- **막대 + 비율선(이익률 등)**: 비율선은 가장 높은 막대보다 12%p 위에서 시작(최대 84% 자리), 비율선이 움직이는 띠 높이 10%p. 막대와 선이 겹치지 않는다.
- 격자는 가로선만 \`chart-grid\` 1px 실선.
- 막대: 위 두 모서리만 4 라운드, 최대 폭 48, 막대 사이 = 폭의 40%. 선: 2px, 점은 마우스를 올린 곳에만 반지름 4.
- **그려지는 애니메이션 없음**(\`isAnimationActive={false}\`, Motion 규칙). 데이터가 바뀌어도 바로 바꾼다.
- 높이: 카드 안 기본 240, 작은 카드 160. 폭은 카드에 맞춘다.

**툴팁**
- **툴팁은 한 가지 색**(2026-12-10): Tooltip 부품과 같은 진한 세이지(\`primary-strong\`) 바탕 + 흰 글자 500, 모서리 radius-md, 안쪽 8, 10.
- 머리 = x 값 굵게, 줄마다 색 점 8(흰 1px 테두리, 진한 바탕에서도 보이게), 계열 이름, 값(오른쪽 정렬, \`tabular-nums\`, 단위). 증감이 있으면 마지막 줄에 증감(진한 바탕 위라 옅은 파랑 #bfd3ff, 옅은 빨강 #ffc9c9).
- 마우스 위치 표시: 막대 차트는 그 묶음 뒤 \`muted\` 띠, 선 차트는 세로 1px \`border\` 선.

\`\`\`tsx
import { chartColors, rechartsTheme as t } from '@wyattcorp/design-system/chart-theme'

<BarChart data={rows}>
  <CartesianGrid {...t.grid} />
  <XAxis dataKey="year" {...t.xAxis} />
  <YAxis {...t.yAxis} />
  <Tooltip {...t.tooltip} />
  <Bar dataKey="sales" fill={chartColors.series[0]} {...t.bar} />
</BarChart>

// Vega-Lite
vegaEmbed(el, spec, { config: vegaLiteConfig, actions: false })
\`\`\`

${refLine(['Recharts, shadcn/ui Chart', 'Vega-Lite config', 'Astryx 데이터 분류색', 'Okabe–Ito 명도 차 원칙'])}`,
`<div class="w-palette">${['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'chart-6', 'chart-compare'].map((n) => `<div><i style="background:var(--${n})"></i>${n}</div>`).join('')}</div>
<div class="w-palette">${['chart-rank-1', 'chart-rank-2', 'chart-rank-3', 'chart-rank-rest'].map((n) => `<div><i style="background:var(--${n})"></i>${n.replace('chart-', '')}</div>`).join('')}${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<div><i style="background:var(--chart-share-${n})"></i>share-${n}</div>`).join('')}</div>
<div class="w-row" style="gap:16px;align-items:stretch"><div class="w-card" style="flex:1;min-width:300px"><div class="w-card-head"><h3 class="w-card-title">연도별 매출<small>단위 억원</small></h3></div>${barSvg}</div>
<div class="w-card" style="flex:1;min-width:300px"><div class="w-card-head"><h3 class="w-card-title">채널별 추이<small>단위 억원</small></h3></div><div class="w-legend"><span><i class="w-swatch" style="background:var(--chart-1)"></i>자사몰</span><span><i class="w-swatch" style="background:var(--chart-2)"></i>올리브영</span><span><i class="w-swatch" style="background:var(--chart-3)"></i>쿠팡</span><span><i class="w-swatch" style="background:var(--chart-compare)"></i>전년</span></div>${lineSvg}</div></div>
<div class="w-row" style="gap:16px;align-items:flex-start"><div class="w-chart-tip"><b>’27(T)</b><span><i style="background:var(--chart-1)"></i>자사몰<em>620</em></span><span><i style="background:var(--chart-2)"></i>올리브영<em>480</em></span><span><i style="background:var(--chart-3)"></i>쿠팡<em>400</em></span><span class="is-sum">합계<em>1,500억 <span class="w-delta is-up">+25%</span></em></span></div><span class="w-label">툴팁 견본: 머리 = x 값, 줄마다 색 점, 이름, 값(오른쪽), 증감은 마지막 줄.</span></div>`, { gray: true })

/* ───────── 알림, 상태 ───────── */
add('Notice', '피드백', 390, '안내 상자', ['shadcn/ui Alert', 'WOS .wot-status'],
`화면 안에 머무는 안내, 경고, 오류 상자. 기본 안내는 **회색**(muted) — 정보 안내는 상태가 아니라서 파랑으로 칠하지 않는다.

- tone: 기본(회색 안내), warning(주의), danger(오류, "다시 시도" 버튼과 함께).
- 제목 한 줄(굵게) + 내용 몇 줄. 목록이 길면 접는다.
- 단계가 있는 목록은 **글머리 두 단계**(2026-12-09): 1단계 큰 점(●), 2단계 작은 빈 점(○) + 16 들여쓰기. 3단계는 만들지 않는다.
- 한 화면에 하나. 잠깐 알리는 결과는 Toast.
- 진한 색 바탕 상자(파랑 채움 등)는 쓰지 않는다.

${refLine(['shadcn/ui Alert', 'WOS .wot-status'])}`,
`<div class="w-notice">${I('info')}<div><div class="w-notice-title">’27년 수치 기준</div><ul><li>국내, 일본, 중화권, 동남아 → 워크샵 후 수치 반영</li><li>미국 → 3가지 경우의 수 조합을 통한 수치 점검<ul><li>아마존, 오프라인, 자사몰 각각</li></ul></li></ul></div></div>
<div class="w-notice tone-warning">${I('alert')}<div><div class="w-notice-title">’28년(T)은 일부 권역만 입력되었습니다</div><div class="w-muted">입력된 권역만 합산한 값입니다.</div></div></div>
<div class="w-notice tone-danger">${I('alert')}<div style="flex:1"><div class="w-notice-title">손익 데이터를 불러오지 못했습니다</div><div class="w-muted">잠시 뒤 다시 시도해 주세요.</div></div><button class="w-btn is-outline size-sm">다시 시도</button></div>`)

add('ErrorPage', '피드백', 408, '권한 없음, 404, 서버 오류', ['Atlassian Empty state(오류)', 'GOV.UK 오류 페이지', 'WOS 로딩 상태 ErrorState'],
`화면 전체를 쓸 수 없을 때의 본문. **셸(상단바, 사이드바)은 그대로 두고 본문 자리에만** 그린다. 영역 하나가 실패하면 ErrorPage 가 아니라 그 영역만 ErrorState(다시 시도).

| 경우 | 아이콘 | 제목 | 설명 | 버튼 |
|---|---|---|---|---|
| 권한 없음(403) | \`Lock\` | 이 화면을 볼 권한이 없습니다 | 필요한 권한 이름과 관리자 | **권한 요청**(기본), 홈으로 |
| 없는 주소(404) | \`SearchX\` | 화면을 찾을 수 없습니다 | 주소가 바뀌었거나 지워졌을 수 있다는 안내 | **홈으로**(기본), 이전 화면 |
| 서버 오류(500) | \`ServerOff\` | 화면을 불러오지 못했습니다 | 잠시 뒤 다시 시도 + 계속되면 문의 | **다시 시도**(기본), 문의하기 |

- 가운데 정렬, 아이콘 48 원(옅은 회색), 제목 heading-md 22, 설명 16 흐림(두 줄 이내), 버튼 둘(기본 + outline).
- 오류 코드는 설명 아래 작은 글(\`오류 코드 500, 요청 ID a1b2c3\`)로만. 제목에 숫자를 크게 쓰지 않는다.
- 빨강으로 칠하지 않는다(사용자가 잘못한 것이 아님). 일러스트, 이모지 없음.
- 문구는 합니다체, 누구 탓도 하지 않는다("잘못된 접근" 대신 "찾을 수 없습니다").
- 탭 제목도 바꾼다: \`권한 없음, Wyatt OS\`, \`찾을 수 없음, Wyatt OS\`, \`오류, Wyatt OS\`.

${refLine(['Atlassian Empty state(오류)', 'GOV.UK 오류 페이지', 'WOS 로딩 상태 ErrorState'])}`,
`<div class="w-err-grid">
<div class="w-err"><span class="w-err-icon">${I('lock')}</span><h2 class="w-err-title">이 화면을 볼 권한이 없습니다</h2><p class="w-err-desc">‘사업계획 편집’ 권한이 필요합니다. 관리자에게 요청하면 승인 뒤 바로 열립니다.</p><div class="w-row"><button class="w-btn size-sm">권한 요청</button><button class="w-btn is-outline size-sm">홈으로</button></div></div>
<div class="w-err"><span class="w-err-icon">${I('searchX')}</span><h2 class="w-err-title">화면을 찾을 수 없습니다</h2><p class="w-err-desc">주소가 바뀌었거나 지워진 화면일 수 있습니다.</p><div class="w-row"><button class="w-btn size-sm">홈으로</button><button class="w-btn is-outline size-sm">이전 화면</button></div></div>
<div class="w-err"><span class="w-err-icon">${I('serverOff')}</span><h2 class="w-err-title">화면을 불러오지 못했습니다</h2><p class="w-err-desc">잠시 뒤 다시 시도해 주세요. 계속되면 문의해 주세요.</p><div class="w-row"><button class="w-btn size-sm">${I('refresh')}다시 시도</button><button class="w-btn is-outline size-sm">문의하기</button></div><span class="w-err-code">오류 코드 500, 요청 ID a1b2c3</span></div>
</div>`)

add('FileUpload', '입력', 434, '엑셀, 파일 올리기', ['shadcn/ui Dropzone(커뮤니티)', 'Atlassian File uploader', 'GOV.UK File upload'],
`엑셀, CSV 를 올려 데이터를 넣는 상자. 끌어다 놓기와 "파일 고르기" 둘 다 된다.

- **자리**: 올리기가 화면의 주된 일이면 본문 위, 가끔 쓰면 PageHeader 오른쪽 "엑셀 올리기" 버튼 → Dialog 안에 이 상자.
- **상자**: 점선 1px \`input\` 테두리, 회색 바탕, 안에 \`Upload\` 아이콘, "파일을 끌어다 놓거나 **파일 고르기**", 아래 작은 글로 받는 형식, 크기(\`.xlsx, .csv, 10MB 이하\`). 끌어 올리면 테두리가 실선 전경색, 바탕 accent.
- **양식**: 정해진 양식이 있으면 상자 위에 "양식 내려받기" 링크. 열 이름은 양식과 같아야 한다.
- **상태**(파일 한 줄로 보인다: 아이콘, 이름, 크기, 상태, 지우기 X):
  - 올리는 중: 얇은 진행 줄 + "올리는 중 45%"(Spinner 쓰지 않음).
  - 검사 통과: 성공 색 체크 + "248행, 확인 완료", 그 아래 기본 버튼 "반영하기"(올린 것만으로 반영하지 않는다).
  - 검사 실패: 상자 전체 옅은 빨강 바탕 + 오류 목록(**행 번호, 열 이름, 무엇이 틀렸는지**, 많으면 5개 + "외 12건", 오류 목록 내려받기). "다시 올리기".
- 파일 이름, 크기, 행 수는 그대로 보여 주고, 확장자가 틀리면 올리기 전에 막는다(".xlsx, .csv 만 올릴 수 있습니다").
- 키보드: 상자 전체가 버튼(Enter, Space 로 파일 고르기).

${refLine(['shadcn/ui Dropzone(커뮤니티)', 'Atlassian File uploader', 'GOV.UK File upload'])}`,
`<div class="w-up-grid">
<div class="w-col" style="gap:8px"><div class="w-row" style="justify-content:space-between"><span class="w-field-label">월별 목표 올리기</span><a class="w-link" href="#">${I('download')}양식 내려받기</a></div>
<label class="w-drop" tabindex="0" data-w-drop><input type="file" accept=".xlsx,.csv" hidden><span class="w-drop-icon">${I('upload')}</span><span>파일을 끌어다 놓거나 <b class="w-link">파일 고르기</b></span><span class="w-drop-hint">.xlsx, .csv, 10MB 이하</span></label></div>
<div class="w-col" style="gap:8px">
<div class="w-file"><span class="w-file-icon">${I('sheet')}</span><div class="w-file-main"><span class="w-file-name">월별목표_2027.xlsx</span><span class="w-file-meta">1.2MB, 올리는 중 45%</span><div class="w-file-bar"><i style="width:45%"></i></div></div><button class="w-btn is-ghost is-icon size-sm" aria-label="지우기">${I('x')}</button></div>
<div class="w-file"><span class="w-file-icon is-ok">${I('check')}</span><div class="w-file-main"><span class="w-file-name">월별목표_2027.xlsx</span><span class="w-file-meta is-ok">248행, 확인 완료</span></div><button class="w-btn size-sm">반영하기</button></div>
<div class="w-file is-error"><span class="w-file-icon is-error">${I('alert')}</span><div class="w-file-main"><span class="w-file-name">월별목표_2027.xlsx</span><span class="w-file-meta is-error">오류 3건, 반영할 수 없습니다</span>
<ul class="w-file-errs"><li><b>12행</b> 목표금액: 숫자가 아닙니다(“1,2OO”)</li><li><b>40행</b> 브랜드: ‘브랜드 D’는 등록된 브랜드가 아닙니다</li><li><b>41행</b> 월: 13월은 없습니다</li></ul>
<div class="w-row"><button class="w-btn is-outline size-sm">${I('upload')}다시 올리기</button><a class="w-link" href="#">오류 목록 내려받기</a></div></div></div>
</div></div>`)

/* ───────── 2026-12-09 더한 부품: Sheet, Form, Permission, DataStamp, Progress, Popover, Stepper, Kbd, CommandPalette, Print, Slider ───────── */
add('Sheet', '오버레이', 480, '오른쪽 상세, 편집 패널', ['shadcn/ui Sheet', 'Atlassian Drawer', 'HR 구성원 상세'],
`목록, 표를 보던 자리를 떠나지 않고 **한 건의 상세를 보거나 고치는** 오른쪽 패널.

- **폭**: 기본 480(\`sheet-width\`), 표, 차트가 들어가면 넓게 720(\`sheet-width-lg\`). 화면마다 폭을 바꾸지 않는다. 폭 600 미만은 화면 전체.
- **모양**: 머리(제목 heading-md 22 + 오른쪽 X), 몸통(스크롤), 바닥(편집할 때만: 왼쪽 취소 outline, 오른쪽 저장 기본). 머리, 바닥은 고정, 몸통만 스크롤.
- **열기**: 표 행을 누르면 열리고 그 행은 고른 행(\`muted\` 바탕). 다른 행을 누르면 패널 내용만 바뀐다. 주소에 \`?id=\` 를 남긴다.
- **닫기**: X, Esc, 바깥(어두운 막) 클릭. 고친 내용이 있으면 Form 의 나가기 확인.
- 열릴 때 오른쪽에서 밀려 들어온다(\`duration-overlay\` 200ms, Motion).
- 언제 무엇을: 확인 한 번 = Dialog, 한 건 상세, 짧은 편집 = **Sheet**, 칸이 많은 새로 만들기 = 페이지.

${refLine(['shadcn/ui Sheet', 'Atlassian Drawer', 'HR 구성원 상세'])}`,
`<div style="position:relative;height:400px;border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;background:var(--surface-page);padding:16px">
<div class="w-table-wrap" style="max-width:420px"><table class="w-table"><thead><tr><th>이름</th><th>조직</th></tr></thead><tbody><tr><td>김민지</td><td>전략실</td></tr><tr data-state="selected"><td>이서준</td><td>브랜드 A 팀</td></tr><tr><td>박지우</td><td>SCM 팀</td></tr></tbody></table></div>
<div class="w-scrim is-open is-sheet"><aside class="w-sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t"><div class="w-sheet-head"><h2 class="w-sheet-title" id="sh-t">이서준</h2><button class="w-btn is-ghost is-icon size-sm" aria-label="닫기" data-w-close>${I('x')}</button></div>
<div class="w-sheet-body"><label class="w-field"><span class="w-field-label">조직<span class="w-req" aria-hidden="true">*</span></span><input class="w-input" value="브랜드 A 팀" aria-required="true"></label><label class="w-field"><span class="w-field-label">직무</span><input class="w-input" value="브랜드 매니저"></label><label class="w-field"><span class="w-field-label">입사일</span><input class="w-input" value="2024. 03. 04."></label></div>
<div class="w-sheet-foot"><button class="w-btn is-outline" data-w-close>취소</button><button class="w-btn">저장</button></div></aside></div></div>`)

add('Form', '입력', 604, '폼 배치, 필수, 저장, 나가기 확인', ['GOV.UK Question pages, Error summary', 'Atlassian Forms', 'shadcn/ui Form'],
`칸을 채워 저장하는 화면의 배치와 저장 흐름. 칸 하나하나의 모양은 Input, Select, DatePicker 를 따른다.

**배치**
- 라벨은 칸 위(굵게), 칸 사이 \`field-gap\` 16, 묶음 제목(heading-sm 18) 사이 \`section-gap\` 32.
- **1열이 기본**, 폼 폭 최대 640. 짧은 칸 둘(시작일, 종료일, 성, 이름)만 한 줄에 2열.
- 칸 폭은 들어갈 값 길이에 맞춘다(금액 160, 날짜 160, 이름 320, 메모 꽉 채움).

**필수, 선택**
- 필수 칸은 라벨 뒤 \`*\`(\`destructive\`) + \`aria-required\`. 폼 맨 위에 "* 표시는 필수입니다" 한 줄.
- 대부분이 필수면 반대로 선택 칸에 \`(선택)\` 을 붙이고 \`*\` 는 쓰지 않는다. 한 폼에서 둘을 섞지 않는다.

**확인, 오류**
- 칸을 떠날 때(blur) 그 칸만 확인, 저장을 누르면 전체 확인.
- 저장 때 오류가 있으면 폼 맨 위 오류 요약(Notice danger: "2곳을 고쳐 주세요" + 각 칸으로 가는 링크) + 첫 오류 칸으로 포커스.
- **저장 버튼은 늘 누를 수 있게** 둔다(흐리게 막지 않는다). 눌렀을 때 무엇이 모자란지 알려 준다.

**저장, 나가기**
- 버튼은 폼 아래 오른쪽: 왼쪽 취소(outline), 오른쪽 저장(기본). 폼이 화면보다 길면 바닥에 붙는 저장 줄(흰 바탕, 위 1px 선, 한 변 선 예외: 각진 줄).
- 저장 중: 버튼 앞 Spinner + 막음. 끝나면 Toast "저장했습니다", 실패는 Toast 대신 폼 위 Notice(무엇을 다시 할지).
- 고친 내용이 있는데 나가면(다른 메뉴, 닫기, 새로 고침) Dialog: 제목 "저장하지 않은 변경", 버튼 \`계속 고치기\`, \`저장하지 않고 나가기\`(destructive).

${refLine(['GOV.UK Question pages, Error summary', 'Atlassian Forms', 'shadcn/ui Form'])}`,
`<div class="w-row" style="gap:24px;align-items:flex-start;flex-wrap:wrap">
<form class="w-form" onsubmit="return false" style="flex:1;min-width:320px;max-width:520px">
<div class="w-notice tone-danger" role="alert">${I('alert')}<div><div class="w-notice-title">2곳을 고쳐 주세요</div><ul class="w-err-links"><li><a href="#f-amt">매출 목표</a></li><li><a href="#f-end">종료일</a></li></ul></div></div>
<p class="w-label">* 표시는 필수입니다</p>
<label class="w-field"><span class="w-field-label">계획 이름<span class="w-req" aria-hidden="true">*</span></span><input class="w-input" value="’27 브랜드 A 국내" aria-required="true"></label>
<label class="w-field"><span class="w-field-label">매출 목표(억원)<span class="w-req" aria-hidden="true">*</span></span><input id="f-amt" class="w-input is-invalid" style="width:160px;text-align:right" inputmode="decimal" aria-required="true" aria-invalid="true"><span class="w-field-error">매출 목표를 넣어 주세요.</span></label>
<div class="w-row" style="gap:16px"><label class="w-field" style="min-width:0"><span class="w-field-label">시작일<span class="w-req" aria-hidden="true">*</span></span><input class="w-input" value="2027. 01. 01." style="width:160px"></label><label class="w-field" style="min-width:0"><span class="w-field-label">종료일<span class="w-req" aria-hidden="true">*</span></span><input id="f-end" class="w-input is-invalid" value="2026. 12. 31." style="width:160px" aria-invalid="true"><span class="w-field-error">시작일 뒤 날짜만 넣을 수 있습니다.</span></label></div>
<div class="w-form-foot"><button class="w-btn is-outline" type="button">취소</button><button class="w-btn" type="submit">저장</button></div>
</form>
<div class="w-dialog" style="max-width:340px;box-shadow:var(--shadow-md);border:1px solid var(--border)"><h2 class="w-dialog-title">저장하지 않은 변경</h2><p class="w-dialog-desc">고친 칸 3개가 저장되지 않았습니다. 나가면 사라집니다.</p><div class="w-dialog-foot"><button class="w-btn is-outline">계속 고치기</button><button class="w-btn is-destructive">저장하지 않고 나가기</button></div></div>
</div>`)

add('Permission', '피드백', 330, '권한이 없을 때(숨김, 비활성, 읽기 전용)', ['Atlassian Permissions 패턴', 'GitHub 읽기 전용 저장소', 'WOS ErrorPage 403'],
`권한에 따라 화면이 어떻게 달라지는지. 앱마다 숨김, 흐림을 다르게 하지 않는다.

| 경우 | 보이는 모양 |
|---|---|
| 그 화면을 **볼 권한이 없다** | 메뉴에서 숨긴다. 주소로 직접 오면 ErrorPage 403(권한 요청 버튼) |
| 볼 수 있지만 **그 동작을 할 권한이 없다**(역할상 늘 못 함) | 버튼, 메뉴 항목을 **숨긴다** |
| 권한은 있지만 **지금은 못 한다**(마감 지남, 승인 대기, 잠금) | 버튼을 **비활성** + Tooltip 으로 이유("12. 5. 마감 뒤에는 고칠 수 없습니다") |
| 화면 전체가 **읽기 전용** | 맨 위 Notice(회색, 자물쇠): "읽기 전용, 편집은 전략실" + 권한 요청 링크. 입력 칸 대신 **값을 글자로** 보인다 |

- 비활성 버튼에는 꼭 이유를 단다(\`aria-disabled\` + Tooltip, \`disabled\` 는 포커스가 안 가 이유를 못 읽는다).
- 칸 하나만 못 고치면 그 칸을 읽기 전용(회색 바탕 \`muted\`, 자물쇠 아이콘)으로.
- 권한 이름은 사람이 아는 말로("전략실 편집 권한"), 내부 역할 코드(\`BM_EDITOR\`)를 보이지 않는다.

${refLine(['Atlassian Permissions 패턴', 'GitHub 읽기 전용 저장소', 'WOS ErrorPage 403'])}`,
`<div class="w-col" style="gap:16px;max-width:640px">
<div class="w-notice">${I('lock')}<div><div class="w-notice-title">읽기 전용</div><div class="w-muted">편집은 전략실 권한이 있어야 합니다. <a class="w-link" href="#">권한 요청</a></div></div></div>
<dl class="w-readonly"><dt>계획 이름</dt><dd>’27 브랜드 A 국내</dd><dt>매출 목표</dt><dd>880억</dd><dt>담당</dt><dd>김민지</dd></dl>
<div class="w-row" style="gap:8px;margin-top:40px;padding-left:80px"><span class="w-tip is-open"><button class="w-btn size-sm" aria-disabled="true" aria-describedby="perm-tip">${I('plus')}계획 추가</button><span class="w-tip-body" id="perm-tip" role="tooltip">12. 5. 마감 뒤에는 고칠 수 없습니다</span></span><span class="w-label">← 지금은 못 함: 비활성 + 이유. 역할상 못 하는 동작은 버튼을 숨긴다.</span></div>
</div>`)

add('DataStamp', '피드백', 212, '데이터 기준 시각, 집계 중, 늦음', ['Atlassian Last updated', 'Datadog 데이터 지연 표시', 'WOS 상태색 info'],
`숫자가 **언제 기준인지** 알리는 한 줄. 대시보드, 보고서, 지도처럼 모아 둔 데이터를 보여 주는 화면에 둔다.

- **자리**: 화면 전체가 같은 기준이면 PageHeader 오른쪽 도구 줄 맨 앞, 카드마다 다르면 카드 머리 오른쪽.
- **모양**: body-sm 14 흐린 글자 \`12. 9.(수) 09:00 기준\`(날짜 형식은 말투 문서). 오늘이면 \`오늘 09:00 기준\`. 옆에 새로 고침 아이콘 버튼(필요한 화면만).
- **상태**

| 상태 | 표시 |
|---|---|
| 최신 | 흐린 글자 \`오늘 09:00 기준\` |
| 집계 중 | info 점 + \`집계 중, 10:30 끝날 예정\` (이전 값을 그대로 보인다) |
| 늦음(정해진 갱신 시각을 넘김) | warning 아이콘 + \`어제 09:00 기준, 갱신 늦음\` + Tooltip 으로 원인 |
| 실패 | destructive 아이콘 + \`갱신 실패, 12. 8. 09:00 기준\` + 다시 시도 |

- "방금 전, 3시간 전" 같은 상대 시각은 쓰지 않는다(캡처, 출력하면 틀린다). 마우스를 올리면 Tooltip 으로 원천(예: \`ERP 매출, 매일 09:00 갱신\`).

${refLine(['Atlassian Last updated', 'Datadog 데이터 지연 표시', 'WOS 상태색 info'])}`,
`<div class="w-col" style="gap:12px">
<div class="w-row" style="gap:12px"><span class="w-stamp">오늘 09:00 기준</span><button class="w-btn is-ghost is-icon size-sm" aria-label="새로 고침">${I('refresh')}</button><span class="w-label">← 최신</span></div>
<div class="w-row" style="gap:12px"><span class="w-stamp is-primary"><i class="w-dot tone-primary"></i>집계 중, 10:30 끝날 예정</span><span class="w-label">← 이전 값을 보이면서 집계 중</span></div>
<div class="w-row" style="gap:12px"><span class="w-stamp is-warning">${I('alert')}어제 09:00 기준, 갱신 늦음</span><span class="w-label">← 정해진 시각을 넘김</span></div>
<div class="w-row" style="gap:12px"><span class="w-stamp is-danger">${I('alert')}갱신 실패, 12. 8. 09:00 기준</span><button class="w-btn is-link size-sm">다시 시도</button></div>
</div>`)

add('Progress', '피드백', 242, '진행 막대, 오래 걸리는 작업', ['shadcn/ui Progress', 'Atlassian Progress bar', 'WOS 로딩 규칙 2026-11-09'],
`끝이 정해진 작업(파일 올리기, 엑셀 내보내기, 일괄 반영)이 **얼마나 됐는지** 보이는 막대. 끝을 모르면 Spinner 나 Skeleton.

- 높이 6, 바탕 \`muted\`, 채움은 진행 중, 끝 모두 세이지(\`primary\`), 실패만 \`destructive\`. 모서리 둥글게.
- 막대 위 한 줄: 왼쪽 무엇을 하는지(\`엑셀 반영 중\`), 오른쪽 숫자(\`120 / 480행, 25%\`, \`tabular-nums\`).
- 10초가 넘을 작업만 막대를 보인다(그보다 짧으면 버튼 Spinner). 1분이 넘으면 \`약 2분 남음\` + "닫아도 계속됩니다(끝나면 알림)".
- 끝나면 결과 한 줄(\`480행 반영\`), 실패는 몇 행이 왜 실패했는지 + 실패 행 내려받기.
- \`role="progressbar"\` + \`aria-valuenow\`. 움직임은 \`prefers-reduced-motion\` 에서 끈다.

${refLine(['shadcn/ui Progress', 'Atlassian Progress bar', 'WOS 로딩 규칙 2026-11-09'])}`,
`<div class="w-col" style="gap:20px;max-width:480px">
<div class="w-progress"><div class="w-progress-head"><span>엑셀 반영 중</span><span>120 / 480행, 25%</span></div><div class="w-progress-bar" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" aria-label="엑셀 반영"><i style="width:25%"></i></div><span class="w-label">약 2분 남음, 닫아도 계속됩니다(끝나면 알림)</span></div>
<div class="w-progress"><div class="w-progress-head"><span>반영 끝</span><span>480 / 480행</span></div><div class="w-progress-bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="반영 끝"><i style="width:100%"></i></div></div>
<div class="w-progress is-danger"><div class="w-progress-head"><span>12행 실패, 품번 없음</span><button class="w-btn is-link size-sm">${I('download')}실패 행 내려받기</button></div><div class="w-progress-bar" role="progressbar" aria-valuenow="97" aria-valuemin="0" aria-valuemax="100" aria-label="반영 실패"><i style="width:97%"></i></div></div>
</div>`)

add('Popover', '오버레이', 359, '필터 묶음, 짧은 설정 창', ['shadcn/ui Popover', 'Radix Popover', 'Linear 필터'],
`버튼 옆에 붙어 열리는 **작은 창**. 고를 것이 여러 개라 메뉴로는 부족하고, 화면을 막을 정도는 아닐 때.

| 무엇을 | 부품 |
|---|---|
| 짧은 설명 글자만 | Tooltip |
| 동작 하나 고르기(복사, 삭제) | DropdownMenu |
| **여러 칸을 고르고 적용**(필터 묶음, 표시 열, 짧은 설정) | **Popover** |
| 꼭 답을 받아야 함 | Dialog |
| 한 건 상세, 편집 | Sheet |

- 흰 카드(\`border\`, \`shadow-md\`, 모서리 radius-lg), 폭 280 ~ 360, 안쪽 16. 버튼 아래 왼쪽 맞춤(4 떨어짐), 화면 끝이면 뒤집는다.
- 머리(body-bold 16), 몸통, 바닥(왼쪽 \`초기화\` link, 오른쪽 \`적용\` sm). 바로 반영되는 설정이면 바닥 없이.
- 고른 개수는 버튼에 \`필터 2\` 처럼 CountBadge. Esc, 바깥 클릭으로 닫고 포커스는 버튼으로.

${refLine(['shadcn/ui Popover', 'Radix Popover', 'Linear 필터'])}`,
`<div style="height:250px"><div class="w-dd is-open" data-w-dd><button class="w-btn is-outline size-sm" aria-haspopup="dialog" aria-expanded="true">${I('filter')}필터 <span class="w-count tone-neutral">2</span></button>
<div class="w-pop" role="dialog" aria-label="필터"><div class="w-pop-title">필터</div><div class="w-col" style="gap:12px"><div class="w-col" style="gap:6px"><span class="w-field-label">권역</span><label class="w-choice"><input type="checkbox" class="w-check" checked> 국내</label><label class="w-choice"><input type="checkbox" class="w-check" checked> 일본</label><label class="w-choice"><input type="checkbox" class="w-check"> 미국</label></div></div>
<div class="w-pop-foot"><button class="w-btn is-link size-sm">초기화</button><button class="w-btn size-sm">적용</button></div></div></div></div>`)

add('Stepper', '내비게이션', 242, '여러 단계로 나눈 작업', ['Atlassian Progress tracker', 'Material 3 Steppers', 'GOV.UK Step by step'],
`한 작업을 **차례대로** 3 ~ 5단계로 나눌 때(엑셀 올리기: 파일 고르기 → 확인 → 반영). 단계가 2개면 쓰지 않고 한 화면에, 6개 넘으면 단계를 줄인다.

- 가로 한 줄, 단계마다 원(24) + 이름(명사, 16). 끝난 단계는 세이지(\`primary\`) 원 + 흰 체크(선 굵기 3, 작은 원 안에서도 또렷하게), 지금 단계는 진한 세이지 채움(\`primary-strong\`) + 흰 번호 + 굵은 이름, 남은 단계는 흐린 테두리.
- 단계 사이 1px 선. 끝난 단계는 눌러 돌아갈 수 있고, 남은 단계는 누를 수 없다.
- 아래 오른쪽 \`이전\`(outline), \`다음\`(기본), 마지막 단계는 할 일 동사(\`반영\`). 단계를 옮겨도 입력한 값은 남는다.
- \`aria-current="step"\`, 화면 읽기에는 "3단계 중 2단계".

${refLine(['Atlassian Progress tracker', 'Material 3 Steppers', 'GOV.UK Step by step'])}`,
`<div class="w-col" style="gap:20px;max-width:560px"><ol class="w-steps" aria-label="엑셀 올리기 3단계 중 2단계"><li class="is-done"><button><i>${I('check')}</i>파일 고르기</button></li><li aria-current="step"><span><i>2</i>확인</span></li><li><span><i>3</i>반영</span></li></ol>
<div class="w-card"><div class="w-muted">올린 파일의 480행 중 12행에 품번이 없습니다. 확인한 뒤 다음으로 넘어가 주세요.</div></div>
<div class="w-row" style="justify-content:flex-end;gap:8px"><button class="w-btn is-outline">이전</button><button class="w-btn">다음</button></div></div>`)

add('Kbd', '데이터 표시', 228, '단축키 표시, 공통 단축키', ['shadcn/ui Kbd', 'GitHub keyboard shortcuts', 'Linear 단축키'],
`단축키를 글자로 보일 때의 키 모양과, **모든 앱이 같이 쓰는 단축키**.

- 키 모양: 높이 20, 글자 14 medium, 흐린 글자, 1px \`border\` + 아래 2px, 모서리 4. 키 사이 띄어 쓰기(\`⌘ K\`).
- Mac 은 \`⌘ ⌥ ⇧\`, Windows 는 \`Ctrl Alt Shift\` 로 자동으로 바꿔 보인다.
- 메뉴 항목, Tooltip 오른쪽 끝에 흐리게. 버튼 글자 안에는 넣지 않는다.

| 단축키 | 동작 |
|---|---|
| \`⌘ K\` | 명령 창(CommandPalette) |
| \`⌘ B\` | 셸 사이드바 접기, 펴기 |
| \`/\` | 화면의 검색 칸으로 |
| \`Esc\` | 창, 패널, 메뉴 닫기 |
| \`?\` | 단축키 목록 |

- 앱마다 단축키를 더할 때는 위와 겹치지 않게 하고, 글자 하나 단축키는 입력 칸 밖에서만 동작하게 한다.
- 브라우저 단축키(\`⌘ C\` 복사, \`⌘ R\` 새로 고침, \`⌘ F\` 찾기 등)를 화면이 가로채지 않는다. 메뉴에 적는 것도 화면이 직접 하는 동작(\`⌘ P\` 인쇄처럼 화면 인쇄 규칙을 쓰는 것 포함)만.

${refLine(['shadcn/ui Kbd', 'GitHub keyboard shortcuts', 'Linear 단축키'])}`,
`<div class="w-row" style="gap:32px;align-items:flex-start;flex-wrap:wrap"><dl class="w-keys"><dt><kbd class="w-kbd">⌘</kbd><kbd class="w-kbd">K</kbd></dt><dd>명령 창</dd><dt><kbd class="w-kbd">⌘</kbd><kbd class="w-kbd">B</kbd></dt><dd>사이드바 접기, 펴기</dd><dt><kbd class="w-kbd">/</kbd></dt><dd>검색 칸으로</dd><dt><kbd class="w-kbd">Esc</kbd></dt><dd>닫기</dd><dt><kbd class="w-kbd">?</kbd></dt><dd>단축키 목록</dd></dl>
<div class="w-col" style="gap:8px"><div class="w-menu" style="position:static;display:block;width:240px;min-width:0"><button class="w-menu-item">${I('download')}엑셀 내보내기</button><button class="w-menu-item">${I('file')}인쇄<span class="w-menu-kbd"><kbd class="w-kbd">⌘</kbd><kbd class="w-kbd">P</kbd></span></button><button class="w-menu-item">${I('search')}명령 창 열기<span class="w-menu-kbd"><kbd class="w-kbd">⌘</kbd><kbd class="w-kbd">K</kbd></span></button></div><div class="w-label">메뉴 항목 오른쪽 끝에 흐리게</div></div></div>`)

add('CommandPalette', '오버레이', 470, '⌘K 명령 창(메뉴, 사람, 동작 찾기)', ['shadcn/ui Command(cmdk)', 'Linear, Raycast ⌘K', 'GitHub Command palette'],
`\`⌘ K\` 로 어디서나 여는 찾기 창. 메뉴, 화면, 사람, 자주 하는 동작을 이름으로 찾아 바로 간다. 상단바에 따로 검색창을 두지 않고 이 창이 한다.

- 화면 위쪽 가운데(위에서 15%), 폭 560, 흰 카드, \`shadow-md\`. 맨 위 검색 칸(높이 48, 글자 17, 테두리 없음 + 아래 선).
- 결과는 묶음(\`최근\`, \`메뉴\`, \`사람\`, \`동작\`)별 머리(heading-2xs 흐림) + 줄(36, 왼쪽 아이콘, 오른쪽 흐린 경로, 단축키). 묶음마다 5줄까지.
- 칸이 비면 \`최근\` 만. 맞는 것이 없으면 "‘검색어’와 맞는 것이 없습니다" 한 줄.
- ↑ ↓ 로 옮기고 Enter 로 연다(고른 줄은 \`accent\` 바탕). Esc 로 닫는다. 마우스를 올리면 그 줄로.
- 권한이 없는 메뉴, 동작은 결과에 나오지 않는다(Permission).

${refLine(['shadcn/ui Command(cmdk)', 'Linear, Raycast ⌘K', 'GitHub Command palette'])}`,
`<div style="position:relative;height:360px;border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;background:var(--overlay);display:flex;justify-content:center;padding-top:24px">
<div class="w-cmd" role="dialog" aria-label="명령 창" data-w-cmd><div class="w-cmd-input">${I('search')}<input placeholder="메뉴, 사람, 동작" aria-label="찾기" value=""><kbd class="w-kbd">Esc</kbd></div>
<div class="w-cmd-list" role="listbox"><div class="w-cmd-group"><div class="w-cmd-head">메뉴</div><button class="w-cmd-item" aria-selected="true">${I('chart')}경영 현황<small>BM</small></button><button class="w-cmd-item">${I('file')}사업계획<small>BM</small></button><button class="w-cmd-item">${I('globe')}글로벌 비즈니스<small>BM</small></button></div>
<div class="w-cmd-group"><div class="w-cmd-head">사람</div><button class="w-cmd-item"><span class="w-avatar size-sm" data-w-avatar="김민지">김</span>김민지<small>전략실</small></button><button class="w-cmd-item"><span class="w-avatar size-sm" data-w-avatar="이서준">이</span>이서준<small>브랜드 A 팀</small></button></div>
<div class="w-cmd-group"><div class="w-cmd-head">동작</div><button class="w-cmd-item">${I('download')}엑셀 내보내기<small><kbd class="w-kbd">⌘</kbd><kbd class="w-kbd">E</kbd></small></button></div><div class="w-cmd-empty" hidden>맞는 것이 없습니다</div></div></div></div>
<span class="w-label">칸에 글자를 넣으면 바로 거릅니다.</span>`, { gray: false })

add('Print', '데이터 표시', 390, '인쇄, PDF 저장', ['GOV.UK Print styles', 'Atlassian 페이지 인쇄', 'MDN @page'],
`보고서형 화면(사업계획, 월간 보고)을 종이, PDF 로 낼 때. **따로 PDF 를 만들지 않고 브라우저 인쇄(PDF 로 저장)** 를 쓴다. 공용 CSS(\`wyatt.css\`)의 \`@media print\` 가 아래를 해 준다.

- 셸(상단바, 사이드바, 목차, 도구 버튼, 토스트)을 숨기고 본문만. \`w-no-print\` 를 붙인 것도 숨긴다.
- **A4 가로**, 여백 12mm, 바탕 흰색, 색은 그대로(\`print-color-adjust: exact\`, 증감 빨강, 파랑 유지).
- 첫 쪽 머리: 화면 이름, 범위(PageHeader), 데이터 기준 시각(DataStamp), 출력 시각. 쪽 아래 \`3 / 12\`.
- 카드, 표 행, 차트가 쪽 사이에서 잘리지 않게(\`break-inside: avoid\`), 큰 구역(h2)은 새 쪽에서 시작해도 된다.
- 접어 둔 내용(Collapsible)은 펼쳐서 인쇄. 가로로 넘치는 표는 줄여 맞추지 말고 열을 나눠 다음 쪽으로.
- 버튼 이름은 \`인쇄\`(\`⌘ P\`), "PDF 다운로드" 같은 따로 된 버튼을 만들지 않는다.

${refLine(['GOV.UK Print styles', 'Atlassian 페이지 인쇄', 'MDN @page'])}`,
`<div class="w-row" style="gap:24px;align-items:flex-start;flex-wrap:wrap"><div class="w-paper" aria-label="A4 가로 인쇄 견본"><div class="w-paper-head"><b>’27 사업계획</b><span>브랜드 A › 국내, 12. 9.(수) 09:00 기준, 출력 12. 9. 15:40</span></div><div class="w-kpis" style="transform:scale(.7);transform-origin:left top;width:143%;margin-bottom:-24px"><div class="w-kpi"><span class="w-kpi-name">’27년 매출 목표</span><span class="w-kpi-value">1,500<small>억</small></span></div><div class="w-kpi"><span class="w-kpi-name">공헌이익</span><span class="w-kpi-value">780<small>억</small></span></div><div class="w-kpi"><span class="w-kpi-name">영업이익</span><span class="w-kpi-value">75<small>억</small></span></div></div><span class="w-skel" style="height:60px" aria-hidden="true"></span><div class="w-paper-foot">1 / 12</div></div>
<div class="w-col" style="gap:8px;align-items:flex-start"><button class="w-btn is-outline size-sm">${I('file')}인쇄</button><span class="w-label">A4 가로, 셸 숨김, 색 유지, 쪽 번호</span></div></div>`)

add('Slider', '입력', 172, '범위 안 값 끌어 고르기', ['shadcn/ui Slider', 'Radix Slider'],
`가정 계산기처럼 **대략의 값을 끌어 보며** 결과를 볼 때. 정확한 값을 넣는 곳은 Input.

- **늘 숫자 칸과 함께** 둔다(끌면 칸이 바뀌고, 칸에 넣으면 막대가 바뀐다). 막대만 두지 않는다.
- 막대 높이 4(\`muted\`), 채운 쪽 전경색, 손잡이 16(흰 바탕, 전경색 테두리). 키보드 ← → 로 한 칸, Shift 와 함께 10칸.
- 양 끝 아래 최소, 최대 흐린 글자, 단위는 라벨에(\`마케팅비율(%)\`).
- 바뀐 결과는 끄는 동안 바로 보인다(저장은 따로).

${refLine(['shadcn/ui Slider', 'Radix Slider'])}`,
`<div class="w-slider" data-w-slider style="max-width:420px"><span class="w-field-label">마케팅비율(%)</span><div class="w-row" style="gap:16px"><div class="w-col" style="flex:1;gap:4px"><input type="range" min="0" max="50" value="26" aria-label="마케팅비율"><div class="w-slider-ends"><span>0</span><span>50</span></div></div><input class="w-input w-num" value="26" style="width:80px;text-align:right" inputmode="decimal" aria-label="마케팅비율 값"></div><span class="w-label">예상 영업이익 <b class="w-slider-out">75</b>억</span></div>`)


add('EmptyState', '피드백', 314, '빈 상태', ['Atlassian Empty state'],
`보여 줄 것이 없을 때의 자리. 아이콘(흐린 원), 제목(heading-sm), 한 줄 이유, 다음 동작 하나.

- 이유를 구분한다: 아직 없음("등록된 주요전략이 없습니다"), 필터 결과 없음("조건에 맞는 품번이 없습니다" + 필터 지우기), 권한 없음.
- 표, 카드 영역 안에 그린다(페이지 전체를 바꾸지 않는다).
- 일러스트, 이모지를 쓰지 않는다.

${refLine(['Atlassian Empty state'])}`,
`<div class="w-empty"><div class="w-empty-icon">${I('inbox')}</div><h3 class="w-empty-title">이 범위에 등록된 주요전략이 없습니다</h3><p class="w-empty-desc">권역 안 나라(중국, 미국 등)는 권역 화면에서 전략을 봅니다.</p><button class="w-btn is-outline size-sm">중화권 화면으로</button></div>`)

add('Skeleton', '피드백', 328, '로딩 자리', ['shadcn/ui Skeleton', 'WOS 로딩 규칙 2026-11-09'],
`모양을 아는 영역(표, 카드, KPI, 차트)이 불러오는 동안 그 모양대로 그리는 회색 덩어리.

- 데이터를 기다리는 **가장 작은 영역만** 바꾼다. 페이지 머리, 탭, 이미 있는 내용은 그대로.
- 300ms 안에 끝나면 보이지 않고(지연), 보였으면 최소 500ms. 10초가 넘으면 안내 한 줄.
- 필터, 기간을 바꿔 다시 불러올 때는 이전 값을 흐리게 두고 위에 얇은 진행 줄(스켈레톤으로 갈아 끼우지 않는다).
- 틀에 \`role="status"\` \`aria-busy\` + 읽을 글, 덩어리는 \`aria-hidden\`. 움직임 줄이기 설정이면 멈춘다.

${refLine(['shadcn/ui Skeleton', 'WOS 로딩 규칙 2026-11-09'])}`,
`<div class="w-kpis" role="status" aria-busy="true" aria-label="핵심 지표를 불러오고 있습니다">${[1, 2, 3].map(() => `<div class="w-kpi"><span class="w-skel" style="width:60%;height:12px" aria-hidden="true"></span><span class="w-skel" style="width:45%;height:24px;margin-top:6px" aria-hidden="true"></span><span class="w-skel" style="width:70%;height:12px;margin-top:4px" aria-hidden="true"></span></div>`).join('')}</div>
<div class="w-card"><div class="w-progress-line" role="progressbar" aria-label="다시 불러오는 중"><i></i></div><div class="is-refreshing"><div class="w-row" style="justify-content:space-between"><span>브랜드 A 매출</span><span class="w-num">900억</span></div><div class="w-row" style="justify-content:space-between"><span>브랜드 B 매출</span><span class="w-num">450억</span></div></div><span class="w-label">필터를 바꿔 다시 불러오는 중: 이전 값을 흐리게 두고 위에 얇은 줄</span></div>`, { gray: true })

add('Spinner', '피드백', 140, '짧은 로딩', ['shadcn/ui Spinner'],
`모양을 모르는 영역이나 짧은 동작의 기다림. 무엇을 기다리는지 글과 함께.

- 버튼 안: 글자 앞 Spinner + \`disabled\`(글자는 그대로).
- 영역: Spinner + "손익 데이터를 불러오고 있습니다".
- 화면이 직접 회전 아이콘을 돌리지 않는다(이 부품을 쓴다).

${refLine(['shadcn/ui Spinner'])}`,
`<div class="w-row" style="gap:28px"><button class="w-btn" disabled><span class="w-spinner"></span>저장</button><div class="w-loading" role="status"><span class="w-spinner"></span>손익 데이터를 불러오고 있습니다</div></div>`)

/* ───────── 내비게이션 ───────── */
add('PageHeader', '내비게이션', 364, '페이지 머리', ['Atlassian Page header', 'WOS 본문 머리 2026-11-10', 'Wyatt 2026-12-09 설명 줄 없음'],
`본문 맨 위 머리. 제목(heading-lg 26) **한 줄만** 두고, 오른쪽에 화면 도구.

- **제목 아래 설명 글(부가 텍스트)을 두지 않는다**(2026-12-09 결정). 섹션 제목 아래도 같다. 꼭 알려야 할 기준, 주의는 Notice, 단위, 기준일은 카드 제목 옆 흐린 글자나 제목 옆 ⓘ 툴팁으로.
- 상세 화면만 제목 위에 작은 부모 링크(‹ 목록 이름). 대시보드에서 들어온 화면은 "← 어노브 중화권 대시보드" 같은 돌아가기 링크.
- **머리 띠는 흰색**(2026-12-09): 제목 줄(아래에 탭, 가로 목차가 있으면 그 줄까지)은 흰 바탕(\`background\`) + 아래 1px \`border\` 선으로 본문 위에 띠를 이루고, 그 아래 본문은 회색(\`surface-page\`)이다. 글로벌 비즈니스 화면과 같다. 띠는 본문 폭 끝까지(좌우 여백 없이) 깐다.
- 제목 옆 배지는 하나까지(상태, 초안).
- 앱, 메뉴 경로(작은 회색 "BM › 사업계획")는 두지 않는다 — 사이드바가 이미 보인다.

**범위 표시(브레드크럼과 다르다, 2026-12-09)**
- 같은 화면을 브랜드, 권역, 조직처럼 **범위를 바꿔 보는** 화면은 제목 바로 옆에 지금 범위를 적는다: \`경영 현황  어노브 › 앵글로\`.
- 브레드크럼(화면 위치: "BM › 경영 현황")이 아니다. 범위를 바꾸면 **같은 화면에서 숫자만 바뀐다**. 화면 위치는 사이드바가 보이므로 브레드크럼은 PC 에 두지 않는다.
- 모양: 제목과 같은 줄, 글자 body 16, \`muted-foreground\`, 단계 사이 \`›\`, 맨 끝 ChevronDown 16. 마우스를 올리면 \`nav-hover\` 바탕.
- 누르면 범위 고르기(OrgTree, 팝오버 폭 320)가 열린다. 고른 범위는 주소(\`?scope=\`)에 남겨 링크를 보내도 같은 범위로 열린다.
- 전체 범위면 \`전체\` 한 단어. 단계는 3개까지(그 이상은 앞을 \`…\` 로 줄이고 Tooltip 으로 전체).
- 범위를 고르는 화면이 아니면 두지 않는다.
- 오른쪽 도구는 제목 줄 높이에 맞춘다(sm 32).
- 화면마다 h1 을 따로 만들지 않고 이 부품 하나로 그린다.

${refLine(['Atlassian Page header', 'WOS 본문 머리 2026-11-10', 'Wyatt 2026-12-09 설명 줄 없음'])}`,
`<div class="w-page-head"><div><a class="w-back" href="#">${I('chevronLeft')}어노브 중화권 대시보드</a><h1 class="w-page-title">글로벌 비즈니스 <span class="w-badge tone-primary">수집 중</span></h1></div><div class="w-page-actions"><button class="w-btn is-outline size-sm">${I('download')}내보내기</button><button class="w-btn size-sm">${I('plus')}조사 추가</button></div></div>
<div class="w-page-head" style="border-top:1px solid var(--border);padding-top:16px"><div><h1 class="w-page-title">경영 현황 <button class="w-scope" aria-haspopup="dialog" aria-label="범위 바꾸기: 브랜드 A › 앵글로">브랜드 A<span aria-hidden="true">›</span>앵글로${I('chevronDown')}</button></h1></div><div class="w-page-actions"><span class="w-label">← 범위 표시: 누르면 범위 고르기(OrgTree)가 열립니다. 화면 위치 브레드크럼이 아닙니다.</span></div></div>
<div class="w-page-head" style="border-top:1px solid var(--border);padding-top:16px"><div><h1 class="w-page-title">’27년 사업계획 <button class="w-info-btn" aria-label="자료 안내" title="수정 중인 자료라 내용이 바뀔 수 있습니다">${I('info')}</button></h1></div></div>
<div class="w-label">✕ 쓰지 않는 모양: 제목 아래 "수정 중인 자료라 내용이 바뀔 수 있습니다." 같은 설명 줄</div>`)

add('AppShell', '내비게이션', 850, '화면 틀(GNB), 상단바, 사이드바, 프로필, 알림', ['OS 셸(상단바, 사이드바 두 층)', 'shadcn/ui Sidebar, Blocks', 'Atlassian Page layout'],
`모든 앱이 같은 자리에 같은 것을 두는 화면 틀. 앱은 이 틀 안의 본문만 만든다.

| 번호 | 자리 | 규칙 |
|---|---|---|
| ① | 상단바 | 높이 56, 흰 바탕, 아래 1px 선. 왼쪽부터 **셸 사이드바 접기(PanelLeft, 1024 미만은 ☰)**, 로고(홈), 지금 앱 이름 |
| ② | 상단바 오른쪽 도구 | **Side Chat, 조직도, 알림** 순서, 36 아이콘 버튼(아이콘 18, 선 1.5). 앱마다 도구를 더하지 않는다 |
| ③ | 알림 | 종 + CountBadge(겹침). 누르면 아래로 NotificationList(폭 360) |
| ④ | 셸 사이드바 | 폭 256, **흰색**. 앱 메뉴(줄 36, 고른 줄 nav-selected + 굵게) |
| ⑤ | 프로필 | 셸 사이드바 **맨 아래**: Avatar 32 + 이름 + 팀. 누르면 위로 메뉴(개인 설정, 로그아웃) |
| ⑥ | 앱 사이드바 | 필요한 앱만, 폭 220, 흰색(app-sidebar) + 오른쪽 1px 선. 머리 줄 = 앱, 영역 이름 + 오른쪽 끝 접기 버튼, 접으면 52 |
| ⑦ | 본문 | 맨 위 PageHeader(+ 탭, 가로 목차) 줄은 **흰 띠** + 아래 1px 선, 그 아래 내용은 회색(surface-page) 바탕, 안쪽 20 / 24, 카드는 흰색 |
| ⑧ | 목차 | 보고서형 화면만, PageHeader 바로 아래 가로 한 줄(TableOfContents) |

**두지 않는 것**
- **다크 모드, 테마 전환 버튼**: 밝은 화면만 쓴다(OS 2026-10-25 결정, 색, 대비, 차트 색을 한 벌만 관리).
- **브레드크럼(PC)**: 사이드바가 지금 자리를 보이고, 상세 화면은 PageHeader 제목 위 돌아가기 링크(‹ 목록 이름)가 있다. 폭 600 미만에서만 상단바 아래에 "묶음 › 메뉴" 한 줄.
- 상단바의 검색창, 프로필, 설정, 도움말 아이콘(프로필은 사이드바 아래, 그 밖의 도구는 ☰ 서랍).

**폭에 따라**
- 1024 이상: 셸 사이드바 펼침(접으면 아이콘 줄 72).
- 1024 미만: 셸 사이드바를 숨기고 ☰ 로 서랍을 연다. 앱 사이드바는 본문 위 선택 상자(Select, Combobox)로 바뀐다.
- 좁은 화면: 가로 목차가 넘치면 가로로 스크롤한다.

**OS 안에 넣은 앱(iframe, 2026-12-09)**

OS 셸이 이미 그리는 것은 앱이 다시 그리지 않는다. 같은 것이 두 번 보이면(프로필 두 개, 로고 두 개, 메뉴 세 겹) 어느 쪽이 진짜인지 헷갈린다.

| 자리 | OS 안(iframe) | 단독으로 열 때 |
|---|---|---|
| ① 상단바, 로고, ② 도구, ③ 알림 | 그리지 않는다 | 그린다 |
| ④ 셸 사이드바 | 그리지 않는다 | 그린다 |
| ⑤ **프로필, 계정 메뉴, 로그아웃** | **그리지 않는다**. 앱 사이드바 아래에도 두지 않는다(로그인, 로그아웃은 OS 가 한다) | 셸 사이드바 맨 아래 |
| ⑥ 앱 사이드바 | 그린다. 맨 아래는 앱 설정 메뉴(설정 등)까지만 | 그린다 |
| ⑦ 본문, ⑧ 목차 | 그린다 | 그린다 |

- OS 안인지는 \`window.self !== window.top\` 또는 OS 가 붙이는 \`?embed=os\` 로 안다. 둘 중 하나면 위 표의 "OS 안" 모양.
- 사람 정보가 필요한 화면(내 정보, 권한)은 본문 안 화면으로 둔다. 사이드바 아래 이름 줄로 두지 않는다.

${refLine(['OS 셸(상단바, 사이드바 두 층)', 'shadcn/ui Sidebar, Blocks', 'Atlassian Page layout'])}`,
`<div class="w-shell" style="position:relative">
<span class="w-shell-mark" style="left:262px;top:18px">1</span><span class="w-shell-mark" style="right:250px;top:18px">2</span><span class="w-shell-mark" style="right:2px;top:34px">3</span><span class="w-shell-mark" style="left:228px;top:66px">4</span><span class="w-shell-mark" style="left:232px;bottom:28px">5</span><span class="w-shell-mark" style="left:450px;top:112px">6</span><span class="w-shell-mark" style="left:488px;bottom:8px">7</span>
<header class="w-topbar"><button class="w-btn is-ghost is-icon size-sm w-side-toggle is-shell" data-w-collapse="#shell-side-demo" aria-expanded="true" aria-label="사이드바 접기">${I('panelLeft')}</button><span class="w-topbar-brand"><img src="${B.icon}" alt="" style="width:24px;height:24px">Wyatt OS</span><span class="w-topbar-sep"></span><span class="w-topbar-app">BM</span>
<div class="w-topbar-tools"><button class="w-btn is-ghost size-sm">Side Chat</button><button class="w-btn is-ghost is-icon size-sm" aria-label="조직도">${I('list')}</button>
<div class="w-dd" data-w-dd><span class="w-icon-dot"><button class="w-btn is-ghost is-icon size-sm" aria-haspopup="dialog" aria-expanded="false" aria-label="알림 2건">${I('bell')}</button><span class="w-count tone-alert is-overlay">2</span></span>
<div class="w-menu align-end" style="padding:0;min-width:0"><div class="w-notis" style="box-shadow:none;border:0"><div class="w-notis-head">알림 <span class="w-count tone-alert">2</span><button class="w-btn is-link size-sm">모두 읽음</button></div><div class="w-noti"><i class="w-noti-dot"></i><span class="w-noti-title">김도윤 님이 연차를 신청했습니다</span><span class="w-noti-meta">10:42, 휴가 승인</span></div><div class="w-noti"><i class="w-noti-dot"></i><span class="w-noti-title">’27 사업계획 목표가 바뀌었습니다</span><span class="w-noti-meta">어제 18:05, 사업계획</span></div></div></div></div></div></header>
<nav class="w-shell-side" id="shell-side-demo" aria-label="앱 메뉴"><button class="w-nav-item">${I('home', 'w-ico-md')}대시보드</button><button class="w-nav-item is-parent" aria-expanded="true">${I('file', 'w-ico-md')}사업계획</button><div class="w-nav-sub"><button class="w-nav-item" aria-current="page">’27년 사업계획</button><button class="w-nav-item">손익 계산기</button></div><button class="w-nav-item" aria-expanded="false">${I('globe', 'w-ico-md')}글로벌 비즈니스</button><div class="w-nav-sub" hidden><button class="w-nav-item">진출 현황</button></div><button class="w-nav-item">${I('chart', 'w-ico-md')}W-시그널<span class="w-count tone-alert">4</span></button>
<div class="w-shell-foot"><div class="w-dd" data-w-dd><button class="w-profile" aria-haspopup="menu" aria-expanded="false"><span class="w-avatar" data-w-avatar="김민지"></span><span><span class="w-me-name" style="display:block">김민지</span><span class="w-me-sub">인사팀, 매니저</span></span>${I('chevronDown')}</button>
<div class="w-menu align-up" role="menu" style="left:0;right:0"><button class="w-menu-item" role="menuitem">${I('settings')}개인 설정</button><div class="w-menu-sep"></div><button class="w-menu-item" role="menuitem">로그아웃</button></div></div></div></nav>
<aside class="w-shell-app" id="shell-app-demo" aria-label="범위"><div class="w-side-head"><span class="w-side-title">사업계획</span><button class="w-btn is-ghost is-icon size-sm w-side-toggle" data-w-collapse="#shell-app-demo" aria-expanded="true" aria-label="사이드바 접기">${I('panelLeft')}</button></div><div class="w-side-group">범위</div><button class="w-nav-item">Wyatt 전체</button><button class="w-nav-item is-parent" aria-expanded="true">어노브</button><div class="w-nav-sub"><button class="w-nav-item" aria-current="page">국내</button><button class="w-nav-item">중화권</button></div><button class="w-nav-item">닥터포헤어</button></aside>
<main class="w-shell-main"><div class="w-page-head"><div><h1 class="w-page-title">’27년 사업계획</h1></div><div class="w-page-actions"><button class="w-btn is-outline size-sm">${I('download')}내보내기</button></div></div>
<div class="w-tabs" role="tablist"><button class="w-tab" role="tab" aria-selected="true">사업계획</button><button class="w-tab" role="tab" aria-selected="false" tabindex="-1">손익 계산기</button></div>
<div class="w-blocks"><div class="w-kpis"><div class="w-kpi"><span class="w-kpi-name">’27년 매출 목표</span><span class="w-kpi-value">1,500<small>억</small></span><span class="w-kpi-sub">’26년 1,200억</span></div><div class="w-kpi"><span class="w-kpi-name">성장률</span><span class="w-kpi-value"><span class="w-delta is-up">+25</span><small>%</small></span><span class="w-kpi-sub">예시 값</span></div><div class="w-kpi"><span class="w-kpi-name">영업이익률</span><span class="w-kpi-value">6.0<small>%</small></span><span class="w-kpi-sub"><span class="w-delta is-down">−0.4%p</span></span></div></div>
<div class="w-card"><div class="w-card-head"><h3 class="w-card-title">브랜드 구성<small>단위 억원</small></h3></div><span class="w-skel" style="height:120px" aria-hidden="true"></span></div></div></main>
</div>
<ol class="w-legend-list" style="margin-top:12px"><li><b>1</b>상단바 56, 셸 사이드바 접기, 로고(홈), 앱 이름</li><li><b>2</b>Side Chat, 조직도, 알림</li><li><b>3</b>알림 → 알림 목록</li><li><b>4</b>셸 사이드바 256, 흰색</li><li><b>5</b>프로필, 사이드바 맨 아래</li><li><b>6</b>앱 사이드바 220, 회색, 머리 오른쪽 접기</li><li><b>7</b>본문, 흰 머리 띠 + 회색 바탕 + 흰 카드</li></ol>`, { width: 1200 })

const GAP = (n, label = n) => `<div class="w-gap" style="height:${n}px"><span>${label}</span></div>`
add('Spacing', '내비게이션', 640, '자리별 간격', ['Atlassian Spacing', 'Material 3 Layout spacing', 'WOS 본문 머리 A 규칙'],
`간격은 4 단위 숫자(\`space-1\` 4 ~ \`space-10\` 40)를 직접 고르지 않고 **자리 이름**(\`tokens.json\` layout)으로 쓴다. 같은 자리는 어느 앱이든 같은 간격이다.

| 자리 | 토큰 | 값 |
|---|---|---|
| 본문 좌우 | \`page-pad-x-sm\`, \`page-pad-x\`, \`page-pad-x-lg\` | 휴대폰(~767) 16, 노트북(768 ~ 1439) 24, 큰 모니터(1440~) 32 |
| 본문 위 | \`page-pad-top\` | 20 |
| 보고서형 내용 최대 폭 | \`report-max-width\` | 1440, 가운데 정렬(머리 띠 바탕은 끝까지). 대시보드, 표 화면은 최대 폭 없음 |
| 페이지 머리 → 첫 내용 | \`page-head-gap\` | 20 |
| 페이지 머리 → 탭 줄, 가로 목차 | \`page-head-tabs\` | 12 |
| 탭 줄, 가로 목차 → 첫 내용 | \`tabs-gap\` | 20 |
| 섹션 사이(보고서형은 가운데 1px 선) | \`section-gap\` | 40 |
| 섹션 소제목 → 내용 | \`section-title-gap\` | **8** |
| 섹션 소제목 아래 내용 들여쓰기 | \`section-indent\` | 16 |
| 같은 섹션 안 카드, KPI 줄, 표 사이(가로, 세로) | \`block-gap\` | 16 |
| 카드 안쪽 | \`card-pad\` | 20(좁은 카드, 패널 16) |
| 카드 머리 → 내용 | \`card-head-gap\` | 16 |
| 폼 필드 사이, 라벨 → 입력 | \`field-gap\`, \`label-gap\` | 16, 6 |
| 나란한 버튼, 칩 사이, 아이콘 → 글자 | \`inline-gap\`, \`icon-gap\` | 8, 6 |

**원칙**
- 가까울수록 한 묶음이다: 라벨 6 < **소제목 → 내용 8** < 카드 사이 16 < 머리 아래 20 < 섹션 사이 40. 소제목은 자기 내용에 붙고, 앞 섹션과는 멀어야 어느 섹션의 제목인지 바로 읽힌다(2026-12-09).
- 섹션은 간격(40), 소제목, 들여쓰기(16)로 나눈다. 보고서형(가로 목차가 있는 화면)은 섹션 사이 가운데에 1px \`card-border\` 선을 더한다. 바탕색으로 나누지 않는다.
- 카드 사이 간격은 가로, 세로 모두 16. 카드 안쪽(20)보다 작거나 같게 둔다(카드 밖이 안보다 넓으면 카드가 흩어져 보인다).
- 화면 CSS 에 \`margin-top: 16px\` 같은 숫자를 쓰지 않고 \`w-blocks\`, \`w-section\` 같은 틀(또는 토큰)을 쓴다.

${refLine(['Atlassian Spacing', 'Material 3 Layout spacing', 'WOS 본문 머리 A 규칙'])}`,
`<div class="w-spacing-page"><div style="background:var(--background);margin:0 -56px 0 -24px;padding:0 56px 0 24px;border-bottom:1px solid var(--border);border-radius:var(--radius-lg) var(--radius-lg) 0 0"><div style="height:20px"></div>
<div class="w-page-head" style="margin:0"><div><h1 class="w-page-title">’27년 사업계획</h1></div><div class="w-page-actions"><button class="w-btn is-outline size-sm">${I('download')}내보내기</button></div></div>${GAP(12)}
<nav class="w-toc" aria-label="목차" style="border-bottom:0"><a href="#" aria-current="true">0. 요약</a><a href="#">1. 손익</a></nav></div>${GAP(20)}
<h2 class="w-section-title" style="margin:0">0. 요약</h2>${GAP(8)}
<div style="display:grid;grid-template-columns:16px 1fr"><div class="w-gap is-x" style="height:100%"><span>16</span></div><div><div class="w-kpis"><div class="w-kpi"><span class="w-kpi-name">’27년 매출 목표</span><span class="w-kpi-value">1,500<small>억</small></span></div><div class="w-kpi"><span class="w-kpi-name">성장률</span><span class="w-kpi-value"><span class="w-delta is-up">+25</span><small>%</small></span></div><div class="w-kpi"><span class="w-kpi-name">영업이익률</span><span class="w-kpi-value">5.0<small>%</small></span></div></div>${GAP(16)}
<div style="display:grid;grid-template-columns:1fr 16px 1fr"><div class="w-card"><h3 class="w-card-title">브랜드 구성</h3><span class="w-skel" style="height:36px" aria-hidden="true"></span></div><div class="w-gap is-x" style="height:100%"><span>16</span></div><div class="w-card"><h3 class="w-card-title">채널 구성</h3><span class="w-skel" style="height:36px" aria-hidden="true"></span></div></div></div></div>${GAP(20)}<div style="border-top:1px solid var(--card-border)"></div>${GAP(20)}
<h2 class="w-section-title" style="margin:0">1. 손익</h2>${GAP(8)}
<div class="w-card" style="margin-left:16px"><span class="w-skel" style="height:24px" aria-hidden="true"></span></div></div>`)

add('Sidebar', '내비게이션', 464, '셸 사이드바(흰색), 앱 사이드바(회색)', ['shadcn/ui Sidebar', 'WOS 메뉴 밀도 B 안 2026-11-10', 'Wyatt 2026-12-09 사이드바 두 종류'],
`화면 목록을 담는 왼쪽 메뉴. **두 종류**(2026-12-09 결정). 2026-12-10 부터 둘 다 흰색이다(사용자 결정: 회색 바탕을 걷음).

| 종류 | 바탕 | 예 |
|---|---|---|
| 셸 사이드바(큰 사이드바) | 흰색 \`sidebar\` = background | OS 왼쪽 앱, 메뉴 목록 |
| 앱 사이드바 | 흰색 \`app-sidebar\` = surface-page(#ffffff, 12-10), 본문 바탕과 같고 오른쪽 1px 선으로 나눈다 | SCM 메뉴, 글로벌 비즈니스 나라 목록, 사업계획 범위 트리 |

- 둘 다 본문과는 오른쪽 1px 선으로 나눈다. 바탕, 사이드바, 카드가 모두 흰색이라 구분은 1px 선으로만 한다.
- 줄 36, 안쪽 12, 아이콘 18, 아이콘-글자 12 → 글자 시작 42.
- 고른 줄은 \`nav-selected\`(전경색 7%) 바탕 + 굵게, hover 는 \`nav-hover\`(4%). 흰색, 회색 바탕 어디서나 한 단계 진하게 보인다. 초록을 쓰지 않는다.
- 트리는 가장 깊은 고른 항목만 바탕, 그 위 부모는 굵게만. 하위 항목은 30 들여 부모 글자 선에 맞추고 왼쪽 1px 안내선.
- 머리 줄(2026-12-10): 높이 40, 영역 이름 16/24 굵게(653) 진한 글자, 오른쪽 끝 접기 버튼, 머리 줄 아래 첫 항목까지 8. 앱마다 글자 크기를 바꾸지 않는다(사업계획 범위, 경영 현황 범위, 글로벌 비즈니스 모두 같음).
- 묶음 머리 14 굵게 흐림. 개수는 줄 끝 CountBadge.
- **OS 안에 넣은(iframe) 앱은 자기 셸 사이드바를 숨긴다**. 앱 사이드바(나라 목록 등)만 남겨 메뉴가 세 겹이 되지 않게 한다.

**폭(모든 앱 고정, 2026-12-09)**

| 사이드바 | 펼침 | 접음 | 토큰 |
|---|---|---|---|
| 셸 사이드바(흰색) | 256 | 72(아이콘 줄) | \`sidebar-width\`, \`sidebar-collapsed\` |
| 앱 사이드바(회색) | 220 | 52 | \`app-sidebar-width\`, \`app-sidebar-collapsed\` |

- 앱, 화면마다 폭을 바꾸지 않는다. 끌어서 폭 바꾸기(리사이즈 손잡이)도 두지 않는다.
- 메뉴 이름이 길면 한 줄 말줄임 + Tooltip(폭을 늘리지 않는다). 메뉴 이름은 한글 10자 안팎으로 짓는다.
- 상단바 높이 56(\`topbar-height\`)도 같은 방식으로 고정. 목차는 본문 위 가로 줄이라 폭 토큰이 없다.

**펼침 화살표(2026-12-09 통일)**
- 하위 메뉴가 있는 줄은 **항상 오른쪽 끝에 화살표**(lucide \`ChevronRight\` 16, 흐린 회색)를 둔다. 접힘 → 오른쪽, 펼침 → 아래(90° 회전). 셸 사이드바, 앱 사이드바 모두 같다.
- 하위 메뉴가 없는 줄에는 화살표를 두지 않는다. 화살표가 곧 "누르면 펼친다"는 표시다.
- 화살표는 부품이 그린다(\`aria-expanded\` 가 있는 줄). 화면이 ▸, ▾ 글자나 다른 아이콘을 넣지 않는다. 개수 배지가 있으면 배지 → 화살표 순서.
- 줄 전체가 펼침 단추다(화살표만 누르는 게 아님). 하위 메뉴 중 지금 화면이 있으면 처음부터 펼쳐 둔다.
- 본문 안의 트리(OrgTree, 범위 트리처럼 깊이가 3단 이상)는 화살표를 **왼쪽**에 둔다. 깊이마다 들여쓰기가 달라 오른쪽 끝에 두면 어느 줄의 화살표인지 흐려지기 때문이다.
**접기 버튼(2026-12-09)**
- 아이콘은 lucide \`PanelLeft\` 하나(18, 고스트 아이콘 버튼 32). 이름은 "사이드바 접기" / "사이드바 펼치기", \`aria-expanded\`, \`aria-controls\`. « », ☰, 화살표로 접기를 나타내지 않는다.
- **셸 사이드바**: 상단바 맨 앞(로고 왼쪽). 단축키 ⌘B(Windows Ctrl+B). 접으면 아이콘 줄 72. 폭 1024 미만에서는 같은 자리가 ☰(\`Menu\`)로 바뀌어 서랍을 연다.
- **앱 사이드바**: 사이드바 머리 줄(앱, 영역 이름) **오른쪽 끝**. 접으면 폭 52 줄로 줄고, 버튼은 **같은 높이, 같은 자리**에 남는다(버튼이 옮겨 다니지 않게). 본문 머리에 펼치기 버튼을 따로 두지 않는다.
- 접고 편 상태는 사람마다 기억한다(브라우저 저장). OS 안에 넣은 앱도 앱 사이드바 버튼 규칙을 그대로 쓴다.
- **보고서형 화면**(가로 목차가 있는 화면: 경영 현황, 사업계획)은 넓게 읽도록 **앱 사이드바를 접은 채로 연다**. 사람이 펼치면 그 상태를 기억한다. 셸 사이드바는 그대로 둔다.

${refLine(['shadcn/ui Sidebar', 'WOS 메뉴 밀도 B 안 2026-11-10', 'Wyatt 2026-12-09 사이드바 두 종류'])}`,
`<div style="padding:12px 16px 8px">${ref("shadcn/ui Sidebar","WOS 메뉴 밀도 B 안 2026-11-10","Wyatt 2026-12-09 사이드바 두 종류").replace(/^/,"")}</div><div style="display:flex;height:400px;border-top:1px solid var(--border)"><div class="w-side" style="width:200px"><div class="w-side-head">${I('chart', 'w-ico-md')}BM</div>
<button class="w-nav-item">${I('home', 'w-ico-md')}대시보드</button>
<button class="w-nav-item is-parent" aria-expanded="true">${I('file', 'w-ico-md')}사업계획</button>
<div class="w-nav-sub"><button class="w-nav-item" aria-current="page">’27년 사업계획</button><button class="w-nav-item">손익 계산기</button></div>
<button class="w-nav-item">${I('globe', 'w-ico-md')}글로벌 비즈니스</button>
<div class="w-side-group">설정</div>
<button class="w-nav-item">${I('bell', 'w-ico-md')}알림<span class="w-count tone-alert">4</span></button>
<button class="w-nav-item">${I('settings', 'w-ico-md')}설정</button><div style="margin-top:auto" class="w-label">셸 사이드바, 흰색</div></div>
<div class="w-side is-app" id="side-app-demo" style="width:180px"><div class="w-side-head"><span class="w-side-title">${I('globe', 'w-ico-md')}사업계획</span><button class="w-btn is-ghost is-icon size-sm w-side-toggle" data-w-collapse="#side-app-demo" aria-expanded="true" aria-label="사이드바 접기">${I('panelLeft')}</button></div><div class="w-side-group">범위</div><button class="w-nav-item">Wyatt 전체</button><button class="w-nav-item is-parent" aria-expanded="true">어노브</button><div class="w-nav-sub"><button class="w-nav-item" aria-current="page">국내</button><button class="w-nav-item">중화권</button><button class="w-nav-item">앵글로</button></div><button class="w-nav-item">닥터포헤어</button><div style="margin-top:auto" class="w-label">앱 사이드바, 회색</div></div>
<div style="flex:1;background:var(--surface-page)"><div style="background:var(--background);border-bottom:1px solid var(--border);padding:20px 24px"><h1 class="w-page-title">’27년 사업계획</h1></div><div style="padding:20px 24px"><div class="w-card"><span class="w-label">머리 띠는 흰색, 본문 바탕 = 앱 사이드바와 같은 회색, 카드는 흰색</span></div></div></div></div>`, { stage: false })

const sections = [['s1', '0. 요약'], ['s2', '1. 매출 목표'], ['s3', '2. 주요 전략'], ['s4', '3. 마케팅 비용'], ['s5', '4. 손익'], ['s6', '5. 손익 계산기']]
const skelCard = (n) => Array.from({ length: n }, () => '<div class="w-card" style="margin-bottom:12px"><span class="w-skel" style="height:12px;width:60%" aria-hidden="true"></span><span class="w-skel" style="height:48px" aria-hidden="true"></span></div>').join('')
const tocBody = {
  s1: `<div class="w-kpis"><div class="w-kpi"><span class="w-kpi-name">’27년 매출 목표</span><span class="w-kpi-value">1,500<small>억</small></span><span class="w-kpi-sub">’26년 1,200억</span></div><div class="w-kpi"><span class="w-kpi-name">’27년 공헌이익</span><span class="w-kpi-value">780<small>억</small></span><span class="w-kpi-sub">공헌이익률 52.0%</span></div><div class="w-kpi"><span class="w-kpi-name">’27년 영업이익</span><span class="w-kpi-value">75<small>억</small></span><span class="w-kpi-sub">’26년 84억 <span class="w-delta is-down">−9억</span></span></div></div>`,
  s2: `<div class="w-table-wrap"><table class="w-table"><thead><tr><th>브랜드</th><th class="is-num">’26년(E)</th><th class="is-num">’27년(T)</th></tr></thead><tbody><tr><td>브랜드 A</td><td class="is-num">700</td><td class="is-num">880</td></tr><tr><td>브랜드 B</td><td class="is-num">340</td><td class="is-num">420</td></tr><tr><td>브랜드 C</td><td class="is-num">160</td><td class="is-num">200</td></tr></tbody></table></div>`,
  s3: skelCard(2), s4: skelCard(2), s5: skelCard(2),
  s6: `<div class="w-notice">${I('info')}<div><div class="w-notice-title">가정으로 따져 보는 계산기</div><div class="w-muted">여기서 바꾼 값은 위 계획 숫자를 바꾸지 않습니다.</div></div></div><div class="w-card" style="margin-top:12px"><div class="w-row" style="gap:16px;align-items:flex-end;flex-wrap:wrap"><label class="w-field"><span class="w-field-label">매출(억원)</span><input class="w-input w-num" value="1,500" style="width:140px;text-align:right" inputmode="decimal"></label><label class="w-field"><span class="w-field-label">마케팅비율(%)</span><input class="w-input w-num" value="26" style="width:120px;text-align:right" inputmode="decimal"></label><div class="w-kpi" style="margin-left:auto"><span class="w-kpi-name">예상 영업이익</span><span class="w-kpi-value">75<small>억</small></span></div></div></div>`,
}
add('TableOfContents', '내비게이션', 620, '한 페이지 + 본문 위 가로 목차(탭 대신)', ['W-BMS 경영 현황(2026-12)', 'Stripe Docs 구역 목차', 'Atlassian Page layout'],
`한 페이지 안의 구역으로 옮겨 가는 목차. **보고서형 화면**(큰 구역 3개 이상, 세로로 길게 읽는 화면)에만 둔다. 대시보드형에는 두지 않는다.

**탭으로 나눌지, 한 페이지에 이어 둘지(2026-12-09 결정)**

| 경우 | 모양 | 예 |
|---|---|---|
| 한 문서의 이어지는 부분(위에서 아래로 읽는다) | **한 페이지 + 본문 위 가로 목차** | 경영 현황(요약, 매출, 손익, SCM), 사업계획(요약, 매출, 전략, 비용, 손익, 손익 계산기) |
| 서로 따로 쓰는 하위 화면(목록이 다르다) | Tabs | 목록 / 승인 대기 / 완료, 구성원 / 조직 |
| 같은 데이터를 다르게 보기 | SegmentedControl | 월별 / 분기별, 금액 / 비중 |

- 문서 안의 도구(손익 계산기 같은 "가정해 보는" 계산)는 **맨 끝 구역**에 두고 목차에도 넣는다. 구역 첫머리에 Notice 로 "여기서 바꾼 값은 위 계획 숫자를 바꾸지 않습니다" 를 적고, 계산기 입력이 위 구역 숫자를 바꾸지 않게 한다.
- 구역 제목은 **번호 + 이름**(\`0. 요약\`, \`1. 회사 매출 트렌드\`, \`2. 손익\`). 목차 글자와 구역 제목이 똑같다.

**목차 모양(2026-12-09, W-BMS 경영 현황과 같게)**
- **자리**: PageHeader **바로 아래 가로 한 줄**. 머리(제목 + 목차)가 함께 화면 위에 붙어 스크롤을 따라온다(sticky, 바탕 \`surface-page\`). 오른쪽 열, 화면 세로 가운데, 왼쪽 메뉴 아래에는 두지 않는다.
- **모양**: 밑줄 탭과 같다. 높이 40, 글자 16 medium, 흐린 글자, 아래 1px \`border\`. 지금 읽는 구역은 전경색 글자 + 아래 **2px 진한 세이지 선**(\`primary-strong\`).
- **선 두께**: Tabs 와 같다. 고른 표시 2px 가 1px 구분선을 덮어 바닥이 같다(쌓아 그리지 않는다). 목차는 가로로 스크롤하는 줄이라 구분선을 \`border-bottom\` 으로 그리면 고른 표시가 잘려 1px 만 남는다: 안쪽 그림자로 그린다. 머리(\`w-doc-head\`)가 아래 선을 그리면 목차를 그 선 위로 1px 내려 앉혀 선 하나만 보이게 한다.
- **오른쪽 끝**(\`w-toc-tools\`): 화면 전체에 걸리는 기간, 기준 도구(SegmentedControl, 날짜, 변경 알림)를 목차와 같은 줄에 둔다. 구역 하나에만 걸리는 도구는 그 구역 안에.
- **구역 나누기(2026-12-09)**: 구역끼리는 확실히 떨어져 보이고, 제목과 본문은 붙어 보이게 한다.
  - 구역 사이: 1px \`card-border\` 선 + 위아래 40. 구역 제목은 heading-lg(26).
  - 제목 → 본문 간격은 8(최소). 제목 아래 내용(카드, 표, 글)은 **왼쪽으로 16 들여 쓴다**. 제목이 들여 쓴 본문보다 왼쪽에 나와 구역의 시작이 보인다.
  - 구역 안 탭(관리손익 / 결산손익 같은)은 그 구역 안의 Tabs 로 따로.
- **동작**: 스크롤하면 지금 구역을 표시(스크롤 스파이), 누르면 머리 바로 아래로 부드럽게 이동하고 주소에 \`#구역\` 을 남긴다. 동작 줄이기면 바로 이동.
- **좁은 화면**: 목차가 넘치면 가로로 스크롤(스크롤 막대 숨김)하고, 지금 구역이 늘 보이게 옮긴다. 다른 버튼으로 바꾸지 않는다.
- 탭과 같은 모양이므로 **한 화면에 목차와 페이지 탭을 같이 두지 않는다**.

${refLine(['W-BMS 경영 현황(2026-12)', 'Stripe Docs 구역 목차', 'Atlassian Page layout'])}`,
`<div data-w-scroll style="height:540px;overflow:auto;border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--surface-page);padding:0 24px 20px">
<div class="w-doc-head"><div class="w-page-head"><h1 class="w-page-title">’27 사업계획</h1></div>
<nav class="w-toc" data-w-toc aria-label="이 페이지 목차">${sections.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}<div class="w-toc-tools"><div class="w-seg" data-w-single role="group" aria-label="기준"><button aria-pressed="true">연간</button><button aria-pressed="false">분기</button></div></div></nav></div>
<div class="w-doc">${sections.map(([id, t]) => `<section id="${id}"><h2>${t}</h2>${tocBody[id]}</section>`).join('')}</div></div>
<span class="w-label">탭 없이 한 페이지. 스크롤하거나 목차를 누르면 이동하고, 지금 구역에 밑줄이 갑니다. 예시 값은 지어낸 값입니다.</span>`, { gray: false })

add('Pagination', '내비게이션', 150, '쪽 이동', ['shadcn/ui Pagination'],
`긴 목록을 쪽으로 나눌 때 표 아래 오른쪽. 앞, 뒤 버튼 + 쪽 번호 + 총 개수.

- 50행 이하이면 쪽을 나누지 않는다. 계속 읽는 목록(알림, 기록)은 "더 보기"나 무한 스크롤.
- 현재 쪽은 테두리 + 굵게. 쪽이 많으면 \`…\` 로 줄인다.
- 왼쪽에 "1–20 / 248건".

${refLine(['shadcn/ui Pagination'])}`,
`<div class="w-row" style="justify-content:space-between;max-width:560px"><span class="w-label w-num">1–20 / 248건</span><nav class="w-pager" aria-label="쪽"><button class="w-page" disabled>${I('chevronLeft')}이전</button><button class="w-page" aria-current="page">1</button><button class="w-page">2</button><button class="w-page">3</button><span class="w-label">…</span><button class="w-page">13</button><button class="w-page">다음${I('chevronRight')}</button></nav></div>`)


/* ───────── 브랜드 ───────── */
add('Logo', '브랜드', 560, '앱 로고 규칙', ['Wyatt HR, RA 로고(2026-11)', 'Wyatt 2026-12-09 로고 통일'],
`앱마다 로고를 새로 그리지 않는다. **wyatt 워드마크 + 앱 이름** 잠금(lockup)과 **W 앱 아이콘** 두 가지를 모든 앱이 같은 규칙으로 쓴다(HR, RA 가 이미 이 규칙이다).

### 잠금(가로 로고) — 기본은 위 첨자형
- 왼쪽 \`wyatt\` 워드마크는 원본 파일 그대로, 검정(#000). 다시 그리거나 글꼴로 흉내 내지 않는다.
- 앱 이름은 워드마크 **오른쪽 위**(첨자 자리)에 **영문 대문자 약어**로: HR, RA, SCM, BM, OS.
- 앱 이름 글자 높이 = 로고 높이의 약 **27%**, 윗선은 워드마크 \`tt\` 꼭대기에 맞추고, 워드마크와 사이 간격은 로고 높이의 약 **12%**.
- 앱 이름 색은 회색 **#A8A8A8** 하나. 초록, 다른 색을 쓰지 않는다.
- 같은 줄형(앱 이름을 워드마크와 같은 크기, 같은 검정으로 붙인 \`wyatt RA\`)은 첨자형이 들어가지 않는 좁은 곳에만.

### 앱 아이콘(파비콘, 홈 화면)
- 512 × 512 검정 둥근 사각형(모서리 112, 약 22%) 안에 흰 **W** 마크. 모든 앱이 같은 아이콘을 쓰고, 앱 구분은 잠금 로고와 탭 제목으로 한다.
- 크기: 파비콘 32, 16, 홈 화면 180(apple-touch-icon), 사이드바 머리 24.

### 바탕, 크기
- 흰 바탕엔 검정 워드마크, 어두운 바탕엔 흰 워드마크(\`logo-dark\`) — 회색 앱 이름은 그대로.
- 둘레 여백은 로고 높이의 50% 이상. 가장 작게는 높이 16px(화면), 6mm(인쇄).
- 늘이기, 기울이기, 그림자, 그라데이션, 외곽선, 색 바꾸기를 하지 않는다.

### OS 제품 마크
- 초록 그라데이션 W(\`wyatt-os-mark.png\`)는 **OS 앱 하나만의 제품 마크**다(로그인, 상단 왼쪽). 다른 앱의 로고나 아이콘으로 쓰지 않는다.

${refLine(['Wyatt HR, RA 로고(2026-11)', 'Wyatt 2026-12-09 로고 통일'])}`,
`<div class="w-col" style="gap:20px">
<div class="w-row" style="gap:40px;align-items:flex-end"><div class="w-col"><img src="${B.hr}" alt="wyatt HR" style="height:48px"><span class="w-label">기본, 위 첨자형(wyatt HR)</span></div><div class="w-col"><img src="${B.ra2}" alt="wyatt RA" style="height:48px"><span class="w-label">기본, 위 첨자형(wyatt RA)</span></div><div class="w-col"><img src="${B.ra}" alt="wyatt RA 같은 줄형" style="height:32px"><span class="w-label">좁은 곳, 같은 줄형</span></div></div>
<div class="w-row" style="gap:40px;align-items:flex-end"><div class="w-col"><div class="w-row" style="gap:12px;align-items:flex-end"><img src="${B.icon}" alt="W 앱 아이콘" style="width:96px;height:96px"><img src="${B.icon}" alt="" style="width:32px;height:32px"><img src="${B.icon}" alt="" style="width:16px;height:16px"></div><span class="w-label">앱 아이콘, 모든 앱 같음(96, 32, 16)</span></div>
<div class="w-col"><img src="${B.os}" alt="OS 제품 마크" style="width:72px;height:72px"><span class="w-label">OS 제품 마크, OS 전용</span></div>
<div class="w-col"><svg viewBox="0 0 340 100" class="w-chart" role="img" aria-label="잠금 비율 도해" style="width:340px"><rect x="0" y="24" width="200" height="64" fill="var(--muted)" rx="4"/><text x="100" y="62" text-anchor="middle" style="fill:var(--foreground)">wyatt 워드마크</text><rect x="224" y="24" width="56" height="18" fill="#a8a8a8" rx="2"/><line x1="200" x2="224" y1="14" y2="14" stroke="var(--foreground)"/><text x="212" y="10" text-anchor="middle">12%</text><line x1="292" x2="292" y1="24" y2="42" stroke="var(--foreground)"/><text x="298" y="38">27%</text><line x1="150" x2="300" y1="24" y2="24" stroke="var(--foreground)" stroke-dasharray="3 3"/></svg><span class="w-label">앱 이름: 높이 27%, 간격 12%, 윗선 맞춤, #A8A8A8</span></div></div>
</div>`)

add('AppHeader', '내비게이션', 202, '앱 상단바', ['shadcn/ui Blocks, Dashboard', 'HR Header', 'WOS 셸 상단바'],
`앱 맨 위 한 줄(높이 56, 흰 바탕, 아래 1px 선). 왼쪽 로고(잠금 로고 높이 22), 오른쪽 도구(검색, 알림, 내 정보).

- 지금 화면 이름은 상단바에 다시 쓰지 않는다(PageHeader 가 쓴다).
- 오른쪽 도구 순서: 검색 → 알림(CountBadge 겹침) → 내 계정(Avatar 32). 아이콘 버튼은 ghost 32 + 툴팁.
- 휴대폰에서는 사이드바 대신 왼쪽 ☰ 버튼과 가로 스크롤 탭.
- OS 안에 넣은(iframe) 앱은 자기 상단바를 숨긴다(OS 셸이 그린다).

${refLine(['shadcn/ui Blocks, Dashboard', 'HR Header', 'WOS 셸 상단바'])}`,
`<div style="border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;max-width:880px"><div class="w-topbar"><span class="w-topbar-brand"><img src="${B.hr}" alt="wyatt HR"></span>
<div class="w-topbar-tools"><span class="w-search size-sm">${I('search')}<input class="w-input" type="search" placeholder="사람, 메뉴 찾기" aria-label="검색"></span>
<span class="w-icon-dot"><button class="w-btn is-ghost is-icon size-sm" aria-label="알림 3건">${I('bell')}</button><span class="w-count tone-alert is-overlay">3</span></span>
<span class="w-avatar" aria-label="김민지">김</span></div></div>
<div style="height:64px;background:var(--surface-page)"></div></div>`)

add('NotificationList', '내비게이션', 380, '알림 목록', ['Atlassian Notifications', 'HR Notifications'],
`상단바 알림을 누르면 열리는 목록(폭 360, 메뉴 상자와 같은 모양). 안 읽은 알림은 앞에 **빨간 점**(6px) + 제목 medium.

- 한 줄: 무엇이 일어났는지(“김도윤 님이 휴가를 신청했습니다”) + 아래 흐린 14px(언제, 어디서).
- 새것이 위. 읽으면 점이 사라지고 글자가 보통 굵기로.
- 머리 오른쪽 “모두 읽음”(link 버튼). 개수는 상단바 CountBadge 에만.
- 누르면 그 일이 있는 화면으로 간다. 오래된 것은 “이전 알림” 구분선 아래.
- 없으면 EmptyState(“새 알림이 없습니다”).

${refLine(['Atlassian Notifications', 'HR Notifications'])}`,
`<div class="w-notis"><div class="w-notis-head">알림 <span class="w-count tone-alert">2</span><button class="w-btn is-link size-sm">모두 읽음</button></div>
<div class="w-noti"><i class="w-noti-dot"></i><span class="w-noti-title">김도윤 님이 연차를 신청했습니다</span><span class="w-noti-meta">12월 9일 10:42, 휴가 승인</span></div>
<div class="w-noti"><i class="w-noti-dot"></i><span class="w-noti-title">’27 사업계획 어노브 국내 목표가 바뀌었습니다</span><span class="w-noti-meta">12월 8일 18:05, 사업계획</span></div>
<div class="w-noti is-read"><i class="w-noti-dot"></i><span class="w-noti-title">11월 근태 마감이 끝났습니다</span><span class="w-noti-meta">12월 1일 09:00, 근태</span></div></div>`)

add('OrgTree', '내비게이션', 380, '조직도, 범위 트리', ['Atlassian Tree', 'HR OrgChart', 'WOS 사업계획 범위 트리'],
`위아래 관계가 있는 목록(조직도, 사업계획 범위, 카테고리). 줄 36, 왼쪽 ▾ 로 접고 펼친다.

- 한 단계 들어갈 때 27 들여 쓰고 왼쪽에 1px 안내선. 하위가 없는 줄은 화살표 자리를 비워 글자 선을 맞춘다.
- 고른 줄은 \`nav-selected\` 바탕 + 굵게(사이드바와 같음). 초록, 진한 바탕을 쓰지 않는다.
- 오른쪽 흐린 14px 에 인원, 개수.
- 처음에는 두 단계까지만 펼친다. 찾을 게 많으면 위에 Combobox 나 검색칸.
- ← → 로 접고 펴고, ↑ ↓ 로 옮긴다.

${refLine(['Atlassian Tree', 'HR OrgChart', 'WOS 사업계획 범위 트리'])}`,
`<ul class="w-tree" data-w-tree role="tree" style="max-width:360px">
<li aria-expanded="true"><div class="w-tree-row"><button class="w-tree-toggle" aria-label="접기">${I('chevronDown')}</button>Wyatt<span class="w-tree-count">120명</span></div>
<ul><li aria-expanded="true"><div class="w-tree-row"><button class="w-tree-toggle" aria-label="접기">${I('chevronDown')}</button>경영지원본부<span class="w-tree-count">30명</span></div>
<ul><li><div class="w-tree-row" aria-current="true"><span class="w-tree-spacer"></span>인사팀<span class="w-tree-count">6명</span></div></li><li><div class="w-tree-row"><span class="w-tree-spacer"></span>재무팀<span class="w-tree-count">9명</span></div></li></ul></li>
<li aria-expanded="false"><div class="w-tree-row"><button class="w-tree-toggle" aria-label="펼치기">${I('chevronDown')}</button>브랜드본부<span class="w-tree-count">60명</span></div>
<ul><li><div class="w-tree-row"><span class="w-tree-spacer"></span>어노브</div></li><li><div class="w-tree-row"><span class="w-tree-spacer"></span>닥터포헤어</div></li></ul></li>
<li><div class="w-tree-row"><span class="w-tree-spacer"></span>글로벌사업팀<span class="w-tree-count">15명</span></div></li></ul></li></ul>`)

/* ───────── 쓰기 ───────── */
fs.mkdirSync(OUT, { recursive: true })
for (const c of C) {
  const dir = path.join(OUT, c.name)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'README.md'), `# ${c.name}\n\n${c.readme}\n`)
  fs.writeFileSync(path.join(dir, 'preview.html'), preview(c.group, c.height, c.subtitle, c.refs, c.body, c.opt || {}))
}
console.log(C.length, 'components:', C.map((c) => c.name).join(', '))
