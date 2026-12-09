/* @ds-bundle: {"format":4,"namespace":"Wyatt","components":[{"name":"Logo"},{"name":"Button"},{"name":"Input"},{"name":"Select"},{"name":"Combobox"},{"name":"DatePicker"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"Switch"},{"name":"SegmentedControl"},{"name":"Tabs"},{"name":"FilterChips"},{"name":"ToggleButton"},{"name":"Collapsible"},{"name":"DropdownMenu"},{"name":"Tooltip"},{"name":"Dialog"},{"name":"Toast"},{"name":"Motion"},{"name":"Badge"},{"name":"CountBadge"},{"name":"Avatar"},{"name":"Separator"},{"name":"StatusMark"},{"name":"DeltaNumber"},{"name":"MetricCard"},{"name":"Card"},{"name":"Table"},{"name":"Map"},{"name":"Chart"},{"name":"Notice"},{"name":"ErrorPage"},{"name":"FileUpload"},{"name":"Sheet"},{"name":"Form"},{"name":"Permission"},{"name":"DataStamp"},{"name":"Progress"},{"name":"Popover"},{"name":"Stepper"},{"name":"Kbd"},{"name":"CommandPalette"},{"name":"Print"},{"name":"Slider"},{"name":"EmptyState"},{"name":"Skeleton"},{"name":"Spinner"},{"name":"PageHeader"},{"name":"AppShell"},{"name":"Spacing"},{"name":"Sidebar"},{"name":"TableOfContents"},{"name":"Pagination"},{"name":"AppHeader"},{"name":"NotificationList"},{"name":"OrgTree"}]} */
/* Wyatt 디자인 시스템 동작. React 없이 data-w-* 속성을 읽어 붙인다: Wyatt.init(root). 화면 앱은 같은 동작을 shadcn/Radix 부품으로 낸다. */
(function () {
  'use strict';
  var W = {};
  var ICON = {
    chevronDown: 'M6 9l6 6 6-6',
    chevronLeft: 'M15 18l-6-6 6-6',
    chevronRight: 'M9 18l6-6-6-6',
    check: 'M20 6L9 17l-5-5',
    x: 'M18 6L6 18M6 6l12 12'
  };
  function svg(name) {
    return '<svg class="w-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[name] + '"/></svg>';
  }
  W.icon = svg;

  function all(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function closeAll(root, except) {
    all(root, '.w-dd.is-open').forEach(function (d) { if (d !== except) { d.classList.remove('is-open'); var t = d.querySelector('[aria-expanded]'); if (t) t.setAttribute('aria-expanded', 'false'); } });
  }

  /* 한 개 고르기 묶음(세그먼트, 한 개 칩): aria-pressed */
  function pressGroup(root) {
    all(root, '[data-w-single]').forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !g.contains(b) || b.disabled) return;
        all(g, 'button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var out = g.getAttribute('data-w-out'); if (out) { var o = root.querySelector(out); if (o) o.textContent = b.textContent.trim(); }
      });
    });
    all(root, '[data-w-multi] button, [data-w-toggle]').forEach(function (b) {
      b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); });
    });
  }

  function tabs(root) {
    all(root, '[role="tablist"]').forEach(function (list) {
      var ts = all(list, '[role="tab"]');
      function pick(t) {
        ts.forEach(function (x) {
          var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
          var p = root.querySelector('#' + x.getAttribute('aria-controls')); if (p) p.hidden = !on;
        });
      }
      ts.forEach(function (t, i) {
        t.addEventListener('click', function () { pick(t); });
        t.addEventListener('keydown', function (e) {
          var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!n) return;
          var nx = ts[(i + n + ts.length) % ts.length]; pick(nx); nx.focus(); e.preventDefault();
        });
      });
    });
  }

  function switches(root) {
    all(root, '[role="switch"]').forEach(function (s) {
      s.addEventListener('click', function () { s.setAttribute('aria-checked', s.getAttribute('aria-checked') === 'true' ? 'false' : 'true'); });
    });
  }

  /* 드롭다운, 선택 상자, 날짜 고르기 공통 열고 닫기 */
  /* Combobox: data-w-combo 안의 input 으로 .w-combo-opt 를 거르고, 고르면 .w-combo-value 로 바꾼다 */
  function combos(root) {
    all(root, '[data-w-combo]').forEach(function (box) {
      var input = box.querySelector('input'), menu = box.querySelector('.w-menu'), empty = box.querySelector('.w-combo-empty');
      var chosen = box.querySelector('.w-combo-value');
      function filter() {
        var q = input.value.trim().toLowerCase(), n = 0;
        all(menu, '.w-combo-opt').forEach(function (o) { var hit = !q || o.textContent.toLowerCase().indexOf(q) >= 0; o.hidden = !hit; if (hit) n++; });
        if (empty) empty.hidden = n > 0;
        box.classList.add('is-open'); input.setAttribute('aria-expanded', 'true');
      }
      input.addEventListener('input', filter);
      input.addEventListener('focus', filter);
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { box.classList.remove('is-open'); input.setAttribute('aria-expanded', 'false'); } });
      all(menu, '.w-combo-opt').forEach(function (o) {
        o.addEventListener('mousedown', function (e) {
          e.preventDefault();
          box.classList.remove('is-open'); input.setAttribute('aria-expanded', 'false');
          if (chosen) {
            chosen.querySelector('.w-combo-name').textContent = o.getAttribute('data-name') || o.textContent;
            chosen.querySelector('.w-combo-meta').textContent = o.getAttribute('data-meta') || '';
            chosen.hidden = false; input.parentNode.hidden = true;
          } else { input.value = o.getAttribute('data-name') || o.textContent; }
        });
      });
      if (chosen) {
        var clear = chosen.querySelector('button');
        if (clear) clear.addEventListener('click', function () { chosen.hidden = true; input.parentNode.hidden = false; input.value = ''; input.focus(); });
      }
      document.addEventListener('mousedown', function (e) { if (!box.contains(e.target)) { box.classList.remove('is-open'); input.setAttribute('aria-expanded', 'false'); } });
    });
  }
  /* 트리: data-w-tree 안의 .w-tree-toggle 로 하위 줄을 접고 편다 */
  function trees(root) {
    all(root, '[data-w-tree] .w-tree-toggle').forEach(function (t) {
      t.addEventListener('click', function () {
        var li = t.closest('li'), open = li.getAttribute('aria-expanded') !== 'false';
        li.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
    });
  }
  /* 아바타 색조: OS person-avatar 와 같은 해시(이름의 문자 코드 ×31 누적, 8로 나눈 나머지) */
  W.avatarTone = function (name) {
    var h = 0, s = String(name).split(', ')[0].trim();
    for (var i = 0; i < s.length; i++) { var cp = s.codePointAt(i); h = (h * 31 + cp) | 0; if (cp > 0xffff) i++; }
    return Math.abs(h) % 8;
  };
  function avatars(root) {
    all(root, '[data-w-avatar]').forEach(function (el) {
      var n = el.getAttribute('data-w-avatar'); el.setAttribute('data-tone', W.avatarTone(n));
      if (!el.textContent.trim()) el.textContent = Array.from(n.split(', ')[0].trim())[0] || '';
      el.setAttribute('title', n.split(', ')[0]);
    });
  }
  /* data-w-replay="선택자": 그 요소의 진입 움직임을 다시 재생한다(미리보기용) */
  function replays(root) {
    all(root, '[data-w-replay]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var el = root.querySelector(btn.getAttribute('data-w-replay')); if (!el) return;
        var cls = el.className; el.className = ''; void el.offsetWidth; el.className = cls;
      });
    });
  }
  /* Map: 권역 확대(viewBox 360ms), 툴팁, 고르기(표와 같이) */
  function maps(root) {
    all(root, '[data-w-map]').forEach(function (card) {
      var svg = card.querySelector('.w-map'), tip = card.querySelector('.w-map-tip'), frame = card.querySelector('.w-map-frame');
      if (!svg) return;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, anim = 0;
      function vb() { return svg.getAttribute('viewBox').split(/\s+/).map(Number); }
      function ease(t) { return 1 - Math.pow(1 - t, 3); }
      card.querySelectorAll('[data-w-map-box]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var from = vb(), to = btn.getAttribute('data-w-map-box').split(/\s+/).map(Number), t0 = 0;
          cancelAnimationFrame(anim);
          if (reduce) { svg.setAttribute('viewBox', to.join(' ')); return; }
          function step(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 360), e = ease(k);
            svg.setAttribute('viewBox', from.map(function (f, i) { return f + (to[i] - f) * e; }).join(' '));
            if (k < 1) anim = requestAnimationFrame(step); }
          anim = requestAnimationFrame(step);
        });
      });
      function show(p, x, y) {
        tip.innerHTML = p.getAttribute('data-name') + ' <b>' + Number(p.getAttribute('data-value')).toLocaleString('en-US') + '억</b>';
        tip.hidden = false; tip.style.left = x + 'px'; tip.style.top = y + 'px';
      }
      function at(p) { var r = p.getBoundingClientRect(), f = frame.getBoundingClientRect(); return [r.left - f.left + r.width / 2, r.top - f.top]; }
      function pick(code) {
        all(svg, 'path.is-selected').forEach(function (p) { p.classList.remove('is-selected'); });
        all(card, '.w-map-rank [data-state]').forEach(function (r) { r.removeAttribute('data-state'); });
        var p = svg.querySelector('path[data-code="' + code + '"]'), row = card.querySelector('.w-map-rank [data-code="' + code + '"]');
        if (p) { p.classList.add('is-selected'); p.parentNode.appendChild(p); }
        if (row) row.setAttribute('data-state', 'selected');
      }
      all(svg, 'path[data-code]').forEach(function (p) {
        p.addEventListener('mousemove', function (e) { var f = frame.getBoundingClientRect(); show(p, e.clientX - f.left, e.clientY - f.top); });
        p.addEventListener('mouseleave', function () { tip.hidden = true; });
        p.addEventListener('focus', function () { var a = at(p); show(p, a[0], a[1]); });
        p.addEventListener('blur', function () { tip.hidden = true; });
        p.addEventListener('click', function () { pick(p.getAttribute('data-code')); });
        p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(p.getAttribute('data-code')); } });
      });
      all(card, '.w-map-rank [data-code]').forEach(function (r) { r.addEventListener('click', function () { pick(r.getAttribute('data-code')); }); r.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(r.getAttribute('data-code')); } }); });
    });
  }
  /* SegmentedControl: 고른 칸으로 흰 알약이 미끄러져 간다 */
  function segs(root) {
    all(root, '.w-seg').forEach(function (g) {
      if (g.classList.contains('is-plain') || g.querySelector('.w-seg-thumb')) return;
      var thumb = document.createElement('span'); thumb.className = 'w-seg-thumb'; thumb.setAttribute('aria-hidden', 'true');
      g.insertBefore(thumb, g.firstChild); g.classList.add('has-thumb');
      function place(still) {
        var b = g.querySelector('button[aria-pressed="true"]');
        if (!b) { thumb.style.width = '0'; return; }
        if (still) g.classList.add('is-settling');
        thumb.style.width = b.offsetWidth + 'px'; thumb.style.transform = 'translateX(' + b.offsetLeft + 'px)';
        if (still) { void thumb.offsetWidth; g.classList.remove('is-settling'); }
      }
      place(true);
      g.addEventListener('click', function () { setTimeout(function () { place(false); }, 0); });
      if (window.ResizeObserver) new ResizeObserver(function () { place(true); }).observe(g);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(true); });
    });
  }
  /* 사이드바 접기: data-w-collapse="#대상" 버튼이 대상에 is-collapsed 를 켜고 끈다 */
  function collapses(root) {
    all(root, '[data-w-collapse]').forEach(function (btn) {
      var target = root.querySelector(btn.getAttribute('data-w-collapse')); if (!target) return;
      if (target.id) btn.setAttribute('aria-controls', target.id);
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? '사이드바 접기' : '사이드바 펼치기');
        target.classList.toggle('is-collapsed', !open);
      });
    });
  }
  /* 표 정렬: data-w-sort 표의 머리글 버튼. 숫자는 내림차순 먼저 */
  function sorts(root) {
    all(root, 'table[data-w-sort]').forEach(function (tbl) {
      var ths = all(tbl, 'thead th'), body = tbl.tBodies[0], base = Array.prototype.slice.call(body.rows);
      var wrap = tbl.closest('.w-table-wrap');
      if (wrap) wrap.addEventListener('scroll', function () { wrap.classList.toggle('is-scrolled', wrap.scrollLeft > 0); });
      var ICON = { none: 'M7 15l5 5 5-5M7 9l5-5 5 5', ascending: 'M12 19V5M5 12l7-7 7 7', descending: 'M12 5v14M19 12l-7 7-7-7' };
      ths.forEach(function (th, ci) {
        var btn = th.querySelector('.w-sort'); if (!btn) return;
        btn.addEventListener('click', function () {
          var num = th.classList.contains('is-num'), cur = th.getAttribute('aria-sort') || 'none';
          var order = num ? ['descending', 'ascending', 'none'] : ['ascending', 'descending', 'none'];
          var next = cur === 'none' ? order[0] : order[(order.indexOf(cur) + 1) % 3];
          ths.forEach(function (o) { if (o.hasAttribute('aria-sort')) { o.setAttribute('aria-sort', 'none'); var p = o.querySelector('.w-sort-ico path'); if (p) p.setAttribute('d', ICON.none); } });
          th.setAttribute('aria-sort', next); var ip = th.querySelector('.w-sort-ico path'); if (ip) ip.setAttribute('d', ICON[next]);
          var rows = base.slice();
          if (next !== 'none') {
            var val = function (r) { var t = r.cells[ci].textContent.trim(); return num ? parseFloat(t.replace(/[^0-9.\-−]/g, '').replace('−', '-')) || 0 : t; };
            rows.sort(function (a, z) { var x = val(a), y = val(z), d = num ? x - y : String(x).localeCompare(String(y), 'ko'); return next === 'ascending' ? d : -d; });
          }
          rows.forEach(function (r) { body.appendChild(r); });
        });
      });
    });
  }
  /* 파일 상자: 끌어 올리면 is-over, Enter, Space 로 파일 고르기 */
  function drops(root) {
    all(root, '[data-w-drop]').forEach(function (d) {
      ['dragenter', 'dragover'].forEach(function (t) { d.addEventListener(t, function (e) { e.preventDefault(); d.classList.add('is-over'); }); });
      ['dragleave', 'drop'].forEach(function (t) { d.addEventListener(t, function (e) { e.preventDefault(); d.classList.remove('is-over'); }); });
      d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); var i = d.querySelector('input[type=file]'); if (i) i.click(); } });
    });
  }
  function navs(root) {
    all(root, '.w-nav-item[aria-expanded]').forEach(function (btn) {
      var sub = btn.nextElementSibling;
      if (!sub || !sub.classList.contains('w-nav-sub')) return;
      sub.hidden = btn.getAttribute('aria-expanded') !== 'true';
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', open ? 'true' : 'false'); sub.hidden = !open;
      });
    });
  }
  function dropdowns(root) {
    all(root, '[data-w-dd]').forEach(function (dd) {
      var trigger = dd.querySelector('[aria-haspopup]');
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = !dd.classList.contains('is-open'); closeAll(root, dd);
        dd.classList.toggle('is-open', open); trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      dd.addEventListener('click', function (e) { e.stopPropagation(); });
      all(dd, '.w-menu-item').forEach(function (it) {
        it.addEventListener('click', function () {
          if (dd.hasAttribute('data-w-select')) {
            all(dd, '.w-menu-item').forEach(function (x) { x.setAttribute('aria-selected', x === it ? 'true' : 'false'); });
            var v = dd.querySelector('.w-select-value'); v.textContent = it.getAttribute('data-label') || it.textContent.trim(); v.classList.remove('is-placeholder');
          }
          dd.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false');
        });
      });
    });
    root.addEventListener('click', function () { closeAll(root); });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(root); all(root, '.w-scrim.is-open').forEach(function (s) { s.classList.remove('is-open'); }); } });
  }

  /* 달력: data-w-cal="2026-12" data-selected="2026-12-09" data-today="2026-12-09"
     data-mode="day|month|year"(기본 day), data-units="day,month,year" 면 위에 일 / 월 / 년 단위 바꾸기,
     data-max="2026-12" 면 그 뒤 달, 해는 고를 수 없다 */
  var DOW = ['일', '월', '화', '수', '목', '금', '토'];
  var UNIT = { day: '일', month: '월', year: '년' };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function calendars(root) {
    all(root, '[data-w-cal]').forEach(function (cal) {
      var ym = cal.getAttribute('data-w-cal').split('-');
      var y = +ym[0], m = +(ym[1] || 1) - 1;
      var sel = cal.getAttribute('data-selected') || '';
      var today = cal.getAttribute('data-today') || '';
      var mode = cal.getAttribute('data-mode') || 'day';
      var units = (cal.getAttribute('data-units') || '').split(',').filter(Boolean);
      var max = cal.getAttribute('data-max') || '';
      function nav(label) {
        return '<div class="w-cal-head"><button class="w-btn is-ghost is-icon size-sm" data-nav="-1" aria-label="이전">' + svg('chevronLeft') + '</button><span class="w-num">' + label + '</span><button class="w-btn is-ghost is-icon size-sm" data-nav="1" aria-label="다음">' + svg('chevronRight') + '</button></div>';
      }
      function cell(key, text, extra) {
        var off = max && key.slice(0, max.length) > max;
        return '<button class="w-cal-day' + (extra || '') + '" data-day="' + key + '" aria-selected="' + (key === sel.slice(0, key.length) && sel.length === key.length) + '"' + (off ? ' disabled' : '') + '>' + text + '</button>';
      }
      function draw() {
        var h = '';
        if (units.length) {
          h += '<div class="w-cal-units"><span class="w-cal-title">기간 설정</span><div class="w-seg size-sm" role="group" aria-label="기간 단위">';
          units.forEach(function (u) { h += '<button data-unit="' + u + '" aria-pressed="' + (u === mode) + '">' + UNIT[u] + '</button>'; });
          h += '</div></div>';
        }
        if (mode === 'month') {
          h += nav(y + '년') + '<div class="w-cal-grid is-months">';
          for (var k = 1; k <= 12; k++) h += cell(y + '-' + pad(k), k + '월', (y + '-' + pad(k)) === today.slice(0, 7) ? ' is-today' : '');
        } else if (mode === 'year') {
          var y0 = y - (y % 12);
          h += nav(y0 + '년 – ' + (y0 + 11) + '년') + '<div class="w-cal-grid is-months">';
          for (var t = y0; t < y0 + 12; t++) h += cell(String(t), t + '년', String(t) === today.slice(0, 4) ? ' is-today' : '');
        } else {
          var first = new Date(y, m, 1), start = new Date(y, m, 1 - first.getDay());
          h += nav(y + '년 ' + (m + 1) + '월') + '<div class="w-cal-grid" role="grid">';
          DOW.forEach(function (d) { h += '<div class="w-cal-dow">' + d + '</div>'; });
          for (var i = 0; i < 42; i++) {
            var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
            var key = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
            h += cell(key, d.getDate(), (d.getMonth() !== m ? ' is-out' : '') + (key === today ? ' is-today' : '') + (d.getDay() === 0 && d.getMonth() === m ? ' is-sun' : ''));
          }
        }
        cal.innerHTML = h + '</div>';
      }
      cal.addEventListener('click', function (e) {
        e.stopPropagation();
        var u = e.target.closest('[data-unit]');
        if (u) { mode = u.getAttribute('data-unit'); draw(); return; }
        var nv = e.target.closest('[data-nav]');
        if (nv) {
          var step = +nv.getAttribute('data-nav');
          if (mode === 'month') y += step; else if (mode === 'year') y += step * 12;
          else { m += step; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } }
          draw(); return;
        }
        var day = e.target.closest('[data-day]'); if (!day || day.disabled) return;
        sel = day.getAttribute('data-day'); draw();
        var dd = cal.closest('[data-w-dd]');
        if (dd) {
          var p = sel.split('-'), txt = p.length === 3 ? p.join('. ') + '.' : p.length === 2 ? p[0] + '년 ' + (+p[1]) + '월' : p[0] + '년';
          var v = dd.querySelector('.w-select-value'); v.textContent = txt; v.classList.remove('is-placeholder'); dd.classList.remove('is-open');
        }
      });
      draw();
    });
  }

  function dialogs(root) {
    all(root, '[data-w-open]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); var s = root.querySelector(b.getAttribute('data-w-open')); if (s) { s.classList.add('is-open'); var f = s.querySelector('button'); if (f) f.focus(); } });
    });
    all(root, '.w-scrim').forEach(function (s) {
      s.addEventListener('click', function (e) { if (e.target === s || e.target.closest('[data-w-close]')) s.classList.remove('is-open'); });
    });
  }

  function toasts(root) {
    all(root, '[data-w-toast]').forEach(function (b) {
      b.addEventListener('click', function () {
        var box = root.querySelector('.w-toasts'); if (!box) return;
        var t = document.createElement('div'); t.className = 'w-toast'; t.setAttribute('role', 'status');
        var tone = b.getAttribute('data-tone') || 'success';
        t.innerHTML = '<svg class="w-ico is-' + tone + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (tone === 'danger' ? ICON.x : ICON.check) + '"/></svg><div><div class="w-toast-title">' + b.getAttribute('data-w-toast') + '</div><div class="w-toast-desc">' + (b.getAttribute('data-desc') || '') + '</div></div>';
        box.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
      });
    });
  }

  /* 목차(본문 위 가로): data-w-toc 의 a[href="#id"] 와 스크롤 칸(data-w-scroll)의 section.
     머리(.w-doc-head)가 위에 붙어 있으니 그 높이만큼 아래에서 구역을 잰다. */
  function tocs(root) {
    all(root, '[data-w-toc]').forEach(function (toc) {
      var scroller = root.querySelector('[data-w-scroll]') || document.scrollingElement;
      var head = toc.closest('.w-doc-head') || toc;
      var links = all(toc, 'a[href^="#"]');
      function topOf() { return scroller === document.scrollingElement ? 0 : scroller.getBoundingClientRect().top; }
      function line() { return head.getBoundingClientRect().bottom + 8; }
      function spy() {
        var y = line(), cur = links[0];
        links.forEach(function (a) { var s = root.querySelector(a.getAttribute('href')); if (s && s.getBoundingClientRect().top <= y + 40) cur = a; });
        if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) cur = links[links.length - 1];
        links.forEach(function (a) { a.setAttribute('aria-current', a === cur ? 'true' : 'false'); });
        var l = cur.offsetLeft, r = l + cur.offsetWidth;
        if (l < toc.scrollLeft) toc.scrollLeft = l - 16; else if (r > toc.scrollLeft + toc.clientWidth) toc.scrollLeft = r - toc.clientWidth + 16;
      }
      links.forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault(); var s = root.querySelector(a.getAttribute('href')); if (!s) return;
          var to = scroller.scrollTop + s.getBoundingClientRect().top - topOf() - (head.getBoundingClientRect().bottom - topOf()) - 4;
          scroller.scrollTo({ top: to, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
          if (history.replaceState && scroller === document.scrollingElement) history.replaceState(null, '', a.getAttribute('href'));
        });
      });
      (scroller === document.scrollingElement ? window : scroller).addEventListener('scroll', spy, { passive: true }); spy();
    });
  }


  /* 표의 펼치는 행(▸ → ▾) */
  function groups(root) {
    all(root, '.w-table .is-group').forEach(function (b) {
      b.addEventListener('click', function () { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); });
    });
  }

  /* 기간 열 접기(분기 ▸ 월) */
  function quarters(root) {
    all(root, '.w-table .is-quarter').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.closest('table'), q = b.getAttribute('data-q'), open = (t.getAttribute('data-open') || '').split(' ').filter(Boolean), i = open.indexOf(q);
        if (i < 0) open.push(q); else open.splice(i, 1);
        t.setAttribute('data-open', open.join(' ')); b.setAttribute('aria-expanded', i < 0 ? 'true' : 'false');
      });
    });
  }

  /* 슬라이더 ↔ 숫자 칸 */
  function sliders(root) {
    all(root, '[data-w-slider]').forEach(function (s) {
      var r = s.querySelector('input[type=range]'), n = s.querySelector('.w-input'), out = s.querySelector('.w-slider-out');
      function set(v) { v = Math.max(+r.min, Math.min(+r.max, +v || 0)); r.value = v; n.value = v; r.style.setProperty('--p', ((v - r.min) / (r.max - r.min) * 100) + '%'); if (out) out.textContent = Math.round(1500 * (0.52 - v / 100) - 315 + 286).toLocaleString('en-US'); }
      r.addEventListener('input', function () { set(r.value); }); n.addEventListener('change', function () { set(n.value); }); set(r.value);
    });
  }
  /* 명령 창 거르기, 화살표 */
  function cmds(root) {
    all(root, '[data-w-cmd]').forEach(function (c) {
      var inp = c.querySelector('input'), items = all(c, '.w-cmd-item'), empty = c.querySelector('.w-cmd-empty');
      function vis() { return items.filter(function (i) { return !i.hidden; }); }
      function pick(it) { items.forEach(function (i) { i.setAttribute('aria-selected', i === it ? 'true' : 'false'); }); }
      inp.addEventListener('input', function () {
        var q = inp.value.trim().toLowerCase();
        items.forEach(function (i) { i.hidden = q && i.textContent.toLowerCase().indexOf(q) < 0; });
        all(c, '.w-cmd-group').forEach(function (g) { g.hidden = !all(g, '.w-cmd-item').some(function (i) { return !i.hidden; }); });
        empty.hidden = vis().length > 0; pick(vis()[0]);
      });
      inp.addEventListener('keydown', function (e) {
        var v = vis(), k = v.indexOf(c.querySelector('.w-cmd-item[aria-selected=true]'));
        if (e.key === 'ArrowDown') { e.preventDefault(); pick(v[Math.min(k + 1, v.length - 1)]); }
        if (e.key === 'ArrowUp') { e.preventDefault(); pick(v[Math.max(k - 1, 0)]); }
      });
      items.forEach(function (i) { i.addEventListener('mouseenter', function () { pick(i); }); });
    });
  }

  W.init = function (root) {
    root = root || document;
    pressGroup(root); tabs(root); switches(root); dropdowns(root); calendars(root); dialogs(root); toasts(root); tocs(root); combos(root); trees(root); avatars(root); navs(root); replays(root); maps(root); segs(root); collapses(root); sorts(root); drops(root); sliders(root); cmds(root); groups(root); quarters(root);
    all(root, '[data-indeterminate]').forEach(function (el) { el.indeterminate = true; });
    all(root, '[data-w-icon]').forEach(function (el) { el.innerHTML = svg(el.getAttribute('data-w-icon')); });
  };

  /* 숫자 표기: 부호, 화살표(▲ 늘었다, ▼ 줄었다)를 늘 붙인다. 빼기는 유니코드 마이너스(−) */
  W.delta = function (n, unit, digits) {
    if (n == null || isNaN(n)) return { cls: 'is-flat', text: '—' };
    var d = digits == null ? 1 : digits, abs = Math.abs(n).toFixed(d);
    if (+abs === 0) return { cls: 'is-flat', text: '0' + (unit || '') };
    return { cls: n > 0 ? 'is-up' : 'is-down', text: (n > 0 ? '+' : '−') + abs + (unit || ''), arrow: n > 0 ? '▲' : '▼' };
  };

  window.Wyatt = Object.assign(window.Wyatt || {}, W);
})();
