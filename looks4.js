import { A, H, S, DAY, hab, ob, wk, up, bar, TICK, pic, sp, esc, uid, grad, ridge, stars, cloud, $, $$, isDone, again } from "./kit.js";
const N = { water: "Water", walk: "Walk", read: "Read", breathe: "Breathe", tidy: "Tidy", sleep: "Sleep" };

/* 10. Bloom: today is one flower. Each petal fills from the middle out. */
const PC = { water: "#1E8FE0", walk: "#FF5A4F", read: "#8A4FE0", breathe: "#12A594", tidy: "#F59A00", sleep: "#3B49C4" };
const PET = "M0 0C-30 -34 -66 -84 -58 -128C-52 -162 -24 -176 0 -176C24 -176 52 -162 58 -128C66 -84 30 -34 0 0Z";
const bloom = { id: "bloom", n: "Bloom", sw: [], line: "Today is one big flower", fun: "Tap a petal and color floods out from the middle. Finish all six and it’s in full bloom.",
  z: ["Six see-through petals that fill up", "Three leaves on the stem", "Little buds in the grass"], bg: "#D9F6F1",
  up: () => up((s, i) => `${pic("f" + [4, 1, 5][i] + "1")}<small>${s.day}</small><span>${esc(s.t)}</span>`),
  html() { const a = uid(), I = DAY.map(() => uid()); return `<div class="b1"><svg class="bgs" viewBox="0 0 390 930" height="930" aria-hidden="true"><defs>${grad(a, [[0, "#9BE4EE"], [.55, "#E3F8F4"], [1, "#CDEFC8"]])}${DAY.map((id, i) => `<clipPath id="${I[i]}"><path d="${PET}"/></clipPath>`).join("")}</defs><rect width="390" height="930" fill="url(#${a})"/>${cloud(-10, 120, 1, "#fff", .7)}${cloud(320, 86, 1, "#fff", .7)}
  <path d="M195 300C195 420 214 520 200 620S194 740 196 800" fill="none" stroke="#2E9A5B" stroke-width="11" stroke-linecap="round"/><path d="${ridge(748, 9, .02, 1, 390, 930)}" fill="#7CCB74"/><path d="${ridge(776, 7, .024, 3, 390, 930)}" fill="#4FAE62"/>
  <g transform="translate(195 292)">${DAY.map((id, i) => `<g class="pt" data-h="${id}" style="--c:${PC[id]};--r:${i * 60}deg"><path d="${PET}" fill="#fff" fill-opacity=".45"/><g clip-path="url(#${I[i]})"><circle class="fl2" r="182"/></g><path d="${PET}" fill="${PC[id]}" fill-opacity=".2" stroke="${PC[id]}" stroke-width="2.5"/><path d="M0 -30V-60" stroke="#fff" stroke-width="2" opacity=".7"/></g>`).join("")}<circle r="47" fill="#FFC928"/><circle r="47" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 8" stroke-linecap="round" transform="scale(.86)"/></g></svg>
  <h2>Monday in bloom</h2><p class="dt">December 28</p><p class="cn"><b data-dn></b><span>of 6</span></p>
  ${DAY.map((id, i) => { const g = i * 60 * Math.PI / 180; return `<button class="h" data-h="${id}" style="left:${(195 + Math.sin(g) * 124).toFixed(0)}px;top:${(292 - Math.cos(g) * 124).toFixed(0)}px"><span class="hn">${N[id]}</span><span class="hc" data-sh></span></button>`; }).join("")}
  <section class="wks" aria-label="This week's three">${wk((m, i) => `<svg viewBox="0 0 190 92" preserveAspectRatio="none" aria-hidden="true"><path class="lf" d="M4 74C10 22 70 2 128 6 162 8 182 14 187 18 184 58 140 90 82 88 42 87 18 82 4 74Z"/></svg><b data-t>${esc(m.t)}</b><small>${m.day}</small>`)}</section>
  ${pic("b-andes", "pch")}<section class="ups" aria-label="Coming up"><h3>Coming up</h3><div data-up></div></section></div>${bar()}`; },
  sync(r) { $$("[data-sh]", r).forEach(e => { const id = e.parentNode.dataset.h; e.textContent = isDone(id) ? "Done" : `${S.v[id]} of ${H[id].g}`; }); } };

