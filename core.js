// State, sound, vibration. Everything on the page reads the same day, so a tap in one mockup shows up in the others.
export const CATS = {
  body: { n: "Body", c: "#1F6FB5", f: 1 }, mind: { n: "Mind", c: "#7455CE", f: 2 }, rest: { n: "Rest", c: "#2F2A6B", f: 6 }, money: { n: "Money", c: "#0B7A6E", f: 3 },
  people: { n: "People", c: "#C0287A", f: 4 }, home: { n: "Home", c: "#4C7D14", f: 5 }, work: { n: "Work", c: "#C2451C", f: 0 } };
// goal = taps needed today. when = the moment it is tied to.
export const HAB = [
  { id: "water", cat: "body", k: "pour", n: "Drink water", g: 8, v: 3, u: "glasses", when: "with every meal", one: "Pour a glass" },
  { id: "walk", cat: "body", k: "step", n: "Walk", g: 3, v: 1, u: "walks", when: "after lunch", one: "Walk ten minutes", tiny: "Put my shoes on" },
  { id: "read", cat: "mind", k: "book", n: "Read", g: 4, v: 1, u: "chapters", when: "before bed", one: "Finish a chapter", tiny: "Read one page" },
  { id: "save", cat: "money", k: "coin", n: "Save $10", g: 5, v: 2, u: "coins", when: "after dinner", one: "Move $2 to savings", tiny: "Check my balance" },
  { id: "call", cat: "people", k: "mail", n: "Write to Grandma", g: 1, v: 0, u: "note", when: "on the way home", one: "Send the note", tiny: "Think of one question" },
  { id: "work", cat: "work", k: "stamp", n: "Pick my best three", g: 1, v: 0, u: "step", when: "after my morning coffee", one: "Stamp it done", tiny: "Open the folder and look" },
  { id: "tidy", cat: "home", k: "bask", n: "Tidy one room", g: 3, v: 1, u: "things", when: "while the kettle boils", one: "Put one thing away" },
  { id: "breathe", cat: "rest", k: "glow", n: "Slow breaths", g: 5, v: 2, u: "breaths", when: "before I open my email", one: "Take one breath" },
  { id: "sleep", cat: "rest", k: "moon", n: "Sleep", g: 8, v: 8, u: "hours", when: "when I wake up", one: "Add an hour" } ];
// round two: more things to finish. These live on the Check-offs tab.
export const HAB2 = [
  { id: "vit", cat: "body", k: "pop", n: "Take vitamins", g: 3, v: 0, u: "taken", one: "Pop one out" },
  { id: "focus", cat: "work", k: "wick", n: "Focus time", g: 1, v: 0, u: "session", one: "Light the candle" },
  { id: "plant", cat: "home", k: "grow", n: "Water the plants", g: 3, v: 0, u: "waterings", one: "Water it" },
  { id: "fruit", cat: "body", k: "bowl", n: "Eat five fruits", g: 5, v: 0, u: "eaten", one: "Add a fruit" },
  { id: "strum", cat: "mind", k: "strum", n: "Practice guitar", g: 6, v: 0, u: "strings", one: "Strum it" },
  { id: "wipe", cat: "home", k: "wipe", n: "Clean the window", g: 1, v: 0, u: "window", one: "Wipe it" },
  { id: "puzzle", cat: "work", k: "puz", n: "Plan my trip", g: 6, v: 0, u: "pieces", one: "Place a piece" },
  { id: "small", cat: "people", k: "swipe", n: "Small to-dos", g: 3, v: 0, u: "cleared", one: "Swipe one away" },
  { id: "gift", cat: "rest", k: "gift", n: "End of day surprise", g: 3, v: 0, u: "tugs", one: "Pull the ribbon" } ];
