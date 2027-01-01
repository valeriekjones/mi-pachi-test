// Remembers everything, on the phone first. Each thing you do is one small row with the time it changed,
// so two phones can both change things and nothing gets wiped: the newer row wins, and days, clothes and books are added together.
import { LOG, KEEP, S, DAY, shownDays, H } from "./core.js"; import { P, setNow, next, days } from "./plan.js"; import { G } from "./data.js"; import { ME } from "./me.js"; import { W, made } from "./purse.js"; import { bits } from "./coach.js"; import { relabel } from "./views.js"; import { easy } from "./sun.js"; import { PREF, setPref } from "./nudge.js"; import { isDone } from "./kit.js"; import { shown, vkeep } from "./whole.js"; import "./library.js"; import "./rooms.js"; import "./life3.js"; import "./purse.js";
// the pages with samples on them stay reachable while testing on this computer
const SAMPLE = /^(localhost|127\.)/.test(location.hostname) && /[?&]sample/.test(location.search); LOG.on = SAMPLE ? 0 : 1; LOG.today = iso(new Date());
export function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
export const doc = new Map(), BUS = { app: null, acct: null, changed: () => {}, dev: "" }; let last = 0, busy = 0, broken = 0;
const stamp = () => last = Math.max(Date.now(), last + 1), J = JSON.stringify, clone = o => JSON.parse(J(o)), id = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), b => b.toString(16).padStart(2, "0")).join("");

/* ---------- the phone's own storage ---------- */
let db = null; const LS = "mipachi-rows";
const ask = r => new Promise((f, n) => { r.onsuccess = () => f(r.result); r.onerror = () => n(r.error); });
async function open() { try { const r = indexedDB.open("mipachi", 1); r.onupgradeneeded = () => { r.result.createObjectStore("rows", { keyPath: "k" }); r.result.createObjectStore("copies", { keyPath: "day" }); }; db = await Promise.race([ask(r), new Promise((_, n) => setTimeout(() => n(new Error("slow")), 4000))]); db.onversionchange = () => db.close(); } catch { db = null; } }
async function readAll() { if (db) return ask(db.transaction("rows").objectStore("rows").getAll()); try { return JSON.parse(localStorage.getItem(LS) || "[]"); } catch { return []; } }
// all the rows of one change land together or not at all
async function write(rows) { if (!rows.length) return; if (!db) { try { localStorage.setItem(LS, J([...doc.values()])); } catch { full(); } return; }
  try { const t = db.transaction("rows", "readwrite", { durability: "strict" }), s = t.objectStore("rows"); rows.forEach(r => s.put(r)); await new Promise((f, n) => { t.oncomplete = f; t.onerror = t.onabort = () => n(t.error); }); } catch (e) { if (/Quota/.test(e?.name)) return full(); await open(); if (db && !broken++) return write(rows); full(); } broken = 0; }
let told = 0; const full = () => { if (!told++) BUS.app?.api.toast("This phone is out of space, so new things may not be kept"); };

