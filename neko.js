// ネコの絵。姿勢は、マイブリッジの連続写真「Animal Locomotion」720 番（1887 年、パブリックドメイン）から読み取った関節の位置。
// 写真の 14 コマで走りの 1 周になる。種類と子猫は、同じ姿勢に体の比率と模様を掛けて作る。
const Neko = (() => {
  // 1 行 = 1 コマ。[進んだ距離, 地面の y, 胴の 5 か所 [x, 背中, 腹]（腰・腹・背・肩・首）, 頭 x y, しっぽ 4 点, 後ろ脚 2 本（ひざ・かかと・指の付け根・つま先）, 前脚 2 本（ひじ・手首・つま先）]
  // 胸の下でたたんだ前脚だけは、絵にすると胸に埋まって見えるので、写真より手先を少し下げてある。伸びきる所の奥の後ろ脚も、1 本に見えないよう少し前へずらした
  const SHOTS = [
    [55, 448, 290, 180, 285, 400, 170, 308, 500, 190, 326, 610, 197, 338, 700, 214, 308, 783, 258, 250, 205, 170, 275, 100, 308, 38, 322, 365, 332, 262, 320, 300, 388, 283, 420, 375, 328, 268, 323, 324, 388, 312, 418, 575, 345, 605, 425, 645, 446, 650, 350, 770, 395, 830, 413],
    [55, 452, 325, 190, 300, 430, 168, 318, 520, 192, 333, 620, 210, 343, 705, 229, 315, 785, 268, 270, 225, 190, 300, 120, 325, 52, 328, 390, 335, 278, 325, 320, 393, 303, 425, 400, 330, 285, 330, 330, 392, 315, 422, 550, 355, 540, 425, 575, 450, 645, 360, 730, 425, 782, 450],
    [63, 452, 345, 185, 310, 460, 155, 318, 545, 180, 338, 630, 212, 350, 710, 233, 318, 785, 265, 270, 232, 190, 285, 120, 315, 52, 320, 440, 325, 350, 355, 415, 388, 440, 418, 450, 325, 356, 350, 425, 380, 452, 408, 545, 350, 500, 415, 515, 446, 605, 360, 650, 425, 700, 450],
    [54, 457, 375, 195, 320, 475, 160, 335, 560, 186, 345, 635, 238, 369, 715, 246, 330, 775, 275, 300, 222, 210, 250, 140, 295, 70, 318, 480, 335, 438, 398, 520, 412, 555, 430, 490, 330, 445, 385, 505, 425, 535, 445, 535, 355, 528, 395, 550, 425, 575, 370, 590, 430, 632, 455],
    [73, 457, 380, 197, 330, 475, 170, 345, 560, 195, 358, 640, 249, 378, 720, 244, 330, 775, 272, 310, 215, 240, 205, 170, 240, 98, 302, 500, 345, 435, 405, 535, 447, 575, 455, 505, 345, 442, 400, 560, 436, 595, 446, 570, 370, 592, 395, 595, 430, 555, 365, 540, 420, 578, 452],
    [75, 452, 370, 197, 330, 455, 178, 352, 545, 205, 358, 635, 252, 373, 710, 242, 326, 765, 262, 310, 205, 220, 188, 145, 200, 122, 262, 455, 350, 345, 412, 425, 445, 462, 450, 470, 350, 375, 395, 465, 440, 505, 447, 570, 385, 630, 398, 604, 424, 555, 375, 515, 420, 500, 445],
    [98, 455, 345, 213, 330, 430, 195, 362, 530, 232, 374, 630, 257, 380, 715, 237, 322, 770, 258, 290, 195, 210, 172, 130, 172, 100, 208, 400, 360, 285, 395, 380, 448, 428, 453, 415, 355, 300, 390, 398, 446, 440, 452, 602, 390, 670, 402, 642, 428, 552, 385, 602, 398, 588, 424],
    [110, 457, 325, 218, 330, 415, 210, 360, 515, 239, 377, 620, 246, 370, 710, 229, 312, 772, 250, 280, 200, 200, 172, 130, 150, 52, 142, 340, 385, 212, 375, 245, 446, 283, 455, 360, 380, 235, 375, 295, 445, 333, 453, 612, 374, 696, 380, 674, 412, 597, 376, 655, 394, 630, 416],
    [86, 458, 300, 214, 330, 400, 213, 346, 510, 237, 361, 620, 223, 350, 712, 213, 300, 778, 245, 270, 205, 200, 175, 120, 145, 55, 97, 255, 365, 155, 360, 135, 440, 170, 456, 270, 370, 180, 375, 185, 442, 218, 454, 626, 352, 722, 346, 706, 386, 607, 356, 694, 354, 674, 386],
    [92, 458, 300, 220, 335, 410, 216, 341, 510, 223, 354, 620, 202, 343, 715, 204, 302, 785, 250, 250, 205, 180, 160, 110, 118, 28, 92, 215, 340, 100, 380, 50, 432, 68, 455, 240, 333, 138, 372, 104, 432, 128, 455, 650, 325, 752, 322, 745, 375, 640, 330, 735, 320, 722, 362],
    [92, 456, 290, 212, 325, 410, 205, 324, 515, 202, 338, 620, 196, 335, 715, 206, 302, 785, 250, 250, 195, 170, 140, 105, 98, 38, 108, 215, 335, 120, 355, 60, 395, 38, 410, 235, 328, 146, 338, 98, 370, 74, 384, 660, 335, 780, 340, 808, 392, 655, 340, 755, 345, 778, 372],
    [81, 457, 290, 194, 310, 410, 188, 317, 515, 198, 331, 625, 191, 330, 715, 200, 300, 790, 248, 250, 190, 170, 165, 100, 115, 20, 97, 275, 335, 165, 325, 100, 375, 75, 392, 290, 328, 190, 338, 146, 393, 122, 414, 675, 350, 790, 380, 845, 390, 670, 335, 790, 350, 850, 372],
    [112, 457, 305, 183, 305, 415, 176, 311, 520, 195, 330, 630, 197, 336, 722, 210, 302, 795, 248, 240, 197, 165, 193, 100, 160, 28, 112, 330, 330, 210, 315, 195, 370, 165, 405, 340, 330, 218, 330, 233, 378, 210, 408, 670, 350, 770, 400, 840, 432, 680, 335, 790, 362, 860, 390],
    [80, 457, 305, 185, 300, 405, 170, 312, 510, 195, 333, 620, 202, 340, 710, 214, 305, 783, 255, 240, 205, 160, 222, 90, 220, 10, 188, 350, 330, 250, 315, 280, 385, 262, 415, 365, 325, 262, 325, 322, 385, 315, 415, 625, 360, 665, 430, 725, 455, 680, 360, 780, 385, 840, 405],
  ];
  // 地面を 0、上をマイナスにそろえる
  const flat = (a, g) => a.map((n, i) => (i < 15 ? i % 3 : (i - 15) % 2) ? n - g : n);
  const RUN = SHOTS.map(([, g, ...a]) => flat(a, g));
  const FAR = SHOTS.reduce((s, r) => [...s, s.at(-1) + r[0]], [0]), LAP = FAR.at(-1);
  const STAND = [318, -272, -160, 405, -280, -146, 495, -274, -134, 584, -282, -128, 650, -304, -204, 706, -322, 268, -296, 214, -350, 206, -436, 262, -500, 372, -138, 292, -78, 318, -14, 352, -7, 398, -134, 322, -74, 350, -14, 384, -7, 576, -130, 588, -44, 618, -10, 600, -130, 620, -46, 652, -10];
  const NAP = [352, -148, -6, 420, -182, -2, 505, -184, 0, 592, -160, 0, 650, -128, -10, 712, -62, 290, -60, 262, -10, 252, 44, 282, 92, 452, -64, 368, -28, 410, -14, 452, -12, 462, -60, 378, -24, 420, -12, 462, -10, 590, -44, 668, -18, 742, -14, 600, -44, 680, -16, 756, -12];
  const mix = (a, b, t) => a + (b - a) * t;
  const blend = (a, b, t) => t <= 0 ? a : t >= 1 ? b : a.map((n, i) => mix(n, b[i], t));
  const run = (u) => { // u = 1 で 1 周。足が地面をすべらないよう、進んだ距離でコマを選ぶ
    const d = ((u % 1) + 1) % 1 * LAP; let i = 0; while (FAR[i + 1] <= d) i++;
    const t = (d - FAR[i]) / (FAR[i + 1] - FAR[i]), n = RUN.length, [a, b, c, e] = [RUN[(i + n - 1) % n], RUN[i], RUN[(i + 1) % n], RUN[(i + 2) % n]];
    return b.map((p, k) => p + .5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * p + 4 * c[k] - e[k] + t * (3 * (p - c[k]) + e[k] - a[k]))));
  };

  // ---------- 太さの変わる管。胴・脚・しっぽは、どれもこれで描く ----------
  const f = (n) => Math.round(n * 10) / 10;
  const tube = (pts, n) => { // pts は [x, y, 半分の太さ]
    const P = [], m = pts.length - 1;
    for (let i = 0; i <= n; i++) {
      const s = i / n * m, k = Math.min(m - 1, Math.floor(s)), t = s - k, a = pts[Math.max(0, k - 1)], b = pts[k], c = pts[k + 1], e = pts[Math.min(m, k + 2)];
      P.push([0, 1].map((j) => b[j] + .5 * t * (c[j] - a[j] + t * (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j] + t * (3 * (b[j] - c[j]) + e[j] - a[j])))).concat(mix(b[2], c[2], t * t * (3 - 2 * t))));
    }
    P.forEach((p, i) => { const a = P[Math.max(0, i - 2)], b = P[Math.min(n, i + 2)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; p.push(y / l, -x / l); });
    return P;
  };
  // 管の上の 1 点：u は根元 0 から先 1、v は背中（脚では前）-1 から腹（脚ではうしろ）1
  const on = (P, u, v) => { const s = Math.max(0, u * (P.length - 1)), i = Math.min(P.length - 2, Math.floor(s)), t = s - i, a = P[i], b = P[i + 1], g = (k) => mix(a[k], b[k], t), r = -g(2) * v; return [g(0) + g(3) * r, g(1) + g(4) * r]; };
  const curve = (q) => { let d = ''; for (let i = 1; i < q.length - 1; i++) d += `Q${f(q[i][0])} ${f(q[i][1])} ${f((q[i][0] + q[i + 1][0]) / 2)} ${f((q[i][1] + q[i + 1][1]) / 2)}`; return `${d}L${f(q.at(-1)[0])} ${f(q.at(-1)[1])}`; };
  const start = (p) => `M${f(p[0])} ${f(p[1])}`, line = (p) => `L${f(p[0])} ${f(p[1])}`;
  // 管の一部を切り出した形。はじめと終わりは丸くできる
  const part = (P, u0 = 0, u1 = 1, v0 = -1, v1 = 1, round0 = 0, round1 = 0) => {
    const n = Math.max(3, Math.round((u1 - u0) * (P.length - 1))), a = [], b = [];
    for (let i = 0; i <= n; i++) { const u = mix(u0, u1, i / n); a.push(on(P, u, v0)); b.unshift(on(P, u, v1)); }
    const arc = (r, p) => `A${f(r)} ${f(r)} 0 0 1 ${f(p[0])} ${f(p[1])}`;
    return start(a[0]) + curve(a) + (round1 ? arc(P.at(-1)[2], b[0]) : line(b[0])) + curve(b) + (round0 ? arc(P[0][2], a[0]) : '') + 'Z';
  };
  const blot = (P, q) => { const p = q.map(([u, v]) => on(P, u, v)), n = p.length, m = (i) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; let d = start(m(0)); for (let i = 1; i <= n; i++) d += `Q${f(p[i % n][0])} ${f(p[i % n][1])} ${f(m(i)[0])} ${f(m(i)[1])}`; return d + 'Z'; };
  const spike = (P, u, w, v, lean, v0) => { const a = on(P, u - w, v0), m = on(P, u + lean, v), b = on(P, u + w, v0), l = on(P, u - w * .5 + lean * .5, (v + v0) / 2), r = on(P, u + w * .5 + lean * .5, (v + v0) / 2); return `${start(a)}Q${f(l[0])} ${f(l[1])} ${f(m[0])} ${f(m[1])}Q${f(r[0])} ${f(r[1])} ${f(b[0])} ${f(b[1])}Z`; };
  // 長い毛の束。丸いふくらみを並べる
  const locks = (P, u0, u1, n, v0, v1, side = 1) => Array.from({ length: n }, (_, i) => { const w = (u1 - u0) / n, u = u0 + w * i, p = [[u - w * .2, v0], [u - w * .5, mix(v0, v1, 1.25)], [u + w * .7, mix(v0, v1, 1.3)], [u + w * 1.2, v0]].map(([x, v]) => on(P, x, v * side)), [a, c, d, b] = side > 0 ? p.reverse() : p; return `${start(a)}C${f(c[0])} ${f(c[1])} ${f(d[0])} ${f(d[1])} ${f(b[0])} ${f(b[1])}Z`; }).join('');

  // ---------- 種類。体の比率と、模様 ----------
  const LINE = 5.4, INK = '#1f1a2e', CREAM = '#fff3dc', PINK = '#ef9a86', RED = '#d8432b';
  const stripes = (o, c) => [[c, [.17, .27, .37, .47, .57, .66].map((u, i) => spike(o.body, u, .02, [.05, .45, .15, .5, .1, .2][i], [-.03, -.03, -.02, 0, .02, .03][i], -1.05)).join('') + (o.up < 1 ? '' : [.42, .54].map((u) => spike(o.hind, u, .03, .35, .02, -1.05)).join('') + [.42, .56, .7].map((u) => spike(o.fore, u, .035, .35, 0, -1.05)).join('')) + [.24, .4, .56, .72].map((u) => part(o.tail, u, u + .065)).join('') + part(o.tail, .87, 1, -1, 1, 0, 1)]];
  const socks = (o, c, h, g) => [[c, part(o.hind, h, 1, -1, 1, 0, 1) + part(o.fore, g, 1, -1, 1, 0, 1)]];
  const belly = (o, c, u0, v) => [[c, blot(o.body, [[u0, 1], [u0 + .06, v + .2], [.5, v], [.7, v - .15], [.86, v - .2], [.9, 1], [.8, 1], [.7, 1], [.6, 1], [.5, 1], [.4, 1]])]];
  const ruff = (o) => blot(o.body, [[.32, 1], [.38, .5], [.46, .8], [.53, .45], [.6, .7], [.68, .3], [.72, 1], [.6, 1.05], [.45, 1.05]]) + locks(o.body, .36, .66, 4, .8, o.up < 1 ? 1.04 : 1.2) + locks(o.body, .64, .86, 3, .1, o.up < 1 ? 1.04 : 1.42) + blot(o.body, [[.62, 1], [.66, .4], [.76, -.1], [.88, -.4], [.92, .2], [.9, 1], [.8, 1.1], [.7, 1.1]]);
  const KINDS = {
    kuro: { name: '黒猫', col: INK, dim: '#3a3352', inner: '#5d5180', eye: '#ffd23f', nose: '#6d5a7a', wire: '#cfc4e6', ear: '#6b557d', blush: '#5d4a72', mark: () => [] },
    chatora: { name: '茶トラ', col: '#f0953a', dim: '#d27a2a', eye: '#7fae4a', nose: PINK, wire: CREAM, ear: '#f7bfa6', sock2: '#e2cda6', face: 'tora', dark: '#b9541c', pale: CREAM, mark: (o) => [...stripes(o, '#b9541c'), ...socks(o, CREAM, .86, .84)] },
    mike: { name: '三毛', col: '#fff8ec', dim: '#cdbfae', eye: '#d99a2b', nose: PINK, wire: '#8b7d8a', ear: '#f7bfa6', face: 'mike', dark: '#2b2438', pale: '#ea8b34', earCol: '#2b2438', earCol2: '#ea8b34', mark: (o) => [['#ea8b34', blot(o.body, [[.1, -1], [.13, -.1], [.2, -.2], [.25, .5], [.33, .3], [.35, -.3], [.42, -.4], [.41, -1], [.3, -1], [.2, -1]]) + part(o.tail, .3, 1, -1, 1, 0, 1)], ['#2b2438', blot(o.body, [[.46, -1], [.44, -.4], [.5, -.1], [.53, .35], [.6, .1], [.6, -.5], [.66, -.8], [.64, -1], [.56, -1], [.49, -1]]) + (o.up < 1 ? '' : blot(o.hind, [[.05, -.9], [.1, .7], [.27, .9], [.36, .1], [.28, -.9]])) + part(o.tail, 0, .3)]] },
    shamu: { name: 'シャム', col: '#f6e7cd', dim: '#6d5147', eye: '#62bdf2', nose: '#3a2a2c', wire: CREAM, ear: '#8a6a5e', face: 'shamu', mask: '#6f5045', earCol: '#4f3833', shape: 'slim', blush: '#a9736a', body: { len: 1.05, leg: 1.14, gir: .88, head: .97, tail: .8, long: 1.1 }, mark: (o) => [['#4f3833', part(o.hind, .56, 1, -1, 1, 0, 1) + part(o.fore, .46, 1, -1, 1, 0, 1) + part(o.tail, 0, 1, -1, 1, 0, 1)]] },
    fold: { name: 'スコティッシュフォールド', col: '#8f97a8', dim: '#656d80', eye: '#e59a2f', nose: '#5b6072', wire: CREAM, ear: '#767e91', shape: 'round', body: { len: .97, leg: .92, gir: 1.08, head: 1.04, tail: 1.15, long: .86 }, mark: () => [] },
    munchkin: { name: 'マンチカン', col: '#f3d3a0', dim: '#cfa974', sock2: '#e0cba6', eye: '#8fbf52', nose: PINK, wire: CREAM, ear: '#f7bfa6', face: 'tora', dark: '#d79a55', pale: '#fffaf0', body: { len: 1.06, leg: .5, tail: 1.05 }, mark: (o) => [...stripes(o, '#d79a55'), ...belly(o, '#fffaf0', .3, .45), ...socks(o, '#fffaf0', .62, .5)] },
    mori: { name: 'ノルウェージャン', col: '#8b7a72', dim: '#5f524e', eye: '#a9c25a', nose: PINK, wire: CREAM, ear: '#e8bcae', sock2: '#cdbd9e', face: 'tora', dark: '#4b3f40', pale: CREAM, shape: 'tuft', fur: 1, body: { len: 1.04, leg: 1.04, gir: 1.08, head: 1.02, long: 1.02 }, mark: (o) => [...stripes(o, '#4b3f40'), ...socks(o, CREAM, .8, .72), [CREAM, ruff(o)]] },
  };

  // ---------- 頭。走る向きへ少し顔を向けた、両目の見える斜め前向き。原点は頭のまん中 ----------
  const SKULL = {
    std: 'M-60 7C-64 -26 -39 -50 2 -50C43 -50 65 -26 62 7C60 33 36 47 2 47C-34 47 -58 33 -60 7Z',
    slim: 'M-57 3C-60 -27 -37 -48 2 -48C41 -48 61 -27 59 3C57 30 34 47 5 47C-29 47 -55 30 -57 3Z',
    round: 'M-65 7C-69 -28 -43 -51 2 -51C47 -51 70 -28 67 7C65 35 39 48 2 48C-37 48 -63 35 -65 7Z',
    tuft: 'M-59 2C-62 -28 -39 -50 2 -50C43 -50 64 -28 61 2C63 5 67 7 69 9C71 12 68 17 62 19C64 22 66 24 67 27C68 32 56 36 49 35C38 43 22 47 2 47C-20 47 -36 43 -46 36C-53 37 -66 33 -66 28C-65 24 -62 22 -60 19C-66 18 -71 13 -69 9C-67 7 -61 5 -59 2Z',
  };
  const EARS = { // [手前の耳, その中, 奥の耳, その中]
    std: ['M-57 -8C-63 -38 -61 -63 -54 -76C-51 -82 -45 -82 -40 -78C-26 -68 -12 -56 -4 -44Z', 'M-50 -27C-53 -44 -52 -57 -48 -66C-37 -59 -26 -50 -19 -41Z', 'M16 -45C25 -57 36 -69 46 -78C51 -82 56 -81 58 -76C64 -61 65 -37 59 -9Z', 'M29 -42C35 -51 43 -59 50 -65C54 -55 55 -42 53 -28Z'],
    slim: ['M-55 -4C-67 -38 -68 -68 -61 -85C-58 -91 -52 -91 -47 -87C-31 -75 -14 -59 -5 -43Z', 'M-50 -24C-57 -46 -58 -62 -54 -75C-40 -65 -27 -52 -19 -40Z', 'M17 -43C28 -60 41 -76 54 -87C59 -91 64 -90 66 -85C72 -66 69 -33 58 -5Z', 'M30 -40C38 -53 48 -65 58 -74C62 -60 60 -43 54 -25Z'],
    round: ['M-61 -19C-61 -37 -47 -52 -27 -54C-23 -48 -25 -40 -32 -33C-35 -27 -38 -20 -42 -13C-49 -11 -57 -13 -61 -19Z', '', 'M63 -19C63 -37 50 -52 33 -54C29 -48 31 -40 37 -33C40 -27 42 -20 46 -13C52 -11 60 -13 63 -19Z', ''],
    tuft: ['M-57 -6C-64 -38 -63 -62 -58 -77C-60 -83 -60 -88 -58 -92C-53 -91 -48 -88 -45 -83C-30 -72 -13 -58 -4 -44Z', 'M-50 -26C-55 -46 -54 -60 -51 -72C-38 -63 -27 -52 -19 -41Z', 'M16 -45C26 -59 37 -72 49 -83C53 -88 58 -91 63 -92C65 -88 64 -83 62 -77C67 -62 66 -36 59 -8Z', 'M29 -42C37 -53 45 -63 54 -71C57 -58 57 -43 53 -27Z'],
  };
  const MUZZLE = 'M18 9C33 9 45 18 43 30C41 41 31 47 14 47C-2 47 -10 40 -8 30C-6 18 4 9 18 9Z';
  const FACE = { // 顔の模様。ふちは、あとから重ねる輪郭の線で隠れる
    tora: (k) => `<path d="M4 -52C5 -39 7 -32 10 -25C14 -32 16 -40 16 -52zM-17 -51C-15 -41 -12 -35 -7 -30C-4 -36 -5 -44 -6 -52zM26 -52C25 -44 25 -36 27 -30C32 -34 36 -41 37 -48zM-64 0Q-48 0 -40 7Q-50 12 -63 11zM-62 20Q-48 17 -40 21Q-48 28 -56 30zM66 1Q57 2 53 8Q58 12 66 11z" fill="${k.dark}"/><path d="${MUZZLE}" fill="${k.pale}"/>`,
    mike: (k) => `<path d="M-62 8C-66 -26 -40 -52 -6 -52C-2 -37 -9 -20 -22 -12C-34 -5 -46 5 -62 8Z" fill="${k.dark}"/><path d="M14 -52C44 -52 67 -28 64 5C54 5 47 -3 41 -11C31 -19 15 -28 14 -52Z" fill="${k.pale}"/>`,
    shamu: (k) => `<path d="M18 -19C41 -20 57 -5 55 15C53 37 36 49 14 49C-12 49 -28 37 -28 15C-28 -6 -5 -18 18 -19Z" fill="${k.mask}"/>`,
  };
  const head = (k, kid) => { // 向きと位置は、毎コマ外側の transform で決める
    const s = k.shape || 'std', skull = SKULL[s], [near, nearIn, far, farIn] = EARS[s], night = k.col === INK, mask = k.face === 'shamu', ear = k.earCol || k.col, ear2 = k.earCol2 || ear;
    const pen = `stroke="${INK}" stroke-width="${LINE}" stroke-linejoin="round"`, thin = night || mask ? k.wire : INK, big = kid ? 1.26 : 1.12, ey = kid ? 9 : 7;
    const eye = (x, w) => `<g transform="translate(${x} ${ey}) scale(${f(big * w * 100) / 100} ${big})"><g class="open"><ellipse rx="12.5" ry="14" fill="${k.eye}" stroke="${INK}" stroke-width="4"/><ellipse class="pupil" cx="1" rx="8" ry="10" fill="${INK}"/><circle cx="5" cy="-5" r="4.2" fill="#fff"/><circle cx="-3.5" cy="5.5" r="2.1" fill="#fff"/></g><path class="shut" style="display:none" d="M-12 0Q0 11 12 0" fill="none" stroke="${thin}" stroke-width="4.6" stroke-linecap="round"/></g>`;
    const mouth = `<path d="M7 25Q9 32 17.5 26Q26 32 28 25" fill="none" stroke="${thin}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const ears = (c, c2, p) => `<path class="ear2" d="${far}" fill="${c2}" ${p}/><path class="ear1" d="${near}" fill="${c}" ${p}/>`;
    return { back: ears(k.col, k.col, '') + `<path d="${skull}" fill="${k.col}"/>`, detail:
      `<path d="M-47 30C-34 62 34 64 52 30" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/><path d="M-47 30C-34 62 34 64 52 30" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/><circle cx="12" cy="61" r="9.5" fill="#f6c343" stroke="${INK}" stroke-width="4"/><path d="M12 61V66" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` +
      (s === 'round' ? '' : ears(ear, ear2, pen) + `<path class="ear2" d="${farIn}" fill="${k.ear}"/><path class="ear1" d="${nearIn}" fill="${k.ear}"/>`) +
      `<path d="${skull}" fill="${k.col}"/>${k.face ? FACE[k.face](k) : ''}<path d="${skull}" fill="none" ${pen}/>` + (s === 'round' ? ears(k.ear, k.ear, pen) : '') + (night ? `<path d="M-47 -28C-66 -10 -65 18 -50 31" fill="none" stroke="${k.inner}" stroke-width="2.8" stroke-linecap="round"/>` : '') +
      `<ellipse cx="-34" cy="${ey + 20}" rx="9" ry="5.5" fill="${k.blush || PINK}"/><ellipse cx="51" cy="${ey + 20}" rx="4.6" ry="5" fill="${k.blush || PINK}"/>` +
      `<path d="M-50 ${ey + 11}L-75 ${ey + 7}M-49 ${ey + 22}L-73 ${ey + 25}M59 ${ey + 12}L78 ${ey + 8}M57 ${ey + 23}L75 ${ey + 27}" stroke="${k.wire}" stroke-width="2.6" stroke-linecap="round"/>` +
      eye(-11, 1) + eye(41, .84) + `<path d="M11.5 16Q17.5 12 23.5 16Q23 22 17.5 23Q12 22 11.5 16Z" fill="${k.nose}"/>` +
      `<g class="m calm sleep">${mouth}</g><g class="m hunt" style="display:none"><path d="M10 28Q17.5 46 25 28Z" fill="#c23a3a" stroke="${thin}" stroke-width="3.4" stroke-linejoin="round"/>${mouth}</g><ellipse class="m scared" style="display:none" cx="17.5" cy="31" rx="5" ry="6" fill="#c23a3a" stroke="${thin}" stroke-width="3.4"/>` };
  };

  // 選ぶ所には、目を開けたふだんの顔をそのまま並べる
  const face = (id, kid) => `<svg viewBox="-80 -98 160 160" aria-hidden="true">${head(KINDS[id], kid).detail}</svg>`;

  // ---------- 1 匹を作って、姿勢を渡すたびに描き直す ----------
  const K = .48, BASE = { len: .75, leg: .8, gir: 1.04, head: 1.54, tail: 1.3, long: .9 }, KID = { len: .76, leg: .76, gir: .98, head: 1.2, tail: .95, long: .66 };
  const make = (el, id, kid) => {
    const k = KINDS[id], g = Object.fromEntries(Object.entries(BASE).map(([n, v]) => [n, v * (k.body?.[n] || 1) * (kid ? KID[n] : 1)]));
    const size = K * (kid ? .83 : 1) * (id === 'mori' ? 1.06 : 1), reach = g.len * mix(1, g.leg, .6), h = head(k, kid);
    const fat = k.fur ? [16, 22, 34, 35, 8] : [17, 16, 14, 12.5, 11];
    const widths = fat.map((v, j) => v * (k.fur ? (kid ? .75 : 1) : g.tail) * (kid ? [1.25, 1.1, .9, .65, .4][j] : 1));
    const limbs = (pose) => { // 読み取った姿勢に、この子の比率を掛ける
      const X = (x) => (x - 540) * g.len, up = Math.min(1, Math.max(0, (-85 - (pose[10] + pose[11]) / 2) / 40)), low = 125 * (1 - g.leg) * up, body = [0, 3, 6, 9, 12].map((i) => [X(pose[i]), (pose[i + 1] + pose[i + 2]) / 2 + low, (pose[i + 2] - pose[i + 1]) / 2 * g.gir]);
      const hx = X(mix(pose[12], pose[15], .3)) + 4 - 12 * up, hy = Math.min(-62 * g.head, pose[16] + low - (6 + 7 * up) * g.head), hip = [body[0][0] + 12, body[0][1] + 4], arm = [body[3][0] + 22, body[3][1] + 12]; // 頭は肩に乗せる。首は見せない
      const leg = (i, n, root, x0, rs) => [[...root, rs[0] * g.gir], ...Array.from({ length: n }, (_, j) => [root[0] + (pose[i + j * 2] - x0) * reach, Math.min(pose[i + j * 2 + 1] * g.leg, -rs[j + 1] * mix(1, g.gir, .7)), rs[j + 1] * mix(1, g.gir, .7)])];
      const thigh = (i, w) => { const [h, n, c, ...t] = leg(i, 4, hip, H, [54, 36, 19, 18, 20].map((v) => v - w)), at = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)]; return [h, [...at(n, at(h, c, .5), .45), 42 * g.gir - w], [...at(n, c, .62), 25 * mix(1, g.gir, .7) - w * .5], c, ...t]; };
      const H = pose[0] + 12, A = pose[9] + 26, tl = (j) => { const x = pose[17 + j * 2], y = pose[18 + j * 2]; return [body[0][0] + (x - pose[0]) * g.long, body[0][1] + (y - (pose[1] + pose[2]) / 2) * g.long]; };
      return { up, head: [hx, hy], hind: tube(thigh(25, 0), 16), hind2: tube(thigh(33, 2), 16), fore: tube(leg(41, 3, arm, A, [38, 27, 19, 21]), 11), fore2: tube(leg(47, 3, arm, A, [36, 26, 18, 20]), 11),
        tail: tube([[body[0][0] - 4, body[0][1] - body[0][2] + widths[0] + 2, widths[0]], ...[0, 1, 2, 3].map((j) => [...tl(j), widths[j + 1]])], 16),
        body: tube([[body[0][0] + 6, body[0][1], body[0][2] * .88], ...body.slice(1), [hx - 4 * g.head, hy + 12 * g.head, 34 * g.head]], 20) };
    };
    // 曲がりのきつい所は、内側の輪郭が重なって穴があくので、丸でふさぐ
    const plug = (P) => [2, 4, 6, 8].map((i) => { const [x, y, w] = P[i], a = f(w * .97); return `M${f(x - a)} ${f(y)}a${a} ${a} 0 1 1 ${f(2 * a)} 0a${a} ${a} 0 1 1 ${f(-2 * a)} 0Z`; }).join('');
    const solid = (o) => plug(o.hind) + plug(o.fore) + part(o.tail, 0, 1, -1, 1, 1, 1) + part(o.body, 0, 1, -1, 1, 1, 1) + part(o.hind, 0, 1, -1, 1, 1, 1) + part(o.fore, 0, 1, -1, 1, 1, 1) + (k.fur ? ruff(o) + locks(o.tail, .4, .94, 3, .75, 1.14) + locks(o.tail, .4, .94, 3, .75, 1.14, -1) : '');
    const back = (o) => plug(o.hind2) + plug(o.fore2) + part(o.hind2, 0, 1, -1, 1, 1, 1) + part(o.fore2, 0, 1, -1, 1, 1, 1);
    const first = limbs(STAND), colors = k.mark(first).map(([c]) => c), W = 6.6 / size;
    const outline = `stroke="${INK}" stroke-width="${W}" stroke-linejoin="round"`;
    el.innerHTML = `<g transform="scale(${size})"><g transform="translate(${-5 / size} ${3 / size})"><path class="far" fill="${k.dim}"/><path class="all" fill="${k.col}"/><g class="hd">${h.back}</g></g>` +
      `<path class="far" ${outline}/><path class="far" fill="${k.dim}"/><path class="toe" fill="${k.sock2 || 'none'}"/><path class="all" ${outline}/><path class="all" fill="${k.col}"/>` +
      colors.map((c) => `<path class="mark" fill="${c}"/>`).join('') + `<path class="inner" fill="none" stroke="${k.inner || INK}" stroke-width="${W * .45}" stroke-linecap="round"/><g class="hd">${h.detail}</g></g>`;
    const q = (s) => [...el.querySelectorAll(s)], [far, all, marks, heads, ear1, ear2, open, shut, moods, pupils] = ['.far', '.all', '.mark', '.hd', '.ear1', '.ear2', '.open', '.shut', '.m', '.pupil'].map(q), [inner, toe] = ['.inner', '.toe'].map((s) => q(s)[0]);
    let lastPose, x, y, lastHead, lastNear, lastFar, lift = 0, lastMood = 'calm', closed = false;
    return {
      lap: LAP * reach * size, top: [0, 0], // 1 周で進む長さ・頭の上の目安
      // look: 頭の向き（1 前 / -1 うしろ）、mood: hunt / scared / calm / sleep
      draw(pose, look = 1, mood = 'calm', nod = 0, blink = false) {
        const old = y;
        if (pose !== lastPose) { // 寝ている間は同じ姿勢
          const o = limbs(pose), d = solid(o);
          all.forEach((p) => p.setAttribute('d', d));
          // しっぽ（17〜24）だけが動く間は、脚を描き直さない
          const moved = !lastPose || pose.some((n, i) => (i < 17 || i > 24) && n !== lastPose[i]);
          if (moved) {
            [x, y] = o.head; this.top[0] = x * size; this.top[1] = (y - 82 * g.head) * size;
            const e = back(o); far.forEach((p) => p.setAttribute('d', e));
            if (k.sock2) toe.setAttribute('d', part(o.hind2, .82, 1, -1, 1, 0, 1) + part(o.fore2, .8, 1, -1, 1, 0, 1));
            const [a1, a2, a3] = [.02, .16, .3].map((u) => on(o.hind, u, -.86)); inner.setAttribute('d', `${start(a1)}Q${f(a2[0])} ${f(a2[1])} ${f(a3[0])} ${f(a3[1])}`); // 太ももの線
          }
          k.mark(o).forEach(([, m], i) => { if (moved || marks[i].getAttribute('d') !== m) marks[i].setAttribute('d', m); });
          lastPose = pose;
        }
        const transform = `translate(${f(x)} ${f(y)}) scale(${f(look * g.head * 100) / 100} ${f(g.head * 100) / 100}) rotate(${f(nod)})`;
        if (transform !== lastHead) { heads.forEach((n) => n.setAttribute('transform', transform)); lastHead = transform; }
        // 耳は、頭が下がると遅れて立ち、上がると寝る。逃げるときは横へ開く
        lift += ((old === undefined ? 0 : Math.max(-1, Math.min(1, (y - old) / 14))) - lift) * .35;
        const flat = (mood === 'scared' ? 15 : mood === 'sleep' ? 9 : mood === 'hunt' ? -4 : 0) - lift * 9, near = f(-flat), farAngle = f(flat);
        if (near !== lastNear) { ear1.forEach((n) => n.setAttribute('transform', `rotate(${near} -30 -30)`)); lastNear = near; }
        if (farAngle !== lastFar) { ear2.forEach((n) => n.setAttribute('transform', `rotate(${farAngle} 38 -30)`)); lastFar = farAngle; }
        const nap = mood === 'sleep' || blink;
        if (nap !== closed) {
          open.forEach((n) => { n.style.display = nap ? 'none' : ''; }); shut.forEach((n) => { n.style.display = nap ? '' : 'none'; });
          closed = nap;
        }
        if (mood !== lastMood) {
          const scared = mood === 'scared';
          open.forEach((n) => n.setAttribute('transform', scared ? 'scale(1.1 1.16)' : mood === 'hunt' ? 'scale(1.04)' : ''));
          if (scared || lastMood === 'scared') pupils.forEach((n) => { n.setAttribute('rx', scared ? 6.8 : 8); n.setAttribute('ry', scared ? 8.4 : 10); });
          moods.forEach((n) => { n.style.display = n.classList.contains(mood) ? '' : 'none'; });
          lastMood = mood;
        }
      },
    };
  };
  return { KINDS, face, make, run, blend, STAND, NAP };
})();
