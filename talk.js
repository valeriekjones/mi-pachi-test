// Talking to Pacha out loud. Your words become text, Pacha answers in text and, if you like, out loud. Typing always works too.
import { $, esc, PAWS } from "./kit.js"; import { play, buzz } from "./core.js"; import { hushMouth } from "./live.js";
const use = n => { try { return window.claude?.use ? Promise.resolve(window.claude.use(n)).then(x => x || null, () => null) : Promise.resolve(null); } catch { return Promise.resolve(null); } };
export const T = { ear: null, mouth: null, on: 0, words: "", live: "", loud: 1, said: "", no: 0, wait: 0, tmr: 0, speaking: 0 };
let send = null, paint = () => {}, root = null;
const got1 = use("dictation").then(d => { T.ear = d; if (!d) return;
  d.onPartial(({ text }) => { if (!T.on) return; T.live = text; show(); quiet(); });
  d.onFinal(({ text }) => { if (!T.on) return; T.words = (T.words + " " + text).trim(); T.live = ""; show(); quiet(); });
  d.onState(({ state }) => { if (state === "listening") { T.lis = 1; if (T.on && !all()) { clearTimeout(T.tmr); T.tmr = setTimeout(finish, 20000); } } if (state === "idle" && T.on && T.lis && !T.wait) finish(); }); });
const got2 = use("tts").then(t => { T.mouth = t; if (!t) return; t.onState(({ state }) => { T.speaking = state === "speaking" ? 1 : 0; $(".pa", root || document)?.classList.toggle("tkg", !!T.speaking); if (!T.speaking) hushMouth(); }); paint(); });
export const ready = Promise.all([got1, got2]);
const all = () => (T.words + " " + T.live).trim(), show = () => { const e = $("[data-live]", root || document); if (e) e.textContent = all() || "I’m listening…"; };
// a short silence means you're done
const quiet = () => { clearTimeout(T.tmr); T.tmr = setTimeout(finish, 2600); };
async function finish() { if (!T.on || T.wait) return; clearTimeout(T.tmr); T.wait = 1; try { await Promise.race([T.ear.stop(), new Promise(r => setTimeout(r, 1500))]); } catch { /* the words so far still count */ } if (!T.on) { T.wait = 0; return; } const t = all(); Object.assign(T, { on: 0, wait: 0, words: "", live: "" }); if (t) { play("swipe"); send?.(t.slice(0, 600), 1); } else { T.said = "I didn’t catch that. Tap and try again, or type it."; paint(); } }
export function hush() { clearTimeout(T.tmr); if (T.on) { T.on = 0; T.wait = 0; T.words = T.live = ""; Promise.resolve(T.ear?.stop()).catch(() => {}); } if (T.speaking) T.mouth?.stop(); T.speaking = 0; T.said = ""; }
export const wire = (r, s, p) => { root = r; send = s; paint = p; };
export const talking = () => T.speaking || Date.now() < T.till; T.till = 0;
// with the sound off, the mouth still moves while you read the answer
export const lips = t => { T.till = Date.now() + Math.min(4200, 500 + t.length * 45); $(".pa", root || document)?.classList.add("tkg"); clearTimeout(T.lp); T.lp = setTimeout(() => { if (!T.speaking) hushMouth(); }, T.till - Date.now()); };
// true once the voice has started, false if it can't, so something else can speak instead
export const speak = (t, voice = "buttery", rate = 1) => { if (!T.loud || !T.mouth || !t) return Promise.resolve(false); return new Promise(ok => { const w = setTimeout(() => ok(!!T.speaking), 4000); T.mouth.speak(t.slice(0, 600), { voice, rate, language: "en" }).then(() => { clearTimeout(w); ok(true); }, e => { clearTimeout(w); if (e?.code === "not_granted") T.mouth = null; ok(e?.code === "stopped" || e?.code === "viewer_stopped" || e?.code === "replaced"); }); }); };
const MIC = `<svg class="mic" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.6" y="2.8" width="6.8" height="11.4" rx="3.4"/><path d="M5.2 11.2a6.8 6.8 0 0 0 13.6 0M12 18v3.2M8.6 21.2h6.8"/></svg>`, SPK = on => `<svg class="spk1" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12.5 19V5L7.6 9.5Z"/>${on ? `<path class="ln" d="M15.6 9a4.4 4.4 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/>` : `<path class="ln" d="M16 9.5l5 5M21 9.5l-5 5"/>`}</svg>`;
export const loudB = () => T.mouth ? `<button class="ldb" data-x="loud" aria-pressed="${!!T.loud}" aria-label="${T.loud ? "Pacha answers out loud. Turn the voice off" : "Turn Pacha’s voice on"}">${SPK(T.loud)}</button>` : "";
export const talkBar = busy => T.on ? `<div class="lis" role="status"><span class="lsr" aria-hidden="true">${MIC}</span><p data-live>${esc(all()) || "I’m listening…"}</p><button class="go" data-x="heard">Done</button></div>`
  : `<div class="tlk"><button class="tkb" data-x="talk" ${busy ? "disabled" : ""}><span>${MIC}</span>Talk to Pacha</button>${T.said ? `<p class="sm2" role="status">${esc(T.said)}</p>` : ""}<form class="f1" data-f="c-say"><input name="t" aria-label="Or type to Pacha" placeholder="Or type it here" maxlength="400" autocomplete="off"><button ${busy ? "disabled" : ""}>Send</button></form></div>`;
export const micS = busy => T.on ? `<div class="lis" role="status"><span class="lsr" aria-hidden="true">${MIC}</span><p data-live>${esc(all()) || "I’m listening…"}</p><button class="go" data-x="heard">Send</button></div>`
  : `<div class="mcr"><button class="mcb" data-x="talk" ${busy ? "disabled" : ""} aria-label="Talk out loud">${MIC}</button><form class="f1" data-f="c-say"><input name="t" aria-label="Or type" placeholder="Or type it here" maxlength="600" autocomplete="off"><button ${busy ? "disabled" : ""}>Send</button></form></div>${T.said ? `<p class="sm2" role="status">${esc(T.said)}</p>` : ""}`;
export function tclick(a) {
  if (a === "talk") { T.said = ""; if (T.speaking) T.mouth?.stop(); if (!T.ear || T.no) { T.said = T.no ? "The microphone is off for this page. Typing works just as well." : "This window isn’t sharing a microphone, so type to me for now. Out loud works in Chrome on a computer."; paint(); $("[data-f=c-say] input", root)?.focus({ preventScroll: true }); return true; }
    let p; try { p = T.ear.start(); } catch (e) { p = Promise.reject(e); } Object.assign(T, { on: 1, wait: 0, lis: 0, words: "", live: "" }); play("glow", .6); buzz("land", "listening"); paint(); $("[data-x=heard]", root)?.focus({ preventScroll: true }); clearTimeout(T.tmr); T.tmr = setTimeout(finish, 60000);
    Promise.resolve(p).catch(e => { if (!T.on) return; clearTimeout(T.tmr); T.on = 0; if (e?.code === "not_granted") T.no = 1; T.said = e?.code === "dismissed" ? "No problem. Tap again when you’re ready." : "The microphone didn’t start. Typing works just as well."; paint(); }); return true; }
  if (a === "heard") { finish(); return true; }
  if (a === "loud") { T.loud = T.loud ? 0 : 1; if (!T.loud) T.mouth?.stop(); play("strike"); paint(); $("[data-x=loud]", root)?.focus({ preventScroll: true }); return true; }
  return false; }