// the real app keeps a diary: what got done on each day. This page leaves it off and shows sample days instead
export const LOG = { on: 0, days: {}, today: "", mem: {} }, KEEP = {}, shownDays = () => Object.entries(LOG.days).filter(([d, x]) => d < LOG.today && x.on).length;
const ALL = [...HAB, ...HAB2];
export const H = Object.fromEntries(ALL.map(h => [h.id, h]));
export const START = Object.fromEntries(ALL.map(h => [h.id, h.v]));
export const S = { v: { ...START }, tab: "feel", pick: { day: "I", prog: "I", pals: "I", refl: "H" }, mine: {}, snd: 1, vib: 1, feel: "soft", calm: 0, goal: 0, tasks: {} };
try { const o = JSON.parse(localStorage.getItem("mp-looks1") || "{}"); for (const k of ["pick", "mine", "snd", "vib", "feel", "calm"]) if (o[k] !== undefined) S[k] = o[k]; } catch (x) {}
export const save = () => { try { const { pick, mine, snd, vib, feel, calm } = S; localStorage.setItem("mp-looks1", JSON.stringify({ pick, mine, snd, vib, feel, calm })); } catch (x) {} };
export const still = () => S.calm || matchMedia("(prefers-reduced-motion: reduce)").matches;
export const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
export const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
export const isDone = id => S.v[id] >= H[id].g, share = id => S.v[id] / H[id].g;

/* what listens for changes; cleared whenever a new mockup is drawn */
let subs = []; export const on = f => { subs.push(f); }; export const clearSubs = () => { subs = []; };
export const tell = (id, how) => subs.forEach(f => f(id, how));

/* ---------- vibration ---------- */
// [on, off, on …] in milliseconds
const FEEL = {
  soft: { tick: [9], land: [14], done: [10, 60, 18], all: [12, 60, 14, 60, 18, 60, 30] },
  crisp: { tick: [18], land: [32], done: [18, 40, 40], all: [20, 40, 20, 40, 20, 40, 60] },
  bouncy: { tick: [10, 36, 8], land: [22, 44, 12, 30, 7], done: [12, 40, 18, 40, 26, 60, 12], all: [12, 36, 16, 36, 22, 36, 30, 70, 16, 40, 10] } };
const switchy = "switch" in HTMLInputElement.prototype;
export const canBuzz = "vibrate" in navigator && matchMedia("(pointer: coarse)").matches, iosTick = switchy && matchMedia("(pointer: coarse)").matches;
export function buzz(kind, why) {
  const p = (FEEL[S.feel] || FEEL.soft)[kind]; document.dispatchEvent(new CustomEvent("felt", { detail: { p: S.vib ? p : [], why, kind } }));
  if (S.vib) try { navigator.vibrate?.(p); } catch (x) {} }

