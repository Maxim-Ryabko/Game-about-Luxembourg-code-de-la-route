// Сцена: вид сверху. Мировые координаты: x вправо, y вперёд по ходу. Машина игрока всегда едет «вверх».
(function () {
  const LW = 64, TAU = Math.PI * 2, N = 0, E = Math.PI / 2, S = Math.PI, W = -Math.PI / 2;
  const LEN = { car: 60, van: 76, bus: 142, sbus: 130, truck: 138, tanker: 138, garbage: 112, tram: 250, train: 900, moto: 38, bike: 36, amb: 78, fire: 116, police: 62, tractor: 58, ped: 14, kid: 12, old: 14, wheel: 26, horse: 46, deer: 34, ball: 10, cop: 14, skip: 70, heli: 120 };
  const SPD = { car: 150, van: 140, bus: 100, sbus: 100, truck: 95, tanker: 95, garbage: 0, tram: 130, moto: 160, bike: 62, amb: 240, fire: 230, police: 250, tractor: 55, ped: 58, kid: 62, old: 30, wheel: 26, horse: 30, deer: 120, ball: 60, train: 620, heli: 0 };
  const FOOT = { ped: 1, kid: 1, old: 1, wheel: 1, deer: 1, cop: 1, ball: 1 };
  const COL = ['#e9e6df', '#3f6fa8', '#8d9aa6', '#2f3b45', '#b9c94a', '#a6483c', '#f0f2f4', '#547a63'];
  const hash = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const ease = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

  // Путь по точкам, за концами продолжается прямой
  class Path {
    constructor(p) { this.p = p; this.l = [0]; for (let i = 1; i < p.length; i++)this.l[i] = this.l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); }
    at(s) {
      const p = this.p, l = this.l, n = p.length; let i = 1;
      if (s > 0) while (i < n - 1 && l[i] < s) i++;
      const a = p[i - 1], b = p[i], d = (l[i] - l[i - 1]) || 1, t = (s - l[i - 1]) / d;
      return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, h: Math.atan2(b[0] - a[0], b[1] - a[1]) };
    }
  }
  const line = (x, y, h) => new Path([[x, y], [x + Math.sin(h) * 100, y + Math.cos(h) * 100]]);
  const curve = (a, b, c, c2) => { const p = [a]; for (let i = 0; i <= 14; i++) { const t = i / 14, u = 1 - t; p.push([u * u * b[0] + 2 * u * t * c[0] + t * t * c2[0], u * u * b[1] + 2 * u * t * c[1] + t * t * c2[1]]); } const q = p[p.length - 1], r = p[p.length - 2], d = Math.hypot(q[0] - r[0], q[1] - r[1]); p.push([q[0] + (Math.abs(q[0] - r[0]) > Math.abs(q[1] - r[1]) ? Math.sign(q[0] - r[0]) * 200 : 0), q[1] + (Math.abs(q[1] - r[1]) >= Math.abs(q[0] - r[0]) ? Math.sign(q[1] - r[1]) * 200 : 0)]); return new Path(p); };
  // Сдвиги вбок: [[расстояние начала, длина, величина], ...]
  const shift = (x, y, list, dir = 1) => { const p = []; for (let d = 0; d <= 900; d += 12) { let o = 0; for (const [s, l, v] of list) o += v * ease((d - 12 - s) / l); p.push([x + o, y + d * dir]); } return new Path(p); };

  function profile(k, f) {
    const P = { n: 1, o: 1, med: 0, sh: 44, shT: 'park', side: 34, base: 'town', lw: LW };
    if (k === 'cy' || k === 'xc' || k === 'rail') Object.assign(P, { sh: 8, shT: 'edge', side: 0, base: 'country' });
    if (k === 'mw2' || k === 'mw3' || k === 'tun' || k === 'ramp') Object.assign(P, { n: k === 'mw3' ? 3 : 2, o: 2, med: 44, sh: k === 'ramp' ? 64 : 52, shT: k === 'ramp' ? 'accel' : 'hard', side: 0, base: k === 'tun' ? 'tunnel' : 'mw' });
    if (k === 'zone' || k === 'pz') Object.assign(P, { sh: 26, shT: 'none', side: 0, base: 'zone' });
    if (k === 'cyc') Object.assign(P, { sh: 10, shT: 'none', base: 'cyc' });
    if (k === 'stt' || k === 'xt') Object.assign(P, { med: 136, sh: 10, shT: 'none' });
    if (k === 'st2' || k === 'zb2') Object.assign(P, { n: 2, o: 2, sh: 8, shT: 'none' });
    if (k === 'xw') Object.assign(P, { lw: 104, sh: 6, shT: 'none' });
    if (k === 'out') Object.assign(P, { sh: 0, shT: 'none', side: 0 });
    if (k === 'xl' || k === 'rb') Object.assign(P, { sh: 8, shT: 'none' });
    if (k === 'yd') Object.assign(P, { lw: 56, sh: 78, shT: 'bays', side: 22, base: 'yard' }); // двор: проезд и места поперёк с обеих сторон
    if (f.lane === 'bus' && P.n === 1) Object.assign(P, { sh: 52, shT: 'bus' });
    if (f.lane === 'bike') Object.assign(P, { shT: 'bike' });
    if (f.bridge) Object.assign(P, { base: 'bridge', sh: 8, shT: 'none' });
    P.R = P.med / 2 + P.n * P.lw + P.sh; P.L = P.med / 2 + P.o * P.lw + P.sh;
    return P;
  }

  function parse(spec) {
    const t = spec.split(/\s+/), k = t[0], f = {}, act = [];
    for (const x of t.slice(1)) { if (x.includes('=')) { const i = x.indexOf('='); f[x.slice(0, i)] = x.slice(i + 1); } else { const [a, b] = x.split(':'), [s, turn] = b.split('>'); act.push({ type: a, slot: s, turn }); } }
    return { k, f, act };
  }

  // Чтобы машины не проезжали друг сквозь друга: сдвигаем момент старта, пока путь не станет свободным
  const run = (a, t) => { const d = t - a.delay; let s = a.s0 || 0; if (d > 0 && a.v) s += Math.min(a.v * (d < .6 ? d * d / 1.2 : d - .3), a.stopAt ?? 1e9); return a.path.at(s); };
  const spots = (a, p) => { const L = LEN[a.type] || 60, w = FOOT[a.type] ? 10 : a.type === 'bike' || a.type === 'moto' ? 10 : L > 85 ? 20 : 15, o = []; const h = Math.max(0, L / 2 - w), n = Math.max(1, Math.ceil(h / w)); for (let i = -n; i <= n; i++) o.push([p.x + Math.sin(p.h) * h * i / n, p.y + Math.cos(p.h) * h * i / n, w]); return o; };
  const meet = (sc, a, from, to) => { for (let t = from; t < to; t += .1) { const m = spots(sc.player, run(sc.player, t)), q = spots(a, run(a, t)); for (const x of m) for (const y of q) if (Math.hypot(x[0] - y[0], x[1] - y[1]) < x[2] + y[2] - 1) return t || .001; } return 0; };
  function settle(sc) {
    const P = sc.player, live = sc.actors.filter(a => a.type !== 'ball' || 1); sc.clash = [];
    if (sc.mode === 'stay') return;
    const late = sc.last; if (late) late.delay = 99;
    if (sc.mode === 'go' && !(sc.k === 'pk' && sc.actors.some(a => a.pre > 0))) { for (const a of live) { const b = a.delay; while (a.v && a.delay < b + 6 && meet(sc, a, 0, a.delay + 5)) a.delay += .2; if (sc.rb && a.delay > b) a.delay += .5; } }
    else { const b = P.delay; while (P.delay < b + 8 && live.some(a => meet(sc, a, 0, P.delay + 5))) P.delay += .2; if (P.delay >= b + 8) P.delay = b; else if (P.delay > b) P.delay += .15; }
    if (late) { late.delay = P.delay + .3; while (late.delay < P.delay + 4 && meet(sc, late, 0, P.delay + 5)) late.delay += .1; }
    for (const a of live) { const t = meet(sc, a, 0, P.delay + 5); if (t) sc.clash.push(a.type + '@' + t.toFixed(1)); }
  }

  function build(spec) {
    const { k, f, act } = parse(spec), P = profile(k, f);
    const cross = /^x[cstw]?$|^out$/.test(k), rb = k === 'rb', multi = P.n > 1;
    const has = s => act.find(a => a.slot === s);
    let v = f.v ? +f.v : 1; if (k === 'st2' && f.lane === 'bus') v = 2; if (k === 'ramp') v = 0;
    let px = P.med / 2 + (P.n - v + .5) * P.lw; if (k === 'xw') px = 74; if (k === 'xt' && f.t === 'L') px = P.med / 2 + 26;
    const strip = P.med / 2 + P.n * P.lw + P.sh / 2;
    if (k === 'pk' || f.edge) px = strip;
    const stopLine = cross ? -92 : k === 'xl' ? -46 : k === 'rail' ? -52 : -34;
    const zebra = k === 'zb' || k === 'zb2' || f.zeb;
    let sy = cross ? stopLine - 36 : k === 'xl' || k === 'rail' ? stopLine - 36 : zebra ? -72 : -110;
    if (f.mid) sy = -48; if (k === 'out') sy = -150; if (f.arrow) sy -= 66;
    const lead = act.find(a => /^[aA]0$/.test(a.slot)); if (lead) sy = stopLine - LEN[lead.type] - 54;
    if (has('x') || k === 'yd' && f.rev) sy = 0;
    const mode = f.do || 'wait', sc = { k, f, P, px, sy, cross, rb, zebra, stopLine, mode, actors: [], strip, T: 2.3, gaps: [] };
    const cond = mode === 'wait' || mode === 'train' ? 1 : 0; if (f.fa) sc.gaps.push([1, 34], [1, 58], [1, 10]);

    // путь игрока
    let pp, delay = { wait: 2.3, go: .15, slow: .1, follow: .1, pass: 1.3, around: 2.1, left: 1.2, right: 1, pull: .2, cleft: .3, cright: .3, stay: 1e9, train: 4.6 }[mode], pv = { slow: 95, follow: 50, go: 150, pass: 150 }[mode] || 135, stopAt = 1e9;
    if (mode === 'slow') { if (has('q')) pv = k === 'mw3' || k === 'tun' ? 90 : 26; if (k === 'ramp') { pv = 60; stopAt = 200; } if (f.works && has('rr')) pv = 62; }
    if (rb) {
      const r = 96, pts = [], ang = a => [Math.cos(a) * r, Math.sin(a) * r], d2 = Math.PI / 180;
      const ex = () => { for (const q of [[52, 104], [38, 128], [32, 160], [32, 400]]) pts.push(q); };
      if (f.in) { const a0 = has('X') ? 52 : f.t === 'O' ? 62 : has('R0') ? -18 : 8, a1 = f.t === 'O' ? 66 + 360 : 66; pts.push(ang((a0 - 4) * d2)); for (let a = a0; a <= a1; a += 5) pts.push(ang(a * d2)); ex(); pp = new Path(pts); sc.ring0 = true; }
      else { sy = sc.sy = -190; pts.push([32, sy]); for (const q of [[32, -150], [38, -126], [52, -100]]) pts.push(q); for (let a = -52; a <= 66; a += 5) pts.push(ang(a * d2)); ex(); pp = new Path(pts); }
    } else if (k === 'yd' && f.rev) { px = sc.px = P.lw + 40; pp = curve([px, 0], [66, 0], [28, 0], [28, -40]); pv = 46; stopAt = 128; sc.gaps.push([1, 0]); }
    else if (f.rev) { pp = curve([px, sy], [px, -76], [px, -32], [px - 44, -32]); pv = 60; stopAt = 190; }
    else if (mode === 'uturn') { const p = [[px, sy], [px, sy + 24]], c = (px + 32) / 2; for (let q = 10; q <= 180; q += 10) p.push([px - c + Math.cos(q * Math.PI / 180) * c, sy + 24 + Math.sin(q * Math.PI / 180) * c]); p.push([-32, sy - 300]); pp = new Path(p); pv = 80; delay = .8; }
    else if (cross && f.t === 'L') pp = k === 'xt' ? curve([px, sy], [px, -78], [px, 32], [-130, 32]) : act.some(a => a.turn === 'L') ? curve([px, sy], [px, -72], [-12, -22], [-80, 32]) : curve([px, sy], [px, -58], [px, 32], [-66, 32]);
    else if (cross && f.t === 'R') pp = curve([px, sy], [px, -72], [px, -32], [px + 46, -32]);
    else if (mode === 'pass') pp = shift(px, sy, [[0, 130, -LW * (act[0].type === 'bike' && k !== 'cy' ? .95 : 1)], [k === 'mw2' ? 5000 : (190 + (LEN[act[0].type] || 60)) / (1 - 46 / pv), 150, LW]]);
    else if (mode === 'around') pp = shift(px, sy, [[0, 95, -LW + 2], [270, 130, LW - 2]]);
    else if (mode === 'left') pp = shift(px, sy, [[10, 190, -LW]]);
    else if (mode === 'right' && has('rr') && k === 'mw2') { pp = shift(px, sy, [[290, 190, LW]]); pv = 170; delay = .1; }
    else if (f.hatch) { pp = line(P.R + 34, sy, .246); pv = 105; }
    else if (mode === 'right') pp = shift(px, sy, [[20, 190, v > 1 ? LW : (P.sh + P.lw) / 2]]);
    else if (mode === 'pull') { const o = k === 'x' ? 26 : k === 'yd' ? 9 : (P.sh > 40 ? (P.sh + P.lw) / 2 : 26); pp = shift(px, sy, [[0, k === 'x' ? 46 : 110, o]]); stopAt = k === 'x' ? 48 : 150; pv = 70; }
    else if (mode === 'cleft') { pp = shift(px, sy, [[0, 40, -15]]); stopAt = 42; pv = 34; }
    else if (mode === 'cright') { pp = shift(px, sy, [[0, 40, 15]]); stopAt = 42; pv = 34; }
    else if (k === 'pk' && mode === 'go') pp = shift(px, sy, [[0, 130, -(P.sh + P.lw) / 2]]);
    else pp = line(px, sy, N);
    sc.player = { type: 'car', me: true, path: pp, delay, v: pv, stopAt, pre: /^(pk|st)$/.test(k) && mode === 'stay' && (k === 'pk') ? 0 : 560 };
    if (k === 'pk' || has('x') || f.in || k === 'yd' && (f.rev || f.i && !act.length)) sc.player.pre = 0;
    if (f.in) sc.player.pre = 40;

    const add = (type, path, o = {}) => { const a = Object.assign({ type, path, pre: 0, v: SPD[type] ?? 100, delay: .1, c: COL[(sc.actors.length * 3 + spec.length) % COL.length] }, o); a.slot = a.slot || slot; sc.actors.push(a); return a; };
    let slot = ''; const hold = mode === 'go' ? 1.9 : .1; // если преимущество у игрока, остальные ждут
    for (const a of act) {
      const t = a.type === 'police' && /^(C|ck)$/.test(a.slot) ? 'cop' : a.type, L = LEN[t] || 60, st = slot = a.slot, foot = FOOT[t], up = sy + 30;
      const mv = SPD[t];
      if (cross || k === 'xl' || rb) {
        const tramx = 34, half = k === 'xl' ? 0 : 32;
        if (/^R\d?$/.test(st) && !rb) { const i = +(st[1] || 1) - 1, train = act.filter(q => /^R\d/.test(q.slot)).length; const x = k === 'xl' ? (f.lt === 'g' ? 60 : 105) + L / 2 : train ? (t === 'bike' ? 20 + i * 52 : i * Math.max(84, LEN[act.find(q => q.slot === 'R').type] + 18)) : 104 + L / 2; add(t, line(x, k === 'xs' ? 20 : half, W), { pre: 210, delay: hold }); }
        else if (st === 'L') sc.last = !(act.some(q => q.slot === 'R') && !f.s) ? null : 1, sc.lastTmp = add(t, line(-(104 + L / 2), -half, E), { pre: 210, delay: mode === 'go' ? hold : act.some(q => q.slot === 'R') ? .9 : hold });
        else if (st === 'F') {
          const x = t === 'tram' ? -tramx : -(P.med / 2 + 32), y0 = 100 + L / 2;
          const p = a.turn === 'R' ? curve([x, y0], [x, 72], [x, 32], [x - 46, 32]) : a.turn === 'L' ? curve([x, y0], [x, 72], [12, 22], [80, -32]) : line(x, y0, S);
          add(t, p, { pre: 230, blink: a.turn, delay: a.turn === 'L' ? .15 : .1 });
        }
        else if (st === 'A') add(t, line(px, 60, N), { delay: 0, pre: 60 });
        else if (st === 'A0') add(t, line(px, stopLine - 6 - L / 2, N), { delay: f.lt ? 1.1 : .1, pre: f.lt ? 0 : 560, sync: 1, brake: 1, v: f.lt ? 140 : 90 });
        else if (st === 'B') { if (t === 'tram') add(t, line(tramx, sy + 20 - L / 2, N), { pre: 330 }); else if (SPD[t] > 200) add(t, shift(px, sy - 62 - L / 2, [[0, 80, -30]]), { pre: 560, sync: 1, v: 200, delay: 1.3 }); else add(t, line(px, sy - 54 - L / 2, N), { pre: 560, sync: 1, delay: .8 }); }
        else if (st === 'C' && !rb) add('cop', line(0, 0, f.pose === 'I' ? E : S), { v: 0 });
        else if (st === 'Rf') add(t, line(620, half, W), { v: 240 });
        else if (st === 'C') { const r = 96, pts = []; for (let q = 172; q <= 338; q += 5) pts.push([Math.cos(q * Math.PI / 180) * r, Math.sin(q * Math.PI / 180) * r]); pts.push([112, -40], [150, -32], [420, -32]); add(t, new Path(pts), { s0: 26, pre: 26, v: t === 'bike' ? 80 : 125 }); }
        else if (st === 'R0') { const r = 96, pts = [[205, 32], [160, 32], [128, 36], [104, 50]]; for (let q = 34; q <= 148; q += 5) pts.push([Math.cos(q * Math.PI / 180) * r, Math.sin(q * Math.PI / 180) * r]); pts.push([-128, 36], [-160, 32], [-420, 32]); add(t, new Path(pts), { pre: 60, v: 120 }); }
        else if (st === 'X') add(t, line(70, 158, W), { pre: 0, v: 52 });
        else if (st === 'Q') for (let i = 0; i < 5; i++) add(i % 3 == 2 ? 'van' : 'car', line(px, (k === 'xl' ? 40 : 82) + 34 + i * 76, N), { delay: 1.1 + i * .02, v: 120, brake: 1 });
        else if (st === 'pr') add(t, line(P.R + 40, -76, N), { pre: 0 });
        else if (st === 'pl') { add(t, line(-P.L - 34, 40, S), { pre: 50 }); add('ped', line(-P.L - 52, -66, N), { pre: 20 }); }
        else if (st === 'cr') { const x = t === 'bus' ? strip : px + 34; add(t, line(x, sy + (t === 'bus' ? -52 : -14), N), { pre: 420, v: t === 'bus' ? 120 : 82 }); }
        else if (st === 'P') { add(t, line(px + 44, -84, W), { pre: 60, pram: 1 }); }
        else if (st === 'FL') add(t, line(24, stopLine - 40, N), { v: 0, blink: 'L', brake: 1 });
        else if (st === 'pc') add(t, line(strip, stopLine - 30, N), { v: 0 });
        continue;
      }
      const opx = -(P.med / 2 + P.lw / 2);
      if (k === 'yd' && /^(k2?|z|w|bo|bk|pb|cb|kb2?)$/.test(st)) {
        const G = (...q) => sc.gaps.push(...q), x1 = P.lw + 26;
        if (st === 'k' || st === 'k2') { const y = st === 'k' ? 6 : 26; add(t, line(x1 + (st === 'k' ? 0 : 20), y, st === 'k' ? W : 2.6), { v: cond ? mv : 0, delay: .25 }); G([1, 16]); }
        else if (st === 'z') { add(t, line(px + 4, 10, W), { pre: 40 }); G([1, 10], [-1, 10]); }
        else if (t === 'ball') { add(t, line(px + 12, 16, W), { pre: 60, v: 70 }); add('kid', line(x1 - 6, 18, W), { delay: .5 }); G([1, 16], [-1, 16]); }
        else if (st === 'w') { if (t === 'amb') G([1, 12]); add(t, line(px - 4, 92, N), { v: 0, haz: 1 }); add('ped', line(px + 26, 12, N), { v: 0, c: '#f08a1c' }); }
        else if (st === 'bo') { add(t, curve([P.lw + 39, 70], [70, 70], [28, 70], [28, 40]), { v: 44, pre: -16, s0: 0, back: 1, stopAt: 76, delay: mode === 'go' ? 2.4 : .2 }); G([1, 70]); }
        else if (st === 'bk') { add(t, line(P.lw + 39, sy + 6, -E), { v: 0 }); G([1, sy + 6]); }
        else if (st === 'pb') add(t, line(24, -44, N), { pre: 40, pram: 1 });
        else if (st === 'cb') add(t, line(28, -150, N), { pre: 170, v: 105 });
        else add(t, line(st === 'kb' ? 40 : 24, st === 'kb' ? 7 : -12, st === 'kb' ? 2.2 : -.7), { v: 0 });
        continue;
      }
      if (st === 'a') { const side = t === 'bike' ? 16 : 0; add(t, foot ? line(px - 24, sy + 130, N) : line(px + side, up + (mode === 'pass' ? 92 : 38) + L / 2, N), { pre: 560, sync: 1, delay: 0, v: mode === 'follow' ? 50 : mode === 'pass' ? Math.min(mv, 46) : Math.min(mv, 118) }); }
      else if (st === 'a1') add(t, line(px - 12, up + (mode === 'pass' ? 88 : 34) + L / 2, N), { pre: 560, sync: 1, delay: 0, v: 46, c: '#b9c94a' });
      else if (st === 'a2') add(t, line(px, up + 150 + L / 2, N), { pre: 560, sync: 1, delay: 0 });
      else if (st === 'a0') add(t, line(px, stopLine - 6 - L / 2, N), { pre: 560, sync: 1, delay: .8, brake: 1 });
      else if (st === 'o') add(t, line(opx, sy + 250, S), { pre: 330 });
      else if (st === 'ck') add('cop', line(P.R + 8, sy + 150, S), { v: 0 });
      else if (st === 'oc') { for (let i = 0; i < 4; i++) add(i == 1 ? 'van' : 'car', line(-39, sy + 90 + i * 84, S), { v: 26, pre: 60, delay: 0 }); add(t, line(5, sy + 225, S), { pre: 330, v: 170, delay: 2 }); }
      else if (st === 'hit') add(t, line(px + 27, sy + 60, .4), { v: 0, haz: 1 });
      else if (st === 'bz') { sc.last = 1; sc.player.delay = 2.6; sc.lastTmp = add(t, shift(px, sy - 60 - L / 2, [[0, 120, -36], [360, 140, 30]]), { pre: 560, sync: 1, v: 200 }); }
      else if (st === 'bs') add(t, shift(px, sy - 52 - L / 2, [[70, 110, (P.sh + P.lw) / 2]]), { pre: 560, sync: 1, v: 70, delay: .5, stopAt: 146 });
      else if (st === 'fx') add(t, curve([P.R + 74, 46], [P.R - 10, 46], [px, 46], [px, 130]), { v: 110, delay: .2 });
      else if (st === 'heli') add(t, line(4, sy + 212, .5), { v: 0 });
      else if (st === 'o0') add(t, line(opx - 6, 50, S), { v: 0, haz: 1 });
      else if (st === 'o2') add(t, line(opx, sy + 330, S), { pre: 200, delay: mode === 'go' ? 2.4 : .1 });
      else if (st === 'b' && mode === 'right') add(t, line(px, sy - 58 - L / 2, N), { pre: 560, sync: 1, v: 186, delay: .2 });
      else if (st === 'b' && f.pass) add(t, shift(px, sy - 56 - L / 2, [[0, 120, -LW], [420, 150, LW]]), { pre: 560, sync: 1, v: 260, delay: .7, blink: 'L' });
      else if (st === 'b') { const em = SPD[t] > 200; add(t, em ? shift(px, sy - 60 - L / 2, [[0, 120, multi ? -LW : -36], [360, 140, multi ? 0 : 30]]) : line(px, sy - 52 - L / 2, N), { pre: 560, sync: 1, v: em ? 250 : 130, delay: em ? .9 : mode === 'wait' ? 3.1 : .7 }); }
      else if (st === 'l') add(t, line(px - LW, sy + 30, N), { pre: 470 });
      else if (st === 'la') add(t, line(px - LW, zebra ? sy - 2 : sy + 80, N), { pre: 470, delay: zebra ? 2.6 : .1, brake: zebra });
      else if (st === 'lb') add(t, line(k === 'pk' ? P.med / 2 + P.lw / 2 : px - LW, sy - 62 - L / 2, N), { pre: 480, v: mode === 'left' && k === 'mw2' && f.works ? 60 : 210 });
      else if (st === 'rr' && f.works) add(t, shift(px + LW, sy + 74, [[20, 130, -LW]]), { pre: 560, sync: 1, v: 100, blink: 'L' });
      else if (st === 'rr') add(t, line(px + LW, sy + 40, N), { pre: 520, v: f.works ? 70 : 78, blink: f.works ? 'L' : 0 });
      else if (st === 'rrb') add('truck', line(px + LW, sy - 190, N), { pre: 520, v: 70 });
      else if (st === 'r') add(t, line(k === 'pk' ? px : strip, k === 'pk' ? up + 16 + L / 2 : zebra ? -30 - 8 - L / 2 : mode === 'pull' ? 124 : 60, N), { v: 0 });
      else if (st === 'r2') add(t, line(strip, 158, N), { v: 0 });
      else if (st === 'r3') add(t, line(k === 'pk' ? px : strip, k === 'pk' ? sy - 46 - L / 2 : -190, N), { v: 0 });
      else if (st === 'rl' || st === 'rl2') add(t, line(-strip, st === 'rl' ? 40 : 160, S), { v: 0 });
      else if (/^k[23x]?$/.test(st)) {
        const x = P.R + 13 + (st === 'k2' ? 15 : 0), y = st === 'k3' ? 104 : (zebra ? 0 : 10) + (st === 'k2' ? 20 : 0);
        add(t, line(st === 'k3' ? strip + 10 : x, y, W), { v: cond ? mv : 0, delay: .25 });
      }
      else if (/^z\d?$/.test(st)) add(t, line(px + (+(st[1] || 1) - 1) * 26, zebra ? 2 : 10, W), { pre: 40 });
      else if (st === 'zl') add(t, line(k === 'zb2' ? -30 : -44, zebra ? -6 : -8, E), { pre: 40 });
      else if (st === 's') { if (t === 'tram') add(t, line(34, f.zeb ? 164 : 40, N), { v: 0 }); else { const y = up + 60 + L / 2; add(t, cond ? shift(strip - 4, y, [[0, 130, px - strip + 4]]) : line(strip - 4, y, N), { v: cond ? 105 : 0, delay: .5, blink: t === 'bus' && cond ? 'L' : 0, haz: t === 'sbus' }); sc.busstop = y + L / 2 + 14; } }
      else if (st === 's0') { add(t, line(strip - 4, 20, N), { v: 0 }); sc.busstop = 100; }
      else if (st === 'w') { const y = sy + 175 + (L > 90 ? 26 : 0); if (t === 'ball') { add(t, line(px + 20, sy + 120, W), { pre: 60, v: 70 }); add('kid', line(P.R + 6, sy + 124, W), { delay: .5 }); add('car', line(strip, sy + 60, N), { v: 0 }); add('van', line(strip, sy + 186, N), { v: 0 }); } else add(t, line(px + (t === 'wheel' || t === 'horse' ? 12 : 0), y, N), { v: t === 'wheel' || t === 'horse' ? mv : 0, pre: 0, haz: t === 'garbage' || f.tri, lie: t === 'moto' }); if (f.tri) sc.tri = y - 78; if (t === 'garbage') { add('ped', line(px + 34, y - 74, N), { v: 0, c: '#f08a1c' }); } }
      else if (st === 'wo') add('skip', line(opx - 4, sy + 190, S), { v: 0 });
      else if (st === 'q') { const g = f.gap ? 15 : 0, corr = mode === 'cleft' || mode === 'cright'; for (let l = 1; l <= P.n; l++) for (let i = -2; i < 6; i++) { const x = P.med / 2 + (P.n - l + .5) * LW, left = l === P.n && P.n > 1; if (l === v && i < 1) continue; if (f.lane === 'bus' && l === 1) continue; if (k === 'st2' && l === 1 && f.lane) continue; const sx = (left ? -1 : 1) * 15, y = sy + (l === v ? 0 : 26) + i * 86; const ty = hash(l * 7 + i) > .78 ? 'van' : 'car'; const c = COL[Math.floor(hash(l * 3 + i * 5) * 8)]; add(ty, corr ? shift(x, y, [[0, 40, sx]]) : line(x + (left ? -g : g), y, N), { v: corr ? 34 : k === 'mw3' || k === 'tun' ? 90 : 26, stopAt: corr ? 42 : 1e9, delay: corr ? .2 + hash(i + l) * .3 : .1, brake: 1, c, pre: mode === 'slow' && !f.lane && k !== 'ramp' ? 560 : 0, sync: 1 }); } if (k === 'ramp') sc.actors = sc.actors.filter(z => Math.abs(z.path.p[0][0] - px) > 20); }
      else if (st === 'q1') for (let i = 0; i < 5; i++) add(i == 2 ? 'van' : 'car', line(px, 62 + i * 76, N), { v: 110, delay: 1 + i * .02, brake: 1 });
      else if (st === 'gap') add(t, line(P.med / 2 + (P.n - 1) * LW, sy - 460, N), { v: 270, delay: 1.5, pre: 0 });
      else if (st === 'side') add(t, line(k === 'pk' ? strip - (t === 'bike' ? 42 : 62) : strip, sy - 84, N), { pre: 260 });
      else if (st === 'tr') add(t, line(50, 60, N), { v: 0, haz: 1 });
      else if (st === 'pullout') add(t, curve([strip - 6, sy + 150], [strip - 14, sy + 150], [px, sy + 170], [px, sy + 230]), { v: 120, delay: 1, brake: 1 });
      else if (st === 'Q') for (let i = 0; i < 5; i++) add('car', line(px, 76 + i * 76, N), { v: 110, delay: 1 + i * .02, brake: 1 });
      else if (st === 'X') sc.trainGone = 1;
    }
    if (sc.last) sc.last = sc.lastTmp; settle(sc);
    sc.follow = !cross && !rb && /^(mw2|mw3|tun|cy|ramp)$/.test(k) && !/^(stay|pull|cleft|cright|wait)$/.test(mode);
    sc.fx = rb ? 0 : cross || k === 'xl' ? 0 : multi || P.med ? px * .55 : 14; sc.fy = cross && (lead || f.arrow) ? -66 : cross ? (k === 'out' ? -30 : -8) : k === 'xl' || k === 'rail' ? -30 : rb ? -20 : sy + 95;
    if (cross && act.some(a => a.slot === 'B' && SPD[a.type] > 200)) sc.fy = -52; if (multi && has('rl')) sc.fx = -22;
    if (k === 'yd') { sc.fx = f.rev ? 26 : 4; if (f.rev) sc.fy = -14; }
    if (f.hatch) sc.fx += 90;
    sc.view = rb ? 440 : cross ? 400 : /mw|ramp|tun/.test(k) ? 420 : 390;
    return sc;
  }

  // ——— рисование ———
  let cv, g, W0 = 0, H0 = 0, dpr = 1, sc = null, phase = 'idle', t0 = 0, now = 0, cam = { x: 0, y: 0, s: 1, cx: 0, cy: 0 }, free = null, night, nx, ansT = 0, reduce = false;
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  // мировые прямоугольники: y вверх
  const wr = (x1, y1, x2, y2, c) => rect(Math.min(x1, x2), -Math.max(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1), c);
  const dash = (x, y1, y2, d, w, c, skip) => { g.fillStyle = c; for (let y = Math.floor(y1 / d) * d; y < y2; y += d) if (!skip || !skip(y)) g.fillRect(x - w / 2, -y - d * .5, w, d * .5); };

  const LOOK = {
    town: { ground: '#a9c08a', road: '#5d656e', side: '#cfcbc2' }, country: { ground: '#93b56c', road: '#5a626a', side: '#93b56c' }, mw: { ground: '#8fb06e', road: '#555d66', side: '#8fb06e' },
    tunnel: { ground: '#2a3036', road: '#4a5159', side: '#2a3036' }, zone: { ground: '#d8c9b4', road: '#c4b29b', side: '#d8c9b4' }, cyc: { ground: '#a9c08a', road: '#8f5a50', side: '#cfcbc2' }, yard: { ground: '#a9c08a', road: '#737a81', side: '#cfcbc2' }, bridge: { ground: '#6f9fb4', road: '#5d656e', side: '#d6cdbb' }
  };

  function road() {
    const { P, k, f, cross, rb } = sc, y1 = cam.y - H0 / cam.s, y2 = cam.y + H0 / cam.s, xw = Math.abs(cam.x) + W0 / cam.s + 200;
    const wx = f.w || '', snow = wx === 'snow', C = Object.assign({}, LOOK[P.base]); if (snow) { C.ground = '#e8eef2'; if (P.base !== 'mw') C.road = '#8b949c'; C.side = '#dfe5e9'; } if (/rain/.test(wx)) { C.road = '#474f58'; }
    wr(-xw, y1, xw, y2, C.ground);
    if (P.base === 'tunnel') { wr(-P.L - 26, y1, P.R + 26, y2, '#6d747b'); }
    scenery(y1, y2, xw, snow);
    const T = /^(xs|out)$/.test(k), half = k === 'xs' ? 42 : 64, top = k === 'out' ? 0 : y2;
    const mk = '#f2f2ec', gap = cross ? (k === 'xs' ? 46 : 92) : k === 'rail' || k === 'xl' ? 46 : 0, inX = y => gap && y > -gap - 8 && y < gap;
    // тротуары и полотно
    if (P.side) { wr(-P.L - P.side, y1, -P.L, y2, C.side); wr(P.R, y1, P.R + P.side, y2, C.side); wr(-P.L - 3, y1, -P.L, y2, '#efece4'); wr(P.R, y1, P.R + 3, y2, '#efece4'); }
    if (cross && k !== 'xs') { if (P.base !== 'country') { wr(-xw, -half - 34, xw, half + 34, C.side); } wr(-xw, -half, xw, half, C.road); }
    if (k === 'xs') { wr(P.R - 2, -half - 24, xw, half + 24, C.side); wr(P.R - 4, -half, xw, half, C.road); }
    if (rb) { wr(-xw, -64 - 24, xw, 64 + 24, C.side); wr(-xw, -64, xw, 64, C.road); }
    if (k === 'out') { wr(-P.L, y1, P.R, -half, '#8a8f93'); wr(-xw, -half - 34, xw, -half, C.side); wr(-xw, half, xw, half + 34, C.side); g.fillStyle = C.ground; wr(-xw, half + 34, xw, y2, C.ground); scenery(half + 60, y2, xw, snow, true); }
    else wr(-P.L, y1, P.R, top, C.road);
    if (rb) { disc(0, 0, 166, C.side); disc(0, 0, 136, C.road); wr(-P.L + 40, -400, P.R - 40, -120, C.road); wr(-64, 120, 64, 400, C.road); wr(-400, -64, -120, 64, C.road); wr(120, -64, 400, 64, C.road); disc(0, 0, 58, '#e6e2d6'); disc(0, 0, 52, snow ? '#eef3f5' : '#7fa45c'); for (let i = 0; i < 6; i++) tree(Math.cos(i) * 26, Math.sin(i * 1.05) * 26, 13, i); disc(0, 0, 9, '#c94f4f'); }
    if (sc.wet) { }
    if (P.base === 'zone') { g.strokeStyle = 'rgba(90,70,50,.13)'; g.lineWidth = 2; g.beginPath(); for (let y = Math.floor(y1 / 32) * 32; y < y2; y += 32) { g.moveTo(-P.L, -y); g.lineTo(P.R, -y); } for (let x = -P.L; x <= P.R; x += 30) { g.moveTo(x, -y1); g.lineTo(x, -y2); } g.stroke(); if (k === 'pz') for (let y = Math.floor(y1 / 260) * 260; y < y2; y += 260) { disc(-P.L + 14, y, 15, '#b9aa92'); tree(-P.L + 14, y, 13, y); } return feats(C, mk, y1, y2, xw); }
    if (P.base === 'yard') { bays(y1, y2); return feats(C, mk, y1, y2, xw); }
    // трамвайные пути
    if (P.med > 100) { wr(-68, y1, 68, y2, snow ? '#dbe3e4' : '#86a863'); for (const x of [-34, 34]) { wr(x - 22, y1, x + 22, y2, 'rgba(210,205,190,.35)'); for (const r of [-13, 13]) wr(x + r - 1.6, y1, x + r + 1.6, y2, '#4b5157'); } wr(-69, y1, -66, y2, mk); wr(66, y1, 69, y2, mk); if (cross) { wr(-68, -64, 68, 64, C.road); for (const x of [-47, -21, 21, 47]) wr(x - 1.6, -64, x + 1.6, 64, '#343a40'); } }
    else if (P.med) { wr(-P.med / 2, y1, P.med / 2, y2, P.base === 'tunnel' ? '#6d747b' : C.ground); wr(-4, y1, 4, y2, '#b9bec2'); wr(-P.med / 2, y1, -P.med / 2 + 3, y2, mk); wr(P.med / 2 - 3, y1, P.med / 2, y2, mk); }
    else if (k !== 'out' && !rb) {
      const solid = f.line === 'solid', skip = y => inX(y);
      if (solid) { wr(-2, y1, 2, y2, mk); } else if (f.line === 'mix') { wr(-6, y1, -3, y2, mk); dash(4, y1, y2, 44, 3.4, mk); } else if (P.o > 1) { wr(-4, y1, -1.4, y2, mk); wr(1.4, y1, 4, y2, mk); } else dash(0, y1, y2, 44, 3.6, mk, skip);
      if (cross && !solid) wr(-1.8, -92 - 76, 1.8, -92, mk);
    }
    if (rb) { dash(0, y1, -200, 44, 3.6, mk); wr(-2, -196, 2, -148, mk); dash(0, 150, y2, 44, 3.6, mk); }
    if (cross) { g.fillStyle = mk; if (k !== 'xs') for (let x = -xw; x < xw; x += 44) if (Math.abs(x) > P.R + 30) g.fillRect(x, -1.8, 22, 3.6); }
    // разделение попутных полос
    for (const s of [1, -1]) { const n = s > 0 ? P.n : P.o; for (let i = 1; i < n; i++) { const x = s * (P.med / 2 + i * P.lw); if (f.works && s > 0 && P.med) continue; dash(x, y1, y2, P.med ? 74 : 44, 3.4, mk, y => sc.zebra && Math.abs(y + 14) < 46); } }
    for (const s of [1, -1]) {
      const e = s * (P.med / 2 + (s > 0 ? P.n : P.o) * P.lw);
      if (P.shT === 'hard' || (P.shT === 'accel' && s < 0)) wr(e - 1.8, y1, e + 1.8, y2, mk);
      if (P.shT === 'accel' && s > 0) { dash(e, y1, sy() + 330, 30, 5, mk); g.fillStyle = C.ground; g.beginPath(); g.moveTo(P.R + 2, -(sy() + 240)); g.lineTo(P.R + 2, -y2); g.lineTo(e + 14, -y2); g.lineTo(e + 14, -(sy() + 420)); g.fill(); }
      if (P.shT === 'edge') wr(e - 1.5, y1, e + 1.5, y2, mk);
      if (P.shT === 'park' && !cross && !sc.zebra) { g.fillStyle = 'rgba(255,255,255,.55)'; for (let y = Math.floor(y1 / 78) * 78; y < y2; y += 78) g.fillRect(s > 0 ? e : e - P.sh, -y - 1.2, P.sh, 2.4); dash(e, y1, y2, 26, 2.2, 'rgba(255,255,255,.55)'); }
      if (s > 0 && P.shT === 'bus') { dash(e, y1, y2, 30, 4, mk, inX); word('BUS', e + P.sh / 2, sy() - 90, 24); }
      if (s > 0 && P.shT === 'bike') { wr(e, y1, e + P.sh, y2, '#a4574b'); dash(e, y1, y2, 22, 3.4, mk); }
    }
    if (k === 'st2' && f.lane === 'bus') { wr(P.lw + 2, y1, P.lw * 2, y2, 'rgba(160,60,50,.35)'); word('BUS', P.lw * 1.5, sy() + 90, 28); word('BUS', P.lw * 1.5, sy() - 120, 28); }
    if (k === 'mw3' && f.lane === 'car') { wr(P.med / 2 + 2, y1, P.med / 2 + P.lw - 2, y2, 'rgba(40,120,190,.3)'); word('3+', P.med / 2 + P.lw / 2, sy() + 60, 32); }
    feats(C, mk, y1, y2, xw);
  }
  // места во дворе и машины на них; где по сюжету нужно пустое место, машины нет
  function bays(y1, y2) {
    const { P } = sc, st = 48; g.fillStyle = 'rgba(244,244,238,.85)'; for (let i = Math.floor(y1 / st) - 1; i <= y2 / st + 1; i++) for (const s of [-1, 1]) {
      const y = i * st + 10; g.fillRect(s > 0 ? P.lw : -P.lw - P.sh, -y - st / 2 - 1.3, P.sh, 2.6); const h = hash(i * 13 + s * 5 + sc.strip); if (h < .1 || sc.gaps.some(q => q[0] === s && Math.abs(q[1] - y) < 40)) continue;
      vehicle({ type: 'car', c: COL[Math.floor(h * 97) % 8] }, { x: s * (P.lw + 40 + (h - .5) * 9), y: y + (hash(i + s) - .5) * 6, h: h * 7 % 1 > .5 ? E : W }, 0);
    }
  }
  const sy = () => sc.sy;
  function word(t, x, y, z) { g.save(); g.translate(x, -y); g.scale(1, 1.7); g.fillStyle = '#f2f2ec'; g.font = `700 ${z}px Arial,sans-serif`; g.textAlign = 'center'; g.fillText(t, 0, 0); g.restore(); }
  function disc(x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, -y, r, 0, TAU); g.fill(); }
  function tree(x, y, r, i) { const w = sc.f.w; disc(x + 3, y - 4, r, 'rgba(20,30,20,.18)'); disc(x, y, r, w === 'snow' ? '#c9d6d8' : w === 'leaves' ? ['#c98b34', '#b8622c', '#d3a544'][Math.floor(hash(i) * 3)] : ['#5d8a4a', '#6b9852', '#4f7d45'][Math.floor(hash(i) * 3)]); disc(x - r * .25, y + r * .3, r * .55, w === 'snow' ? '#eef4f5' : 'rgba(255,255,255,.13)'); }
  function house(x, y, w, h, i) {
    const snow = sc.f.w === 'snow', c = snow ? '#f3f7f9' : ['#6c7681', '#596570', '#a4604a', '#7b858e', '#8d5342'][Math.floor(hash(i + 3) * 5)];
    rect(x + 5, -y - h + 6, w, h, 'rgba(20,25,35,.2)'); rect(x, -y - h, w, h, c); const hor = w > h; g.fillStyle = 'rgba(255,255,255,.13)'; hor ? g.fillRect(x, -y - h, w, h / 2) : g.fillRect(x, -y - h, w / 2, h); g.fillStyle = 'rgba(0,0,0,.25)'; hor ? g.fillRect(x, -y - h / 2 - .8, w, 1.6) : g.fillRect(x + w / 2 - .8, -y - h, 1.6, h);
    rect(x + w * .22, -y - h * .8, 9, 9, '#3e464e'); if (sc.f.w === 'night' || sc.f.w === 'nightrain') rect(x + w * .6, -y - h * .4, 8, 8, '#ffd97a');
  }
  function scenery(y1, y2, xw, snow, solo) {
    const { P, cross, rb, k } = sc; if (P.base === 'tunnel') return;
    const town = /town|zone|cyc|yard/.test(P.base) && k !== 'xl';
    if (P.base === 'bridge') { g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; for (let y = Math.floor(y1 / 60) * 60; y < y2; y += 60)for (const s of [-1, 1]) { const x = s * (180 + hash(y) * 160); g.beginPath(); g.moveTo(x, -y); g.quadraticCurveTo(x + 14, -y - 8, x + 28, -y); g.stroke(); } return; }
    const st = town ? 112 : 74, blk = cross || rb ? (k === 'xs' ? 80 : rb ? 170 : 108) : k === 'rail' || k === 'xl' ? 44 : 0;
    if (!town && P.base === 'country') for (let i = Math.floor(y1 / 420); i <= y2 / 420; i++)for (const s of [-1, 1]) if (hash(i * 5 + s) > .45 && !snow) { const x = s > 0 ? P.R + 120 : -P.L - 120 - 700; rect(x, -(i + 1) * 420 + 30, 700, 360, hash(i + s * 9) > .5 ? '#c9bf6d' : '#a5c37a'); }
    for (let i = Math.floor(y1 / st) - 1; i <= y2 / st + 1; i++)for (const s of [-1, 1]) for (let c = 0; c < Math.ceil((xw - 150) / (town ? 130 : 95)) && c < 9; c++) {
      const r = hash(i * 31 + s * 7 + c * 113), y = i * st + 8, e = (s > 0 ? P.R : P.L) + P.side + (town ? 16 : 40);
      if (solo ? y < 110 : blk && y + (town ? 96 : 10) > -blk && y - 10 < blk && !(k === 'xs' && s < 0)) continue;
      if (town) { const w = 84 + r * 24, x = s > 0 ? e + c * 132 : -e - c * 132 - w; if (P.base === 'zone' && c === 0 && r > .8) { tree(x + 40, y + 40, 24, i + c); continue; } if (r > .16) house(x, y, w, 78 + hash(i + c) * 18, i * 3 + c + s); else tree(x + 40, y + 44, 26, i + c); }
      else if (r > (P.base === 'mw' ? .5 : .4)) tree(s * (e + c * 95 + r * 40), y + hash(r * 99) * 40, 15 + r * 14, i * 9 + c);
    }
  }
  function zebraAt(y, x1, x2, h = 46) { g.fillStyle = '#f4f4ee'; for (let x = x1 + 5; x < x2 - 6; x += 18) g.fillRect(x, -y - h / 2, 10, h); }
  function feats(C, mk, y1, y2, xw) {
    const { P, k, f, cross, rb } = sc, own0 = P.med / 2, e = own0 + P.n * P.lw;
    if (cross) {
      const s = f.s || '', lights = f.lt; if (s === 'B1') { g.fillStyle = mk; for (let x = own0 + 4; x < e - 8; x += 15) { g.beginPath(); g.moveTo(x, 86); g.lineTo(x + 11, 86); g.lineTo(x + 5.5, 99); g.fill(); } } else if (s === 'B2') wr(own0 + 2, -96, e, -86, mk); else if (lights) wr(own0 + 2, -95, e, -89, mk);
      if (f.box) { g.strokeStyle = '#f0c93c'; g.lineWidth = 3; g.strokeRect(-62, -62, 124, 124); g.beginPath(); for (let i = -62; i <= 62; i += 25) { g.moveTo(i, -62); g.lineTo(62, -i); g.moveTo(-62, i); g.lineTo(-i, 62); g.moveTo(-i, -62); g.lineTo(-62, -i); g.moveTo(62, i); g.lineTo(i, 62); } g.stroke(); }
      if (f.arrow) { arrowMark(own0 + P.lw / 2, sc.stopLine - 34); }
      if (f.t === 'L' && sc.actors.some(a => a.type === 'ped')) { g.save(); g.rotate(-Math.PI / 2); zebraAt(P.L + 34 + 8, -64, 64, 40); g.restore(); }
      if (f.t === 'R' && f.lt === 'g' && sc.actors.some(a => a.type === 'ped')) { g.save(); g.rotate(Math.PI / 2); zebraAt(P.R + 40, -64, 64, 40); g.restore(); }
    }
    if (rb) { if (!f.in) { g.fillStyle = mk; for (let x = 4; x < 60; x += 15) { g.beginPath(); g.moveTo(x, 141); g.lineTo(x + 11, 141); g.lineTo(x + 5.5, 154); g.fill(); } } if (sc.actors.some(a => a.path.p[0][1] === 158)) zebraAt(158, -64, 64, 36); }
    if (sc.zebra) { const off = P.shT === 'park' ? 0 : 0; zebraAt(0, P.med > 100 ? P.med / 2 : -P.L - off, P.R + off, 48); if (P.med > 100) zebraAt(0, -P.L, -P.med / 2, 48); }
    if (k === 'xl') { wr(-xw, -28, xw, 28, '#8f959a'); for (const r of [-13, 13]) wr(-xw, r - 1.6, xw, r + 1.6, '#3b4147'); }
    if (k === 'rail') { wr(-xw, -30, -P.L, 30, '#a49b8d'); wr(P.R, -30, xw, 30, '#a49b8d'); g.fillStyle = '#6e5b48'; for (let x = -xw; x < xw; x += 20) if (x > P.R || x < -P.L - 8) g.fillRect(x, -22, 8, 44); wr(-P.L, -28, P.R, 28, '#777d82'); for (const r of [-14, 14]) wr(-xw, r - 2, xw, r + 2, '#33393f'); wr(2, -56, P.R - 8, -50, mk); }
    if (f.fs) { wr(P.R - 4, 12, P.R + P.side + 10, 82, C.road); wr(2, -34, e, -28, mk); }
    if (f.hose) { const y = f.hose === '1' ? 40 : +f.hose; for (const [w, c] of [[8, 'rgba(15,20,30,.25)'], [5, '#e8d9a8']]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(sc.strip, -y - 20); for (let x = sc.strip; x >= -P.L - P.side - 40; x -= 6) g.lineTo(x, -y - Math.sin(x / 19) * 9); g.stroke(); } }
    if (f.fa) { const x = P.lw + 2, y = 34, w = P.sh - 4, h = 92; g.save(); g.beginPath(); g.rect(x, -y - h / 2, w, h); g.clip(); g.fillStyle = C.road; g.fillRect(x, -y - h / 2, w, h); g.strokeStyle = '#d3202f'; g.lineWidth = 5; g.beginPath(); for (let i = -h; i < w + h; i += 20) { g.moveTo(x + i, -y + h / 2); g.lineTo(x + i + h, -y - h / 2); } g.stroke(); g.restore(); g.strokeStyle = '#d3202f'; g.lineWidth = 4; g.strokeRect(x, -y - h / 2, w, h); g.save(); g.translate(x + w / 2, -y); g.rotate(-Math.PI / 2); g.fillStyle = 'rgba(20,28,36,.85)'; rr(-42, -15, 84, 30, 4); g.fill(); g.fillStyle = '#fff'; g.font = '700 12px Arial'; g.textAlign = 'center'; g.fillText('ACCÈS', 0, -2); g.fillText('POMPIERS', 0, 11); g.restore(); }
    if (f.yline) wr(P.R - 1, y1, P.R + 5, y2, '#f3c614');
    if (f.livr) { const x = e, y = sy() + 60; g.strokeStyle = mk; g.lineWidth = 3; g.strokeRect(x + 2, -y - 110, 40, 110); g.beginPath(); g.moveTo(x + 2, -y); g.lineTo(x + 42, -y - 110); g.moveTo(x + 42, -y); g.lineTo(x + 2, -y - 110); g.stroke(); g.save(); g.translate(x - 5, -y - 55); g.rotate(-Math.PI / 2); g.fillStyle = mk; g.font = '700 15px Arial'; g.textAlign = 'center'; g.fillText('LIVRAISONS', 0, 0); g.restore(); }
    if (f.hatch) { const x = e, y = sy() + 60; g.fillStyle = C.road; g.beginPath(); g.moveTo(x, -(y - 300)); g.lineTo(P.R + 90, -(y + 340)); g.lineTo(P.R + 180, -(y + 340)); g.lineTo(P.R, -(y - 300)); g.fill(); g.strokeStyle = mk; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 9; i++) { g.moveTo(x + 4, -(y + i * 26)); g.lineTo(x + 8 + i * 11, -(y + 22 + i * 26)); } g.stroke(); }
    if (f.narrow) { for (const s of [-1, 1]) { const a = s * 62, b = s * (P.R + 34), y = sy() + 130; g.fillStyle = '#b8b2a4'; g.beginPath(); g.moveTo(b, -(y - 70)); g.lineTo(s * 40, -y); g.lineTo(s * 40, -(y + 110)); g.lineTo(b, -(y + 180)); g.fill(); house(s > 0 ? 46 : -46 - 90, y + 6, 90, 98, s + 4); } }
    if (f.bridge) { for (const x of [-P.L - P.side, P.R + P.side - 7]) { rect(x, -y2, 7, y2 - y1, '#a79a80'); g.fillStyle = '#8b7f68'; for (let y = Math.floor(y1 / 40) * 40; y < y2; y += 40) g.fillRect(x - 1, -y, 9, 9); } }
    if (f.works) {
      const Y = '#f3c614'; if (P.med) { const cl = f.v ? e - P.lw / 2 : e - P.lw / 2; const y = sy() + (f.v ? 110 : 190); wr(e - P.lw - 2, y1, e - P.lw + 2, y + 40, 'rgba(243,198,20,.9)'); g.fillStyle = '#5b5148'; g.fillRect(cl - 30, -(y + 420), 92, 330); for (let i = 0; i < 9; i++) cone(cl + 26 - Math.min(i, 5) * 11, y + i * 26); sigBoard(cl + 6, y + 130); }
      else { wr(18, y1, 22, y2, Y); g.strokeStyle = Y; g.lineWidth = 4; g.beginPath(); g.moveTo(2, -(sy() + 40)); g.lineTo(-22, -(sy() + 180)); g.lineTo(-22, -y2); g.stroke(); for (let i = 0; i < 9; i++) cone(P.R - 2 - Math.min(i, 4) * 5, sy() + 60 + i * 34); }
    }
    if (sc.tri) { g.fillStyle = '#d3202f'; g.beginPath(); const y = sc.tri; g.moveTo(sc.px, -(y + 15)); g.lineTo(sc.px + 13, -(y - 7)); g.lineTo(sc.px - 13, -(y - 7)); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(sc.px, -(y + 7)); g.lineTo(sc.px + 6, -(y - 3)); g.lineTo(sc.px - 6, -(y - 3)); g.fill(); }
    if (f.w === 'leaves') for (let i = 0; i < 90; i++) { const y = sy() - 260 + hash(i) * 760, x = -P.L + hash(i + 99) * (P.L + P.R); g.fillStyle = ['#c98b34', '#b8622c', '#8f4a22'][i % 3]; g.beginPath(); g.ellipse(x, -y, 5, 3, i, 0, TAU); g.fill(); }
    if (k === 'tun' || P.base === 'tunnel') for (let y = Math.floor(y1 / 120) * 120; y < y2; y += 120) { for (const x of [P.R - 14, -P.L + 14, 14 + P.med / 2]) { g.fillStyle = 'rgba(255,214,130,.9)'; g.fillRect(x - 2, -y - 12, 4, 24); } }
  }
  function station() { // крыша пожарной части рисуется поверх машины, которая ещё в гараже
    const x = sc.P.R + sc.P.side + 10; rect(x + 6, -132, 130, 172, 'rgba(20,25,35,.2)'); rect(x, -138, 130, 172, '#b3392f'); rect(x, -138, 130, 86, 'rgba(255,255,255,.12)');
    for (const y of [-26, 20, 54, 100]) wr(x - 2, y, x + 7, y + 26, '#f2f2ec'); g.fillStyle = '#fff'; g.font = '700 30px Arial'; g.textAlign = 'center'; g.fillText('112', x + 66, -86);
  }
  function smoke(x, y) { // горящая машина
    for (let i = 0; i < 7; i++) { const u = (now * .8 + i / 7) % 1; disc(x + Math.sin(i * 2.4 + now * 3) * 8, y + 14 + Math.cos(i * 1.7) * 9, 9 * (1 - u) + 2, i % 2 ? 'rgba(255,140,30,.85)' : 'rgba(255,205,60,.85)'); }
    for (let i = 0; i < 12; i++) { const u = (now * .22 + i / 12) % 1; disc(x + Math.sin(i * 2.1) * 14 + u * 46, y + 10 + u * 120, 10 + u * 30, `rgba(48,52,58,${.5 * (1 - u)})`); }
  }
  function cone(x, y) { disc(x + 2, y - 2, 6, 'rgba(0,0,0,.25)'); disc(x, y, 6, '#ef6a1f'); disc(x, y, 3.4, '#fff'); disc(x, y, 1.8, '#ef6a1f'); }
  function sigBoard(x, y) { rr(x - 24, -y - 9, 48, 18, 3); g.fillStyle = '#ef6a1f'; g.fill(); g.fillStyle = '#fff'; for (let i = -18; i < 20; i += 14) g.fillRect(x + i, -y - 9, 6, 18); }
  function arrowMark(x, y) { g.save(); g.translate(x, -y); g.strokeStyle = g.fillStyle = '#f2f2ec'; g.lineWidth = 6; g.beginPath(); g.moveTo(6, 30); g.lineTo(6, -4); g.quadraticCurveTo(6, -14, -6, -14); g.stroke(); g.beginPath(); g.moveTo(-4, -25); g.lineTo(-22, -14); g.lineTo(-4, -3); g.fill(); g.restore(); }

  // транспорт и люди: рисуются носом вверх
  function vehicle(a, p, bl) {
    const t = a.type, L = LEN[t]; g.save(); g.translate(p.x, -p.y); g.rotate(p.h);
    const body = (w, l, c, r = 7) => { g.fillStyle = 'rgba(15,20,30,.22)'; rr(-w / 2 + 3, -l / 2 + 4, w, l, r); g.fill(); g.fillStyle = c; rr(-w / 2, -l / 2, w, l, r); g.fill(); };
    const glass = (y, w, h, w2 = w) => { g.fillStyle = '#26333f'; g.beginPath(); g.moveTo(-w / 2, y); g.lineTo(w / 2, y); g.lineTo(w2 / 2, y + h); g.lineTo(-w2 / 2, y + h); g.fill(); };
    const lamps = (w, l) => { g.fillStyle = '#fff6cf'; g.fillRect(-w / 2 + 3, -l / 2 + .5, 6, 3.5); g.fillRect(w / 2 - 9, -l / 2 + .5, 6, 3.5); const on = a.brake && phase !== 'post' || a.me && phase === 'ask'; g.fillStyle = on ? '#ff3b30' : '#a8262b'; g.fillRect(-w / 2 + 2, l / 2 - 4, 7, 3.5); g.fillRect(w / 2 - 9, l / 2 - 4, 7, 3.5); const s = a.haz ? 'LR' : a.blink || ''; if (s && bl) { g.fillStyle = '#ffb020'; for (const q of s) for (const y of [-l / 2 + 1, l / 2 - 6]) g.fillRect(q === 'L' ? -w / 2 - 2.5 : w / 2 - 3, y, 6, 6); } };
    if (t === 'car' || t === 'police') {
      const c = a.me ? '#0aa0dc' : t === 'police' ? '#f5f7f9' : a.c; body(31, 60, c, 9);
      g.fillStyle = 'rgba(255,255,255,.18)'; rr(-12, -27, 24, 13, 4); g.fill(); glass(-13, 25, 10, 21); g.fillStyle = 'rgba(255,255,255,.14)'; rr(-11, -2, 22, 18, 3); g.fill(); glass(18, 21, 7, 24); g.fillStyle = '#26333f'; g.fillRect(-14.5, -2, 2.6, 18); g.fillRect(11.9, -2, 2.6, 18); g.fillStyle = c; g.fillRect(-19, -9, 4, 5); g.fillRect(15, -9, 4, 5);
      if (t === 'police') { g.fillStyle = '#1c55b8'; g.fillRect(-15, -24, 30, 6); g.fillStyle = '#d3202f'; g.fillRect(-15, 26, 30, 2); blue(-7, 5, bl); blue(7, 5, !bl); if (sc.f.panel) { g.fillStyle = '#10161b'; rr(-27, 13, 54, 16, 3); g.fill(); g.fillStyle = bl ? '#ffb020' : '#ff8a1c'; g.font = '700 12px Arial'; g.textAlign = 'center'; g.fillText('SUIVRE', 0, 25.5); } } lamps(31, 60); if (a.me) { g.fillStyle = '#ffd21f'; g.fillRect(-7, 27.6, 14, 3.4); }
    } else if (t === 'van' || t === 'amb') { const c = t === 'amb' ? '#f7f7f4' : a.c === '#2f3b45' ? '#e9e6df' : a.c; body(35, L, c, 7); glass(-L / 2 + 9, 29, 11, 26); g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(-14, -L / 2 + 26, 28, L - 34); if (t === 'amb') { g.fillStyle = '#d3202f'; g.fillRect(-17.5, -8, 3, 34); g.fillRect(14.5, -8, 3, 34); g.fillRect(-3, 4, 6, 20); g.fillRect(-10, 11, 20, 6); blue(-9, -14, bl); blue(9, -14, !bl); } lamps(35, L); }
    else if (t === 'bus' || t === 'sbus') { body(39, L, t === 'sbus' ? '#f2b518' : '#e9eef2', 6); if (t === 'bus') { g.fillStyle = '#0aa0dc'; g.fillRect(-19.5, L / 2 - 44, 39, 26); g.fillStyle = '#d3202f'; g.fillRect(-19.5, L / 2 - 50, 39, 5); } glass(-L / 2 + 3, 33, 8, 33); g.fillStyle = 'rgba(0,0,0,.12)'; rr(-11, -34, 22, 26, 3); g.fill(); rr(-11, 8, 22, 18, 3); g.fill(); if (t === 'sbus') { g.fillStyle = '#26333f'; g.font = '700 12px Arial'; g.textAlign = 'center'; g.fillText('SCHOUL', 0, 44); } lamps(39, L); }
    else if (t === 'truck' || t === 'tanker' || t === 'garbage') { body(39, L, t === 'tanker' ? '#c5ccd1' : t === 'garbage' ? '#e8842a' : '#dfe3e6', 5); g.fillStyle = t === 'garbage' ? '#f3f3ee' : a.c; rr(-19, -L / 2, 38, 28, 5); g.fill(); glass(-L / 2 + 5, 32, 8, 32); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(-19, -L / 2 + 28, 38, 4); if (t === 'tanker') { g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-6, -L / 2 + 36, 12, L - 44); g.fillStyle = '#ff8a00'; g.fillRect(-9, L / 2 - 9, 18, 8); } if (t === 'garbage') { g.fillStyle = '#5b636a'; g.fillRect(-17, L / 2 - 22, 34, 20); if (bl) { disc(-12, L / 2 - 30 ? 0 : 0, 0, '#fff'); g.fillStyle = '#ffc21a'; g.beginPath(); g.arc(-12, -L / 2 + 34, 5, 0, TAU); g.arc(12, -L / 2 + 34, 5, 0, TAU); g.fill(); } } lamps(39, L); }
    else if (t === 'fire') { body(39, L, '#c9202c', 5); glass(-L / 2 + 5, 32, 9, 32); g.fillStyle = '#e8ebee'; g.fillRect(-9, -26, 18, 78); g.fillStyle = '#8b949b'; for (let y = -22; y < 50; y += 9) g.fillRect(-9, y, 18, 2); blue(-12, -36, bl); blue(12, -36, !bl); lamps(39, L); }
    else if (t === 'tram') { body(41, L, '#eef1f3', 12); g.fillStyle = '#0aa0dc'; g.fillRect(-20.5, -L / 2 + 34, 3, L - 68); g.fillRect(17.5, -L / 2 + 34, 3, L - 68); glass(-L / 2 + 6, 28, 12, 33); g.fillStyle = '#d3202f'; g.fillRect(-20.5, -L / 2 + 25, 41, 4); g.fillStyle = '#6a737b'; for (const y of [-44, 40]) g.fillRect(-20.5, y, 41, 5); g.fillStyle = 'rgba(0,0,0,.13)'; for (const y of [-84, -10, 70]) { rr(-11, y - 14, 22, 30, 3); g.fill(); } g.strokeStyle = '#3e464e'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-9, 6); g.lineTo(0, -6); g.lineTo(9, 6); g.stroke(); }
    else if (t === 'train') { for (let i = 0; i < 4; i++) { const y = -L / 2 + i * 225; g.fillStyle = i % 2 ? '#dfe3e6' : '#c9202c'; rr(-22, y + 3, 44, 216, 8); g.fill(); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(-10, y + 24, 20, 170); } }
    else if (t === 'tractor') { body(22, 56, '#3f8f3a', 5); g.fillStyle = '#22282d'; rr(-20, 2, 11, 26, 4); g.fill(); rr(9, 2, 11, 26, 4); g.fill(); rr(-16, -26, 8, 15, 3); g.fill(); rr(8, -26, 8, 15, 3); g.fill(); g.fillStyle = '#d8dfe2'; rr(-9, -2, 18, 20, 3); g.fill(); if (bl) { g.fillStyle = '#ffc21a'; g.beginPath(); g.arc(0, 8, 4, 0, TAU); g.fill(); } }
    else if (t === 'skip') { body(40, 70, '#d9a21b', 3); g.fillStyle = '#6b5a45'; g.fillRect(-15, -30, 30, 60); g.fillStyle = '#8b7a62'; for (let i = 0; i < 7; i++) { g.fillRect(-12 + hash(i) * 18, -26 + i * 8, 9, 6); } }
    else if (t === 'moto' || t === 'bike') {
      if (a.lie) g.rotate(1.2); const m = t === 'moto'; g.strokeStyle = '#20272d'; g.lineCap = 'round'; g.lineWidth = m ? 7 : 3.2; g.beginPath(); g.moveTo(0, -L / 2 + 2); g.lineTo(0, L / 2 - 2); g.stroke(); g.lineWidth = 2.6; g.beginPath(); g.moveTo(-9, -8); g.lineTo(9, -8); g.stroke();
      if (a.lie) { g.rotate(-1.2); g.translate(26, 16); } g.fillStyle = m ? '#33414d' : a.c === '#e9e6df' || a.c === '#f0f2f4' ? '#c9447a' : a.c; g.beginPath(); g.ellipse(0, 2, 9.5, 8, 0, 0, TAU); g.fill(); g.lineWidth = 3.6; g.strokeStyle = g.fillStyle; g.beginPath(); g.moveTo(-7, 0); g.lineTo(-8, -8); g.moveTo(7, 0); g.lineTo(8, -8); g.stroke(); g.fillStyle = m ? '#e6e9eb' : '#fff'; g.beginPath(); g.arc(0, -2, 6, 0, TAU); g.fill(); g.fillStyle = m ? '#d3202f' : '#0aa0dc'; g.fillRect(-1.4, -8, 2.8, 12);
    } else if (t === 'horse' || t === 'deer') { const d = t === 'deer'; g.fillStyle = 'rgba(15,20,30,.2)'; g.beginPath(); g.ellipse(3, 3, d ? 7 : 10, L / 2 - 4, 0, 0, TAU); g.fill(); g.fillStyle = d ? '#a5703f' : '#6d4426'; g.beginPath(); g.ellipse(0, 3, d ? 7 : 10, L / 2 - 6, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, -L / 2 + 4, d ? 3.6 : 5, d ? 7 : 10, 0, 0, TAU); g.fill(); if (d) { g.strokeStyle = '#6b4526'; g.lineWidth = 2; g.beginPath(); g.moveTo(-2, -14); g.lineTo(-7, -21); g.moveTo(2, -14); g.lineTo(7, -21); g.stroke(); g.fillStyle = '#f4ead9'; g.beginPath(); g.arc(0, L / 2 - 4, 3, 0, TAU); g.fill(); } else { g.fillStyle = '#c9447a'; g.beginPath(); g.ellipse(0, 3, 10, 7, 0, 0, TAU); g.fill(); g.fillStyle = '#22282d'; g.beginPath(); g.arc(0, 1, 5.5, 0, TAU); g.fill(); } }
    else if (t === 'heli') {
      g.fillStyle = 'rgba(15,20,30,.2)'; g.beginPath(); g.ellipse(8, 8, 18, 34, 0, 0, TAU); g.fill();
      g.strokeStyle = '#8b949b'; g.lineWidth = 3; for (const x of [-20, 20]) { g.beginPath(); g.moveTo(x, -26); g.lineTo(x, 24); g.stroke(); }
      g.fillStyle = '#d3202f'; g.fillRect(-4, 20, 8, 52); g.fillRect(-13, 62, 26, 7); g.beginPath(); g.ellipse(0, -6, 17, 34, 0, 0, TAU); g.fill();
      g.fillStyle = '#26333f'; g.beginPath(); g.ellipse(0, -24, 12, 13, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.fillRect(-9, 0, 18, 5); g.fillRect(-2.5, -6.5, 5, 18);
      g.fillStyle = 'rgba(225,232,238,.28)'; g.beginPath(); g.arc(0, -6, 62, 0, TAU); g.fill(); g.strokeStyle = 'rgba(40,48,56,.75)'; g.lineWidth = 4; for (let i = 0; i < 4; i++) { const q = now * 9 + i * TAU / 4; g.beginPath(); g.moveTo(0, -6); g.lineTo(Math.cos(q) * 62, -6 + Math.sin(q) * 62); g.stroke(); } g.fillStyle = '#39424a'; g.beginPath(); g.arc(0, -6, 5, 0, TAU); g.fill();
    }
    else if (t === 'ball') { g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 6.5, 0, TAU); g.fill(); g.fillStyle = '#16222e'; g.beginPath(); g.arc(0, 0, 2.4, 0, TAU); g.fill(); }
    else { // люди
      const k = t === 'kid' ? .78 : 1, mov = a.moving, sw = mov ? Math.sin(now * 9 + (a.c.charCodeAt(1) || 0)) * 5 : 0; g.scale(k * 1.28, k * 1.28); g.fillStyle = 'rgba(15,20,30,.22)'; g.beginPath(); g.ellipse(2, 3, 11, 8, 0, 0, TAU); g.fill();
      if (t === 'wheel') { g.fillStyle = '#20272d'; g.fillRect(-13, -9, 4, 20); g.fillRect(9, -9, 4, 20); g.fillRect(-9, -2, 18, 12); } else { g.fillStyle = '#2b343c'; g.beginPath(); g.ellipse(-4, sw, 3.4, 5.6, 0, 0, TAU); g.ellipse(4, -sw, 3.4, 5.6, 0, 0, TAU); g.fill(); }
      if (a.pram) { g.fillStyle = '#7a4fa3'; rr(-8, -29, 16, 19, 5); g.fill(); g.fillStyle = '#f2d7c0'; g.beginPath(); g.arc(0, -21, 4, 0, TAU); g.fill(); }
      g.fillStyle = t === 'cop' ? '#1b2a52' : t === 'kid' ? ['#e2552f', '#f2b518', '#3b8fd0'][Math.floor(hash(a.path.p[0][0]) * 3)] : a.c === '#2f3b45' || a.c === '#8d9aa6' ? '#c9447a' : a.c; g.beginPath(); g.ellipse(0, 0, 11, 6.6, 0, 0, TAU); g.fill();
      if (t === 'cop' && sc.f.pose) copArms(sc.f.pose); else if (t === 'cop') { g.strokeStyle = '#1b2a52'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); if (sc.mode === 'go' || phase === 'post' && now - ansT > sc.player.delay - .4) { g.moveTo(9, 0); g.lineTo(24, -5 + Math.sin(now * 6) * 6); g.moveTo(-9, 0); g.lineTo(-22, 0); } else { g.moveTo(9, 0); g.lineTo(13, -20); g.moveTo(-9, 0); g.lineTo(-13, 5); } g.stroke(); g.fillStyle = '#d9e54a'; g.fillRect(-7, -5, 14, 10); if (sc.mode !== 'go' && !(phase === 'post' && now - ansT > sc.player.delay - .4)) { g.fillStyle = '#f2d7c0'; g.beginPath(); g.arc(13, -22, 4, 0, TAU); g.fill(); } }
      if (t === 'old') { g.strokeStyle = '#f4f4f0'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(10, -2); g.lineTo(13, -17); g.stroke(); }
      g.fillStyle = t === 'cop' ? '#f4f6f8' : t === 'old' ? '#e6e6e2' : ['#5a3a22', '#2c2320', '#b8843f', '#8d4b2b'][Math.floor(hash(a.path.p[0][1] + a.path.p[0][0]) * 4)]; g.beginPath(); g.arc(0, 0, 5.4, 0, TAU); g.fill(); if (t === 'cop') { g.fillStyle = '#1b2a52'; g.beginPath(); g.arc(0, 0, 2.6, 0, TAU); g.fill(); }
    }
    g.restore();
  }
  // жесты по статье 115: U рука вверх, T и I руки в стороны, D «медленнее», H диск
  function copArms(q) {
    const hand = (x, y) => { g.fillStyle = '#f2d7c0'; g.beginPath(); g.arc(x, y, 4, 0, TAU); g.fill(); }, arm = (a, b, c, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };
    g.strokeStyle = '#1b2a52'; g.lineWidth = 5; g.lineCap = 'round'; const w = Math.sin(now * 5) * 7, T = q === 'T' || q === 'I';
    if (q === 'T' && phase === 'post' && now - ansT > sc.player.delay - .5) g.rotate(Math.PI / 2); // повернулся: ваше направление открыто
    if (T) { arm(-9, 0, -25, 0); arm(9, 0, 25, 0); hand(-28, 0); hand(28, 0); }
    else if (q === 'D') { arm(9, 0, 17, -12 + w); hand(18, -15 + w); arm(-9, 0, -13, 5); }
    else { arm(9, 0, 13, -20); hand(13, -23); arm(-9, 0, -13, 5); }
    g.fillStyle = '#d9e54a'; g.fillRect(-7, -5, 14, 10);
    if (q === 'H') { g.fillStyle = '#d3202f'; g.beginPath(); g.arc(13, -28, 10, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(13, -28, 7, 0, TAU); g.fill(); g.fillStyle = '#d3202f'; g.fillRect(7, -29.6, 12, 3.2); }
  }
  function blue(x, y, on) { if (sc.f.quiet) on = 0; g.fillStyle = on ? '#3d8bff' : '#173a78'; rr(x - 5, y - 3, 10, 6, 2); g.fill(); if (on) { g.fillStyle = 'rgba(61,139,255,.28)'; g.beginPath(); g.arc(x, y, 26, 0, TAU); g.fill(); } }

  function light(x, y, st, post) {
    // светофор лицом к зрителю
    const { f } = sc, go = post > sc.player.delay - .35, bl = Math.floor(now * 2) % 2; let c = [0, 0, 0], ar = null;
    if (f.lt === 'r' || f.lt === 'rga') c[0] = 1; if (f.lt === 'g' || f.lt === 'gra') c[2] = 1; if (f.lt === 'o') c[1] = 1; if (f.lt === 'f') c[1] = bl; if (f.lt === 'rga') ar = '#31c46a'; if (f.lt === 'gra') ar = '#ff4038';
    if (phase === 'pre' && f.lt === 'o') { c = now - t0 > sc.T - .7 ? [0, 1, 0] : [0, 0, 1]; }
    if (post > 0 && !sc.actors.some(a => a.type === 'cop')) { if (f.lt === 'o') c = sc.mode === 'go' ? [post > 1 ? 1 : 0, post > 1 ? 0 : 1, 0] : go ? [0, 0, 1] : [1, 0, 0]; else if (f.lt === 'r' && go && sc.mode === 'wait') c = [0, 0, 1]; if (f.lt === 'gra' && go) ar = null; }
    g.save(); g.translate(x, -y); g.scale(1.25, 1.25); g.fillStyle = 'rgba(0,0,0,.25)'; rr(-9, -29, 22, 62, 6); g.fill(); g.fillStyle = '#1b2228'; rr(-11, -31, 22, 60, 6); g.fill();
    ['#ff4038', '#ffb020', '#31c46a'].forEach((q, i) => { const cy = -20 + i * 19; if (c[i]) { g.fillStyle = q + '44'; g.beginPath(); g.arc(0, cy, 14, 0, TAU); g.fill(); } g.fillStyle = c[i] ? q : '#3a444c'; g.beginPath(); g.arc(0, cy, 7.4, 0, TAU); g.fill(); });
    if (ar || f.lt === 'gra') { g.fillStyle = '#1b2228'; rr(13, 8, 24, 21, 5); g.fill(); g.strokeStyle = g.fillStyle = ar || '#3a444c'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(17, 18.5); g.lineTo(26, 18.5); g.stroke(); g.beginPath(); g.moveTo(25, 12); g.lineTo(33, 18.5); g.lineTo(25, 25); g.fill(); }
    if (f.tl) { g.fillStyle = '#1b2228'; rr(14, -31, 22, 24, 5); g.fill(); g.fillStyle = '#fff'; g.fillRect(23, -28, 4.5, 18); }
    g.restore();
  }
  function railStuff(post) {
    const { P, f } = sc, act = f.lt === 'rail'; let close = f.bar ? 1 : 0, on = act; if (act && !f.bar) close = phase === 'pre' ? 0 : phase === 'ask' ? (sc.f.do === 'stay' ? .0 : .22) : clamp(.22 + post * .9, 0, 1); if (post > 3.9 && sc.mode === 'train') { close = clamp(1 - (post - 3.9) * 1.6, 0, 1); on = false; }
    const b = Math.floor(now * 2.4) % 2;
    for (const s of [1, -1]) { const x = s * (P.R + 16), y = -s * 50; g.save(); g.translate(x, -y); g.fillStyle = '#4a525a'; g.fillRect(-6, -6, 12, 12); g.rotate((s > 0 ? -1 : 1) * 0); const len = 84 * close + 14; g.fillStyle = '#f5f5f2'; const dir = s > 0 ? -1 : 1; g.fillRect(dir > 0 ? 0 : -len, -3.5, len, 7); g.fillStyle = '#d3202f'; for (let i = 6; i < len - 6; i += 22) g.fillRect(dir > 0 ? i : -i - 11, -3.5, 11, 7); g.restore(); }
    g.save(); g.translate(P.R + 34, 84); g.fillStyle = '#1b2228'; rr(-22, -13, 44, 26, 6); g.fill(); for (const i of [0, 1]) { const o = on && b === i; if (o) { g.fillStyle = 'rgba(255,64,56,.3)'; g.beginPath(); g.arc(-10 + i * 20, 0, 16, 0, TAU); g.fill(); } g.fillStyle = o ? '#ff4038' : '#4a2626'; g.beginPath(); g.arc(-10 + i * 20, 0, 8, 0, TAU); g.fill(); } g.restore();
    if (act && sc.mode === 'train' && post > .9) vehicle({ type: 'train', c: '#fff' }, { x: 900 - (post - .9) * 640, y: 0, h: W }, 0);
    if (sc.trainGone && phase !== 'post') vehicle({ type: 'train', c: '#fff' }, { x: -P.L - 560, y: 0, h: W }, 0);
  }

  function pos(a, post) {
    let s = a.s0 || 0; a.moving = false;
    if (phase === 'pre') { const u = clamp((now - t0) / sc.T, 0, 1); if (a.me || a.sync) s -= a.pre * (1 - u) * (1 - u) * 1; else s -= a.pre * (1 - u); a.moving = a.pre > 0; }
    else if (phase === 'post') { const d = post - a.delay; if (d > 0 && a.v) { const r = .6, q = a.v * (d < r ? d * d / (2 * r) : d - r / 2); s += Math.min(q, a.stopAt ?? 1e9); a.moving = q < (a.stopAt ?? 1e9); } }
    const p = a.path.at(s); if (a.back) p.h += S; return p;
  }

  function custom() {
    const o = sc.park, f0 = free || { x: 0, y: 0, w: W0, h: H0 }, b = o.box(f0, dt), k = o.cut ? (o.cut = 0, 1) : 1 - Math.exp(-dt * 5);
    cam.s += (clamp(Math.min(f0.w / b.w, f0.h / b.h), .45, 2) - cam.s) * k; cam.cx += (f0.x + f0.w / 2 - cam.cx) * k; cam.cy += (f0.y + f0.h / 2 - cam.cy) * k; cam.x += (b.x - cam.x) * k; cam.y += (b.y - cam.y) * k;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = o.ground; g.fillRect(0, 0, W0, H0); g.save(); g.translate(cam.cx, cam.cy); g.scale(cam.s, cam.s); g.translate(-cam.x, cam.y);
    o.draw(Math.floor(now * 2.6) % 2); if (/night|dusk/.test(sc.f.w)) darkness(o.lights()); o.over(now); g.restore(); weather();
  }

  function frame() {
    if (!sc) return; if (sc.park) return custom(); const post = phase === 'post' ? now - ansT : 0, me = pos(sc.player, post);
    // камера
    const f0 = free || { x: 0, y: 0, w: W0, h: H0 }, wantS = Math.min(f0.w / sc.view, f0.h / (sc.view * .98)), k = reduce ? 1 : 1 - Math.exp(-dt * 6); cam.s += (clamp(wantS, .5, 1.8) - cam.s) * k; cam.cx += (f0.x + f0.w / 2 - cam.cx) * k; cam.cy += (f0.y + f0.h / 2 - cam.cy) * k;
    cam.x = sc.fx; let cy = sc.fy; if (phase === 'pre') cy += Math.min(0, me.y - sc.sy); if (sc.follow && phase === 'post') cy += Math.max(0, me.y - sc.sy); if (phase === 'idle') cy = me.y + 95; cam.y = cy;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#93b56c'; g.fillRect(0, 0, W0, H0); g.save(); g.translate(cam.cx, cam.cy); g.scale(cam.s, cam.s); g.translate(-cam.x, cam.y);
    road();
    const bl = Math.floor(now * 2.6) % 2, L = sc.actors.map(a => [a, pos(a, post)]);
    if (sc.busstop) { const x = sc.P.R + 16; rr(x - 9, -sc.busstop - 9, 18, 18, 3); g.fillStyle = '#1560a8'; g.fill(); g.fillStyle = '#fff'; g.font = '700 12px Arial'; g.textAlign = 'center'; g.fillText('H', x, -sc.busstop + 4.5); }
    const signs = (sc.f.s || '').split(',').filter(Boolean);
    L.filter(q => FOOT[q[0].type]).forEach(q => vehicle(q[0], q[1], bl)); L.filter(q => !FOOT[q[0].type]).forEach(q => vehicle(q[0], q[1], bl));
    if (sc.f.fs) station();
    if (sc.f.smoke) L.filter(q => /^(w|r)$/.test(q[0].slot)).forEach(q => smoke(q[1].x, q[1].y));
    if (sc.k === 'rail') railStuff(post);
    if (sc.f.trail) { const b = sc.player.path.at(0), y = me.y - 62; g.save(); g.translate(me.x, -y); g.fillStyle = '#39424a'; g.fillRect(-1.5, -36, 3, 14); g.fillStyle = 'rgba(15,20,30,.22)'; rr(-15, -22, 36, 58, 6); g.fill(); g.fillStyle = '#f4f1ea'; rr(-18, -26, 36, 58, 6); g.fill(); g.fillStyle = '#0aa0dc'; g.fillRect(-18, 10, 36, 5); g.fillStyle = 'rgba(0,0,0,.12)'; rr(-9, -14, 18, 16, 3); g.fill(); g.restore(); }
    const m = sc.player; if (sc.f.rev) me.h += S; m.blink = phase === 'idle' || phase === 'pre' && now - t0 < sc.T * .4 ? 0 : sc.f.t === 'L' ? 'L' : sc.f.t === 'R' ? 'R' : /left|pass|around|uturn/.test(sc.mode) && phase === 'post' ? 'L' : /^(right|pull)$/.test(sc.mode) && phase === 'post' || sc.rb && sc.f.in && phase === 'post' ? 'R' : 0; m.haz = (sc.f.i === '💨' || sc.f.i === '🦺') && phase !== 'pre' || (sc.mode === 'cleft' || sc.mode === 'cright') && phase !== 'pre';
    vehicle(m, me, bl);
    if (/night|dusk|tunnel/.test((sc.f.w || '') + sc.P.base) || sc.f.w === 'fog') darkness(L.concat([[m, me]]));
    // знаки и светофоры поверх темноты
    signs.forEach((s, i) => { const im = signImg(s), z = 58, x = sc.P.R + (sc.P.side || 30) / 2 + (sc.cross && sc.f.lt ? 72 : sc.f.hatch ? 165 : 24), y = sc.rb ? -170 : sc.cross ? sc.stopLine - 34 : sc.k === 'rail' ? -150 : sc.k === 'xl' ? -100 : sc.sy + 96; g.fillStyle = '#7d868d'; g.fillRect(x - 2, -y + z / 2 - 4, 4, 22); if (im.complete && im.naturalWidth) g.drawImage(im, x - z / 2, -y - z / 2, z, z); });
    if (sc.f.lt && sc.f.lt !== 'rail') light(sc.P.R + (sc.P.side || 24) / 2 + 10, sc.k === 'zb' ? -66 : sc.stopLine - 28, sc.f.lt, post);
    if (sc.f.sig) { const v = sc.f.sig === 'x' ? sc.px : sc.strip, y = sc.sy + 120 + (sc.follow && phase === 'post' ? 0 : 0); g.fillStyle = '#39424a'; g.fillRect(-20, -y - 4, sc.P.R + 40, 8); for (let i = 1; i <= sc.P.n + 1; i++) { const x = i > sc.P.n ? sc.strip : sc.P.med / 2 + (sc.P.n - i + .5) * LW, red = sc.f.sig === 'x' ? Math.abs(x - v) < 2 : false; if (i > sc.P.n && sc.f.sig === 'x') continue; g.fillStyle = '#10161b'; rr(x - 17, -y - 17, 34, 34, 4); g.fill(); g.strokeStyle = g.fillStyle = red ? '#ff4038' : '#31c46a'; g.lineWidth = 5; g.beginPath(); if (red) { g.moveTo(x - 9, -y - 9); g.lineTo(x + 9, -y + 9); g.moveTo(x + 9, -y - 9); g.lineTo(x - 9, -y + 9); g.stroke(); } else { g.moveTo(x, -y - 11); g.lineTo(x, -y + 3); g.stroke(); g.beginPath(); g.moveTo(x - 9, -y + 1); g.lineTo(x + 9, -y + 1); g.lineTo(x, -y + 12); g.fill(); } } }
    if (sc.f.i && phase !== 'pre' && phase !== 'idle') { const x = me.x - 46, y = -me.y - 46; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(me.x - 12, -me.y - 18); g.lineTo(x + 2, y + 20); g.lineTo(x + 20, y + 8); g.fill(); rr(x - 25, y - 25, 50, 50, 16); g.fill(); g.font = '27px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#16222e'; g.fillText(sc.f.i, x, y + 2); g.textBaseline = 'alphabetic'; }
    g.restore(); weather();
  }
  function darkness(L) {
    const w = sc.f.w || '', fog = w === 'fog', al = fog ? .74 : /night/.test(w) ? .66 : w === 'dusk' ? .34 : .3; const c = nx; c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, night.width, night.height); const q = night.width / W0; c.fillStyle = fog ? `rgba(222,228,230,${al})` : w === 'dusk' ? `rgba(60,40,80,${al})` : `rgba(8,14,38,${al})`; c.fillRect(0, 0, night.width, night.height); c.globalCompositeOperation = 'destination-out'; c.setTransform(q * cam.s, 0, 0, q * cam.s, q * (cam.cx - cam.x * cam.s), q * (cam.cy + cam.y * cam.s));
    if (fog) { const p = L[L.length - 1][1], gr = c.createRadialGradient(p.x, -p.y - 40, 30, p.x, -p.y - 40, 190); gr.addColorStop(0, 'rgba(0,0,0,.9)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(p.x - 220, -p.y - 260, 440, 440); }
    else for (const [a, p] of L) { if (FOOT[a.type] || a.type === 'skip' || a.type === 'horse' || a.lie || (a.v === 0 && !a.me && !a.haz)) continue; const len = LEN[a.type] || 60; c.save(); c.translate(p.x, -p.y); c.rotate(p.h); const gr = c.createRadialGradient(0, -len / 2, 4, 0, -len / 2, 190); gr.addColorStop(0, 'rgba(0,0,0,.95)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(-9, -len / 2 + 4); c.lineTo(-66, -len / 2 - 190); c.lineTo(66, -len / 2 - 190); c.lineTo(9, -len / 2 + 4); c.fill(); const g2 = c.createRadialGradient(0, 0, 6, 0, 0, len * .75); g2.addColorStop(0, 'rgba(0,0,0,.7)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(-len, -len, len * 2, len * 2); c.restore(); }
    if (!fog && /town|cyc|zone|yard/.test(sc.P.base) && !(sc.k === 'yd' && w === 'night')) for (let y = -600; y < 700; y += 220) for (const s of [-1, 1]) { const x = s * (s > 0 ? sc.P.R : sc.P.L), gr = c.createRadialGradient(x, -y, 4, x, -y, 105); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(x - 110, -y - 110, 220, 220); }
    for (const q of sc.lamps || []) { const gr = c.createRadialGradient(q.x, -q.y, 6, q.x, -q.y, 170); gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(q.x - 170, -q.y - 170, 340, 340); }
    g.save(); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.drawImage(night, 0, 0, W0, H0); g.restore();
  }
  function weather() {
    const w = sc.f.w || ''; if (/rain/.test(w)) { g.strokeStyle = 'rgba(205,222,236,.5)'; g.lineWidth = 1.4; g.beginPath(); for (let i = 0; i < 130; i++) { const x = hash(i) * (W0 + 60), y = (hash(i + 500) * H0 + now * 760) % (H0 + 40) - 20; g.moveTo(x, y); g.lineTo(x - 4, y + 17); } g.stroke(); }
    if (w === 'snow') { g.fillStyle = 'rgba(255,255,255,.92)'; for (let i = 0; i < 110; i++) { const x = (hash(i) * W0 + Math.sin(now + i) * 18 + W0) % W0, y = (hash(i + 77) * H0 + now * (45 + hash(i + 3) * 40)) % H0; g.beginPath(); g.arc(x, y, 1.4 + hash(i + 9) * 2, 0, TAU); g.fill(); } }
  }

  function size() { const r = cv.getBoundingClientRect(); W0 = r.width || innerWidth; H0 = r.height || innerHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W0 * dpr; cv.height = H0 * dpr; night.width = Math.ceil(W0 / 2); night.height = Math.ceil(H0 / 2); if (!cam.cx) { cam.cx = W0 / 2; cam.cy = H0 / 2; } }
  let dt = 0; const tick = ts => { dt = Math.max(0, ts / 1000 - now); now = ts / 1000; if (W0) frame(); requestAnimationFrame(tick); };
  window.Scene = {
    init(c) { cv = c; g = cv.getContext('2d'); night = document.createElement('canvas'); nx = night.getContext('2d'); reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; size(); addEventListener('resize', size); requestAnimationFrame(tick); },
    load(spec, idle) { sc = build(spec); if (idle) { sc.player.path = line(sc.px, 0, N); sc.player.delay = 0; } now = performance.now() / 1000; t0 = now; phase = 'pre'; if (reduce) sc.T = .4; return sc.T * 1000; },
    ask() { phase = 'ask'; }, resolve() { phase = 'post'; ansT = now = performance.now() / 1000; },
    drive() { sc = build('st car:r car:r2 car:rl do=go'); sc.follow = true; sc.fx = 20; sc.player.delay = 0; sc.player.pre = 0; sc.player.v = 70; phase = 'post'; ansT = performance.now() / 1000; },
    park(o) { sc = { park: o, k: 'park', mode: '', f: { w: o.wx }, P: { base: 'park', R: 0, L: 0, side: 0 }, actors: [], player: {}, lamps: o.lamps }; phase = 'idle'; now = performance.now() / 1000; },
    kit: { get g() { return g; }, vehicle, tree, house, disc, rect, wr, rr, zebraAt, dash, hash, COL, LEN },
    free(r) { free = r; }, snap() { const f = free || { x: 0, y: 0, w: W0, h: H0 }; cam.cx = f.x + f.w / 2; cam.cy = f.y + f.h / 2; cam.s = clamp(Math.min(f.w / sc.view, f.h / (sc.view * .98)), .5, 1.8); }, build, still(t) { now = performance.now() / 1000; if (t != null) ansT = now - t; frame(); }
  };
})();
