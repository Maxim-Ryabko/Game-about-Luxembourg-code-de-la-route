// Парковка: выбор уровня, управление, рисование и итог. Геометрия и движение в park-core.js
(function () {
  const $ = s => document.querySelector(s), P = Park, C = P.CAR, TYPES = ['nose', 'back', 'side'], TAU = Math.PI * 2, A = () => window.App, t = (k, v) => A().t(k, v);
  // Правило закона, которое показывают после уровня
  const LAW = { nose: ['parkhow', 'exits', 'zone20', 'startoff', 'vulnerable', 'engine', 'disabled', 'view'], back: ['startoff', 'disabled', 'zone20', 'engine', 'vulnerable', 'exits', 'horn', 'parkbad'], side: ['parkhow', 'parkcorner', 'door', 'parkstop', 'zone20', 'nopark', 'parkbad', 'parkcross'] };
  const ICO = {
    nose: '<path d="M6 34V8h36v26" class="l"/><g transform="translate(24 21)"><rect x="-8" y="-13" width="16" height="27" rx="4" class="c"/><path d="M-6-2h12l-2-5h-8z" class="w"/><path d="M-7-12h5m4 0h5" class="h"/></g><path d="M24 46v-8m-4 4 4-4 4 4" class="a"/>',
    back: '<path d="M6 34V8h36v26" class="l"/><g transform="translate(24 21) rotate(180)"><rect x="-8" y="-14" width="16" height="27" rx="4" class="c"/><path d="M-6-3h12l-2-5h-8z" class="w"/><path d="M-7-13h5m4 0h5" class="h"/></g><path d="M24 46v-8m-4 4 4-4 4 4" class="a"/>',
    side: '<path d="M44 2v44" class="l"/><rect x="29" y="-6" width="11" height="18" rx="3" class="g"/><rect x="29" y="37" width="11" height="18" rx="3" class="g"/><g transform="translate(34.5 24.5)"><rect x="-5.5" y="-9.5" width="11" height="19" rx="3" class="c"/><path d="M-4-2h8l-1-3h-6z" class="w"/></g><path d="M10 14v10q0 7 12 7m-4-4 4 4-4 4" class="a"/>'
  };
  const icon = k => `<svg viewBox="0 0 48 48" aria-hidden="true">${ICO[k]}</svg>`, star = on => `<svg viewBox="0 0 24 24" class="${on ? 'on' : ''}" aria-hidden="true"><path d="m12 2 3 6.6 7.2.8-5.4 4.8 1.5 7.100L12 17.7 5.7 21.300l1.5-7.100L1.8 9.4 9 8.600z"/></svg>`;

  let lv = null, car = null, prev = null, state = 'off', gas = 0, brake = false, keys = {}, hold = 0, touches = 0, shifts = 0, dir = 0, gear = 1, cool = 0, shake = 0, wheelHeld = false, acc = 0, cur = null, wrong = null, stay = 0, clock = 0, near = 0, told = false, was = [false, false];
  const best = () => { const m = A().mem; m.park = m.park && typeof m.park === 'object' ? m.park : {}; for (const k of TYPES) if (!Array.isArray(m.park[k])) m.park[k] = []; return m.park; };
  const open = (k, n) => n === 0 || (best()[k][n - 1] || 0) > 0;

  // ——— выбор уровня ———
  function menu() {
    state = 'off'; lv = null; A().mode('levels'); Scene.drive(); const b = best();
    $('#levels').innerHTML = `<div class="lv-top"><h1>${t('park')}</h1><button class="quit" id="lvHome">${t('home')}</button></div><p class="sub">${t('parkSub')}</p>` + TYPES.map((k, i) => `<section class="way"><h2>${icon(k)}<span>${t('ways')[i]}</span><button class="rnd" data-r="${k}">${t('rnd')}</button></h2><div class="tiles">${P.LEVELS[k].map((_, n) => { const s = b[k][n] || 0, o = open(k, n); return `<button data-w="${k}" data-n="${n}" ${o ? '' : 'disabled'} aria-label="${t('ways')[i]}, ${t('lvl', { n: n + 1 })}${s ? ', ' + t('starsof', { n: s }) : ''}"><b>${n + 1}</b><i>${[1, 2, 3].map(q => star(q <= s)).join('')}</i></button>`; }).join('')}</div></section>`).join('');
    $('#levels').scrollTop = 0; $('#lvHome').onclick = () => A().menu(); A().area();
  }
  $('#levels').onclick = e => { const b = e.target.closest('[data-w]'), r = e.target.closest('[data-r]'); if (b) play(b.dataset.w, +b.dataset.n); else if (r) play(r.dataset.r, -1); };

  // ——— начало уровня ———
  function play(type, n, spec) {
    const done = best()[type].filter(Boolean).length, seed = Math.floor(Math.random() * 2 ** 31), S = spec || (n < 0 ? P.random(type, done / 8, seed) : null); cur = { type, n, spec: S };
    // случайная расстановка иногда закрывает сам старт: тогда берём следующую
    for (let k = 0; k < 30; k++) { lv = P.make(type, n, seed + k, S); if (!P.touch(lv, lv.start, false)) break; }
    car = Object.assign({}, lv.start); prev = Object.assign({}, car); state = 'play'; touches = shifts = dir = hold = cool = shake = acc = stay = clock = near = 0; told = false; was = [false, false]; $('#hudTop').classList.remove('brief'); $('#pkTask').classList.remove('hot'); gear = 1; keys = {}; gas = 0; brake = wheelHeld = false; wrong = null; press.clear(); pads();
    for (let i = 0; i < 240; i++) P.live(lv, car, 1 / 60); // люди и машины уже в движении
    decorate(); A().mode('park'); hud(); Scene.park(view); area(); view.cut = 1;
    const S1 = lv.S, f = [t('places')[lv.p], ...[S1.wx, S1.ppl && 'ppl', S1.trf && 'trf'].filter(Boolean).map(k => t('feats')[k])];
    $('#pkName').textContent = t('ways')[TYPES.indexOf(type)] + ', ' + (n < 0 ? t('rnd').toLowerCase() : t('lvl', { n: n + 1 }).toLowerCase()); $('#pkTask').textContent = t('tasks')[TYPES.indexOf(type)]; $('#pkPlace').textContent = f.join(', ');
  }
  function hud() { $('#pkT').textContent = t('touch', { n: touches }); $('#pkS').textContent = t('shift', { n: shifts }); $('#pkT').className = touches ? 'hot' : ''; }
  function area() {
    const W = innerWidth, H = innerHeight, r = e => e.getBoundingClientRect(), top = r($('#hudTop')).bottom;
    if (state === 'end') { const q = r($('#pdone')); return Scene.free(q.width > W * .9 ? { x: 0, y: 0, w: W, h: q.top } : { x: 0, y: 0, w: q.left, h: H }); }
    const pad = $('#pad'), on = getComputedStyle(pad).display !== 'none'; if (!on) return Scene.free({ x: 0, y: top, w: W, h: H - top });
    if (W > H) { const a = r($('#wheel')).right, b = r($('#pedals')).left; Scene.free({ x: a, y: top, w: b - a, h: H - top }); } else Scene.free({ x: 0, y: top, w: W, h: r($('#wheel')).top - top });
  }

  // ——— управление ———
  const press = new Set(), KEY = { ArrowUp: 'f', KeyW: 'f', ArrowDown: 'r', KeyS: 'r', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'd', KeyD: 'd', Space: 'b' };
  addEventListener('keydown', e => { if (state === 'off' || !lv) return; if (e.code === 'Escape') return menu(); if (state !== 'play') return; if (e.code === 'KeyR' && !e.metaKey && !e.ctrlKey) return again(); const k = KEY[e.code]; if (k && !e.metaKey && !e.ctrlKey && !e.altKey) { keys[k] = 1; e.preventDefault(); } });
  addEventListener('keyup', e => { const k = KEY[e.code]; if (k) keys[k] = 0; }); addEventListener('blur', () => { keys = {}; press.clear(); pads(); });
  const pads = () => { for (const k of ['f', 'r']) $('#pk' + k).classList.toggle('on', press.has(k)); };
  for (const k of ['f', 'r']) { const b = $('#pk' + k), off = () => { press.delete(k); pads(); }; b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); press.add(k); pads(); }); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('contextmenu', e => e.preventDefault()); }
  { // руль: крутится пальцем, 200° в каждую сторону
    const w = $('#wheel'); let a0 = 0, s0 = 0, sum = 0; const ang = e => { const r = w.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)); };
    w.addEventListener('pointerdown', e => { if (!car) return; e.preventDefault(); w.setPointerCapture(e.pointerId); wheelHeld = true; a0 = ang(e); s0 = car.st; sum = 0; });
    w.addEventListener('pointermove', e => { if (!wheelHeld || !car) return; const a = ang(e); sum += P.wrap(a - a0); a0 = a; car.st = P.clamp(s0 + sum / (200 * Math.PI / 180) * C.STEER, -C.STEER, C.STEER); });
    const off = () => { wheelHeld = false; }; w.addEventListener('pointerup', off); w.addEventListener('pointercancel', off); w.addEventListener('contextmenu', e => e.preventDefault());
  }
  const again = () => cur && play(cur.type, cur.n, cur.spec); $('#pkAgain').onclick = e => { again(); e.currentTarget.blur(); }; $('#pkBack').onclick = menu;
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') document.documentElement.classList.add('touch'); }, true);

  // ——— ход времени ———
  function tick(dt) {
    acc = Math.min(acc + dt, .1); while (acc >= 1 / 120) { acc -= 1 / 120; sim(1 / 120); }
    $('#wheel').firstElementChild.style.transform = `rotate(${(car.st / C.STEER * 200).toFixed(1)}deg)`;
  }
  function sim(dt) {
    P.live(lv, car, dt); shake = Math.max(0, shake - dt * 4); cool = Math.max(0, cool - dt); if (state !== 'play') { P.step(car, 0, true, 0); return; } clock += dt;
    const f = keys.f || press.has('f'), r = keys.r || press.has('r'); gas = f && !r ? 1 : r && !f ? -1 : 0; brake = !!keys.b || !!(f && r); if (gas) gear = gas;
    const s = (keys.d ? 1 : 0) - (keys.l ? 1 : 0); if (s) car.st = P.clamp(car.st + s * 1.15 * dt * (car.st * s < 0 ? 1.7 : 1), -C.STEER, C.STEER); else if (!wheelHeld) car.st -= Math.sign(car.st) * Math.min(Math.abs(car.st), dt * 1.8 * Math.min(1, Math.abs(car.v) / 26)); // руль отпущен: на ходу колёса сами встают прямо, на месте — нет
    Object.assign(prev, car); P.step(car, gas, brake, dt);
    if (car.v) { const o = P.touch(lv, car); if (o && !((o.kind === 'ped' || o.kind === 'traffic') && P.hit(P.body(prev), o))) bump(o); }
    const d = Math.abs(car.v) > 7 ? Math.sign(car.v) : 0; if (d && dir && d !== dir) { shifts++; hud(); } if (d) dir = d;
    const ok = P.parked(lv, car) && Math.abs(car.v) < 1.5 && !gas; hold = ok ? hold + dt : 0; if (hold > .7) finish('');
    // стоит на месте, но не в ту сторону: подсказываем
    const T = lv.target, turned = Math.abs(car.v) < 1.5 && !gas && Math.abs(P.wrap(car.h - T.dir - Math.PI)) < .14 && P.corners(P.body(car)).every(p => P.inside(T, p, 4)); stay = turned ? stay + dt : 0;
    // почти встал, но криво или не до конца: говорим об этом прямо
    const B = P.body(car), askew = !ok && !gas && Math.abs(car.v) < 1.5 && Math.hypot(B.x - T.x, B.y - T.y) < 17 && Math.abs(P.wrap(car.h - T.dir)) < .6; near = askew ? near + dt : 0; say(near > .8);
    const hot = stay > .5 || near > .8, brief = clock > 5; $('#pkTask').classList.toggle('hot', hot);
    // на телефоне задание уходит, когда его уже прочитали, и возвращается, если машина стоит не так
    if (hot !== was[0] || brief !== was[1]) { was = [hot, brief]; $('#hudTop').classList.toggle('brief', brief); area(); }
  }
  const say = v => { if (v === told) return; told = v; $('#pkTask').textContent = v ? t('almost') : t('tasks')[TYPES.indexOf(cur.type)]; };
  function bump(o) {
    const v = Math.abs(car.v); car.x = prev.x; car.y = prev.y; car.h = prev.h; car.v = 0; if (o.kind === 'ped') { wrong = o; return finish('ped'); }
    if (!o.kind || o.kind === 'edge') return; // бордюр и край карты просто останавливают
    if (cool > 0 || v < 2) { cool = Math.max(cool, .35); return; } cool = .8; shake = reduce ? 0 : 1; touches++; wrong = o; hud(); if (touches >= 3) finish('touch');
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function finish(bad) {
    state = 'end'; car.v = 0; press.clear(); keys = {}; pads(); const { type, n } = cur, s = bad ? 0 : Math.max(1, 3 - (touches > 0) - (shifts > lv.par)), b = best(), first = !bad && n >= 0 && !b[type][n];
    if (!bad && n >= 0) { b[type][n] = Math.max(b[type][n] || 0, s); A().save(); }
    const L = LAW[type], rule = A().RULES[n < 0 ? L[Math.floor(Math.random() * L.length)] : L[n]], more = !bad && n >= 0 && n < 7;
    let h = bad ? `<h2 class="bad">${t(bad === 'ped' ? 'failped' : 'failtouch')}</h2>` : `<div class="stars" role="img" aria-label="${t('starsof', { n: s })}">${[1, 2, 3].map(q => star(q <= s)).join('')}</div><h2>${t('parked')}</h2>`;
    if (!bad) h += `<ul class="stat"><li class="${touches ? 'no' : 'ok'}">${t('touch', { n: touches })}</li><li class="${shifts > lv.par ? 'no' : 'ok'}">${t('shift', { n: shifts })}<span>${t('par', { n: lv.par })}</span></li></ul><div class="law"><p>${A().esc(rule.t[A().lang()])}</p>${A().facts(rule)}</div>`;
    h += `<div class="ends">${bad ? `<button class="go" data-do="again">${t('retry')}</button>` : `<button class="go" data-do="${more ? 'next' : n < 0 ? 'new' : 'menu'}">${t(more ? 'nextlvl' : n < 0 ? 'newrnd' : 'levels')}</button><button class="ghost" data-do="again">${t('retry')}</button>`}</div>${bad || more || n < 0 ? `<button class="quit${bad ? '' : ' up'}" data-do="menu">${t('levels')}</button>` : ''}`; void first;
    $('#pdone').innerHTML = h; A().mode('park parked'); area(); const g = $('#pdone .go'); setTimeout(() => { if (state === 'end') g.focus({ preventScroll: true }); }, 350);
  }
  $('#pdone').onclick = e => { const b = e.target.closest('[data-do]'); if (!b) return; const k = b.dataset.do; if (k === 'menu') menu(); else if (k === 'next') play(cur.type, cur.n + 1); else if (k === 'new') play(cur.type, -1); else again(); };
  addEventListener('resize', () => { if (state !== 'off') area(); });

  // ——— рисование ———
  const K = Scene.kit, LOOK = { lot: ['#a9c08a', '#646c75'], yard: ['#a9c08a', '#737a81'], street: ['#a9c08a', '#5d656e'], garage: ['#2c3238', '#8f969b'], old: ['#c9bda8', '#8b8478'] }, WALK = '#cfcbc2', LINE = 'rgba(244,244,238,.88)';
  let houses = [], deco = {};
  function decorate() {
    const w = lv.wx, snow = w === 'snow'; view.wx = w; view.ground = snow && lv.p !== 'garage' ? '#e8eef2' : LOOK[lv.p][0]; view.road = snow && lv.p !== 'garage' ? '#98a1a8' : /rain/.test(w) ? '#4d555d' : LOOK[lv.p][1]; houses = [];
    const h = K.hash, q = lv.seedColor; if (lv.p !== 'garage') for (const s of [1, -1]) { const near = lv.p === 'old' ? 16 : 52, x0 = edge(s) + near; for (let y = lv.bot - 420, i = 0; y < lv.top + 420; i++) { const L = 92 + h(q + i * 7 + s) * 40, W = 88 + h(q + i * 3 + s) * 26; if (lv.p !== 'lot' || h(q + i + s * 5) > .45) houses.push([s > 0 ? x0 : -x0 - W, y, W, L - (lv.p === 'old' ? 3 : 16), i + q % 7]); y += L; } }
    view.lamps = /night|dusk/.test(w) ? [-240, -60, 130, 300].map((y, i) => ({ x: (i % 2 ? 1 : -1) * (lv.A + 6), y })) : null;
  }
  // край площадки справа (s = 1) и слева (s = -1)
  function edge(s) { if (lv.type === 'side') return s > 0 ? lv.A + P.STRIP + 26 : lv.p === 'yard' ? lv.A + P.D + 26 : lv.p === 'old' ? lv.A + 24 : lv.A + P.STRIP + 26; if (lv.p === 'street' && s * lv.mir < 0) return lv.A + 24; return lv.A + P.D + (lv.S.ang ? 26 : 0) + 25; }
  const cars = new WeakMap(), look = o => { let a = cars.get(o); if (!a) cars.set(o, a = { c: '#fff', v: 0, path: { p: [[o.c * 7 + 3, o.c * 5 + 1]] } }); a.type = o.type; a.c = K.COL[o.c]; a.brake = o.brake; a.moving = o.moving; return a; };
  const poly = (r, m, fill, line, lw) => { const g = K.g, q = P.corners({ x: r.x, y: r.y, h: r.h, w: r.w + m * 2, l: r.l + m * 2 }); g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p.x, -p.y) : g.moveTo(p.x, -p.y)); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (line) { g.strokeStyle = line; g.lineWidth = lw || 2; g.stroke(); } };

  function draw(bl) {
    const g = K.g, { A: a, p, type } = lv, top = lv.top, bot = lv.bot, snow = lv.wx === 'snow', openTop = p !== 'garage' && p !== 'yard', yT = openTop || type === 'side' ? top + 700 : top, yB = p === 'garage' ? bot : bot - 700, side = snow ? '#dfe5e9' : WALK;
    if (p !== 'garage') { for (const s of [1, -1]) K.wr(s * a, yB, s * edge(s), yT, side); if (p === 'yard') ground(); } else K.wr(-edge(1) - 30, bot - 30, edge(1) + 30, top + 30, '#565e65');
    K.wr(-a, yB, a, yT, view.road);
    if (type === 'side') { for (const s of [1, -1]) { if (s < 0 && p !== 'street') continue; K.wr(s * a, yB, s * (a + P.STRIP), yT, view.road); g.setLineDash([12, 12]); g.strokeStyle = LINE; g.lineWidth = 2.2; g.beginPath(); g.moveTo(s * a, -yB); g.lineTo(s * a, -yT); g.stroke(); g.setLineDash([]); } if (p === 'yard') K.wr(-a, lv.y0 + 130, -a - P.D - 3, lv.y1 - 130, view.road); }
    else for (const s of [1, -1]) if (!(p === 'street' && s * lv.mir < 0)) K.wr(s * a, lv.y0, s * (edge(s) - 22), lv.y1, view.road);
    if (p === 'old') { g.strokeStyle = 'rgba(40,32,22,.13)'; g.lineWidth = 1.5; g.beginPath(); for (let y = Math.floor(bot / 13) * 13; y < top + 300; y += 13) { g.moveTo(-a, -y); g.lineTo(a + P.STRIP, -y); } g.stroke(); }
    if (p === 'garage') { for (let y = bot; y < top; y += 150) { const gr = g.createRadialGradient(0, -y - 70, 8, 0, -y - 70, 90); gr.addColorStop(0, 'rgba(255,244,214,.34)'); gr.addColorStop(1, 'rgba(255,244,214,0)'); g.fillStyle = gr; g.fillRect(-a, -y - 160, a * 2, 180); } }
    if (p === 'street') { g.setLineDash([22, 22]); g.strokeStyle = LINE; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -yB); g.lineTo(0, -yT); g.stroke(); g.setLineDash([]); }
    if (p === 'lot') for (const y of [bot + 60, top - 70]) arrow(0, y, 0);
    for (const k of lv.kerbs) { if (k.l > 1000) { K.wr(k.x > 0 ? k.x - k.w / 2 : k.x + k.w / 2, yB, k.x > 0 ? k.x - k.w / 2 + 3 : k.x + k.w / 2 - 3, yT, '#efece4'); continue; } poly(k, 0, p === 'garage' ? '#565e65' : side); K.wr(k.x > 0 ? k.x - k.w / 2 : k.x + k.w / 2, k.y - k.l / 2, k.x > 0 ? k.x - k.w / 2 + 3 : k.x + k.w / 2 - 3, k.y + k.l / 2, '#efece4'); }
    // разметка мест
    g.strokeStyle = LINE; g.lineWidth = 2.6; g.beginPath(); for (const b of lv.bays) { const q = P.corners(b); g.moveTo(q[0].x, -q[0].y); g.lineTo(q[1].x, -q[1].y); g.moveTo(q[3].x, -q[3].y); g.lineTo(q[2].x, -q[2].y); } g.stroke();
    for (const w of lv.walks) { if (type === 'side') K.zebraAt(w.y, -a, a, w.w); else { K.zebraAt(w.y, -a, a, w.w - 6); if (!lv.S.ang) for (const s of [1, -1]) if (!(p === 'street' && s * lv.mir < 0)) { K.wr(s * (a + 2), w.y - w.w / 2 + 2, s * (edge(s) - 24), w.y + w.w / 2 - 2, 'rgba(255,255,255,.16)'); } } }
    // цель
    const T = lv.target, ok = P.parked(lv, car); poly(T, -1, ok ? 'rgba(46,190,100,.55)' : 'rgba(246,197,43,.5)'); g.save(); g.translate(T.x, -T.y); g.rotate(T.dir); g.strokeStyle = ok ? '#e9fff0' : '#16222e'; g.lineWidth = 6; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (const y of [-8, 8]) { g.moveTo(-10, y + 5); g.lineTo(0, y - 5); g.lineTo(10, y + 5); } g.stroke(); g.lineCap = 'butt'; g.lineJoin = 'miter'; g.restore();
    if (state === 'play') guide();
    // препятствия
    for (const o of lv.obs) {
      if (o.kind === 'wall') poly(o, 0, '#3b434a', '#6b747b', 2); else if (o.kind === 'hedge') { for (let x = -o.w / 2 + 8; x < o.w / 2; x += 17) K.tree(o.x + x, o.y + Math.sin(x) * 2, 12, x); }
      else if (o.kind === 'pillar') { poly(Object.assign({}, o, { x: o.x + 3, y: o.y - 3 }), 0, 'rgba(0,0,0,.3)'); poly(o, 0, '#e8e3d2'); g.fillStyle = '#e0a81c'; g.fillRect(o.x - o.w / 2, -o.y - o.l / 2, 3.5, o.l); g.fillRect(o.x + o.w / 2 - 3.5, -o.y - o.l / 2, 3.5, o.l); }
      else if (o.kind === 'car') K.vehicle(look(o), o, 0);
      if (snow && o.kind === 'car') { g.save(); g.translate(o.x, -o.y); g.rotate(o.h); K.rr(-11, -1, 22, 18, 4); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill(); K.rr(-12, -27, 24, 11, 4); g.fill(); g.restore(); }
    }
    for (const m of lv.movers) if (m.on && m.kind === 'ped') K.vehicle(look(m), m, bl);
    for (const m of lv.movers) if (m.on && m.kind === 'traffic') K.vehicle(look(m), m, bl);
    me(bl);
    for (const h of houses) K.house(h[0], h[1], h[2], h[3], h[4]);
    if (p !== 'garage' && p !== 'old') for (const q of lv.trees) K.tree(q.s * (edge(q.s) + 8 + (q.x - lv.out) * .6), q.y, q.r, q.i);
  }
  function ground() { // конец двора: песочница, горка, лавочка и баки
    if (lv.type === 'side') return; const g = K.g, y = lv.top + 70; K.wr(-90, y - 40, 90, y + 60, lv.wx === 'snow' ? '#dbe3e4' : '#d9c79a'); K.rr(-74, -y - 44, 46, 46, 5); g.fillStyle = '#efe0b4'; g.fill(); g.strokeStyle = '#a4704a'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#c9202c'; g.fillRect(6, -y - 46, 12, 50); g.fillStyle = '#e9b52c'; g.fillRect(2, -y + 2, 20, 16); g.strokeStyle = '#3f6fa8'; g.lineWidth = 4; g.beginPath(); g.moveTo(40, -y - 44); g.lineTo(78, -y - 44); g.moveTo(50, -y - 44); g.lineTo(50, -y - 24); g.moveTo(68, -y - 44); g.lineTo(68, -y - 20); g.stroke(); g.fillStyle = '#26333f'; g.fillRect(45, -y - 26, 10, 5); g.fillRect(63, -y - 22, 10, 5);
  }
  function arrow(x, y, h) { const g = K.g; g.save(); g.translate(x, -y); g.rotate(h); g.fillStyle = LINE; g.fillRect(-2.5, -8, 5, 34); g.beginPath(); g.moveTo(0, -24); g.lineTo(11, -6); g.lineTo(-11, -6); g.fill(); g.restore(); }
  // Куда поедет машина с таким рулём
  function guide() {
    const c = Object.assign({}, car), g = K.g, L = [[], []], n = 26; if (gear < 0) { /* линии от заднего бампера */ } for (let i = 0; i <= n; i++) { const s = Math.sin(c.h), k = Math.cos(c.h), f = gear > 0 ? C.L - C.RO : -C.RO; [-15.5, 15.5].forEach((u, j) => L[j].push([c.x + k * u + s * f, c.y - s * u + k * f])); P.move(c, gear * 4.5); }
    for (const q of L) for (let i = 1; i < q.length; i++) { g.strokeStyle = `rgba(255,255,255,${(.85 * (1 - i / q.length)).toFixed(2)})`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(q[i - 1][0], -q[i - 1][1]); g.lineTo(q[i][0], -q[i][1]); g.stroke(); }
  }
  const ME = { type: 'car', me: true, c: '#0aa0dc', path: { p: [[0, 0]] } };
  function me(bl) {
    const g = K.g, b = P.body(car), sh = shake ? Math.sin(shake * 40) * shake * 2.5 : 0; b.x += sh; ME.brake = brake || gas * car.v < 0 || !gas && Math.abs(car.v) > 4; ME.haz = state === 'end' && touches >= 3;
    g.save(); g.translate(b.x, -b.y); g.rotate(b.h); g.fillStyle = '#14191e'; for (const [x, y, r] of [[-14, -19, car.st], [14, -19, car.st], [-14, 17, 0], [14, 17, 0]]) { g.save(); g.translate(x, y); g.rotate(r); K.rr(-3.5, -7, 7, 14, 2); g.fill(); g.restore(); } g.restore();
    K.vehicle(ME, b, bl); if (gear < 0 && state === 'play') { g.save(); g.translate(b.x, -b.y); g.rotate(b.h); g.fillStyle = '#fff'; g.fillRect(-7, 25, 4, 3); g.fillRect(3, 25, 4, 3); g.restore(); }
  }
  // Поверх всего: рамка цели и подсказка о близком препятствии
  function over(now) {
    const g = K.g, T = lv.target, ok = P.parked(lv, car), pulse = reduce ? 1 : .72 + .28 * Math.sin(now * 4); g.setLineDash(ok ? [] : [14, 8]); poly(T, -1, null, ok ? '#2ebe64' : `rgba(246,197,43,${pulse})`, 4); g.setLineDash([]);
    if (state === 'play') { const b = P.body(car); for (const o of [...lv.obs, ...lv.movers.filter(m => m.on)]) { if (o.kind === 'edge' || Math.hypot(o.x - b.x, o.y - b.y) > 140 && o.kind === 'car') continue; const q = P.near(b, o); if (q.d < 13) { K.disc(q.p.x, q.p.y, 6.5 - q.d * .2, q.d < 4 ? 'rgba(226,40,52,.95)' : q.d < 8 ? 'rgba(244,140,30,.9)' : 'rgba(246,197,43,.75)'); } } }
    if (hold > 0 && state === 'play') { const b = P.body(car); g.strokeStyle = '#2ebe64'; g.lineWidth = 6; g.beginPath(); g.arc(b.x, -b.y, 46, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, hold / .7)); g.stroke(); }
    if (state === 'end' && wrong && cur && !P.parked(lv, car)) { g.strokeStyle = '#e22834'; g.lineWidth = 5; g.beginPath(); g.arc(wrong.x, -wrong.y, wrong.kind === 'car' ? 44 : 22, 0, TAU); g.stroke(); }
  }
  const view = {
    ground: '#a9c08a', road: '#5d656e', wx: '', lamps: null, cut: 0, draw, over,
    lights: () => [...lv.movers.filter(m => m.on && m.kind === 'traffic').map(m => [Object.assign({}, look(m), { v: 1 }), m]), [ME, P.body(car)]],
    box(f, dt) {
      if (state !== 'off') tick(Math.min(dt, .05)); const b = P.body(car), T = lv.target, ar = f.w / Math.max(1, f.h); let dx = T.x - b.x, dy = T.y - b.y; const far = Math.min(1, 330 / Math.max(1, Math.hypot(dx, dy))); dx *= far; dy *= far;
      let w = Math.max(250, Math.abs(dx) + 170), h = Math.max(250, Math.abs(dy) + 170); if (w / h > ar) h = w / ar; else w = h * ar; return { x: b.x + dx / 2, y: b.y + dy / 2, w: Math.min(w, 1200), h: Math.min(h, 1200) };
    }
  };
  window.Parking = { menu, play, get lv() { return lv; }, get car() { return car; }, get state() { return state; }, get info() { return { touches, shifts, clock, hold }; }, sim, keys: k => { keys = k; } };
})();
