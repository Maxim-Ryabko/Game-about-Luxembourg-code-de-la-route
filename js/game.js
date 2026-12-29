// Ход игры: меню, выбор ситуаций, вопросы, оценка
(function () {
  const $ = s => document.querySelector(s), body = document.body, ORDER = ['en', 'ru', 'fr', 'de', 'pt', 'lb'], KEY = 'pdd-lux';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rnd = n => Math.floor(Math.random() * n), shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ——— разбор текстов ———
  const rows = L => Object.fromEntries(ORDER.map((l, i) => [l, L[i].trim()]));
  const RULES = {}, ANS = {}, SITS = [];
  for (const b of RULES_SRC.trim().split(/^@/m).filter(s => s.trim())) { const L = b.trim().split('\n'), [k, art, fine, pts] = L[0].split('|').map(s => s.trim()); RULES[k] = { art, fine: +fine || 0, pts: +pts || 0, t: rows(L.slice(1)) }; }
  for (const l of ANSWERS_SRC.trim().split('\n')) { const p = l.split('|').map(s => s.trim()); if (p.length > 6) ANS[p[0]] = rows(p.slice(1)); }
  const idOf = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  for (const b of SITS_SRC.join('\n').trim().split(/^@/m).filter(s => s.trim())) { const L = b.trim().split('\n'), h = L[0].split('|').map(s => s.trim()), [rule, ...a] = h[0].split(/\s+/); SITS.push({ id: idOf(L[1]), rule, a, scene: h[1], place: h[2], t: rows(L.slice(1)) }); }

  // ——— сохранение ———
  let mem = {}; try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { } };
  const nav = (navigator.languages || [navigator.language || 'en']).map(l => l.slice(0, 2)).find(l => UI[l]);
  let lang = UI[mem.lang] ? mem.lang : nav || 'en', len = mem.len === 5 ? 5 : 10; mem.seen = Array.isArray(mem.seen) ? mem.seen : [];
  const t = (k, v = {}) => typeof UI[lang][k] !== 'string' ? UI[lang][k] : UI[lang][k].replace(/\{(\w)\}/g, (_, x) => v[x]);

  const UNIT = { ru: { 'km/h': 'км/ч', m: 'м', s: 'с', mm: 'мм' } };
  function answer(k) {
    if (k[0] !== '=') return ANS[k][lang];
    let [n, u] = k.slice(1).split('_'); if (lang === 'en') n = n.replace(',', '.'); if (!u) return n;
    return n + '\u00a0' + ((UNIT[lang] || {})[u] || u);
  }

  // ——— выбор: сначала то, чего ещё не было, и в одной поездке разные правила; на каждые пять вопросов один про спецслужбы, пока они не кончатся ———
  const SOS = /(amb|fire|police|heli):|smoke=|fa=|^tun .*i=/;
  function pick(n) {
    const seen = new Set(mem.seen), out = [], rules = new Set();
    const take = (pool, lim = n) => { for (const strict of [true, false]) for (const s of pool) { if (out.length >= lim) return; if (out.includes(s) || strict && rules.has(s.rule)) continue; out.push(s); rules.add(s.rule); } };
    const fresh = shuffle(SITS.filter(s => !seen.has(s.id))); take(fresh.filter(s => SOS.test(s.scene)), n / 5); take(fresh);
    if (out.length < n) { const last = new Set(mem.seen.slice(-40)); mem.seen = []; save(); take(shuffle(SITS.filter(s => !last.has(s.id)))); }
    return shuffle(out);
  }

  let trip = [], at = 0, cur = null, timer = 0;
  const mode = m => { body.className = m; };

  function texts() {
    document.documentElement.lang = lang; document.title = t('title');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-a]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.a)); });
    $('#langs').setAttribute('aria-label', t('lang'));
    $('#langs').innerHTML = LANGS.map(([c, n]) => `<button lang="${c}" data-l="${c}" aria-pressed="${c === lang}">${n}</button>`).join('');
    $('#len').innerHTML = [5, 10].map(n => `<button data-n="${n}" aria-pressed="${n === len}">${t('n', { n })}</button>`).join('');
    const known = new Set(SITS.map(s => s.id)); $('#seen').textContent = t('seen', { a: mem.seen.filter(i => known.has(i)).length, b: SITS.length });
  }
  function area() {
    const el = body.classList.contains('menu') ? $('#start') : body.classList.contains('ask') ? $('#card') : body.classList.contains('levels') ? $('#levels') : null, W = innerWidth, H = innerHeight;
    if (!el) return Scene.free({ x: 0, y: 0, w: W, h: H });
    const r = el.getBoundingClientRect();
    if (el.id === 'card') Scene.free(r.width > W * .9 ? { x: 0, y: 0, w: W, h: r.top + 14 } : { x: 0, y: 0, w: r.left, h: H });
    else Scene.free(r.width > W * .8 ? { x: 0, y: 0, w: W, h: H } : { x: r.right, y: 0, w: W - r.right, h: H });
  }

  function menu() { clearTimeout(timer); mode('menu'); texts(); Scene.drive(); area(); }
  function begin() { trip = pick(len).map(s => ({ s, order: shuffle(s.a.slice()), got: null })); at = 0; situation(); }

  function situation() {
    cur = trip[at]; clearTimeout(timer); mode('drive');
    const p = $('#plate'); p.firstElementChild.textContent = cur.s.place; p.className = /^A\d/.test(cur.s.place) ? 'mw' : '';
    area(); const ms = Scene.load(cur.s.scene);
    timer = setTimeout(() => { Scene.ask(); if (!mem.seen.includes(cur.s.id)) mem.seen.push(cur.s.id); save(); card(); }, ms);
  }
  const dots = () => trip.map((q, i) => `<li class="${q.got ? q.got === q.s.a[0] ? 'y' : 'n' : i === at ? 'now' : ''}"></li>`).join('');

  function card() {
    const { s, order, got } = cur, r = RULES[s.rule], ok = s.a[0], txt = s.t[lang], sg = (s.scene.match(/ s=(\S+)/) || [])[1];
    mode('ask' + (got ? ' answered' : ''));
    $('#dots').innerHTML = dots(); $('#dots').setAttribute('aria-label', t('of', { a: at + 1, b: trip.length }));
    let h = `<div class="q">${sg ? sg.split(',').map(c => `<div class="sign" role="img" aria-label="${t('sign')}">${signSvg(c)}</div>`).join('') : ''}<p>${esc(txt)}${/\?\s*$/.test(txt) ? '' : `<b>${t('ask')}</b>`}</p></div><div class="opts">`;
    h += order.map((k, i) => `<button data-k="${esc(k)}" ${got ? 'disabled' : ''} class="${got ? k === ok ? 'y' : k === got ? 'n' : 'rest' : ''}"><i>${got && k === ok ? '✓' : got === k ? '✕' : i + 1}</i><span>${esc(answer(k))}</span></button>`).join('') + '</div>';
    if (got) {
      const good = got === ok;
      h += `<div class="why ${good ? 'good' : 'wrong'}"><h2>${t(good ? 'ok' : 'no')}</h2><p>${esc(r.t[lang])}</p>${facts(r)}</div><button class="go" id="next">${t(at + 1 < trip.length ? 'next' : 'finish')}</button>`;
    }
    const b = $('#body'); b.innerHTML = h; b.scrollTop = got ? b.scrollHeight : 0; area(); // на низком экране сразу видно объяснение
    if (got) { $('#next').focus({ preventScroll: true }); $('#next').onclick = next; }
  }
  const facts = r => `<ul class="facts">${r.art === '.' ? '' : `<li>${r.art === '-' ? t('law') : t('art', { a: r.art })}</li>`}${r.fine ? `<li><b>${t('fine', { e: r.fine })}</b></li>` : ''}${r.pts ? `<li><b>${t('pts', { p: r.pts })}</b></li>` : ''}</ul>`;

  function choose(k) { if (!cur || cur.got || !body.classList.contains('ask')) return; cur.got = k; Scene.resolve(); card(); }
  function next() { if (!cur || !cur.got) return; if (++at < trip.length) situation(); else finish(); }

  function finish() {
    mode('done'); area(); const bad = trip.filter(q => q.got !== q.s.a[0]), right = trip.length - bad.length, mark = Math.round(right / trip.length * 10);
    const eur = bad.reduce((n, q) => n + RULES[q.s.rule].fine, 0), pts = Math.min(12, bad.reduce((n, q) => n + RULES[q.s.rule].pts, 0));
    const g = UI[lang].g[mark >= 9 ? 0 : mark >= 7 ? 1 : mark >= 5 ? 2 : 3];
    let h = `<div class="mark"><strong>${mark}<small>/10</small></strong><h2>${esc(g)}</h2></div><ol class="dots">${dots()}</ol>`;
    if (!bad.length) h += `<div class="cost">${t('costnone')}</div>`; else if (eur) h += `<div class="cost">${t('cost')}<b>${eur} €${pts ? `, ${pts} ${t('from12')}` : ''}</b></div>`;
    h += `<div class="ends"><button class="go" id="again">${t('again')}</button><button class="ghost" id="home">${t('home')}</button></div>`;
    if (bad.length) h += `<h2 class="miss-h">${t('mistakes')}</h2><ul class="miss">` + bad.map(q => `<li><b>${esc(q.s.t[lang])}</b><p class="w">✕ ${esc(answer(q.got))}</p><p class="r">✓ ${esc(answer(q.s.a[0]))}</p><p class="e">${esc(RULES[q.s.rule].t[lang])}</p></li>`).join('') + '</ul>';
    const e = $('#end'); e.innerHTML = h; e.scrollTop = 0; $('#again').onclick = begin; $('#home').onclick = menu;
  }

  $('#langs').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = mem.lang = b.dataset.l; save(); texts(); area(); $(`[data-l=${lang}]`).focus(); };
  $('#len').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; len = mem.len = +b.dataset.n; save(); texts(); $(`[data-n="${len}"]`).focus(); };
  $('#go').onclick = begin; $('#park').onclick = () => Parking.menu(); $('#quit').onclick = menu;
  $('#body').onclick = e => { const b = e.target.closest('[data-k]'); if (b) choose(b.dataset.k); };
  addEventListener('keydown', e => { if (body.classList.contains('ask') && !cur.got && /^[1-4]$/.test(e.key)) choose(cur.order[e.key - 1]); });
  addEventListener('resize', () => { if (!body.classList.contains('park')) area(); });

  window.App = { t, mem, save, menu, mode, area, facts, esc, RULES, lang: () => lang }; // для parking.js
  Scene.init($('#road')); menu(); Scene.snap();
  // для проверки: PDD.show(номер) открывает нужную ситуацию
  window.PDD = { SITS, RULES, ANS, pick, show(i, l) { if (l) { lang = l; texts(); } trip = [{ s: SITS[i], order: shuffle(SITS[i].a.slice()), got: null }]; at = 0; situation(); }, answer: k => choose(k || cur.s.a[0]) };
})();
