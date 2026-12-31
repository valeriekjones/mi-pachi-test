// Soles: you earn them by finishing things, and spend them on clothes and decorating. Nothing you own is ever taken away.
import { P } from "./plan.js"; import { G } from "./data.js"; import { DAY, LOG, KEEP } from "./core.js"; import { isDone } from "./kit.js"; import { bits } from "./coach.js"; import { ME } from "./me.js";
export const PAY = { step: 10, habit: 5, bit: 2 }, W = { spent: 0, bank: 0, own: new Set(["c", "w1"]), stage: null };
const START = { 0: 320, 1: 90, 2: 40 };
export const made = () => P.g.reduce((a, q) => a + q.s.reduce((b, x) => b + (x.now ? PAY.step : 0) + bits(x).filter(t => t.done && !t.paid).length * PAY.bit, 0), 0) + P.mission.filter(m => !m.ref && m.done && !m.paid).length * PAY.step + DAY.filter(isDone).length * PAY.habit;
let first = null; export const bal = () => { if (LOG.on) return Math.max(0, START[2] + W.bank + made() - W.spent); const g = G.fresh || 0; if (W.stage !== g) { W.stage = g; W.spent = 0; first = g === 2 ? 0 : made(); } return Math.max(0, START[g] + made() - first - W.spent); };
export const spend = n => { bal(); W.spent += n; }, owns = k => W.own.has(k) || k === ME.w, buy = (k, n) => { if (owns(k)) return true; if (n > bal()) return false; spend(n); W.own.add(k); return true; };
KEEP.purse = { get: () => ({ spent: W.spent, own: [...W.own] }), put: o => { W.spent = o.spent || 0; W.own = new Set(["c", "w1", ...(o.own || [])]); } };
