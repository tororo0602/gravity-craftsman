// 効果音と音楽（すべて WebAudio で合成）
export class Sound {
  constructor() { this.ctx = null; this.sfx = true; this.music = true; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = 0.9; this.master.connect(c.destination);
    this.fx = c.createGain(); this.fx.gain.value = this.sfx ? 1 : 0; this.fx.connect(this.master);
    this.bgm = c.createGain(); this.bgm.gain.value = this.music ? 0.5 : 0; this.bgm.connect(this.master);
    // 響き（簡易リバーブ：フィードバックディレイ2本）
    this.verb = c.createGain(); this.verb.gain.value = 0.35;
    const d1 = c.createDelay(), d2 = c.createDelay(), f1 = c.createGain(), f2 = c.createGain(), lp = c.createBiquadFilter();
    d1.delayTime.value = 0.137; d2.delayTime.value = 0.211; f1.gain.value = 0.42; f2.gain.value = 0.38;
    lp.type = 'lowpass'; lp.frequency.value = 2400;
    this.verb.connect(d1); this.verb.connect(d2);
    d1.connect(f1); f1.connect(lp); d2.connect(f2); f2.connect(lp); lp.connect(d1); lp.connect(d2);
    lp.connect(this.master);
    // ノイズ
    const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), ch = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; ch[i] = last * 3.5; }
    this.brown = buf;
    const wb = c.createBuffer(1, c.sampleRate, c.sampleRate), wc = wb.getChannelData(0);
    for (let i = 0; i < wc.length; i++) wc[i] = Math.random() * 2 - 1;
    this.white = wb;
    // 転がり音
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
    this.rollF = c.createBiquadFilter(); this.rollF.type = 'bandpass'; this.rollF.Q.value = 0.9; this.rollF.frequency.value = 200;
    this.rollG = c.createGain(); this.rollG.gain.value = 0;
    src.connect(this.rollF); this.rollF.connect(this.rollG); this.rollG.connect(this.fx); src.start();
    this.nextNote = c.currentTime + 0.5; this.step = 0;
  }
  setSfx(on) { this.sfx = on; if (this.fx) this.fx.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.05); }
  setMusic(on) { this.music = on; if (this.bgm) this.bgm.gain.setTargetAtTime(on ? 0.5 : 0, this.ctx.currentTime, 0.2); }
  roll(speed, onGround) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const g = onGround ? Math.min(0.5, speed * 0.045) : 0;
    this.rollG.gain.setTargetAtTime(g, t, 0.06);
    this.rollF.frequency.setTargetAtTime(110 + speed * 38, t, 0.08);
  }
  tone(freq, dur, { type = 'sine', vol = 0.2, at = 0, slide = 0, verb = 0.3, attack = 0.004 } = {}) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + at;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.fx); if (verb) { const v = c.createGain(); v.gain.value = verb; g.connect(v); v.connect(this.verb); }
    o.start(t); o.stop(t + dur + 0.05);
  }
  noise(dur, { freq = 800, q = 1, vol = 0.2, at = 0, type = 'bandpass' } = {}) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + at;
    const s = c.createBufferSource(); s.buffer = this.white;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.fx); s.start(t); s.stop(t + dur + 0.05);
  }
  hit(v, metal) {
    const k = Math.min(1, v / 10);
    if (metal) { this.tone(1400 + Math.random() * 300, 0.35, { vol: 0.12 * k + 0.02, verb: 0.5 }); this.tone(2650, 0.2, { vol: 0.05 * k, verb: 0.4 }); }
    else { this.tone(190 + Math.random() * 40, 0.16, { type: 'triangle', vol: 0.3 * k + 0.04, slide: 0.6, verb: 0.15 }); this.noise(0.06, { freq: 1200, vol: 0.12 * k }); }
  }
  screw() { [1318.5, 1975.5, 2637].forEach((f, i) => this.tone(f, 0.5, { vol: 0.13, at: i * 0.07, verb: 0.6 })); }
  jump() { this.tone(180, 0.35, { type: 'triangle', vol: 0.25, slide: 3.2 }); this.noise(0.25, { freq: 600, vol: 0.12 }); }
  bumper() { this.tone(880, 0.22, { vol: 0.18, verb: 0.4 }); this.tone(1320, 0.18, { vol: 0.1, at: 0.03 }); }
  button() { this.noise(0.05, { freq: 3000, vol: 0.25 }); this.tone(330, 0.12, { type: 'square', vol: 0.06 }); this.noise(1.2, { freq: 120, q: 0.6, vol: 0.25, at: 0.1, type: 'lowpass' }); }
  thud() { this.tone(70, 0.6, { type: 'sine', vol: 0.5, slide: 0.5 }); this.noise(0.4, { freq: 200, vol: 0.3, type: 'lowpass' }); }
  creak() { this.tone(95, 1.1, { type: 'sawtooth', vol: 0.04, slide: 0.7, attack: 0.2, verb: 0.2 }); }
  check() { this.tone(659.3, 0.4, { vol: 0.12, verb: 0.5 }); this.tone(987.8, 0.6, { vol: 0.1, at: 0.09, verb: 0.5 }); }
  fall() { this.tone(520, 0.9, { type: 'triangle', vol: 0.18, slide: 0.15 }); }
  goal() {
    const n = [587.3, 698.5, 880, 1174.7, 1396.9, 1760];
    n.forEach((f, i) => this.tone(f, 1.2, { vol: 0.12, at: i * 0.08, verb: 0.7 }));
    this.noise(1.5, { freq: 6000, vol: 0.05, at: 0.3, type: 'highpass' });
  }
  stamp() { this.tone(90, 0.25, { vol: 0.5, slide: 0.6 }); this.noise(0.12, { freq: 900, vol: 0.4 }); }
  splash(v = 3) {
    const k = Math.min(1, v / 8);
    this.noise(0.5 + k * 0.4, { freq: 900 + k * 700, q: 0.7, vol: 0.18 + k * 0.22 });
    this.noise(0.25, { freq: 2600, q: 1.2, vol: 0.08 + k * 0.1, at: 0.04 });
    [1, 2, 3].forEach(i => this.tone(500 + Math.random() * 600, 0.12, { vol: 0.03, at: 0.05 + i * 0.07, slide: 1.8, verb: 0.2 }));
  }
  clang() { this.tone(1240, 0.7, { type: 'triangle', vol: 0.12, verb: 0.5 }); this.tone(1873, 0.5, { vol: 0.06, at: 0.01 }); this.noise(0.08, { freq: 4000, vol: 0.2 }); }
  slam() { this.tone(60, 0.5, { vol: 0.35, slide: 0.6 }); this.noise(0.3, { freq: 300, vol: 0.25, type: 'lowpass' }); }
  gateOpen() { this.tone(220, 0.25, { type: 'square', vol: 0.04, slide: 1.5 }); this.noise(0.9, { freq: 180, q: 0.6, vol: 0.18, at: 0.05, type: 'lowpass' }); }
  poof() { this.noise(0.4, { freq: 1200, q: 0.5, vol: 0.12 }); this.tone(440, 0.25, { vol: 0.05, slide: 1.6 }); }
  click() { this.tone(1800, 0.05, { vol: 0.06, verb: 0 }); }
  // 和音階（陰音階）で、つま弾きのような静かな音楽
  tick() {
    if (!this.ctx || !this.music) return;
    const c = this.ctx;
    const scale = [146.83, 155.56, 196, 220, 233.08, 293.66, 311.13, 392, 440, 466.16, 587.33];
    while (this.nextNote < c.currentTime + 0.3) {
      const s = this.step++;
      const bar = Math.floor(s / 8) % 4;
      const pat = [[0, -1, 4, 2, -1, 5, 3, -1], [1, -1, 3, 4, -1, 6, -1, 5], [0, -1, 2, 4, 7, -1, 6, -1], [3, -1, 5, -1, 4, 2, -1, 1]][bar];
      const i = pat[s % 8];
      if (i >= 0) this.pluck(scale[i + (s % 16 > 12 ? 2 : 0)] * 2, this.nextNote, s % 8 === 0 ? 0.11 : 0.07);
      if (s % 16 === 0) this.pluck(scale[[0, 1, 0, 3][bar]], this.nextNote, 0.09, 2.5);
      this.nextNote += 0.34;
    }
  }
  pluck(f, t, vol, dur = 1.4) {
    const c = this.ctx;
    const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
    o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 2.005;
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 6, t); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = c.createGain(); g2.gain.value = 0.3;
    o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(this.bgm);
    const v = c.createGain(); v.gain.value = 0.5; g.connect(v); v.connect(this.verb);
    o.start(t); o2.start(t); o.stop(t + dur + 0.1); o2.stop(t + dur + 0.1);
  }
}
