// 世界ごとの床・壁・小物のテクスチャ（すべて手続き生成、継ぎ目なしで繰り返せる）
import * as THREE from 'three';

export function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// 繰り返せる値ノイズ
function lattice(P, r) { const a = new Float32Array(P * P); for (let i = 0; i < a.length; i++) a[i] = r(); return a; }
export function makeNoise(seed, base = 4, oct = 5) {
  const r = rng(seed);
  const L = [];
  for (let o = 0; o < oct; o++) { const P = base << o; L.push({ P, a: lattice(P, r) }); }
  const one = (l, x, y) => {
    const P = l.P, fx = x * P, fy = y * P;
    const ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
    const ux = tx * tx * (3 - 2 * tx), uy = ty * ty * (3 - 2 * ty);
    const x0 = ((ix % P) + P) % P, y0 = ((iy % P) + P) % P, x1 = (x0 + 1) % P, y1 = (y0 + 1) % P;
    const a = l.a[y0 * P + x0], b = l.a[y0 * P + x1], c = l.a[y1 * P + x0], d = l.a[y1 * P + x1];
    return (a * (1 - ux) + b * ux) * (1 - uy) + (c * (1 - ux) + d * ux) * uy;
  };
  // fbm(x,y) は 0..1 の座標で、0..1 を返す
  return (x, y, n = oct, start = 0) => {
    let s = 0, w = 0, amp = 1;
    for (let o = start; o < Math.min(oct, start + n); o++) { s += one(L[o], x, y) * amp; w += amp; amp *= 0.5; }
    return s / w;
  };
}

function finish(cv, srgb = true, renderer) {
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  return t;
}
// 1ピクセルずつ描く：f(u,v,x,y) -> [r,g,b] (0..255)。g2 があれば粗さ（0..1）も一緒に作る
function pixels(size, f, renderer, withRough = true) {
  const c1 = document.createElement('canvas'); c1.width = c1.height = size;
  const c2 = document.createElement('canvas'); c2.width = c2.height = size;
  const x1 = c1.getContext('2d'), x2 = c2.getContext('2d');
  const i1 = x1.createImageData(size, size), i2 = x2.createImageData(size, size);
  const d1 = i1.data, d2 = i2.data, out = [0, 0, 0, 0.5, 0];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    out[3] = 0.5; out[4] = 0;
    f(x / size, y / size, x, y, out);
    const i = (y * size + x) * 4;
    d1[i] = out[0]; d1[i + 1] = out[1]; d1[i + 2] = out[2]; d1[i + 3] = 255;
    const r = Math.max(0, Math.min(255, out[3] * 255));
    d2[i] = r; d2[i + 1] = Math.max(0, Math.min(255, out[4] * 255)); d2[i + 2] = r; d2[i + 3] = 255;
  }
  x1.putImageData(i1, 0, 0); x2.putImageData(i2, 0, 0);
  return { map: finish(c1, true, renderer), rough: withRough ? finish(c2, false, renderer) : null };
}
const mix = (a, b, t) => a + (b - a) * t;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sst = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// 縞鋼板（溶鉱炉）：滑り止めの菱形、継ぎ目とリベット、錆
export function ironTex(renderer, size = 512) {
  const n = makeNoise(31, 4, 6), n2 = makeNoise(77, 8, 4);
  return pixels(size, (u, v, x, y, o) => {
    const P = 0.5; // 板の大きさ（テクスチャの半分）
    const pu = (u % P) / P, pv = (v % P) / P;
    // 菱形の突起
    const gu = (u * 16) % 1, gv = (v * 16) % 1, odd = Math.floor(v * 16) % 2;
    const lu = odd ? gu : (gu + 0.5) % 1, lv = gv;
    const dx = lu - 0.5, dy = lv - 0.5;
    const a = 0.7853, rx = dx * Math.cos(a) - dy * Math.sin(a), ry = dx * Math.sin(a) + dy * Math.cos(a);
    const tread = (Math.abs(rx) < 0.34 && Math.abs(ry) < 0.07) ? 1 : 0;
    const seam = Math.min(pu, 1 - pu, pv, 1 - pv) < 0.008 ? 1 : 0;
    const rv = [0.06, 0.94].some(a => [0.06, 0.5, 0.94].some(b => Math.hypot(pu - a, pv - b) < 0.018)) || [0.5].some(a => [0.06, 0.94].some(b => Math.hypot(pu - a, pv - b) < 0.018));
    const rust = sst(0.55, 0.78, n(u, v) + n2(u, v) * 0.25);
    let g = 70 + n(u, v, 3, 2) * 40 + tread * 28;
    let r = g * 1.02, b = g * 1.05;
    r = mix(r, 120, rust * 0.8); g = mix(g, 62, rust * 0.8); b = mix(b, 38, rust * 0.8);
    if (seam) { r *= 0.35; g *= 0.35; b *= 0.35; }
    if (rv) { r += 40; g += 38; b += 36; }
    o[0] = r; o[1] = g; o[2] = b;
    o[3] = seam ? 0.9 : tread ? 0.32 : mix(0.55, 0.95, rust);
    o[4] = 0.75 - rust * 0.7; // 金属っぽさ（緑のチャンネル）
  }, renderer);
}

