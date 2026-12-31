// When to send a note, and what it says. No screens in here, so the phone app and the server can use the same rules.
// One note a day at most, at the time you picked. Three quiet days bring one hello, then silence until you come back.
export const PREF = { on: 1, at: "08:30", friends: 1, sunday: 1 };
export const setPref = o => Object.assign(PREF, o);
export const TIMES = [["08:30", "8:30 AM"], ["12:30", "12:30 PM"], ["19:00", "7:00 PM"]];
export const clock12 = t => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; }, day = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5, cut = (t, n = 42) => t.length > n ? t.slice(0, n - 2).replace(/\s\S*$/, "") + "…" : t;
const from = 8 * 60, to = 22 * 60; // nothing lands on a sleeping phone
/** @param now a Date in the person's own time
 *  @param pref {on, at, friends, sunday}
 *  @param s {opened, sent, hello, did, reset: Dates or null; next, tiny: words; friend: {name, what}|null} */
export function decide(now, pref, s) {
  if (!pref.on) return null;
  const today = day(now), t = now.getHours() * 60 + now.getMinutes(), at = Math.min(Math.max(mins(pref.at), from), to - 30);
  if (t < at || t >= to) return null;                        // before your time, or too late in the evening
  if (s.sent && day(s.sent) === today) return null;          // one a day, whatever the news
  const away = s.opened ? today - day(s.opened) : 0;
  if (away >= 3) return s.hello && s.hello > s.opened ? null : { kind: "away", title: "I kept your spot", body: "Nothing’s lost, nothing’s late. Want to start with something small?", yes: "Pick one thing", no: "Not now" };
  if (s.did && day(s.did) === today) return null;            // you already did something today, so there's nothing to say
  if (pref.sunday && now.getDay() === 0 && !(s.reset && today - day(s.reset) < 6)) return { kind: "sunday", title: "Two minutes for next week?", body: "Look back, fix one thing, pick your three.", yes: "Let’s go", no: "Skip this week" };
  if (pref.friends && s.friend) return { kind: "friend", title: `${s.friend.name} ${s.friend.what}`, body: s.next ? `Yours is next: ${cut(s.next)}` : "Send a cheer? It takes one tap.", yes: "Cheer", no: "Later" };
  if (!s.next) return null;                                  // nothing planned, so no empty nudge
  return t >= 17 * 60 ? { kind: "evening", title: "One tiny thing, then rest", body: `${cut(s.tiny || s.next)}. That’s the whole job.`, yes: "Do it", no: "Not today" } : { kind: "morning", title: cut(s.next), body: "I’m ready when you are. Ten minutes is plenty.", yes: "Start", no: "Later" };
}
