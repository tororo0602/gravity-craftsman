// テクスチャと素材（すべて手続き生成）
import * as THREE from 'three';

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function noise1(n, r) {
  // 1D 値ノイズ（滑らか）
  const pts = Array.from({ length: n + 2 }, r);
  return x => {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return pts[i % (n + 1)] * (1 - u) + pts[(i + 1) % (n + 1)] * u;
  };
}

export function woodTexture(renderer, { base = [122, 78, 44], dark = [70, 40, 20], light = [176, 120, 72], seed = 7, size = 512, plank = 128 } = {}) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d');
  const img = ctx.createImageData(size, size);
  const r = rng(seed);
  const nP = Math.ceil(size / plank);
  const planks = [];
  for (let p = 0; p < nP; p++) {
    const n1 = noise1(64, r), n2 = noise1(64, r), n3 = noise1(16, r);
    const off = new Float32Array(size);
    for (let y = 0; y < size; y++) off[y] = n1(y / size * 9) * 22 + n2(y / size * 31) * 5;
    planks.push({ off, tone: 0.8 + r() * 0.35, hue: r() * 0.12 - 0.06, joint: Math.floor(r() * size), knotY: r() * size, knotX: r() * plank, knot: r() < 0.5, n3, freq: 0.55 + r() * 0.35 });
  }
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const pi = Math.floor(x / plank), P = planks[pi];
      const lx = x - pi * plank;
      let gx = lx + P.off[y];
      if (P.knot) {
        const dx = lx - P.knotX, dy = (y - P.knotY) * 0.5, dd = Math.hypot(dx, dy);
        if (dd < 26) gx += (26 - dd) * 0.9 * Math.sign(dx || 1);
      }
      let g = 0.5 + 0.5 * Math.sin(gx * P.freq);
      g = Math.pow(g, 2.2) * 0.75 + 0.5 * (0.5 + 0.5 * Math.sin(gx * 0.17 + P.n3(y / size * 4) * 3)) * 0.25;
      let k = Math.min(1, Math.max(0, g)) * P.tone;
      // 継ぎ目と端
      let edge = 1;
      if (lx < 2 || lx > plank - 2) edge = 0.45;
      if (Math.abs(y - P.joint) < 2) edge = 0.5;
      const sp = (((x * 73856093) ^ (y * 19349663)) & 1023) / 1023;
      const pore = sp > 0.985 ? 0.78 : 1;
      const i = (y * size + x) * 4;
      for (let c = 0; c < 3; c++) {
        const v = (dark[c] + (light[c] - dark[c]) * k) * (1 + P.hue * (c === 0 ? 1 : -0.6)) * edge * pore;
        d[i + c] = Math.max(0, Math.min(255, v));
      }
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  t.generateMipmaps = true;
  return t;
}

