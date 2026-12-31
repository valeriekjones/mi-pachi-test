// Shared by all six looks: the same day behind every design, so a tap in one shows up in the others.
import A from "./pics.js"; import { H, S, el, $, $$, add, undo, isDone, say, DAY } from "./core.js";
import { P, missions, next, tick, tickM, when, esc, step } from "./plan.js"; import { obj, pic, again } from "./objects.js";
export { step, A, H, S, el, $, $$, DAY, P, when, esc, pic, again, isDone };
export const week = () => missions().map(m => ({ ...m, day: m.d ? when(m.d) : "This week" }));
export const soon = () => next(9).filter(({ x }) => !P.mission.some(m => m.ref === x.id)).slice(0, 3).map(({ q, x }) => ({ id: x.id, t: x.t, day: when(x.d), goal: q.n }));
export const doneN = () => DAY.filter(isDone).length;
export const TICK = `<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5" pathLength="1"/></svg>`;
// one habit. in: the picture. The whole thing is a button.
export const hab = (id, inside, c = "") => `<button class="h ${c}" data-h="${id}" style="--i:${DAY.indexOf(id)}">${inside}<span class="hn">${H[id].n}</span><span class="hc" data-say></span></button>`;
export const ob = id => `<span class="o" data-obj="${id}"></span>`;
export const wk = (f, c = "") => week().map((m, i) => `<button class="w ${c}" data-m="${m.i}" style="--i:${i}">${f(m, i)}</button>`).join("");
export const up = f => soon().map((s, i) => `<button class="u" data-s="${s.id}" style="--i:${i}">${f(s, i)}</button>`).join("");
const IC = { Home: "M4 11.5 12 4.5l8 7V20h-5.5v-5h-5v5H4Z", Today: "M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4", Map: "M9 5 3.5 7.2V19L9 16.8l6 2.2 5.5-2.2V5L15 7.2 9 5ZM9 5v11.8M15 7.2V19", Progress: "M3.5 19.5 9.5 8l3.6 6 2.4-3.5 5 9ZM9.5 8V3.5l4 1.6-4 1.6", Friends: "M8.5 11.5a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6ZM2.8 19.5c0-3.4 2.5-5.4 5.7-5.4s5.7 2 5.7 5.4M16 11.8a2.8 2.8 0 1 0-.6-5.5M16.8 14.2c2.6.2 4.4 2 4.4 5" };
const PAWD = "M50 47c-13 0-27 15-27 28 0 9 7 13 14 11 5-1 8-2 13-2s8 1 13 2c7 2 14-2 14-11 0-13-14-28-27-28ZM22 34c-6 1-9 8-7 15s8 10 13 8 7-8 5-14-6-10-11-9ZM39 14c-6 1-9 9-7 16s7 11 12 9 8-9 6-16-6-10-11-9ZM61 14c6 1 9 9 7 16s-7 11-12 9-8-9-6-16 6-10 11-9ZM78 34c6 1 9 8 7 15s-8 10-13 8-7-8-5-14 6-10 11-9Z";
export const PAWS = `<svg class="paw" viewBox="0 0 100 100" aria-hidden="true"><path d="${PAWD}"/></svg>`;
export const wim = m => `<span class="wi">${pic(m.ref ? step(m.ref)[0].i : "bowl")}${PAWS}</span>`;
export const mom = () => `<div class="mom" data-mom aria-hidden="true">${DAY.map(ob).join("")}</div>`;
export const bar = (cur = "Today", live) => `<nav class="bar" aria-label="App menu">${Object.entries(IC).map(([n, d]) => { const t = live && (live > 1 || ["Today", "Progress", "Friends"].includes(n)) ? "button" : "span"; return `<${t} ${t === "button" ? `data-pg="${n.toLowerCase()}"` : ""} ${n === cur ? 'class="cur" aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}</${t}>`; }).join("")}</nav>`;
// put the live objects in, and keep every count and tick true
export function fill(r) { $$("[data-obj]", r).forEach(e => { if (!e.firstChild) e.append(obj(e.dataset.obj)); }); }
export function refresh(r, look) {
  if (look.up) $$("[data-up]", r).forEach(e => { const h = look.up(); if (e._h !== h) { e._h = h; e.innerHTML = h; } });
  $$("[data-h]", r).forEach(e => { const id = e.dataset.h, h = H[id]; e.classList.toggle("ok", isDone(id)); e.style.setProperty("--p", Math.min(1, S.v[id] / h.g)); const c = $("[data-say]", e); if (c) c.textContent = isDone(id) ? "Done" : `${S.v[id]} of ${h.g} ${h.u}`; e.setAttribute("aria-label", `${h.n}, ${say(id)}`); });
  const M = missions(); $$("[data-m]", r).forEach(e => { const m = M.find(q => q.i == e.dataset.m), t = $("[data-t]", e); if (!m) return e.remove(); e.classList.toggle("ok", m.done); e.setAttribute("aria-pressed", m.done); if (t) t.textContent = m.t; });
  if (look.gd) $$("[data-gd]", r).forEach(e => { const h = look.gd(); if (e._h !== h) { e._h = h; e.innerHTML = h; } }); $$("[data-dn]", r).forEach(e => e.textContent = doneN()); look.sync?.(r); }
export function press(e, toast) {
  const b = e.target.closest("[data-h],[data-m],[data-s]"); if (!b) return; const { h, m, s } = b.dataset;
  if (h) { const was = S.v[h]; add(h); toast(isDone(h) ? (was === S.v[h] ? `${H[h].n} is already done today` : `${H[h].n}, done for today`) : `${H[h].n}, ${say(h)}`, () => undo(h)); }
  else if (m) { tickM(+m); const q = missions().find(x => x.i == m); toast(q.done ? "One more from this week is done" : "Back on this week's list", () => tickM(+m)); }
  else { tick(s); const x = step(s)[1]; toast(x.done ? "Step done. The next one moves up" : "Back on the list", () => tick(s)); } }
/* ---------- painted scenery ---------- */
let U = 0; export const uid = () => "g" + ++U;
export const grad = (id, st, x = "x1='0' y1='0' x2='0' y2='1'") => `<linearGradient id="${id}" ${x}>${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" ${a != null ? `stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
const n1 = n => +n.toFixed(1);
// a soft ridge line across the page
export function ridge(y, amp, f, s, w = 390, h = 900) { let d = `M-10 ${h}`; for (let x = -10; x <= w + 10; x += 10) d += `L${x} ${n1(y + Math.sin(x * f + s) * amp + Math.sin(x * f * 2.3 + s * 1.7) * amp * .42)}`; return d + `L${w + 10} ${h}Z`; }
// a mountain with a lit side, a shaded side and snow that follows the slope
export function peak(x, y, w, b, [li, sh, sn, ss], k = .3) {
  const L = x - w * .52, R = x + w * .48, h = b - y, at = (t, s) => [x + (s < 0 ? -.52 : .48) * w * t, y + h * t], [a, c] = at(k, -1), [e, f] = at(k * .82, 1), z = n1;
  const mid = `L${z(x + w * .05)} ${z(y + h * .3)}L${z(x - w * .045)} ${z(y + h * .5)}L${z(x + w * .07)} ${z(y + h * .74)}L${z(x + w * .02)} ${b}`;
  return `<path fill="${li}" d="M${x} ${y}L${z(x - w * .2)} ${z(y + h * .35)}L${z(x - w * .27)} ${z(y + h * .56)}L${L} ${b}H${R}Z"/><path fill="${sh}" d="M${x} ${y}${mid}H${R}L${z(x + w * .29)} ${z(y + h * .57)}L${z(x + w * .2)} ${z(y + h * .37)}Z"/>
  <path fill="${sn}" d="M${x} ${y}L${z(a + w * .012)} ${z(c * .98 + y * .02)}L${z(x - w * .09)} ${z(y + h * k * .74)}L${z(x - w * .05)} ${z(y + h * k * 1.12)}L${z(x + w * .012)} ${z(y + h * k * .72)}L${z(x + w * .03)} ${z(y + h * k * .5)}Z"/><path fill="${ss}" d="M${x} ${y}L${z(x + w * .03)} ${z(y + h * k * .5)}L${z(x + w * .012)} ${z(y + h * k * .72)}L${z(x + w * .06)} ${z(y + h * k * 1.04)}L${z(x + w * .09)} ${z(y + h * k * .7)}L${z(e - w * .008)} ${z(f)}Z"/>`; }
export const stars = (n, h, s = 7) => { let o = "", r = s; const R = () => (r = (r * 16807) % 2147483647) / 2147483647; R(); for (let i = 0; i < n; i++) o += `<circle cx="${n1(R() * 390)}" cy="${n1(R() * h)}" r="${n1(.5 + R() * 1.1)}" opacity="${n1(.3 + R() * .7)}"/>`; return `<g fill="#fff">${o}</g>`; };
export const cloud = (x, y, s, c, o = 1) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}" d="M0 20C2 8 16 6 21 12 25-3 48-4 53 10 64 5 77 11 78 20Z"/>`;
export const sp = (k, x, y, w, c = "", st = "") => `<img class="sp ${c}" src="${A[k]}" alt="" draggable="false" style="left:${x}px;top:${y}px;width:${w}px;${st}">`;
