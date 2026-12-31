// The goals behind every page: each goal has dated steps. Finishing one anywhere updates Today, Progress, Friends and the weekly mission.
import { S, CATS, LOG, KEEP, tell, play, buzz } from "./core.js";
const GOALS = [2, 5, 8].map(d => ({ d }));
export let NOW = "2026-12-28"; export const setNow = d => { NOW = d; }; export const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const plus = n => { const d = new Date(NOW + "T12:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const days = d => Math.round((new Date(d + "T12:00") - new Date(NOW + "T12:00")) / 864e5);
export const when = d => { if (!d) return "No date"; const n = days(d); if (n === 0) return "Today"; if (n === 1) return "Tomorrow"; if (n > 1 && n < 7) return new Date(d + "T12:00").toLocaleDateString("en-US", { weekday: "long" }); const [, m, x] = d.split("-"); return `${MON[m - 1]} ${+x}`; };
const g = (id, area, i, n, why, by, steps, x = {}) => ({ id, area, i, n, why, by, s: steps.map(([t, d, done], k) => ({ id: id + k, t, d: d === null ? null : plus(d), done: !!done })), ...x });
const fresh = () => [
  g("port", "work", "laptop", "Finish my portfolio", "So I can apply for jobs I actually want.", plus(33), [["Make one folder", -9, 1], ["Drop in five pieces", -5, 1], ["Pick my best three pieces", 0], ["Write two lines about one piece", 3], ["Lay out one page", 8], ["Finish all three", 15], ["Ask one person what's unclear", 20], ["Fix it", 26], ["Send the link to someone", 33]], { link: 0, focus: 1, cue: "I finish my morning coffee", act: "I open the folder", small: "Just look at one piece" }),
  g("speak", "work", "target", "Speak up in meetings", "I have good ideas and I keep them to myself.", plus(38), [["Write one question for Monday", 6], ["Ask it out loud", 7], ["Share one update without being asked", 16]]),
  g("walk", "body", "shoe", "Walk three days a week", "I sleep better and I'm less snappy.", plus(47), [["Shoes by the door", -20, 1], ["Walk to the corner and back", -18, 1], ["Pick my three days", -14, 1], ["Walk for ten minutes", -9, 1], ["Walk with music I love", -4, 1], ["Walk three days", 5], ["Try a new route", 12], ["Walk for 30 minutes", 23], ["Walk with a friend", 30]], { link: 1, focus: 1, cue: "I finish lunch", act: "I put my shoes on", small: "Walk to the corner" }),
  g("save", "money", "money", "Save my first $500", "One flat tire shouldn't ruin my month.", plus(64), [["Check my balance", -40, 1], ["Name what I'm saving for", -38, 1], ["Open a savings spot", -33, 1], ["Move the first $10", -30, 1], ["Set up an automatic transfer", -25, 1], ["Cancel one thing", -20, 1], ["Reach $100", -12, 1], ["Reach $250", -2, 1], ["Reach $400", 18], ["Reach $500", 46]], { link: 2 }),
  g("friends", "people", "phone", "See my friends more", "I miss them, and texting isn't the same.", plus(28), [["Text June about Saturday", 1], ["Pick a place", 3], ["Put the next one on the calendar", 6]], { cue: "I sit down on the bus", act: "I text one friend", small: "Send a photo" }),
  g("calm", "home", "bask", "A bedroom I like waking up in", "It's the first thing I see every day.", plus(20), [["Clear the chair", 2], ["Fill one bag to donate", 9], ["Hang the two pictures", 20]])];
export const P = { g: fresh(), mission: [], share: { port: 1, walk: 1 }, notes: [] };
const base = () => [{ ref: "port2" }, { ref: "friends0" }, { t: "Cook at home on Wednesday", done: false }];
P.mission = base(); export const resetPlan = () => { P.g = fresh(); P.mission = base(); P.notes = []; P.share = { port: 1, walk: 1 }; GOALS.forEach((q, i) => q.d = [2, 5, 8][i]); };
// steps finished today, by part of life
export const nowIn = k => P.g.filter(q => q.area === k).flatMap(q => q.s).filter(x => x.done && x.now).length;
export const PAST = [["Week of December 14", 3, "Walked in the snow with June.", "Said yes to too much on Thursday.", "Walk with music, reach $250, call Grandma"], ["Week of December 7", 2, "Opened the folder at last.", "Slept badly.", "Drop in five pieces, cancel one thing"], ["November", 3, "Started saving, and it stuck.", "Dark evenings.", "Three words: steady, warm, early"]];
export const cnt = q => q.s.filter(x => x.done).length;
// the mountain pages count steps, so the two stay in step
export const sync = () => P.g.forEach(q => { if (q.link === undefined) return; const o = GOALS[q.link]; let c = cnt(q); while (c < o.d) { const x = q.s.find(s => !s.done); if (!x) break; x.done = true; c++; } while (c > o.d) { const x = q.s.filter(s => s.done).at(-1); x.done = false; c--; } });
export const step = id => { for (const q of P.g) { const x = q.s.find(s => s.id === id); if (x) return [q, x]; } return []; };
export const mis = m => { if (!m.ref) return m; const [q, x] = step(m.ref); return x ? { ref: m.ref, t: x.t, done: x.done, d: x.d, area: q.area } : { t: "", done: false }; };
export const missions = () => P.mission.map((m, i) => ({ ...mis(m), i })).filter(m => m.t);
export function tick(id) { const [q, x] = step(id); if (!x) return; x.done = x.now = !x.done; if (LOG.on) x.at = x.done ? NOW : null; const all = x.done && q.s.every(s => s.done), big = x.done && P.mission.some(m => m.ref === id) && missions().every(m => m.done); if (q.link !== undefined) GOALS[q.link].d = cnt(q); play(all || big ? "all" : x.done ? "stamp" : "strike"); if (x.done && !all && !big) play("done"); buzz(all || big ? "all" : x.done ? "done" : "tick", all ? "a finished goal" : big ? "a finished mission" : x.done ? "a finished step" : "taking it back"); tell("plan", all || big ? "party" : x.done ? "done" : "undo"); }
export function tickM(i) { const m = P.mission[i]; if (m.ref) return tick(m.ref); m.done = !m.done; const big = m.done && missions().every(q => q.done); play(big ? "all" : m.done ? "done" : "strike"); buzz(big ? "all" : m.done ? "done" : "tick", big ? "a finished mission" : m.done ? "a finished step" : "taking it back"); tell("plan", big ? "party" : m.done ? "done" : "undo"); }
// what's next: the first open step of each goal, soonest first, focus goals before the rest on the same day
export const next = (n = 9) => P.g.map(q => { const x = q.s.find(s => !s.done); return x && { q, x }; }).filter(Boolean).sort((a, b) => (a.x.d || "9") < (b.x.d || "9") ? -1 : (a.x.d || "9") > (b.x.d || "9") ? 1 : (b.q.focus || 0) - (a.q.focus || 0)).slice(0, n);
export const areas = () => { const o = {}; P.g.forEach(q => (o[q.area] ||= []).push(q)); return Object.entries(o).map(([k, l]) => ({ k, l, n: l.reduce((a, q) => a + q.s.length, 0), d: l.reduce((a, q) => a + cnt(q), 0) })); };
export const col = k => CATS[k].c;
KEEP.plan = { get: () => P, put: o => { P.g = o.g; P.mission = o.mission || []; P.notes = o.notes || []; P.share = {}; } };
