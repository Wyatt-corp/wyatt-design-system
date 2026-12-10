import json,re,base64,os,html
import os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
os.chdir(ROOT)
P='design-system/'
t=json.load(open(P+'tokens.json'))
def cv(v):
    v=v if isinstance(v,str) else list(v.values())[0]
    m=re.fullmatch(r'\{(.+)\}',v); return f'var(--{m.group(1)})' if m else v
css=[':root{']
for x in t['color']['tokens']: css.append(f'--{x["name"]}:{cv(x["value"])};')
for fam,v in t.items():
    if fam in('color','type','name','version','meta') or not isinstance(v,dict) or 'tokens' not in v: continue
    for x in v['tokens']: css.append(f'--{x["name"]}:{cv(x["value"])};')
for k,v in t['type']['families'].items(): css.append(f'--font-{k}:{v};')
css.append('}')
font=base64.b64encode(open(P+'fonts/pretendard-variable.woff2','rb').read()).decode()
css.insert(0,f'@font-face{{font-family:"Pretendard Variable";src:url(data:font/woff2;base64,{font}) format("woff2");font-weight:45 920;font-display:swap}}')
tokcss='\n'.join(css)
bcss=open(P+'components/bundle.css').read()
bjs=open(P+'components/bundle.js').read()
order=json.loads(re.search(r'@ds-bundle: (\{.*?\}) \*/',bjs).group(1))['components']
# Logo 미리보기는 Design System 아티팩트의 업로드 주소(/_blob/<id>)를 쓴다. 한 장짜리 쇼케이스에는 파일을 data URI 로 넣는다.
LOGO_BLOBS={'1ab13aa3d22d6cdbdf67aad9a246fc6c':('wyatt-hr.svg','image/svg+xml'),'3e9e79073bc3cc5b2a8923e014383dbf':('wyatt-ra-secondary.svg','image/svg+xml'),'79d71172ed1fe880ef70ef34a7bbc969':('wyatt-ra.svg','image/svg+xml'),'459c577dbc36b9b32b698bdf01e7233e':('wyatt-app-icon.svg','image/svg+xml'),'a26903c97d1ef11af01deabc40c146a2':('wyatt-os-mark.png','image/png')}
BLOBS={k:'data:%s;base64,%s'%(t,base64.b64encode(open(P+'assets/Logos/'+f,'rb').read()).decode()) for k,(f,t) in LOGO_BLOBS.items()}

def md2html(md):
    import re as _re
    def inline(t):
        t=html.escape(t,quote=False)
        t=_re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',t); t=_re.sub(r'`([^`]+)`',r'<code>\1</code>',t); return t
    out=[]; lines=md.split('\n'); i=0
    while i<len(lines):
        l=lines[i]
        if l.startswith('# '): i+=1; continue
        if l.startswith('## '): out.append(f'<h3 class="sc-h3">{inline(l[3:])}</h3>'); i+=1; continue
        if l.startswith('|'):
            tb=[]
            while i<len(lines) and lines[i].startswith('|'): tb.append(lines[i]); i+=1
            cells=lambda x:[c.strip() for c in x.strip('|').split('|')]
            h=cells(tb[0]); body=tb[2:]
            out.append('<div class="w-table-wrap" style="margin-bottom:8px"><table class="w-table"><thead><tr>'+''.join(f'<th>{inline(c)}</th>' for c in h)+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{inline(c)}</td>' for c in cells(rw))+'</tr>' for rw in body)+'</tbody></table></div>'); continue
        if l.startswith('- '):
            it=[]
            while i<len(lines) and lines[i].startswith('- '): it.append(lines[i][2:]); i+=1
            out.append('<ul class="sc-ul">'+''.join(f'<li>{inline(x)}</li>' for x in it)+'</ul>'); continue
        if l.strip(): out.append(f'<p class="sc-p">{inline(l)}</p>')
        i+=1
    return ''.join(out)
comps=[]
for c in order:
    n=c['name']; f=P+f'components/{n}/preview.html'
    if not os.path.exists(f): continue
    s=open(f).read()
    head=s.split('\n',1)[0]; g=re.search(r'group="([^"]*)"',head).group(1); sub=re.search(r'subtitle="([^"]*)"',head).group(1)
    body=re.search(r'<div id="root"([^>]*)>(.*)</div>\s*<script>Wyatt\.init',s,re.S)
    attrs,inner=body.group(1),body.group(2)
    ids=set(re.findall(r'\bid="([^"]+)"',inner))
    for i in ids:
        inner=re.sub(rf'(id|aria-controls|aria-labelledby)="{re.escape(i)}"',rf'\1="{n}-{i}"',inner)
        inner=inner.replace(f'"#{i}"',f'"#{n}-{i}"')
    rd=open(P+f'components/{n}/README.md').read().split('\n')
    first=next(l for l in rd[1:] if l.strip())
    first=re.sub(r'\*\*|`','',first)
    for k,v in BLOBS.items(): inner=inner.replace('/_blob/'+k,v)
    comps.append(dict(n=n,g=g,sub=sub,attrs=attrs,inner=inner,first=first))