// 石畳（洞窟・試練）：ずらした長方形の石、目地、苔なし
export function stoneTex(renderer, { size = 512, base = [92, 96, 104], tint = [1, 1, 1], seed = 5, rows = 6 } = {}) {
  const n = makeNoise(seed, 4, 6), r = rng(seed + 9);
  const tone = Array.from({ length: 64 }, () => 0.8 + r() * 0.35);
  return pixels(size, (u, v, x, y, o) => {
    const row = Math.floor(v * rows), off = (row % 2) * 0.5 / 3;
    const cu = (u + off) * 3, col = Math.floor(cu);
    const fu = cu - col, fv = v * rows - row;
    const id = ((row * 7 + ((col % 3) + 3) % 3) * 13) % 64;
    const w = n(u, v, 2, 3) * 0.03;
    const edge = Math.min(fu, 1 - fu, fv * 0.5, (1 - fv) * 0.5) + w;
    const grout = 1 - sst(0.008, 0.03, edge);
    const bev = sst(0.02, 0.07, edge);
    const k = tone[id] * (0.75 + n(u, v) * 0.5) * mix(0.82, 1, bev);
    o[0] = mix(base[0] * k * tint[0], 30, grout); o[1] = mix(base[1] * k * tint[1], 28, grout); o[2] = mix(base[2] * k * tint[2], 30, grout);
    o[3] = mix(0.62 + n(u * 2 % 1, v * 2 % 1, 3) * 0.3, 1, grout);
  }, renderer);
}

// 時計塔の床：黒い石の正方形タイル、真鍮の象嵌
export function tileTex(renderer, size = 512) {
  const n = makeNoise(41, 4, 6);
  return pixels(size, (u, v, x, y, o) => {
    const T = 4, fu = (u * T) % 1, fv = (v * T) % 1, ci = (Math.floor(u * T) + Math.floor(v * T)) % 2;
    const e = Math.min(fu, 1 - fu, fv, 1 - fv);
    const inlay = e < 0.025 ? 1 : 0;
    const vein = sst(0.47, 0.5, Math.abs(n(u, v, 4, 1) - 0.5) < 0.012 ? 0.5 : 0);
    const k = (ci ? 0.75 : 1) * (0.85 + n(u, v) * 0.3);
    if (inlay) { o[0] = 196; o[1] = 150; o[2] = 76; o[3] = 0.25; o[4] = 1; return; }
    o[0] = 46 * k + vein * 60; o[1] = 50 * k + vein * 60; o[2] = 60 * k + vein * 64;
    o[3] = 0.22 + n(u, v, 2, 3) * 0.2;
  }, renderer);
}

