// Animal voices, made in code. Each syllable is a short buzzy note shaped by two mouth-like filters, so it sounds like chatter, not words.
export const VOICES = [
  { id: "honey", name: "Honey", note: "Woman, American", rec: 1 },
  { id: "maple", name: "Maple", note: "Woman, American", rec: 1 },
  { id: "hush", name: "Hush", note: "Slow, whispery", rec: 1 },
  { id: "clover", name: "Clover", note: "Woman, British", rec: 1 },
  { id: "cedar", name: "Cedar", note: "Man, American", rec: 1 },
  { id: "pip", name: "Pip", note: "Man, American, quicker", rec: 1 },
  { id: "ember", name: "Ember", note: "Man, American, livelier", rec: 1 },
  { id: "fable", name: "Fable", note: "Man, British", rec: 1 },
  { id: "bubbly", name: "Bubbly", note: "Quick and bouncy", f: 400, wave: "square", mouth: 1.35, len: .075, up: 1.18, v: .2 },
  { id: "peep", name: "Peep", note: "Tiny and high", f: 640, wave: "triangle", mouth: 1.7, len: .065, up: 1.1, v: .5 },
  { id: "mellow", name: "Mellow", note: "Soft and slow", f: 235, wave: "triangle", mouth: 1.05, len: .125, up: .96, v: .62 },
  { id: "rumble", name: "Rumble", note: "Deep and sleepy", f: 118, wave: "sawtooth", mouth: .82, len: .13, up: .92, v: .3 },
  { id: "hum", name: "Hum", note: "Like an alpaca", f: 290, wave: "sine", len: .2, up: 1.06, vib: 5.5, v: .3 },
  { id: "whistle", name: "Whistle", note: "Birdy and bright", f: 1150, wave: "sine", len: .085, up: 1.35, v: .16 },
  { id: "buttery", name: "Buttery", note: "Natural voice 1", say: 1 },
  { id: "airy", name: "Airy", note: "Natural voice 2", say: 1 },
  { id: "glassy", name: "Glassy", note: "Natural voice 3", say: 1 },
  { id: "rounded", name: "Rounded", note: "Natural voice 4", say: 1 },
  { id: "words", name: "Device voice", note: "Built into your device", words: 1 },
  { id: "quiet", name: "Quiet", note: "Speech bubbles only", v: 0 } ];
const MOUTH = { a: [800, 1250], e: [500, 1900], i: [330, 2250], o: [520, 900], u: [360, 760], y: [350, 2000] };
export const syllables = (text, max = 15) => { const out = []; for (const w of text.toLowerCase().normalize("NFD").replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean)) { const s = w.replace(/([^aeiou])e$/, "$1").match(/[^aeiouy]*[aeiouy]+/g) || [w]; s.forEach((x, i) => out.push({ m: x.match(/[aeiouy]/)?.[0] || "u", soft: !/^[bcdgjkpqt]/.test(x), end: i === s.length - 1 })); } return out.slice(0, max); };
export function chatter(ctx, out, t, text, voice, pitch = 0, seed = Math.random) {
  const L = syllables(text), ask = /\?/.test(text), P = 2 ** (pitch * 5 / 12);
  L.forEach((s, i) => { const last = i === L.length - 1, d = voice.len * (last ? 1.7 : .9 + seed() * .25), step = [0, 2, 4, -1, 5][Math.floor(seed() * 5)], f = voice.f * P * 2 ** (step / 12) * (last ? ask ? 1.25 : .88 : 1);
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = voice.wave; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (last && ask ? 1.35 : voice.up), t + d);
    if (voice.vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = voice.vib; lg.gain.value = f * .03; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + d + .1); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(voice.v, t + (s.soft ? .022 : .006)); g.gain.setValueAtTime(voice.v, t + d * .6); g.gain.linearRampToValueAtTime(0, t + d);
    if (voice.mouth) MOUTH[s.m].forEach((h, k) => { const b = ctx.createBiquadFilter(), bg = ctx.createGain(); b.type = "bandpass"; b.frequency.value = h * voice.mouth; b.Q.value = k ? 5 : 3; bg.gain.value = k ? .8 : 1.3; o.connect(b).connect(bg).connect(g); }); else o.connect(g);
    g.connect(out); o.start(t); o.stop(t + d + .02); t += d + (s.end ? .045 : .008); });
  return t; }
export const canRead = () => typeof speechSynthesis !== "undefined";
export function read(text, pitch = 0) { if (!canRead()) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/[♪♫]/g, "")), L = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); u.voice = L.find(v => v.localService && v.default) || L.find(v => v.localService) || null; u.pitch = 1.45 + pitch * .4; u.rate = 1.03; speechSynthesis.speak(u); }
export const hushRead = () => canRead() && speechSynthesis.cancel();
