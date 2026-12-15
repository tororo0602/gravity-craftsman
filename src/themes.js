// 6つの世界：空・霧・照明・映り込み・床の素材・遠景
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as TX from './texgen.js';

// ---------- 三面投影の素材（上面と側面で別の模様、粗さと光り方も模様から） ----------
const ONE = (() => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; return t; })();
export function triMat2({ top, side, topR, sideR, scale = 0.25, sideScale, rough = 1, metal = 0, color = 0xffffff, sideTint = 0.7, emissive = null, emiSide = 1, metalFromG = false, emiFromG = false, envI = 1 }) {
  const m = new THREE.MeshStandardMaterial({ map: top, roughness: rough, metalness: metal, color, envMapIntensity: envI });
  if (emissive) { m.emissive = new THREE.Color(emissive); m.emissiveIntensity = 1; }
  const ss = sideScale ?? scale;
  m.onBeforeCompile = sh => {
    sh.uniforms.uTS = { value: scale }; sh.uniforms.uSS = { value: ss };
    sh.uniforms.uSide = { value: side || top };
    sh.uniforms.uTopR = { value: topR || ONE }; sh.uniforms.uSideR = { value: sideR || topR || ONE };
    sh.uniforms.uEside = { value: emiSide };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTP; varying vec3 vTN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTP = position; vTN = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vTP; varying vec3 vTN; uniform float uTS; uniform float uSS; uniform sampler2D uSide; uniform sampler2D uTopR; uniform sampler2D uSideR; uniform float uEside;`)
      .replace('#include <map_fragment>', `
        vec3 tn = vTN / max(length(vTN), 1e-4);
        vec3 bw = pow(abs(tn), vec3(4.0)) + 1e-4; bw /= (bw.x + bw.y + bw.z);
        vec4 tX = texture2D(uSide, vTP.zy * uSS);
        vec4 tY = texture2D(map, vTP.xz * uTS);
        vec4 tZ = texture2D(uSide, vTP.xy * uSS + 0.37);
        vec4 tc = tX * bw.x + tY * bw.y + tZ * bw.z;
        tc.rgb *= mix(${sideTint.toFixed(2)}, 1.0, smoothstep(0.3, 0.85, tn.y));
        diffuseColor *= tc;
        vec4 rX = texture2D(uSideR, vTP.zy * uSS);
        vec4 rY = texture2D(uTopR, vTP.xz * uTS);
        vec4 rZ = texture2D(uSideR, vTP.xy * uSS + 0.37);
        vec4 triR = rX * bw.x + rY * bw.y + rZ * bw.z;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness * triR.r, 0.02, 1.0);')
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = metalness${metalFromG ? ' * triR.g' : ''};`)
      .replace('#include <emissivemap_fragment>', emiFromG ? 'totalEmissiveRadiance *= triR.g * (bw.y + uEside * (bw.x + bw.z));' : '');
  };
  m.customProgramCacheKey = () => 'tri2' + sideTint.toFixed(2) + (metalFromG ? 'm' : '') + (emiFromG ? 'e' : '');
  return m;
}

// ---------- 世界の定義 ----------
export const THEME = {
  workshop: {
    sky: ['#2c1e14', '#1d140d', '#0b0806', '#070504'], sun: null,
    fog: [0x150e09, 0.0145], exposure: 1.05, envI: 0.75,
    hemi: [0xffd9ad, 0x24160c, 0.55], key: [0xffe0b5, 2.8], keyOff: [9, 22, 7], rim: [0x86a8ff, 1.1], rimOff: [-6, 8, -14],
    lamp: { style: 'lantern', color: 0xffa850 }, dust: { col: [1, 0.75, 0.45], rise: 0.25, n: 1 },
    floor: 'wood', stone: 'stone', trim: 'brass', rail: 'brass', under: 'column', ball: 'steel',
  },
  clock: {
    sky: ['#1d2636', '#121925', '#080a10', '#05070a'], sun: null,
    fog: [0x0d121b, 0.0125], exposure: 1.1, envI: 0.85,
    hemi: [0xb8c8ff, 0x1a140e, 0.5], key: [0xd2e2ff, 2.3], keyOff: [-6, 22, -10], rim: [0xffb070, 1.0], rimOff: [6, 6, 12],
    lamp: { style: 'gas', color: 0xffc27a }, dust: { col: [0.75, 0.85, 1.0], rise: 0.12, n: 1 },
    floor: 'tile', stone: 'stone', trim: 'brass', rail: 'brass', under: 'brassCol', ball: 'steel',
  },
  furnace: {
    sky: ['#140806', '#240b05', '#4a1404', '#7a2604'], sun: null,
    fog: [0x2a0d05, 0.0135], exposure: 1.0, envI: 0.8,
    hemi: [0x4a3c36, 0xff5a14, 0.8], key: [0xffc090, 1.5], keyOff: [9, 22, 7], rim: [0xff6a20, 2.4], rimOff: [-3, -12, -6],
    lamp: { style: 'cage', color: 0xff8a3a }, dust: { col: [3.2, 1.2, 0.25], rise: 1.6, n: 1.4 },
    floor: 'iron', stone: 'stone', trim: 'hazard', rail: 'iron', under: 'girder', ball: 'hot',
  },
  crystal: {
    sky: ['#0b0a1c', '#0c1226', '#04060e', '#020308'], sun: null,
    fog: [0x090c1c, 0.0145], exposure: 1.1, envI: 1.0,
    hemi: [0x7a8cff, 0x14082a, 0.55], key: [0xa8c8ff, 1.5], keyOff: [9, 22, 7], rim: [0xff60d0, 1.5], rimOff: [-6, 8, -14],
    lamp: { style: 'crystal', color: 0x5ad8ff }, dust: { col: [0.45, 1.1, 1.5], rise: 0.1, n: 1 },
    floor: 'caveStone', stone: 'caveStone', trim: null, rail: 'steel', under: 'caveRock', ball: 'glass',
  },
  neon: {
    sky: ['#05040c', '#140a22', '#2a0d34', '#100616'], sun: null,
    fog: [0x150b22, 0.0135], exposure: 1.05, envI: 1.1,
    hemi: [0x6070c0, 0x200a28, 0.45], key: [0x9fb0ff, 1.3], keyOff: [9, 22, 7], rim: [0xff3fa0, 1.8], rimOff: [-6, 8, -14],
    lamp: { style: 'neon', color: 0xff4fb0 }, dust: null, rain: true,
    floor: 'asphalt', stone: 'stone', trim: 'neonTrim', rail: 'chrome', under: 'column', ball: 'steel',
  },
  sky: {
    sky: ['#3a4c8c', '#f09a62', '#f6c49a', '#c99aa6'], sun: { dir: [-0.62, 0.22, -0.75], col: [1.0, 0.72, 0.42] }, clear: 0xf0b48c,
    fog: [0xe8b090, 0.0065], exposure: 1.0, envI: 1.0,
    hemi: [0xffd2b0, 0x7a6a88, 0.85], key: [0xffb978, 3.0], keyOff: [-12, 19, -14], rim: [0x8ea0ff, 0.8], shadowBias: [-0.0008, 0.06], rimOff: [8, 6, 12],
    lamp: { style: 'toro', color: 0xffc070 }, dust: { col: [1.2, 1.05, 0.85], rise: 0.05, n: 0.7 },
    floor: 'grass', stone: 'marble', trim: null, rail: 'marble', under: 'island', ball: 'steel',
  },
};

// ---------- 床などの素材（必要になった時に作って使い回す） ----------
export function makeMatBank(renderer, M) {
  const cache = {};
  const tex = {};
  const T = (k, f) => tex[k] || (tex[k] = f());
  const make = {
    wood: () => M.wood, dark: () => M.dark, brass: () => M.brass, steel: () => M.steel, darkSteel: () => M.darkSteel, enamel: () => M.enamel, chrome: () => M.chrome,
    iron: () => { const t = T('iron', () => TX.ironTex(renderer)); return triMat2({ top: t.map, topR: t.rough, rough: 1, metal: 1, metalFromG: true, scale: 0.18, sideTint: 0.8 }); },
    stone: () => { const t = T('stone', () => TX.stoneTex(renderer, { base: [118, 112, 104] })); return triMat2({ top: t.map, topR: t.rough, scale: 0.16, sideScale: 0.2, sideTint: 0.75 }); },
    caveStone: () => { const t = T('cave', () => TX.stoneTex(renderer, { base: [70, 78, 100], seed: 17, rows: 5 })); const r = T('caveRock', () => TX.rockTex(renderer, { base: [62, 66, 86], seed: 23 })); return triMat2({ top: t.map, topR: t.rough, side: r.map, sideR: r.rough, scale: 0.15, sideScale: 0.12, sideTint: 0.8 }); },
    tile: () => { const t = T('tile', () => TX.tileTex(renderer)); const s = T('stone', () => TX.stoneTex(renderer, { base: [118, 112, 104] })); return triMat2({ top: t.map, topR: t.rough, side: s.map, sideR: s.rough, rough: 1, metal: 1, metalFromG: true, scale: 0.125, sideScale: 0.2, sideTint: 0.55 }); },
    ice: () => { const t = T('ice', () => TX.iceTex(renderer)); return triMat2({ top: t.map, topR: t.rough, scale: 0.12, sideTint: 0.85, emissive: 0x0a2a40, envI: 1.3 }); },
    asphalt: () => { const t = T('asphalt', () => TX.asphaltTex(renderer)); const s = T('stone', () => TX.stoneTex(renderer, { base: [118, 112, 104] })); return triMat2({ top: t.map, topR: t.rough, side: s.map, sideR: s.rough, scale: 0.14, sideScale: 0.2, sideTint: 0.5, envI: 1.4 }); },
    grass: () => { const t = T('grass', () => TX.grassTex(renderer)); const r = T('rock', () => TX.rockTex(renderer)); return triMat2({ top: t.map, topR: t.rough, side: r.map, sideR: r.rough, scale: 0.2, sideScale: 0.14, sideTint: 0.9 }); },
    rock: () => { const r = T('rock', () => TX.rockTex(renderer)); return triMat2({ top: r.map, topR: r.rough, scale: 0.08, sideScale: 0.09, sideTint: 0.95 }); },
    caveRock: () => { const r = T('caveRock', () => TX.rockTex(renderer, { base: [62, 66, 86], seed: 23 })); return triMat2({ top: r.map, topR: r.rough, scale: 0.1, sideScale: 0.1, sideTint: 0.95 }); },
    marble: () => { const t = T('marble', () => TX.marbleTex(renderer)); return triMat2({ top: t.map, topR: t.rough, scale: 0.18, sideScale: 0.22, sideTint: 0.85 }); },
    crystal: () => { const t = T('crystal', () => TX.crystalTex(renderer)); return triMat2({ top: t.map, topR: t.rough, scale: 0.3, sideScale: 0.3, sideTint: 0.95, emissive: new THREE.Color(0.35, 0.75, 1.5), emiFromG: true, emiSide: 1, envI: 1.4 }); },
    hazard: () => { const t = T('hazard', () => TX.hazardTex(renderer)); return triMat2({ top: t.map, scale: 1.2, sideScale: 1.2, rough: 0.6, sideTint: 1 }); },
    iron2: () => new THREE.MeshStandardMaterial({ color: 0x4a3a34, metalness: 0.85, roughness: 0.55 }),
    neonTrim: () => new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 1.9, 2.4) }),
    neonPink: () => new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 0.5, 1.6) }),
    neonCyan: () => new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 1.9, 2.6) }),
  };
  make.rail_iron = make.iron2;
  return {
    get(k) { if (!cache[k]) cache[k] = (make[k] || make.wood)(); return cache[k]; },
    tex(k, f) { return T(k, f); },
  };
}

// テーマに合わせて床の素材名を読み替える
export function floorKey(m, theme) {
  const th = THEME[theme];
  if (!m || m === 'wood') return th.floor;
  if (m === 'stone') return th.stone;
  return m;
}

// ---------- 空（カメラを包む球） ----------
export function makeSkyDome() {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      cTop: { value: new THREE.Color() }, cMid: { value: new THREE.Color() }, cBot: { value: new THREE.Color() }, cDeep: { value: new THREE.Color() },
      sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color(0, 0, 0) },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = vec4(p.xy, p.w * 0.9995, p.w); }`,
    fragmentShader: `uniform vec3 cTop; uniform vec3 cMid; uniform vec3 cBot; uniform vec3 cDeep; uniform vec3 sunDir; uniform vec3 sunCol; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float y = d.y;
        vec3 col = y > 0.0 ? mix(cMid, cTop, pow(clamp(y, 0.0, 1.0), 0.55)) : mix(cBot, cDeep, pow(clamp(-y, 0.0, 1.0), 0.6));
        col = mix(col, cMid, exp(-abs(y) * 9.0) * (y < 0.0 ? 0.5 : 0.0));
        float s = max(dot(d, normalize(sunDir)), 0.0);
        col += sunCol * (pow(s, 900.0) * 14.0 + pow(s, 40.0) * 0.5 + pow(s, 6.0) * 0.18);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 24), mat);
  mesh.frustumCulled = false; mesh.renderOrder = -10;
  return mesh;
}
export function setDome(dome, th) {
  const u = dome.material.uniforms, s = th.sky;
  u.cTop.value.set(s[0]).convertSRGBToLinear(); u.cMid.value.set(s[1]).convertSRGBToLinear(); u.cBot.value.set(s[2]).convertSRGBToLinear(); u.cDeep.value.set(s[3]).convertSRGBToLinear();
  if (th.sun) { u.sunDir.value.set(...th.sun.dir); u.sunCol.value.setRGB(...th.sun.col); } else u.sunCol.value.setRGB(0, 0, 0);
}

// ---------- 映り込み用の環境 ----------
export function makeEnv(renderer, name) {
  const s = new THREE.Scene();
  const room = (c, size = 30) => { const m = new THREE.Mesh(new THREE.BoxGeometry(size, 16, size), new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide })); m.position.y = 5; s.add(m); };
  const panel = (w, h, col, pos, rot) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
    m.position.set(...pos); m.rotation.set(...rot); s.add(m);
  };
  const C = (r, g, b) => new THREE.Color(r, g, b);
  const H = Math.PI / 2;
  switch (name) {
    case 'clock':
      room(C(0.03, 0.035, 0.05));
      panel(12, 12, C(1.6, 2.0, 3.2), [0, 6, -14.9], [0, 0, 0]);
      panel(5, 1.2, C(3.5, 2.4, 1.2), [-14.9, 4, 3], [0, H, 0]);
      panel(5, 1.2, C(3.5, 2.4, 1.2), [14.9, 4, 3], [0, -H, 0]);
      panel(30, 30, C(0.08, 0.07, 0.07), [0, -2.9, 0], [-H, 0, 0]);
      break;
    case 'furnace':
      room(C(0.05, 0.02, 0.012));
      panel(30, 30, C(3.2, 0.9, 0.15), [0, -2.9, 0], [-H, 0, 0]);
      panel(8, 4, C(4, 1.6, 0.4), [12, 1, -14.9], [0, 0, 0]);
      panel(10, 3, C(0.25, 0.22, 0.22), [-3, 12.9, 2], [H, 0, 0]);
      break;
    case 'crystal':
      room(C(0.015, 0.02, 0.05));
      panel(6, 8, C(0.3, 1.6, 2.6), [14.9, 4, -4], [0, -H, 0]);
      panel(6, 8, C(2.2, 0.5, 2.4), [-14.9, 3, 4], [0, H, 0]);
      panel(10, 2, C(0.6, 0.9, 2.2), [0, 8, -14.9], [0, 0, 0]);
      panel(30, 30, C(0.02, 0.04, 0.07), [0, -2.9, 0], [-H, 0, 0]);
      break;
    case 'neon':
      room(C(0.02, 0.015, 0.04));
      panel(3, 9, C(3.2, 0.5, 1.8), [14.9, 4, -6], [0, -H, 0]);
      panel(3, 7, C(0.4, 2.4, 3.2), [14.9, 4, 3], [0, -H, 0]);
      panel(8, 2, C(3.2, 2.4, 0.6), [-14.9, 6, -2], [0, H, 0]);
      panel(3, 8, C(0.6, 3.0, 1.6), [-14.9, 3, 6], [0, H, 0]);
      panel(10, 3, C(2.6, 0.4, 2.0), [0, 7, -14.9], [0, 0, 0]);
      panel(30, 30, C(0.04, 0.03, 0.06), [0, -2.9, 0], [-H, 0, 0]);
      break;
    case 'sky': {
      const dome = makeSkyDome(); setDome(dome, THEME.sky); dome.scale.setScalar(0.05); s.add(dome);
      const sun = new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 8), new THREE.MeshBasicMaterial({ color: C(40, 26, 14) }));
      sun.position.set(-0.62 * 13, 0.22 * 13 + 2, -0.75 * 13); s.add(sun);
      break;
    }
    default: {
      room(new THREE.Color(0.06, 0.04, 0.03));
      panel(10, 6, C(7, 5.2, 3.4), [-3, 12.9, 2], [H, 0, 0]);
      panel(4, 9, C(0.9, 1.4, 2.6), [14.9, 6, -4], [0, -H, 0]);
      panel(6, 1.2, C(4, 2.6, 1.3), [-14.9, 4, 3], [0, H, 0]);
      panel(8, 1, C(2.4, 1.7, 1.0), [0, 7, -14.9], [0, 0, 0]);
      panel(30, 30, C(0.12, 0.08, 0.05), [0, -2.9, 0], [-H, 0, 0]);
    }
  }
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.02).texture;
  pm.dispose();
  s.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
  return tex;
}

// ---------- 小物の形 ----------
// 歯車（平たい形を押し出す）
export function gearGeo(R, teeth, thick, hole = 0.25) {
  const sh = new THREE.Shape();
  const ri = R * 0.86, step = Math.PI * 2 / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [[ri, a], [R, a + step * 0.15], [R, a + step * 0.42], [ri, a + step * 0.57]];
    pts.forEach(([r, b], k) => { const x = Math.cos(b) * r, y = Math.sin(b) * r; if (i === 0 && k === 0) sh.moveTo(x, y); else sh.lineTo(x, y); });
  }
  sh.closePath();
  const h1 = new THREE.Path(); h1.absarc(0, 0, R * hole, 0, Math.PI * 2, true); sh.holes.push(h1);
  // 肉抜きの窓
  const nW = 5;
  for (let i = 0; i < nW; i++) {
    const a0 = i / nW * Math.PI * 2 + 0.18, a1 = (i + 1) / nW * Math.PI * 2 - 0.18;
    const p = new THREE.Path();
    const r0 = R * (hole + 0.12), r1 = ri - R * 0.12;
    p.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0);
    p.absarc(0, 0, r1, a0, a1, false);
    p.lineTo(Math.cos(a1) * r0, Math.sin(a1) * r0);
    p.absarc(0, 0, r0, a1, a0, true);
    sh.holes.push(p);
  }
  const g = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: true, bevelThickness: thick * 0.12, bevelSize: R * 0.015, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, -thick / 2);
  return g;
}

// 宙に浮く岩（四角い床の裏に付ける、下へ尖る）
export function rockUnder(sx, sz, depth, seed) {
  const r = TX.rng(seed);
  const K = 6, N = 28;
  const ring = [];
  for (let i = 0; i < N; i++) {
    const t = i / N * 4, side = Math.floor(t), f = t - side;
    let x, z;
    if (side === 0) { x = -1 + 2 * f; z = -1; } else if (side === 1) { x = 1; z = -1 + 2 * f; } else if (side === 2) { x = 1 - 2 * f; z = 1; } else { x = -1; z = 1 - 2 * f; }
    ring.push([x * sx / 2, z * sz / 2]);
  }
  const pos = [];
  const pts = [];
  let cx = 0, cz = 0;
  for (let k = 0; k <= K; k++) {
    const u = k / K;
    const s = k === 0 ? 1 : Math.pow(1 - u, 0.8) * (0.85 + r() * 0.25);
    cx += (r() - 0.5) * Math.min(sx, sz) * 0.08; cz += (r() - 0.5) * Math.min(sx, sz) * 0.08;
    const y = -depth * Math.pow(u, 1.15) + (k ? (r() - 0.5) * depth * 0.06 : 0);
    pts.push(ring.map(([x, z]) => {
      const j = k === 0 ? 1 : 0.88 + r() * 0.26;
      return [cx * (k ? 1 : 0) + x * s * j, y + (k ? (r() - 0.5) * depth * 0.05 : 0), cz * (k ? 1 : 0) + z * s * j];
    }));
  }
  const tip = [cx, -depth * 1.05, cz];
  for (let k = 0; k < K; k++) for (let i = 0; i < N; i++) {
    const a = pts[k][i], b = pts[k][(i + 1) % N], c = pts[k + 1][i], d = pts[k + 1][(i + 1) % N];
    pos.push(...a, ...b, ...c, ...b, ...d, ...c);
  }
  for (let i = 0; i < N; i++) { const a = pts[K][i], b = pts[K][(i + 1) % N]; pos.push(...a, ...b, ...tip); }
  // 面積ゼロの三角は法線が作れず NaN の元になるので捨てる
  const keep = [];
  for (let i = 0; i < pos.length; i += 9) {
    const ux = pos[i + 3] - pos[i], uy = pos[i + 4] - pos[i + 1], uz = pos[i + 5] - pos[i + 2];
    const vx = pos[i + 6] - pos[i], vy = pos[i + 7] - pos[i + 1], vz = pos[i + 8] - pos[i + 2];
    const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
    if (Math.hypot(cx, cy, cz) > 1e-6) for (let k = 0; k < 9; k++) keep.push(pos[i + k]);
  }
  pos.length = 0; pos.push(...keep);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  return g;
}

// 水晶の柱（六角柱＋先の尖り）
export function crystalGeo() {
  const a = new THREE.CylinderGeometry(0.5, 0.55, 1, 6, 1).translate(0, 0.5, 0);
  const b = new THREE.ConeGeometry(0.5, 0.6, 6, 1).translate(0, 1.3, 0);
  const g = mergeGeometries([a.toNonIndexed(), b.toNonIndexed()]);
  a.dispose(); b.dispose(); g.computeVertexNormals();
  return g;
}

// ---------- 遠景を組み立てる ----------
// ctx: { bb, minTop, center, radius, M, bank, renderer, q (画質), seed }
export function buildDeco(name, ctx) {
  const group = new THREE.Group();
  const dispose = [];
  const upd = [];
  const own = x => { dispose.push(x); return x; };
  const add = (geo, mat, cast = false) => { const m = new THREE.Mesh(own(geo), mat); m.castShadow = cast; group.add(m); return m; };
  const r = TX.rng(ctx.seed * 7 + 3);
  const { bb, minTop } = ctx;
  const cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
  const R = ctx.radius;
  const hi = ctx.q !== 'low';
  // コースの外周に点を撒く
  const around = (n, d0, d1) => Array.from({ length: n }, (_, i) => {
    const a = (i + r() * 0.7) / n * Math.PI * 2, d = d0 + r() * (d1 - d0);
    return [cx + Math.cos(a) * (R + d), cz + Math.sin(a) * (R + d) * 1.1];
  });

  switch (name) {
    case 'workshop': {
      const t = ctx.M.darkTex.clone(); t.needsUpdate = true; t.repeat.set(30, 30); own(t);
      const floor = add(new THREE.PlaneGeometry(500, 500), own(new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })));
      floor.rotation.x = -Math.PI / 2; floor.position.y = minTop - 34; floor.receiveShadow = false;
      // 遠くの作業台に転がる巨大なナットとネジ
      const nut = new THREE.CylinderGeometry(4, 4, 2.4, 6), bolt = new THREE.CylinderGeometry(1.6, 1.6, 16, 18);
      for (let i = 0; i < 5; i++) {
        const [x, z] = around(5, 6, 30)[i];
        const m = add(i % 2 ? bolt.clone() : nut.clone(), ctx.M.brass);
        m.position.set(x, minTop - 34 + (i % 2 ? 1.6 : 1.2), z);
        if (i % 2) { m.rotation.z = Math.PI / 2; m.rotation.y = r() * 3; } else m.rotation.y = r();
      }
      nut.dispose(); bolt.dispose();
      break;
    }
    case 'clock': {
      // 巨大な文字盤（裏から月明かり）
      const dz = bb.min.z - 34;
      const dial = TX.dialTex(); own(dial);
      const dm = own(new THREE.MeshBasicMaterial({ map: dial, color: new THREE.Color(1.15, 1.3, 1.6), transparent: true, fog: false }));
      const face = add(new THREE.PlaneGeometry(64, 64), dm); face.position.set(cx, minTop - 4, dz);
      const handM = own(new THREE.MeshStandardMaterial({ color: 0x15110c, metalness: 0.6, roughness: 0.5 }));
      const hH = add(new THREE.BoxGeometry(1.6, 16, 0.6).translate(0, 7, 0), handM); hH.position.set(cx, minTop - 4, dz + 1);
      const hM = add(new THREE.BoxGeometry(1.0, 25, 0.6).translate(0, 11, 0), handM); hM.position.set(cx, minTop - 4, dz + 1.6);
      upd.push((dt, t) => { hM.rotation.z = -t * 0.05; hH.rotation.z = -t * 0.05 / 12 - 1.2; });
      // 月明かりの筋
      const shaftT = own(TX.streakTex());
      for (let i = 0; i < 4; i++) {
        const sm = own(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 0.32, 0.5), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
        const s = add(new THREE.PlaneGeometry(6 + r() * 6, 80), sm);
        s.position.set(cx - 18 + i * 12, minTop + 8, dz + 30); s.rotation.x = -1.0; s.rotation.y = (r() - 0.5) * 0.4;
      }
      // 歯車
      const gm = [ctx.M.brass, ctx.M.darkSteel, ctx.M.copper];
      const gears = [];
      const place = (Rg, teeth, x, y, z, vertical, spd, mat) => {
        const g = add(gearGeo(Rg, teeth, Math.max(0.8, Rg * 0.12)), mat, false);
        g.position.set(x, y, z);
        if (!vertical) g.rotation.x = -Math.PI / 2;
        gears.push({ g, spd, vertical });
      };
      place(14, 40, cx - 26, minTop - 6, dz + 6, true, 0.05, gm[0]);
      place(9, 26, cx - 26 + 21.4, minTop - 10, dz + 5, true, -0.077, gm[1]);
      place(11, 32, cx + 28, minTop - 2, dz + 8, true, -0.06, gm[2]);
      for (const [x, z] of around(6, 8, 22)) place(4 + r() * 8, 18 + Math.floor(r() * 20), x, minTop - 10 - r() * 18, z, false, (r() < 0.5 ? -1 : 1) * (0.08 + r() * 0.1), gm[Math.floor(r() * 3)]);
      // 軸
      for (const gg of gears) if (!gg.vertical) add(new THREE.CylinderGeometry(0.5, 0.5, 60, 10), ctx.M.darkSteel).position.set(gg.g.position.x, gg.g.position.y - 30, gg.g.position.z);
      upd.push((dt) => { for (const gg of gears) gg.g.rotation.z += gg.spd * dt; });
      // 下の暗がり
      const fl = add(new THREE.PlaneGeometry(500, 500), own(new THREE.MeshStandardMaterial({ color: 0x0c0e12, roughness: 0.8 })));
      fl.rotation.x = -Math.PI / 2; fl.position.y = minTop - 42;
      break;
    }
    case 'furnace': {
      // 溶けた鉄の海
      const nt = ctx.bank.tex('lavaNoise', () => {
        const S = 256, n = TX.makeNoise(91, 4, 6);
        const cv = document.createElement('canvas'); cv.width = cv.height = S;
        const c = cv.getContext('2d'), img = c.createImageData(S, S);
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4, v = n(x / S, y / S) * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
        c.putImageData(img, 0, 0);
        const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
      });
      const lm = own(new THREE.ShaderMaterial({
        uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uT: { value: 0 }, uN: { value: null } }]),
        vertexShader: `#include <fog_pars_vertex>
          varying vec2 vW; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
          }`,
        fragmentShader: `#include <fog_pars_fragment>
          uniform float uT; uniform sampler2D uN; varying vec2 vW;
          void main(){
            vec2 p = vW * 0.012;
            float a = texture2D(uN, p + vec2(uT*0.006, uT*0.004)).r;
            float b = texture2D(uN, p*2.3 - vec2(uT*0.011, -uT*0.007) + a*0.25).r;
            float h = a*0.6 + b*0.55;
            float crust = smoothstep(0.62, 0.78, h);
            vec3 hot = mix(vec3(4.2, 1.3, 0.18), vec3(5.0, 3.2, 0.9), smoothstep(0.2, 0.0, abs(h-0.45)));
            vec3 col = mix(hot, vec3(0.06, 0.02, 0.015), crust);
            col *= 0.85 + 0.15*sin(uT*1.7 + h*12.0);
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            #include <fog_fragment>
          }`,
        fog: true,
      }));
      lm.uniforms.uN.value = nt;
      const lava = add(new THREE.PlaneGeometry(600, 600), lm); lava.rotation.x = -Math.PI / 2; lava.position.y = minTop - 10;
      upd.push((dt, t) => { lm.uniforms.uT.value = t; });
      ctx.lavaY = minTop - 10;
      // 鉄骨の梁
      const beam = own(new THREE.MeshStandardMaterial({ color: 0x2a2220, metalness: 0.8, roughness: 0.6 }));
      for (let i = 0; i < 6; i++) {
        const [x, z] = around(6, 10, 26)[i];
        const h = 30 + r() * 10;
        const col = add(new THREE.BoxGeometry(1.4, h, 1.4), beam); col.position.set(x, minTop - 10 + h / 2 - 4, z);
      }
      for (let i = 0; i < 3; i++) {
        const b = add(new THREE.BoxGeometry(R * 2 + 70, 1.2, 1.6), beam);
        b.position.set(cx, minTop + 14 + i * 3, cz - R - 14 - i * 9); b.rotation.y = (r() - 0.5) * 0.3;
      }
      // 吊り下がった鎖
      const link = own(new THREE.TorusGeometry(0.45, 0.12, 6, 12));
      const chains = [];
      for (const [x, z] of around(5, 3, 12)) for (let k = 0; k < 26; k++) chains.push([x, minTop + 22 - k * 0.78, z, k]);
      const im = new THREE.InstancedMesh(link, ctx.M.darkSteel, chains.length);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
      chains.forEach(([x, y, z, k], i) => { e.set(Math.PI / 2, k % 2 ? Math.PI / 2 : 0, 0); q.setFromEuler(e); m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(1, 1.4, 1)); im.setMatrixAt(i, m4); });
      group.add(im);
      // 溶けた鉄を注ぐ大鍋
      const px = bb.max.x + 22, pz = cz - 12, py = minTop + 16;
      const pot = add(new THREE.CylinderGeometry(5, 4, 7, 24, 1, true), own(new THREE.MeshStandardMaterial({ color: 0x2c2420, metalness: 0.7, roughness: 0.6, side: THREE.DoubleSide })));
      pot.position.set(px, py, pz); pot.rotation.z = 0.9;
      const lip = add(new THREE.CircleGeometry(4.6, 24), own(new THREE.MeshBasicMaterial({ color: new THREE.Color(4.5, 1.8, 0.3) })));
      lip.position.set(px - 1.6, py + 1.3, pz); lip.rotation.y = -Math.PI / 2; lip.rotation.x = 0.9;
      const strT = own(TX.streakTex()); strT.repeat.set(2, 1);
      const sm = own(new THREE.MeshBasicMaterial({ map: strT, color: new THREE.Color(5, 2, 0.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      const stream = add(new THREE.CylinderGeometry(1.1, 1.4, py - (minTop - 10), 16, 1, true), sm);
      stream.position.set(px - 4.2, (py + minTop - 10) / 2 - 1, pz);
      const glow = add(new THREE.PlaneGeometry(30, 30), own(new THREE.MeshBasicMaterial({ map: ctx.glowTex, color: new THREE.Color(3, 1.1, 0.2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })));
      glow.rotation.x = -Math.PI / 2; glow.position.set(px - 4.2, minTop - 9.8, pz);
      upd.push((dt, t) => { strT.offset.y = (t * 1.4) % 1; });
      break;
    }
    case 'crystal': {
      // はるか下の地底湖
      const wm = own(new THREE.MeshStandardMaterial({ color: 0x02080e, roughness: 0.06, metalness: 0.3, envMapIntensity: 1.5 }));
      const lake = add(new THREE.PlaneGeometry(600, 600), wm); lake.rotation.x = -Math.PI / 2; lake.position.y = minTop - 26;
      // 石筍（下から伸びる岩）
      const rockM = ctx.bank.get('caveRock');
      const spires = [];
      for (const [x, z] of around(11, 5, 30)) {
        const top = minTop - 3 - r() * 10, h = top - (minTop - 26), w = 2 + r() * 3.5;
        const g = rockUnder(w * 2, w * 2, h, Math.floor(r() * 1e6));
        g.rotateX(Math.PI); g.translate(x, minTop - 26, z);
        spires.push(g);
      }
      add(mergeGeometries(spires), rockM); spires.forEach(g => g.dispose());
      // 光る水晶の群れ
      const cg = own(crystalGeo());
      const mk = col => own(new THREE.MeshPhysicalMaterial({ color: 0x0c1020, emissive: col, emissiveIntensity: 1.6, roughness: 0.08, metalness: 0.1, clearcoat: 1, transparent: true, opacity: 0.92 }));
      const mats = [mk(new THREE.Color(0.25, 0.85, 1.6)), mk(new THREE.Color(1.3, 0.3, 1.3)), mk(new THREE.Color(0.5, 0.45, 1.7))];
      const sets = [[], [], []];
      const cluster = (x, y, z, s) => {
        const n = 4 + Math.floor(r() * 5), k = Math.floor(r() * 3);
        for (let i = 0; i < n; i++) sets[k].push([x + (r() - 0.5) * s, y, z + (r() - 0.5) * s, (r() - 0.5) * 1.1, (r() - 0.5) * 1.1, r() * 6, s * (0.3 + r() * 0.5), s * (0.8 + r() * 1.8)]);
      };
      for (const [x, z] of around(14, 4, 30)) cluster(x, minTop - 4 - r() * 14, z, 1.4 + r() * 2.2);
      for (const [x, z] of around(10, 10, 40)) cluster(x, minTop - 26, z, 3 + r() * 4);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
      sets.forEach((list, k) => {
        if (!list.length) return;
        const im = new THREE.InstancedMesh(cg, mats[k], list.length);
        list.forEach(([x, y, z, rx, rz, ry, w, h], i) => { e.set(rx, ry, rz); q.setFromEuler(e); m4.compose(v.set(x, y, z), q, sc.set(w, h, w)); im.setMatrixAt(i, m4); });
        group.add(im);
      });
      upd.push((dt, t) => { mats.forEach((m, i) => { m.emissiveIntensity = 1.45 + 0.25 * Math.sin(t * 0.7 + i * 2.1); }); });
      break;
    }
    case 'neon': {
      // ビル群：窓の明かりを貼った箱をまとめて一つに
      const wt = ctx.bank.tex('windows', () => TX.windowTex(ctx.renderer, 4));
      const geos = [];
      const fit = (g, w, h, d) => {
        const uv = g.attributes.uv, nm = g.attributes.normal;
        for (let i = 0; i < uv.count; i++) {
          const ny = nm.getY(i);
          if (Math.abs(ny) > 0.5) { uv.setXY(i, 0.01, 0.005); continue; }
          const sw = Math.abs(nm.getX(i)) > 0.5 ? d : w;
          uv.setXY(i, uv.getX(i) * sw / 14, uv.getY(i) * h / 28);
        }
      };
      const blds = [];
      for (let i = 0; i < 34; i++) {
        const a = r() * Math.PI * 2, d = R + 4 + r() * 34;
        const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d * 1.15;
        const w = 5 + r() * 8, dd = 5 + r() * 8;
        const top = minTop - 2 - r() * 14 + (d > R + 14 ? r() * 12 : 0);
        const h = top - (minTop - 60);
        const g = new THREE.BoxGeometry(w, h, dd); fit(g, w, h, dd); g.translate(x, top - h / 2, z);
        geos.push(g); blds.push({ x, z, w, dd, top });
      }
      const bm = own(new THREE.MeshStandardMaterial({ color: 0x0b0d16, roughness: 0.55, metalness: 0.3, emissive: 0xffffff, emissiveMap: wt, emissiveIntensity: 1.3, map: null }));
      add(mergeGeometries(geos), bm); geos.forEach(g => g.dispose());
      // 屋上の縁のネオン
      const edge = [];
      for (const b of blds.slice(0, 18)) {
        const g = new THREE.BoxGeometry(b.w + 0.2, 0.18, b.dd + 0.2); g.translate(b.x, b.top + 0.1, b.z); edge.push(g);
      }
      add(mergeGeometries(edge), ctx.bank.get(r() < 0.5 ? 'neonPink' : 'neonCyan')); edge.forEach(g => g.dispose());
      // 看板
      const words = ['ラーメン', '喫茶', '重力', '職人', '珈琲', '占い', '酒場', 'ネジ屋', '夜鳴き', '電気'];
      const cols = ['#ff3fa8', '#3ff0ff', '#ffd23f', '#7dff6a', '#b56aff'];
      blds.slice(0, 14).forEach((b, i) => {
        const tex = own(TX.signTex(words[i % words.length], { color: cols[i % cols.length] }));
        const m = own(new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.5, 1.5, 1.5) }));
        const s = add(new THREE.PlaneGeometry(1.8, 7), m);
        const facing = b.z < cz ? 1 : (r() < 0.5 ? 1 : 0);
        s.position.set(b.x + (r() - 0.5) * b.w * 0.6, b.top - 5 - r() * 4, b.z + (facing ? b.dd / 2 + 0.6 : -b.dd / 2 - 0.6));
        if (!facing) s.rotation.y = Math.PI;
      });
      // 濡れた通り
      const st = add(new THREE.PlaneGeometry(600, 600), own(new THREE.MeshStandardMaterial({ color: 0x07060c, roughness: 0.1, metalness: 0.4 })));
      st.rotation.x = -Math.PI / 2; st.position.y = minTop - 60;
      break;
    }
    case 'sky': {
      // 雲の海（二層）
      const nt = ctx.bank.tex('cloudNoise', () => {
        const S = 256, n = TX.makeNoise(33, 4, 6);
        const cv = document.createElement('canvas'); cv.width = cv.height = S;
        const c = cv.getContext('2d'), img = c.createImageData(S, S);
        for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4, vv = n(x / S, y / S) * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = vv; img.data[i + 3] = 255; }
        c.putImageData(img, 0, 0);
        const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
      });
      const sun = new THREE.Vector3(...THEME.sky.sun.dir).normalize();
      let layerN = 0;
      const layer = (y, sc, speed, op) => {
        const m = own(new THREE.ShaderMaterial({
          uniforms: { uT: { value: 0 }, uN: { value: nt }, uSun: { value: sun }, uOp: { value: op } },
          vertexShader: `varying vec2 vW; varying vec3 vP; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xz; vP = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }`,
          fragmentShader: `uniform float uT; uniform sampler2D uN; uniform vec3 uSun; uniform float uOp; varying vec2 vW; varying vec3 vP;
            void main(){
              vec2 p = vW * ${sc.toFixed(4)};
              float a = texture2D(uN, p + vec2(uT*${speed.toFixed(4)}, uT*${(speed * 0.4).toFixed(4)})).r;
              float b = texture2D(uN, p*2.7 + vec2(-uT*${(speed * 1.7).toFixed(4)}, 0.0) + a*0.2).r;
              float d = a*0.7 + b*0.45;
              float dens = smoothstep(0.38, 0.72, d);
              vec3 vdir = normalize(vP - cameraPosition);
              float s = max(dot(vdir, normalize(vec3(uSun.x, -uSun.y*0.2, uSun.z))), 0.0);
              vec3 lit = mix(vec3(0.95, 0.62, 0.6), vec3(1.25, 0.95, 0.75), smoothstep(0.55, 0.85, d));
              lit += vec3(1.0, 0.55, 0.25) * pow(s, 6.0) * 0.8;
              vec3 shade = vec3(0.55, 0.45, 0.62);
              vec3 col = mix(shade, lit, smoothstep(0.45, 0.8, d));
              float dist = length(vP.xz - cameraPosition.xz);
              float fade = 1.0 - smoothstep(180.0, 280.0, dist);
              gl_FragColor = vec4(col, dens * uOp * fade);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`,
          transparent: true, depthWrite: false, fog: false,
        }));
        const c = add(new THREE.PlaneGeometry(700, 700), m); c.rotation.x = -Math.PI / 2; c.position.y = y; c.renderOrder = -4 + layerN++;
        upd.push((dt, t) => { m.uniforms.uT.value = t; });
        return c;
      };
      layer(minTop - 30, 0.006, 0.004, 0.9);
      layer(minTop - 14, 0.011, 0.007, 0.75);
      // ちぎれ雲
      const ct = own(TX.cloudTex());
      const clouds = [];
      for (const [x, z] of around(16, 6, 50)) {
        const sm = own(new THREE.SpriteMaterial({ map: ct, color: new THREE.Color(1.05, 0.86, 0.8), transparent: true, depthWrite: false, opacity: 0.85 }));
        const s = new THREE.Sprite(sm); const k = 8 + r() * 14; s.scale.set(k * 1.6, k, 1);
        s.position.set(x, minTop - 6 - r() * 14, z); s.renderOrder = -1; group.add(s); clouds.push({ s, v: 0.3 + r() * 0.5, x0: x });
      }
      upd.push((dt, t) => { for (const c of clouds) c.s.position.x = c.x0 + Math.sin(t * 0.02 * c.v + c.x0) * 6; });
      // 浮き島（草の上に木、端から滝）
      const grassM = ctx.bank.get('grass'), rockM = ctx.bank.get('rock');
      const tops = [], unders = [];
      const treeG = [], leafG = [];
      const falls = [];
      for (const [x, z] of around(7, 10, 40)) {
        const s = 5 + r() * 9, y = minTop - 2 - r() * 14 + (r() < 0.3 ? 10 : 0);
        const tg = new THREE.CylinderGeometry(s, s * 0.96, 1.2, 9); tg.translate(x, y - 0.6, z); tops.push(tg);
        const ug = rockUnder(s * 1.6, s * 1.6, s * 1.4, Math.floor(r() * 1e6)); ug.translate(x, y - 1.2, z); unders.push(ug);
        const nt = 1 + Math.floor(r() * 3);
        for (let i = 0; i < nt; i++) {
          const tx = x + (r() - 0.5) * s, tz = z + (r() - 0.5) * s, th = 1.5 + r() * 2;
          treeG.push(new THREE.CylinderGeometry(0.18, 0.3, th, 6).translate(tx, y + th / 2, tz));
          leafG.push(new THREE.IcosahedronGeometry(1.2 + r() * 1.2, 0).translate(tx, y + th + 0.8, tz));
        }
        if (r() < 0.6) falls.push([x + s * 0.9, y - 0.4, z, s]);
      }
      add(mergeGeometries(tops.map(g => g.toNonIndexed())), grassM); tops.forEach(g => g.dispose());
      add(mergeGeometries(unders), rockM); unders.forEach(g => g.dispose());
      if (treeG.length) {
        add(mergeGeometries(treeG.map(g => g.toNonIndexed())), own(new THREE.MeshStandardMaterial({ color: 0x5a3a24, roughness: 0.9 })));
        add(mergeGeometries(leafG.map(g => g.index ? g.toNonIndexed() : g)), own(new THREE.MeshStandardMaterial({ color: 0x5f8a3a, roughness: 0.85, flatShading: true })));
        treeG.forEach(g => g.dispose()); leafG.forEach(g => g.dispose());
      }
      const ft = own(TX.streakTex());
      const fm = own(new THREE.MeshBasicMaterial({ map: ft, color: new THREE.Color(1.2, 1.2, 1.35), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      for (const [x, y, z, s] of falls) {
        const f = add(new THREE.PlaneGeometry(2 + s * 0.2, 30, 1, 8), fm);
        f.position.set(x + 0.4, y - 15, z); f.rotation.y = Math.PI / 2;
      }
      upd.push((dt, t) => { ft.offset.y = (t * 0.9) % 1; });
      break;
    }
  }
  return { group, dispose, update: (dt, t) => { for (const f of upd) f(dt, t); } };
}

// ---------- 灯り ----------
export function lampModel(style, M, bank, glowTex, i) {
  const g = new THREE.Group();
  const geos = [];
  const mesh = (geo, mat, y) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = true; g.add(m); geos.push(geo); return m; };
  let bulbY = 2.45, col = null;
  switch (style) {
    case 'gas': {
      mesh(new THREE.CylinderGeometry(0.06, 0.12, 2.6, 10), M.darkSteel, 1.3);
      mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.55, 8, 1, true), M.brass, 2.85).castShadow = false;
      mesh(new THREE.ConeGeometry(0.36, 0.3, 8), M.darkSteel, 3.25);
      mesh(new THREE.SphereGeometry(0.16, 16, 12), M.glow, 2.85).castShadow = false;
      bulbY = 2.85; break;
    }
    case 'cage': {
      mesh(new THREE.BoxGeometry(0.16, 2.3, 0.16), bank.get('iron2'), 1.15);
      mesh(new THREE.BoxGeometry(0.8, 0.12, 0.16), bank.get('iron2'), 2.3).position.x = 0.32;
      const cage = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.42, 6, 1, true), M.darkSteel, 2.0); cage.position.x = 0.62; cage.castShadow = false;
      const b = mesh(new THREE.SphereGeometry(0.15, 14, 10), M.glow, 2.0); b.position.x = 0.62; b.castShadow = false;
      bulbY = 2.0; g.userData.bx = 0.62; break;
    }
    case 'crystal': {
      mesh(new THREE.CylinderGeometry(0.25, 0.4, 0.8, 7), bank.get('caveRock'), 0.4);
      const cg = crystalGeo(); geos.push(cg);
      const cm = new THREE.MeshPhysicalMaterial({ color: 0x0a1424, emissive: new THREE.Color(0.3, 1.2, 2.2), emissiveIntensity: 1.5, roughness: 0.05, clearcoat: 1 });
      for (let k = 0; k < 3; k++) {
        const c = new THREE.Mesh(cg, cm); c.position.set((k - 1) * 0.18, 0.75, (k % 2) * 0.12); c.rotation.z = (k - 1) * 0.35; c.scale.set(0.3, k === 1 ? 1.4 : 0.9, 0.3); g.add(c);
      }
      g.userData.ownMat = cm;
      bulbY = 1.5; col = 0x5ad8ff; break;
    }
    case 'neon': {
      const pink = i % 2 === 0;
      mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.6, 8), M.darkSteel, 1.3);
      const t = mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.6, 8), bank.get(pink ? 'neonPink' : 'neonCyan'), 2.0); t.position.x = 0.18; t.castShadow = false;
      bulbY = 2.0; col = pink ? 0xff4fb0 : 0x4fe0ff; break;
    }
    case 'toro': {
      const st = bank.get('marble');
      mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.25, 6), st, 0.12);
      mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.2, 6), st, 0.85);
      mesh(new THREE.CylinderGeometry(0.36, 0.3, 0.16, 6), st, 1.5);
      const box = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.5, 6), M.glowDim, 1.82); box.castShadow = false;
      mesh(new THREE.ConeGeometry(0.62, 0.42, 6), st, 2.28);
      mesh(new THREE.SphereGeometry(0.1, 8, 6), st, 2.55);
      bulbY = 1.82; break;
    }
    default: {
      mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.2, 10), M.brass, 1.1);
      mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.5, 6, 1, true), M.darkSteel, 2.45).castShadow = false;
      mesh(new THREE.ConeGeometry(0.32, 0.25, 6), M.brass, 2.82);
      mesh(new THREE.SphereGeometry(0.15, 16, 12), M.glow, 2.45).castShadow = false;
    }
  }
  g.userData.bulbY = bulbY; g.userData.col = col; g.userData.geos = geos;
  return g;
}