groups=[]
for c in comps:
    if c['g'] not in groups: groups.append(c['g'])
def sw(x):
    return f'<div class="sc-sw"><i style="background:var(--{x["name"]})"></i><b>{x["name"]}</b><span>{html.escape(("= "+x["value"][1:-1]) if isinstance(x["value"],str) and x["value"].startswith("{") else (x["value"] if isinstance(x["value"],str) else ""))}</span></div>'
cols=t['color']['tokens']
def pick(pred): return ''.join(sw(x) for x in cols if pred(x['name']))
colorsec=f'''
<h3 class="sc-h3">바탕, 글자, 선</h3><div class="sc-sws">{pick(lambda n:n in('background','surface-page','sidebar','foreground','secondary-foreground','muted','muted-foreground','accent','border','input','ring','nav-selected','nav-hover','app-sidebar'))}</div>
<h3 class="sc-h3">초록(세이지 하나)</h3><div class="sc-sws">{pick(lambda n:n.startswith('primary'))}</div>
<h3 class="sc-h3">포인트 초록(배지, 체크박스, 라디오, 스위치, 정상 상태)</h3><div class="sc-sws">{pick(lambda n:n.startswith('success'))}</div>
<h3 class="sc-h3">상태</h3><div class="sc-sws">{pick(lambda n:n.split('-')[0] in('warning','destructive'))}</div>
<h3 class="sc-h3">증감, 늘면 파랑, 줄면 빨강</h3><div class="sc-sws">{pick(lambda n:n.split('-')[0] in('up','down','flat'))}</div>
<h3 class="sc-h3">차트</h3><div class="sc-sws">{pick(lambda n:n.startswith('chart'))}</div>
<h3 class="sc-h3">브랜드 구분색(차트 전용)</h3><div class="sc-sws">{pick(lambda n:n in('brand-unove','brand-drforhair','brand-tangleangel'))}</div>'''
rows=[]
for gname in t['type']['groups']:
    for s in gname['styles']:
        rows.append(f'<tr><td><code>{s["name"]}</code></td><td class="is-num">{s["fontSize"]} / {s.get("lineHeight","")}</td><td class="is-num">{s.get("fontWeight","")}</td><td><span style="font-family:var(--font-{s.get("family",gname["family"])});font-size:{s["fontSize"]};line-height:{s.get("lineHeight","normal")};font-weight:{s.get("fontWeight",400)}">{"1,500억 +25%" if gname["name"] in("Metric",) else ("const total = 2692" if gname["name"]=="Code" else "’27년 사업계획 매출 목표")}</span></td><td class="w-muted">{html.escape(s.get("usage","")[:60])}</td></tr>')
