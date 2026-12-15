// 重力職人 本体：描画・入力・画面・進行
import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { STAGES, THEMES } from './stages.js';
import * as TH from './themes.js';
import { buildGimmick } from './gimmickvis.js';
import { createGame, tiltQuat, BALL_R, rampPose } from './physics.js';
import * as GFX from './gfx.js';
import { Sound } from './audio.js';

const $ = id => document.getElementById(id);
const H = 1 / 120;
const VIS_TILT = 0.6;
const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

// ---------- 保存 ----------
const SAVE_KEY = 'jcraft_v1';
const save = { best: {}, set: { quality: 'auto', control: isTouch ? 'tilt' : 'key', sens: 'mid', invert: '0', sfx: '1', music: '1' } };
try {
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) { const o = JSON.parse(raw); Object.assign(save.best, o.best || {}); Object.assign(save.set, o.set || {}); }
} catch (e) { /* 保存できない環境でも遊べる */ }
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { } };

// ---------- 描画の土台 ----------
// 細い光沢の照り返しが半精度の上限(65504)を超えて無限大/NaNになり、
// 高画質の後処理で黒い点や四角に化けるのを、材質の出力の段階で止める
THREE.ShaderChunk.opaque_fragment = THREE.ShaderChunk.opaque_fragment.replace(
  'gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
  'outgoingLight = any( isnan( outgoingLight ) ) ? vec3( 0.0 ) : clamp( outgoingLight, 0.0, 64.0 );\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );');
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const dome = TH.makeSkyDome();
scene.add(dome);
const envCache = {};
scene.environmentIntensity = 0.75;
scene.fog = new THREE.FogExp2(0x150e09, 0.0145);

const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);
camera.position.set(0, 14, 12);

const hemi = new THREE.HemisphereLight(0xffd9ad, 0x24160c, 0.55);
scene.add(hemi);
const key = new THREE.DirectionalLight(0xffe0b5, 2.8);
key.castShadow = true;
key.shadow.camera.left = key.shadow.camera.bottom = -15;
key.shadow.camera.right = key.shadow.camera.top = 15;
key.shadow.camera.near = 1; key.shadow.camera.far = 70;
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03;
key.shadow.radius = 3;
scene.add(key, key.target);
const rim = new THREE.DirectionalLight(0x86a8ff, 1.1);
scene.add(rim, rim.target);

const M = GFX.makeMaterials(renderer);
const glowTex = GFX.glowTexture();
const arrowTex = GFX.arrowTexture();
const shaftTex = GFX.shaftTexture();
const bank = TH.makeMatBank(renderer, M);

// 画面の仕上げ：周辺を少し落とし、溶鉱炉では陽炎で揺らす
const FinishShader = {
  uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uHaze: { value: 0 }, uVig: { value: 0.38 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uT, uHaze, uVig; varying vec2 vUv;
    void main(){
      vec2 uv = vUv;
      if (uHaze > 0.0) {
        float w = 0.35 + 0.65*smoothstep(0.0, 0.9, 1.0 - uv.y);
        uv.x += (sin(uv.y*58.0 + uT*5.5)*0.0016 + sin(uv.y*21.0 - uT*3.7 + uv.x*11.0)*0.0011)*uHaze*w;
        uv.y += sin(uv.x*37.0 + uT*4.1)*0.0009*uHaze*w;
      }
      vec4 c = texture2D(tDiffuse, uv);
      vec2 d = vUv - 0.5;
      c.rgb *= clamp(1.0 - uVig*dot(d, d)*2.4, 0.0, 1.0);
      gl_FragColor = c;
    }`,
};
let finishPass = null;
// 光りすぎ・計算の破綻（NaN）を描画の直後に消す。ブルームが黒い四角や白い点滅に広げるのを防ぐ
const SanitizeShader = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      // NaN だけ 0、無限大は明るい上限に寄せる（黒にしない）
      vec3 v = any(isnan(c.rgb)) ? vec3(0.0) : clamp(c.rgb, 0.0, 48.0);
      gl_FragColor = vec4(v, 1.0);
    }`,
};

// ---------- 画質 ----------
const QUAL = {
  high: { pr: Math.min(window.devicePixelRatio || 1, 2), shadow: 2048, bloom: true, msaa: 4 },
  mid: { pr: Math.min(window.devicePixelRatio || 1, 1.5), shadow: 1024, bloom: true, msaa: 2 },
  low: { pr: 1, shadow: 512, bloom: false, msaa: 0 },
};
let qName = 'mid';
let composer = null, bloom = null;
function applyQuality() {
  const want = save.set.quality === 'auto' ? autoQ : save.set.quality;
  qName = want;
  const q = QUAL[want];
  renderer.setPixelRatio(q.pr);
  if (key.shadow.mapSize.x !== q.shadow) {
    key.shadow.mapSize.set(q.shadow, q.shadow);
    if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; }
  }
  if (composer) { composer.dispose(); composer = null; finishPass = null; }
  if (q.bloom) {
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q.msaa });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new ShaderPass(SanitizeShader));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.5, 0.97);
    composer.addPass(bloom);
    finishPass = new ShaderPass(FinishShader);
    finishPass.uniforms.uHaze.value = curTheme === 'furnace' ? 1 : 0;
    composer.addPass(finishPass);
    composer.addPass(new OutputPass());
  }
  resize();
}
let autoQ = isTouch ? 'mid' : 'high';
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = camera.aspect < 0.8 ? 60 : camera.aspect < 1.2 ? 54 : 46;
  camera.updateProjectionMatrix();
  if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
}
window.addEventListener('resize', resize);

// ---------- 漂う塵・雨 ----------
const dust = (() => {
  const n = 260, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n);
  for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 50; p[i * 3 + 1] = (Math.random() - 0.3) * 22; p[i * 3 + 2] = (Math.random() - 0.5) * 50; s[i] = Math.random(); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3() }, uMap: { value: glowTex }, uPR: { value: 1 }, uCol: { value: new THREE.Vector3(1, 0.75, 0.45) }, uRise: { value: 0.25 } },
    vertexShader: `uniform float uT; uniform vec3 uC; uniform float uPR; uniform float uRise; attribute float seed; varying float vA;
      void main(){ vec3 p = position; p.y += mod(uT*uRise*(0.4+seed), 22.0); p.x += sin(uT*0.3+seed*40.0)*1.5;
        p = uC + mod(p - uC + vec3(25.0,7.0,25.0), vec3(50.0,22.0,50.0)) - vec3(25.0,7.0,25.0);
        vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
        gl_PointSize = (1.5+seed*2.5)*uPR*(30.0/-mv.z); vA = (0.25+0.5*seed)*smoothstep(60.0,10.0,-mv.z)*(0.6+0.4*sin(uT*1.3+seed*20.0)); }`,
    fragmentShader: `uniform sampler2D uMap; uniform vec3 uCol; varying float vA; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(uCol*1.4, t.a*vA); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts);
  m.userData.pts = pts;
  return m;
})();
const rain = (() => {
  const n = 1400, g = new THREE.BufferGeometry();
  const p = new Float32Array(n * 6), s = new Float32Array(n * 2), e = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const x = (Math.random() - 0.5) * 44, y = (Math.random() - 0.3) * 26, z = (Math.random() - 0.5) * 44, sd = Math.random();
    for (let k = 0; k < 2; k++) { p.set([x, y, z], (i * 2 + k) * 3); s[i * 2 + k] = sd; e[i * 2 + k] = k; }
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('seed', new THREE.BufferAttribute(s, 1)); g.setAttribute('endp', new THREE.BufferAttribute(e, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3() } },
    vertexShader: `uniform float uT; uniform vec3 uC; attribute float seed; attribute float endp; varying float vA;
      void main(){ vec3 p = position; p.y -= uT*(17.0+seed*7.0); p.x -= uT*1.6;
        p = uC + mod(p - uC + vec3(22.0,9.0,22.0), vec3(44.0,26.0,44.0)) - vec3(22.0,9.0,22.0);
        p.y += endp*(0.55+seed*0.4); p.x += endp*0.06;
        vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
        vA = (1.0 - endp)*(0.12+0.22*seed)*smoothstep(55.0, 6.0, -mv.z); }`,
    fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(vec3(0.75,0.85,1.2)*vA, vA); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const l = new THREE.LineSegments(g, m); l.frustumCulled = false; l.visible = false; scene.add(l);
  return l;
})();

// ---------- 世界ごとの空気（空・霧・光・映り込み） ----------
let curTheme = null, TC = TH.THEME.workshop;
function applyTheme(name) {
  if (!TH.THEME[name]) name = 'workshop';
  const t = TH.THEME[name];
  curTheme = name; TC = t;
  TH.setDome(dome, t);
  scene.environment = envCache[name] || (envCache[name] = TH.makeEnv(renderer, name));
  scene.environmentIntensity = t.envI;
  scene.fog.color.setHex(t.fog[0]); scene.fog.density = t.fog[1];
  renderer.toneMappingExposure = t.exposure;
  hemi.color.setHex(t.hemi[0]); hemi.groundColor.setHex(t.hemi[1]); hemi.intensity = t.hemi[2];
  key.color.setHex(t.key[0]); key.intensity = t.key[1];
  rim.color.setHex(t.rim[0]); rim.intensity = t.rim[1];
  setLightDir(t.keyOff);
  const sb = t.shadowBias || [-0.0004, 0.03];
  key.shadow.bias = sb[0]; key.shadow.normalBias = sb[1];
  renderer.setClearColor(t.clear ?? t.fog[0], 1);
  if (t.dust) { dust.userData.pts.visible = true; dust.uniforms.uCol.value.set(...t.dust.col); dust.uniforms.uRise.value = t.dust.rise; }
  else dust.userData.pts.visible = false;
  rain.visible = !!t.rain;
  if (finishPass) finishPass.uniforms.uHaze.value = name === 'furnace' ? 1 : 0;
}

// ---------- 火花・きらめき ----------
const FX = (() => {
  const N = 900;
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N), alpha = new Float32Array(N);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('size', new THREE.BufferAttribute(size, 1));
  g.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: glowTex }, uPR: { value: 1 } },
    vertexShader: `attribute vec3 color; attribute float size; attribute float alpha; uniform float uPR; varying vec3 vC; varying float vA;
      void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; gl_PointSize = size*uPR*(300.0/-mv.z); }`,
    fragmentShader: `uniform sampler2D uMap; varying vec3 vC; varying float vA; void main(){ float a = texture2D(uMap, gl_PointCoord).a*vA; if(a<0.01) discard; gl_FragColor = vec4(vC*a, a); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 10;
  const P = Array.from({ length: N }, () => ({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1, r: 1, g: 1, b: 1, drag: 1, grav: 0 }));
  let head = 0;
  const spawn = (x, y, z, o) => {
    const p = P[head]; head = (head + 1) % N;
    p.x = x; p.y = y; p.z = z; p.vx = o.vx; p.vy = o.vy; p.vz = o.vz; p.life = p.max = o.life;
    p.s = o.size; [p.r, p.g, p.b] = o.col; p.drag = o.drag ?? 1.5; p.grav = o.grav ?? 0;
  };
  const burst = (x, y, z, { n = 20, speed = 4, up = 2, col = [3, 2, 0.8], size = 0.25, life = 0.9, grav = -6, drag = 1.6, spread = 0 } = {}) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, k = speed * (0.4 + Math.random() * 0.6);
      const r = Math.sqrt(1 - u * u);
      spawn(x + (Math.random() - .5) * spread, y, z + (Math.random() - .5) * spread, {
        vx: Math.cos(a) * r * k, vy: Math.abs(u) * k + up * Math.random(), vz: Math.sin(a) * r * k,
        life: life * (0.6 + Math.random() * 0.6), size: size * (0.6 + Math.random() * 0.8), col, grav, drag,
      });
    }
  };
  const update = dt => {
    for (let i = 0; i < N; i++) {
      const p = P[i];
      if (p.life > 0) {
        p.life -= dt;
        const d = Math.exp(-p.drag * dt);
        p.vx *= d; p.vy = p.vy * d + p.grav * dt; p.vz *= d;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      }
      const k = Math.max(0, p.life / p.max);
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      col[i * 3] = p.r; col[i * 3 + 1] = p.g; col[i * 3 + 2] = p.b;
      size[i] = p.s * (0.4 + 0.6 * k); alpha[i] = k > 0 ? Math.min(1, k * 2.5) : 0;
    }
    g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = g.attributes.size.needsUpdate = g.attributes.alpha.needsUpdate = true;
  };
  const clear = () => { for (const p of P) p.life = 0; };
  return { pts, m, spawn, burst, update, clear };
})();