// 静的な床用：ステージ座標で三面投影（継ぎ目なしで木目が流れる）
export function triMat(tex, { rough = 0.6, scale = 0.25, side = 0.6, color = 0xffffff } = {}) {
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0, color });
  m.onBeforeCompile = sh => {
    sh.uniforms.uTS = { value: scale };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTP; varying vec3 vTN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTP = position; vTN = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTP; varying vec3 vTN; uniform float uTS; float triLum = 0.5;')
      .replace('#include <map_fragment>', `
        vec3 tn = normalize(vTN);
        vec3 bw = pow(abs(tn), vec3(4.0)); bw /= (bw.x + bw.y + bw.z);
        vec4 tX = texture2D(map, vTP.zy * uTS);
        vec4 tY = texture2D(map, vTP.xz * uTS);
        vec4 tZ = texture2D(map, vTP.xy * uTS + 0.37);
        vec4 tc = tX * bw.x + tY * bw.y + tZ * bw.z;
        tc.rgb *= mix(${side.toFixed(2)}, 1.0, smoothstep(0.3, 0.85, tn.y));
        triLum = dot(tc.rgb, vec3(0.3, 0.59, 0.11));
        diffuseColor *= tc;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor * (1.3 - triLum * 1.4), 0.12, 1.0);');
  };
  m.customProgramCacheKey = () => 'tri' + side.toFixed(2);
  return m;
}

export function canvasTex(w, h, draw, srgb = true) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function glowTexture() {
  return canvasTex(128, 128, (c, w, h) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }, false);
}

export function dominoTexture() {
  return canvasTex(512, 640, (c, w, h) => {
    c.fillStyle = '#efe6d2'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1b1612';
    c.fillRect(30, h / 2 - 5, w - 60, 10);
    const pip = (x, y) => { c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); };
    const L = [[[0.5, 0.5]], [[0.28, 0.28], [0.72, 0.72]], [[0.28, 0.28], [0.5, 0.5], [0.72, 0.72]], [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]], [[0.28, 0.28], [0.72, 0.28], [0.5, 0.5], [0.28, 0.72], [0.72, 0.72]], [[0.28, 0.25], [0.72, 0.25], [0.28, 0.5], [0.72, 0.5], [0.28, 0.75], [0.72, 0.75]]];
    const half = (n, oy) => { for (const [x, y] of L[n]) pip(x * w, oy + y * (h / 2)); };
    half(4, 0); half(2, h / 2);
    c.strokeStyle = 'rgba(120,90,50,0.35)'; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
  });
}

export function arrowTexture() {
  return canvasTex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = '#fff'; c.lineWidth = 22; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let i = 0; i < 3; i++) {
      const y = 70 + i * 62;
      c.globalAlpha = 0.45 + i * 0.27;
      c.beginPath(); c.moveTo(56, y + 40); c.lineTo(128, y - 10); c.lineTo(200, y + 40); c.stroke();
    }
  }, false);
}

export function shaftTexture() {
  return canvasTex(4, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,1)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }, false);
}

export function bgTexture() {
  return canvasTex(8, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2c1e14');
    g.addColorStop(0.45, '#1d140d');
    g.addColorStop(1, '#0b0806');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
}

// 反射用の環境：夜の工房（暖色の大きな灯り、窓の青い光）
export function workshopEnv(renderer) {
  const s = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(30, 16, 30), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.06, 0.04, 0.03), side: THREE.BackSide }));
  room.position.y = 5; s.add(room);
  const panel = (w, h, col, pos, rot) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
    m.position.set(...pos); m.rotation.set(...rot); s.add(m);
  };
  panel(10, 6, new THREE.Color(7, 5.2, 3.4), [-3, 12.9, 2], [Math.PI / 2, 0, 0]);
  panel(4, 9, new THREE.Color(0.9, 1.4, 2.6), [14.9, 6, -4], [0, -Math.PI / 2, 0]);
  panel(6, 1.2, new THREE.Color(4, 2.6, 1.3), [-14.9, 4, 3], [0, Math.PI / 2, 0]);
  panel(8, 1, new THREE.Color(2.4, 1.7, 1.0), [0, 7, -14.9], [0, 0, 0]);
  panel(30, 30, new THREE.Color(0.12, 0.08, 0.05), [0, -2.9, 0], [-Math.PI / 2, 0, 0]);
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.02).texture;
  pm.dispose();
  return tex;
}

export function makeMaterials(renderer) {
  const woodTex = woodTexture(renderer, { seed: 11 });
  const darkTex = woodTexture(renderer, { seed: 5, base: [52, 34, 24], dark: [24, 15, 10], light: [78, 52, 34], plank: 256 });
  const lightTex = woodTexture(renderer, { seed: 23, base: [170, 120, 74], dark: [120, 76, 40], light: [214, 166, 112] });
  const M = {
    woodTex, darkTex, lightTex,
    wood: triMat(woodTex, { rough: 0.62, side: 0.58 }),
    dark: triMat(darkTex, { rough: 0.75, side: 0.85 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc8994c, metalness: 1, roughness: 0.3 }),
    brassHi: new THREE.MeshStandardMaterial({ color: 0xf0c467, metalness: 1, roughness: 0.18, emissive: 0x3a2508, emissiveIntensity: 0.6 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xb86e45, metalness: 1, roughness: 0.34 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x9aa2aa, metalness: 1, roughness: 0.3 }),
    darkSteel: new THREE.MeshStandardMaterial({ color: 0x3b4047, metalness: 0.9, roughness: 0.42 }),
    enamel: new THREE.MeshPhysicalMaterial({ color: 0xa3271a, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.12 }),
    ivory: new THREE.MeshPhysicalMaterial({ color: 0xf1e8d4, roughness: 0.4, clearcoat: 0.7, clearcoatRoughness: 0.2 }),
    chrome: new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.045 }),
    glow: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffa94d, emissiveIntensity: 4 }),
    glowDim: new THREE.MeshStandardMaterial({ color: 0x1a120a, emissive: 0xff9a40, emissiveIntensity: 0.35 }),
    amber: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffb347, emissiveIntensity: 2.6 }),
    slot: new THREE.MeshStandardMaterial({ color: 0x2a1c0c, metalness: 0.6, roughness: 0.6 }),
  };
  const dt = dominoTexture();
  dt.anisotropy = 8;
  M.dominoFace = new THREE.MeshPhysicalMaterial({ map: dt, roughness: 0.4, clearcoat: 0.7, clearcoatRoughness: 0.2 });
  M.plank = (len, w, rot = 0, tex = lightTex) => {
    const t = tex.clone(); t.needsUpdate = true;
    t.center.set(0.5, 0.5); t.rotation = rot;
    t.repeat.set(Math.max(1, w / 4), Math.max(1, len / 4));
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 });
  };
  return M;
}
