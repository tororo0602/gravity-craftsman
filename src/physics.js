// 重力職人 物理（cannon-es）。描画に依存しないので node でもテストできる。
import * as CANNON from 'cannon-es';

export const G = 25;
export const TILT_MAX = 22 * Math.PI / 180;
export const BALL_R = 0.45;
const V = (x = 0, y = 0, z = 0) => new CANNON.Vec3(x, y, z);
const AX = { x: V(1, 0, 0), y: V(0, 1, 0), z: V(0, 0, 1) };

export function tiltQuat(ix, iz, scale = 1, out = new CANNON.Quaternion()) {
  out.setFromEuler(iz * TILT_MAX * scale, 0, -ix * TILT_MAX * scale, 'XYZ');
  return out;
}

function quatFromEl(rot) {
  const q = new CANNON.Quaternion();
  if (rot) q.setFromEuler(rot[0], rot[1], rot[2], 'XYZ');
  return q;
}

// ランプ（坂）の姿勢を求める。描画側でも使う。
export function rampPose(el) {
  const [x1, y1, z1] = el.a, [x2, y2, z2] = el.b;
  const dx = x2 - x1, dz = z2 - z1, dy = y2 - y1;
  const lh = Math.hypot(dx, dz);
  const len = Math.hypot(lh, dy) + 0.5;
  const qYaw = new CANNON.Quaternion().setFromAxisAngle(AX.y, Math.atan2(-dz, dx));
  const qPitch = new CANNON.Quaternion().setFromAxisAngle(AX.z, Math.atan2(dy, lh));
  const q = qYaw.mult(qPitch);
  const up = q.vmult(V(0, 1, 0));
  const c = V((x1 + x2) / 2 - up.x * 0.5, (y1 + y2) / 2 - up.y * 0.5, (z1 + z2) / 2 - up.z * 0.5);
  return { c, q, size: [len, 1, el.w] };
}

