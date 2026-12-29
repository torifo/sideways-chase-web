# ネコとそうじき - スクロールで横に走る追いかけっこ

<p align="center">
  <img src="docs/images/logo.svg" alt="ネコとそうじきのマーク。黄色い地に三毛の子猫の顔" width="96">
</p>

<p align="center">
  <!-- tech-stack:start -->
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&logo=svg&logoColor=black" alt="SVG">
  <!-- tech-stack:end -->
</p>

縦にスクロールすると、ロボットそうじきに追われたネコが、玄関から寝室まで横へ走り抜けます。上へもどすとふたりとも振り返り、こんどはネコが追いかける側になります。走るネコは、黒猫・三毛・マンチカンなど 7 種類の、おとなと子猫からえらべます。

**開く**: https://torifo.github.io/sideways-chase-web/

![スクロールで横へ走り、上へもどすと追いかける側が入れ替わる様子](docs/images/demo.webp)

| 逃げるネコ | もどると逆になる | 電池が切れたら休戦 |
|:---:|:---:|:---:|
| ![机の上を走って逃げる三毛の子猫と、下を追うそうじき](docs/images/run.webp) | ![左へ逃げるそうじきと、追いかける三毛の子猫](docs/images/reverse.webp) | ![充電台で止まったそうじきの上で眠る三毛の子猫](docs/images/end.webp) |

![はじめの画面の下にある、おとなと子猫の切り替えと、7 種類のネコの顔](docs/images/pick.webp)

## できること

- **ネコをえらぶ**: 黒猫・茶トラ・三毛・シャム・スコティッシュフォールド・マンチカン・ノルウェージャンの、おとなと子猫。押すとその場で入れ替わる。走っているあいだは左下の「ネコをえらぶ」から開ける。えらんだネコは URL に残り（例 [`?neko=munchkin&ko=1`](https://torifo.github.io/sideways-chase-web/?neko=munchkin&ko=1)）、開き直しても同じ子が走る
- **進む・もどる・止まる**: 下へ送ると右へ、上へもどすと左へ走る。止めると、ふたりも立ち止まる
- **立場の入れ替わり**: 振り返った瞬間、追われる側の頭に「！」が出る
- **ネコの表情**: ふだん・逃げるとき・追いかけるとき・眠るときの 4 つ。立ち止まると、まばたきもする
- **部屋のしかけ**: ネコは机・ソファ・ベッドに飛び乗り、クッションは跳ね、植木は傾き、靴下は落ちて拾われる。もどすと、部屋も元にもどる
- **動きを減らす設定**: OS で動きを減らす設定にしていると、横に走らず、文章を縦に読むページになる

## 技術

- 画像は 0 枚。部屋もふたりも、JavaScript が書き出す SVG で描いている。色の版と線の版を少しずらして、昔の印刷のように見せている
- ネコが走る姿勢は、マイブリッジの連続写真「[Animal Locomotion](https://commons.wikimedia.org/wiki/File:Cat_galloping_(rbm-QP301M8-1887-720).jpg)」720 番（1887 年、パブリックドメイン）から読み取った。走る 1 周の 14 コマで、背中・腹・ひじ・手首・ひざ・かかと・しっぽの位置を数値にして、そのあいだを滑らかにつないでいる
- 走る姿勢は、時間ではなく進んだ距離から決めている。着いた足は、床の上でほとんどすべらない。止めれば止まり、もどせば逆向きに走る
- 顔と体の比率は可愛さを優先し、頭を大きく、脚を短く太くした。顔は両目が見える斜め前向き。基本の比率に種類ごとの倍率を掛け、子猫にはさらに子猫の倍率を掛けている。模様は体の曲がりに付いて動く
- 部屋のしかけは、すべて場所だけで決まる。どこから来ても同じ見た目になる
- ライブラリもビルドも使わない、4 つのファイルだけのページ

## 手元で動かす

```bash
git clone https://github.com/torifo/sideways-chase-web.git
cd sideways-chase-web
python3 -m http.server 8000
```

ブラウザで http://localhost:8000 を開きます。

## 構成

| ファイル | 中身 |
|---|---|
| `index.html` | 文章と、絵を入れる枠 |
| `style.css` | 見た目。横に走る版と、縦に読む版 |
| `neko.js` | ネコの絵。走る姿勢の数値、体の比率・模様、目・口・耳で描く表情 |
| `script.js` | 部屋・そうじきの絵、スクロールに合わせた動き、表情の切り替えとまばたき、ネコをえらぶ所 |
| `docs/images/` | この README の絵 |

## ライセンス

© 2026 torifo. All rights reserved.

無断での利用・改変・再配布はできません。