// ---------- 盤の組み立て ----------
const stageG = new THREE.Group();
scene.add(stageG);
stageG.add(FX.pts);
let game = null, stageIdx = 0, vis = null;

const MAT_OF = { wood: 'wood', brass: 'brass', steel: 'steel', enamel: 'enamel', dark: 'dark' };
const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(1, 1, 1), tmpV = new THREE.Vector3();
const toQ = q => new THREE.Quaternion(q.x, q.y, q.z, q.w);
function rbox(w, h, d, r = 0.09) {
  const rr = Math.min(r, Math.min(w, h, d) * 0.3);
  return new RoundedBoxGeometry(w, h, d, 2, rr);
}
function placed(geo, pos, q) {
  tmpM.compose(tmpV.set(pos[0], pos[1], pos[2]), q || tmpQ.identity(), tmpS);
  geo.applyMatrix4(tmpM);
  return geo;
}

function buildStage(idx) {
  disposeStage();
  stageIdx = idx;
  const def = STAGES[idx];
  game = createGame(def);
  const dispose = [];
  const dyn = [];      // 毎フレーム物理と同期するもの
  const anim = [];     // 毎フレーム動かす演出
  const tn = TH.THEME[def.theme] ? def.theme : 'workshop';
  applyTheme(tn);
  const statics = {};
  const push = (k, g) => (statics[k] || (statics[k] = [])).push(g);
  const RAIL = { brass: 'brass', iron: 'rail_iron', chrome: 'chrome', steel: 'steel', marble: 'marble' };
  const railK = RAIL[TC.rail] || 'brass';
  let rockSeed = idx * 31 + 7;
  // 床の下：テーマごとに柱・梁・岩
  const under = (x, z, bot, sx, sz, round = false) => {
    switch (TC.under) {
      case 'caveRock': case 'island': {
        const depth = 2.5 + Math.sqrt(sx * sz) * 0.9;
        push(TC.under === 'island' ? 'rock' : 'caveRock', placed(TH.rockUnder(sx * (round ? 0.82 : 0.98), sz * (round ? 0.82 : 0.98), depth, rockSeed++), [x, bot + 0.02, z]));
        return;
      }
      case 'girder': {
        const ins = 0.5, pts = sx * sz > 12 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[0, 0]];
        for (const [a, b] of pts) push('iron2', placed(new THREE.BoxGeometry(0.34, 40, 0.34), [x + a * (sx / 2 - ins), bot - 20, z + b * (sz / 2 - ins)]));
        if (sx * sz > 12) {
          push('iron2', placed(new THREE.BoxGeometry(sx - 0.6, 0.32, 0.22), [x, bot - 0.2, z - sz / 2 + ins]));
          push('iron2', placed(new THREE.BoxGeometry(sx - 0.6, 0.32, 0.22), [x, bot - 0.2, z + sz / 2 - ins]));
        }
        return;
      }
      default: {
        const k = TC.under === 'brassCol' ? 'brass' : 'darkSteel';
        const ins = 0.55, pts = sx * sz > 12 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[0, 0]];
        for (const [a, b] of pts) {
          const cx = x + a * (sx / 2 - ins), cz = z + b * (sz / 2 - ins);
          push(k, placed(new THREE.CylinderGeometry(round ? 0.4 : 0.16, round ? 0.5 : 0.22, 40, 10), [cx, bot - 20, cz]));
          if (TC.under === 'brassCol') push('darkSteel', placed(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 10), [cx, bot - 0.08, cz]));
        }
      }
    }
  };
  const add = (o, cast = true, recv = true) => { o.castShadow = cast; o.receiveShadow = recv; stageG.add(o); return o; };
  const mesh = (geo, mat, cast = true, recv = true) => { dispose.push(geo); return add(new THREE.Mesh(geo, mat), cast, recv); };
  const ownMat = m => { dispose.push(m); if (m.map) dispose.push(m.map); return m; };
  let minTop = Infinity, bb = new THREE.Box3();
  const gctx = { M, bank, game, stageG, dispose, dyn, anim, FX, glowTex, arrowTex, theme: tn, renderer, q: qName, pushStatic: (k, geo, pos) => push(k, placed(geo, pos)) };

  for (const th of game.things) {
    const el = th.el;
    switch (th.type) {
      case 'static': {
        const [sx, sy, sz] = el.s;
        const q = el.rot ? new THREE.Quaternion().setFromEuler(new THREE.Euler(...el.rot)) : null;
        const mk = el.rail ? railK : (MAT_OF[el.m] && el.m !== 'wood' ? MAT_OF[el.m] : TH.floorKey(el.m, tn));
        push(mk, placed(rbox(sx, sy, sz, el.rail ? 0.1 : 0.12), el.p, q));
        if (el.rail && TC.rail === 'chrome') push('neonPink', placed(new THREE.BoxGeometry(sx > sz ? sx - 0.1 : 0.07, 0.05, sx > sz ? 0.07 : sz - 0.1), [el.p[0], el.p[1] + sy / 2 + 0.02, el.p[2]], q));
        if (el.floor) {
          const top = el.p[1] + sy / 2;
          minTop = Math.min(minTop, top);
          bb.expandByPoint(tmpV.set(el.p[0] - sx / 2, top, el.p[2] - sz / 2)); bb.expandByPoint(tmpV.set(el.p[0] + sx / 2, top, el.p[2] + sz / 2));
          // 縁の帯
          if (TC.trim === 'neonTrim') push('neonTrim', placed(new THREE.BoxGeometry(sx + 0.04, 0.05, sz + 0.04), [el.p[0], top - 0.07, el.p[2]]));
          else if (TC.trim) push(TC.trim, placed(new THREE.BoxGeometry(sx + 0.05, 0.09, sz + 0.05), [el.p[0], top - Math.min(0.4, sy * 0.4), el.p[2]]));
          // 下の支え
          under(el.p[0], el.p[2], el.p[1] - sy / 2, sx, sz);
        }
        break;
      }
      case 'ramp': {
        const r = th.pose;
        push(TH.floorKey(el.m, tn), placed(rbox(r.size[0], 1, r.size[2], 0.12), [r.c.x, r.c.y, r.c.z], toQ(r.q)));
        if (TC.under === 'caveRock' || TC.under === 'island') under(r.c.x, r.c.z, r.c.y - 0.5, r.size[0] * 0.8, r.size[2] * 0.6);
        else push('darkSteel', placed(new THREE.CylinderGeometry(0.16, 0.22, 40, 10), [r.c.x, r.c.y - 20.5, r.c.z]));
        break;
      }
      case 'disc': {
        const top = el.p[1];
        minTop = Math.min(minTop, top);
        bb.expandByPoint(tmpV.set(el.p[0] - el.r, top, el.p[2] - el.r)); bb.expandByPoint(tmpV.set(el.p[0] + el.r, top, el.p[2] + el.r));
        push(TH.floorKey(el.m, tn), placed(new THREE.CylinderGeometry(el.r, el.r, 1, 72), [el.p[0], top - 0.5, el.p[2]]));
        if (TC.trim === 'neonTrim') push('neonTrim', placed(new THREE.CylinderGeometry(el.r + 0.02, el.r + 0.02, 0.05, 72, 1, true), [el.p[0], top - 0.07, el.p[2]]));
        else if (TC.trim) push(TC.trim, placed(new THREE.CylinderGeometry(el.r + 0.03, el.r + 0.03, 0.09, 72, 1, true), [el.p[0], top - 0.4, el.p[2]]));
        if (TC.under === 'caveRock' || TC.under === 'island') under(el.p[0], el.p[2], top - 1, el.r * 2, el.r * 2, true);
        else push(TC.under === 'brassCol' ? 'brass' : TC.under === 'girder' ? 'iron2' : 'darkSteel', placed(new THREE.CylinderGeometry(0.4, 0.5, 40, 12), [el.p[0], top - 21, el.p[2]]));
        break;
      }
      case 'bumper': {
        const g = new THREE.Group(); g.position.set(el.p[0], el.p[1], el.p[2]); stageG.add(g);
        const body = new THREE.Mesh(new THREE.CylinderGeometry(el.r, el.r * 1.08, 0.8, 36), M.brass); body.position.y = 0.4; body.castShadow = true;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(el.r * 0.98, 0.07, 10, 36), M.steel); ring.rotation.x = Math.PI / 2; ring.position.y = 0.82;
        const capM = ownMat(new THREE.MeshStandardMaterial({ color: 0x2a0a05, emissive: 0xff5a2a, emissiveIntensity: 0.6, roughness: 0.3 }));
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(el.r * 0.82, el.r * 0.82, 0.12, 36), capM); cap.position.y = 0.86;
        g.add(body, ring, cap); dispose.push(body.geometry, ring.geometry, cap.geometry);
        anim.push(dt => { th.flash = Math.max(0, th.flash - dt * 3); capM.emissiveIntensity = 0.6 + th.flash * 7; g.scale.setScalar(1 + th.flash * 0.12); });
        break;
      }
      case 'seesaw': {
        const h = th.half;
        const g = new THREE.Group(); stageG.add(g);
        const pm = ownMat(M.plank(Math.max(h.x, h.z) * 2, Math.min(h.x, h.z) * 2, h.x > h.z ? Math.PI / 2 : 0));
        const pl = new THREE.Mesh(rbox(h.x * 2, h.y * 2, h.z * 2, 0.08), pm); pl.castShadow = pl.receiveShadow = true; g.add(pl); dispose.push(pl.geometry);
        // 端の真鍮金具
        const alongZ = el.axis === 'x';
        for (const sg of [-1, 1]) {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(alongZ ? h.x * 2 + 0.04 : 0.18, h.y * 2 + 0.04, alongZ ? 0.18 : h.z * 2 + 0.04), M.brass);
          if (alongZ) cap.position.z = sg * (h.z - 0.09); else cap.position.x = sg * (h.x - 0.09);
          g.add(cap); dispose.push(cap.geometry);
        }
        dyn.push(() => { g.position.copy(th.body.position); g.quaternion.copy(th.body.quaternion); });
        // 支点
        const pv = th.pivot, w = Math.min(h.x, h.z) * 2;
        const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, w + 0.7, 16), M.steel);
        axle.position.set(pv.x, pv.y, pv.z);
        if (el.axis === 'x') axle.rotation.z = Math.PI / 2; else axle.rotation.x = Math.PI / 2;
        stageG.add(axle); dispose.push(axle.geometry);
        for (const sg of [-1, 1]) {
          const off = (w / 2 + 0.3) * sg;
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 0.5), M.brass);
          post.position.set(pv.x + (el.axis === 'x' ? off : 0), pv.y - 1.0, pv.z + (el.axis === 'z' ? off : 0));
          if (el.axis === 'z') post.rotation.y = Math.PI / 2;
          post.castShadow = true; stageG.add(post); dispose.push(post.geometry);
        }
        push('darkSteel', placed(new THREE.CylinderGeometry(0.2, 0.3, 40, 10), [pv.x, pv.y - 21.5, pv.z]));
        break;
      }
      case 'pendulum': {
        const pv = el.p, ax = el.axis;
        // 門型の梁
        const span = el.len * Math.sin(el.amp) + el.r + 1.6;
        const beamGeo = rbox(ax === 'z' ? span * 2 + 0.6 : 0.5, 0.5, ax === 'z' ? 0.5 : span * 2 + 0.6, 0.1);
        push('dark', placed(beamGeo, [pv[0], pv[1] + 0.25, pv[2]]));
        for (const sg of [-1, 1]) {
          const x = pv[0] + (ax === 'z' ? sg * span : 0), z = pv[2] + (ax === 'x' ? sg * span : 0);
          push('darkSteel', placed(new THREE.CylinderGeometry(0.18, 0.24, pv[1] + 40, 10), [x, pv[1] - (pv[1] + 40) / 2, z]));
          push('brass', placed(new THREE.BoxGeometry(0.6, 0.15, 0.6), [x, pv[1] + 0.55, z]));
        }
        push('brass', placed(new THREE.CylinderGeometry(0.28, 0.28, 0.7, 16).rotateX(ax === 'z' ? Math.PI / 2 : 0).rotateZ(ax === 'x' ? Math.PI / 2 : 0), pv));
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 8), M.steel); rod.castShadow = true; stageG.add(rod); dispose.push(rod.geometry);
        const bob = new THREE.Group(); stageG.add(bob);
        const sph = new THREE.Mesh(new THREE.SphereGeometry(el.r, 40, 28), M.darkSteel); sph.castShadow = true;
        const band = new THREE.Mesh(new THREE.TorusGeometry(el.r * 1.0, 0.07, 10, 40), M.brass);
        band.rotation.y = Math.PI / 2;
        if (ax === 'x') band.rotation.y = 0;
        bob.add(sph, band); dispose.push(sph.geometry, band.geometry);
        const P0 = new THREE.Vector3(...pv), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
        dyn.push(() => {
          bob.position.copy(th.body.position);
          bob.quaternion.copy(th.body.quaternion);
          d.subVectors(P0, bob.position);
          const L = d.length();
          rod.position.copy(bob.position).addScaledVector(d, 0.5);
          rod.scale.set(1, L, 1);
          rod.quaternion.setFromUnitVectors(up, d.normalize());
        });
        break;
      }
      case 'domino': {
        if (!vis_domMats) vis_domMats = [M.ivory, M.ivory, M.ivory, M.ivory, M.dominoFace, M.dominoFace];
        const h = th.half;
        const mats = el.dir[0] === 0 ? vis_domMats : [M.dominoFace, M.dominoFace, M.ivory, M.ivory, M.ivory, M.ivory];
        const geo = new THREE.BoxGeometry(h.x * 2, h.y * 2, h.z * 2);
        if (el.dir[0] !== 0) { // 横向き時、模様が縦になるよう uv はそのまま
        }
        const mm = new THREE.Mesh(geo, mats); mm.castShadow = mm.receiveShadow = true; stageG.add(mm); dispose.push(geo);
        dyn.push(() => { mm.position.copy(th.body.position); mm.quaternion.copy(th.body.quaternion); });
        break;
      }
      case 'bridge': {
        const h = th.half;
        const g = new THREE.Group(); stageG.add(g);
        const pm = ownMat(M.plank(h.y * 2, h.x * 2, 0, M.woodTex));
        const door = new THREE.Mesh(rbox(h.x * 2, h.y * 2, h.z * 2, 0.08), pm); door.castShadow = door.receiveShadow = true; g.add(door); dispose.push(door.geometry);
        for (const k of [-0.33, 0.33]) {
          const b = new THREE.Mesh(new THREE.BoxGeometry(h.x * 2 + 0.04, 0.22, h.z * 2 + 0.06), M.brass);
          b.position.y = k * h.y * 2; b.castShadow = true; g.add(b); dispose.push(b.geometry);
        }
        const knob = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20), M.brassHi);
        knob.position.set(0, h.y * 0.6, (el.dir === '-z' ? 1 : -1) * (h.z + 0.05)); g.add(knob); dispose.push(knob.geometry);
        dyn.push(() => { g.position.copy(th.body.position); g.quaternion.copy(th.body.quaternion); });
        // 蝶番
        const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, h.x * 2 + 0.4, 14), M.brass);
        hinge.rotation.z = Math.PI / 2; hinge.position.set(el.p[0], el.p[1] - 0.3, el.p[2]); stageG.add(hinge); dispose.push(hinge.geometry);
        break;
      }
      case 'spinner': {
        const g = new THREE.Group(); stageG.add(g);
        for (let i = 0; i < el.arms; i++) {
          const arm = new THREE.Mesh(rbox(el.len, el.h, el.w, 0.12), M.enamel);
          arm.rotation.y = Math.PI * i / el.arms; arm.castShadow = true; arm.receiveShadow = true;
          g.add(arm); dispose.push(arm.geometry);
          for (const sg of [-1, 1]) {
            const tip = new THREE.Mesh(new THREE.BoxGeometry(0.3, el.h + 0.06, el.w + 0.06), M.brass);
            tip.position.set(sg * (el.len / 2 - 0.15), 0, 0); arm.add(tip); dispose.push(tip.geometry);
          }
        }
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, el.h + 0.4, 32), M.brass); hub.position.y = 0.2; hub.castShadow = true;
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.brassHi); cap.position.y = 0.4 + el.h / 2;
        g.add(hub, cap); dispose.push(hub.geometry, cap.geometry);
        dyn.push(() => { g.position.copy(th.body.position); g.quaternion.copy(th.body.quaternion); });
        break;
      }
      case 'jump': {
        const [dx, dz] = el.dir;
        const g = new THREE.Group(); g.position.set(el.p[0], el.p[1], el.p[2]); g.rotation.y = Math.atan2(-dx, -dz); stageG.add(g);
        const plate = new THREE.Mesh(rbox(2.0, 0.1, 2.0, 0.04), M.brass); plate.position.y = 0.03; plate.receiveShadow = true;
        const am = ownMat(new THREE.MeshBasicMaterial({ map: arrowTex.clone(), color: new THREE.Color(3.2, 1.8, 0.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        am.map.needsUpdate = true; am.map.wrapT = THREE.RepeatWrapping;
        const ar = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), am); ar.rotation.x = -Math.PI / 2; ar.position.y = 0.1;
        g.add(plate, ar); dispose.push(plate.geometry, ar.geometry);
        anim.push((dt, t) => { am.map.offset.y = -(t * 0.8 % 1); });
        break;
      }
      case 'button': {
        const g = new THREE.Group(); g.position.set(el.p[0], el.p[1], el.p[2]); stageG.add(g);
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.1, 36), M.brass); base.position.y = 0.05; base.receiveShadow = true;
        const capM = ownMat(new THREE.MeshPhysicalMaterial({ color: 0xa3271a, roughness: 0.35, clearcoat: 1, emissive: 0xff3a1a, emissiveIntensity: 0.25 }));
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.26, 36), capM); cap.castShadow = true;
        g.add(base, cap); dispose.push(base.geometry, cap.geometry);
        anim.push((dt, t) => { const d = th.bt.depth; cap.position.y = 0.23 - d * 0.17; capM.emissiveIntensity = th.bt.pressed ? 0.15 : 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 4)); capM.color.setHex(th.bt.pressed ? 0x3f7a2a : 0xa3271a); capM.emissive.setHex(th.bt.pressed ? 0x60ff40 : 0xff3a1a); });
        break;
      }
      case 'gate': {
        const [sx, sy, sz] = el.s;
        const g = new THREE.Group(); stageG.add(g);
        const n = Math.round(sx / 0.5);
        for (let i = 0; i <= n; i++) {
          const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, sy, 8), M.darkSteel);
          bar.position.x = -sx / 2 + (sx / n) * i; bar.castShadow = true; g.add(bar); dispose.push(bar.geometry);
        }
        for (const y of [-sy / 2 + 0.1, sy / 2 - 0.1]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(sx + 0.1, 0.16, sz), M.brass); rail.position.y = y; g.add(rail); dispose.push(rail.geometry);
        }
        // 溝
        push('dark', placed(new THREE.BoxGeometry(sx + 0.3, 0.06, 0.5), [el.p[0], el.p[1] + 0.005, el.p[2]]));
        dyn.push(() => { g.position.copy(th.body.position); });
        break;
      }
      case 'mover': {
        const [sx, sy, sz] = el.s;
        const g = new THREE.Group(); stageG.add(g);
        const pm = ownMat(M.plank(sz, sx, 0));
        const pl = new THREE.Mesh(rbox(sx, sy, sz, 0.1), pm); pl.castShadow = pl.receiveShadow = true;
        const rimG = new THREE.Mesh(new THREE.BoxGeometry(sx + 0.06, 0.12, sz + 0.06), M.brass); rimG.position.y = -sy / 2 + 0.12;
        g.add(pl, rimG); dispose.push(pl.geometry, rimG.geometry);
        // 下向きの光（動く床だとわかるように）
        const am = ownMat(new THREE.MeshBasicMaterial({ map: arrowTex.clone(), color: new THREE.Color(1.6, 1.0, 0.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55 }));
        am.map.needsUpdate = true; am.map.wrapT = THREE.RepeatWrapping;
        const ar = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(sx, sz) * 0.7, Math.min(sx, sz) * 0.7), am);
        ar.rotation.x = -Math.PI / 2; ar.position.y = sy / 2 + 0.02;
        const dirV = new THREE.Vector3(el.b[0] - el.a[0], el.b[1] - el.a[1], el.b[2] - el.a[2]);
        if (el.lift) { ar.visible = false; } else ar.rotation.z = Math.atan2(-dirV.x, -dirV.z);
        g.add(ar); dispose.push(ar.geometry);
        if (el.lift) {
          // 昇降機の柱
          for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            const x = el.a[0] + ox * (sx / 2 + 0.25), z = el.a[2] + oz * (sz / 2 + 0.25);
            push('brass', placed(new THREE.CylinderGeometry(0.09, 0.09, el.b[1] - el.a[1] + 2.4, 10), [x, (el.a[1] + el.b[1]) / 2 + 0.6, z]));
          }
        }
        anim.push((dt, t) => { am.map.offset.y = -(t * 0.5 % 1); });
        dyn.push(() => { g.position.copy(th.body.position); });
        break;
      }
      case 'goal': {
        const g = new THREE.Group(); g.position.set(el.p[0], el.p[1], el.p[2]); stageG.add(g);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.13, 16, 64), M.brassHi); ring.rotation.x = Math.PI / 2; ring.position.y = 0.1; ring.castShadow = true;
        const disc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 48), M.amber); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.02;
        const sm = ownMat(new THREE.MeshBasicMaterial({ map: shaftTex, color: new THREE.Color(1.4, 0.9, 0.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 7, 32, 1, true), sm); shaft.position.y = 3.5;
        const light = new THREE.PointLight(0xffb45a, 30, 12, 2); light.position.y = 1.2;
        g.add(ring, disc, shaft, light); dispose.push(ring.geometry, disc.geometry, shaft.geometry);
        anim.push((dt, t) => {
          sm.opacity = 0.75 + 0.25 * Math.sin(t * 2.2);
          ring.rotation.z = t * 0.4;
          if (Math.random() < dt * 14) {
            const a = Math.random() * Math.PI * 2;
            FX.spawn(el.p[0] + Math.cos(a) * 0.9, el.p[1] + 0.2, el.p[2] + Math.sin(a) * 0.9, { vx: 0, vy: 1.2 + Math.random() * 1.6, vz: 0, life: 1.6, size: 0.16, col: [2.4, 1.5, 0.5], drag: 0.2 });
          }
        });
        vis_goal = g;
        break;
      }
      case 'lamp': break;
      default: buildGimmick(th, gctx);
    }
  }

  // 静的なものを材質ごとに一つにまとめる
  for (const k in statics) {
    if (!statics[k].length) continue;
    // 角丸の箱は index なし、円柱などは index ありなので揃えてから一つにする
    const list = statics[k].map(g => g.index ? g.toNonIndexed() : g);
    const geo = mergeGeometries(list);
    statics[k].forEach(g => g.dispose()); list.forEach(g => g.dispose());
    if (!geo) continue;
    const glowK = k === 'neonTrim' || k === 'neonPink' || k === 'neonCyan';
    mesh(geo, bank.get(k), k !== 'darkSteel' && !glowK, !glowK);
  }

  // ランタン
  const lampLights = [];
  for (const th of game.things) {
    if (th.type !== 'lamp') continue;
    const [x, y, z] = th.el.p;
    const g = TH.lampModel(TC.lamp.style, M, bank, glowTex, lampLights.length);
    g.position.set(x, y, z); stageG.add(g);
    const ud = g.userData;
    ud.lc = new THREE.Color(ud.col ?? TC.lamp.color);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: ud.lc.clone().multiplyScalar(1.7), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    sp.scale.setScalar(1.8); sp.position.set(ud.bx || 0, ud.bulbY, 0); g.add(sp);
    dispose.push(...ud.geos, sp.material); if (ud.ownMat) dispose.push(ud.ownMat);
    lampLights.push(g);
  }
  // 灯りは近いもの4つまで（スマホの負荷を抑える）
  const lightN = Math.min(4, lampLights.length);
  const plights = [];
  for (let i = 0; i < lightN; i++) { const l = new THREE.PointLight(TC.lamp.color, 14, 9, 2); stageG.add(l); plights.push(l); }

  // 中継の灯
  const checkVis = game.checks.map(c => {
    const g = new THREE.Group(); g.position.copy(c.p); stageG.add(g);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.6, 10), M.brass); post.position.y = 0.8; post.castShadow = true;
    const flagM = ownMat(new THREE.MeshStandardMaterial({ color: 0x4a2a14, emissive: 0xff9a40, emissiveIntensity: 0.15, roughness: 0.6, side: THREE.DoubleSide }));
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), flagM); flag.position.set(0.36, 1.35, 0);
    const bulbM = ownMat(new THREE.MeshStandardMaterial({ color: 0x1a120a, emissive: 0xff9a40, emissiveIntensity: 0.3 }));
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), bulbM); bulb.position.y = 1.68;
    const pad = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.7, 36), ownMat(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 0.7, 0.3), transparent: true, opacity: 0.35, depthWrite: false })));
    pad.rotation.x = -Math.PI / 2; pad.position.y = 0.02;
    g.add(post, flag, bulb, pad); dispose.push(post.geometry, flag.geometry, bulb.geometry, pad.geometry);
    anim.push((dt, t) => { flag.rotation.y = Math.sin(t * 2 + c.p.x) * 0.25; if (c.on) { bulbM.emissiveIntensity = 5; flagM.emissiveIntensity = 0.8; flagM.color.setHex(0xa86a2a); } });
    return g;
  });

  // ネジ
  const screwGeo = (() => {
    const head = new THREE.CylinderGeometry(0.34, 0.34, 0.14, 28).translate(0, 0.32, 0);
    const shank = new THREE.CylinderGeometry(0.11, 0.06, 0.62, 12).translate(0, -0.06, 0);
    const parts = [head, shank];
    for (let i = 0; i < 5; i++) parts.push(new THREE.TorusGeometry(0.12 - i * 0.008, 0.035, 6, 14).rotateX(Math.PI / 2 + 0.25).translate(0, 0.16 - i * 0.11, 0));
    const ng = parts.map(p => p.index ? p : p);
    const m = mergeGeometries(ng); parts.forEach(p => p.dispose()); return m;
  })();
  const slotGeo = new THREE.BoxGeometry(0.5, 0.06, 0.09).translate(0, 0.39, 0);
  dispose.push(screwGeo, slotGeo);
  const screwVis = game.items.map((it, i) => {
    const g = new THREE.Group(); g.position.copy(it.p); stageG.add(g);
    const inner = new THREE.Group(); inner.position.y = 0.75; inner.rotation.z = 0.5; g.add(inner);
    const s = new THREE.Mesh(screwGeo, M.brassHi); s.castShadow = true;
    const sl = new THREE.Mesh(slotGeo, M.slot);
    inner.add(s, sl);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1.6, 1.2, 0.5), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6 }));
    sp.scale.setScalar(1.7); sp.position.y = 0.75; g.add(sp); dispose.push(sp.material);
    const v = { g, inner, sp, t: 0, it };
    anim.push((dt, t) => {
      if (!it.got) { inner.rotation.y = t * 2 + i; inner.position.y = 0.75 + Math.sin(t * 2.4 + i) * 0.12; }
      else if (g.visible) {
        v.t += dt; const k = v.t / 0.45;
        inner.position.y += dt * 6; inner.rotation.y += dt * 20; g.scale.setScalar(Math.max(0.01, 1 + k * 0.6 - k * k * 1.6)); sp.material.opacity = 0.6 * (1 - k);
        if (k >= 1) g.visible = false;
      }
    });
    return v;
  });

  // 玉
  const ballG = new THREE.Group(); stageG.add(ballG);
  // 帯は細いトーラスをやめてテクスチャに焼き込む（細い形状と強すぎる映り込みがチカチカの元）
  let bMat = ballMaterial();
  if (TC.ball === 'hot') {
    // 熱した鋼：帯はそのまま、地が橙に光って脈打つ
    bMat = ballMaterial().clone(); bMat.emissive = new THREE.Color(1.0, 0.3, 0.05); bMat.emissiveIntensity = 1.2; dispose.push(bMat);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.2, 0.8, 0.2), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6 }));
    gl.scale.setScalar(BALL_R * 4.2); ballG.add(gl); dispose.push(gl.material);
    anim.push((dt, t) => { const k = 0.5 + 0.5 * Math.sin(t * 3.1); bMat.emissiveIntensity = 0.9 + 0.6 * k; gl.material.opacity = 0.45 + 0.25 * k; if (Math.random() < dt * 6) { const p = game.ball.position; FX.spawn(p.x + (Math.random() - .5) * 0.5, p.y + 0.2, p.z + (Math.random() - .5) * 0.5, { vx: 0, vy: 1.5, vz: 0, life: 0.6, size: 0.08, col: [3, 1.1, 0.2], drag: 0.5 }); } });
  } else if (TC.ball === 'glass') {
    // ガラスの玉：中に真鍮の芯
    bMat = qName === 'low'
      ? new THREE.MeshPhysicalMaterial({ color: 0xa8e8ff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.42, clearcoat: 1, envMapIntensity: 1.6 })
      : new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.02, metalness: 0, transmission: 1, thickness: 0.9, ior: 1.45, attenuationColor: new THREE.Color(0.62, 0.9, 1.0), attenuationDistance: 1.6, clearcoat: 1, envMapIntensity: 1.4, specularIntensity: 1 });
    dispose.push(bMat);
    const core = new THREE.Mesh(new THREE.SphereGeometry(BALL_R * 0.42, 32, 20), M.brassHi); core.castShadow = false;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(BALL_R * 0.62, 0.025, 8, 40), M.brassHi);
    ballG.add(core, ring); dispose.push(core.geometry, ring.geometry);
  }
  const ballM = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 64, 48), bMat); ballM.castShadow = true; ballM.receiveShadow = false;
  ballG.add(ballM); dispose.push(ballM.geometry);
  // 接地の柔らかい影（落ちている時の目印にもなる）

  const center = new THREE.Vector3(); bb.getCenter(center);
  const sizeV = new THREE.Vector3(); bb.getSize(sizeV);
  const radius = Math.max(sizeV.x, sizeV.z) * 0.5 + 4;
  // 遠景（盤と一緒には傾けない）
  const deco = TH.buildDeco(tn, { bb, minTop, center, radius, M, bank, renderer, q: qName, seed: idx + 1, glowTex });
  scene.add(deco.group);
  vis = { dispose, dyn, anim, ballG, screwVis, checkVis, lampLights, plights, center, radius, minTop, goalG: vis_goal, deco };
  vis_goal = null;
  FX.clear();
  updateHudStatic();
}
let vis_domMats = null, vis_goal = null;

