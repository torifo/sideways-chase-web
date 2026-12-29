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
  // 地面を 0、上をマイナスにそろえる（偶数番目の数が y になる並びへ直す）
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
  const spike = (P, u, w, v, lean = 0, v0 = -1) => { const a = on(P, u - w, v0), m = on(P, u + lean, v), b = on(P, u + w, v0), l = on(P, u - w * .5 + lean * .5, (v + v0) / 2), r = on(P, u + w * .5 + lean * .5, (v + v0) / 2); return `${start(a)}Q${f(l[0])} ${f(l[1])} ${f(m[0])} ${f(m[1])}Q${f(r[0])} ${f(r[1])} ${f(b[0])} ${f(b[1])}Z`; };
  // 長い毛の束。先はしっぽの側へ流れる
  const locks = (P, u0, u1, n, v0, v1, side = 1) => Array.from({ length: n }, (_, i) => { const w = (u1 - u0) / n, u = u0 + w * i, [a, c, t, m, b] = [[u - w * .15, v0], [u - w * .35, mix(v0, v1, .75)], [u - w * .3, v1], [u + w * .75, mix(v0, v1, .8)], [u + w * 1.2, v0]].map(([x, v]) => on(P, x, v * side)), q = (a, b, c, t, m) => `${start(a)}Q${f(c[0])} ${f(c[1])} ${f(t[0])} ${f(t[1])}Q${f(m[0])} ${f(m[1])} ${f(b[0])} ${f(b[1])}Z`; return side > 0 ? q(b, a, m, t, c) : q(a, b, c, t, m); }).join('');

  // ---------- 種類。体の比率と、模様 ----------
  const INK = '#1f1a2e', CREAM = '#fff3dc', PINK = '#ef9a86', RED = '#d8432b';
  const stripes = (o, c) => [[c, [.17, .27, .37, .47, .57, .66].map((u, i) => spike(o.body, u, .02, [.05, .45, .15, .5, .1, .2][i], [-.03, -.03, -.02, 0, .02, .03][i], -1.05)).join('') + (o.up < 1 ? '' : [.42, .54].map((u) => spike(o.hind, u, .03, .35, .02, -1.05)).join('') + [.42, .56, .7].map((u) => spike(o.fore, u, .035, .35, 0, -1.05)).join('')) + [.24, .4, .56, .72].map((u) => part(o.tail, u, u + .065)).join('') + part(o.tail, .87, 1, -1, 1, 0, 1)]];
  const socks = (o, c, h = .8, g = .72) => [[c, part(o.hind, h, 1, -1, 1, 0, 1) + part(o.fore, g, 1, -1, 1, 0, 1)]];
  const belly = (o, c, u0 = .3, v = .5) => [[c, blot(o.body, [[u0, 1], [u0 + .06, v + .2], [.5, v], [.7, v - .15], [.86, v - .2], [.9, 1], [.8, 1], [.7, 1], [.6, 1], [.5, 1], [.4, 1]])]];
  const ruff = (o) => blot(o.body, [[.32, 1], [.38, .5], [.46, .8], [.53, .45], [.6, .7], [.68, .3], [.72, 1], [.6, 1.05], [.45, 1.05]]) + locks(o.body, .36, .66, 4, .8, o.up < 1 ? 1.04 : 1.2) + locks(o.body, .64, .86, 3, .1, o.up < 1 ? 1.04 : 1.42) + blot(o.body, [[.62, 1], [.66, .4], [.76, -.1], [.88, -.4], [.92, .2], [.9, 1], [.8, 1.1], [.7, 1.1]]);
  const KINDS = {
    kuro: { name: '黒猫', col: INK, dim: '#3a3352', line: INK, inner: '#5d5180', eye: '#f2c53c', nose: '#6d5a7a', wire: '#cfc4e6', ear: '#5a4a68', mark: () => [] },
    chatora: { name: '茶トラ', col: '#f0953a', dim: '#d27a2a', line: INK, eye: '#7fae4a', nose: PINK, wire: CREAM, ear: '#f7bfa6', sock2: '#e2cda6', face: 'tora', dark: '#b9541c', pale: CREAM, mark: (o) => [...stripes(o, '#b9541c'), ...socks(o, CREAM, .86, .84)] },
    mike: { name: '三毛', col: '#fff8ec', dim: '#cdbfae', line: INK, eye: '#d99a2b', nose: PINK, wire: '#8b7d8a', ear: '#f7bfa6', face: 'mike', dark: '#2b2438', pale: '#ea8b34', mark: (o) => [['#ea8b34', blot(o.body, [[.1, -1], [.13, -.1], [.2, -.2], [.25, .5], [.33, .3], [.35, -.3], [.42, -.4], [.41, -1], [.3, -1], [.2, -1]]) + part(o.tail, .3, 1, -1, 1, 0, 1)], ['#2b2438', blot(o.body, [[.5, -1], [.47, -.4], [.54, -.1], [.57, .35], [.64, .1], [.64, -.5], [.71, -.8], [.69, -1], [.6, -1], [.53, -1]]) + (o.up < 1 ? '' : blot(o.hind, [[.05, -.9], [.1, .7], [.27, .9], [.36, .1], [.28, -.9]])) + part(o.tail, 0, .3)]] },
    shamu: { name: 'シャム', col: '#f6e7cd', dim: '#6d5147', line: INK, eye: '#4aa3dc', nose: '#3a2a2c', wire: CREAM, ear: '#8a6a5e', face: 'shamu', dark: '#4f3833', shape: 'slim', body: { len: 1.06, leg: 1.1, gir: .84, head: 1.12, tail: .8, long: 1.12 }, mark: (o) => [['#4f3833', part(o.hind, .56, 1, -1, 1, 0, 1) + part(o.fore, .46, 1, -1, 1, 0, 1) + part(o.tail, 0, 1, -1, 1, 0, 1)]] },
    fold: { name: 'スコティッシュフォールド', col: '#8f97a8', dim: '#656d80', line: INK, eye: '#e59a2f', nose: '#5b6072', wire: CREAM, ear: '#767e91', shape: 'round', body: { len: .96, leg: .88, gir: 1.1, head: 1.3, tail: 1.2, long: .86 }, mark: () => [] },
    munchkin: { name: 'マンチカン', col: '#a98a6a', dim: '#82684f', sock2: '#d9c7ab', line: INK, eye: '#8fbf52', nose: PINK, wire: CREAM, ear: '#efc0ae', face: 'tora', dark: '#5b4334', pale: CREAM, body: { len: .98, leg: .5, gir: 1, head: 1.2, tail: 1.05, long: 1 }, mark: (o) => [...stripes(o, '#5b4334'), ...belly(o, CREAM, .3, .45), ...socks(o, CREAM, .62, .5)] },
    mori: { name: 'ノルウェージャン', col: '#8b7a72', dim: '#5f524e', line: INK, eye: '#a9c25a', nose: PINK, wire: CREAM, ear: '#e8bcae', sock2: '#cdbd9e', face: 'mori', dark: '#4b3f40', pale: CREAM, shape: 'tuft', fur: 1, body: { len: 1.06, leg: 1.04, gir: 1.12, head: 1.2, tail: 2.3, long: 1.02 }, mark: (o) => [...stripes(o, '#4b3f40'), ...socks(o, CREAM, .8, .72), [CREAM, ruff(o)]] },
  };

  // ---------- 横顔。鼻先・口・ひげのある、右を向いた頭 ----------
  const HEAD = {
    std: 'M-44 6C-49 -22 -31 -45 -2 -46C15 -46 27 -39 33 -26C36 -19 41 -15 48 -11C55 -8 60 -4 59 1C58 5 55 7 53 9C59 15 56 26 46 28C41 37 30 41 19 40C2 43 -19 42 -32 32C-40 26 -43 16 -44 6Z',
    slim: 'M-44 4C-46 -20 -30 -38 -6 -40C12 -40 26 -32 38 -21C48 -13 60 -6 68 0C71 4 69 8 65 10C68 15 65 22 56 24C46 31 32 34 18 34C0 38 -20 38 -32 29C-40 23 -43 14 -44 4Z',
    round: 'M-46 4C-51 -28 -30 -50 2 -50C22 -50 35 -40 38 -25C39 -19 42 -15 47 -11C53 -8 56 -4 55 1C54 5 52 7 51 9C58 16 54 29 43 31C36 42 22 45 10 44C-8 46 -26 43 -36 33C-43 25 -45 14 -46 4Z',
  };
  HEAD.tuft = HEAD.std;
  HEAD.kid = 'M-46 2C-50 -30 -30 -53 2 -53C23 -53 36 -42 39 -26C40 -19 43 -14 47 -10C53 -7 56 -3 54 2C53 5 51 7 50 9C56 15 52 27 42 29C34 40 20 43 8 42C-10 44 -28 41 -37 30C-43 22 -45 12 -46 2Z';
  const EARS = { // [奥の耳, 手前の耳, 耳の中]
    std: ['M0 -40C6 -58 14 -70 23 -78C30 -66 33 -48 30 -28Z', 'M-37 -26C-37 -50 -30 -74 -19 -88C-5 -78 9 -60 15 -38C-2 -42 -20 -38 -37 -26Z', 'M-23 -40C-24 -54 -21 -66 -17 -74C-8 -66 0 -54 5 -42C-4 -44 -14 -43 -23 -40Z'],
    slim: ['M-4 -34C4 -56 14 -74 26 -84C33 -68 35 -46 30 -24Z', 'M-42 -16C-48 -44 -44 -76 -32 -96C-12 -84 8 -62 16 -32C-4 -38 -24 -32 -42 -16Z', 'M-30 -34C-33 -52 -31 -70 -28 -80C-14 -70 -2 -54 5 -38C-6 -41 -20 -39 -30 -34Z'],
    round: ['M16 -50C22 -54 29 -51 32 -45C35 -39 36 -34 36 -28C29 -32 21 -40 16 -50Z', 'M-33 -34C-31 -48 -21 -57 -9 -55C0 -51 7 -42 11 -27C3 -32 -5 -33 -14 -30C-22 -27 -30 -29 -33 -34Z', 'M-33 -34C-30 -28 -22 -27 -14 -30C-5 -33 3 -32 11 -27C8 -39 3 -47 -4 -53'],
    tuft: ['M0 -40C6 -60 14 -76 25 -92C30 -72 33 -50 30 -28Z', 'M-37 -26C-37 -52 -30 -78 -17 -102C-5 -80 9 -60 15 -38C-2 -42 -20 -38 -37 -26Z', 'M-23 -40C-24 -54 -21 -68 -16 -80C-8 -68 0 -54 5 -42C-4 -44 -14 -43 -23 -40Z'],
  };
  const FACE = {
    tora: (k) => `<path d="M-6 -46Q-2 -34 -8 -24Q-16 -34 -18 -43zM12 -43Q14 -34 10 -26Q2 -34 2 -46zM-46 -4Q-30 -4 -20 4Q-32 6 -45 8zM-42 16Q-28 12 -14 16Q-26 22 -38 25z" fill="${k.dark}"/><path d="M34 3C44 0 52 4 53 9C59 15 56 26 46 28C41 37 30 41 19 40C14 30 22 10 34 3Z" fill="${k.pale}"/>`,
    mori: (k) => FACE.tora(k),
    mike: (k) => `<path d="M-46 6C-49 -22 -31 -45 -6 -46C-2 -34 -10 -20 -20 -12C-28 -4 -38 0 -46 6Z" fill="${k.dark}"/><path d="M4 -46C15 -46 27 -39 33 -26C38 -18 36 -8 28 2C16 6 6 -6 4 -18Z" fill="${k.pale}"/>`,
    shamu: (k) => `<path d="M68 0C71 4 69 8 65 10C68 15 65 22 56 24C46 31 34 33 24 31C6 24 -2 4 4 -14C8 -25 16 -31 25 -31L38 -21C48 -13 60 -6 68 0Z" fill="${k.dark}"/>`,
  };
  const head = (k, kid) => { // 向きと位置は、毎コマ外側の transform で決める
    const s = k.shape || 'std', skull = HEAD[kid && s !== 'slim' ? 'kid' : s], [far, near, inner] = EARS[s], nx = s === 'slim' ? 9 : s === 'round' || kid ? -4 : 0, ey = kid ? 5 : 0, big = (kid ? 1.5 : 1.34) * (s === 'round' ? 1.12 : s === 'slim' ? .94 : 1), dark = k.face === 'shamu' ? k.dark : 0;
    return { shape: far + near + skull, detail:
      `<path d="${far}" fill="${dark || k.dim}"/><path d="${skull}" fill="${k.col}"/>${k.face ? FACE[k.face](k) : ''}<path d="${near}" fill="${dark || (k.face === 'mike' ? k.dark : k.col)}"/><path d="${inner}" fill="${s === 'round' ? 'none' : k.ear}" ${s === 'round' ? `stroke="${k.line}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"` : ''}/>` +
      `<path d="M${49 + nx} -10C${55 + nx} -8 ${60 + nx} -4 ${59 + nx} 1C${57 + nx} 5 ${52 + nx} 4 ${48 + nx} 0Z" fill="${k.nose}"/><path d="M${53 + nx} 9C${48 + nx} 14 ${41 + nx} 14 ${36 + nx} 9" fill="none" stroke="${k.col === INK || dark ? '#8a7da6' : INK}" stroke-width="4" stroke-linecap="round"/>` +
      `<g transform="translate(${(kid ? 20 : 22) + nx * .4} ${-9 + ey}) scale(${big})"><g class="open"><path d="M-12 3C-10 -11 3 -15 11 -5C12 5 6 12 -2 11C-8 10 -11 7 -12 3Z" fill="${k.eye}" stroke="${INK}" stroke-width="3.5"/><ellipse class="pupil" cx="2.5" cy="-1" rx="5" ry="8.5" fill="${INK}"/><circle cx="4.5" cy="-5" r="2.6" fill="#fff"/><g class="lid"><path d="M-15 -5C-12 -17 7 -20 15 -7L14 0Z" fill="${dark || (k.face === 'mike' ? k.pale : k.col)}"/><path d="M-14 -5L13 -1" stroke="${k.col === INK ? k.inner : INK}" stroke-width="4.5" stroke-linecap="round"/></g></g><path class="shut" d="M-11 2Q-1 11 10 2" fill="none" stroke="${k.col === INK || dark ? k.wire : INK}" stroke-width="4.5" stroke-linecap="round"/></g>` +
      `<path d="M${46 + nx} 17h.1M${40 + nx} 19h.1M${45 + nx} 23h.1" stroke="${k.col === INK || dark ? k.wire : INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M${44 + nx} 17Q${20 + nx} 13 -8 24M${40 + nx} 20Q${20 + nx} 23 -2 40M${44 + nx} 24Q${32 + nx} 34 ${16 + nx} 53" fill="none" stroke="${k.wire}" stroke-width="2.6" stroke-linecap="round"/>` };
  };

  // 選ぶ所に並べる顔
  const face = (id, kid) => { const h = head(KINDS[id], kid); return `<svg viewBox="-62 -112 136 166" aria-hidden="true"><path d="${h.shape}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>${h.detail.replace(/class="(lid|shut)"/g, 'display="none"')}</svg>`; };

  // ---------- 1 匹を作って、姿勢を渡すたびに描き直す ----------
  const K = .42, BASE = { len: 1, leg: 1, gir: 1, head: 1.2, tail: 1, long: 1 };
  const make = (el, id, kid) => {
    const k = KINDS[id], b = { ...BASE, ...k.body }, g = kid ? { len: b.len * .72, leg: b.leg * .74, gir: b.gir * .98, head: b.head * 1.32, tail: b.tail * .95, long: b.long * .62 } : b;
    const size = K * (kid ? .8 : 1) * (id === 'mori' ? 1.06 : 1), reach = g.len * mix(1, g.leg, .6), h = head(k, kid);
    const limbs = (pose) => { // 読み取った姿勢に、この子の比率を掛ける
      const X = (x) => (x - 540) * g.len, up = Math.min(1, Math.max(0, (-85 - (pose[10] + pose[11]) / 2) / 40)), low = 125 * (1 - g.leg) * up, body = [0, 3, 6, 9, 12].map((i) => [X(pose[i]), (pose[i + 1] + pose[i + 2]) / 2 + low, (pose[i + 2] - pose[i + 1]) / 2 * g.gir]);
      const big = g.head - 1, hx = X(pose[15]) + big * 34 - (kid ? 6 : 0), hy = pose[16] + low - big * 34, hip = [body[0][0] + 12, body[0][1] + 4], arm = [body[3][0] + 26, body[3][1] + 12];
      const leg = (i, n, root, x0, rs) => [[...root, rs[0] * g.gir], ...Array.from({ length: n }, (_, j) => [root[0] + (pose[i + j * 2] - x0) * reach, Math.min(pose[i + j * 2 + 1] * g.leg, -rs[j + 1] * mix(1, g.gir, .7)), rs[j + 1] * mix(1, g.gir, .7)])];
      const thigh = (i, w) => { const [h, n, c, ...t] = leg(i, 4, hip, H, [54, 34, 14.5, 13, 13.5].map((v) => v - w)), at = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)]; return [h, [...at(n, at(h, c, .5), .45), 42 * g.gir - w], [...at(n, c, .62), 22 * mix(1, g.gir, .7) - w * .5], c, ...t]; };
      const H = pose[0] + 12, A = pose[9] + 26, tl = (j) => { const x = pose[17 + j * 2], y = pose[18 + j * 2]; return [body[0][0] + (x - pose[0]) * g.long, body[0][1] + (y - (pose[1] + pose[2]) / 2) * g.long]; };
      const fat = k.fur ? [16, 22, 34, 35, 8] : [17, 16, 14, 12.5, 11], w = (j) => fat[j] * (k.fur ? (kid ? .75 : 1) : g.tail) * (kid ? [1.25, 1.1, .9, .65, .4][j] : 1);
      return { up, head: [hx, hy], hind: tube(thigh(25, 0), 16), hind2: tube(thigh(33, 2), 16), fore: tube(leg(41, 3, arm, A, [40, 26, 14, 14]), 11), fore2: tube(leg(47, 3, arm, A, [38, 25, 13, 13.5]), 11),
        tail: tube([[body[0][0] - 4, body[0][1] - body[0][2] + w(0) + 2, w(0)], ...[0, 1, 2, 3].map((j) => [...tl(j), w(j + 1)])], 16),
        body: tube([[body[0][0] + 6, body[0][1], body[0][2] * .88], ...body.slice(1), [hx - 8 * g.head, hy + 8, 34 * g.head]], 20) };
    };
    // 曲がりのきつい所は、内側の輪郭が重なって穴があくので、丸でふさぐ
    const plug = (P) => [2, 4, 6, 8].map((i) => { const [x, y, w] = P[i], a = f(w * .97); return `M${f(x - a)} ${f(y)}a${a} ${a} 0 1 1 ${f(2 * a)} 0a${a} ${a} 0 1 1 ${f(-2 * a)} 0Z`; }).join('');
    const solid = (o) => plug(o.hind) + plug(o.fore) + part(o.tail, 0, 1, -1, 1, 1, 1) + part(o.body, 0, 1, -1, 1, 1, 1) + part(o.hind, 0, 1, -1, 1, 1, 1) + part(o.fore, 0, 1, -1, 1, 1, 1) + (k.fur ? ruff(o) + locks(o.tail, .4, .94, 3, .75, 1.14) + locks(o.tail, .4, .94, 3, .75, 1.14, -1) : '');
    const back = (o) => plug(o.hind2) + plug(o.fore2) + part(o.hind2, 0, 1, -1, 1, 1, 1) + part(o.fore2, 0, 1, -1, 1, 1, 1);
    const first = limbs(STAND), colors = k.mark(first).map(([c]) => c), W = 6.6 / size;
    const outline = `stroke="${k.line}" stroke-width="${W}" stroke-linejoin="round"`, hd = `<path class="hd" d="${h.shape}"`;
    el.innerHTML = `<g transform="scale(${size})"><g transform="translate(${-5 / size} ${3 / size})"><path class="far" fill="${k.dim}"/><path class="all" fill="${k.col}"/>${hd} fill="${k.col}"/></g>` +
      `<path class="far" ${outline}/><path class="far" fill="${k.dim}"/><path class="toe" fill="${k.sock2 || 'none'}"/><path class="all" ${outline}/>${hd} ${outline}/><path class="all" fill="${k.col}"/>` +
      colors.map((c) => `<path class="mark" fill="${c}"/>`).join('') + `<path class="inner" fill="none" stroke="${k.inner || k.line}" stroke-width="${W * .45}" stroke-linecap="round"/><path class="band" fill="${RED}"/><g class="hd">${h.detail}</g></g>`;
    const q = (s) => [...el.querySelectorAll(s)], far = q('.far'), all = q('.all'), marks = q('.mark'), heads = q('.hd'), [inner, band, toe] = ['.inner', '.band', '.toe'].map((s) => q(s)[0]), [open, shut, lid, pupil] = ['.open', '.shut', '.lid', '.pupil'].map((s) => q(s)[0]);
    return {
      lap: LAP * reach * size, top: [0, 0], // 1 周で進む長さ・耳の先の位置
      // look: 頭の向き（1 前 / -1 うしろ）、mood: hunt / scared / calm / sleep
      draw(pose, look = 1, mood = 'calm', nod = 0) {
        const o = limbs(pose); this.top = [o.head[0] * size, (o.head[1] - 90 * g.head) * size];
        const d = solid(o), e = back(o);
        far.forEach((p) => p.setAttribute('d', e)); all.forEach((p) => p.setAttribute('d', d));
        k.mark(o).forEach(([, m], i) => marks[i].setAttribute('d', m));
        let n = .97; while (n > .6 && Math.hypot(...on(o.body, n, 0).map((v, i) => v - o.head[i])) < 53 * g.head) n -= .01; // 首輪は、頭に隠れないすぐ後ろ
        band.setAttribute('d', part(o.body, n - .045, n)); if (k.sock2) toe.setAttribute('d', part(o.hind2, .86, 1, -1, 1, 0, 1) + part(o.fore2, .84, 1, -1, 1, 0, 1));
        const [a1, a2, a3] = [.02, .16, .3].map((u) => on(o.hind, u, -.86)); inner.setAttribute('d', `${start(a1)}Q${f(a2[0])} ${f(a2[1])} ${f(a3[0])} ${f(a3[1])}${Math.hypot(o.fore.at(-1)[0] - o.fore[0][0], o.fore.at(-1)[1] - o.fore[0][1]) < 150 * reach ? start(on(o.fore, .3, -.93)) + curve(Array.from({ length: 9 }, (_, i) => on(o.fore, .3 + i * .08, -.93))) : ''}`); // 太ももの線と、たたんだ前脚の線
        heads.forEach((n) => n.setAttribute('transform', `translate(${f(o.head[0])} ${f(o.head[1])}) scale(${f(look * g.head * 100) / 100} ${g.head}) rotate(${f(nod)})`));
        open.style.display = mood === 'sleep' ? 'none' : ''; shut.style.display = mood === 'sleep' ? '' : 'none'; lid.style.display = mood === 'hunt' ? '' : 'none';
        pupil.setAttribute('rx', mood === 'scared' ? 6.5 : mood === 'hunt' ? 3 : 5);
      },
    };
  };
  return { KINDS, face, make, run, blend, STAND, NAP, LAP, FAR };
})();