export function createGame(def) {
  const world = new CANNON.World();
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.solver.iterations = 14;
  world.allowSleep = false;
  world.gravity.set(0, -G, 0);

  const mats = { ball: new CANNON.Material('ball'), ground: new CANNON.Material('ground'), metal: new CANNON.Material('metal'),
    ice: new CANNON.Material('ice'), slide: new CANNON.Material('slide'), marble: new CANNON.Material('marble') };
  const cm = (a, b, friction, restitution) => world.addContactMaterial(new CANNON.ContactMaterial(a, b, { friction, restitution }));
  cm(mats.ball, mats.ground, 0.5, 0.12);
  cm(mats.ball, mats.metal, 0.3, 0.42);
  cm(mats.ground, mats.ground, 0.55, 0.05);
  cm(mats.ground, mats.metal, 0.4, 0.1);
  cm(mats.metal, mats.metal, 0.3, 0.2);
  cm(mats.ball, mats.ice, 0.015, 0.05);
  cm(mats.slide, mats.ground, 0.0, 0.0);
  cm(mats.slide, mats.metal, 0.0, 0.05);
  cm(mats.slide, mats.ice, 0.0, 0.0);
  cm(mats.slide, mats.ball, 0.2, 0.15);
  cm(mats.slide, mats.slide, 0.1, 0.05);
  cm(mats.marble, mats.ground, 0.25, 0.3);
  cm(mats.marble, mats.metal, 0.1, 0.45);
  cm(mats.marble, mats.ball, 0.05, 0.5);
  cm(mats.marble, mats.marble, 0.05, 0.45);
  cm(mats.marble, mats.ice, 0.02, 0.3);
  cm(mats.marble, mats.slide, 0.1, 0.3);
  const matOf = m => (m === 'brass' || m === 'steel' || m === 'enamel' || m === 'iron') ? mats.metal : m === 'ice' ? mats.ice : mats.ground;

  const events = [];
  const things = [];
  const items = [];   // screws
  const checks = [];
  const jumps = [];
  const buttons = [];
  const gimmicks = [];
  const movables = [];  // 傾きで動く物（落ちたら元の場所へ戻す）
  const zones = [];     // 水・磁石・ベルトなどの領域
  let start = V(0, 0, 0), goal = null, minTop = Infinity;
  const gh = V();       // 重力の水平成分（盤の座標）
  const inRect = (r, p, y, below = 0.6, above = 2.2) => p.x > Math.min(r[0], r[2]) && p.x < Math.max(r[0], r[2]) && p.z > Math.min(r[1], r[3]) && p.z < Math.max(r[1], r[3]) && p.y > y - below && p.y < y + above;
  const addMovable = (body, kind, opt = {}) => {
    const mv = { body, kind, spawn: body.position.clone(), spawnQ: body.quaternion.clone(), buoy: opt.buoy ?? 0.3, mass: body.mass, ...opt };
    movables.push(mv); return mv;
  };

  const addStatic = (shape, pos, q, m, extra = {}) => {
    const b = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC, material: matOf(m) });
    b.addShape(shape); b.position.copy(pos); if (q) b.quaternion.copy(q);
    Object.assign(b, { userData: extra });
    world.addBody(b); return b;
  };

  for (const el of def.els) {
    switch (el.t) {
      case 'start': start = V(...el.p); break;
      case 'goal': goal = V(...el.p); things.push({ type: 'goal', el }); break;
      case 'screw': items.push({ el, p: V(...el.p), got: false }); break;
      case 'check': checks.push({ el, p: V(...el.p), on: false }); break;
      case 'lamp': things.push({ type: 'lamp', el }); break;
      case 'box': {
        const q = quatFromEl(el.rot);
        const body = addStatic(new CANNON.Box(V(el.s[0] / 2, el.s[1] / 2, el.s[2] / 2)), V(...el.p), q, el.m);
        things.push({ type: 'static', el, body });
        if (el.floor) minTop = Math.min(minTop, el.p[1] + el.s[1] / 2);
        break;
      }
      case 'ramp': {
        const r = rampPose(el);
        const body = addStatic(new CANNON.Box(V(r.size[0] / 2, 0.5, r.size[2] / 2)), r.c, r.q, el.m);
        things.push({ type: 'ramp', el, body, pose: r });
        minTop = Math.min(minTop, el.a[1], el.b[1]);
        break;
      }
      case 'disc': {
        const body = addStatic(new CANNON.Cylinder(el.r, el.r, 1, 40), V(el.p[0], el.p[1] - 0.5, el.p[2]), null, el.m);
        things.push({ type: 'disc', el, body });
        minTop = Math.min(minTop, el.p[1]);
        break;
      }
      case 'bumper': {
        const body = addStatic(new CANNON.Cylinder(el.r, el.r, 1, 20), V(el.p[0], el.p[1] + 0.5, el.p[2]), null, 'steel', { bumper: true });
        const th = { type: 'bumper', el, body, flash: 0 };
        body.userData.thing = th;
        things.push(th);
        break;
      }
      case 'seesaw': {
        // p = [x, 隣の床の高さ, z]。端は床と同じ高さで受け台に乗る
        const alongZ = el.axis === 'x';
        const half = alongZ ? V(el.w / 2, 0.15, el.len / 2) : V(el.len / 2, 0.15, el.w / 2);
        const axis = AX[el.axis];
        const base = el.p[1], py = base + 0.4;
        const pv = V(el.p[0], py, el.p[2]);
        const anchor = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC });
        anchor.position.copy(pv); world.addBody(anchor);
        const plank = new CANNON.Body({ mass: 2.2, material: mats.ground, angularDamping: 0.35, linearDamping: 0.05 });
        plank.addShape(new CANNON.Box(half));
        plank.position.copy(pv);
        const a0 = Math.asin((py - base + 0.15) / (el.len / 2));
        plank.quaternion.setFromAxisAngle(axis, a0);
        world.addBody(plank);
        world.addConstraint(new CANNON.HingeConstraint(anchor, plank, { pivotA: V(), axisA: axis, pivotB: V(), axisB: axis }));
        // 受け台
        for (const sg of [-1, 1]) {
          const off = (el.len / 2 - 0.5) * sg;
          const lp = alongZ ? V(pv.x, base - 0.6, pv.z + off) : V(pv.x + off, base - 0.6, pv.z);
          const ls = alongZ ? [el.w + 0.4, 0.6, 1.0] : [1.0, 0.6, el.w + 0.4];
          const lb = addStatic(new CANNON.Box(V(ls[0] / 2, ls[1] / 2, ls[2] / 2)), lp, null, 'brass');
          things.push({ type: 'static', el: { t: 'box', p: [lp.x, lp.y, lp.z], s: ls, m: 'brass' }, body: lb });
        }
        things.push({ type: 'seesaw', el, body: plank, half, pivot: pv });
        // 手前側に重りが入っている扱い。何も乗っていなければ手前が下がる
        const bias = axis.scale(2.2 * G * 0.6);
        gimmicks.push({ pre() { plank.torque.vadd(bias, plank.torque); } });
        break;
      }
      case 'pendulum': {
        const axis = AX[el.axis];
        const anchor = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC });
        anchor.position.set(...el.p); world.addBody(anchor);
        const m = 6;
        const bob = new CANNON.Body({ mass: m, material: mats.metal, linearDamping: 0, angularDamping: 0 });
        bob.addShape(new CANNON.Sphere(el.r));
        const Om = Math.sqrt(G / el.len);
        const th0 = el.amp * Math.cos(el.phase), w0 = -el.amp * Om * Math.sin(el.phase);
        bob.quaternion.setFromAxisAngle(axis, th0);
        const r = bob.quaternion.vmult(V(0, -el.len, 0));
        bob.position.set(el.p[0] + r.x, el.p[1] + r.y, el.p[2] + r.z);
        bob.angularVelocity.copy(axis.scale(w0));
        bob.velocity.copy(axis.scale(w0).cross(r));
        world.addBody(bob);
        world.addConstraint(new CANNON.HingeConstraint(anchor, bob, { pivotA: V(), axisA: axis, pivotB: V(0, el.len, 0), axisB: axis }));
        const pivot = V(...el.p);
        const th = { type: 'pendulum', el, body: bob };
        things.push(th);
        const tmp = V(), tmp2 = V();
        gimmicks.push({
          pre(h) {
            // エネルギーを目標振幅に保つ（ポンプ）
            bob.position.vsub(pivot, tmp);
            const g = world.gravity;
            const E = 0.5 * m * bob.velocity.lengthSquared() - m * g.dot(tmp);
            const Et = -m * G * el.len * Math.cos(el.amp);
            const sp = bob.velocity.length();
            if (E < Et - 2) {
              if (sp > 0.3) { tmp2.copy(bob.velocity); tmp2.scale(m * 6 / sp, tmp2); bob.applyForce(tmp2); }
              else { tmp2.copy(axis.cross(tmp)); tmp2.normalize(); tmp2.scale(m * 6, tmp2); bob.applyForce(tmp2); }
            } else if (E > Et + 40 && sp > 0.3) {
              tmp2.copy(bob.velocity); tmp2.scale(-m * 4 / sp, tmp2); bob.applyForce(tmp2);
            }
          },
        });
        break;
      }
      case 'dominoes': {
        const [w, hgt, t] = el.size;
        const alongZ = el.dir[0] === 0;
        const half = alongZ ? V(w / 2, hgt / 2, t / 2) : V(t / 2, hgt / 2, w / 2);
        for (let i = 0; i < el.n; i++) {
          const b = new CANNON.Body({ mass: 0.6, material: mats.ground, angularDamping: 0.05 });
          b.addShape(new CANNON.Box(half));
          b.position.set(el.p[0] + el.dir[0] * el.step * i, el.p[1] + hgt / 2 + 0.002, el.p[2] + el.dir[1] * el.step * i);
          world.addBody(b);
          things.push({ type: 'domino', el, body: b, half, i });
        }
        break;
      }
      case 'bridge': {
        // 立っている大扉。何かが当たるか玉が近づくと倒れて橋になる。
        const half = V(el.w / 2, el.len / 2, 0.15);
        const sgn = el.dir === '-z' ? -1 : 1;
        const plank = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: mats.ground, angularDamping: 0.1 });
        plank.addShape(new CANNON.Box(half));
        plank.position.set(el.p[0], el.p[1] - 0.3 + el.len / 2 + 0.001, el.p[2] - sgn * 0.15);
        world.addBody(plank);
        const anchor = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC });
        anchor.position.set(el.p[0], el.p[1] - 0.3, el.p[2]); world.addBody(anchor);
        world.addConstraint(new CANNON.HingeConstraint(anchor, plank, { pivotA: V(), axisA: AX.x, pivotB: V(0, -el.len / 2 - 0.001, sgn * 0.15), axisB: AX.x }));
        const th = { type: 'bridge', el, body: plank, half, state: 'up' };
        things.push(th);
        const release = () => {
          if (th.state !== 'up') return;
          th.state = 'falling';
          plank.type = CANNON.Body.DYNAMIC; plank.mass = 3; plank.updateMassProperties();
          plank.velocity.setZero(); plank.angularVelocity.setZero();
          events.push({ type: 'bridge' });
        };
        plank.addEventListener('collide', e => { if (e.body.type === CANNON.Body.DYNAMIC) release(); });
        const up = V(), f = V(), rp = V();
        gimmicks.push({
          pre(h, t, ball) {
            if (th.state === 'up') {
              const dx = ball.position.x - el.p[0], dz = ball.position.z - el.p[2];
              if (Math.abs(dx) < el.w / 2 + 0.6 && Math.abs(dz) < 1.4 && Math.abs(ball.position.y - el.p[1]) < 2) release();
              return;
            }
            plank.quaternion.vmult(V(0, 1, 0), up);
            const fallen = up.z * sgn; // 1 = 倒れきった
            if (th.state === 'falling') {
              if (fallen < 0.75) {
                plank.quaternion.vmult(V(0, el.len / 2, 0), rp);
                f.set(0, 0, sgn * 22); plank.applyForce(f, rp);
              }
              if (fallen > 0.97) { th.state = 'down'; events.push({ type: 'thud', v: 6 }); }
            }
          },
        });
        break;
      }
      case 'spinner': {
        const body = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: mats.metal });
        for (let i = 0; i < el.arms; i++) {
          const q = new CANNON.Quaternion().setFromAxisAngle(AX.y, Math.PI * i / el.arms);
          body.addShape(new CANNON.Box(V(el.len / 2, el.h / 2, el.w / 2)), V(), q);
        }
        body.addShape(new CANNON.Cylinder(0.9, 0.9, el.h + 0.4, 20), V(0, 0.2, 0));
        body.position.set(el.p[0], el.p[1] + el.h / 2 + 0.03, el.p[2]);
        body.angularVelocity.set(0, el.omega, 0);
        world.addBody(body);
        things.push({ type: 'spinner', el, body });
        break;
      }
      case 'jump': jumps.push({ el, p: V(...el.p), cd: 0 }); things.push({ type: 'jump', el }); break;
      case 'button': {
        const bt = { el, p: V(...el.p), pressed: false, depth: 0 };
        buttons.push(bt); things.push({ type: 'button', el, bt });
        break;
      }
      case 'gate': {
        const body = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: mats.metal });
        body.addShape(new CANNON.Box(V(el.s[0] / 2, el.s[1] / 2, el.s[2] / 2)));
        body.position.set(el.p[0], el.p[1] + el.s[1] / 2, el.p[2]);
        world.addBody(body);
        const th = { type: 'gate', el, body, open: false };
        things.push(th);
        const y0 = body.position.y, yEnd = y0 - el.s[1] - 0.1;
        gimmicks.push({
          id: el.id,
          pre(h) {
            if (th.open && body.position.y > yEnd) body.velocity.set(0, -1.6, 0);
            else { body.velocity.set(0, 0, 0); if (th.open) body.position.y = yEnd; }
          },
          trigger() { if (!th.open) { th.open = true; events.push({ type: 'gate' }); } },
        });
        break;
      }
      case 'water': {
        // 傾けた方へ水が寄る池。水面は重力に垂直になろうとして、遅れて揺れる（スロッシング）
        const r = el.r, cx = (r[0] + r[2]) / 2, cz = (r[1] + r[3]) / 2;
        const th = { type: 'water', el, s: [0, 0], sv: [0, 0], cx, cz, y: el.y, depth: el.depth ?? 0.7, inside: false };
        things.push(th);
        const flow = V(...(el.flow ? [el.flow[0], 0, el.flow[1]] : [0, 0, 0]));
        const f = V();
        zones.push({
          th,
          pre(h) {
            const gy = Math.max(1, -world.gravity.y);
            const k = el.slosh ?? 0.65;
            for (let i = 0; i < 2; i++) {
              const tgt = (i === 0 ? world.gravity.x : world.gravity.z) / gy * k;
              const a = 16 * (tgt - th.s[i]) - 1.6 * th.sv[i];
              th.sv[i] += a * h; th.s[i] += th.sv[i] * h;
            }
          },
          level(x, z) { return th.y + th.depth + th.s[0] * (x - cx) + th.s[1] * (z - cz); },
          apply(body, R, buoy, isBall) {
            const p = body.position;
            if (!inRect(r, p, th.y, 1.5, 3)) return 0;
            const lv = this.level(p.x, p.z);
            const sub = Math.max(0, Math.min(1, (lv - (p.y - R)) / (2 * R)));
            if (sub <= 0) return 0;
            const m = body.mass, v = body.velocity;
            // 浮力・抵抗・水が寄る勢い・流れ
            f.set(
              m * (sub * (gh.x * 1.3 + flow.x * 3 + th.sv[0] * 9 * (el.push ?? 1)) - v.x * 2.4 * sub),
              m * (sub * buoy * G * 0.9 - v.y * 2.0 * sub),
              m * (sub * (gh.z * 1.3 + flow.z * 3 + th.sv[1] * 9 * (el.push ?? 1)) - v.z * 2.4 * sub));
            body.applyForce(f);
            return sub;
          },
        });
        break;
      }
      case 'magnet': {
        // 磁石の床：傾けた向きとは逆（rev）や横（rot）に引っ張られる
        const th = { type: 'magnet', el, pull: [0, 0], on: 0 };
        things.push(th);
        const f = V();
        zones.push({
          th,
          apply(body, R, buoy, isBall) {
            if (!isBall) return 0;
            if (!inRect(el.r, body.position, el.y, 0.3, R + 0.6)) { th.on = 0; return 0; }
            const k = el.k ?? 1.25, m = body.mass;
            let px, pz;
            if (el.mode === 'rot') { px = -gh.z; pz = gh.x; } else { px = -gh.x; pz = -gh.z; }
            th.pull[0] = px; th.pull[1] = pz; th.on = 1;
            // 重力の水平分を打ち消して、その分を別向きに
            f.set(m * (px * k - gh.x), 0, m * (pz * k - gh.z));
            body.applyForce(f);
            return 1;
          },
          pre() { if (el.mode === 'rot') { th.pull[0] = -gh.z; th.pull[1] = gh.x; } else { th.pull[0] = -gh.x; th.pull[1] = -gh.z; } },
        });
        break;
      }
      case 'belt': {
        const th = { type: 'belt', el };
        things.push(th);
        const [dx, dz] = el.dir, sp = el.speed ?? 3;
        const f = V();
        zones.push({
          th,
          apply(body, R) {
            if (!inRect(el.r, body.position, el.y, 0.3, R + 0.35)) return 0;
            const v = body.velocity, along = v.x * dx + v.z * dz;
            const k = Math.max(-5, Math.min(5, (sp - along) * 4)) * body.mass;
            f.set(dx * k, 0, dz * k); body.applyForce(f);
            return 1;
          },
        });
        break;
      }
      case 'block': {
        // 重い箱：回らず、決まった向きにだけ滑る
        const [sx, sy, sz] = el.s;
        const b = new CANNON.Body({ mass: el.mass ?? 6, material: mats.slide, linearDamping: 0.08 });
        b.addShape(new CANNON.Box(V(sx / 2, sy / 2, sz / 2)));
        b.position.set(el.p[0], el.p[1] + sy / 2 + 0.01, el.p[2]);
        b.angularFactor.set(0, 0, 0);
        if (el.axis === 'x') b.linearFactor.set(1, 1, 0);
        else if (el.axis === 'z') b.linearFactor.set(0, 1, 1);
        world.addBody(b);
        const th = { type: 'block', el, body: b };
        things.push(th);
        addMovable(b, 'block', { buoy: 0.25, R: sy / 2 });
        // 摩擦は自前で（cannon の静止摩擦だと重い箱が動かんため）
        const fr = V();
        gimmicks.push({
          pre(h) {
            const v = b.velocity, sp = Math.hypot(v.x, v.z);
            // 止まっている時は、ある程度傾けるまで動かない（静止摩擦）
            const ghl = Math.hypot(gh.x * b.linearFactor.x, gh.z * b.linearFactor.z);
            if (sp < 0.08 && ghl < 0.26 * G) { v.x = 0; v.z = 0; fr.set(-gh.x * b.mass, 0, -gh.z * b.mass); b.applyForce(fr); return; }
            if (sp < 1e-4) return;
            const mag = Math.min(0.07 * G * b.mass, sp * b.mass / h * 0.5);
            fr.set(-v.x / sp * mag, 0, -v.z / sp * mag); b.applyForce(fr);
          },
        });
        b.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 2 && e.body !== ball) events.push({ type: 'thud', v: Math.min(8, v) }); });
        break;
      }
      case 'barrel': {
        const b = new CANNON.Body({ mass: el.mass ?? 2.5, material: mats.ground, linearDamping: 0.05, angularDamping: 0.05 });
        const cyl = new CANNON.Cylinder(el.r, el.r, el.len, 20);
        // cannon の円柱は Y 軸向き。転がる向きに合わせて寝かせる
        const q = new CANNON.Quaternion();
        if (el.axis === 'x') q.setFromAxisAngle(AX.z, Math.PI / 2); else q.setFromAxisAngle(AX.x, Math.PI / 2);
        b.addShape(cyl, V(), q);
        b.position.set(el.p[0], el.p[1] + el.r + 0.02, el.p[2]);
        if (el.axis === 'x') { b.angularFactor.set(1, 0, 0); b.linearFactor.set(el.lock ? 0 : 1, 1, 1); }
        else { b.angularFactor.set(0, 0, 1); b.linearFactor.set(1, 1, el.lock ? 0 : 1); }
        world.addBody(b);
        const th = { type: 'barrel', el, body: b };
        things.push(th);
        addMovable(b, 'barrel', { buoy: 1.4, R: el.r });
        b.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 3) events.push({ type: 'hit', v, metal: true }); });
        break;
      }
      case 'marbles': {
        const rr = el.rad ?? 0.2, r = el.r;
        const list = [];
        for (let i = 0; i < el.n; i++) {
          const b = new CANNON.Body({ mass: el.mass ?? 0.14, material: mats.marble, linearDamping: 0.12, angularDamping: 0.1 });
          b.addShape(new CANNON.Sphere(rr));
          const cols = Math.max(1, Math.floor((Math.abs(r[2] - r[0]) - rr * 0.6) / (rr * 2.3)));
          const rows = Math.max(1, Math.floor((Math.abs(r[3] - r[1]) - rr * 0.6) / (rr * 2.3)));
          const ix = i % cols, iz = Math.floor(i / cols);
          b.position.set(Math.min(r[0], r[2]) + rr * 1.3 + ix * rr * 2.3 + (Math.floor(iz / rows) % 2) * rr * 0.5, el.y + rr + 0.02 + Math.floor(iz / rows) * rr * 2.1, Math.min(r[1], r[3]) + rr * 1.3 + (iz % rows) * rr * 2.3);
          world.addBody(b);
          list.push(b);
          addMovable(b, 'marble', { buoy: 0.45, R: rr, keep: el.keep !== false });
        }
        things.push({ type: 'marbles', el, bodies: list, rad: rr });
        break;
      }
      case 'scale': {
        // はかり：上に乗った物（玉以外）の重さが足りたら門が開く
        const th = { type: 'scale', el, load: 0, done: false };
        things.push(th);
        zones.push({
          th,
          pre() {
            let m = 0;
            for (const mv of movables) if (!mv.gone && inRect(el.r, mv.body.position, el.y, 0.2, 1.5)) m += mv.mass;
            th.load += (m - th.load) * 0.1;
            if (!th.done && m >= el.need) {
              th.done = true; events.push({ type: 'button' });
              for (const g of gimmicks) if (g.id === el.id) g.trigger();
            }
          },
        });
        break;
      }
      case 'leveldoor': {
        // 水平扉：盤をまっすぐ保つと開く。開いたら数秒で閉まる
        const body = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: mats.metal });
        body.addShape(new CANNON.Box(V(el.s[0] / 2, el.s[1] / 2, el.s[2] / 2)));
        body.position.set(el.p[0], el.p[1] + el.s[1] / 2, el.p[2]);
        world.addBody(body);
        const th = { type: 'leveldoor', el, body, hold: 0, open: 0, timer: 0 };
        things.push(th);
        const y0 = body.position.y, yEnd = y0 - el.s[1] - 0.05;
        const need = el.hold ?? 1.1, keep = el.keep ?? 3.2;
        gimmicks.push({
          pre(h) {
            const tl = Math.hypot(state.tilt[0], state.tilt[1]);
            if (th.timer > 0) {
              th.timer -= h;
              if (th.timer <= 0) { th.hold = 0; events.push({ type: 'gate', close: true }); }
            } else {
              th.hold = tl < 0.14 ? Math.min(need, th.hold + h) : Math.max(0, th.hold - h * 2.5);
              if (th.hold >= need) { th.timer = keep; events.push({ type: 'gate' }); }
            }
            th.open = th.timer > 0 ? 1 : 0;
            const target = th.open ? yEnd : y0;
            const dy = target - body.position.y;
            const vy = Math.abs(dy) < 0.02 ? 0 : Math.sign(dy) * (th.open ? 5 : 2.2);
            if (vy === 0) body.position.y = target;
            // 閉まる時に玉を挟まない：真上に玉がいたら待つ
            const bp = ball.position;
            if (!th.open && vy > 0 && Math.abs(bp.x - el.p[0]) < el.s[0] / 2 + BALL_R && Math.abs(bp.z - el.p[2]) < el.s[2] / 2 + BALL_R && bp.y < y0 + el.s[1] / 2 + 1) { body.velocity.set(0, 0, 0); th.timer = 0.3; return; }
            body.velocity.set(0, vy, 0);
          },
        });
        break;
      }
      case 'blade': {
        // 振り子の刃：傾けると振れる中心がずれる
        const axis = AX[el.axis];
        const anchor = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC });
        anchor.position.set(...el.p); world.addBody(anchor);
        const m = 5;
        const bob = new CANNON.Body({ mass: m, material: mats.metal, linearDamping: 0, angularDamping: 0 });
        const bw = el.w ?? 1.8;
        bob.addShape(el.axis === 'z' ? new CANNON.Box(V(bw / 2, 0.42, 0.07)) : new CANNON.Box(V(0.07, 0.42, bw / 2)));
        bob.quaternion.setFromAxisAngle(axis, el.amp * Math.cos(el.phase ?? 0));
        const r0 = bob.quaternion.vmult(V(0, -el.len, 0));
        bob.position.set(el.p[0] + r0.x, el.p[1] + r0.y, el.p[2] + r0.z);
        world.addBody(bob);
        world.addConstraint(new CANNON.HingeConstraint(anchor, bob, { pivotA: V(), axisA: axis, pivotB: V(0, el.len, 0), axisB: axis }));
        const th = { type: 'blade', el, body: bob, center: 0 };
        things.push(th);
        const pivot = V(...el.p), tmp = V(), tmp2 = V(), gE = V(), side = el.axis === 'z' ? V(1, 0, 0) : V(0, 0, 1);
        const gain = el.gain ?? 2.6;
        gimmicks.push({
          pre(h) {
            // 傾き方向の重力を強めにかけて、振れる中心を大きくずらす
            const gs = world.gravity.dot(side) * (gain - 1);
            gE.copy(world.gravity); gE.vadd(side.scale(gs), gE);
            tmp2.copy(side); tmp2.scale(gs * m, tmp2); bob.applyForce(tmp2);
            th.center = Math.atan2(gE.dot(side), -gE.y);
            bob.position.vsub(pivot, tmp);
            const E = 0.5 * m * bob.velocity.lengthSquared() - m * gE.dot(tmp);
            const Et = -m * gE.length() * el.len * Math.cos(el.amp);
            const sp = bob.velocity.length();
            if (E < Et - 2) {
              if (sp > 0.3) { tmp2.copy(bob.velocity); tmp2.scale(m * 7 / sp, tmp2); bob.applyForce(tmp2); }
              else { tmp2.copy(axis.cross(tmp)); tmp2.normalize(); tmp2.scale(m * 7, tmp2); bob.applyForce(tmp2); }
            } else if (E > Et + 30 && sp > 0.3) {
              tmp2.copy(bob.velocity); tmp2.scale(-m * 5 / sp, tmp2); bob.applyForce(tmp2);
            }
          },
        });
        bob.addEventListener('collide', e => { if (e.body === ball) events.push({ type: 'blade' }); });
        break;
      }
      case 'rope': {
        // 吊り橋：板を左右の縁でつないで両端を固定。傾けると横に揺れてねじれる
        const A = V(...el.a), B = V(...el.b);
        const span = Math.hypot(B.x - A.x, B.z - A.z), n = el.n ?? 10, w = el.w ?? 2.2, slack = el.slack ?? 1.025;
        const dir = V((B.x - A.x) / span, 0, (B.z - A.z) / span), perp = V(-dir.z, 0, dir.x);
        const L = span * slack, seg = L / n, gap = 0.05, len = seg - gap;
        const sag = Math.sqrt(3 * span * (L - span) / 8);
        const yaw = Math.atan2(-dir.z, dir.x);
        const planks = [];
        const yAt = u => -4 * sag * u * (1 - u);
        for (let i = 0; i < n; i++) {
          const u = (i + 0.5) / n;
          const b = new CANNON.Body({ mass: el.mass ?? 0.9, material: mats.ground, linearDamping: 0.25, angularDamping: 0.4 });
          b.addShape(new CANNON.Box(V(len / 2, 0.09, w / 2)));
          const slope = Math.atan2(yAt(u + 0.5 / n) - yAt(u - 0.5 / n), span / n);
          const qy = new CANNON.Quaternion().setFromAxisAngle(AX.y, yaw), qp = new CANNON.Quaternion().setFromAxisAngle(AX.z, slope);
          b.quaternion.copy(qy.mult(qp));
          b.position.set(A.x + dir.x * span * u, A.y - 0.09 + yAt(u), A.z + dir.z * span * u);
          world.addBody(b); planks.push(b);
        }
        const anc = p => { const a = new CANNON.Body({ mass: 0, type: CANNON.Body.STATIC }); a.position.copy(p); world.addBody(a); return a; };
        const aA = anc(V(A.x, A.y - 0.09, A.z)), aB = anc(V(B.x, B.y - 0.09, B.z));
        for (const sgn of [-1, 1]) {
          const off = perp.scale(sgn * (w / 2 - 0.05));
          const end = s => V(s * (len / 2 + gap / 2), 0, sgn * (w / 2 - 0.05));
          world.addConstraint(new CANNON.PointToPointConstraint(aA, V(off.x, 0, off.z), planks[0], end(-1), 400));
          for (let i = 0; i < n - 1; i++) world.addConstraint(new CANNON.PointToPointConstraint(planks[i], end(1), planks[i + 1], end(-1), 400));
          world.addConstraint(new CANNON.PointToPointConstraint(aB, V(off.x, 0, off.z), planks[n - 1], end(1), 400));
        }
        things.push({ type: 'rope', el, planks, len, w, A, B, perp, dir });
        minTop = Math.min(minTop, A.y - sag);
        break;
      }
      case 'mover': {
        const body = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: mats.ground });
        body.addShape(new CANNON.Box(V(el.s[0] / 2, el.s[1] / 2, el.s[2] / 2)));
        const A = V(...el.a), B = V(...el.b);
        body.position.copy(A);
        world.addBody(body);
        things.push({ type: 'mover', el, body });
        const cyc = 2 * (el.travel + el.wait);
        const at = (t, out) => {
          let u = ((t % cyc) + cyc) % cyc, k;
          if (u < el.wait) k = 0;
          else if (u < el.wait + el.travel) k = (u - el.wait) / el.travel;
          else if (u < 2 * el.wait + el.travel) k = 1;
          else k = 1 - (u - 2 * el.wait - el.travel) / el.travel;
          k = k * k * (3 - 2 * k);
          out.set(A.x + (B.x - A.x) * k, A.y + (B.y - A.y) * k, A.z + (B.z - A.z) * k);
          return out;
        };
        const nxt = V();
        gimmicks.push({
          pre(h, t) {
            at(t + h, nxt);
            body.velocity.set((nxt.x - body.position.x) / h, (nxt.y - body.position.y) / h, (nxt.z - body.position.z) / h);
          },
        });
        if (el.lift) minTop = Math.min(minTop, el.a[1] + el.s[1] / 2);
        break;
      }
    }
  }

  // 玉
  const ball = new CANNON.Body({ mass: 1, material: mats.ball, linearDamping: 0.04, angularDamping: 0.06 });
  ball.addShape(new CANNON.Sphere(BALL_R));
  world.addBody(ball);
  ball.addEventListener('collide', e => {
    const v = Math.abs(e.contact.getImpactVelocityAlongNormal());
    const ud = e.body.userData || {};
    if (ud.bumper) {
      const d = V(ball.position.x - e.body.position.x, 0, ball.position.z - e.body.position.z);
      d.normalize();
      ball.velocity.x = d.x * 11; ball.velocity.z = d.z * 11;
      ud.thing.flash = 1;
      events.push({ type: 'bumper' });
    } else if (v > 1.2) {
      events.push({ type: 'hit', v, metal: e.body.material === mats.metal });
    }
  });

  const state = {
    world, ball, things, items, checks, goal, start, def, events,
    respawn: V(), time: 0, falls: 0, goalReached: false, minY: minTop - 14,
    tilt: [0, 0],
  };

  const placeBall = p => {
    ball.position.set(p.x, p.y + BALL_R + 0.05, p.z);
    ball.velocity.setZero(); ball.angularVelocity.setZero();
    ball.quaternion.set(0, 0, 0, 1);
  };
  state.respawn.copy(start);
  placeBall(start);

  const gq = new CANNON.Quaternion(), gv = V(0, -G, 0), tmpv = V();
  state.setTilt = (ix, iz) => {
    state.tilt[0] = ix; state.tilt[1] = iz;
    tiltQuat(ix, iz, 1, gq);
    gq.conjugate(gq);
    gq.vmult(gv, world.gravity);
  };

  state.movables = movables;
  state.zones = zones;
  state.step = h => {
    const t = state.time;
    gh.set(world.gravity.x, 0, world.gravity.z);
    for (const g of gimmicks) g.pre(h, t, ball);
    for (const z of zones) if (z.pre) z.pre(h);
    // 領域の力（水・磁石・ベルト）
    let wet = 0;
    for (const z of zones) if (z.apply) {
      const s = z.apply(ball, BALL_R, 0.32, true);
      if (z.th.type === 'water') wet = Math.max(wet, s);
      for (const mv of movables) if (!mv.gone) z.apply(mv.body, mv.R, mv.buoy, false);
    }
    if (wet > 0.15 && !state.wet) { const v = ball.velocity.length(); events.push({ type: 'splash', v, p: ball.position.clone() }); }
    state.wet = wet > 0.15 ? wet : 0;
    world.step(h);
    // 落ちた物は元へ
    for (const mv of movables) {
      if (mv.gone) continue;
      if (mv.body.position.y < state.minY) {
        if (mv.keep === false) { mv.gone = true; world.removeBody(mv.body); mv.body.position.y = -999; continue; }
        mv.body.position.copy(mv.spawn); mv.body.position.y += mv.kind === 'marble' ? 2 + Math.random() * 2 : 0.3;
        if (mv.kind === 'marble') { mv.body.position.x += (Math.random() - 0.5) * 0.6; mv.body.position.z += (Math.random() - 0.5) * 0.6; }
        mv.body.quaternion.copy(mv.spawnQ); mv.body.velocity.setZero(); mv.body.angularVelocity.setZero();
        if (mv.kind !== 'marble') events.push({ type: 'respawnThing', kind: mv.kind });
      }
    }
    state.time += h;
    const bp = ball.position;
    // 速度上限
    const sp = ball.velocity.length();
    if (sp > 22) ball.velocity.scale(22 / sp, ball.velocity);
    if (state.goalReached) return;
    // ネジ
    for (const it of items) {
      if (!it.got && bp.distanceTo(it.p) < 0.95) { it.got = true; events.push({ type: 'screw', it }); }
    }
    // チェックポイント
    for (const c of checks) {
      if (!c.on && Math.hypot(bp.x - c.p.x, bp.z - c.p.z) < 3.0 && Math.abs(bp.y - c.p.y - BALL_R) < 1.2) {
        c.on = true; state.respawn.copy(c.p); events.push({ type: 'check', c });
      }
    }
    // ジャンプ台
    for (const j of jumps) {
      j.cd = Math.max(0, j.cd - h);
      if (j.cd === 0 && Math.abs(bp.x - j.p.x) < 0.95 && Math.abs(bp.z - j.p.z) < 0.95 && bp.y - j.p.y < BALL_R + 0.3 && bp.y > j.p.y) {
        const [dx, dz] = j.el.dir;
        // 進行方向の速さは最低 vh、横ぶれは少し残す
        const along = ball.velocity.x * dx + ball.velocity.z * dz;
        const vh = Math.max(j.el.vh, along);
        ball.velocity.set(dx * vh + ball.velocity.x * 0.3 * Math.abs(dz), j.el.vy, dz * vh + ball.velocity.z * 0.3 * Math.abs(dx));
        ball.angularVelocity.set(ball.velocity.z / BALL_R, 0, -ball.velocity.x / BALL_R);
        j.cd = 0.6;
        events.push({ type: 'jump', j });
      }
    }
    // スイッチ
    for (const b of buttons) {
      const on = Math.hypot(bp.x - b.p.x, bp.z - b.p.z) < 0.95 && bp.y - b.p.y < BALL_R + 0.5;
      b.depth += ((on || b.pressed ? 1 : 0) - b.depth) * Math.min(1, h * 12);
      if (on && !b.pressed) {
        b.pressed = true; events.push({ type: 'button' });
        for (const g of gimmicks) if (g.id === b.el.id) g.trigger();
      }
    }
    // ゴール
    if (goal && Math.hypot(bp.x - goal.x, bp.z - goal.z) < 1.0 && Math.abs(bp.y - goal.y - BALL_R) < 0.8) {
      state.goalReached = true; events.push({ type: 'goal' });
    }
    // 落下
    if (bp.y < state.minY) {
      state.falls++; events.push({ type: 'fall' });
      placeBall(state.respawn);
    }
  };
  state.restartBall = () => placeBall(state.respawn);
  return state;
}
