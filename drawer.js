// This week rests in a drawer at the bottom of Today. Tap it, pull it up, or keep scrolling and it opens.
import { $, $$, pic, TICK } from "./kit.js"; import { G } from "./data.js"; import { play, buzz } from "./core.js"; import { missions, step } from "./plan.js";
export const drawer = inner => `<div class="scm" data-x="wkd" aria-hidden="true"></div><section class="wkp" data-wk aria-label="This week"><button class="hdl" data-x="wkd" aria-expanded="false"><u></u><b>This week</b><span class="pk3" data-pk aria-hidden="true"></span><small data-w0></small><svg class="chv" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7"/></svg></button><div class="wkb" data-wkb>${inner}</div></section>`;
// Progress: the panel rests in the bottom third, and pulls up for the rest
export const panel = (top, more, label) => `<div class="scm" data-x="wkd" aria-hidden="true"></div><section class="pnl" data-wk aria-label="${label}"><button class="hdl" data-x="wkd" aria-expanded="false" aria-label="Show more"><u></u><svg class="chv" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7"/></svg></button><div class="pnb" data-wkb><div ${top}></div><div class="mo2" ${more} data-mo2></div></div></section>`;
export const peek = () => missions().map(m => `<span class="${m.done ? "ok" : ""}">${pic(m.ref ? step(m.ref)[0].i : "bowl")}<i>${TICK}</i></span>`).join("");
export function paintDrawer(r) {
  const w = $("[data-wk]", r); if (!w) return;
  const on = !!G.wk && r.id === "scr"; w.classList.toggle("op", on); $(".scm", r).classList.toggle("op", on); $(".hdl", w).setAttribute("aria-expanded", on); ($("[data-mo2]", w) || $("[data-wkb]", w)).inert = !on; if (w.classList.contains("pnl")) $(".hdl", w).setAttribute("aria-label", on ? "Show less" : "Show more");
  if (r.id === "scr") $$(".sky,.mdw,.hbs,.asks,.gs,.arc6", r).forEach(e => e.inert = on);
}
export function setDrawer(v, api) {
  v = v ? 1 : 0; if (v === (G.wk || 0)) return;
  G.wk = v; paintDrawer(api.scr); const b = $("[data-wkb]", api.scr); if (b && !v) b.scrollTop = 0;
  play(v ? "swipe" : "strike"); buzz("tick", v ? "pulling it up" : "putting it down");
}
// pulling it with a finger or mouse, and scrolling past the end of the page
export function drag(api) {
  const s = api.scr; let y0 = null, x0 = 0, from = 0, end = 0, sum = 0, last = 0, moved = 0;
  const has = () => $("[data-wk]", s), atEnd = () => s.scrollTop + s.clientHeight >= s.scrollHeight - 3;
  s.addEventListener("pointerdown", e => {
    moved = 0; y0 = null; if (!has()) return;
    const touch = e.pointerType === "touch", b = $("[data-wkb]", s); y0 = e.clientY; x0 = e.clientX;
    from = e.target.closest(".hdl") ? 1 : !touch ? 0 : G.wk ? +(b.contains(e.target) && b.scrollTop < 1) : +atEnd();
  });
  const fin = e => {
    if (y0 === null || !from) return;
    const d = e.clientY - y0; y0 = null; if (Math.abs(d) < 26 || Math.abs(e.clientX - x0) > Math.abs(d)) return;
    if (d < 0 && !G.wk || d > 0 && G.wk) { moved = 1; setTimeout(() => moved = 0, 400); setDrawer(d < 0, api); }
  };
  s.addEventListener("pointermove", e => { if (from && y0 !== null && Math.abs(e.clientY - y0) > 40) fin(e); });
  s.addEventListener("pointerup", fin); s.addEventListener("pointercancel", () => y0 = null);
  s.addEventListener("click", e => { if (moved) { moved = 0; e.stopPropagation(); e.preventDefault(); } }, true);
  s.addEventListener("wheel", e => {
    if (!has()) return;
    const n = Date.now(); if (n - last > 260) sum = 0; last = n; if (n - end < 700) return;
    const b = $("[data-wkb]", s); sum = (G.wk ? e.deltaY < 0 && b.scrollTop < 1 : e.deltaY > 0 && atEnd()) ? sum + Math.abs(e.deltaY) : 0;
    if (sum > 90) { sum = 0; end = n; setDrawer(!G.wk, api); }
  }, { passive: true });
}
