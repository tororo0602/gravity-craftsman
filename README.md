# 重力職人

スマホを傾けて鋼の玉を転がし、光る台まで運ぶ3D物理パズル。夜の工房が舞台の全8面。

- 遊ぶ: GitHub Pages で公開した `index.html` を開く
- 操作: スマホの傾き / 画面ドラッグ / 矢印キー・WASD（R:やり直し Esc:休止 C:水平）
- 中身: Three.js + cannon-es（`src/` を esbuild で `game.js` にまとめたもの）

ビルド: `npm i && npx esbuild src/main.js --bundle --minify --format=iife --outfile=game.js`
