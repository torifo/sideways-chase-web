# ネコとそうじき - スクロールで横に走る追いかけっこ

<p align="center">
  <img src="docs/images/logo.svg" alt="ネコとそうじきのマーク。黄色い地に黒いネコの顔" width="96">
</p>

<p align="center">
  <!-- tech-stack:start -->
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&logo=svg&logoColor=black" alt="SVG">
  <!-- tech-stack:end -->
</p>

縦にスクロールすると、ロボットそうじきに追われた黒いネコが、玄関から寝室まで横へ走り抜けます。上へもどすとふたりとも振り返り、こんどはネコが追いかける側になります。

**開く**: https://torifo.github.io/sideways-chase-web/

![スクロールで横へ走り、上へもどすと追いかける側が入れ替わる様子](docs/images/demo.webp)

| 逃げるネコ | もどると逆になる | 電池が切れたら休戦 |
|:---:|:---:|:---:|
| ![机の上を走って逃げるネコと、下を追うそうじき](docs/images/run.webp) | ![左へ逃げるそうじきと、追いかけるネコ](docs/images/reverse.webp) | ![充電台で止まったそうじきの上で眠るネコ](docs/images/end.webp) |

## できること

- **進む・もどる・止まる**: 下へ送ると右へ、上へもどすと左へ走る。止めると、ふたりも立ち止まる
- **立場の入れ替わり**: 振り返った瞬間、追われる側の頭に「！」が出て、目つきも変わる
- **部屋のしかけ**: ネコは机・ソファ・ベッドに飛び乗り、クッションは跳ね、植木は傾き、靴下は落ちて拾われる。もどすと、部屋も元にもどる
- **動きを減らす設定**: OS で動きを減らす設定にしていると、横に走らず、文章を縦に読むページになる

## 技術

- 画像は 0 枚。部屋もふたりも、JavaScript が書き出す SVG で描いている。色の版と線の版を少しずらして、昔の印刷のように見せている
- 走る姿勢は、時間ではなく進んだ距離から決めている。止めれば止まり、もどせば逆向きに走る
- 脚は、付け根と足先の位置から、ひざの位置を計算している
- 部屋のしかけは、すべて場所だけで決まる。どこから来ても同じ見た目になる
- ライブラリもビルドも使わない、3 つのファイルだけのページ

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
| `script.js` | 部屋・ネコ・そうじきの絵と、スクロールに合わせた動き |
| `docs/images/` | この README の絵 |

## ライセンス

© 2026 torifo. All rights reserved.

無断での利用・改変・再配布はできません。
