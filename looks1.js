import { A, H, DAY, week, soon, hab, ob, wk, up, bar, TICK, pic, sp, esc, uid, grad, ridge, peak, stars, cloud, $, $$, isDone } from "./kit.js";

/* 1. Evening window: a night scene you look out at. Lanterns for the week, a quiet list in the hills, habits on the windowsill. */
const evening = { id: "evening", n: "Evening window", sw: ["#0B2B3C", "#2F7F86", "#F4B08A"], line: "Dark teal night, lantern light, storybook lettering",
  z: ["Real objects on your windowsill", "Three lanterns that light up", "A quiet list, no buttons in sight"], bg: "#0A2230",
  up: () => up(s => `<i>${s.day}</i><span>${esc(s.t)}</span>`),
  html() { const a = uid(), b = uid(), c = uid(), d = uid(); return `<div class="scn"><svg class="bgs" viewBox="0 0 390 640" height="640" aria-hidden="true"><defs>${grad(a, [[0, "#071C2B"], [.38, "#0F4453"], [.66, "#3E8287"], [.86, "#F0B08C"]])}<radialGradient id="${b}"><stop offset="0" stop-color="#FFE9C9" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9C9" stop-opacity="0"/></radialGradient>${grad(c, [[0, "#123F49"], [1, "#0A2833"]])}${grad(d, [[0, "#0D3440"], [1, "#071F2A"]])}</defs>
  <rect width="390" height="640" fill="url(#${a})"/>${stars(74, 330, 11)}<circle cx="318" cy="76" r="64" fill="url(#${b})"/><path d="M322 50a27 27 0 1 0 21 43 23 23 0 0 1-21-43Z" fill="#FFF1D8"/>
  ${peak(82, 372, 280, 580, ["#357680", "#2A6570", "#8DBBBB", "#6A9DA2"], .24)}${peak(316, 330, 330, 580, ["#3A7E87", "#2D6A75", "#9AC5C3", "#72A6A9"], .22)}
  <path d="${ridge(438, 15, .017, 1, 390, 640)}" fill="#256069"/><path d="${ridge(462, 13, .02, 3.4, 390, 640)}" fill="#194E59"/><path d="${ridge(498, 9, .022, .4, 390, 640)}" fill="url(#${c})"/></svg>
  ${sp("h-andes", 268, 452, 74, "nt")}${sp("tree0", 336, 448, 70, "nt")}${sp("tree1", 128, 462, 56, "nt")}<i class="gl" style="left:280px;top:486px"></i>${pic("b-andes", "pch")}
  <h2>Good evening</h2><p class="dt">Monday, December 28</p>
  <svg class="rope" viewBox="0 0 390 60" aria-hidden="true"><path d="M-6 6Q65 52 130 30T262 30 396 4" fill="none" stroke="#E9C7A0" stroke-width="2"/></svg>
  <section class="wks" aria-label="This week's three">${wk(m => `<span class="ln">${pic("lant0")}${pic("lant1", "on")}</span><b data-t>${esc(m.t)}</b><small>${m.day}</small>`)}</section>
  <section class="ups"><h3>Coming up</h3><div data-up></div></section></div>
  <section class="sill" aria-label="Every day"><div class="rw1">${DAY.slice(0, 3).map(i => hab(i, ob(i))).join("")}</div><div class="rw1">${DAY.slice(3).map(i => hab(i, ob(i))).join("")}</div></section>${bar()}`; } };

/* 2. Trail: the whole page is one hike. Camp at the bottom, the next steps along the path, flags at the top. */
const trail = { id: "trail", n: "Trail", sw: ["#CFEBF2", "#6FB06A", "#1D4A3A"], line: "Daylight greens, park sign lettering, one long hike",
  z: ["Your gear, laid out at camp", "Three summits with flags", "Stones along the path"], bg: "#5E9F5B",
  up: () => up((s, i) => `<i></i><span><small>${s.day}</small>${esc(s.t)}</span>`),
  html() { const a = uid(), b = uid(), c = uid(), d = uid(); return `<div class="map"><svg class="bgs" viewBox="0 0 390 1190" height="1190" aria-hidden="true"><defs>${grad(a, [[0, "#8FD0E6"], [1, "#E9F6EE"]])}${grad(b, [[0, "#8CC47A"], [1, "#6FB06A"]])}${grad(c, [[0, "#A9D488"], [1, "#7DBA6D"]])}${grad(d, [[0, "#7DBB68"], [1, "#5E9F5B"]])}</defs>
  <rect width="390" height="460" fill="url(#${a})"/>${cloud(14, 128, .8, "#fff", .8)}${cloud(318, 40, .8, "#fff", .8)}
  ${peak(196, 168, 330, 470, ["#8FAFA6", "#6E958F", "#fff", "#D5E6E6"], .24)}${peak(66, 236, 270, 480, ["#7DA795", "#5E8C7E", "#fff", "#D5E6E6"], .2)}${peak(326, 222, 270, 480, ["#86AE9A", "#669483", "#fff", "#D5E6E6"], .2)}
  <path d="${ridge(434, 16, .016, 2, 390, 1190)}" fill="#93C77E"/><path d="${ridge(530, 17, .014, 4.6, 390, 1190)}" fill="url(#${c})"/><path d="${ridge(664, 14, .017, 1.2, 390, 1190)}" fill="url(#${b})"/><path d="${ridge(800, 9, .018, 3, 390, 1190)}" fill="url(#${d})"/>
  <path d="M120 824C280 822 348 806 348 760S300 706 195 700 40 684 40 638 90 588 195 582 348 562 348 516 300 474 214 468 154 424 196 382" fill="none" stroke="#3f7a4a" stroke-opacity=".28" stroke-width="27" stroke-linecap="round" transform="translate(0 4)"/><path class="pth" d="M120 824C280 822 348 806 348 760S300 706 195 700 40 684 40 638 90 588 195 582 348 562 348 516 300 474 214 468 154 424 196 382" fill="none" stroke="#FBF3DC" stroke-width="22" stroke-linecap="round"/><path d="M120 824C280 822 348 806 348 760S300 706 195 700 40 684 40 638 90 588 195 582 348 562 348 516 300 474 214 468 154 424 196 382" fill="none" stroke="#D9C79B" stroke-width="2.5" stroke-dasharray="2 11" stroke-linecap="round"/></svg>
  ${sp("tree1", 8, 486, 86)}${sp("tree0", 312, 596, 88)}${sp("tree2", 4, 708, 80)}${sp("h-andes", 238, 392, 84)}${sp("bush", 326, 446, 64)}${sp("bush", 66, 430, 60)}${sp("tent", 276, 806, 100)}${sp("fire1", 196, 838, 66)}${pic("b-andes", "pch")}
  <h2>Monday’s hike</h2><p class="dt">December 28. <b data-dn></b> of 6 packed at camp</p>
  <section aria-label="This week's three" class="tops">${wk(m => `<span class="fg">${pic("flag1")}${pic("flag0", "on")}</span><b data-t>${esc(m.t)}</b><small>${m.day}</small>`)}</section>
  <section aria-label="Coming up" data-up class="ups"></section>
  <section class="camp" aria-label="Every day"><h3>Base camp, every day</h3><div>${DAY.map(i => hab(i, ob(i))).join("")}</div></section></div>${bar()}`; } };