/* ---------- from the app to rows, and back ---------- */
// photos are kept once, on their own row, and everything else points at them
const hash = s => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = (a * 33) ^ c; b = (b * 31) ^ c; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
// always the same order inside a row, because the server keeps its own order and a new order is not a change
const az = (a, b) => a[0] < b[0] ? -1 : 1, tidy = v => Array.isArray(v) ? v.map(tidy) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).sort(az).map(([k, x]) => [k, tidy(x)])) : v;
const lift = (v, o) => { if (typeof v === "string") { if (!v.startsWith("data:image")) return v; const h = hash(v); o["pic/" + h] = v; return "pic:" + h; } if (Array.isArray(v)) return v.map(x => lift(x, o)); if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined).sort(az).map(([k, x]) => [k, lift(x, o)])); return v; };
const drop = v => { if (typeof v === "string") return v.startsWith("pic:") ? doc.get("pic/" + v.slice(4))?.v || "" : v; if (Array.isArray(v)) return v.map(drop); if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, drop(x)])); return v; };
const others = () => [...doc.values()].filter(r => r.v && r.k.startsWith("soles/") && r.k !== "soles/" + BUS.dev).reduce((a, r) => a + r.v.s, 0);
const today = () => ({ done: DAY.filter(isDone), v: Object.fromEntries(DAY.map(k => [k, S.v[k]])), m: G.mood || 0, s: P.g.reduce((a, q) => a + q.s.filter(x => x.now).length, 0), f: G.foc || 0, e: made(), on: shown() ? 1 : 0 });
function flat() { const o = {}; const put = (k, v) => { o[k] = lift(v, o); };
  P.g.forEach(q => { const { s, ...g } = q; put("goal/" + q.id, g); s.forEach((x, i) => { const { now, ...y } = x; put(`step/${q.id}/${x.id}`, { ...y, i }); }); });
  put("plan", { sh: Object.keys(P.share).filter(k => P.share[k] && P.g.some(q => q.id === k)).sort(), m: P.mission, o: P.g.map(q => q.id), n: P.notes, wk: LOG.week }); put("me", KEEP.me.get()); const pg = KEEP.page.get(); delete pg.mood; delete pg.foc; put("page", pg); put("life", KEEP.life.get()); const b = KEEP.books.get(); put("books", { done: b.done, open: b.open, set: b.set }); for (const k in b.ai) put("ai/" + k, b.ai[k]);
  const r = KEEP.rooms.get(); if (r) for (const k in r) if (k !== "seed") put("room/" + k, r[k]); put("own", [...W.own]); put("soles/" + BUS.dev, { s: W.spent - others() }); const { snd, vib, feel, calm } = S; put("set/core", { snd, vib, feel, calm }); put("set/notes", { ...PREF }); const h = vkeep()?.get() || LOG.home; if (h) { put("set/home", h.set); put("home", { world: h.world, yd: h.yd, at: h.at, out: h.out, peak: h.peak, got: h.got || "" }); }
  for (const d in LOG.days) if (d < LOG.today) o["day/" + d] = LOG.days[d]; o["day/" + LOG.today] = today(); for (const m in LOG.mem) put("mem/" + m, LOG.mem[m]); return o; }
const val = k => { const r = doc.get(k); return r && r.v != null ? drop(clone(r.v)) : null; }, under = p => [...doc.values()].filter(r => r.v != null && r.k.startsWith(p)).map(r => [r.k.slice(p.length), drop(clone(r.v))]);
async function apply() { const plan = val("plan") || {}, st = {}; for (const [k, x] of under("step/")) { const i = k.indexOf("/"); (st[k.slice(0, i)] ||= []).push(x); }
  const g = under("goal/").map(([k, q]) => ({ ...q, s: (st[k] || []).sort((a, b) => a.i - b.i).map(({ i, ...x }) => ({ ...x, now: !!x.done && x.at === LOG.today })) })).filter(q => q.s.length), ord = plan.o || []; g.sort((a, b) => (ord.indexOf(a.id) + 1 || 99) - (ord.indexOf(b.id) + 1 || 99));
  if (g.length) KEEP.plan.put({ g, mission: (plan.m || []).filter(m => !m.ref || g.some(q => q.s.some(x => x.id === m.ref))), notes: plan.n }); P.share = Object.fromEntries((plan.sh || []).map(k => [k, 1])); LOG.week = plan.wk || LOG.week; G.g = Math.min(G.g || 0, Math.max(0, P.g.length - 1));
  LOG.days = Object.fromEntries(under("day/")); LOG.mem = Object.fromEntries(under("mem/")); const t = LOG.days[LOG.today]; DAY.forEach(k => { S.v[k] = t?.v?.[k] || 0; }); const pg = val("page"); if (pg) KEEP.page.put(pg); G.mood = t?.m || 0; G.foc = t?.f || 0;
  const life = val("life"); if (life) KEEP.life.put(life); const books = val("books"); if (books) KEEP.books.put({ ...books, ai: Object.fromEntries(under("ai/")) }); KEEP.rooms.put(Object.fromEntries(under("room/")));
  KEEP.purse.put({ own: val("own") || [], spent: under("soles/").reduce((a, [, x]) => a + x.s, 0) }); bank(); Object.assign(S, val("set/core") || {}); setPref(val("set/notes") || {}); const h = val("home"); if (h) { LOG.home = { ...h, set: val("set/home") || {} }; vkeep()?.put(LOG.home); } const me = val("me"); if (me) await KEEP.me.put(me); }