// 氷：淡い水色、白いひび
export function iceTex(renderer, size = 512) {
  const n = makeNoise(13, 3, 6), r = rng(4);
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const c = cv.getContext('2d');
  // ひびは別に線で描いてから合成
  c.fillStyle = '#000'; c.fillRect(0, 0, size, size);
  c.strokeStyle = '#fff'; c.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    let x = r() * size, y = r() * size, a = r() * 6.28;
    c.lineWidth = 0.6 + r() * 1.8; c.globalAlpha = 0.35 + r() * 0.6;
    c.beginPath(); c.moveTo(x, y);
    for (let k = 0; k < 9; k++) {
      a += (r() - 0.5) * 1.1; x += Math.cos(a) * 18; y += Math.sin(a) * 18;
      c.lineTo(x, y);
      if (r() < 0.25) { c.moveTo(x, y); a += (r() - 0.5) * 2.5; }
    }
    c.stroke();
  }
  const cr = c.getImageData(0, 0, size, size).data;
  return pixels(size, (u, v, x, y, o) => {
    const k = cr[(y * size + x) * 4] / 255;
    const f = n(u, v);
    const frost = sst(0.55, 0.8, f);
    o[0] = mix(150, 235, frost) + k * 70; o[1] = mix(205, 245, frost) + k * 40; o[2] = mix(235, 255, frost) + k * 20;
    o[3] = 0.04 + frost * 0.35 + k * 0.4;
  }, renderer);
}

// 濡れたアスファルト：細かい粒と、鏡のような水たまり
export function asphaltTex(renderer, size = 512) {
  const n = makeNoise(57, 3, 6), r = rng(2);
  return pixels(size, (u, v, x, y, o) => {
    const grain = ((x * 73856093 ^ y * 19349663) >>> 0) % 997 / 997;
    const p = sst(0.5, 0.56, n(u, v));
    const g = 34 + grain * 22 + n(u, v, 2, 4) * 20;
    // 白線（破線）
    const line = (Math.abs(u - 0.5) < 0.012 && (v * 4) % 1 < 0.55) ? 1 : 0;
    o[0] = mix(g, 14, p) + line * 120; o[1] = mix(g, 15, p) + line * 116; o[2] = mix(g * 1.05, 20, p) + line * 100;
    o[3] = mix(0.55 + grain * 0.25, 0.02, p) * (line ? 0.7 : 1);
  }, renderer);
}

// 草（上面）
export function grassTex(renderer, size = 512) {
  const n = makeNoise(88, 4, 6), r = rng(19);
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const c = cv.getContext('2d');
  c.fillStyle = '#000'; c.fillRect(0, 0, size, size);
  for (let i = 0; i < 9000; i++) {
    const x = r() * size, y = r() * size, l = 3 + r() * 7, a = -1.57 + (r() - 0.5) * 1.2;
    c.strokeStyle = `rgba(255,255,255,${0.2 + r() * 0.5})`; c.lineWidth = 0.8 + r();
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
  }
  const bl = c.getImageData(0, 0, size, size).data;
  return pixels(size, (u, v, x, y, o) => {
    const b = bl[(y * size + x) * 4] / 255;
    const f = n(u, v), dry = sst(0.55, 0.75, f);
    const flower = (((x * 92837111) ^ (y * 689287499)) >>> 0) % 4000 === 0 ? 1 : 0;
    o[0] = mix(56, 118, dry) + b * 40 + flower * 200; o[1] = mix(104, 132, dry) + b * 60 + flower * 160; o[2] = mix(36, 52, dry) + b * 20 + flower * 160;
    o[3] = 0.85 - b * 0.2;
  }, renderer);
}

