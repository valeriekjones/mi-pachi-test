// The two-minute Sunday reset: see what you did, fix one thing, pick next week. Taps only, nothing to write.
import { esc, pic, $ } from "./kit.js"; import { P, days, next, step, when } from "./plan.js"; import { bits } from "./coach.js"; import { tiny } from "./goals.js"; import { play, buzz, tell } from "./core.js"; import { face } from "./wear.js"; import { PREF, clock12 } from "./nudge.js"; import { G } from "./data.js";
const HELP = ["Small steps", "A friend", "A set time", "Music", "Planning it", "A good mood"], HARD = { big: "It felt too big", time: "Not enough time", tired: "I was tired", forgot: "I forgot", none: "Nothing did" };
let R = null; const cap = t => t.length > 34 ? t.slice(0, 32).replace(/\s\S*$/, "") + "…" : t;
const did = () => P.g.flatMap(q => q.s.filter(x => x.done && x.d && days(x.d) > -8).map(x => ({ q, x }))).sort((a, b) => b.x.d < a.x.d ? -1 : 1).slice(0, 4), first = () => next(9).find(({ x }) => !bits(x).length)?.x;
const max = () => R.fix && ["time", "tired"].includes(R.hard) ? 2 : 3;
// what each answer changes. You see it before it happens, and one tap leaves things as they are
const FIX = { big: () => { const x = first(); return x ? [`Cut “${esc(cap(x.t))}” into small pieces`, `Starting with: ${esc(tiny(x.t)[0].t.replace(/^./, c => c.toLowerCase()))}`] : null; }, time: () => ["Pick two for next week, not three", "Less on the list, more of it done"], tired: () => ["Pick two for next week, not three", "Rest is part of the plan"], forgot: () => { const t = later(); return [`Move your daily note to ${clock12(t)}`, `It comes at ${clock12(PREF.at)} now`]; }, none: () => null };
const later = () => PREF.at < "12" ? "12:30" : PREF.at < "19:00" ? "19:00" : "08:30";
const chips = (L, on, k, many) => `<div class="cps" role="group">${L.map(([v, t]) => `<button data-x="${k}:${v}" aria-pressed="${on(v)}">${t}</button>`).join("")}</div>`;
const top = t => `<div class="rsp" role="img" aria-label="Part ${R.st + 1} of 3">${[0, 1, 2].map(i => `<i class="${i <= R.st ? "on" : ""}"></i>`).join("")}</div><h3 class="gn">${t}</h3>`, go = (t, off) => `<button class="go" data-x="rsgo" ${off ? "disabled" : ""}>${t}</button>`;
const VIEW = [
  () => { const L = did(); return top(L.length ? "Look what you did" : "A quiet week") + (L.length ? `<ul class="rsl">${L.map(({ q, x }) => `<li>${pic(q.i)}<b>${esc(x.t)}</b><i></i></li>`).join("")}</ul>` : `<p class="why">That’s allowed. Everything you’ve done is still here.</p>`) + `<h4>What helped?</h4>${chips(HELP.map((t, i) => [i, t]), i => R.help.has(+i), "rshelp")}${go(R.help.size ? "Next" : "Skip")}`; },
  () => { const f = R.hard && FIX[R.hard](); return top("What got in the way?") + chips(Object.entries(HARD), k => R.hard === k, "rshard") + (f ? `<button class="zrm rsf" data-x="rsfix" role="switch" aria-checked="${!!R.fix}"><span><b>${f[0]}</b>${f[1]}</span><i></i></button>` : R.hard ? `<p class="why">Then let’s keep going the same way.</p>` : "") + go(R.hard ? "Next" : "Skip"); },
  () => { const n = max(); return top(`Next week’s ${n === 2 ? "two" : "three"}`) + `<div class="rsk">${next(6).map(({ q, x }) => `<button data-x="rspick:${x.id}" aria-pressed="${R.pick.includes(x.id)}">${pic(q.i)}<span><b>${esc(x.t)}</b>${esc(q.n)}</span><i></i></button>`).join("")}</div>${go("Set my week", !R.pick.length)}`; },
  () => { const [, x] = step(R.pick[0]); return `<div class="rse"><span class="rsh">${face("You")}</span><h3 class="gn">Your week is set</h3><p class="why">First up: ${esc(x ? x.t : "rest")}${x?.d ? `, ${when(x.d).replace(/^To/, "to")}` : ""}.</p></div><button class="go" data-x="rsend">See my week</button>`; }];
export const resetS = () => `<div class="rs1">${VIEW[R.st]()}</div>`;
export function rsclick(a, k, api) { if (a !== "check" && a.slice(0, 2) !== "rs") return false; const again = f => { api.repaint(); $(f, api.sh)?.focus({ preventScroll: true }); };
  if (a === "check") { R = { st: 0, help: new Set(), hard: "", fix: 1, pick: next(3).map(({ x }) => x.id) }; api.sheet(resetS, 1); }
  if (a === "rshelp") { R.help.has(+k) ? R.help.delete(+k) : R.help.add(+k); play("strike"); buzz("tick", "choosing"); again(`[data-x="rshelp:${k}"]`); }
  if (a === "rshard") { R.hard = R.hard === k ? "" : k; R.fix = 1; play("strike"); buzz("tick", "choosing"); again(`[data-x="rshard:${k}"]`); }
  if (a === "rsfix") { R.fix = R.fix ? 0 : 1; play("strike"); buzz("tick", "one change"); again("[data-x=rsfix]"); }
  if (a === "rspick") { const i = R.pick.indexOf(k); if (i >= 0) R.pick.splice(i, 1); else { R.pick.push(k); if (R.pick.length > max()) R.pick.shift(); } play("strike"); buzz("tick", "choosing"); again(`[data-x="rspick:${k}"]`); }
  if (a === "rsgo") { if (R.st === 1) { R.pick = R.pick.slice(0, max()); } if (R.st === 2) done(); else play("swipe"); R.st++; api.repaint(); api.sh.scrollTop = 0; $("button", $(".rs1", api.sh))?.focus({ preventScroll: true }); }
  if (a === "rsend") { G.wk = 1; api.shut(); api.go("today"); }
  return true; }
function done() { if (R.fix && R.hard === "big") { const x = first(); if (x) x.bits = tiny(x.t).map((b, i) => ({ id: `${x.id}r${Date.now()}${i}`, t: b.t, m: b.m, done: 0 })); } if (R.fix && R.hard === "forgot") PREF.at = later(); P.mission = R.pick.map(ref => ({ ref })); P.notes.push({ help: [...R.help].map(i => HELP[i]), hard: R.hard }); G.reset = 1; play("all"); buzz("done", "a new week"); tell("plan", "done"); }
