// Skateur : modèle 3D procédural, physique arcade, tricks, grinds, manuals, chutes.
import * as THREE from 'three';
import { WATER } from './mapdata.js';

const G = 18, OLLIE_V = 5.3, OLLIE_BONUS = 1.5, PUSH = 2.3, MAX_PUSH = 9.5, MAX_SPEED = 19;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export const TRICKS = {
  ollie: { name: 'Ollie', pts: 100, flipZ: 0, flipY: 0 },
  kickflip: { name: 'Kickflip', pts: 300, flipZ: -1, flipY: 0 },
  heelflip: { name: 'Heelflip', pts: 300, flipZ: 1, flipY: 0 },
  shuvit: { name: 'Pop shove-it', pts: 250, flipZ: 0, flipY: 0.5 },
  treflip: { name: '360 Flip', pts: 600, flipZ: -1, flipY: 1 },
  varial: { name: 'Varial heelflip', pts: 450, flipZ: 1, flipY: -0.5 },
};

export class Player {
  constructor(scene, world, hooks) {
    this.scene = scene; this.world = world; this.hooks = hooks;
    this.pos = V(); this.vel = V(); this.heading = 0; this.speed = 0; this.normal = UP.clone();
    this.state = 'ground'; this.surface = 'hard';
    this.buildModel();
    this.combo = null; this.score = 0; this.safe = { p: V(), h: 0 }; this.safeT = 0;
  }

