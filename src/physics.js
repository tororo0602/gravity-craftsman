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

  const mats = { ball: new CANNON.Material('ball'), ground: new CANNON.Material('ground'), metal: new CANNON.Material('metal') };
  const cm = (a, b, friction, restitution) => world.addContactMaterial(new CANNON.ContactMaterial(a, b, { friction, restitution }));
  cm(mats.ball, mats.ground, 0.5, 0.12);
  cm(mats.ball, mats.metal, 0.3, 0.42);
  cm(mats.ground, mats.ground, 0.55, 0.05);
  cm(mats.ground, mats.metal, 0.4, 0.1);
  cm(mats.metal, mats.metal, 0.3, 0.2);
  const matOf = m => (m === 'brass' || m === 'steel' || m === 'enamel') ? mats.metal : mats.ground;

  const events = [];
  const things = [];
  const items = [];   // screws
  const checks = [];
  const jumps = [];
  const buttons = [];
  const gimmicks = [];
  let start = V(0, 0, 0), goal = null, minTop = Infinity;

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

  state.step = h => {
    const t = state.time;
    for (const g of gimmicks) g.pre(h, t, ball);
    world.step(h);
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