function disposeStage() {
  if (!vis) return;
  for (const o of [...stageG.children]) if (o !== FX.pts) stageG.remove(o);
  for (const d of vis.dispose) d.dispose && d.dispose();
  if (vis.deco) { scene.remove(vis.deco.group); for (const d of vis.deco.dispose) d.dispose && d.dispose(); }
  vis = null;
}

function syncVisuals(dt, t) {
  for (const f of vis.dyn) f();
  for (const f of vis.anim) f(dt, t);
  vis.ballG.position.copy(game.ball.position);
  vis.ballG.quaternion.copy(game.ball.quaternion);
  // 近いランタンに灯りを付ける
  const bp = game.ball.position;
  // 灯りの付け替えはパッと切り替えず、ふわっと消してから付け直す（点滅防止）
  const want = vis.lampLights.map(g => [g, (g.position.x - bp.x) ** 2 + (g.position.z - bp.z) ** 2]).sort((a, b) => a[1] - b[1]).slice(0, vis.plights.length).map(a => a[0]);
  const used = new Set(vis.plights.map(l => l.userData.lamp).filter(Boolean));
  const fade = Math.min(1, dt * 3);
  vis.plights.forEach((l, i) => {
    const u = l.userData;
    if (u.lamp && !want.includes(u.lamp)) {
      u.k = Math.max(0, (u.k || 0) - fade);
      if (u.k <= 0) { used.delete(u.lamp); u.lamp = null; }
    }
    if (!u.lamp) { const g = want.find(x => !used.has(x)); if (g) { u.lamp = g; u.k = 0; used.add(g); } }
    else if (want.includes(u.lamp)) u.k = Math.min(1, (u.k || 0) + fade);
    const g = u.lamp;
    if (g) { l.position.set(g.position.x + (g.userData.bx || 0), g.position.y + g.userData.bulbY, g.position.z); l.color.copy(g.userData.lc); }
    l.intensity = 14 * (u.k || 0) * (0.97 + 0.03 * Math.sin(t * 1.7 + i * 2));
  });
}