typesec=f'<div class="w-table-wrap"><table class="w-table"><thead><tr><th>스타일</th><th class="is-num">크기 / 줄</th><th class="is-num">굵기</th><th>보기</th><th>쓰는 곳</th></tr></thead><tbody>{"".join(rows)}</tbody></table></div>'
def bars(fam,kind):
    out=[]
    for x in t[fam]['tokens']:
        v=x['value']
        if kind=='w': vis=f'<i style="display:inline-block;height:12px;width:{v};max-width:100%;background:var(--foreground);border-radius:2px"></i>'
        else: vis=f'<i style="display:inline-block;width:48px;height:32px;border:1px solid var(--border);background:var(--muted);border-radius:{v}"></i>'
        out.append(f'<div class="sc-tok">{vis}<b>{x["name"]}</b><span>{v}</span></div>')
    return ''.join(out)
sizes=''.join(f'<div class="sc-tok"><b>{x["name"]}</b><span>{x["value"]}</span></div>' for x in t['size']['tokens'])
shadows=''.join(f'<div class="sc-tok"><i style="display:inline-block;width:64px;height:40px;background:var(--background);border-radius:8px;box-shadow:var(--{x["name"]})"></i><b>{x["name"]}</b></div>' for x in t['shadow']['tokens'])
found=[('f-color','색',colorsec),('f-type','글자, Pretendard',typesec),('f-space','간격, 크기, 모서리, 그림자',f'<h3 class="sc-h3">간격</h3><div class="sc-toks">{bars("spacing","w")}</div><h3 class="sc-h3">크기</h3><div class="sc-toks">{sizes}</div><h3 class="sc-h3">모서리</h3><div class="sc-toks">{bars("radius","r")}</div><h3 class="sc-h3">그림자</h3><div class="sc-toks">{shadows}</div>')]
choose='''<div class="w-table-wrap"><table class="w-table"><thead><tr><th>용도</th><th>부품</th></tr></thead><tbody><tr><td>보기 전환(2 ~ 5개, 즉시 반영)</td><td><a href="#c-SegmentedControl">SegmentedControl</a></td></tr><tr><td>하위 화면 이동</td><td><a href="#c-Tabs">Tabs</a></td></tr><tr><td>즉시 적용 설정</td><td><a href="#c-Switch">Switch</a></td></tr><tr><td>폼 켜고 끄기, 다중 선택</td><td><a href="#c-Checkbox">Checkbox</a></td></tr><tr><td>폼 단일 선택(2 ~ 5개, 전부 표시)</td><td><a href="#c-RadioGroup">RadioGroup</a></td></tr><tr><td>단일 선택(6개 이상, 좁은 자리)</td><td><a href="#c-Select">Select</a></td></tr><tr><td>긴 목록 검색 선택(사람, 조직)</td><td><a href="#c-Combobox">Combobox</a></td></tr><tr><td>목록 필터(다중)</td><td><a href="#c-FilterChips">FilterChips</a></td></tr><tr><td>도구 켜고 끄기</td><td><a href="#c-ToggleButton">ToggleButton</a></td></tr><tr><td>자세한 내용 접기, 펼치기(토글)</td><td><a href="#c-Collapsible">Collapsible</a></td></tr><tr><td>동작 목록</td><td><a href="#c-DropdownMenu">DropdownMenu</a></td></tr><tr><td>날짜, 기간</td><td><a href="#c-DatePicker">DatePicker</a></td></tr></tbody></table></div>'''
found.append(('f-choose','용도별 컨트롤',choose))
found.append(('f-write','말투, 라벨, 이름',md2html(open(P+'writing.md').read())))
toc=['<a href="#f-color">색</a>','<a href="#f-type">글자</a>','<a href="#f-space">간격, 크기</a>','<a href="#f-choose">용도별 컨트롤</a>','<a href="#f-write">말투, 라벨, 이름</a>']
sec=[]
for i,(id_,ti,b) in enumerate(found): sec.append(f'<section id="{id_}" class="sc-sec"><h2 class="sc-h2">{ti}</h2>{b}</section>')
for gname in groups:
    gid='g-'+str(groups.index(gname))
    toc.append(f'<a href="#{gid}">{gname}</a>')
    items=[c for c in comps if c['g']==gname]
    cards=''.join(f'''<article class="sc-comp" id="c-{c["n"]}"><header class="sc-comp-head"><h3>{c["n"]}</h3><span class="w-muted">{html.escape(c["sub"])}</span></header><div class="sc-demo"><div{c["attrs"]} style="position:relative">{c["inner"]}</div></div></article>''' for c in items)
    sec.append(f'<section id="{gid}" class="sc-sec"><h2 class="sc-h2">{gname} <span class="w-count tone-neutral">{len(items)}</span></h2>{cards}</section>')
