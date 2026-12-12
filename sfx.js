/*
 * UI sound. Synthesized with Web Audio, so there are no files to load.
 * Off by default; the visitor's choice is remembered per browser.
 */

const KEY = 'ddr-sfx';
let ctx = null;
let master = null;
let enabled = false;
let lastTick = 0;

try { enabled = localStorage.getItem(KEY) === 'on'; } catch (_) { /* storage blocked */ }

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.18;
  master.connect(ctx.destination);
  return ctx;
}

function tone({ freq = 880, to = null, dur = 0.06, type = 'square', gain = 0.3, delay = 0 }) {
  const c = ensure();
  if (!c) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 3200;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(filter).connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

const sounds = {
  tick() {
    const now = performance.now();
    if (now - lastTick < 45) return;
    lastTick = now;
    tone({ freq: 2100, dur: 0.025, type: 'triangle', gain: 0.18 });
  },
  select() {
    tone({ freq: 660, dur: 0.05, type: 'square', gain: 0.16 });
    tone({ freq: 990, dur: 0.08, type: 'square', gain: 0.14, delay: 0.045 });
  },
  back() {
    tone({ freq: 740, dur: 0.05, type: 'square', gain: 0.14 });
    tone({ freq: 494, dur: 0.08, type: 'square', gain: 0.12, delay: 0.045 });
  },
  open() {
    tone({ freq: 220, to: 880, dur: 0.18, type: 'sawtooth', gain: 0.08 });
    tone({ freq: 1320, dur: 0.06, type: 'triangle', gain: 0.12, delay: 0.16 });
  },
  on() {
    tone({ freq: 523, dur: 0.06, type: 'triangle', gain: 0.25 });
    tone({ freq: 784, dur: 0.06, type: 'triangle', gain: 0.25, delay: 0.06 });
    tone({ freq: 1046, dur: 0.12, type: 'triangle', gain: 0.25, delay: 0.12 });
  },
};

export const sfx = {
  get enabled() { return enabled; },
  play(name) {
    if (!enabled || !sounds[name]) return;
    const c = ensure();
    if (c && c.state === 'suspended') c.resume();
    sounds[name]();
  },
  toggle() {
    enabled = !enabled;
    try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch (_) { /* ignore */ }
    if (enabled) {
      const c = ensure();
      if (c && c.state === 'suspended') c.resume();
      sounds.on();
    }
    return enabled;
  },
};