// 影カメラのテクセルスナップ
const _lRot = new THREE.Matrix4(), _lInv = new THREE.Matrix4();
function setLightDir(off) {
  _lRot.lookAt(new THREE.Vector3(...off), new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0));
  _lInv.copy(_lRot).transpose();
}
setLightDir([9, 22, 7]);
const _sv = new THREE.Vector3();
function snapShadow(src, out) {
  const texel = (key.shadow.camera.right - key.shadow.camera.left) / key.shadow.mapSize.x;
  _sv.copy(src).applyMatrix4(_lInv);
  _sv.x = Math.round(_sv.x / texel) * texel; _sv.y = Math.round(_sv.y / texel) * texel;
  out.copy(_sv.applyMatrix4(_lRot));
}

// 鋼の玉：真鍮と銅の帯をテクスチャに焼き込み、映り込みは少しだけ丸める
let _ballMat = null;
function ballMaterial() {
  if (_ballMat) return _ballMat;
  const W = 1024, H = 512;
  const band = (ctx, col, rough) => {
    const lineV = (u, w, c) => { ctx.fillStyle = c; for (const x of [u * W, u * W + W]) ctx.fillRect(x - w / 2, 0, w, H); ctx.fillRect(u * W - w / 2 - W, 0, w, H); };
    ctx.fillStyle = rough ? '#2e2e2e' : '#eef0f2'; ctx.fillRect(0, 0, W, H);
    const brass = rough ? '#5a5a5a' : '#d9a548', copper = rough ? '#4a4a4a' : '#c8744a', dark = rough ? '#8a8a8a' : '#3a2a18';
    // 子午線（真鍮）
    for (const u of [0, 0.5]) { lineV(u, 26, dark); lineV(u, 20, brass); }
    // 細い銅の線
    for (const u of [0.25, 0.75]) { lineV(u, 12, dark); lineV(u, 8, copper); }
    // 赤道（真鍮・太め）
    ctx.fillStyle = dark; ctx.fillRect(0, H / 2 - 15, W, 30);
    ctx.fillStyle = brass; ctx.fillRect(0, H / 2 - 12, W, 24);
    if (!rough) { ctx.fillStyle = 'rgba(255,240,200,0.35)'; ctx.fillRect(0, H / 2 - 12, W, 4); }
  };
  const map = GFX.canvasTex(W, H, ctx => band(ctx, null, false));
  const rmap = GFX.canvasTex(W, H, ctx => band(ctx, null, true), false);
  const an = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1;
  map.anisotropy = rmap.anisotropy = Math.min(8, an);
  _ballMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map, metalness: 1, roughness: 1, roughnessMap: rmap, envMapIntensity: 1.0 });
  return _ballMat;
}