const bank = () => { W.bank = Object.entries(LOG.days).reduce((a, [d, x]) => a + (d < LOG.today ? x.e || 0 : 0), 0); };

/* ---------- saving ---------- */
const NODEL = /^(day|soles|mem|me$|plan$|page$|own$|home$|set|life$|books$)/;
// soft: changes the app makes by itself (moving late days along). They never beat something a person did on another phone
export async function commit(soft) { if (!BUS.app?.begun() || !P.g.length || busy) return []; const o = flat(), ch = []; for (const k in o) { const r = doc.get(k), v = J(tidy(o[k])); if (!r || J(r.v) !== v) { const n = { k, v: JSON.parse(v), at: soft && !k.startsWith("day/") ? (r?.at || 0) + 1 : stamp(), d: 1 }; doc.set(k, n); ch.push(n); } }
  for (const [k, r] of doc) if (r.v != null && !(k in o) && !NODEL.test(k)) { const n = { k, v: null, at: soft ? r.at + 1 : stamp(), d: 1 }; doc.set(k, n); ch.push(n); }
  if (ch.length) { ch.forEach(r => PEND.set(r.k, r)); await write(ch); ch.forEach(r => PEND.get(r.k) === r && PEND.delete(r.k)); if (!PEND.size) jot(1); tabs?.postMessage(ch); BUS.changed(ch); } return ch; }
// when the app closes mid-save, the last changes are jotted down at once and picked up next time
const PEND = new Map(), jot = gone => { try { gone ? localStorage.removeItem("mipachi-last") : PEND.size && localStorage.setItem("mipachi-last", J([...PEND.values()].filter(r => !r.k.startsWith("pic/")))); } catch {} };
let tm; const soon = () => { clearTimeout(tm); tm = setTimeout(commit, 250); };
["click", "submit", "change", "pointerup", "keyup"].forEach(e => document.addEventListener(e, soon, { passive: true })); setInterval(() => { turn(); commit(); }, 15000);
document.addEventListener("visibilitychange", () => { if (document.hidden) { commit(); jot(); } else turn(); }); addEventListener("pagehide", () => { commit(); jot(); });

/* ---------- putting two phones together ---------- */
const join = (a, b) => ({ ...a, ...b }), max = (a = {}, b = {}) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(k => [k, Math.max(a[k] || 0, b[k] || 0)]));
// a is older, b is newer
export function mix(k, a, b) { if (a == null || b == null) return b; if (k.startsWith("day/")) return { done: [...new Set([...a.done || [], ...b.done || []])], v: max(a.v, b.v), m: b.m || a.m, s: Math.max(a.s || 0, b.s || 0), f: Math.max(a.f || 0, b.f || 0), e: Math.max(a.e || 0, b.e || 0), on: a.on || b.on }; if (k === "own") return [...new Set([...a, ...b])]; if (k === "books") return { done: join(a.done, b.done), open: join(a.open, b.open), set: join(a.set, b.set) }; if (/^room\/(ans|words|trips|ti)$/.test(k)) return join(a, b); return b; }
const ADD = /^(day\/|own$|books$|room\/(ans|words|trips|ti)$)/;
// first = signing in on a phone that already has something on it: the account's own animal, home and settings win, goals are added
export async function receive(rows, first) { await commit(); const ch = []; for (const { k, v: v0, at } of rows) { const v = tidy(v0); last = Math.max(last, at); const c = doc.get(k); let n; if (!c || first && !ADD.test(k)) n = { k, v, at, d: 0 }; else if (c.d && ADD.test(k)) { const m = tidy(at > c.at ? mix(k, c.v, v) : mix(k, v, c.v)); n = J(m) === J(v) ? { k, v, at, d: 0 } : { k, v: m, at: stamp(), d: 1 }; } else if (at > c.at || at === c.at && J(v) !== J(c.v)) n = { k, v, at, d: 0 }; else continue; // a tie goes to the account, so both phones settle on one answer
    if (c && J(c.v) === J(n.v)) { doc.set(k, n); ch.push(n); continue; } n.x = 1; doc.set(k, n); ch.push(n); }
  const real = ch.some(n => n.x); ch.forEach(n => delete n.x); await write(ch); if (real) { stale = 1; await refresh(); } return ch.length; }
