// What only a real phone needs: working offline, updating without losing anything, and the one daily note.
import { PREF } from "./nudge.js"; import { commit } from "./store.js";
const ok = "serviceWorker" in navigator && (location.protocol === "https:" || /^(localhost|127\.)/.test(location.hostname)); let reg = null;
export const canNote = () => ok && "Notification" in window && "PushManager" in window;
// iPhones only allow notes once the app is on the home screen
export const needsHome = () => /iP(hone|ad|od)/.test(navigator.userAgent) && !matchMedia("(display-mode:standalone)").matches && !navigator.standalone;
if (ok) navigator.serviceWorker.register("sw.js").then(r => { if (!r) return; reg = r; const tell = w => { if (!w || !navigator.serviceWorker.controller) return; const say = () => { if (w.state === "installed") window.__api?.toast?.("A new version is ready. It opens next time"); }; w.addEventListener("statechange", say); say(); }; tell(r.waiting); r.addEventListener("updatefound", () => tell(r.installing)); setInterval(() => r.update().catch(() => {}), 36e5); }, () => {});
// a waiting version starts when the app opens, or when someone comes back after a while. Never in the middle of something
const idle = () => !document.querySelector("#acct1:not([hidden])") && !document.activeElement?.closest?.("input,textarea") && ![...document.querySelectorAll("textarea,input:not([type=checkbox],[type=radio],[type=range],[type=time],[type=file])")].some(e => e.offsetParent && e.value !== e.defaultValue);
let mine = 0, hid = 0; const swap = () => { if (reg?.waiting && idle()) { mine = 1; reg.waiting.postMessage("now"); } };
if (ok) { navigator.serviceWorker.addEventListener("controllerchange", async () => { if (!mine) return; mine = 0; try { await commit(); } catch {} location.reload(); });
  const at = setInterval(() => { if (!document.documentElement.dataset.ready || !reg) return; clearInterval(at); if (performance.now() < 15000) setTimeout(swap, 300); }, 200);
  document.addEventListener("visibilitychange", () => { if (document.hidden) return hid = Date.now(); if (hid && Date.now() - hid > 12e5) { if (reg?.waiting) swap(); else reg?.update().catch(() => {}); } }); }
// ask only when the person turned the daily note on themselves
export async function askNotes() { if (needsHome()) return "home"; if (!canNote()) return "no"; const p = await Notification.requestPermission(); PREF.on = p === "granted" ? 1 : 0; return p; }
// a tap on a note opens the right place
const open = k => { const a = window.__api; if (!a) return; k === "sunday" ? (a.go("today"), a.sunday()) : k === "friend" ? a.go("friends") : a.go("today"); };
navigator.serviceWorker?.addEventListener("message", e => { if (e.data?.open) open(e.data.open); });
const q = new URLSearchParams(location.search).get("note"); if (q) { history.replaceState(null, "", location.pathname); open(q); }
// once things are quiet, save the pictures of the five main pages, so all of them work with no internet. Not when the person is saving data
setTimeout(async () => { const n = navigator.connection; if (!ok || !navigator.onLine || n && (n.saveData || /2g/.test(n.effectiveType))) return; await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) return; const L = await fetch("keep.json").then(r => r.json(), () => []); let i = 0; await Promise.all([0, 1, 2].map(async () => { while (i < L.length && navigator.onLine) { const u = L[i++]; if (!await caches.match(u)) await fetch(u, { priority: "low" }).then(r => r.blob(), () => {}); } })); document.documentElement.dataset.kept = "1"; }, 9000);