// ---------- 入力 ----------
const input = { ix: 0, iz: 0, tx: 0, tz: 0, raw: null, base: null, gotEvent: false, keys: new Set(), drag: null, enabled: false };
const SENS = { soft: 26, mid: 20, hard: 14 };
function orient() {
  const a = (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 0);
  return ((a % 360) + 360) % 360;
}
function mapOrientation(e) {
  const b = e.beta || 0, g = e.gamma || 0, a = orient();
  if (a === 90) return [b, -g];
  if (a === 270) return [-b, g];
  if (a === 180) return [-g, -b];
  return [g, b];
}
function onOrient(e) {
  if (e.beta == null && e.gamma == null) return;
  input.gotEvent = true;
  input.raw = mapOrientation(e);
  if (!input.base) input.base = input.raw.slice();
}
let orientOn = false;
async function enableTilt(fromGesture) {
  if (orientOn) return true;
  try {
    const DOE = window.DeviceOrientationEvent;
    if (!DOE) return false;
    if (typeof DOE.requestPermission === 'function') {
      if (!fromGesture) return false;
      const r = await DOE.requestPermission();
      if (r !== 'granted') return false;
    }
    window.addEventListener('deviceorientation', onOrient);
    orientOn = true;
    return true;
  } catch (e) { return false; }
}
function checkTiltAlive() {
  // 少し待ってもセンサーの値が来なければ、指操作に切り替える
  setTimeout(() => {
    if (save.set.control === 'tilt' && !input.gotEvent) {
      save.set.control = 'touch'; tiltFailed = true; persist(); refreshSettings(); updateControlUI();
      toast('この画面では傾きセンサーが届かへんかった。指でドラッグして操作してな', 4200);
    }
  }, 1600);
}
let tiltFailed = false;
function calibrate() { if (input.raw) input.base = input.raw.slice(); toast('いまの持ち方を水平にしたで', 1500); }