let stale = 0; export async function refresh() { if (!stale || !BUS.app || !BUS.app.on() && BUS.app.begun()) return; stale = 0; busy = 1; let late = 0; try { await apply(); late = behind(); if (late) await apply(); } finally { busy = 0; } if (late) turn(late); else BUS.app.api.redraw2(); }
// the newest day on record is before today: go back to it, so the new day starts properly
function behind() { const seen = under("day/").map(x => x[0]).sort().at(-1); if (!seen || seen >= LOG.today) return 0; const now = LOG.today; LOG.today = seen; setNow(seen); return now; }
setInterval(refresh, 1500);
let tabs = null; try { tabs = new BroadcastChannel("mipachi"); tabs.onmessage = e => { if (e.data === "gone") return location.reload(); receive(e.data); }; } catch {}

/* ---------- a new day ---------- */
const monday = d => { const x = new Date(d + "T12:00"); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return iso(x); };
export function turn(now = iso(new Date())) { if (now <= LOG.today || !BUS.app?.begun() || !P.g.length || busy) return false; commit(); const was = LOG.today; LOG.days[was] = today();
  P.g.forEach(q => q.s.forEach(x => { x.now = false; bits(x).forEach(b => { if (b.done) b.paid = 1; }); })); P.mission.forEach(m => { if (!m.ref && m.done) m.paid = 1; });
  if (was.slice(0, 7) !== now.slice(0, 7)) { if (G.dec || G.pho) LOG.mem[was.slice(0, 7)] = { t: G.dec, p: G.pho }; G.dec = G.pho = ""; const l = KEEP.life.get(); KEEP.life.put({ v: l.v, was: { ...l.v } }); }
  const rm = KEEP.rooms.get(); if (rm) { rm.fire = ""; if (monday(now) !== LOG.week) rm.votes = {}; }
  LOG.today = now; setNow(now); relabel(now); DAY.forEach(k => { S.v[k] = 0; }); Object.assign(G, { mood: 0, mopen: 0, foc: 0 }); easy(0); bank(); slip();
  if (monday(now) !== LOG.week) { LOG.week = monday(now); week(); G.reset = 0; }
  const n = shownDays(); vkeep()?.day(n && n % 7 === 0 && LOG.days[was].on); commit(1); if (BUS.app.on()) BUS.app.api.redraw2(); return true; }
// days that slipped by: the whole goal moves along, so nothing is ever late and nothing piles up
function slip() { P.g.forEach(q => { const L = q.s.filter(x => !x.done && x.d), first = L.map(x => x.d).sort()[0]; if (!first || first >= LOG.today) return; const n = -days(first), mv = d => { const t = new Date(d + "T12:00"); t.setDate(t.getDate() + n); return iso(t); }; L.forEach(x => { x.d = mv(x.d); }); const end = L.map(x => x.d).sort().at(-1); if (q.by && q.by < end) q.by = end; }); }
// what's unfinished rolls over, then the next steps fill the week up to three
function week() { const open = P.mission.filter(m => m.ref ? P.g.some(q => q.s.some(x => x.id === m.ref && !x.done)) : !m.done).slice(0, 3); for (const { x } of next(9)) if (open.length < 3 && !open.some(m => m.ref === x.id)) open.push({ ref: x.id }); P.mission = open; }

