// Парковка: уровни, движение машины и столкновения. Без рисования, чтобы уровни можно было проверить отдельным скриптом.
// Координаты как в scene.js: x вправо, y вверх, угол h от «вверх» по часовой стрелке. 17 единиц — примерно метр.
(function (root) {
  const CAR = { L: 60, W: 31, WB: 36, RO: 13, MID: 17, STEER: .6, FWD: 78, REV: 52 }, D = 78, STRIP = 39, RAD = Math.PI / 180;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

  // ——— движение: x, y — середина задней оси ———
  function step(c, gas, brake, dt) {
    const top = gas > 0 ? CAR.FWD : CAR.REV, want = gas * top;
    if (brake || gas && c.v * gas < 0) c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 230 * dt);
    else if (gas) c.v += clamp(want - c.v, -58 * dt, 62 * dt);
    else c.v -= Math.sign(c.v) * Math.min(Math.abs(c.v), 85 * dt);
    move(c, c.v * dt);
  }
  function move(c, ds) { const dh = ds / CAR.WB * Math.tan(c.st), h = c.h + dh / 2; c.x += Math.sin(h) * ds; c.y += Math.cos(h) * ds; c.h = wrap(c.h + dh); }
  const body = c => ({ x: c.x + Math.sin(c.h) * CAR.MID, y: c.y + Math.cos(c.h) * CAR.MID, h: c.h, w: CAR.W, l: CAR.L });
  const wheels = c => { const s = Math.sin(c.h), k = Math.cos(c.h); return [[-13, 0], [13, 0], [-13, CAR.WB], [13, CAR.WB]].map(([a, b]) => ({ x: c.x + k * a + s * b, y: c.y - s * a + k * b })); };

  // ——— прямоугольники ———
  const corners = r => { const s = Math.sin(r.h), c = Math.cos(r.h), a = r.w / 2, b = r.l / 2; return [[a, b], [a, -b], [-a, -b], [-a, b]].map(([u, v]) => ({ x: r.x + c * u + s * v, y: r.y - s * u + c * v })); };
  const local = (r, p) => { const s = Math.sin(r.h), c = Math.cos(r.h), x = p.x - r.x, y = p.y - r.y; return { u: c * x - s * y, v: s * x + c * y }; };
  const inside = (r, p, m = 0) => { const q = local(r, p); return Math.abs(q.u) <= r.w / 2 + m && Math.abs(q.v) <= r.l / 2 + m; };
  function hit(a, b) {
    if (Math.hypot(a.x - b.x, a.y - b.y) > (Math.hypot(a.w, a.l) + Math.hypot(b.w, b.l)) / 2) return false;
    const A = corners(a), B = corners(b);
    for (const h of [a.h, a.h + Math.PI / 2, b.h, b.h + Math.PI / 2]) { const s = Math.sin(h), c = Math.cos(h), pr = P => { let lo = 1e9, hi = -1e9; for (const p of P) { const d = p.x * s + p.y * c; if (d < lo) lo = d; if (d > hi) hi = d; } return [lo, hi]; }, [l1, h1] = pr(A), [l2, h2] = pr(B); if (h1 <= l2 || h2 <= l1) return false; }
    return true;
  }
  // Ближайшие точки двух прямоугольников: для подсказки «рядом препятствие»
  function near(a, b) {
    const A = corners(a), B = corners(b); let best = { d: 1e9 };
    const seg = (p, q, r, flip) => { const dx = r.x - q.x, dy = r.y - q.y, t = clamp(((p.x - q.x) * dx + (p.y - q.y) * dy) / (dx * dx + dy * dy || 1), 0, 1), x = q.x + dx * t, y = q.y + dy * t, d = Math.hypot(p.x - x, p.y - y); if (d < best.d) best = { d, p: flip ? { x, y } : p }; };
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { seg(A[i], B[j], B[(j + 1) % 4], false); seg(B[i], A[j], A[(j + 1) % 4], true); }
    return best;
  }
  // Чего касается машина: корпус о предметы, колёса о бордюр
  function touch(lv, c, movers = true) {
    const b = body(c); for (const o of lv.obs) if (hit(b, o)) return o;
    if (movers) for (const m of lv.movers) if (m.on && hit(b, m)) return m;
    const W = wheels(c); for (const k of lv.kerbs) for (const p of W) if (inside(k, p)) return k;
    return null;
  }
  // Стоит ли машина на месте: все углы внутри и нос в нужную сторону
  function parked(lv, c) { const t = lv.target, tol = lv.type === 'side' ? 4 : 3; return Math.abs(wrap(c.h - t.dir)) < 9 * RAD && corners(body(c)).every(p => inside(t, p, tol)); }

  // ——— уровни: от просторных к тесным ———
  // p — где, w — ширина места, a — ширина проезда, nb — соседи (0 нет, 1 как повезёт, 2 с обеих сторон), gap — длина просвета, par — смены направления на три звезды
  const LEVELS = {
    nose: [
      { p: 'lot', w: 64, a: 160, nb: 0, par: 1 }, { p: 'lot', w: 56, a: 150, nb: 2, par: 1 }, { p: 'yard', w: 53, a: 136, nb: 2, par: 2 }, { p: 'lot', w: 50, a: 112, nb: 2, ang: 58, ppl: 1, par: 1 },
      { p: 'yard', w: 50, a: 126, nb: 2, ppl: 1, wx: 'dusk', par: 2 }, { p: 'garage', w: 48, a: 118, nb: 2, par: 2 }, { p: 'street', w: 46, a: 128, nb: 2, trf: 1, wx: 'rain', par: 3 }, { p: 'garage', w: 45, a: 104, nb: 2, ppl: 1, par: 4 }],
    back: [
      { p: 'lot', w: 64, a: 160, nb: 0, par: 2 }, { p: 'lot', w: 56, a: 144, nb: 2, par: 2 }, { p: 'yard', w: 52, a: 130, nb: 2, par: 3 }, { p: 'garage', w: 50, a: 120, nb: 2, par: 3 },
      { p: 'yard', w: 48, a: 118, nb: 2, ppl: 1, wx: 'snow', par: 3 }, { p: 'street', w: 47, a: 124, nb: 2, trf: 1, par: 3 }, { p: 'yard', w: 45, a: 108, nb: 2, ppl: 1, wx: 'nightrain', par: 4 }, { p: 'garage', w: 45, a: 98, nb: 2, ppl: 1, par: 5 }],
    side: [
      { p: 'street', gap: 190, a: 140, nb: 1, par: 2 }, { p: 'street', gap: 138, a: 136, nb: 2, par: 2 }, { p: 'yard', gap: 124, a: 128, nb: 2, par: 3 }, { p: 'street', gap: 116, a: 128, nb: 2, trf: 1, par: 3 },
      { p: 'yard', gap: 110, a: 118, nb: 2, ppl: 1, wx: 'dusk', par: 3 }, { p: 'street', gap: 104, a: 124, nb: 2, trf: 1, wx: 'rain', par: 4 }, { p: 'old', gap: 98, a: 104, nb: 2, ppl: 1, par: 5 }, { p: 'old', gap: 92, a: 96, nb: 2, trf: 1, wx: 'night', par: 6 }]
  };

  const rngOf = seed => { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

  function make(type, n, seed, spec) {
    const S = spec || LEVELS[type][n], r = rngOf(seed), R = (a, b) => a + (b - a) * r(), one = L => L[Math.floor(r() * L.length)], A = S.a / 2;
    const lv = { type, n, seed, S, p: S.p, wx: S.wx || '', A, D, obs: [], kerbs: [], movers: [], bays: [], walks: [], trees: [], par: S.par, mir: 1 };
    const van = () => r() < .14 && type !== 'side', car = (x, y, h, o) => lv.obs.push(Object.assign({ kind: 'car', type: 'car', x, y, h, w: 31, l: 60, c: Math.floor(r() * 8) }, o));
    if (type === 'side') side(); else rows();
    if (lv.mir < 0) flip(lv);
    lv.seedColor = Math.floor(r() * 1000);
    return lv;

    function rows() {
      const w = S.w, a = (S.ang || 90) * RAD, pitch = w / Math.sin(a), off = D / 2 + w / 2 / Math.tan(a), street = S.p === 'street', walkAt = S.ppl ? -1 : 99, WK = 34;
      // ряд мест: цель в y = 0, под ней при людях есть проход
      const row = (sgn, full) => {
        const list = []; let up = 0, dn = 0; for (let i = 0; i <= 4; i++) { list.push([i, up]); up += pitch; } for (let i = -1; i >= -4; i--) { dn -= pitch; if (i === walkAt - 1) dn -= WK; list.push([i, dn]); }
        for (const [i, y] of list) {
          const hd = sgn * a, cx = sgn * (A + Math.sin(a) * off), cy = y + Math.cos(a) * off, tgt = !full && i === 0, b = { x: cx, y: cy, h: hd, w, l: D, my: y, sgn }; lv.bays.push(b);
          if (tgt) { lv.target = { x: cx, y: cy, h: hd, w, l: D, dir: type === 'back' ? wrap(hd + Math.PI) : hd }; continue; }
          const close = !full && Math.abs(i) === 1, busy = close ? S.nb === 2 : S.nb === 0 ? r() < .35 && Math.abs(i) > 1 : r() < .82; if (!busy) continue;
          const v = van() && w > 47, W = v ? 35 : 31, L = v ? 76 : 60, sl = Math.max(0, (w - W) / 2 - 3.5), j = R(-sl, sl) * .8, d = R(-(D - L) / 2 + 1, (D - L) / 2 - 1), h = hd + R(-1.4, 1.4) * RAD + (r() < (S.ang ? .06 : .45) ? Math.PI : 0);
          car(cx + Math.cos(hd) * j + Math.sin(hd) * d, cy - Math.sin(hd) * j + Math.cos(hd) * d, h, v ? { type: 'van', w: 35, l: 76 } : {});
        }
        const y0 = dn - pitch / 2, y1 = up - pitch / 2, X = A + D + (S.ang ? 26 : 0) + 3;
        lv.kerbs.push({ x: sgn * (X + 11), y: (y0 + y1) / 2, h: 0, w: 22, l: y1 - y0 + 40 }); lv.y0 = Math.min(lv.y0 ?? 0, y0); lv.y1 = Math.max(lv.y1 ?? 0, y1);
        if (S.p === 'garage') for (const [i, y] of list) if (((i % 2) + 2) % 2 === 1 || i === 0 && S.w < 46) { const py = y + pitch / 2; if (py < y1 - 4) lv.obs.push({ kind: 'pillar', x: sgn * (A + 16), y: py, h: 0, w: 13, l: S.w < 46 ? 6 : 9 }); }
        if (S.p === 'garage') lv.obs.push({ kind: 'wall', x: sgn * (X + 14), y: (y0 + y1) / 2, h: 0, w: 18, l: y1 - y0 + 60 });
      };
      row(1, false); if (street) { lv.kerbs.push({ x: -(A + 12), y: 0, h: 0, w: 24, l: 1400 }); } else row(-1, true);
      const yw = -pitch * 1.5 - WK / 2; if (S.ppl) { lv.walks.push({ y: yw, w: WK }); lv.movers.push(walker(one(['ped', 'kid', 'old', 'ped']), yw + R(-5, 5), A + D * .8)); }
      // сторона места: mir = -1 отражает всю площадку, и место оказывается слева. На улице передом заезжают налево, пропуская встречных
      lv.mir = street ? (type === 'nose' ? -1 : 1) : r() < .5 && !S.ang ? -1 : 1;
      if (S.trf) lv.movers.push(driver(lv.mir * (-A / 2 - 3)));
      ends(street || S.p === 'lot');
      // движение правостороннее: машина всегда стартует справа от середины проезда, с какой бы стороны ни было место
      lv.start = { x: lv.mir * (street ? A * .5 + R(-3, 3) : Math.max(17, A * .3) + R(0, 5)), y: (S.ppl ? yw - 96 : -pitch - 126) + R(-10, 10), h: R(-2, 2) * RAD, v: 0, st: 0 };
      deco(A + D + (S.ang ? 26 : 0) + 30);
    }

    function side() {
      const g = S.gap, x = A + STRIP / 2, y0 = -330, y1 = 330; lv.strip = STRIP; lv.target = { x, y: 0, h: 0, w: STRIP, l: g, dir: 0 };
      for (const s of [1, -1]) { let y = s * (g / 2 + 30 + R(0, 2)); for (let i = 0; i < 4; i++) { if (i || S.nb === 2 || s > 0) car(x + R(-2.5, 2.5), y, R(-1.5, 1.5) * RAD); y += s * (60 + R(17, 34) + (r() < .2 ? 66 : 0)); } }
      lv.kerbs.push({ x: A + STRIP + 13, y: 0, h: 0, w: 24, l: 1400 });
      if (S.p === 'yard') { for (let i = -3; i <= 3; i++) { const y = i * 52 + R(-3, 3); lv.bays.push({ x: -(A + D / 2), y: i * 52, h: -90 * RAD, w: 52, l: D, my: i * 52, sgn: -1 }); if (r() < .8) car(-(A + D / 2) + R(-5, 5), y, (r() < .5 ? 90 : -90) * RAD); } lv.kerbs.push({ x: -(A + D + 14), y: 0, h: 0, w: 22, l: 420 }); }
      else if (S.p === 'old') lv.kerbs.push({ x: -(A + 12), y: 0, h: 0, w: 24, l: 1400 });
      else { lv.left = 1; for (let y = -320; y < 330; y += 60 + R(18, 40)) if (r() < .75) car(-x + R(-2, 2), y, Math.PI + R(-1, 1) * RAD); lv.kerbs.push({ x: -(A + STRIP + 13), y: 0, h: 0, w: 24, l: 1400 }); }
      lv.y0 = y0; lv.y1 = y1; const yw = -g / 2 - 200;
      if (S.ppl) { lv.walks.push({ y: yw, w: 34 }); lv.obs = lv.obs.filter(o => Math.abs(o.y - yw) > (o.x > 0 ? 50 : 34)); lv.bays = lv.bays.filter(b => Math.abs(b.y - yw) > 42); lv.movers.push(walker(one(['ped', 'old', 'kid', 'ped']), yw + R(-5, 5), A + STRIP + 16)); }
      if (S.trf) lv.movers.push(driver(-A / 2 - 2));
      ends(true);
      lv.start = { x: A * .42 + R(-4, 4), y: S.ppl ? yw - 88 : -g / 2 - 130 + R(-12, 12), h: 0, v: 0, st: 0 };
      deco(A + STRIP + 28);
    }

    // Концы проезда: где сквозной проезд, там просто граница карты
    function ends(open) {
      const y1 = lv.y1 + (open ? 90 : 44), y0 = Math.min(lv.y0, -300) - (open ? 60 : 30); lv.top = y1; lv.bot = y0; const k = open ? 'edge' : S.p === 'garage' ? 'wall' : 'hedge';
      lv.obs.push({ kind: k, x: 0, y: y1 + 10, h: 0, w: 2 * (A + 130), l: 20 }, { kind: S.p === 'yard' ? 'edge' : k, x: 0, y: y0 - 10, h: 0, w: 2 * (A + 130), l: 20 });
    }
    function deco(x) { lv.out = x; for (let i = 0; i < 9; i++) lv.trees.push({ s: r() < .5 ? 1 : -1, x: x + R(14, 34), y: R(lv.bot, lv.top), r: R(13, 22), i: Math.floor(r() * 99) }); }
    function walker(t, y, X) { const s = r() < .5 ? 1 : -1; return { kind: 'ped', type: t, x: s * X, y, h: -s * Math.PI / 2, w: 18, l: 18, X, dir: -s, v: { old: 24, kid: 52 }[t] || 38, rest: R(.5, 2.5), on: true, c: Math.floor(r() * 8) }; }
    function driver(x) { return { kind: 'traffic', type: one(['car', 'van', 'car', 'bike']), x, y: 1e4, h: Math.PI, w: 34, l: 64, v: 0, rest: R(1.5, 5), on: false, c: Math.floor(r() * 8) }; }
  }
  function flip(lv) { lv.mir = -1; const f = o => { o.x = -o.x; o.h = wrap(-o.h); if (o.dir !== undefined && o.kind !== 'ped') o.dir = wrap(-o.dir); if (o.kind === 'ped') o.dir = -o.dir; if (o.sgn) o.sgn = -o.sgn; }; [lv.start, lv.target, ...lv.obs, ...lv.kerbs, ...lv.bays, ...lv.movers].forEach(f); lv.trees.forEach(t => { t.s = -t.s; }); }

  // ——— люди и машины вокруг: пропускают вас, если вы уже на их пути ———
  function live(lv, c, dt, rnd = Math.random) {
    const b = body(c); for (const m of lv.movers) {
      if (m.kind === 'ped') {
        if (m.rest > 0) { m.rest -= dt; m.moving = false; if (m.rest <= 0) m.h = m.dir > 0 ? Math.PI / 2 : -Math.PI / 2; continue; }
        const lane = Math.abs(m.x + m.dir * 24) < lv.A + 6, block = hit(b, { x: m.x + m.dir * 24, y: m.y, h: 0, w: 46, l: 30 }) || lane && Math.abs(m.x) > lv.A - 8 && Math.abs(c.v) > 12 && Math.abs(b.y - m.y) < 90 && Math.sign(m.y - b.y) === Math.sign(c.v * Math.cos(c.h));
        m.moving = !block; if (block) { m.wait = (m.wait || 0) + dt; if (m.wait > 2.2) { m.wait = 0; m.dir = -m.dir; m.rest = .4; } continue; } m.wait = 0; // вы встали на пути: подождёт и пойдёт обратно, чтобы никто не стоял вечно
        m.x += m.dir * m.v * dt; if (m.x * m.dir > m.X) { m.x = m.dir * m.X; m.dir = -m.dir; m.rest = 1.5 + rnd() * 3; m.moving = false; }
      } else {
        if (!m.on) { m.rest -= dt; if (m.rest <= 0) { m.on = true; m.y = lv.top + 60; m.type = ['car', 'van', 'car', 'bike', 'car'][Math.floor(rnd() * 5)]; m.w = m.type === 'bike' ? 18 : m.type === 'van' ? 35 : 31; m.l = m.type === 'bike' ? 38 : m.type === 'van' ? 76 : 60; m.c = Math.floor(rnd() * 8); m.v = 0; } continue; }
        let gap = 1e9; if (b.y < m.y) for (const p of [...corners(b), b]) if (Math.abs(p.x - m.x) < m.w / 2 + 7) gap = Math.min(gap, m.y - m.l / 2 - p.y);
        const top = m.type === 'bike' ? 60 : 105, free = gap > 1e8, want = m.back && !free ? gap < 120 ? -26 : 0 : gap < 48 ? 0 : Math.min(top, (gap - 44) * 1.5); if (free) m.back = false; m.wait = !free && Math.abs(m.v) < 1 ? (m.wait || 0) + dt : 0; if (m.wait > 3.5 && gap < 110) m.back = true; // долго стоите у него на пути: сдаст назад и даст место
        m.v += clamp(want - m.v, -260 * dt, 70 * dt); m.brake = want < 20; m.y -= m.v * dt; m.moving = Math.abs(m.v) > 1; if (m.y < lv.bot - 60) { m.on = false; m.y = 1e4; m.rest = 3 + rnd() * 6; }
      }
    }
  }

  // Случайное место: каждый раз новое, трудность растёт вместе с пройденными уровнями
  function random(type, hard, seed) {
    const r = rngOf(seed), t = clamp(hard + (r() - .5) * .25, 0, 1), m = (a, b) => a + (b - a) * t, one = L => L[Math.floor(r() * L.length)], S = { nb: 2, par: Math.round(m(2, 5)), wx: one(['', '', '', 'rain', 'dusk', 'snow', 'night']) };
    if (type === 'side') Object.assign(S, { p: one(['street', 'yard', 'old']), gap: m(142, 96), a: m(138, 104) }); else Object.assign(S, { p: one(['lot', 'yard', 'garage', 'street']), w: m(58, 45), a: m(150, 108) });
    if (S.p === 'garage') S.wx = ''; if (S.p === 'street' || S.p === 'old') S.trf = r() < .6 ? 1 : 0; if (S.p !== 'street' && r() < .55) { S.ppl = 1; S.trf = 0; }
    return S;
  }

  root.Park = { CAR, LEVELS, D, STRIP, make, random, step, move, body, wheels, corners, inside, local, hit, near, touch, parked, live, wrap, clamp };
  if (typeof module !== 'undefined') module.exports = root.Park;
})(typeof window !== 'undefined' ? window : globalThis);