window.addEventListener('keydown', e => {
  const k = e.key;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(k)) e.preventDefault();
  input.keys.add(k.length === 1 ? k.toLowerCase() : k);
  if (state === 'play' || state === 'intro') {
    if (k === 'Escape' || k === 'p' || k === 'P') pause();
    else if (k === 'r' || k === 'R') restart();
    else if (k === 'c' || k === 'C') calibrate();
  } else if (state === 'pause' && (k === 'Escape' || k === 'p')) resume();
  else if (state === 'result' && (k === 'Enter' || k === ' ')) $('bNext').click();
});
window.addEventListener('keyup', e => { const k = e.key; input.keys.delete(k.length === 1 ? k.toLowerCase() : k); });
window.addEventListener('blur', () => input.keys.clear());

const joy = $('joy'), knob = $('knob');
canvas.addEventListener('pointerdown', e => {
  sound.init();
  if (!(state === 'play' || state === 'intro')) return;
  input.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
  canvas.setPointerCapture(e.pointerId);
  joy.style.display = 'block'; joy.style.left = e.clientX + 'px'; joy.style.top = e.clientY + 'px'; knob.style.transform = '';
});
canvas.addEventListener('pointermove', e => {
  const d = input.drag; if (!d || d.id !== e.pointerId) return;
  d.dx = e.clientX - d.x; d.dy = e.clientY - d.y;
  const R = 60, L = Math.hypot(d.dx, d.dy), k = L > R ? R / L : 1;
  knob.style.transform = `translate(${d.dx * k}px,${d.dy * k}px)`;
});
const endDrag = e => { const d = input.drag; if (!d || d.id !== e.pointerId) return; input.drag = null; joy.style.display = 'none'; };
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

function readInput(dt) {
  let tx = 0, tz = 0;
  const K = input.keys;
  const kx = (K.has('ArrowRight') || K.has('d') ? 1 : 0) - (K.has('ArrowLeft') || K.has('a') ? 1 : 0);
  const kz = (K.has('ArrowDown') || K.has('s') ? 1 : 0) - (K.has('ArrowUp') || K.has('w') ? 1 : 0);
  if (kx || kz) { tx = kx; tz = kz; if (kx && kz) { tx *= 0.7071; tz *= 0.7071; } }
  else if (input.drag) {
    const s = SENS[save.set.sens] === 26 ? 85 : SENS[save.set.sens] === 14 ? 50 : 66;
    tx = input.drag.dx / s; tz = input.drag.dy / s;
    if (save.set.invert === '1') tz = -tz;
  } else if (save.set.control === 'tilt' && input.raw && input.base) {
    const rng = SENS[save.set.sens] || 20;
    tx = (input.raw[0] - input.base[0]) / rng;
    tz = (input.raw[1] - input.base[1]) / rng;
    if (save.set.invert === '1') tz = -tz;
    // 小さな手ぶれは無視
    const L = Math.hypot(tx, tz); if (L < 0.04) { tx = 0; tz = 0; }
  }
  const L = Math.hypot(tx, tz); if (L > 1) { tx /= L; tz /= L; }
  if (!input.enabled) { tx = 0; tz = 0; }
  const a = 1 - Math.exp(-dt * (kx || kz ? 9 : 14));
  input.ix += (tx - input.ix) * a; input.iz += (tz - input.iz) * a;
}

// ---------- 音 ----------
const sound = new Sound();
sound.sfx = save.set.sfx === '1'; sound.music = save.set.music === '1';

// ---------- 画面 ----------
const screens = ['title', 'select', 'hud', 'intro', 'pause', 'settings', 'result'];
function show(...ids) { for (const s of screens) $(s).classList.toggle('on', ids.includes(s)); }
let state = 'title';
let toastT = 0;
function toast(msg, ms = 1800) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
const fmt = s => { const m = Math.floor(s / 60), r = s - m * 60; return `${m}:${r < 10 ? '0' : ''}${r.toFixed(1)}`; };
const RANKS = ['並', '上', '特上'];
function rankOf(time, screws, par) { if (screws === 3 && time <= par) return 2; if (screws >= 2 || time <= par * 1.5) return 1; return 0; }