page=f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wyatt 디자인 한눈에 보기</title>
<style>{tokcss}
{bcss}
html{{scroll-behavior:smooth}}
body{{margin:0;background:var(--surface-page);color:var(--foreground);font-family:var(--font-sans);font-size:var(--text-body);line-height:var(--leading-body)}}
.sc-top{{position:sticky;top:0;z-index:30;background:var(--background);border-bottom:1px solid var(--border)}}
.sc-top-in{{max-width:1320px;margin:0 auto;padding:12px 24px;display:flex;align-items:center;gap:16px}}
.sc-top b{{font-size:var(--text-heading-sm);line-height:var(--leading-heading-sm);font-weight:var(--weight-bold)}}
.sc-wrap{{max-width:1320px;margin:0 auto;padding:24px;display:grid;grid-template-columns:minmax(0,1fr) 180px;gap:32px;align-items:start}}
.sc-toc{{position:sticky;top:72px;display:flex;flex-direction:column;gap:2px}}.sc-toc-title{{font-size:var(--text-body-sm);font-weight:var(--weight-bold);color:var(--muted-foreground);padding:0 0 6px 12px}}.sc-toc a{{display:block;padding:5px 8px 5px 12px;border-radius:var(--radius-md);font-size:var(--text-body-sm);line-height:var(--leading-body-sm);color:var(--muted-foreground);text-decoration:none}}.sc-toc a:hover{{color:var(--foreground);background:var(--nav-hover)}}.sc-toc a[aria-current=true]{{color:var(--foreground);font-weight:var(--weight-bold);background:var(--nav-selected)}}
.sc-sec{{scroll-margin-top:72px;margin-bottom:40px}}
.sc-h2{{font-size:var(--text-heading-md);line-height:var(--leading-heading-md);font-weight:var(--weight-bold);margin:0 0 16px;display:flex;align-items:center;gap:8px}}
.sc-h3{{font-size:var(--text-body);line-height:var(--leading-body);font-weight:var(--weight-bold);color:var(--muted-foreground);margin:20px 0 8px}}
.sc-sws{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}}
.sc-sw{{background:var(--background);border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;display:flex;flex-direction:column;font-size:var(--text-body-sm);line-height:var(--leading-body-sm)}}
.sc-sw i{{height:44px;border-bottom:1px solid var(--border)}}
.sc-sw b{{padding:6px 8px 0;font-weight:var(--weight-bold)}} .sc-sw span{{padding:0 8px 6px;color:var(--muted-foreground);font-family:var(--font-mono);word-break:break-all}}
.sc-toks{{display:flex;flex-wrap:wrap;gap:12px}}
.sc-tok{{background:var(--background);border:1px solid var(--border);border-radius:var(--radius-md);padding:10px 12px;display:flex;flex-direction:column;gap:4px;min-width:120px;font-size:var(--text-body-sm);line-height:var(--leading-body-sm)}}
.sc-tok b{{font-weight:var(--weight-bold)}} .sc-tok span{{color:var(--muted-foreground)}}
.sc-comp{{scroll-margin-top:72px;background:var(--background);border:1px solid var(--border);border-radius:var(--radius-lg);margin-bottom:16px;overflow:visible}}
.sc-comp-head{{display:flex;align-items:baseline;gap:10px;padding:16px 20px 0}}
.sc-comp-head h3{{margin:0;font-size:var(--text-heading-sm);line-height:var(--leading-heading-sm);font-weight:var(--weight-bold)}}
.sc-lead{{margin:6px 20px 0;color:var(--muted-foreground);max-width:820px}}
.sc-ul{{margin:0 0 8px;padding-left:20px}} .sc-ul li{{margin:2px 0}} .sc-p{{margin:0 0 8px;color:var(--secondary-foreground)}}
.sc-demo{{margin-top:12px;border-top:1px solid var(--border)}}
.sc-demo>div{{border-radius:0 0 var(--radius-lg) var(--radius-lg)}}
.sc-demo .w-scrim{{position:absolute}}
.sc-demo .w-toasts{{position:absolute}}
@media (max-width:1279px){{.sc-wrap{{grid-template-columns:minmax(0,1fr)}}.sc-toc{{display:none}}}}
</style></head>
<body>
<div class="sc-top"><div class="sc-top-in"><b>Wyatt 디자인 한눈에 보기</b><span class="w-badge tone-neutral">부품 {len(comps)}개</span><span class="w-badge tone-neutral">Pretendard</span><span style="margin-left:auto" class="w-label">원본: Wyatt 디자인 시스템</span></div></div>
<div class="sc-wrap">
<main>{''.join(sec)}</main>
<nav class="sc-toc" aria-label="이 페이지 목차"><div class="sc-toc-title">목차</div>{''.join(toc)}</nav>
</div>
<script>{bjs}
Array.prototype.forEach.call(document.querySelectorAll('.sc-demo > div'), function (el) {{ Wyatt.init(el); }});
(function () {{
  var links = [].slice.call(document.querySelectorAll('.sc-toc a'));
  function spy() {{
    var cur = links[0];
    links.forEach(function (a) {{ var s = document.querySelector(a.getAttribute('href')); if (s && s.getBoundingClientRect().top <= 96) cur = a; }});
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) cur = links[links.length - 1];
    links.forEach(function (a) {{ a.setAttribute('aria-current', a === cur ? 'true' : 'false'); }});
  }}
  window.addEventListener('scroll', spy, {{ passive: true }}); spy();
}})();
</script>
</body></html>'''
open('showcase/index.html','w').write(page)
print(len(page)//1024,'KB',len(comps))

# ── dist: 앱이 가져다 쓰는 파일 ──
import shutil
os.makedirs('dist/fonts', exist_ok=True)
shutil.copy(P + 'fonts/pretendard-variable.woff2', 'dist/fonts/')
shutil.copy(P + 'fonts/OFL.txt', 'dist/fonts/')
head = '/* Wyatt 디자인 시스템 — design-system/tokens.json 에서 만든 파일. 직접 고치지 말고 python3 scripts/build.py */\n'
root = [l for l in css if not l.startswith('@font-face')]
face = '@font-face{font-family:"Pretendard Variable";src:url("./fonts/pretendard-variable.woff2") format("woff2");font-weight:45 920;font-display:swap}'
open('dist/tokens.css', 'w').write(head + face + '\n' + '\n'.join(root).replace(';', ';\n  ').replace('{', '{\n  ') + '\n')
# Tailwind v4: 유틸리티 이름(bg-brand, text-heading-lg, rounded-radius-md 대신 rounded-md)을 토큰에 잇는다
th = ['@theme inline {']
for x in t['color']['tokens']:
    th.append(f'  --color-{x["name"]}: var(--{x["name"]});')
for k, v in t['type']['families'].items():
    th.append(f'  --font-{k}: {v};')  # 같은 이름을 var() 로 이으면 자기 참조가 되어 값을 직접 쓴다
for g in t['type']['groups']:
    for st in g['styles']:
        n = st['name']
        th.append(f'  --text-{n}: {st["fontSize"]};')
        if 'lineHeight' in st: th.append(f'  --text-{n}--line-height: {st["lineHeight"]};')
        if 'fontWeight' in st: th.append(f'  --text-{n}--font-weight: {st["fontWeight"]};')
for x in t['weight']['tokens']:
    th.append(f'  --font-weight-{x["name"].replace("weight-", "")}: {x["value"]};')
for x in t['radius']['tokens']:
    th.append(f'  --radius-{x["name"].replace("radius-", "")}: {x["value"]};')
for x in t['shadow']['tokens']:
    th.append(f'  --shadow-{x["name"].replace("shadow-", "")}: {x["value"]};')
th.append('}')
open('dist/theme.css', 'w').write(head + '@import "./tokens.css";\n' + '\n'.join(th) + '\n')
shutil.copy(P + 'components/bundle.css', 'dist/wyatt.css')
shutil.copy(P + 'components/bundle.js', 'dist/wyatt.js')
print('dist: tokens.css, theme.css, wyatt.css, wyatt.js, fonts')

# ── dist/chart-theme.js: Recharts, Vega-Lite 테마(tokens.json 에서 만든다) ──
def _tok(name):
    m = {x['name']: x['value'] for x in t['color']['tokens']}
    v = m[name]
    v = v if isinstance(v, str) else list(v.values())[0]
    while isinstance(v, str) and v.startswith('{'):
        v = m[v.strip('{}')]; v = v if isinstance(v, str) else list(v.values())[0]
    return v
_series = [f'chart-{i}' for i in range(1, 7)]
_share = [f'chart-share-{i}' for i in range(1, 9)]
_font = t['type']['families']['sans']
_vals = {n: _tok(n) for n in _series + _share + ['chart-compare', 'chart-grid', 'chart-rank-1', 'chart-rank-2', 'chart-rank-3', 'chart-rank-rest', 'up', 'down', 'foreground', 'muted-foreground', 'border', 'muted', 'background', 'destructive']}
J = lambda o: json.dumps(o, ensure_ascii=False, indent=2)
theme = f'''// Wyatt 차트 테마 — design-system/tokens.json 에서 만든 파일. 직접 고치지 말고 python3 scripts/build.py
// 화면 차트 = Recharts(shadcn/ui Chart), AI, 사용자 차트 = Vega-Lite. 그려지는 애니메이션은 끈다.

