/* iRABu content engine. No dependencies. Works in the browser (window.IRABU_ENGINE) and in Node.
   Everything here is a pure function, so it is easy to test and the page just calls it.

   What it does:
   1. validatePuzzles: checks puzzle data so a bad new puzzle is caught before users see it.
   2. dayNumber / todayPuzzleIndex: which puzzle belongs to today (calendar days, DST safe).
   3. worldForDay: which adventure world a day belongs to (a new world every 10 days).
   4. mascotState: Fikra's mood and line, from time of day, streak and whether today is done.
   5. nextStreak / shownStreak: the same streak rules as the prototype. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.IRABU_ENGINE = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* ---------- worlds: edit this list to add or reorder worlds ---------- */
  var WORLDS = [
    { id: "snow",   name: "Snow Peaks",   track: "Logic Detective" },
    { id: "forest", name: "Pine Forest",  track: "Pattern Master" },
    { id: "desert", name: "Sun Desert",   track: "Argument Arena" },
    { id: "sea",    name: "Open Sea",     track: "Decision Lab" }
  ];
  var DAYS_PER_WORLD = 10;

  /* ---------- 1. validate ---------- */
  function validatePuzzles(puzzles) {
    var errors = [];
    if (!Array.isArray(puzzles)) return ["puzzles is not an array"];
    puzzles.forEach(function (p, i) {
      var day = "Day " + (i + 1) + ": ";
      ["n", "s", "q", "h", "e"].forEach(function (k) {
        if (typeof p[k] !== "string" || !p[k].trim()) errors.push(day + "missing text field " + k);
      });
      if (!Array.isArray(p.o) || p.o.length < 2 || p.o.length > 5) {
        errors.push(day + "needs 2 to 5 choices");
      } else {
        if (p.o.some(function (x) { return typeof x !== "string" || !x.trim(); })) errors.push(day + "empty choice");
        if (new Set(p.o).size !== p.o.length) errors.push(day + "duplicate choices");
        if (!(Number.isInteger(p.a) && p.a >= 0 && p.a < p.o.length)) errors.push(day + "answer index out of range");
      }
      var all = [p.n, p.s, p.q, p.h, p.e].concat(p.o || []).join(" ");
      if (all.indexOf("\u2014") !== -1) errors.push(day + "contains an em dash");
    });
    return errors;
  }

  /* ---------- 2. which puzzle is today's ---------- */
  function parseKey(key) {            // "2026-12-19" to a UTC day count
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
    if (!m) throw new Error("bad date key: " + key);
    return Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000;
  }
  function dayKey(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  /* Day 1 is the start date. Before the start date it is 1. */
  function dayNumber(startKey, todayKey) {
    return Math.max(1, parseKey(todayKey) - parseKey(startKey) + 1);
  }
  /* Index into the puzzles array. Never runs past the last puzzle. */
  function todayPuzzleIndex(puzzles, startKey, todayKey) {
    return Math.min(dayNumber(startKey, todayKey), puzzles.length) - 1;
  }

  /* ---------- 3. worlds ---------- */
  function worldForDay(dayNum) {
    var i = Math.floor((Math.max(1, dayNum) - 1) / DAYS_PER_WORLD);
    var w = WORLDS[i % WORLDS.length];
    return { id: w.id, name: w.name, track: w.track, index: i, firstDay: i * DAYS_PER_WORLD + 1, lastDay: (i + 1) * DAYS_PER_WORLD };
  }

  /* ---------- 4. Fikra ---------- */
  function partOfDay(hour) {
    if (hour >= 5 && hour < 12) return "morning";
    if (hour >= 12 && hour < 17) return "afternoon";
    if (hour >= 17 && hour < 22) return "evening";
    return "night";
  }
  /* mood is one of: happy, think, neutral, sad. These match the poses the page already draws. */
  function mascotState(o) {
    var part = partOfDay(o.hour), streak = o.streak | 0;
    if (o.doneToday) {
      return { mood: "happy", part: part, line: streak > 1 ? "Day " + streak + " in a row! See you tomorrow." : "Nice work today. See you tomorrow." };
    }
    if (o.missedYesterday && streak === 0 && o.hadStreakBefore) {
      return { mood: "sad", part: part, line: "I missed you. A new streak starts with one puzzle." };
    }
    if (streak > 0 && (part === "evening" || part === "night")) {
      return { mood: "sad", part: part, line: "Your " + streak + "-day streak is at risk. One puzzle saves it!" };
    }
    var line = {
      morning: "Good morning! Ready to think something through?",
      afternoon: "Quick break? Today's puzzle is waiting.",
      evening: "Evening puzzle time. Let's do it.",
      night: "Still up? One short puzzle before bed."
    }[part];
    return { mood: part === "morning" ? "happy" : "neutral", part: part, line: line };
  }

  /* ---------- 5. streak rules ---------- */
  function yesterdayKey(todayKey) {
    var t = parseKey(todayKey) - 1, d = new Date(t * 86400000);
    return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0");
  }
  function nextStreak(streak, last, todayKey) {
    if (last === todayKey) return streak;
    if (last === yesterdayKey(todayKey)) return streak + 1;
    return 1;
  }
  function shownStreak(streak, last, todayKey) {
    return (last === todayKey || last === yesterdayKey(todayKey)) ? streak : 0;
  }

  return {
    WORLDS: WORLDS, DAYS_PER_WORLD: DAYS_PER_WORLD,
    validatePuzzles: validatePuzzles, dayKey: dayKey, dayNumber: dayNumber, todayPuzzleIndex: todayPuzzleIndex,
    worldForDay: worldForDay, partOfDay: partOfDay, mascotState: mascotState,
    yesterdayKey: yesterdayKey, nextStreak: nextStreak, shownStreak: shownStreak
  };
});