function buildGrid() {
  const g = $('grid'); g.innerHTML = '';
  let lastW = null;
  STAGES.forEach((s, i) => {
    if (s.theme !== lastW) {
      lastW = s.theme;
      const h = document.createElement('div'); h.className = 'world w-' + s.theme;
      h.innerHTML = `<span>${(THEMES[s.theme] || THEMES.workshop).name}</span>`;
      g.appendChild(h);
    }
    const b = save.best[i];
    const c = document.createElement('button'); c.className = 'card w-' + s.theme;
    const dots = [0, 1, 2].map(k => `<i class="dot${b && b.screws > k ? ' on' : ''}"></i>`).join('');
    c.innerHTML = `<div class="no">其の${s.no}</div><div class="nm">${s.name}</div>
      <div class="meta"><span>${b ? '最速 ' + fmt(b.time) : '未挑戦'}</span><span class="dots">${dots}</span></div>
      ${b ? `<div class="stamp"><span class="hanko">${RANKS[b.rank]}</span></div>` : ''}`;
    c.onclick = () => { sound.init(); sound.click(); startStage(i); };
    g.appendChild(c);
  });
}

function updateHudStatic() {
  const s = STAGES[stageIdx];
  $('hStage').innerHTML = `<small>其の${s.no}</small>${s.name}`;
  document.querySelectorAll('#screws .sc').forEach(e => e.classList.remove('on', 'pop'));
}
function updateControlUI() {
  $('calib').style.display = save.set.control === 'tilt' ? '' : 'none';
  $('ctlNote').textContent = tiltFailed ? 'この画面ではセンサーが使えへん' : (save.set.control === 'tilt' ? 'スマホを傾ける' : save.set.control === 'touch' ? '画面をドラッグ' : '矢印キー/WASD');
  $('footHint').textContent = save.set.control === 'tilt' ? 'スマホを傾けて鋼の玉を転がし、光る台へ運ぼう'
    : save.set.control === 'touch' ? '画面をドラッグすると盤が傾く。光る台へ玉を運ぼう'
      : '矢印キー/WASDで盤を傾ける。R:やり直し Esc:休止 C:水平';
}

// 設定
function refreshSettings() {
  document.querySelectorAll('#settings .seg').forEach(seg => {
    const k = seg.dataset.k;
    seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === String(save.set[k])));
  });
}
document.querySelectorAll('#settings .seg').forEach(seg => {
  seg.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = seg.dataset.k, v = b.dataset.v;
    sound.init(); sound.click();
    save.set[k] = v;
    if (k === 'quality') { if (v === 'auto') autoQ = isTouch ? 'mid' : 'high'; applyQuality(); }
    if (k === 'sfx') sound.setSfx(v === '1');
    if (k === 'music') sound.setMusic(v === '1');
    if (k === 'control' && v === 'tilt') {
      tiltFailed = false;
      const ok = await enableTilt(true);
      if (!ok) { save.set.control = 'touch'; tiltFailed = true; toast('傾きセンサーが使えへんかった。指操作にしとくで', 3000); }
      else { input.gotEvent = false; checkTiltAlive(); }
    }
    persist(); refreshSettings(); updateControlUI();
  });
});
let settingsBack = null;
function openSettings(from) { settingsBack = from; refreshSettings(); updateControlUI(); $('settings').classList.add('on'); }
$('bSetClose').onclick = () => { sound.click(); $('settings').classList.remove('on'); };
$('bTitleSet').onclick = () => { sound.init(); sound.click(); openSettings('title'); };
$('bSelSet').onclick = () => { sound.click(); openSettings('select'); };
$('bPSet').onclick = () => { sound.click(); openSettings('pause'); };

$('bStart').onclick = async () => {
  sound.init(); sound.click();
  if (save.set.control === 'tilt') {
    const ok = await enableTilt(true);
    if (!ok) { save.set.control = 'touch'; tiltFailed = true; persist(); toast('傾きセンサーが使えへんかった。指でドラッグして遊んでな', 3500); }
    else { input.gotEvent = false; checkTiltAlive(); }
  }
  updateControlUI();
  goSelect();
};
$('bSelBack').onclick = () => { sound.click(); goTitle(); };
$('bPause').onclick = () => { sound.click(); pause(); };
$('calib').onclick = () => { sound.click(); calibrate(); };
$('bResume').onclick = () => { sound.click(); resume(); };
$('bPCalib').onclick = () => { sound.click(); calibrate(); resume(); };
$('bRetry').onclick = () => { sound.click(); restart(); };
$('bToSel').onclick = () => { sound.click(); goSelect(); };
$('bNext').onclick = () => { sound.click(); startStage((stageIdx + 1) % STAGES.length); };
$('bAgain').onclick = () => { sound.click(); restart(); };
$('bResSel').onclick = () => { sound.click(); goSelect(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && (state === 'play' || state === 'intro')) pause(); });

function goTitle() { state = 'title'; show('title'); input.enabled = false; }
function goSelect() {
  if (state === 'title' || state === 'result' || state === 'pause') { /* 背景の盤はそのまま */ }
  state = 'select'; buildGrid(); show('select'); input.enabled = false;
}
let introT = 0, runTime = 0, goalT = 0, fallFlash = 0, shake = 0, bladeCd = 0;
function startStage(i) {
  buildStage(i);
  runTime = 0; introT = 0; goalT = 0;
  state = 'intro'; input.enabled = false; input.ix = input.iz = 0;
  const s = STAGES[i];
  $('intro').innerHTML = `<div class="band"><div class="wn">${(THEMES[s.theme] || THEMES.workshop).name}</div><div class="no">其の${s.no}</div><div class="nm">${s.name}</div><div class="hint">${s.hint}</div></div>`;
  show('hud', 'intro');
  $('timer').textContent = fmt(0);
  snapCamera();
}
function restart() { startStage(stageIdx); }
function pause() { if (state !== 'play' && state !== 'intro') return; pausedFrom = state; state = 'pause'; show('hud', 'pause'); input.drag = null; joy.style.display = 'none'; }
let pausedFrom = 'play';
function resume() { state = pausedFrom; show('hud', ...(state === 'intro' ? ['intro'] : [])); }

function beginPlay() {
  state = 'play'; input.enabled = true;
  if (save.set.control === 'tilt' && input.raw) input.base = input.raw.slice();
  $('intro').innerHTML = '<div class="go">はじめ</div>';
  setTimeout(() => { if (state === 'play') show('hud'); }, 750);
}

function onGoal() {
  if (state === 'goal' || state === 'result') return;
  game.goalReached = true;
  state = 'goal'; goalT = 0; input.enabled = false;
  sound.goal();
  const gp = game.goal;
  FX.burst(gp.x, gp.y + 0.6, gp.z, { n: 90, speed: 7, up: 5, col: [3, 2.1, 0.8], size: 0.3, life: 1.6, grav: -5, drag: 1.2 });
  game.ball.type = CANNON.Body.KINEMATIC; game.ball.velocity.setZero(); game.ball.angularVelocity.set(0, 9, 0);
  flash(0.5);
}
function showResult() {
  state = 'result';
  const s = STAGES[stageIdx];
  const screws = game.items.filter(i => i.got).length;
  const rank = rankOf(runTime, screws, s.par);
  const b = save.best[stageIdx];
  const newTime = !b || runTime < b.time;
  save.best[stageIdx] = { time: b ? Math.min(b.time, runTime) : runTime, screws: Math.max(b ? b.screws : 0, screws), rank: Math.max(b ? b.rank : 0, rank) };
  persist();
  $('resName').textContent = `其の${s.no}　${s.name}`;
  $('rTime').innerHTML = fmt(runTime) + (newTime && b ? '<span class="new">新記録</span>' : '');
  $('rScrew').textContent = `${screws} / 3`;
  $('rFall').textContent = `${game.falls} 回`;
  $('rPar').textContent = fmt(s.par);
  const st = $('resStamp'); st.textContent = RANKS[rank]; st.classList.remove('hit');
  $('bNext').textContent = stageIdx === STAGES.length - 1 ? '其の一へ戻る' : '次の盤へ';
  show('result');
  setTimeout(() => { st.classList.add('hit'); sound.stamp(); }, 450);
}
function flash(a) { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = a; requestAnimationFrame(() => { f.style.transition = 'opacity .6s'; f.style.opacity = 0; }); }