// 岩（島の裏・洞窟の壁）：層と割れ目
export function rockTex(renderer, { size = 512, base = [104, 92, 84], seed = 61 } = {}) {
  const n = makeNoise(seed, 4, 6), n2 = makeNoise(seed + 3, 2, 4);
  return pixels(size, (u, v, x, y, o) => {
    const strata = 0.5 + 0.5 * Math.sin((v + n2(u, v) * 0.35) * Math.PI * 2 * 7);
    const f = n(u, v);
    const crack = sst(0.012, 0, Math.abs(n(u, v, 3, 1) - 0.5));
    const k = (0.6 + f * 0.55) * mix(0.85, 1.08, strata) * (1 - crack * 0.6);
    o[0] = base[0] * k; o[1] = base[1] * k; o[2] = base[2] * k;
    o[3] = 0.85 + crack * 0.1;
  }, renderer);
}

// 大理石（空中庭園の手すり・壁）
export function marbleTex(renderer, size = 512) {
  const n = makeNoise(29, 3, 6);
  return pixels(size, (u, v, x, y, o) => {
    const t = Math.sin((u * 2 + n(u, v) * 5) * Math.PI * 2);
    const vein = Math.pow(1 - Math.abs(t), 9);
    const k = 0.92 + n(u, v, 2, 3) * 0.12;
    o[0] = 236 * k - vein * 70; o[1] = 230 * k - vein * 72; o[2] = 222 * k - vein * 64;
    o[3] = 0.25 + vein * 0.3;
  }, renderer);
}

// 水晶：紫から水色、光る筋
export function crystalTex(renderer, size = 512) {
  const n = makeNoise(97, 3, 6);
  return pixels(size, (u, v, x, y, o) => {
    const f = n(u, v);
    const facet = Math.floor(f * 7) / 7;
    const vein = Math.pow(1 - Math.abs(Math.sin((u + v + n(u, v, 3, 2)) * Math.PI * 6)), 14);
    o[0] = mix(80, 40, facet) + vein * 120; o[1] = mix(40, 150, facet) + vein * 140; o[2] = mix(180, 230, facet) + vein * 30;
    o[3] = 0.08 + (1 - facet) * 0.15;
    o[4] = cl(vein * 1.2 + facet * 0.25); // 光る強さ（緑）
  }, renderer);
}

// 縁取り：黄色と黒の警告帯
export function hazardTex(renderer) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const c = cv.getContext('2d');
  c.fillStyle = '#1a1612'; c.fillRect(0, 0, 128, 128);
  c.fillStyle = '#e0a810';
  for (let i = -2; i < 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64 + 32, 0); c.lineTo(i * 64 + 160, 128); c.lineTo(i * 64 + 128, 128); c.fill(); }
  return { map: finish(cv, true, renderer), rough: null };
}