  // ---------- Modèle ----------
  buildModel() {
    const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
    this.rig = new THREE.Group(); this.scene.add(this.rig);
    // planche
    this.board = new THREE.Group(); this.rig.add(this.board);
    this.flip = new THREE.Group(); this.flip.position.y = 0.075; this.board.add(this.flip);
    const deckShape = new THREE.Shape(); const L = 0.41, W = 0.105;
    deckShape.moveTo(-W, -L + W); deckShape.absarc(0, -L + W, W, Math.PI, 0, false); deckShape.lineTo(W, L - W); deckShape.absarc(0, L - W, W, 0, Math.PI, false); deckShape.lineTo(-W, -L + W);
    const deckG = new THREE.ExtrudeGeometry(deckShape, { depth: 0.014, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 1 });
    deckG.rotateX(Math.PI / 2); deckG.translate(0, 0.012, 0);
    const deck = new THREE.Mesh(deckG, [std(0x1c1c1c, { roughness: 0.95 }), std(0xd8b48a)]);
    this.flip.add(deck);
    const under = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.78), std(0xffffff, { map: this.hooks.deckTex }));
    under.rotation.x = Math.PI / 2; under.position.y = -0.007; this.flip.add(under);
    const metal = std(0xa9b0b6, { metalness: 0.9, roughness: 0.35 }), wheel = std(0xf3efe2, { roughness: 0.5 });
    for (const z of [-0.29, 0.29]) {
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.035, 0.05), metal); t.position.set(0, -0.03, z); this.flip.add(t);
      for (const x of [-0.11, 0.11]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.032, 14), wheel); w.rotation.z = Math.PI / 2; w.position.set(x, -0.048, z); this.flip.add(w); }
    }
    // skateur (regard vers le côté de la planche, pied gauche devant)
    this.sk = new THREE.Group(); this.sk.rotation.y = -Math.PI / 2; this.sk.position.y = 0.1; this.rig.add(this.sk);
    const jeans = std(0x2f4570, { roughness: 0.9 }), shirt = std(0xe9e4da, { roughness: 0.9 }), skin = std(0xc58a62, { roughness: 0.6 }), shoe = std(0x202020), cap = std(0xc8372d);
    const limb = (r, m) => { const g = new THREE.CapsuleGeometry(r, 1, 4, 10); g.translate(0, 0.5, 0); const mm = new THREE.Mesh(g, m); this.sk.add(mm); return mm; };
    this.parts = {
      thighL: limb(0.075, jeans), shinL: limb(0.065, jeans), thighR: limb(0.075, jeans), shinR: limb(0.065, jeans),
      uArmL: limb(0.05, shirt), fArmL: limb(0.042, skin), uArmR: limb(0.05, shirt), fArmR: limb(0.042, skin),
    };
    this.torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.36, 4, 12), shirt); this.torso.scale.set(1, 1, 0.7); this.sk.add(this.torso);
    this.head = new THREE.Group(); this.sk.add(this.head);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skin); hd.scale.set(0.9, 1.05, 1); this.head.add(hd);
    const cp = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), cap); cp.position.y = 0.02; this.head.add(cp);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.12), cap); brim.position.set(0, 0.03, 0.1); this.head.add(brim);
    this.shoes = [new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.27), shoe), new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.27), shoe)];
    this.shoes.forEach((s) => this.sk.add(s));
    this.rig.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.pose = { crouch: 0, lean: 0, push: 0, arms: 0.3, feetUp: 0, back: 0 };
  }

  // place un membre entre deux points (repère local du skateur)
  seg(m, a, b) {
    const d = b.clone().sub(a); const L = d.length();
    m.position.copy(a); m.scale.set(1, Math.max(0.01, L), 1);
    m.quaternion.setFromUnitVectors(UP, d.normalize());
  }
  // IK deux segments : genou / coude plié vers `bend`
  ik(a, c, l1, l2, bend) {
    const d = c.clone().sub(a); let L = d.length(); L = Math.min(L, l1 + l2 - 1e-3);
    const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L); const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
    const dir = d.normalize(); const side = bend.clone().sub(dir.clone().multiplyScalar(bend.dot(dir))).normalize();
    return a.clone().add(dir.multiplyScalar(x)).add(side.multiplyScalar(h));
  }

  animate(dt, t) {
    const p = this.pose, sk = this.sk;
    const hipH = 0.92 - p.crouch * 0.33;
    const hip = V(0, hipH, -0.02 - p.crouch * 0.06);
    const feetY = 0.05 + p.feetUp;
    const fF = V(0.24, feetY, 0.02), fB = V(-0.24, feetY, 0.02);
    if (p.push > 0) { const s = Math.sin(p.push * Math.PI); fB.set(-0.15 - s * 0.45, feetY - s * 0.12, 0.12); }
    const fwd = V(0, 0, 1);
    for (const [side, foot, th, sh, shoe] of [[1, fF, 'thighL', 'shinL', 0], [-1, fB, 'thighR', 'shinR', 1]]) {
      const h = hip.clone().add(V(side * 0.1, 0, 0));
      const k = this.ik(h, foot, 0.47, 0.47, fwd);
      this.seg(this.parts[th], h, k); this.seg(this.parts[sh], k, foot);
      this.shoes[shoe].position.copy(foot).add(V(0, -0.01, 0.04)); this.shoes[shoe].rotation.y = side * 0.25 + Math.PI / 2 * 0;
    }
    // buste
    const lean = p.crouch * 0.45 + p.back;
    const chest = hip.clone().add(V(p.lean * 0.12, 0.5 * Math.cos(lean), 0.5 * Math.sin(lean)));
    this.torso.position.copy(hip.clone().lerp(chest, 0.5)); this.torso.quaternion.setFromUnitVectors(UP, chest.clone().sub(hip).normalize());
    this.head.position.copy(chest.clone().add(V(0.02, 0.2, 0.03)));
    this.head.rotation.set(-lean * 0.5, 1.15, 0);
    // bras (équilibre)
    for (const [side, ua, fa] of [[1, 'uArmL', 'fArmL'], [-1, 'uArmR', 'fArmR']]) {
      const sh = chest.clone().add(V(side * 0.2, -0.02, 0));
      const sway = Math.sin(t * 2.1 + side) * 0.05;
      const hand = sh.clone().add(V(side * (0.25 + p.arms * 0.3), -0.45 + p.arms * 0.25 + sway, 0.12 + p.lean * side * 0.1));
      const el = this.ik(sh, hand, 0.29, 0.27, V(0, -0.3, -1));
      this.seg(this.parts[ua], sh, el); this.seg(this.parts[fa], el, hand);
    }
    sk.rotation.z = 0;
  }

  // ---------- Combos ----------
  addTrick(name, pts) {
    if (!this.combo) this.combo = { pts: 0, mult: 0, list: [] };
    const c = this.combo; const last = c.list[c.list.length - 1];
    if (last && last.n === name) { last.k++; pts = Math.round(pts * 0.5); } else c.list.push({ n: name, k: 1 });
    c.pts += pts; c.mult = Math.min(12, c.mult + 1);
    this.hooks.onCombo(c);
  }
  bank() {
    if (!this.combo) return;
    const total = this.combo.pts * Math.max(1, this.combo.mult);
    this.score += total; this.hooks.onBank(total, this.combo); this.combo = null;
  }

  // ---------- États ----------
  spawn(p, h) {
    this.pos.set(...p); this.vel.set(0, 0, 0); this.speed = 0; this.heading = h; this.state = 'ground';
    this.trick = null; this.manual = false; this.combo = null; this.normal.copy(UP);
    if (this.board.parent !== this.rig) { this.rig.add(this.board); this.board.position.set(0, 0, 0); this.board.quaternion.identity(); }
    this.sk.position.set(0, 0.1, 0); this.sk.rotation.set(0, -Math.PI / 2, 0);
    this.safe.p.set(...p); this.safe.h = h;
    this.hooks.onCombo(null);
  }
  bail(reason) {
    if (this.state === 'bail') return;
    this.state = 'bail'; this.bailT = 0; this.manual = false; this.grind = null;
    if (this.combo) this.hooks.onLost(this.combo); this.combo = null; this.hooks.onCombo(null);
    this.hooks.onEvent('bail', reason);
    // la planche part toute seule
    this.board.updateWorldMatrix(true, false);
    const wp = V(), wq = new THREE.Quaternion(); this.board.getWorldPosition(wp); this.board.getWorldQuaternion(wq);
    this.scene.add(this.board); this.board.position.copy(wp); this.board.quaternion.copy(wq);
    this.boardVel = this.vel.clone().add(V((Math.random() - 0.5) * 2, 2.5, (Math.random() - 0.5) * 2));
    this.boardSpin = V(Math.random() * 8, Math.random() * 6, Math.random() * 8);
    this.bodyVel = this.vel.clone().multiplyScalar(0.6); this.bodyVel.y = Math.max(this.vel.y, 1.5);
  }

  fwd() { return V(Math.sin(this.heading), 0, Math.cos(this.heading)); }

  update(dt, inp, t) {
    const w = this.world, p = this.pose;
    this.t = t;
    if (inp.respawn) { this.spawn(this.safe.p.toArray(), this.safe.h); return; }

    if (this.state === 'bail') {
      this.bailT += dt;
      this.bodyVel.y -= G * dt; this.pos.addScaledVector(this.bodyVel, dt);
      const g = w.groundAt(this.pos.x, this.pos.y + 1, this.pos.z, 30);
      if (g && this.pos.y < g.y) { this.pos.y = g.y; this.bodyVel.multiplyScalar(0.5); this.bodyVel.y = Math.abs(this.bodyVel.y) * 0.2; }
      this.sk.rotation.x = Math.min(1.45, this.sk.rotation.x + dt * 5); this.sk.position.y = 0.1 - Math.min(0.5, this.bailT) * 0.5;
      this.boardVel.y -= G * dt; this.board.position.addScaledVector(this.boardVel, dt);
      this.board.rotation.x += this.boardSpin.x * dt; this.board.rotation.y += this.boardSpin.y * dt; this.board.rotation.z += this.boardSpin.z * dt;
      const gb = w.groundAt(this.board.position.x, this.board.position.y + 1, this.board.position.z, 30);
      if (gb && this.board.position.y < gb.y + 0.05) { this.board.position.y = gb.y + 0.05; this.boardVel.multiplyScalar(0.6); this.boardVel.y = Math.abs(this.boardVel.y) * 0.3; this.boardSpin.multiplyScalar(0.7); }
      this.placeRig(dt, true);
      if (this.bailT > 1.8) this.spawn(this.safe.p.toArray(), this.safe.h);
      return;
    }

    if (this.state === 'ground') this.ground(dt, inp);
    else if (this.state === 'air') this.air(dt, inp);
    else if (this.state === 'grind') this.grinding(dt, inp);
    if (this.state === 'bail') return;

    // banque le combo quand on roule normalement depuis un moment
    if (this.state === 'ground' && !this.manual) { this.rollT = (this.rollT || 0) + dt; if (this.rollT > 0.8 && this.combo) this.bank(); }
    else this.rollT = 0;

    // pose
    const target = this.state === 'air' ? 0.75 : this.state === 'grind' ? 0.35 : (inp.crouch ? 0.85 : 0.12 + Math.min(0.2, this.speed * 0.012));
    p.crouch += (target - p.crouch) * Math.min(1, dt * 12);
    p.lean += ((this.state === 'ground' ? inp.steer : 0) - p.lean) * Math.min(1, dt * 6);
    p.arms += ((this.state === 'grind' || this.manual ? 1 : 0.3) - p.arms) * Math.min(1, dt * 5);
    p.back += ((this.manual ? -0.25 : 0) - p.back) * Math.min(1, dt * 8);
    if (this.pushT > 0) { this.pushT -= dt; p.push = 1 - this.pushT / 0.55; } else p.push = 0;
    // flip de la planche
    if (this.trick && this.flipP < 1) {
      this.flipP = Math.min(1, this.flipP + dt / 0.42);
      const e = this.flipP; const tr = TRICKS[this.trick];
      this.flip.rotation.set(0, tr.flipY * Math.PI * 2 * e, tr.flipZ * Math.PI * 2 * e, 'YZX');
      p.feetUp = Math.sin(e * Math.PI) * 0.16;
    } else { this.flip.rotation.set(0, 0, 0); p.feetUp *= 0.8; }
    this.board.rotation.x = this.manual ? -0.2 : (this.state === 'grind' && this.grind.slide ? 0 : 0);
    this.board.rotation.y = this.state === 'grind' ? this.grind.boardYaw : 0;
    this.placeRig(dt);
    this.animate(dt, t);
  }

  placeRig(dt, bail) {
    this.rig.position.copy(this.pos);
    const yaw = new THREE.Quaternion().setFromAxisAngle(UP, this.heading);
    const tilt = new THREE.Quaternion().setFromUnitVectors(UP, this.state === 'ground' ? this.normal : UP);
    this.rig.quaternion.copy(tilt.multiply(yaw));
  }

  startPop(inp, charge) {
    const f = this.fwd();
    this.vel.copy(f).multiplyScalar(this.speed);
    this.vel.y = Math.max(this.vel.y, 0) + OLLIE_V + charge * OLLIE_BONUS;
    this.state = 'air'; this.airT = 0; this.spin = 0; this.manual = false;
    this.setTrick(inp.pop);
    this.hooks.onEvent('pop');
  }
  setTrick(name) {
    this.trick = name; this.flipP = name === 'ollie' ? 1 : 0;
    const tr = TRICKS[name]; this.addTrick(tr.name, tr.pts);
  }

  ground(dt, inp) {
    const w = this.world;
    const g = w.groundAt(this.pos.x, this.pos.y + 0.6, this.pos.z, 3);
    if (!g || g.y < this.pos.y - 0.3) { // on quitte le sol (bord, marche)
      this.vel.copy(this.fwd()).multiplyScalar(this.speed); this.vel.y = Math.min(0, this.vel.y);
      this.state = 'air'; this.airT = 0; this.spin = 0; this.trick = null; this.manual = false; return;
    }
    this.pos.y = g.y; this.normal.lerp(g.normal, Math.min(1, dt * 15)).normalize(); this.surface = g.surface;
    if (g.surface === 'water') { this.hooks.onEvent('splash'); this.bail('Plouf !'); return; }

    let f = this.fwd(); const n = this.normal;
    const fs = f.clone().sub(n.clone().multiplyScalar(f.dot(n))).normalize();
    // direction
    const rate = 2.6 - Math.min(1.3, this.speed * 0.075);
    this.heading -= inp.steer * rate * dt;
    // poussée
    this.pushCd = Math.max(0, (this.pushCd || 0) - dt);
    if (inp.push && this.pushCd === 0 && this.speed < MAX_PUSH && !this.manual && g.surface !== 'sand') {
      this.speed += PUSH * (1 - (this.speed / MAX_PUSH) * 0.55); this.pushCd = 0.55; this.pushT = 0.55; this.hooks.onEvent('push');
    }
    if (inp.brake) this.speed = Math.max(0, this.speed - 7 * dt);
    const fric = g.surface === 'sand' ? 7 : 0.18 + 0.0035 * this.speed * this.speed;
    this.speed = Math.max(0, this.speed - fric * dt - G * fs.y * dt);
    this.speed = Math.min(MAX_SPEED, this.speed);
    // escaliers : on ne descend pas des marches en roulant
    if (g.surface === 'stairs') { this.stairT = (this.stairT || 0) + dt; if (this.stairT > 0.15 && this.speed > 0.5) { this.bail('Les marches !'); return; } } else this.stairT = 0;
    // murs
    const dirH = V(Math.sin(this.heading), 0, Math.cos(this.heading));
    for (const hgt of [0.3, 1.0]) {
      const hit = w.wallHit(this.pos.clone().add(V(0, hgt, 0)), dirH, this.speed * dt + 0.4);
      if (hit) {
        const head = -hit.normal.dot(dirH);
        if (this.speed > 7.5 && head > 0.75) { this.bail('Dans le mur !'); return; }
        const nd = dirH.clone().sub(hit.normal.clone().multiplyScalar(dirH.dot(hit.normal)));
        if (nd.lengthSq() > 1e-4) { this.heading = Math.atan2(nd.x, nd.z); this.speed *= Math.max(0.2, nd.length()); } else this.speed = 0;
        this.pos.addScaledVector(hit.normal, Math.max(0, 0.4 - hit.distance));
        break;
      }
    }
    // manual
    if (inp.manual && this.speed > 1.5) {
      if (!this.manual) { this.manual = true; this.bal = (Math.random() - 0.5) * 0.2; this.addTrick('Manual', 50); }
      this.bal += (this.bal * 1.6 + (Math.random() - 0.5) * 1.2) * dt - inp.balance * 2.4 * dt;
      if (Math.abs(this.bal) > 1) { this.bail('Manual perdu'); return; }
      if (this.combo) this.combo.pts += Math.round(90 * dt * 10) / 10, this.hooks.onCombo(this.combo);
    } else this.manual = false;

    f = this.fwd(); const fs2 = f.clone().sub(n.clone().multiplyScalar(f.dot(n))).normalize();
    this.vel.copy(fs2).multiplyScalar(this.speed);
    this.pos.addScaledVector(this.vel, dt);
    // point de réapparition sûr
    this.safeT += dt;
    if (this.safeT > 0.8 && g.surface === 'hard' && this.speed > 0.5) { this.safeT = 0; this.safe.p.copy(this.pos).add(V(0, 0.05, 0)); this.safe.h = this.heading; }
    // ollie / flip
    if (inp.pop) this.startPop(inp, inp.charge || 0);
  }

  air(dt, inp) {
    const w = this.world;
    this.airT += dt;
    this.vel.y -= G * dt;
    const ds = -inp.steer * 5.2 * dt; this.heading += ds; this.spin += ds;
    if (inp.pop && (!this.trick || (this.trick === 'ollie' || this.flipP >= 1)) && this.airT > 0.08 && inp.pop !== 'ollie') this.setTrick(inp.pop);
    // murs
    const vh = V(this.vel.x, 0, this.vel.z); const sp = vh.length();
    if (sp > 0.1) {
      const hit = w.wallHit(this.pos.clone().add(V(0, 0.4, 0)), vh.clone().normalize(), sp * dt + 0.3);
      if (hit) { const vn = vh.dot(hit.normal); this.vel.x -= hit.normal.x * vn * 1.2; this.vel.z -= hit.normal.z * vn * 1.2; }
    }
    const prevY = this.pos.y;
    this.pos.addScaledVector(this.vel, dt);
    // grind ?
    if (this.vel.y < 1.5) {
      for (const r of w.railsNear(this.pos.x, this.pos.z)) {
        const ap = this.pos.clone().sub(r.a); let tt = ap.dot(r.dir) / r.len; if (tt < 0.02 || tt > 0.98) continue;
        const c = r.a.clone().addScaledVector(r.dir, tt * r.len);
        const hd = Math.hypot(c.x - this.pos.x, c.z - this.pos.z), dy = this.pos.y - c.y;
        const vhl = Math.hypot(this.vel.x, this.vel.z); if (vhl > 1 && Math.abs(this.vel.x * r.dir.x + this.vel.z * r.dir.z) < 0.4 * vhl) continue; // pas de grind perpendiculaire
        if (hd < 0.7 && dy > -0.3 && (dy < 0.35 || prevY >= c.y && this.pos.y < c.y + 0.35)) { this.startGrind(r, tt); return; }
      }
    }
    // atterrissage
    if (this.vel.y <= 0) {
      const g = w.groundAt(this.pos.x, Math.max(prevY, this.pos.y) + 0.5, this.pos.z, 60);
      if (g && this.pos.y <= g.y + 0.02) {
        this.pos.y = g.y;
        if (g.surface === 'water') { this.hooks.onEvent('splash'); this.bail('Plouf !'); return; }
        if (this.trick && this.flipP < 0.8) { this.bail('Flip pas fini'); return; }
        if (this.vel.y < -17.5) { this.bail('Trop haut !'); return; }
        const vh2 = V(this.vel.x, 0, this.vel.z); let sp2 = vh2.length();
        let d = sp2 > 0.5 ? wrap(this.heading - Math.atan2(vh2.x, vh2.z)) : 0;
        if (Math.abs(d) > 2.3) { this.heading = wrap(this.heading + Math.PI); d = wrap(d + Math.PI); }
        if (Math.abs(d) > 0.75) { this.bail('Mal réceptionné'); return; }
        // rotation en l'air
        const deg = Math.round(Math.abs(this.spin) / Math.PI) * 180;
        if (deg >= 180) this.addTrick((this.spin > 0 ? 'FS ' : 'BS ') + deg, deg * 2);
        if (sp2 > 0.5) this.heading = Math.atan2(vh2.x, vh2.z);
        this.speed = sp2 * Math.cos(d) * (g.surface === 'sand' ? 0.3 : 0.97);
        this.normal.copy(g.normal); this.state = 'ground'; this.trick = null; this.vel.y = 0; this.rollT = 0;
        this.hooks.onEvent('land', Math.min(1, -this.vel.y / 12 + 0.4));
        return;
      }
    }
    if (this.pos.y < -12) this.bail('Plouf !');
  }

  startGrind(r, tt) {
    const vh = V(this.vel.x, 0, this.vel.z);
    let along = vh.dot(r.dir); const sign = along >= 0 ? 1 : -1;
    const hd = V(Math.sin(this.heading), 0, Math.cos(this.heading));
    const ang = Math.acos(Math.min(1, Math.abs(hd.dot(V(r.dir.x, 0, r.dir.z).normalize()))));
    const slide = ang > 0.8;
    if (this.trick && this.flipP < 0.7) { this.bail('Flip pas fini'); return; }
    const name = r.kind === 'ledge' ? (slide ? 'Tailslide' : '5-0 Grind') : (slide ? 'Boardslide' : '50-50');
    this.grind = { r, t: tt, sign, speed: Math.max(3, Math.abs(along) * 0.95), slide, boardYaw: slide ? Math.PI / 2 : 0 };
    this.heading = Math.atan2(r.dir.x * sign, r.dir.z * sign);
    this.state = 'grind'; this.trick = null; this.bal = (Math.random() - 0.5) * 0.3; this.gT = 0;
    this.addTrick(name, 200);
    this.hooks.onEvent('grind', true);
  }

  grinding(dt, inp) {
    const gr = this.grind, r = gr.r;
    this.gT += dt;
    gr.speed += (-G * r.dir.y * gr.sign - 0.9) * dt;
    gr.t += (gr.sign * gr.speed * dt) / r.len;
    this.bal += (this.bal * 1.3 + (Math.random() - 0.5) * 1.4) * dt - inp.balance * 2.6 * dt;
    if (this.combo) { this.combo.pts += 150 * dt; this.hooks.onCombo(this.combo); }
    const leave = (vy) => {
      this.vel.copy(r.dir).multiplyScalar(gr.speed * gr.sign); this.vel.y += vy;
      this.state = 'air'; this.airT = 0; this.spin = 0; this.grind = null; this.trick = null; this.hooks.onEvent('grind', false);
    };
    if (Math.abs(this.bal) > 1) { this.hooks.onEvent('grind', false); this.bail('Grind raté'); return; }
    if (gr.t <= 0 || gr.t >= 1 || gr.speed < 0.6) { this.pos.copy(r.a).addScaledVector(r.dir, Math.min(1, Math.max(0, gr.t)) * r.len); leave(0.8); return; }
    this.pos.copy(r.a).addScaledVector(r.dir, gr.t * r.len);
    if (inp.pop) { this.speed = gr.speed; leave(OLLIE_V * 0.95); this.setTrick(inp.pop); this.hooks.onEvent('pop'); }
  }
}