/* ---------- sound: small real-world noises made on the spot, only after a tap ---------- */
let AC, NB; const ac = () => { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); if (!NB) { NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return AC; };
const env = (t, a, d, v) => { const g = AC.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(AC.destination); return g; };
const tone = (f, t, d, v, type = "sine", to) => { const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); o.connect(env(t, .006, d, v)); o.start(t); o.stop(t + d + .1); };
const hiss = (t, d, v, f, q, to, type = "bandpass") => { const n = AC.createBufferSource(), b = AC.createBiquadFilter(); n.buffer = NB; n.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + d); n.connect(b).connect(env(t, .03, d, v)); n.start(t); n.stop(t + d + .1); };
const SC = [523, 587, 659, 784, 880, 1047, 1175, 1319];
const NOISE = {
  // the pitch climbs as the glass gets fuller, like a real one
  pour(t, p) { const f = 420 + p * 620; hiss(t, .5, .1, f, 5, f * 1.5); for (let i = 0; i < 6; i++) tone(f * (.7 + Math.random() * .8), t + .06 + i * .07, .05, .05, "sine", f * 1.9); },
  coin(t) { tone(2350, t + .24, .28, .05); tone(3520, t + .25, .4, .035); tone(2790, t + .33, .22, .03); },
  book(t) { hiss(t, .1, .05, 2600, 1, 900); tone(150, t + .22, .12, .22, "sine", 70); hiss(t + .22, .06, .12, 500, .8); },
  step(t) { [0, .2].forEach(d => { hiss(t + d, .07, .13, 420, 1.2, 190); tone(110, t + d, .07, .12, "sine", 60); }); },
  mail(t) { hiss(t, .28, .07, 700, 1.5, 2600); tone(190, t + .42, .08, .16, "triangle", 120); tone(880, t + .52, .3, .06); tone(1319, t + .6, .4, .05); },
  bask(t) { hiss(t + .14, .16, .1, 900, .7, 380); tone(130, t + .24, .09, .1, "sine", 80); },
  glow(t, p) { const n = SC[Math.min(7, Math.round(p * 5))] / 2; tone(n, t, 1.1, .08); tone(n * 1.5, t + .05, 1, .05); },
  moon(t, p) { const n = SC[Math.min(7, Math.round(p * 7))]; tone(n, t, .5, .06); tone(n * 2, t + .02, .35, .02); },
  stamp(t) { tone(120, t + .19, .14, .3, "sine", 55); hiss(t + .19, .05, .16, 1100, .8); },
  pop(t) { hiss(t, .03, .25, 1900, .8); tone(420, t, .07, .2, "sine", 900); },
  wick(t) { hiss(t, .35, .08, 3800, .9, 1200); tone(392, t + .2, .8, .04); },
  grow(t, p) { hiss(t, .45, .06, 2600, 1.4, 1500); tone(520 + p * 300, t + .35, .3, .05, "sine", 780 + p * 300); },
  bowl(t) { hiss(t + .22, .06, .1, 600, .9); tone(240, t + .22, .1, .14, "sine", 130); },
  wipe(t) { tone(900, t, .1, .025, "sine", 1500); hiss(t, .1, .03, 2400, 2); },
  puz(t) { hiss(t + .2, .03, .2, 1500, 1); tone(700, t + .2, .05, .12, "triangle", 420); },
  swipe(t) { hiss(t, .22, .09, 900, 1.6, 3200); },
  gift(t, p) { hiss(t, .15, .07, 1800 + p * 900, 1.2); tone(330 + p * 260, t + .04, .16, .07, "triangle"); },
  strum() {},
  string(t, p) { const f = [196, 247, 294, 330, 392, 494][Math.round(p * 5)]; tone(f, t, 1.1, .12, "triangle"); tone(f * 2, t, .5, .03); },
  strike(t) { hiss(t, .2, .07, 3200, 3, 1900); },
  cheer(t) { [784, 988, 1175].forEach((f, i) => tone(f, t + i * .07, .25, .05, "triangle")); },
  done(t) { [523, 659, 784].forEach((f, i) => tone(f, t + .3 + i * .09, .4, .06, "triangle")); },
  all(t) { [523, 659, 784, 1047, 1319].forEach((f, i) => { tone(f, t + .35 + i * .1, .7, .06, "triangle"); tone(f / 2, t + .35 + i * .1, .7, .03); }); } };
export function play(k, p = 0) { if (!S.snd) return; try { ac(); NOISE[k]?.(AC.currentTime + .01, p); } catch (x) {} }

/* ---------- the one rule for every check-off ---------- */
const WHY = { pour: "water landing", coin: "a coin dropping", book: "a book landing", step: "two footsteps", mail: "the mailbox closing", bask: "laundry landing", glow: "a breath finishing", moon: "one more hour", stamp: "the stamp hitting", pop: "the foil popping", grow: "water on leaves", bowl: "fruit landing", strum: "a string", puz: "a piece clicking in", swipe: "swiping it away", gift: "a tug on the ribbon", wipe: "a clean patch", wick: "the match" };
export const DAY = ["water", "walk", "read", "breathe", "tidy", "sleep"];
export function add(id, to) {
  const h = H[id], was = S.v[id]; if (to == null && was >= h.g) return tell(id, "full"); const now = Math.max(0, Math.min(h.g, to ?? was + 1)); if (now === was) return tell(id, "full");
  S.v[id] = now; const full = now === h.g, all = full && DAY.includes(id) && DAY.every(isDone);
  play(h.k, now / h.g); if (full) play(all ? "all" : "done"); buzz(all ? "all" : full ? "done" : ["glow", "moon", "strum", "pop"].includes(h.k) ? "tick" : "land", all ? "a finished day" : full ? "a finished goal" : WHY[h.k]);
  tell(id, all ? "all" : full ? "done" : "add"); }
export function undo(id) { if (!S.v[id]) return; S.v[id]--; buzz("tick", "taking one back"); tell(id, "undo"); }
export function reset(v) { S.v = { ...START, ...v }; S.tasks = {}; ALL.forEach(h => tell(h.id, "reset")); }
export const say = id => { const h = H[id], v = S.v[id]; return h.g === 1 ? (v ? "Done" : h.one) : `${v} of ${h.g} ${h.u}`; };