// 木箱
export function crateTex(renderer) {
  const S = 512;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d'), r = rng(3), n = makeNoise(12, 6, 5);
  const img = c.createImageData(S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const pl = Math.floor(y / (S / 5)), fy = (y % (S / 5)) / (S / 5);
    const g = 0.5 + 0.5 * Math.sin((x / S * 40 + n(x / S, y / S) * 8 + pl * 3));
    const k = (0.7 + g * 0.3) * (fy < 0.03 || fy > 0.97 ? 0.45 : 1) * (0.85 + pl % 2 * 0.12);
    const i = (y * S + x) * 4; d[i] = 150 * k; d[i + 1] = 100 * k; d[i + 2] = 56 * k; d[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  // 枠と筋交い
  const board = (x, y, w, h, rot) => {
    c.save(); c.translate(x, y); c.rotate(rot);
    const gr = c.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, '#a87648'); gr.addColorStop(0.5, '#8a5a32'); gr.addColorStop(1, '#5a3a1e');
    c.fillStyle = gr; c.fillRect(-w / 2, -h / 2, w, h);
    c.strokeStyle = 'rgba(30,18,8,.7)'; c.lineWidth = 3; c.strokeRect(-w / 2, -h / 2, w, h); c.restore();
  };
  board(S / 2, S / 2, S * 1.3, 60, Math.PI / 4);
  board(S / 2, 32, S, 64, 0); board(S / 2, S - 32, S, 64, 0); board(32, S / 2, 64, S, 0); board(S - 32, S / 2, 64, S, 0);
  // 鉄の角金具と鋲
  c.fillStyle = '#2a2724';
  for (const [x, y] of [[0, 0], [S, 0], [0, S], [S, S]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(Math.abs(x - 110), y); c.lineTo(x, Math.abs(y - 110)); c.fill(); }
  c.fillStyle = '#8a857e';
  for (const [x, y] of [[32, 32], [S - 32, 32], [32, S - 32], [S - 32, S - 32], [S / 2, 32], [S / 2, S - 32], [32, S / 2], [S - 32, S / 2]]) { c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(20,12,6,.75)'; c.font = 'bold 54px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.save(); c.translate(S / 2 + 70, S / 2 - 70); c.rotate(-0.08); c.fillText('重', 0, 0); c.restore();
  return finish(cv, true, renderer);
}

// 鉄樽の胴
export function barrelTex(renderer) {
  const W = 512, Hh = 256;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
  const c = cv.getContext('2d'), n = makeNoise(5, 4, 5);
  const img = c.createImageData(W, Hh), d = img.data;
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
    const f = n(x / W, y / Hh);
    const rust = sst(0.55, 0.8, f);
    const i = (y * W + x) * 4;
    d[i] = mix(62, 128, rust); d[i + 1] = mix(40, 62, rust); d[i + 2] = mix(34, 34, rust); d[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  for (const y of [0.08, 0.36, 0.64, 0.92]) {
    const yy = y * Hh;
    const gr = c.createLinearGradient(0, yy - 12, 0, yy + 12); gr.addColorStop(0, '#2a2522'); gr.addColorStop(0.5, '#6c6660'); gr.addColorStop(1, '#1a1614');
    c.fillStyle = gr; c.fillRect(0, yy - 12, W, 24);
    c.fillStyle = '#9a948c';
    for (let x = 8; x < W; x += 32) { c.beginPath(); c.arc(x, yy, 3.5, 0, 7); c.fill(); }
  }
  c.fillStyle = 'rgba(230,200,120,.85)'; c.font = 'bold 60px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('鉄', W * 0.25, Hh / 2); c.fillText('鉄', W * 0.75, Hh / 2);
  return finish(cv, true, renderer);
}

// ベルトコンベア（転がす向きは +V）
export function beltTex(renderer) {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128;
  const c = cv.getContext('2d');
  c.fillStyle = '#16171a'; c.fillRect(0, 0, 128, 128);
  for (let k = 0; k < 4; k++) {
    const y = k * 32;
    const gr = c.createLinearGradient(0, y, 0, y + 14); gr.addColorStop(0, '#3a3c42'); gr.addColorStop(0.6, '#26282c'); gr.addColorStop(1, '#0c0c0e');
    c.fillStyle = gr; c.fillRect(0, y + 2, 128, 12);
  }
  return { map: finish(cv, true, renderer) };
}

// 磁石の床：赤と青の極、細い線
export function magnetTex(renderer, mode) {
  const S = 256;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d');
  const A = mode === 'rot' ? ['#14324a', '#0c1e2e'] : ['#4a1426', '#2e0c18'];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    c.fillStyle = (i + j) % 2 ? A[0] : A[1]; c.fillRect(i * S / 2, j * S / 2, S / 2, S / 2);
  }
  c.strokeStyle = 'rgba(200,210,230,.25)'; c.lineWidth = 3; c.strokeRect(2, 2, S - 4, S - 4); c.strokeRect(S / 2 - 1, -2, 2, S + 4); c.strokeRect(-2, S / 2 - 1, S + 4, 2);
  c.fillStyle = 'rgba(230,235,255,.35)'; c.font = 'bold 44px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('N', S / 4, S / 4); c.fillText('S', S * 3 / 4, S / 4); c.fillText('S', S / 4, S * 3 / 4); c.fillText('N', S * 3 / 4, S * 3 / 4);
  return finish(cv, true, renderer);
}

// 水面の凹凸（法線）
export function waterNormal(renderer, size = 256) {
  const n = makeNoise(7, 4, 5);
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) h[y * size + x] = n(x / size, y / size);
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const c = cv.getContext('2d'), img = c.createImageData(size, size), d = img.data;
  const at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = (at(x + 1, y) - at(x - 1, y)) * 9, dy = (at(x, y + 1) - at(x, y - 1)) * 9;
    const L = Math.hypot(dx, dy, 1);
    const i = (y * size + x) * 4;
    d[i] = (-dx / L * 0.5 + 0.5) * 255; d[i + 1] = (-dy / L * 0.5 + 0.5) * 255; d[i + 2] = (1 / L * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  return finish(cv, false, renderer);
}

// 滝の筋
export function streakTex() {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 256;
  const c = cv.getContext('2d'), r = rng(8);
  c.clearRect(0, 0, 128, 256);
  for (let i = 0; i < 90; i++) {
    const x = r() * 128, w = 1 + r() * 4, a = 0.15 + r() * 0.5;
    const g = c.createLinearGradient(0, 0, 0, 256);
    const s = r();
    g.addColorStop(0, `rgba(255,255,255,0)`); g.addColorStop(s * 0.5, `rgba(255,255,255,${a})`); g.addColorStop(Math.min(1, s * 0.5 + 0.4), `rgba(255,255,255,${a * 0.7})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(x, 0, w, 256);
  }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ふわっとした雲
export function cloudTex() {
  // 透明な所の色が黒に化けて縁が暗くならんよう、キャンバスを通さず直接テクスチャにする
  const S = 256, n = makeNoise(3, 3, 6);
  const d = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = x / S - 0.5, dy = y / S - 0.5, r = Math.hypot(dx * 1.1, dy * 1.6) * 2;
    const a = cl((n(x / S, y / S) * 1.3 - 0.2) * (1 - sst(0.45, 1, r)) * 1.6);
    const sh = 0.75 + 0.25 * (y / S);
    const i = (y * S + x) * 4;
    d[i] = 255 * sh; d[i + 1] = 248 * sh; d[i + 2] = 244 * sh; d[i + 3] = a * 255;
  }
  const t = new THREE.DataTexture(d, S, S);
  t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// ビルの窓
export function windowTex(renderer, seed = 1) {
  const W = 256, Hh = 512, r = rng(seed);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
  const c = cv.getContext('2d');
  c.fillStyle = '#000'; c.fillRect(0, 0, W, Hh);
  const cols = ['#ffd8a0', '#ffe9c8', '#a0d8ff', '#ff9ad0', '#fff2a8'];
  for (let y = 6; y < Hh; y += 22) for (let x = 6; x < W; x += 18) {
    if (r() < 0.42) { c.fillStyle = cols[Math.floor(r() * cols.length)]; c.globalAlpha = 0.35 + r() * 0.65; c.fillRect(x, y, 11, 14); }
  }
  c.globalAlpha = 1;
  return finish(cv, true, renderer);
}

// 看板（縦書き・横書き）
export function signTex(text, { color = '#ff3fa8', bg = '#12040c', vertical = true, w = 128, h = 512 } = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const c = cv.getContext('2d');
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.strokeStyle = color; c.lineWidth = 6; c.shadowColor = color; c.shadowBlur = 14;
  c.strokeRect(8, 8, w - 16, h - 16);
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const chars = [...text];
  if (vertical) {
    const fs = Math.min(w * 0.7, (h - 40) / chars.length * 0.9);
    c.font = `bold ${fs}px "Zen Kaku Gothic New",sans-serif`;
    chars.forEach((ch, i) => { c.shadowBlur = 18; c.fillStyle = color; c.fillText(ch, w / 2, 20 + (h - 40) * (i + 0.5) / chars.length); c.shadowBlur = 0; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(ch, w / 2, 20 + (h - 40) * (i + 0.5) / chars.length); });
  } else {
    const fs = Math.min(h * 0.6, (w - 30) / chars.length);
    c.font = `bold ${fs}px "Zen Kaku Gothic New",sans-serif`;
    c.shadowBlur = 18; c.fillStyle = color; c.fillText(text, w / 2, h / 2); c.shadowBlur = 0; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(text, w / 2, h / 2);
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// 大時計の文字盤（裏から光る）
export function dialTex() {
  const S = 1024;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, S, S);
  const R = S / 2;
  const g = c.createRadialGradient(R, R, 0, R, R, R);
  g.addColorStop(0, 'rgba(200,220,255,.9)'); g.addColorStop(0.85, 'rgba(120,150,210,.75)'); g.addColorStop(1, 'rgba(60,80,120,.6)');
  c.fillStyle = g; c.beginPath(); c.arc(R, R, R - 4, 0, 7); c.fill();
  // 窓枠（放射状の桟と同心円）
  c.strokeStyle = '#1b1610'; c.lineWidth = 14;
  for (const rr of [0.2, 0.55, 0.97]) { c.beginPath(); c.arc(R, R, R * rr, 0, 7); c.stroke(); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(R + Math.cos(a) * R * 0.2, R + Math.sin(a) * R * 0.2); c.lineTo(R + Math.cos(a) * R * 0.97, R + Math.sin(a) * R * 0.97); c.lineWidth = 8; c.stroke(); }
  const ROM = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  c.fillStyle = '#1b1610'; c.font = 'bold 86px "Shippori Mincho B1",serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  ROM.forEach((t, i) => { const a = i / 12 * Math.PI * 2 - Math.PI / 2; c.save(); c.translate(R + Math.cos(a) * R * 0.76, R + Math.sin(a) * R * 0.76); c.rotate(a + Math.PI / 2); c.fillText(t, 0, 0); c.restore(); });
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const l = i % 5 ? 0.04 : 0.07; c.lineWidth = i % 5 ? 4 : 9; c.beginPath(); c.moveTo(R + Math.cos(a) * R * (0.95 - l), R + Math.sin(a) * R * (0.95 - l)); c.lineTo(R + Math.cos(a) * R * 0.95, R + Math.sin(a) * R * 0.95); c.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ビー玉のうずまき模様
export function canvasSwirl() {
  const S = 256;
  const cv = document.createElement('canvas'); cv.width = S; cv.height = S / 2;
  const c = cv.getContext('2d');
  c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, S, S / 2);
  const r = rng(21);
  for (let k = 0; k < 3; k++) {
    c.strokeStyle = k === 1 ? 'rgba(255,255,255,.9)' : 'rgba(150,150,150,.55)'; c.lineWidth = 10 + r() * 14;
    c.beginPath();
    for (let x = -10; x <= S + 10; x += 4) { const y = S / 4 + Math.sin(x / S * Math.PI * 2 * 2 + k * 2) * S / 7; x < -5 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.stroke();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}

// はかりの目盛り盤
export function gaugeTex() {
  const S = 256;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S / 2); g.addColorStop(0, '#f6ecd2'); g.addColorStop(1, '#cbb98e');
  c.fillStyle = g; c.fillRect(0, 0, S, S);
  c.translate(S / 2, S / 2);
  // 赤い「足りた」帯
  c.strokeStyle = '#c8301e'; c.lineWidth = 14; c.beginPath();
  c.arc(0, 0, S * 0.36, -Math.PI / 2 - 2.3 + 4.6 / 1.1, -Math.PI / 2 + 2.3); c.stroke();
  c.strokeStyle = '#2a1c10';
  for (let i = 0; i <= 22; i++) {
    const a = -Math.PI / 2 - 2.3 + i / 22 * 4.6;
    const L = i % 2 ? 12 : 24; c.lineWidth = i % 2 ? 2 : 4;
    c.beginPath(); c.moveTo(Math.cos(a) * (S * 0.44 - L), Math.sin(a) * (S * 0.44 - L)); c.lineTo(Math.cos(a) * S * 0.44, Math.sin(a) * S * 0.44); c.stroke();
  }
  c.fillStyle = '#2a1c10'; c.font = 'bold 40px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('重', 0, S * 0.18);
  c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