// ---------- 物理イベント ----------
function handleEvents() {
  const ev = game.events;
  for (const e of ev) {
    switch (e.type) {
      case 'hit': sound.hit(e.v, e.metal); if (e.v > 5) { const p = game.ball.position; FX.burst(p.x, p.y - 0.3, p.z, { n: 6, speed: 3, up: 1, col: [2, 1.4, 0.7], size: 0.1, life: 0.4, grav: -10 }); } if (e.v > 8) shake = Math.max(shake, 0.12); break;
      case 'bumper': { sound.bumper(); const p = game.ball.position; FX.burst(p.x, p.y, p.z, { n: 16, speed: 5, up: 1, col: [3, 1.2, 0.5], size: 0.16, life: 0.5 }); shake = Math.max(shake, 0.15); break; }
      case 'bridge': sound.creak(); break;
      case 'thud': sound.thud(); shake = Math.max(shake, 0.35); break;
      case 'screw': {
        sound.screw();
        const n = game.items.filter(i => i.got).length;
        const el = document.querySelectorAll('#screws .sc')[n - 1];
        if (el) { el.classList.add('on', 'pop'); setTimeout(() => el.classList.remove('pop'), 300); }
        FX.burst(e.it.p.x, e.it.p.y + 0.8, e.it.p.z, { n: 28, speed: 4, up: 3, col: [3, 2.2, 0.9], size: 0.2, life: 0.8 });
        break;
      }
      case 'check': sound.check(); toast('中継の灯がともった', 1300); FX.burst(e.c.p.x, e.c.p.y + 1.7, e.c.p.z, { n: 30, speed: 3, up: 2, col: [3, 1.8, 0.6], size: 0.18, life: 0.9 }); break;
      case 'jump': { sound.jump(); const p = e.j.p; FX.burst(p.x, p.y + 0.2, p.z, { n: 24, speed: 4, up: 2, col: [2.6, 1.6, 0.6], size: 0.2, life: 0.6, spread: 1 }); break; }
      case 'button': sound.button(); toast('どこかで扉が開いた', 1500); shake = Math.max(shake, 0.1); break;
      case 'gate': if (e.close) sound.slam(); else sound.gateOpen(); break;
      case 'splash': {
        sound.splash(e.v);
        const p = e.p, n = Math.min(40, 8 + e.v * 4);
        const c = curTheme === 'crystal' ? [0.6, 1.6, 2.0] : [1.2, 1.4, 1.7];
        FX.burst(p.x, p.y, p.z, { n, speed: 2 + e.v * 0.35, up: 2.5, col: c, size: 0.18, life: 0.7, grav: -14, drag: 0.6 });
        break;
      }
      case 'blade': if (bladeCd <= 0) { bladeCd = 0.25; sound.clang(); const p = game.ball.position; FX.burst(p.x, p.y + 0.2, p.z, { n: 18, speed: 6, up: 1.5, col: [3, 2.6, 2], size: 0.1, life: 0.35, grav: -12 }); shake = Math.max(shake, 0.2); } break;
      case 'respawnThing': sound.poof(); break;
      case 'goal': onGoal(); break;
      case 'fall': sound.fall(); fallFlash = 1; camSnapT = 0.25; break;
    }
  }
  ev.length = 0;
}

// ---------- カメラ ----------
const camTarget = new THREE.Vector3(), camPos = new THREE.Vector3(), look = new THREE.Vector3();
let camSnapT = 0;
const OFF = new THREE.Vector3(0, 13.5, 10.5);
function camOffset() { const k = camera.aspect < 0.8 ? 1.18 : 1; return tmpV.copy(OFF).multiplyScalar(k); }
function snapCamera() {
  const p = game.ball.position;
  camTarget.set(p.x, p.y, p.z);
  camPos.copy(camTarget).add(camOffset());
}
const stageQ = new THREE.Quaternion(), cq = new CANNON.Quaternion(), pivot = new THREE.Vector3(), rotP = new THREE.Vector3();

// ---------- 主ループ ----------
let last = performance.now(), acc = 0, T = 0;
let fpsAcc = 0, fpsN = 0, fpsWatch = 0, downgraded = false;
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.1, (now - last) / 1000); last = now;
  T += dt;
  sound.tick();
  bladeCd -= dt;

  // 自動画質：重ければ一段下げる
  if (save.set.quality === 'auto' && state === 'play') {
    fpsWatch += dt; fpsAcc += dt; fpsN++;
    if (fpsWatch > 4 && fpsAcc > 2.5) {
      const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0;
      if (fps < 42 && autoQ !== 'low' && !downgraded) { autoQ = autoQ === 'high' ? 'mid' : 'low'; applyQuality(); downgraded = autoQ === 'low'; }
    }
  }

  readInput(dt);
  if (game) {
    {
      const playing = state === 'play';
      const tiltOn = playing;
      game.setTilt(tiltOn ? input.ix : 0, tiltOn ? input.iz : 0);
      if (state === 'intro') { introT += dt; if (introT > 2.1) beginPlay(); }
      if (playing) runTime += dt;
      if (state === 'play' || state === 'intro' || state === 'goal') {
        acc += dt; let n = 0;
        while (acc >= H && n < 14) {
          if (state === 'goal') {
            // ゴール：玉が浮き上がって回る
            const gp = game.goal, b = game.ball;
            b.position.x += (gp.x - b.position.x) * 0.04; b.position.z += (gp.z - b.position.z) * 0.04;
            b.position.y += (gp.y + 1.4 - b.position.y) * 0.03;
          }
          game.step(H); acc -= H; n++;
          handleEvents();
          if (state !== 'play' && state !== 'intro' && state !== 'goal') break;
        }
        if (n >= 14) acc = 0;
      } else acc = 0;
      if (state === 'goal') { goalT += dt; if (goalT > 1.9) showResult(); }
      if (playing) $('timer').textContent = fmt(runTime);
    }

    // 転がる音
    const b = game.ball;
    let ground = false;
    if (state === 'play') for (const c of game.world.contacts) { if (c.bi === b || c.bj === b) { ground = true; break; } }
    sound.roll(state === 'play' ? b.velocity.length() : 0, ground);

    // 盤の見た目の傾き（玉のまわりで回す）
    tiltQuat(game.tilt[0], game.tilt[1], VIS_TILT, cq);
    stageQ.set(cq.x, cq.y, cq.z, cq.w);
    const yClamp = Math.max(b.position.y, game.respawn.y - 5);
    pivot.set(b.position.x, yClamp, b.position.z);
    rotP.copy(pivot).applyQuaternion(stageQ);
    stageG.quaternion.copy(stageQ);
    stageG.position.copy(pivot).sub(rotP);

    syncVisuals(dt, T);
    FX.update(dt);

    // 水準器（泡は高い方へ）
    $('bubble').style.transform = `translate(${-input.ix * 24}px,${-input.iz * 24}px)`;

    // カメラ
    if (state === 'title' || state === 'select') {
      const c = vis.center, r = vis.radius;
      const a = T * 0.08;
      camPos.set(c.x + Math.sin(a) * r * 0.9, c.y + r * 0.75 + 4, c.z + Math.cos(a) * r * 0.9);
      camTarget.lerp(c, 1 - Math.exp(-dt * 2));
      camera.position.lerp(camPos, 1 - Math.exp(-dt * 2));
      camera.lookAt(camTarget);
    } else {
      // 玉の見かけの位置（盤ごと回っているので変換する）
      const bw = tmpV.set(b.position.x, Math.max(b.position.y, game.respawn.y - 4), b.position.z);
      bw.applyQuaternion(stageQ).add(stageG.position);
      const k = camSnapT > 0 ? 1 : 1 - Math.exp(-dt * (state === 'goal' ? 2 : 6));
      camSnapT = Math.max(0, camSnapT - dt);
      // 少し進行方向を先読み
      const lead = state === 'play' ? 0.25 : 0;
      look.set(bw.x + b.velocity.x * lead, bw.y, bw.z + b.velocity.z * lead);
      camTarget.lerp(look, k);
      const off = camOffset().clone();
      if (state === 'goal') off.applyAxisAngle(new THREE.Vector3(0, 1, 0), goalT * 0.6).multiplyScalar(0.75);
      camPos.copy(camTarget).add(off);
      camera.position.lerp(camPos, k);
      if (shake > 0) { camera.position.x += (Math.random() - .5) * shake; camera.position.y += (Math.random() - .5) * shake; shake = Math.max(0, shake - dt * 1.2); }
      camera.lookAt(camTarget.x, camTarget.y, camTarget.z - 1.2);
    }

    // 光と影は玉の近くへ
    // 影はテクセル単位にスナップして、カメラが動いても影のフチがザワつかんようにする
    snapShadow(camTarget, key.target.position);
    key.position.copy(key.target.position).add(tmpV.set(...TC.keyOff));
    rim.target.position.copy(camTarget);
    rim.position.copy(camTarget).add(tmpV.set(...TC.rimOff));
    dust.uniforms.uT.value = T; dust.uniforms.uC.value.copy(camTarget);
    rain.material.uniforms.uT.value = T; rain.material.uniforms.uC.value.copy(camTarget);
    if (vis.deco) vis.deco.update(dt, T);
    if (fallFlash > 0) { fallFlash = 0; flash(0.25); }
  }

  const pr = renderer.getPixelRatio();
  dust.uniforms.uPR.value = pr; FX.m.uniforms.uPR.value = pr;
  dome.position.copy(camera.position);
  if (finishPass) finishPass.uniforms.uT.value = T;
  if (composer) composer.render(); else renderer.render(scene, camera);
}

// ---------- 開始 ----------
applyQuality();
buildStage(0);
camera.position.set(vis.center.x, vis.center.y + 20, vis.center.z + 20);
camTarget.copy(vis.center);
updateControlUI();
refreshSettings();
show('title');
requestAnimationFrame(t => { last = t; frame(t); });
setTimeout(() => { const l = $('loading'); l.style.opacity = 0; setTimeout(() => l.remove(), 700); }, 250);
window.__jc = { get game() { return game; }, get state() { return state; }, startStage, showResult, onGoal };
// 傾きの許可が要らない端末（Android など）は先に聞いておく
if (save.set.control === 'tilt') enableTilt(false);
