// What every friend is wearing right now. The face, the whole animal and every page read from here, so one change shows up everywhere.
import { FR } from "./data.js"; import { A } from "./kit.js"; import { ME, art, stands } from "./me.js";
const LAND = n => FR.find(x => x.n === n).l;
export const OUTFIT = { c: "their home outfit", w1: "a striped tee", w3: "a zigzag jumper", w4: "a hoodie", w6: "a puffer and bobble hat", w9: "an autumn coat" };
const HAS = n => LAND(n) === "kenya" ? ["c", "w3", "w4", "w1"] : LAND(n) === "canada" ? ["c", "w9", "w4", "w6", "w3", "w1"] : ["c", "w4", "w6", "w9", "w3", "w1"];
let W = {}; export const wreset = () => { W = {}; }; export const wears = n => W[n] || "c";
const img = src => `<img src="${src}" alt="" draggable="false">`;
export const face = n => n === "You" ? img(art(ME.l, "f")) : img(`faces/f-${LAND(n)}-${wears(n)}.webp`), body = n => n === "You" ? img(stands(ME.l)) : img(wears(n) === "c" ? A["b-" + LAND(n)] : `faces/b-${LAND(n)}-${wears(n)}.webp`);
export const change = n => { const l = HAS(n); W[n] = l[(l.indexOf(wears(n)) + 1) % l.length]; return OUTFIT[W[n]]; };