/** CSS 변수로 칠하는 색(Recharts, SVG). 순서대로 계열에 쓴다. */
export const chartColors = {J({
  'series': [f'var(--{n})' for n in _series],
  'compare': 'var(--chart-compare)', 'grid': 'var(--chart-grid)', 'up': 'var(--up)', 'down': 'var(--down)',
  'rank': {'1': 'var(--chart-rank-1)', '2': 'var(--chart-rank-2)', '3': 'var(--chart-rank-3)', 'rest': 'var(--chart-rank-rest)'},
  'share': [f'var(--{n})' for n in _share],
})}

/** 값 그대로(canvas, Vega-Lite, 엑셀 내보내기처럼 CSS 변수를 못 읽는 곳). */
export const chartValues = {J(_vals)}

const tick = {{ fontSize: 14, fill: 'var(--muted-foreground)' }}

/** Recharts 부품에 펼쳐 넣는 기본 props: <XAxis {{...rechartsTheme.xAxis}} /> */
export const rechartsTheme = {{
  grid: {{ vertical: false, stroke: 'var(--chart-grid)' }},
  xAxis: {{ axisLine: {{ stroke: 'var(--border)' }}, tickLine: false, tick, tickMargin: 8 }},
  lineXAxis: {{ padding: {{ left: 28, right: 28 }} }},
  yAxis: {{ axisLine: false, tickLine: false, tick, tickMargin: 4, width: 48, tickCount: 6, tickFormatter: (v) => Number(v).toLocaleString('en-US') }},
  tooltip: {{
    isAnimationActive: false,
    cursor: {{ fill: 'var(--muted)' }},
    contentStyle: {{ background: 'var(--primary-strong)', border: 0, borderRadius: 8, padding: '8px 10px', fontSize: 14, fontWeight: 500, color: 'var(--primary-foreground)' }},
    labelStyle: {{ fontWeight: 653, color: 'var(--primary-foreground)', marginBottom: 4 }},
    itemStyle: {{ padding: 0, color: 'var(--primary-foreground)' }},
    formatter: (v) => (typeof v === 'number' ? v.toLocaleString('en-US') : v),
  }},
  lineCursor: {{ stroke: 'var(--border)', strokeWidth: 1 }},
  legend: {{ verticalAlign: 'top', align: 'left', iconType: 'circle', iconSize: 8, wrapperStyle: {{ fontSize: 14, color: 'var(--muted-foreground)', paddingBottom: 8 }} }},
  bar: {{ radius: [4, 4, 0, 0], maxBarSize: 48, isAnimationActive: false }},
  barChart: {{ barCategoryGap: '40%' }},
  line: {{ type: 'monotone', strokeWidth: 2, dot: false, activeDot: {{ r: 4 }}, isAnimationActive: false }},
  area: {{ type: 'monotone', strokeWidth: 2, fillOpacity: 0.12, isAnimationActive: false }},
  compareLine: {{ stroke: 'var(--chart-compare)', strokeDasharray: '4 4', strokeWidth: 1.5, dot: false, isAnimationActive: false }},
  height: {{ default: 240, small: 160 }},
}}