/* ---------- photos, copies, starting up ---------- */
// about 100 KB each, and the place and camera details inside the file are left behind
LOG.shrink = f => new Promise((ok, no) => { const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { const s = Math.min(1, 900 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(i.naturalWidth * s); c.height = Math.round(i.naturalHeight * s); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL("image/jpeg", .74)); }; i.onerror = () => { URL.revokeObjectURL(u); no(new Error("picture")); }; i.src = u; });
const copy = async () => { if (!db) return; try { const t = db.transaction("copies", "readwrite"), s = t.objectStore("copies"), ks = await ask(s.getAllKeys()); s.put({ day: LOG.today, rows: [...doc.values()].filter(r => !r.k.startsWith("pic/")) }); ks.filter(k => k !== LOG.today).sort().slice(0, -2).forEach(k => s.delete(k)); } catch {} };
export async function wipe() { busy = 1; BUS.left?.(); doc.clear(); try { localStorage.removeItem("mipachi-last"); localStorage.removeItem(LS); localStorage.removeItem("mp-looks1"); localStorage.removeItem("mp-pet"); if (db) { const t = db.transaction(["rows", "copies"], "readwrite"); t.objectStore("rows").clear(); t.objectStore("copies").clear(); await new Promise(f => { t.oncomplete = t.onerror = f; }); } } catch {} tabs?.postMessage("gone"); }
export const mine = () => { const o = {}; for (const [k, r] of doc) if (r.v != null) o[k] = r.v; return o; };
if (!SAMPLE) LOG.boot = async app => { BUS.app = app; app.api.redraw2 = () => app.draw(); if (BUS.acct) app.api.acct = BUS.acct; try { BUS.dev = localStorage.getItem("mipachi-dev") || id(); localStorage.setItem("mipachi-dev", BUS.dev); } catch { BUS.dev = id(); }
  P.g = []; P.mission = []; P.share = {}; KEEP.life.put({}); LOG.week = monday(LOG.today); setNow(LOG.today); relabel(LOG.today); setPref({ on: 0 }); await open(); let rows = await readAll().catch(() => []);
  try { const L = JSON.parse(localStorage.getItem("mipachi-last") || "[]").filter(r => !(rows.find(q => q.k === r.k)?.at >= r.at)); rows = [...rows.filter(q => !L.some(r => r.k === q.k)), ...L]; await write(L); jot(1); } catch {}
  for (const r of rows) { doc.set(r.k, r); last = Math.max(last, r.at); } app.back = behind(); if (rows.length) await load();
  if (P.g.length) { app.draw(); if (app.back) turn(app.back); copy(); navigator.storage?.persist?.().catch(() => {}); } else app.newbie(); await LOG.after?.(); };
async function load() { try { await apply(); } catch (e) { console.error(e); if (!db) return; const L = await ask(db.transaction("copies").objectStore("copies").getAll()).catch(() => []); for (const c of L.reverse()) { try { const pics = [...doc.values()].filter(r => r.k.startsWith("pic/")); doc.clear(); [...pics, ...c.rows].forEach(r => doc.set(r.k, r)); await apply(); return; } catch {} } } }

/* ---------- for the account ---------- */
export const dirty = () => [...doc.values()].filter(r => r.d).sort((a, b) => a.k.startsWith("pic/") - b.k.startsWith("pic/"));
// the account is gone: everything counts as not saved anywhere else again
export const unsaved = () => { doc.forEach(r => { r.d = 1; }); return write([...doc.values()]); };
export async function clean(L) { const ok = L.filter(r => doc.get(r.k) === r); ok.forEach(r => { r.d = 0; }); await write(ok); }