/* 11. Lily pond: tap a pad, the water answers. */
const koi = c => `<svg class="ko" viewBox="0 0 120 60" aria-hidden="true"><path class="tl" d="M28 30C16 20 8 8 2 10 6 22 6 38 2 50 10 52 18 40 28 30Z"/><path class="bd" d="M22 30C40 10 76 6 100 18 112 24 114 36 100 42 76 54 40 50 22 30Z"/><path class="sp2" d="M52 13c10 6 12 14 4 20-8-2-14-8-14-14ZM78 46c-8-6-6-14 2-16 8 2 10 8 8 13Z"/><path class="bd" d="M62 12C58 2 48 -2 44 2ZM62 48C58 58 48 62 44 58Z"/><circle cx="100" cy="25" r="2.6" fill="#10212B"/></svg>`;
const POS = [[92, 176], [284, 206], [108, 334], [294, 368], [96, 494], [282, 528]];
const pond = { id: "pond", n: "Lily pond", sw: [], line: "Clear water, lily pads and three koi", fun: "Every tap sends ripples across the water. Finish a habit and a lily opens on its pad.",
  z: ["Six lily pads", "Three koi that turn gold", "Smooth stones at the edge"], bg: "#0C8A97",
  up: () => up(s => `<small>${s.day}</small><span>${esc(s.t)}</span>`),
  html() { const a = uid(), g = uid(); return `<div class="o1"><svg class="bgs" viewBox="0 0 390 1010" height="1010" aria-hidden="true"><defs>${grad(a, [[0, "#1FB5B5"], [.45, "#0B8493"], [1, "#075268"]])}<radialGradient id="${g}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#8ED86A"/><stop offset=".7" stop-color="#3FA653"/><stop offset="1" stop-color="#2A8449"/></radialGradient></defs><rect width="390" height="1010" fill="url(#${a})"/><g fill="none" stroke="#fff" stroke-linecap="round" class="shm">${[...Array(17)].map((_, i) => `<path opacity="${.1 + i % 3 * .05}" stroke-width="${2 + i % 2}" d="M${(i * 97) % 380 - 20} ${96 + i * 41}q22 -9 44 0t44 0${i % 2 ? "t44 0" : ""}"/>`).join("")}</g>
  ${POS.map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 57 - 20})"><path transform="translate(5 9)" d="M0 0L64 -20A67 67 0 1 0 64 20Z" fill="#043F4F" opacity=".35"/><path d="M0 0L64 -20A67 67 0 1 0 64 20Z" fill="url(#${g})"/><path d="M0 0L-60 -18M0 0L-62 14M0 0L-34 -52M0 0L-30 54M0 0L16 -62M0 0L18 60" stroke="#D5F5A8" stroke-opacity=".5" stroke-width="2"/></g>`).join("")}</svg>
  <h2>Still water</h2><p class="dt">Monday, December 28</p>
  ${DAY.map((id, i) => `<button class="h" data-h="${id}" style="left:${POS[i][0]}px;top:${POS[i][1]}px">${ob(id)}<img class="lil" src="${A["f62"]}" alt=""><span class="hn">${N[id]}</span><span class="hc" data-say></span></button>`).join("")}
  <section class="wks"><h3>This week</h3>${wk((m, i) => `${koi()}<b data-t>${esc(m.t)}</b><small>${m.day}</small>`)}</section>
  <section class="ups"><h3>Coming up</h3><div data-up></div></section></div>${bar()}`; },
  sync() {}, hit(r, id) { const i = DAY.indexOf(id); if (i < 0) return; const w = document.createElement("i"); w.className = "rip"; w.style.left = POS[i][0] + "px"; w.style.top = POS[i][1] + "px"; w.innerHTML = "<u></u><u></u><u></u>"; $(".o1", r).append(w); setTimeout(() => w.remove(), 1900); } };

/* 12. Star map: finish the day and a llama appears in the stars. */
const ST = { breathe: [64, 214], sleep: [146, 146], read: [208, 292], tidy: [326, 268], walk: [300, 446], water: [136, 446] };
// each habit draws the line that starts at its star
const SEG = { sleep: "M146 146C166 170 164 232 176 262 184 280 196 290 208 292", read: "M208 292C250 276 296 280 326 268", tidy: "M326 268C336 320 306 352 306 384L300 446", walk: "M300 446L280 446C282 412 276 394 262 376 230 388 206 386 176 374L166 446 136 446", water: "M136 446C140 392 130 350 126 316 122 282 122 258 118 236", breathe: "M118 236C98 238 78 232 64 214 70 194 96 184 112 180L112 146 124 172 146 146" };
const sky = { id: "stars", n: "Star map", sw: [], line: "Your day is a constellation", fun: "Each habit draws part of the picture. Finish the day and see who’s up there.",
  z: ["Six stars, joined by light", "Three moons, from new to full", "Written along the horizon"], bg: "#0D1B4C",
  up: () => up(s => `<small>${s.day}</small><span>${esc(s.t)}</span>`),
  html() { const a = uid(), b = uid(), c = uid(); return `<div class="s1"><svg class="bgs" viewBox="0 0 390 940" height="940" aria-hidden="true"><defs>${grad(a, [[0, "#0A1440"], [.5, "#1B3F86"], [.8, "#23697F"], [1, "#4FA79A"]])}${grad(b, [[0, "#6CF0C2", 0], [.5, "#6CF0C2", .5], [1, "#6CF0C2", 0]])}<filter id="${c}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="390" height="940" fill="url(#${a})"/><path d="M-10 330C80 250 150 380 250 300S360 210 400 250V470C330 420 270 520 180 480S40 470 -10 540Z" fill="url(#${b})" opacity=".5"/>${stars(120, 640, 17)}
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">${Object.values(SEG).map(d => `<path d="${d}" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray=".5 8"/>`).join("")}${Object.entries(SEG).map(([id, d]) => `<g data-h="${id}" class="sg"><path pathLength="100" d="${d}" stroke="#8CFFD8" stroke-width="8" opacity=".45" filter="url(#${c})"/><path pathLength="100" d="${d}" stroke="#fff" stroke-width="3"/></g>`).join("")}</g><circle class="ey" cx="100" cy="203" r="4" fill="#fff"/>
  <path d="${ridge(868, 12, .017, 2, 390, 940)}" fill="#12434F"/><path d="${ridge(896, 9, .02, 4, 390, 940)}" fill="#0B2F3B"/></svg>
  <h2 data-ttl></h2><p class="dt">Monday, December 28</p>
  ${DAY.map(id => `<button class="h k${id}" data-h="${id}" style="left:${ST[id][0]}px;top:${ST[id][1]}px"><i></i>${ob(id)}<span class="tx"><span class="hn">${N[id]}</span><span class="hc" data-sh></span></span></button>`).join("")}
  <section class="wks" aria-label="This week's three">${wk(m => `<i></i><b data-t>${esc(m.t)}</b><small>${m.day}</small>`)}</section><section class="ups"><h3>Coming up</h3><div data-up></div></section>${pic("s-andes", "pch")}${sp("h-andes", 290, 836, 78, "nt")}${sp("tree1", 14, 844, 66, "nt")}</div>${bar()}`; },
  sync(r) { const n = DAY.filter(isDone).length; $("[data-ttl]", r).textContent = n === 6 ? "There’s your llama" : n > 3 ? "Someone’s up there" : "Draw it in stars"; r.classList.toggle("full", n === 6); $$("[data-sh]", r).forEach(e => { const id = e.closest("[data-h]").dataset.h; e.textContent = isDone(id) ? "Done" : `${S.v[id]} of ${H[id].g}`; }); } };
export default [bloom, pond, sky];