/** shadcn/ui ChartContainer 의 config: chartConfig({{ sales: '매출', target: '목표' }}) */
export function chartConfig(labels) {{
  return Object.fromEntries(Object.entries(labels).map(([key, label], i) => [key, {{ label, color: chartColors.series[i % chartColors.series.length] }}]))
}}

/** vega-embed 의 config: vegaEmbed(el, spec, {{ config: vegaLiteConfig, actions: false }}) */
export const vegaLiteConfig = {J({
  'font': _font, 'background': 'transparent', 'padding': 0,
  'view': {'stroke': None},
  'axis': {'labelFont': _font, 'titleFont': _font, 'labelFontSize': 14, 'titleFontSize': 14, 'labelColor': _vals['muted-foreground'], 'titleColor': _vals['muted-foreground'], 'titleFontWeight': 500, 'gridColor': _vals['chart-grid'], 'domainColor': _vals['border'], 'ticks': False, 'labelPadding': 8},
  'axisX': {'grid': False},
  'axisY': {'domain': False, 'tickCount': 5, 'format': ','},
  'legend': {'orient': 'top', 'direction': 'horizontal', 'labelFont': _font, 'labelFontSize': 14, 'labelColor': _vals['muted-foreground'], 'symbolType': 'circle', 'symbolSize': 64, 'title': None},
  'title': {'font': _font, 'fontSize': 18, 'fontWeight': 653, 'color': _vals['foreground'], 'anchor': 'start'},
  'range': {'category': [_vals[n] for n in _series], 'ordinal': [_vals[n] for n in _share], 'diverging': [_vals['down'], _vals['background'], _vals['up']]},
  'bar': {'cornerRadiusTopLeft': 4, 'cornerRadiusTopRight': 4, 'maxBandSize': 48},
  'line': {'strokeWidth': 2},
  'point': {'size': 32, 'filled': True},
  'rule': {'color': _vals['chart-compare'], 'strokeDash': [4, 4]},
  'text': {'font': _font, 'fontSize': 14, 'color': _vals['foreground']},
  'tooltip': {'content': 'data'},
})}
'''
open('dist/chart-theme.js', 'w').write(theme)
open('dist/chart-theme.d.ts', 'w').write('''// Wyatt 차트 테마 타입
export declare const chartColors: { series: string[]; compare: string; grid: string; up: string; down: string; year: { past: string; prev: string; current: string; next: string }; share: string[] }
export declare const chartValues: Record<string, string>
export declare const rechartsTheme: Record<string, any>
export declare function chartConfig(labels: Record<string, string>): Record<string, { label: string; color: string }>
export declare const vegaLiteConfig: Record<string, any>
''')
print('dist: chart-theme.js, chart-theme.d.ts')
