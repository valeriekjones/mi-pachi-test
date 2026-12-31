// Things you can turn: a springy angle, a drag, and a snap to the nearest stop. A tap always works too.
import { $, $$, H, S, isDone } from "./kit.js"; import { still } from "./core.js";
export const lab = (b, id) => { if (!b) return; b.dataset.h = id; $("[data-nm]", b).textContent = H[id].n; $("[data-say]", b).textContent = isDone(id) ? "Done for today" : `${S.v[id]} of ${H[id].g} ${H[id].u}`; b.classList.toggle("ok", isDone(id)); b.style.setProperty("--p", S.v[id] / H[id].g); b.setAttribute("aria-label", `${H[id].n}, ${S.v[id]} of ${H[id].g} ${H[id].u}`); };
export function turner(st, step, place) {
  let raf; const go = r => { cancelAnimationFrame(raf); if (still()) { st.a = st.to; return place(r); } const f = () => { st.a += (st.to - st.a) * .16; if (Math.abs(st.to - st.a) < .05) st.a = st.to; place(r); if (st.a !== st.to && r.isConnected) raf = requestAnimationFrame(f); }; f(); };
  return { go, by(r, n) { st.to = Math.round(st.to / step + n) * step; go(r); },
    drag(r, zone, per) { let s = null, moved = 0; zone.addEventListener("pointerdown", e => { if (e.button) return; s = { x: e.clientX, y: e.clientY, a: st.a }; moved = 0; });
      zone.addEventListener("pointermove", e => { if (!s) return; const d = per(e.clientX - s.x, e.clientY - s.y); if (!moved && Math.abs(d) < 4) return; if (!moved) { moved = 1; try { zone.setPointerCapture(e.pointerId); } catch (x) {} } cancelAnimationFrame(raf); st.a = st.to = s.a + d; place(r); });
      const up = () => { if (!s) return; s = null; if (moved) { st.to = Math.round(st.a / step) * step; go(r); setTimeout(() => moved = 0, 60); } }; zone.addEventListener("pointerup", up); zone.addEventListener("pointercancel", up);
      zone.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true); } }; }