/* 3. Magazine: white paper, huge lettering, one hot color. Ink drawings that fill up. */
const INK = { water: ["M25 12H75L67 90H33Z", "M29 34q10 5 21 0t21 0"], walk: ["M8 44C16 49 27 46 31 30L49 42C58 55 78 55 90 65 96 71 95 83 88 84H14C6 83 6 56 8 44Z", "M8 72H94M40 46l8-7M48 52l8-7M57 57l7-7"], read: ["M10 22C26 14 40 16 50 25 60 16 74 14 90 22V80C74 73 60 75 50 84 40 75 26 73 10 80Z", "M50 25V84M20 36q12-4 21 1M20 49q12-4 21 1M80 36q-12-4-21 1M80 49q-12-4-21 1"], breathe: ["M28 37H72V79H28Z", "M21 37 36 23H64L79 37ZM41 23C41 7 59 7 59 23M21 79H79V89H21ZM50 45C59 54 58 69 50 69S41 56 50 45Z"], tidy: ["M8 42H92L80 86H20Z", "M24 42C28 6 72 6 76 42M12 57H88M16 72H84M36 42l4 44M64 42l-4 44"], sleep: ["M60 10A41 41 0 1 0 90 66 36 36 0 0 1 60 10Z", "M78 18v12M72 24h12M92 38v8M88 42h8"] };
const ink = id => { const c = uid(); return `<svg class="ik" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="${c}"><path d="${INK[id][0]}"/></clipPath></defs><g clip-path="url(#${c})"><rect class="lv" y="0" width="100" height="100"/></g><path d="${INK[id][0]}"/><path d="${INK[id][1]}"/></svg>`; };
const mag = { id: "magazine", n: "Magazine", sw: ["#FFFFFF", "#EC1C6E", "#16110F"], line: "White page, giant lettering, one hot pink ink",
  z: ["Ink drawings that fill with color", "Big headlines you cross out", "A small calendar column"], bg: "#fff",
  up: () => up(s => `<i>${s.day}</i><span>${esc(s.t)}<small>${esc(s.goal)}</small></span>`),
  html() { const a = uid(), b = uid(); return `<header><b class="no">28</b><p>Monday<br>December</p></header>
  <div class="art"><svg viewBox="0 0 390 190" height="190" aria-hidden="true"><defs><pattern id="${a}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><circle cx="3" cy="3" r="1.7" fill="#B40B4E"/></pattern><pattern id="${b}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 2.5H5" stroke="#16110F" stroke-width="1.1"/></pattern></defs>
  <path fill="#F9A9C6" d="M0 190V112L46 66 74 92 128 26 168 82 196 58 246 104 306 40 352 88 390 62V190Z"/><path fill="#EC1C6E" d="M0 190V142L58 98 104 134 128 26 192 128 238 148 306 40 390 152V190Z"/><path fill="url(#${a})" d="M128 26 192 128 238 148 200 190H112L142 118Z M306 40 390 152V190H296L322 120Z"/><path fill="#fff" d="M128 26 111 58 122 53 130 66 137 54 148 58Z M306 40 289 70 301 64 309 78 316 66 328 69Z"/><path fill="#16110F" d="M0 190V170C60 150 110 168 170 166S310 146 390 166V190Z"/></svg>${pic("b-andes", "pch")}${pic("h-andes", "hs")}</div>
  <section class="wks"><h3>This week</h3>${wk(m => `<span><b data-t>${esc(m.t)}</b></span><small>${m.day}</small>`)}</section>
  <section class="hbs"><h3>Every day <em><b data-dn></b> of 6</em></h3><div>${DAY.map(i => hab(i, ink(i))).join("")}</div></section>
  <section class="ups"><h3>Coming up</h3><div data-up></div></section>${bar()}`; } };
export default [evening, trail, mag];
