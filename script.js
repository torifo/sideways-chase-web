// 縦のスクロールで横へ走る。下へ送ると、そうじきがネコを追う。上へもどすと、2 人とも振り返って立場が逆になる。
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // 動きを減らす設定では、文章だけを縦に読む形のまま
  const $ = (id) => document.getElementById(id);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const mix = (a, b, t) => a + (b - a) * t;
  const wide = (n, least) => Math.max(least, Math.abs(n)) * (n < 0 ? -1 : 1); // 振り返る途中で、紙のように細くならないようにする
  document.documentElement.classList.add('js');

  const FLOOR = 690, DOCK = 7700;
  let END = DOCK + 270, reach = 34, ahead = 172, half = 700; // 終わりの位置・速いときに前へ出る幅・ネコの立ち位置（細い画面では内側に寄せる）・画面の半分の幅
  const INK = '#1f1a2e', CREAM = '#fff3dc', RED = '#d8432b', GOLD = '#f2b63c', MINT = '#8ecfb8', CORAL = '#ef7f64', BLUE = '#7fb4d9', NIGHT = '#4b53a0';

  // ---------- 部屋（色の版と線の版を、少しずらして刷った絵のように重ねる） ----------
  const p = (d, fill, line = 1) => `<path d="${d}" fill="${fill}"/>` + (line ? `<path d="${d}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" transform="translate(7 -6)"/>` : '');
  const box = (x, y, w, h, fill, r = 0, line = 1) => p(`M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}z`, fill, line);
  const dot = (x, y, r, fill, line = 1) => p(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, fill, line);
  const ln = (d, w = 3.5, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const leg = (x, y, tilt = 10, c = INK) => p(`M${x - 8} ${y}h16l${tilt} ${FLOOR - y}h-7z`, c, 0);
  const room = (x0, x1, wall, floor, extra) => box(x0, -1600, x1 - x0, FLOOR + 1600, wall, 0, 0) + extra + box(x0, FLOOR, x1 - x0, 1600, floor, 0, 0) + box(x0, FLOOR - 16, x1 - x0, 22, CREAM, 0, 0);
  const pillar = (x) => box(x - 26, -1600, 52, FLOOR + 1606, CREAM, 0, 0) + ln(`M${x - 19} -1600V${FLOOR}M${x + 33} -1600V${FLOOR}`);
  const lamp = (x, y, c) => `<g class="swing" data-x="${x}">${ln(`M${x} -1600V${y}`)}${p(`M${x - 62} ${y + 58}q8 -58 62 -58t62 58z`, c)}${dot(x, y + 62, 13, CREAM, 0)}</g>`;

  $('set').innerHTML = [
    // 玄関
    room(-1700, 1100, GOLD, '#c9822a',
      range(24, (i) => p(`M${-1660 + i * 118} ${470 + (i % 2) * 60}l16 -26 16 26 -16 26z`, '#f7c85e', 0))) +
      box(-700, 300, 210, FLOOR - 300, CORAL, 10) + box(-668, 336, 146, 120, CREAM, 6) + dot(-520, 520, 10, INK, 0) +
      box(560, 250, 250, 14, INK, 0, 0) + ln('M600 262v26q0 16 16 16M690 262v26q0 16 16 16M770 262v26q0 16 16 16') +
      p('M578 302q38 -34 76 0l16 214q-54 26 -108 0z', BLUE) + p('M724 330q0 -34 44 -34t44 34l22 10h-132z', RED) +
      p('M868 560h84l-12 130h-60z', MINT) + ln('M892 560l-22 -150q-2 -22 -20 -16M928 560l26 -170q2 -22 20 -14', 7, RED),
    // 台所
    room(1100, 2900, MINT, '#f0dfc0', range(14, (i) => box(1100 + i * 130, 560, 122, 122, '#a3dbc7', 0, 0))) +
      range(14, (i) => p(`M${1100 + i * 130 + (i % 2) * 0} ${FLOOR + 6}h65l-22 60h-68z`, '#2f7f70', 0) + p(`M${1143 + i * 130} ${FLOOR + 66}h68l-26 70h-72z`, '#2f7f70', 0)) +
      box(1120, 300, 0, 0, INK, 0, 0) +
      lamp(2010, 120, RED) + lamp(2290, 120, GOLD) +
      p('M1910 498h520l14 26h-548z', CREAM) + leg(1950, 524, -14) + leg(2390, 524, 14) +
      box(2590, 270, 200, FLOOR - 270, CREAM, 26) + ln(`M2597 424h200M2624 350v44M2624 456v70`, 5) + dot(2740, 340, 15, RED, 0) + box(2716, 470, 40, 46, GOLD, 4, 0),
    // 居間
    room(2900, 4900, CORAL, '#7d3440', range(18, (i) => box(2930 + i * 112, -1600, 44, FLOOR + 1600, '#f38f75', 0, 0))) +
      ln(`M2900 750h2000M2900 830h2000M3200 696v54M3700 750v80M4300 696v54M4700 750v80`, 3, '#5f2532') +
      box(3010, 170, 270, 300, '#ffd9a0', 0) + dot(3190, 330, 52, RED, 0) + ln('M3152 164v300M3017 314h270') + p('M2984 150h70q14 170 -34 344h-36z', CREAM) + p('M3306 150h-70q-14 170 34 344h36z', CREAM) +
      p(`M3420 ${FLOOR + 40}h560l50 74h-660z`, GOLD, 0) + range(8, (i) => p(`M${3440 + i * 70} ${FLOOR + 77}l22 -22 22 22 -22 22z`, RED, 0)) +
      p('M4060 546q0 -26 28 -26h470q28 0 28 26v104h-526z', '#2f7f70') + box(4020, 588, 78, 88, MINT, 24) + box(4550, 588, 78, 88, MINT, 24) + leg(4070, 676, -8) + leg(4576, 676, 8) +
      `<g id="cushion">${p('M4280 560l84 -10 10 82 -88 6z', GOLD)}</g>` +
      `<g id="plant">${p('M4740 580h96l-14 110h-68z', CREAM)}${p('M4788 580q-90 -60 -84 -170q74 40 84 170z', '#2f7f70')}${p('M4790 580q-22 -130 34 -214q48 110 -34 214z', MINT)}${p('M4790 580q30 -110 112 -112q-16 90 -112 112z', '#2f7f70')}</g>`,
    // 廊下
    room(4900, 6500, BLUE, '#35618c', range(9, (i) => dot(4990 + i * 180, 500 + (i % 2) * 40, 9, '#a9cfe9', 0))) +
      box(4960, 0, 0, 0, INK, 0, 0) +
      ln('M5680 250q360 74 740 0', 4) +
      range(1, () => p('M5760 268l120 12 -8 44 -22 -4 -10 132 -88 -8 10 -132 -22 -2z', CREAM)) +
      p('M5946 288h44v92l46 28q10 32 -26 30l-64 -30z', RED) + `<g id="hung">${p('M6060 290h44v92l46 28q10 32 -26 30l-64 -30z', GOLD)}</g>` +
      p('M6196 280l108 -10 8 170 -40 3 -12 -96 -14 98 -42 2z', '#2c2f63') +
      box(6370, 560, 74, 130, CORAL, 8),
    // 寝室
    room(6500, 9900, NIGHT, '#2f3472', range(26, (i) => dot(6560 + i * 131, [120, 480, 300, 60][i % 4], 4, '#7b83cc', 0))) +
      box(6640, 150, 270, 290, '#12143a', 0) + dot(6800, 270, 62, '#ffe7a8', 0) + dot(6826, 252, 54, '#12143a', 0) + ln(`M6782 144v290M6647 288h270`, 3.5, '#7b83cc') +
      p('M7010 566h380v84h-380z', RED) + p('M7290 520q0 -24 24 -24h70q24 0 24 24v52h-118z', CREAM) + box(6990, 470, 30, 220, '#8a4b2a', 6) + box(7386, 440, 30, 250, '#8a4b2a', 6) +
      box(DOCK - 96, FLOOR - 12, 192, 12, GOLD, 4, 0) + box(DOCK + 70, FLOOR - 74, 34, 74, GOLD, 8) + `<circle id="led" cx="${DOCK + 87}" cy="${FLOOR - 52}" r="6" fill="${RED}"/>`,
    [1100, 2900, 4900, 6500].map(pillar).join(''),
  ].join('');

  // カメラのすぐ手前を、速く通り過ぎる物。下の端に立てる（y=0 が画面の下の端）
  const blob = (x, d) => `<g transform="translate(${x} 0)"><path d="${d}"/>${d === YARN ? WOOL : ''}</g>`;
  const LEAF = 'M-60 20l-12 -96h144l-12 96zM-6 -76q-120 -40 -128 -170q104 30 128 170zM4 -76q-40 -130 24 -230q60 110 -24 230zM10 -76q20 -110 140 -140q-10 110 -140 140z';
  const BOOKS = 'M-130 20v-44h250v44zM-104 -30v-40h210v40zM-120 -76v-36h190v36zM-20 -118l96 -52 18 32 -92 50z';
  const YARN = 'M-84 -50a84 84 0 1 0 168 0a84 84 0 1 0 -168 0zM70 12q80 30 190 -2v14q-120 34 -204 0z';
  const CHAIR = 'M-104 20l14 -230h22l-6 110h150l-6 -110h22l14 230h-24l-8 -100h-146l-8 100z';
  const NEAR = 1.55, SHADE = '#3b3154', WOOL = `<path d="M-66 -92q70 10 120 84M-80 -58q60 0 100 70M-30 -128q74 22 108 92M-52 6q20 -70 112 -100M-10 30q8 -60 90 -84" fill="none" stroke="#6a5c8c" stroke-width="6" stroke-linecap="round"/>`;
  $('front').innerHTML = `<g fill="${SHADE}">` + [[640, LEAF], [1330, BOOKS], [2130, CHAIR], [2880, YARN], [3990, LEAF], [4480, BOOKS], [4990, YARN], [5800, CHAIR], [6620, LEAF], [7330, BOOKS]].map(([x, d]) => blob(x * NEAR, d)).join('') + '</g>';

  // ネコが飛び乗る所：[はじまり, おわり, 高さ]
  const STEPS = [[1950, 2390, FLOOR - 498], [4090, 4560, FLOOR - 520], [7030, 7270, FLOOR - 566]];
  const path = (x) => { // その場所でのネコの高さと、空中にいるか
    for (const [a, b, h] of STEPS) {
      const up = (x - a + 190) / 190, down = (b + 190 - x) / 190, t = Math.min(up, down), climb = (up < down) === (dir > 0);
      if (t > 0 && t < 1) return { y: h * smooth(t) + 62 * Math.sin(Math.PI * t), air: 1, t: climb ? t : 1 - t, tilt: climb ? mix(-24, 4, t) : mix(20, -6, t) }; // のぼりは頭を上げ、おりは下げる
      if (t >= 1) return { y: h, air: 0 };
    }
    return { y: 0, air: 0 };
  };

  // ---------- ふたり ----------
  $('cast').innerHTML = `
    <g id="vac"><g id="vacIn">
      <g id="puffs" fill="${CREAM}"><circle/><circle/><circle/></g>
      <path d="M-88 -12q0 -46 52 -50h72q52 4 52 50z" fill="${CREAM}"/><path d="M-88 -12h176l-6 -14h-164z" fill="${RED}"/>
      <path d="M-88 -12q0 -46 52 -50h72q52 4 52 50z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round" transform="translate(5 -4)"/>
      <rect x="-26" y="-72" width="38" height="11" rx="5" fill="${INK}"/>
      <circle cx="-50" cy="-8" r="11" fill="${INK}"/><circle cx="50" cy="-8" r="11" fill="${INK}"/>
      <rect x="20" y="-54" width="58" height="26" rx="13" fill="${INK}"/><path id="vacEyes" fill="none" stroke="#7df0c4" stroke-width="5" stroke-linecap="round"/>
      <path id="brush" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <g id="sock"><path d="M82 -52h24v32l24 13q6 17 -15 15l-33 -15z" fill="${GOLD}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/></g>
    </g></g>
    <g id="cat"><g id="catBody"></g><g id="zzz" fill="${CREAM}" font-family="Dela Gothic One, sans-serif"><text x="10" y="0" font-size="24">z</text><text x="34" y="-32" font-size="34">z</text><text x="66" y="-74" font-size="46">z</text></g></g>`;
  $('cast').insertAdjacentHTML('beforeend', `<g id="gasp" fill="${CREAM}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M-9 -52L-3 -14H9L19 -52zM-4 -4h14v13h-14z"/></g>`);
  const set = (id, d) => $(id).setAttribute('d', d);
  const at = (id, t) => $(id).setAttribute('transform', t);
  const f1 = (n) => n.toFixed(1);
  // ネコの姿勢。走りは進んだ距離、飛び乗りは高さ、止まったあとの立ち姿は時間で決める
  const poseCat = (x, way, hop, rest, t) => {
    const jump = hop ? Math.sin(Math.PI * hop) : way.air ? smooth(Math.min(way.t, 1 - way.t) * 4) : 0, k = hop || way.t;
    let p = Neko.blend(Neko.run(x / cat.lap * Math.sign(face || 1)), Neko.STAND, hop ? 0 : rest * (1 - jump));
    if (jump) p = Neko.blend(p, Neko.run(mix(.52, .95, k)), jump); // 後ろ脚で蹴る所から、前脚で着く所まで
    if (hop > .55) p = Neko.blend(p, Neko.NAP, smooth((hop - .55) / .45));
    return p.map((n, i) => i > 16 && i < 25 && i % 2 ? n + Math.sin(t * 2.4 - i * .3) * rest * (i - 15) * 2 : n); // しっぽの先ほど大きくゆれる
  };
  const EYES = { hunt: 'M32 -46l12 7M56 -39l12 -7', scared: 'M38 -45v8M60 -45v8', idle: 'M33 -41h11M55 -41h11', sleep: 'M33 -39q5 4 11 0M55 -39q5 4 11 0' };

  // ---------- 題名の文字（ネコが下を通ると跳ねる） ----------
  const title = $('title'), word = title.textContent;
  title.setAttribute('aria-label', word);
  title.innerHTML = [...word].map((c) => `<span aria-hidden="true">${c}</span>`).join('');
  const letters = [...title.children], swings = [...document.querySelectorAll('.swing')];

  // ---------- ネコをえらぶ ----------
  const pick = $('pick'), kinds = Object.keys(Neko.KINDS), ask = new URLSearchParams(location.search);
  let kind = kinds.includes(ask.get('neko')) ? ask.get('neko') : 'mike', kid = ask.has('ko') ? ask.get('ko') === '1' : !kinds.includes(ask.get('neko'));
  const radio = (name, value, on, inside, label) => `<label><input type="radio" name="${name}" value="${value}" ${on ? 'checked' : ''} aria-label="${label}">${inside}</label>`;
  $('kinds').insertAdjacentHTML('beforeend', kinds.map((k) => radio('neko', k, k === kind, '<i></i>', Neko.KINDS[k].name)).join('') + '<s></s>');
  $('ages').insertAdjacentHTML('beforeend', radio('ko', 0, !kid, '<span>おとな</span>', 'おとな') + radio('ko', 1, kid, '<span>子猫</span>', '子猫') + '<s></s>');
  const icons = pick.querySelectorAll('#kinds i'), btn = $('pickBtn');
  const open = (on, focus = on ? document.activeElement === btn : $('pickBox').contains(document.activeElement)) => {
    pick.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); $('pickBox').inert = !on;
    if (focus) (on ? pick.querySelector('#kinds :checked') : btn).focus({ preventScroll: true });
  };
  const choose = (changed) => {
    cat = Neko.make($('catBody'), kind, kid);
    if (changed !== 'neko') icons.forEach((icon, i) => { icon.innerHTML = Neko.face(kinds[i], kid); });
    const i = kinds.indexOf(kind);
    $('kinds').style.setProperty('--i', i); $('ages').style.setProperty('--i', +kid);
    btn.firstElementChild.replaceChildren(icons[i].firstElementChild.cloneNode(true));
    $('pickName').textContent = Neko.KINDS[kind].name + (kid ? 'の子猫' : '');
    if (!changed) return;
    swap = performance.now(); idle = Math.min(idle, 4.5); wake();
    const u = new URL(location); u.searchParams.set('neko', kind); u.searchParams.set('ko', +kid); history.replaceState(history.state, '', u);
  };
  pick.addEventListener('change', (e) => { if (e.target.name === 'neko') kind = e.target.value; else kid = e.target.value === '1'; choose(e.target.name); });
  btn.onclick = () => open(!pick.classList.contains('open'), true);
  pick.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pick.classList.contains('open')) open(false); });

  // ---------- 1 コマ ----------
  let cat, look = 1, swap = -9, was = 0; // いまのネコ・頭の向き・入れ替えた時刻・前に止まっていた場所
  let S = 1, top = 0, cam = 0, vel = 0, face = 1, dir = 1, idle = 0, turned = -9, before = 0, busy = false, homes = [];
  const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
  const goal = () => clamp(scrollY / (maxScroll() || 1)) * END;
  // スマホでアドレス欄が引っこんでも組み直さないよう、高さは「欄が出ているとき」の 100svh で決める
  let shape = '';
  const size = () => {
    const VH = $('small').offsetHeight, now = `${innerWidth} ${VH}`;
    if (now === shape) return;
    shape = now;
    const keep = goal() / END;
    S = Math.min(VH / 900, innerWidth / 640);
    half = innerWidth / S / 2; const tall = VH / S > 1100;
    top = Math.max(0, VH * (tall ? .76 : .85) - 730 * S);
    END = DOCK + Math.min(270, half - 125); ahead = Math.min(172, half - 165); reach = clamp((half - 340) / 100) * 34;
    $('track').style.height = `${END * S * .8 + VH}px`;
    scrollTo(0, keep * maxScroll());
    homes = letters.map((l) => l.offsetLeft + l.offsetWidth / 2 - title.offsetWidth / 2);
  };
  const frame = (now) => {
    const dt = Math.min(.05, (now - before) / 1000 || .016); before = now;
    const to = goal(), old = cam;
    cam = Math.abs(to - cam) < .3 ? to : cam + (to - cam) * (1 - Math.exp(-dt * 9));
    vel = mix(vel, (cam - old) / dt, 1 - Math.exp(-dt * 14));
    const speed = Math.abs(vel);
    if (speed > 40 && Math.sign(vel) !== dir) { dir = Math.sign(vel); turned = now; } // 振り返った瞬間
    idle = speed < 40 ? idle + dt : 0;
    face += (dir - face) * (1 - Math.exp(-dt * 16));
    const fast = clamp(speed / 3200), rest = smooth((idle - .06) / .25), t = now / 1000;
    $('front').style.transform = `translate(${(-cam * NEAR * S).toFixed(2)}px, ${innerHeight}px) scale(${S})`;
    $('world').style.transform = `translate(${(-cam * S).toFixed(2)}px, ${top.toFixed(2)}px) scale(${S})`;

    // そうじきは左、ネコは右。並びは変えず、向きだけ変えると追う側が入れ替わる
    const vx = Math.min(DOCK, cam - 178 + 46 * fast * dir), cx = Math.min(DOCK, cam + ahead + reach * fast * dir - clamp(ahead + cat.lap * .48 - half, 0, 70) * (1 - face) / 2); // 細い画面で左へ走るときは、しっぽが切れないよう内側へ
    const hop = smooth((vx - (DOCK - 300)) / 240), home = vx > DOCK - 60;
    const way = path(cx), y = home ? 66 : hop ? 66 * hop + 80 * Math.sin(Math.PI * hop) : way.y;
    const turn = Math.abs(face) < .12 ? .12 * Math.sign(face || 1) : face;
    const pop = clamp((now - swap) / 380), hush = home ? 1 : rest * (hop ? 0 : 1), back = dir > 0 && hush > .6 && !home && !way.air ? -1 : 1; // 逃げて止まったら、うしろのそうじきを見る
    look += (back - look) * (1 - Math.exp(-dt * 16));
    // 振り返る途中で、体は細くなっても、顔はつぶさない
    const width = home ? 1 : wide(face, .6), head = wide(look, .9) * Math.max(1, .9 / Math.abs(width));
    at('cat', `translate(${f1(cx)} ${f1(FLOOR - y - 34 * Math.sin(Math.PI * pop))}) scale(${width.toFixed(3)} 1) rotate(${f1(way.air && !hop ? way.tilt * smooth(Math.min(way.t, 1 - way.t) * 4) : 0)} 0 -70)`);
    const pose = home ? Neko.NAP : poseCat(cx, way, hop, cx >= DOCK && !hop ? 0 : rest, t);
    const mood = home ? 'sleep' : hop || hush > .5 ? 'calm' : dir < 0 ? 'hunt' : 'scared';
    cat.draw(pose, head, mood, home ? 8 : 5 * (1 - rest), rest > .9 && idle < 4.5 && t % 2.6 < .13);
    $('zzz').style.display = home ? '' : 'none'; at('zzz', `translate(${f1(cat.top[0] + 6)} ${f1(cat.top[1] - 4)})`);
    // 追われる側に回ったほうの頭の上に「！」
    const g = (now - turned) / 620, run = dir > 0 ? [cx + cat.top[0], FLOOR - way.y + cat.top[1] - 14] : [vx, FLOOR - 86];
    at('gasp', `translate(${f1(run[0])} ${f1(run[1])}) scale(${g < 1 && !home ? f1(1.25 * Math.min(1, g * 7)) : 0})`);
    const shake = home ? 0 : Math.sin(vx / 9) * 2.2 * clamp(speed / 500);
    at('vac', `translate(${f1(vx)} ${f1(FLOOR + shake)}) scale(${turn.toFixed(3)} 1)`);
    at('vacIn', `rotate(${f1(home ? 0 : -5 * fast)})`);
    set('vacEyes', EYES[home ? 'sleep' : rest > .5 ? 'idle' : dir > 0 ? 'hunt' : 'scared']);
    const b = vx / 14; set('brush', `M88 -4l${f1(14 * Math.cos(b))} ${f1(5 * Math.sin(b))}M88 -4l${f1(-14 * Math.cos(b))} ${f1(-5 * Math.sin(b))}`);
    const got = vx > 6060; $('sock').style.display = got ? '' : 'none';
    $('hung').style.display = got ? 'none' : ''; at('hung', `translate(0 ${f1(236 * clamp((cx - 6060) / 150) ** 2)})`); // ネコが通ると落ちて、そうじきが拾う
    [...$('puffs').children].forEach((c, i) => { const k = ((vx * dir / 150 + i / 3) % 1 + 1) % 1; c.setAttribute('cx', f1(-96 - k * 74)); c.setAttribute('cy', f1(-14 - k * 26)); c.setAttribute('r', f1((5 + k * 14) * clamp(speed / 500) * (home ? 0 : 1))); c.setAttribute('opacity', f1(1 - k)); });

    // 走り出したら選ぶ所を小さくたたみ、はじめの場所へもどって止まったら、また開く
    if (speed > 260 && Math.abs(cam - was) > 120 && pick.classList.contains('open')) open(false);
    if (speed < 40) { if (cam < 60 && was > 60) open(true); was = cam; }

    // 通ったあとの部屋。どれも場所だけで決まるので、もどれば元にもどる
    letters.forEach((l, i) => { l.style.transform = `translateY(${f1(-54 * clamp(speed / 500) * Math.exp(-(((cx - homes[i]) / 95) ** 2)))}px)`; });
    swings.forEach((g) => { const x = +g.dataset.x; g.setAttribute('transform', `rotate(${f1(clamp(-vel / 420, -9, 9) * Math.exp(-(((cam - x) / 900) ** 2)))} ${x} -500)`); });
    at('plant', `rotate(${f1(13 * smooth((vx - 4700) / 90) + 5 * Math.sin((vx - 4700) / 30) * Math.exp(-Math.max(0, vx - 4700) / 160) * +(vx > 4700))} 4790 690)`);
    at('cushion', `translate(0 ${f1(-90 * Math.max(0, Math.sin(Math.PI * clamp((cx - 4260) / 260))))}) rotate(${f1(360 * smooth((cx - 4260) / 260))} 4326 594)`);
    $('end').style.opacity = smooth((vx - (DOCK - 90)) / 80); // 寝てから出す
    $('led').setAttribute('fill', home ? '#7df0c4' : RED);

    busy = !document.hidden && (cam !== to || idle < 5 || Math.abs(face - dir) > .01); // 止まって 5 秒で、しっぽも休む
    if (busy) requestAnimationFrame(frame);
  };
  const wake = () => { if (!busy) { busy = true; before = 0; requestAnimationFrame(frame); } };
  addEventListener('scroll', () => { idle = Math.min(idle, 4.9); wake(); }, { passive: true });
  addEventListener('resize', () => { size(); wake(); });
  document.addEventListener('visibilitychange', wake);
  $('again').onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); };
  // Tab で文章の中のリンクへ移ったら、そこまで走る
  document.addEventListener('focusin', (e) => { const c = e.target.closest('.card'); if (c) { $('stage').scrollTo(0, 0); scrollTo({ top: Math.min(1, +c.style.getPropertyValue('--x') / END) * maxScroll(), behavior: 'smooth' }); } });
  document.fonts.ready.then(() => { shape = ''; size(); wake(); });
  choose(); size(); cam = was = goal(); open(cam < 60); wake();
})();
