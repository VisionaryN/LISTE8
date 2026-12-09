// Contrôles : clavier, souris (flick), manette (stick droit = flick), tactile (joystick + glisser).
// Le « flick » : on tire vers le bas (accroupi) puis on remonte d'un coup → pop.
// Direction de la remontée : tout droit = ollie, en diagonale gauche = kickflip, droite = heelflip,
// très à gauche = 360 flip, très à droite = varial heelflip ; glisser de côté sans tirer = pop shove-it.

class Flick {
  constructor(down, up, side) { this.D = down; this.U = up; this.S = side; this.reset(); }
  reset() { this.active = false; this.armed = false; this.done = false; }
  start(x, y, t) { this.active = true; this.armed = false; this.done = false; this.ox = x; this.oy = y; this.maxY = y; this.xAtMax = x; this.armT = 0; this.t0 = t; }
  move(x, y, t) {
    if (!this.active || this.done) return null;
    if (y > this.maxY) { this.maxY = y; this.xAtMax = x; }
    if (!this.armed && this.maxY - this.oy > this.D) { this.armed = true; this.armT = t; }
    if (this.armed) {
      const up = this.maxY - y;
      if (up > this.U) {
        const dx = x - this.xAtMax, r = dx / up; this.done = true;
        const charge = Math.min(1, (t - this.armT) / 450);
        let trick = 'ollie';
        if (r < -1.3) trick = 'treflip'; else if (r < -0.45) trick = 'kickflip'; else if (r > 1.3) trick = 'varial'; else if (r > 0.45) trick = 'heelflip';
        return { trick, charge };
      }
    } else if (Math.abs(x - this.ox) > this.S && Math.abs(y - this.oy) < this.D) { this.done = true; return { trick: 'shuvit', charge: 0 }; }
    return null;
  }
  end() { this.active = false; this.armed = false; }
  get crouch() { return this.active && this.armed && !this.done; }
}

export class Input {
  constructor(canvas, ui) {
    this.keys = new Set(); this.pop = null; this.charge = 0; this.respawn = false;
    this.mouse = new Flick(22, 40, 70); this.pad = new Flick(45, 80, 80); this.touch = new Flick(18, 32, 55);
    this.joy = { id: null, x: 0, y: 0, ox: 0, oy: 0 }; this.flickId = null; this.manualBtn = false;
    this.ui = ui;
    const now = () => performance.now();
    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      const map = { KeyJ: 'kickflip', KeyK: 'heelflip', KeyL: 'shuvit', KeyU: 'treflip', KeyI: 'varial' };
      if (map[e.code]) this.pop = map[e.code];
      if (e.code === 'Space') { this.spaceT = now(); e.preventDefault(); }
      if (e.code === 'KeyR') this.respawn = true;
    });
    addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'Space' && this.spaceT) { this.pop = 'ollie'; this.charge = Math.min(1, (now() - this.spaceT) / 450); this.spaceT = 0; }
    });
    addEventListener('blur', () => this.keys.clear());
    // souris : maintenir le clic gauche et faire le geste
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') { if (e.button === 0) this.mouse.start(e.clientX, e.clientY, now()); if (e.button === 2) this.mouseManual = true; return; }
      const left = e.clientX < innerWidth * 0.45;
      if (left && this.joy.id === null) { this.joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 }; ui.joy(true, e.clientX, e.clientY, 0, 0); }
      else if (!left && this.flickId === null) { this.flickId = e.pointerId; this.touch.start(e.clientX, e.clientY, now()); }
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') { const r = this.mouse.move(e.clientX, e.clientY, now()); if (r) { this.pop = r.trick; this.charge = r.charge; } return; }
      if (e.pointerId === this.joy.id) {
        let dx = (e.clientX - this.joy.ox) / 55, dy = (e.clientY - this.joy.oy) / 55; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
        this.joy.x = dx; this.joy.y = dy; ui.joy(true, this.joy.ox, this.joy.oy, dx, dy);
      } else if (e.pointerId === this.flickId) { const r = this.touch.move(e.clientX, e.clientY, now()); if (r) { this.pop = r.trick; this.charge = r.charge; } }
    });
    const up = (e) => {
      if (e.pointerType === 'mouse') { if (e.button === 0) this.mouse.end(); if (e.button === 2) this.mouseManual = false; return; }
      if (e.pointerId === this.joy.id) { this.joy = { id: null, x: 0, y: 0 }; ui.joy(false); }
      if (e.pointerId === this.flickId) { this.flickId = null; this.touch.end(); }
    };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }

  setManualButton(v) { this.manualBtn = v; }

  frame() {
    const k = (c) => this.keys.has(c);
    let steer = (k('KeyD') || k('ArrowRight') ? 1 : 0) - (k('KeyA') || k('KeyQ') || k('ArrowLeft') ? 1 : 0);
    let push = k('KeyW') || k('KeyZ') || k('ArrowUp');
    let brake = k('KeyS') || k('ArrowDown');
    let manual = k('ShiftLeft') || k('ShiftRight') || k('KeyM') || this.mouseManual || this.manualBtn;
    let crouch = !!this.spaceT || this.mouse.crouch || this.touch.crouch;
    // tactile
    if (this.joy.id !== null) { steer += this.joy.x; push = push || this.joy.y < -0.55; brake = brake || this.joy.y > 0.65; }
    // manette
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      const ax = (i) => (Math.abs(gp.axes[i] || 0) > 0.18 ? gp.axes[i] : 0);
      steer += ax(0);
      const b = (i) => gp.buttons[i] && gp.buttons[i].pressed;
      push = push || b(0) || b(7); brake = brake || b(1) || b(6); manual = manual || b(4) || b(5);
      if (b(3) && !this.padY) this.respawn = true; this.padY = b(3);
      const rx = ax(2) * 100, ry = ax(3) * 100, t = performance.now();
      if (!this.pad.active && Math.hypot(rx, ry) > 20) this.pad.start(0, 0, t);
      if (this.pad.active) { const r = this.pad.move(rx, ry, t); if (r) { this.pop = r.trick; this.charge = r.charge; } if (Math.hypot(rx, ry) < 12) this.pad.end(); }
      crouch = crouch || this.pad.crouch;
    }
    // l'image est retournée horizontalement (voir mapdata.js) : on inverse la direction pour que « droite » tourne à droite à l'écran
    steer = -Math.max(-1, Math.min(1, steer));
    const out = { steer, push, brake, manual, crouch, pop: this.pop, charge: this.charge, balance: steer, respawn: this.respawn };
    this.pop = null; this.charge = 0; this.respawn = false;
    return out;
  }
}
