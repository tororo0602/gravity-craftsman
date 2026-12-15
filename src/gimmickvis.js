// 傾きギミックの見た目（水・磁石・ベルト・木箱・鉄樽・ビー玉・はかり・水平扉・振り子の刃・吊り橋）
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as TX from './texgen.js';

const GH = 9.37; // 盤をいっぱいに傾けた時の横向きの重力
const UP = new THREE.Vector3(0, 1, 0);

// c: { M, bank, game, stageG, dispose, dyn, anim, pushStatic, FX, glowTex, arrowTex, theme, renderer, q }
export function buildGimmick(th, c) {
  const el = th.el;
  const own = x => { c.dispose.push(x); return x; };
  const addTo = (parent, geo, mat, cast = true, recv = true) => { const m = new THREE.Mesh(own(geo), mat); m.castShadow = cast; m.receiveShadow = recv; parent.add(m); return m; };
  const add = (geo, mat, cast, recv) => addTo(c.stageG, geo, mat, cast, recv);
  const rect = r => ({ x0: Math.min(r[0], r[2]), x1: Math.max(r[0], r[2]), z0: Math.min(r[1], r[3]), z1: Math.max(r[1], r[3]) });

  switch (th.type) {
    case 'water': {
      const R = rect(el.r), W = R.x1 - R.x0, D = R.z1 - R.z0, cx = (R.x0 + R.x1) / 2, cz = (R.z0 + R.z1) / 2;
      const nx = Math.min(48, Math.ceil(W / 0.4)), nz = Math.min(48, Math.ceil(D / 0.4));
      const geo = own(new THREE.PlaneGeometry(W, D, nx, nz).rotateX(-Math.PI / 2).translate(cx, 0, cz));
      const P = geo.attributes.position, base = Float32Array.from(P.array);
      const nt = c.bank.tex('waterN', () => TX.waterNormal(c.renderer));
      const n1 = own(nt.clone()); n1.needsUpdate = true; n1.repeat.set(W / 5, D / 5);
      const deep = c.theme === 'crystal';
      const wm = own(new THREE.MeshPhysicalMaterial({
        color: deep ? 0x1f8aa0 : 0x5ab8d8, roughness: 0.03, metalness: 0, transparent: true, opacity: deep ? 0.78 : 0.7,
        normalMap: n1, normalScale: new THREE.Vector2(0.45, 0.45), envMapIntensity: 1.7, clearcoat: 1, clearcoatRoughness: 0.05,
        emissive: deep ? new THREE.Color(0.02, 0.18, 0.24) : new THREE.Color(0.02, 0.06, 0.1), depthWrite: false,
      }));
      const mesh = add(geo, wm, false, false); mesh.renderOrder = 2;
      const zone = c.game.zones.find(z => z.th === th);
      const top = el.y + (th.depth || 0.5), cap = el.y + 0.95;
      const fl = el.flow || [0, 0];
      c.anim.push((dt, t) => {
        const a = P.array;
        for (let i = 0; i < P.count; i++) {
          const x = base[i * 3], z = base[i * 3 + 2];
          let y = zone.level(x, z) + 0.035 * Math.sin(x * 1.7 + t * 2.3 + z * 0.4) * Math.cos(z * 1.3 - t * 1.9);
          a[i * 3 + 1] = Math.min(cap, Math.max(el.y - 0.3, y));
        }
        P.needsUpdate = true;
        n1.offset.x -= (fl[0] * 0.05 + th.sv[0] * 0.02) * dt; n1.offset.y += (fl[1] * 0.05 + th.sv[1] * 0.02) * dt + 0.004 * dt;
      });
      // 流れの先は滝
      if (el.flow) {
        const alongX = Math.abs(fl[0]) >= Math.abs(fl[1]);
        const sg = Math.sign(alongX ? fl[0] : fl[1]);
        const ex = alongX ? (sg > 0 ? R.x1 : R.x0) : null, ez = alongX ? null : (sg > 0 ? R.z1 : R.z0);
        const a0 = alongX ? R.z0 : R.x0, a1 = alongX ? R.z1 : R.x1;
        const rows = 14, pos = [], uv = [], idx = [];
        for (let j = 0; j <= rows; j++) {
          const u = j / rows, out = 0.15 + 1.8 * Math.sqrt(u), dy = -18 * Math.pow(u, 1.3);
          for (const s of [a0, a1]) {
            if (alongX) pos.push(ex + sg * out, top + dy, s); else pos.push(s, top + dy, ez + sg * out);
            uv.push(s === a0 ? 0 : (a1 - a0) / 3, u * 4);
          }
        }
        for (let j = 0; j < rows; j++) { const k = j * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
        const fg = own(new THREE.BufferGeometry()); fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); fg.setIndex(idx);
        const st = own(TX.streakTex());
        const fm = own(new THREE.MeshBasicMaterial({ map: st, color: deep ? new THREE.Color(0.7, 1.4, 1.6) : new THREE.Color(1.1, 1.2, 1.35), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.85 }));
        const f = add(fg, fm, false, false); f.renderOrder = 3;
        c.anim.push((dt, t) => {
          st.offset.y += dt * 1.6;
          if (Math.random() < dt * 10) {
            const s = a0 + Math.random() * (a1 - a0);
            const p = alongX ? [ex + sg * 0.4, top, s] : [s, top, ez + sg * 0.4];
            c.FX.spawn(p[0], p[1], p[2], { vx: alongX ? sg * 1.2 : 0, vy: 0.6, vz: alongX ? 0 : sg * 1.2, life: 0.9, size: 0.35, col: [0.7, 0.9, 1.1], grav: -6, drag: 0.6 });
          }
        });
      }
      break;
    }
    case 'magnet': {
      const R = rect(el.r), W = R.x1 - R.x0, D = R.z1 - R.z0, cx = (R.x0 + R.x1) / 2, cz = (R.z0 + R.z1) / 2;
      const rot = el.mode === 'rot';
      const mt = own(TX.magnetTex(c.renderer, el.mode)); mt.wrapS = mt.wrapT = THREE.RepeatWrapping; mt.repeat.set(W / 2, D / 2);
      const base = new THREE.Color(rot ? 0x1a8cff : 0xff2a7a);
      const pm = own(new THREE.MeshStandardMaterial({ map: mt, roughness: 0.32, metalness: 0.65, emissive: base, emissiveIntensity: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      const plate = add(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), pm, false, true); plate.position.set(cx, el.y + 0.012, cz);
      // 縁の光る帯
      const em = own(new THREE.MeshBasicMaterial({ color: rot ? new THREE.Color(0.3, 1.4, 2.8) : new THREE.Color(2.8, 0.4, 1.4) }));
      for (const [w, d, x, z] of [[W, 0.08, cx, R.z0 + 0.04], [W, 0.08, cx, R.z1 - 0.04], [0.08, D, R.x0 + 0.04, cz], [0.08, D, R.x1 - 0.04, cz]]) {
        add(new THREE.BoxGeometry(w, 0.03, d), em, false, false).position.set(x, el.y + 0.02, z);
      }
      // 引っぱる向きの矢印
      const at = own(c.arrowTex.clone()); at.needsUpdate = true; at.wrapT = THREE.RepeatWrapping;
      const col = rot ? new THREE.Color(0.35, 1.5, 2.6) : new THREE.Color(2.6, 0.5, 1.5);
      const am = own(new THREE.MeshBasicMaterial({ map: at, color: col.clone(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      const pts = [];
      for (let x = R.x0 + 1; x < R.x1 - 0.5; x += 2) for (let z = R.z0 + 1; z < R.z1 - 0.5; z += 2) pts.push([x, z]);
      const ag = own(new THREE.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2));
      const im = new THREE.InstancedMesh(ag, am, pts.length); im.renderOrder = 4; im.frustumCulled = false;
      c.stageG.add(im);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
      let ang = 0, mag = 0;
      c.anim.push((dt, t) => {
        const px = th.pull[0], pz = th.pull[1];
        const L = Math.hypot(px, pz);
        const k = Math.min(1, L / GH);
        mag += (k - mag) * Math.min(1, dt * 8);
        if (L > 0.3) { const a = Math.atan2(-px, -pz); let d = a - ang; d = Math.atan2(Math.sin(d), Math.cos(d)); ang += d * Math.min(1, dt * 10); }
        q.setFromAxisAngle(UP, ang);
        const sc = 0.55 + 0.45 * mag;
        pts.forEach(([x, z], i) => { m4.compose(v.set(x, el.y + 0.04, z), q, s.set(sc, 1, sc)); im.setMatrixAt(i, m4); });
        im.instanceMatrix.needsUpdate = true;
        at.offset.y = -((t * (0.4 + 1.4 * mag)) % 1);
        const on = th.on ? 1.4 : 1;
        am.color.copy(col).multiplyScalar((0.18 + 0.82 * mag) * on);
        pm.emissiveIntensity = 0.04 + 0.12 * mag * on;
      });
      break;
    }
    case 'belt': {
      const R = rect(el.r), cx = (R.x0 + R.x1) / 2, cz = (R.z0 + R.z1) / 2;
      const [dx, dz] = el.dir;
      const along = Math.abs(dx) > Math.abs(dz);
      const len = along ? R.x1 - R.x0 : R.z1 - R.z0, wid = along ? R.z1 - R.z0 : R.x1 - R.x0;
      const bt = own(c.bank.tex('belt', () => TX.beltTex(c.renderer)).map.clone()); bt.needsUpdate = true; bt.wrapS = bt.wrapT = THREE.RepeatWrapping;
      bt.repeat.set(wid / 1, len / 1);
      const bm = own(new THREE.MeshStandardMaterial({ map: bt, roughness: 0.75, metalness: 0.2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      const pl = add(new THREE.PlaneGeometry(wid, len).rotateX(-Math.PI / 2), bm, false, true);
      pl.position.set(cx, el.y + 0.014, cz); pl.rotation.y = Math.atan2(-dx, -dz);
      // 両端のローラーと、脇の黄色と黒の帯
      const hz = c.bank.get('hazard');
      for (const sgn of [-1, 1]) {
        const g = new THREE.CylinderGeometry(0.16, 0.16, wid, 14).rotateZ(Math.PI / 2);
        const m = add(g, c.M.steel, false, true);
        m.position.set(cx + (along ? sgn * len / 2 : 0), el.y + 0.0, cz + (along ? 0 : sgn * len / 2));
        if (!along) m.rotation.y = 0; else m.rotation.y = Math.PI / 2;
        const strip = add(new THREE.BoxGeometry(along ? len : 0.12, 0.05, along ? 0.12 : len), hz, false, true);
        strip.position.set(cx + (along ? 0 : sgn * (wid / 2 - 0.06)), el.y + 0.03, cz + (along ? sgn * (wid / 2 - 0.06) : 0));
      }
      const sp = el.speed ?? 3;
      c.anim.push(dt => { bt.offset.y -= sp * dt; });
      break;
    }
    case 'block': {
      const [sx, sy, sz] = el.s;
      const ct = c.bank.tex('crate', () => TX.crateTex(c.renderer));
      const cm = c.bank.tex('crateMat', () => new THREE.MeshStandardMaterial({ map: ct, roughness: 0.78 }));
      const geo = own(new RoundedBoxGeometry(sx, sy, sz, 2, 0.06));
      const m = new THREE.Mesh(geo, cm); m.castShadow = m.receiveShadow = true; c.stageG.add(m);
      c.dyn.push(() => { m.position.copy(th.body.position); });
      break;
    }
    case 'barrel': {
      const bt = c.bank.tex('barrel', () => TX.barrelTex(c.renderer));
      const side = c.bank.tex('barrelMat', () => new THREE.MeshStandardMaterial({ map: bt, metalness: 0.55, roughness: 0.55 }));
      const capM = c.bank.tex('barrelCap', () => new THREE.MeshStandardMaterial({ color: 0x2a1a12, emissive: new THREE.Color(1.6, 0.45, 0.08), emissiveIntensity: 1, roughness: 0.4, metalness: 0.3 }));
      const g = new THREE.Group(); c.stageG.add(g);
      const cyl = addTo(g, new THREE.CylinderGeometry(el.r, el.r, el.len, 36, 1), [side, capM, capM]);
      if (el.axis === 'x') cyl.rotation.z = Math.PI / 2; else cyl.rotation.x = Math.PI / 2;
      // 縁の鉄の輪
      for (const s of [-1, 1]) {
        const ring = addTo(g, new THREE.TorusGeometry(el.r * 0.98, 0.05, 8, 36), c.M.darkSteel, true, false);
        if (el.axis === 'x') { ring.rotation.y = Math.PI / 2; ring.position.x = s * (el.len / 2 - 0.02); } else ring.position.z = s * (el.len / 2 - 0.02);
      }
      c.dyn.push(() => { g.position.copy(th.body.position); g.quaternion.copy(th.body.quaternion); });
      break;
    }
    case 'marbles': {
      const mt = c.bank.tex('marbleSwirl', () => TX.canvasSwirl());
      const mm = c.bank.tex('marbleMat', () => new THREE.MeshPhysicalMaterial({ map: mt, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.5, emissive: 0x111111 }));
      const geo = own(new THREE.SphereGeometry(th.rad, 20, 14));
      const n = th.bodies.length;
      const im = new THREE.InstancedMesh(geo, mm, n); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
      const hues = [0.0, 0.08, 0.15, 0.33, 0.5, 0.58, 0.72, 0.85];
      const col = new THREE.Color();
      for (let i = 0; i < n; i++) { col.setHSL(hues[i % hues.length], 0.8, 0.58); im.setColorAt(i, col); }
      c.stageG.add(im);
      const mvs = th.bodies.map(b => c.game.movables.find(mv => mv.body === b));
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), zero = new THREE.Vector3(0, 0, 0);
      c.dyn.push(() => {
        for (let i = 0; i < n; i++) {
          const b = th.bodies[i], gone = mvs[i] && mvs[i].gone;
          m4.compose(v.set(b.position.x, b.position.y, b.position.z), q.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w), gone ? zero : one);
          im.setMatrixAt(i, m4);
        }
        im.instanceMatrix.needsUpdate = true;
      });
      break;
    }
    case 'scale': {
      const R = rect(el.r), W = R.x1 - R.x0, D = R.z1 - R.z0, cx = (R.x0 + R.x1) / 2, cz = (R.z0 + R.z1) / 2;
      const plate = add(new THREE.BoxGeometry(W - 0.1, 0.04, D - 0.1), c.M.darkSteel, false, true); plate.position.set(cx, el.y + 0.02, cz);
      for (const [w, d, x, z] of [[W, 0.14, cx, R.z0 + 0.07], [W, 0.14, cx, R.z1 - 0.07], [0.14, D, R.x0 + 0.07, cz], [0.14, D, R.x1 - 0.07, cz]]) {
        add(new THREE.BoxGeometry(w, 0.1, d), c.M.brass, false, true).position.set(x, el.y + 0.05, z);
      }
      // 目盛りの付いた秤の針
      const px = R.x1 + 0.35, pz = R.z0 + 0.4;
      const post = add(new THREE.CylinderGeometry(0.09, 0.12, 2.0, 10), c.M.brass); post.position.set(px, el.y + 1.0, pz);
      const dial = own(TX.gaugeTex());
      const dm = own(new THREE.MeshStandardMaterial({ map: dial, roughness: 0.4, emissive: 0xffffff, emissiveMap: dial, emissiveIntensity: 0.35 }));
      const face = add(new THREE.CircleGeometry(0.62, 40), dm, false, false); face.position.set(px, el.y + 2.35, pz + 0.06);
      const rim = add(new THREE.TorusGeometry(0.64, 0.06, 8, 40), c.M.brassHi, true, false); rim.position.set(px, el.y + 2.35, pz + 0.06);
      const back = add(new THREE.CylinderGeometry(0.66, 0.66, 0.1, 40).rotateX(Math.PI / 2), c.M.darkSteel); back.position.set(px, el.y + 2.35, pz);
      const nd = add(new THREE.BoxGeometry(0.05, 0.5, 0.02).translate(0, 0.22, 0), own(new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.3, 0.2) })), false, false);
      nd.position.set(px, el.y + 2.35, pz + 0.1);
      const lampM = own(new THREE.MeshStandardMaterial({ color: 0x1a0a06, emissive: 0xff3a1a, emissiveIntensity: 0.8 }));
      const lamp = add(new THREE.SphereGeometry(0.13, 14, 10), lampM, false, false); lamp.position.set(px, el.y + 3.1, pz);
      let shown = 0;
      c.anim.push((dt, t) => {
        const k = Math.min(1.1, th.load / el.need);
        shown += (k - shown) * Math.min(1, dt * 5);
        nd.rotation.z = 2.3 - shown * 4.6 / 1.1;
        if (th.done) { lampM.emissive.setHex(0x40ff60); lampM.emissiveIntensity = 3; } else lampM.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * 4);
      });
      break;
    }
    case 'leveldoor': {
      const [sx, sy, sz] = el.s;
      const g = new THREE.Group(); c.stageG.add(g);
      const dm = c.bank.tex('shutter', () => new THREE.MeshStandardMaterial({ color: 0x5a626c, metalness: 0.85, roughness: 0.38 }));
      addTo(g, new RoundedBoxGeometry(sx, sy, sz, 2, 0.05), dm);
      for (let i = 0; i < 4; i++) addTo(g, new THREE.BoxGeometry(sx + 0.02, 0.06, sz + 0.06), c.M.darkSteel, false, false).position.y = -sy / 2 + (i + 0.5) * sy / 4;
      c.dyn.push(() => { g.position.copy(th.body.position); });
      // 枠と水準器
      const top = el.p[1] + sy + 0.55;
      for (const s of [-1, 1]) {
        const p = add(new THREE.BoxGeometry(0.3, sy + 1.2, 0.5), c.M.brass); p.position.set(el.p[0] + s * (sx / 2 + 0.15), el.p[1] + (sy + 1.2) / 2 - 0.05, el.p[2]);
      }
      const beam = add(new THREE.BoxGeometry(sx + 0.6, 0.3, 0.5), c.M.darkSteel); beam.position.set(el.p[0], top, el.p[2]);
      const vial = add(new THREE.CylinderGeometry(0.13, 0.13, 2.4, 16, 1, true).rotateZ(Math.PI / 2), own(new THREE.MeshPhysicalMaterial({ color: 0x9fffb0, emissive: 0x1a8a30, emissiveIntensity: 0.6, transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1 })), false, false);
      vial.position.set(el.p[0], top + 0.35, el.p[2] + 0.1);
      const bubM = own(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 2.2, 1.6) }));
      const bub = add(new THREE.SphereGeometry(0.1, 12, 8), bubM, false, false); bub.scale.set(1.6, 0.8, 0.8);
      const marks = add(new THREE.BoxGeometry(0.03, 0.32, 0.3), c.M.brass, false, false); marks.position.set(el.p[0], top + 0.35, el.p[2] + 0.1);
      const barM = own(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 2.2, 0.6) }));
      const bar = add(new THREE.BoxGeometry(1, 0.08, 0.06).translate(0.5, 0, 0), barM, false, false);
      bar.position.set(el.p[0] - (sx - 0.4) / 2, top - 0.02, el.p[2] + 0.29);
      const need = el.hold ?? 1.1, keep = el.keep ?? 3.2;
      c.anim.push(() => {
        const tx = c.game.tilt[0], tz = c.game.tilt[1];
        bub.position.set(el.p[0] + Math.max(-1.05, Math.min(1.05, -tx * 2.2)), top + 0.35 + 0.02, el.p[2] + 0.1 + Math.max(-0.05, Math.min(0.05, -tz * 0.1)));
        const level = Math.hypot(tx, tz) < 0.14;
        bubM.color.setRGB(level ? 0.6 : 2.4, level ? 2.6 : 1.6, level ? 0.8 : 0.4);
        let k, col;
        if (th.open) { k = Math.max(0, th.timer / keep); col = [2.6, 1.6, 0.3]; } else { k = th.hold / need; col = [0.4, 2.2, 0.6]; }
        bar.scale.x = Math.max(0.001, k * (sx - 0.4));
        barM.color.setRGB(...col);
      });
      break;
    }
    case 'blade': {
      const bw = el.w ?? 1.8;
      const g = new THREE.Group(); c.stageG.add(g);
      // 三日月の刃
      const sh = new THREE.Shape();
      sh.moveTo(-bw / 2, 0.36); sh.lineTo(bw / 2, 0.36);
      sh.quadraticCurveTo(bw * 0.52, -0.2, bw * 0.18, -0.48);
      sh.quadraticCurveTo(0, -0.62, -bw * 0.18, -0.48);
      sh.quadraticCurveTo(-bw * 0.52, -0.2, -bw / 2, 0.36);
      const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.06, bevelSegments: 2, curveSegments: 18 });
      bg.translate(0, 0, -0.03);
      const blade = addTo(g, bg, c.bank.tex('bladeMat', () => new THREE.MeshPhysicalMaterial({ color: 0xd8dde4, metalness: 1, roughness: 0.16, clearcoat: 0.6 })));
      if (el.axis === 'x') blade.rotation.y = Math.PI / 2;
      const hub = addTo(g, new THREE.CylinderGeometry(0.2, 0.2, 0.3, 16).rotateX(Math.PI / 2), c.M.brass); hub.position.y = 0.4;
      if (el.axis === 'x') hub.rotation.y = Math.PI / 2;
      const rod = addTo(g, new THREE.BoxGeometry(0.12, el.len - 0.3, 0.12), c.M.darkSteel); rod.position.y = (el.len + 0.3) / 2;
      c.dyn.push(() => { g.position.copy(th.body.position); g.quaternion.copy(th.body.quaternion); });
      // 吊り下げる門
      const span = el.len * Math.sin(Math.min(1.4, el.amp + 0.6)) + bw / 2 + 0.8;
      const [px, py, pz] = el.p;
      const ax = el.axis;
      c.pushStatic('dark', new THREE.BoxGeometry(ax === 'z' ? span * 2 + 0.6 : 0.5, 0.5, ax === 'z' ? 0.5 : span * 2 + 0.6), [px, py + 0.25, pz]);
      for (const s of [-1, 1]) {
        const x = px + (ax === 'z' ? s * span : 0), z = pz + (ax === 'x' ? s * span : 0);
        c.pushStatic('darkSteel', new THREE.CylinderGeometry(0.18, 0.24, py + 40, 10), [x, py - (py + 40) / 2, z]);
        c.pushStatic('brass', new THREE.BoxGeometry(0.6, 0.15, 0.6), [x, py + 0.55, z]);
      }
      c.pushStatic('brass', new THREE.CylinderGeometry(0.3, 0.3, 0.7, 16).rotateX(ax === 'z' ? Math.PI / 2 : 0).rotateZ(ax === 'x' ? Math.PI / 2 : 0), [px, py, pz]);
      break;
    }
    case 'rope': {
      const n = th.planks.length, w = th.w, len = th.len;
      const pm = c.bank.tex('ropePlank', () => c.M.plank(2, 2));
      const geo = own(new THREE.BoxGeometry(len * 0.96, 0.17, w));
      const im = new THREE.InstancedMesh(geo, pm, n); im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
      c.stageG.add(im);
      const ropeM = c.bank.tex('ropeMat', () => new THREE.MeshStandardMaterial({ color: 0x9a7848, roughness: 0.95 }));
      const rg = own(new THREE.CylinderGeometry(0.05, 0.05, 1, 6));
      const segs = (n + 2) * 2;
      const rim = new THREE.InstancedMesh(rg, ropeM, segs); rim.castShadow = true; rim.frustumCulled = false;
      c.stageG.add(rim);
      // 両端の柱
      const A = th.A, B = th.B, pp = th.perp;
      for (const E of [A, B]) for (const s of [-1, 1]) {
        c.pushStatic('dark', new THREE.CylinderGeometry(0.12, 0.15, 1.6, 8), [E.x + pp.x * s * (w / 2 + 0.1), E.y + 0.5, E.z + pp.z * s * (w / 2 + 0.1)]);
        c.pushStatic('brass', new THREE.SphereGeometry(0.16, 10, 8), [E.x + pp.x * s * (w / 2 + 0.1), E.y + 1.32, E.z + pp.z * s * (w / 2 + 0.1)]);
      }
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
      const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), sc = new THREE.Vector3();
      const pts = [[], []];
      for (let s = 0; s < 2; s++) for (let i = 0; i < n + 3; i++) pts[s].push(new THREE.Vector3());
      const loc = new THREE.Vector3();
      c.dyn.push(() => {
        for (let i = 0; i < n; i++) {
          const p = th.planks[i];
          q.set(p.quaternion.x, p.quaternion.y, p.quaternion.z, p.quaternion.w);
          m4.compose(v.set(p.position.x, p.position.y, p.position.z), q, one);
          im.setMatrixAt(i, m4);
          for (let s = 0; s < 2; s++) {
            const sg = s ? 1 : -1;
            if (i === 0) pts[s][1].copy(loc.set(-len / 2, 0.11, sg * (w / 2 - 0.05)).applyQuaternion(q).add(v));
            pts[s][i + 2].copy(loc.set(len / 2, 0.11, sg * (w / 2 - 0.05)).applyQuaternion(q).add(v));
          }
        }
        im.instanceMatrix.needsUpdate = true;
        let k = 0;
        for (let s = 0; s < 2; s++) {
          const sg = s ? 1 : -1;
          pts[s][0].set(A.x + pp.x * sg * (w / 2 - 0.05), A.y + 0.02, A.z + pp.z * sg * (w / 2 - 0.05));
          pts[s][n + 2].set(B.x + pp.x * sg * (w / 2 - 0.05), B.y + 0.02, B.z + pp.z * sg * (w / 2 - 0.05));
          const list = pts[s]; // 錨A → 板0の手前端 → 各板の奥端 → 錨B
          for (let j = 0; j < list.length - 1 && k < segs; j++) {
            a.copy(list[j]); b.copy(list[j + 1]);
            d.subVectors(b, a); const L = d.length() || 0.001;
            q.setFromUnitVectors(UP, d.divideScalar(L));
            m4.compose(v.addVectors(a, b).multiplyScalar(0.5), q, sc.set(1, L, 1));
            rim.setMatrixAt(k++, m4);
          }
        }
        for (; k < segs; k++) { m4.makeScale(0, 0, 0); rim.setMatrixAt(k, m4); }
        rim.instanceMatrix.needsUpdate = true;
      });
      break;
    }
    default: return false;
  }
  return true;
}
