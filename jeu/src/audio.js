// Sons procéduraux (Web Audio) : roulement, grind, pop, réception, vagues.
export class Sfx {
  init() {
    if (this.ctx) return;
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
    const c = this.ctx; this.master = c.createGain(); this.master.gain.value = 0.8; this.master.connect(c.destination);
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;
    const loop = (type, f, q) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(this.master); s.start(); return { fl, g }; };
    this.roll = loop('bandpass', 700, 0.7);
    this.grind = loop('highpass', 2600, 0.5);
    this.waves = loop('lowpass', 420, 0.3);
  }
  resume() { if (this.ctx && this.ctx.state !== 'running') this.ctx.resume(); }
  update(t, speed, surface, state, nearSea) {
    if (!this.ctx) return; const now = this.ctx.currentTime;
    const ground = state === 'ground';
    const rg = ground ? Math.min(0.22, speed * 0.018) * (surface === 'sand' ? 0.25 : surface === 'wood' ? 1.2 : 1) : 0;
    this.roll.g.gain.setTargetAtTime(rg, now, 0.05);
    this.roll.fl.frequency.setTargetAtTime(surface === 'sand' ? 350 : 500 + speed * 45, now, 0.1);
    this.grind.g.gain.setTargetAtTime(state === 'grind' ? 0.12 : 0, now, 0.03);
    this.waves.g.gain.setTargetAtTime((0.04 + 0.05 * (Math.sin(t * 0.7) * 0.5 + 0.5)) * nearSea, now, 0.3);
  }
  burst(f0, f1, dur, vol, type = 'lowpass') {
    if (!this.ctx) return; const c = this.ctx, now = c.currentTime;
    const s = c.createBufferSource(); s.buffer = this.noise; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f0, now); fl.frequency.exponentialRampToValueAtTime(f1, now + dur);
    const g = c.createGain(); g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    s.connect(fl).connect(g).connect(this.master); s.start(now); s.stop(now + dur + 0.05);
  }
  tone(f0, f1, dur, vol) {
    if (!this.ctx) return; const c = this.ctx, now = c.currentTime; const o = c.createOscillator(); o.frequency.setValueAtTime(f0, now); o.frequency.exponentialRampToValueAtTime(f1, now + dur);
    const g = c.createGain(); g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur); o.connect(g).connect(this.master); o.start(now); o.stop(now + dur + 0.05);
  }
  pop() { this.burst(3000, 400, 0.07, 0.5, 'bandpass'); this.tone(180, 60, 0.09, 0.35); }
  land(k = 0.6) { this.burst(900, 120, 0.16, 0.5 * k); this.tone(120, 45, 0.12, 0.4 * k); }
  push() { this.burst(600, 300, 0.18, 0.12, 'bandpass'); }
  bail() { this.burst(1500, 100, 0.4, 0.5); this.tone(90, 40, 0.3, 0.4); }
  splash() { this.burst(2500, 200, 0.9, 0.6); }
}
