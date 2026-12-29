// Дорожные знаки, нарисованные векторно. signSvg(код) возвращает строку <svg>.
(function () {
  const R = '#d3202f', B = '#1560a8', K = '#16222e', W = '#ffffff', Y = '#f6c52b';
  const svg = (inner, vb = '0 0 100 100') => `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="${vb}">${inner}</svg>`;
  const tri = s => `<path d="M50 8 95 88H5Z" fill="${R}" stroke="${R}" stroke-width="8" stroke-linejoin="round"/><path d="M50 24 82 81H18Z" fill="${W}"/>${s}`;
  const ring = s => `<circle cx="50" cy="50" r="47" fill="${R}"/><circle cx="50" cy="50" r="36" fill="${W}"/>${s}`;
  const box = (s, c = B) => `<rect x="4" y="4" width="92" height="92" rx="9" fill="${c}"/>${s}`;
  const txt = (t, x, y, z, c = K, w = 800) => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="${w}" font-size="${z}" text-anchor="middle" fill="${c}">${t}</text>`;
  const man = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="0" cy="-27" r="6" fill="${c}" stroke="none"/><path d="M0-17V4M0 4-9 26M0 4 10 26M0-14-12-2M0-14 12-4"/></g>`;
  const bike = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${c}" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"><circle cx="-17" cy="8" r="12"/><circle cx="17" cy="8" r="12"/><path d="M-17 8-7-10H11L17 8M-7-10 1 8 11-10M-17 8H1M-11-15H-3M11-10 9-17H16"/></g>`;
  const car = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><path d="M-26 6V-4L-18-6-12-17H10L18-6 26-3V6Z"/><circle cx="-14" cy="7" r="6"/><circle cx="14" cy="7" r="6"/></g>`;
  const bus = (x, y, k, c, w) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-28" y="-18" width="56" height="30" rx="4" fill="${c}"/><path d="M-23-13h11v11h-11zM-8-13H3V-2H-8zM7-13h11V-2H7z" fill="${w}"/><circle cx="-15" cy="13" r="6" fill="${c}"/><circle cx="15" cy="13" r="6" fill="${c}"/></g>`;
  const tram = (x, y, k, c, w) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9-34H9M0-34V-26" stroke="${c}" stroke-width="4" fill="none"/><rect x="-18" y="-26" width="36" height="46" rx="8" fill="${c}"/><rect x="-12" y="-19" width="24" height="17" rx="2" fill="${w}"/><circle cx="-9" cy="10" r="4" fill="${w}"/><circle cx="9" cy="10" r="4" fill="${w}"/><path d="M-14 20-20 30M14 20 20 30" stroke="${c}" stroke-width="4"/></g>`;
  const lim = n => ring(txt(n, 50, 66, 44));
  const arr = (x, up, c, w = 9) => up ? `<path d="M${x} 78V38" stroke="${c}" stroke-width="${w}"/><path d="M${x - 13} 42 ${x} 20 ${x + 13} 42Z" fill="${c}"/>` : `<path d="M${x} 22V62" stroke="${c}" stroke-width="${w}"/><path d="M${x - 13} 58 ${x} 80 ${x + 13} 58Z" fill="${c}"/>`;
  const S = {
    B1: () => `<path d="M50 92 5 12H95Z" fill="${R}" stroke="${R}" stroke-width="8" stroke-linejoin="round"/><path d="M50 76 18 19H82Z" fill="${W}"/>`,
    B2: () => `<path d="M31 3H69L97 31V69L69 97H31L3 69V31Z" fill="${R}"/><path d="M33 8H67L92 33V67L67 92H33L8 67V33Z" fill="none" stroke="${W}" stroke-width="3"/>${txt('STOP', 50, 61, 30, W)}`,
    B3: () => `<path d="M50 3 97 50 50 97 3 50Z" fill="${W}" stroke="${K}" stroke-width="2"/><path d="M50 18 82 50 50 82 18 50Z" fill="${Y}"/>`,
    B4: () => S.B3() + `<path d="M22 78 78 22M29 85 85 29M15 71 71 15" stroke="${K}" stroke-width="3"/>`,
    B5: () => ring(arr(36, true, R) + arr(64, false, K)),
    B6: () => box(arr(64, true, W) + arr(36, false, R)),
    A1: () => tri(`<path d="M44 76V60Q44 50 52 48 60 46 58 36" stroke="${K}" stroke-width="8" fill="none"/>`),
    A2: () => tri(`<path d="M26 76Q42 72 50 54 58 72 74 76Z" fill="${K}"/>`),
    A15: () => tri(man(46, 62, .62, K) + `<path d="M56 78Q66 62 76 78Z" fill="${K}"/>`),
    A23: () => tri(man(42, 62, .58, K) + man(60, 65, .48, K)),
    A24: () => tri(`<path d="M30 60 40 52 58 54 66 40 63 34M66 40 72 36M66 40 73 45M40 52 34 74M46 54 42 74M56 54 62 72M58 54 70 66" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    A25: () => tri(`<path d="M30 74V52M42 74V52M54 74V52M66 74V52M26 58H72M26 68H72" stroke="${K}" stroke-width="5"/>`),
    A28: () => tri(tram(50, 58, .62, K, W)),
    C1: () => `<circle cx="50" cy="50" r="47" fill="${R}"/><rect x="18" y="41" width="64" height="18" fill="${W}"/>`,
    C2: () => ring(''),
    C18: () => `<circle cx="50" cy="50" r="47" fill="${R}"/><circle cx="50" cy="50" r="37" fill="${B}"/><path d="M23 23 77 77" stroke="${R}" stroke-width="10"/>`,
    C19: () => S.C18() + `<path d="M77 23 23 77" stroke="${R}" stroke-width="10"/>`,
    C30: () => lim(30), C70: () => lim(70), C90: () => lim(90),
    D10: () => `<circle cx="50" cy="50" r="47" fill="${B}"/>${bus(50, 52, 1.1, W, B)}`,
    D10P: () => `<circle cx="50" cy="34" r="33" fill="${B}"/>${bus(50, 36, .76, W, B)}<rect x="12" y="71" width="76" height="27" rx="4" fill="${W}" stroke="${K}" stroke-width="2"/>${car(38, 88, .55, K)}${txt('≥3', 68, 91, 20)}`,
    D11: () => `<circle cx="50" cy="50" r="47" fill="${B}"/>${tram(50, 54, 1.15, W, B)}`,
    E9: () => `<rect x="3" y="24" width="94" height="52" rx="6" fill="${Y}" stroke="${K}" stroke-width="3"/>${txt('Mertert', 50, 50, 22)}${txt('Mäertert', 50, 67, 13, K, 400)}`,
    E11b: () => box(`<path d="M50 14 88 82H12Z" fill="${W}"/>` + man(41, 58, .5, K) + bike(60, 68, .42, K)),
    E21: () => box(`<circle cx="50" cy="26" r="15" fill="${R}"/>${txt('STOP', 50, 30, 10, W)}` + man(32, 66, .7, W) + man(66, 68, .6, W)),
    E18: () => box(bike(50, 36, 1.15, W) + car(50, 78, .8, W)),
    E25: () => box(man(30, 46, .75, W) + man(50, 52, .5, W) + `<path d="M62 50V30L76 18 90 30V50Z" fill="${W}"/>` + car(66, 80, .8, W)),
    E26: () => box(man(32, 46, .95, W) + car(66, 74, .85, W) + txt('20', 72, 40, 28, W)),
    E27: () => box(`<circle cx="50" cy="50" r="40" fill="${W}"/>` + man(42, 54, 1, B) + man(63, 59, .65, B)),
    EX: () => box(`<path d="M42 84V18M42 60Q46 44 68 28" stroke="${W}" stroke-width="10" fill="none"/><path d="M56 22 80 18 72 41Z" fill="${W}"/>`),
    HC: () => box(txt('P', 28, 46, 42, W) + `<g stroke="${W}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="54" cy="30" r="5" fill="${W}" stroke="none"/><path d="M55 40V58H72L80 76"/><path d="M47 52A16 16 0 1 0 70 74"/></g>`),
    DISC: () => box(txt('P', 28, 46, 42, W) + `<rect x="44" y="40" width="46" height="46" rx="4" fill="${W}"/><circle cx="67" cy="66" r="15" fill="none" stroke="${B}" stroke-width="3"/><path d="M67 66V56M67 66H75" stroke="${B}" stroke-width="3"/><path d="M61 44H73L67 51Z" fill="${B}"/>`)
  };
  window.signSvg = c => S[c] ? svg(S[c]()) : '';
  const cache = {};
  window.signImg = c => {
    if (cache[c]) return cache[c];
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(signSvg(c));
    return cache[c] = im;
  };
})();
