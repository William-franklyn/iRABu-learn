/* Run with: node engine.test.js */
const E = require("./engine.js");
const P = require("./puzzles.js");
let fails = 0;
function t(name, cond) { console.log((cond ? "PASS " : "FAIL ") + name); if (!cond) fails++; }

t("puzzle data is valid " + JSON.stringify(E.validatePuzzles(P)), E.validatePuzzles(P).length === 0);
t("validator catches bad answer index", E.validatePuzzles([{ n: "a", s: "b", q: "c", h: "d", e: "f", o: ["x", "y"], a: 5 }]).length === 1);
t("validator catches duplicate choices", E.validatePuzzles([{ n: "a", s: "b", q: "c", h: "d", e: "f", o: ["x", "x"], a: 0 }]).some(m => /duplicate/.test(m)));
t("validator catches em dash", E.validatePuzzles([{ n: "a", s: "b \u2014 c", q: "c", h: "d", e: "f", o: ["x", "y"], a: 0 }]).some(m => /em dash/.test(m)));
t("validator catches missing text", E.validatePuzzles([{ n: "", s: "b", q: "c", h: "d", e: "f", o: ["x", "y"], a: 0 }]).length === 1);

t("day 1 is the start date", E.dayNumber("2026-12-19", "2026-12-19") === 1);
t("day 2 is next day", E.dayNumber("2026-12-19", "2026-12-20") === 2);
t("before start clamps to 1", E.dayNumber("2026-12-19", "2026-12-10") === 1);
t("across new year", E.dayNumber("2026-12-30", "2027-01-02") === 4);
t("across DST change", E.dayNumber("2027-03-13", "2027-03-15") === 3);
t("index is day minus 1", E.todayPuzzleIndex(P, "2026-12-19", "2026-12-21") === 2);
t("index stops at last puzzle", E.todayPuzzleIndex(P, "2026-01-01", "2026-12-21") === P.length - 1);

t("day 1 is snow", E.worldForDay(1).id === "snow");
t("day 10 is still snow", E.worldForDay(10).id === "snow");
t("day 11 is forest", E.worldForDay(11).id === "forest");
t("day 31 is world index 3 (sea)", E.worldForDay(31).id === "sea");
t("day 41 cycles back to snow", E.worldForDay(41).id === "snow" && E.worldForDay(41).index === 4);
t("world range for day 25", E.worldForDay(25).firstDay === 21 && E.worldForDay(25).lastDay === 30);

t("hour 8 is morning", E.partOfDay(8) === "morning");
t("hour 23 is night", E.partOfDay(23) === "night");
t("hour 3 is night", E.partOfDay(3) === "night");
t("done today is happy", E.mascotState({ hour: 20, streak: 3, doneToday: true }).mood === "happy");
t("evening with streak not done is sad", E.mascotState({ hour: 20, streak: 3, doneToday: false }).mood === "sad");
t("evening with no streak is not sad", E.mascotState({ hour: 20, streak: 0, doneToday: false }).mood === "neutral");
t("morning is happy", E.mascotState({ hour: 8, streak: 3, doneToday: false }).mood === "happy");
t("lost streak message", E.mascotState({ hour: 9, streak: 0, doneToday: false, missedYesterday: true, hadStreakBefore: true }).mood === "sad");

t("streak same day", E.nextStreak(3, "2026-12-19", "2026-12-19") === 3);
t("streak next day", E.nextStreak(3, "2026-12-18", "2026-12-19") === 4);
t("streak next day over month end", E.nextStreak(3, "2026-12-31", "2027-01-01") === 4);
t("streak gap resets", E.nextStreak(3, "2026-12-10", "2026-12-19") === 1);
t("streak first ever", E.nextStreak(0, null, "2026-12-19") === 1);
t("shown streak broken", E.shownStreak(5, "2026-12-10", "2026-12-19") === 0);

console.log(fails ? "\n" + fails + " FAILED" : "\nALL OK");
process.exit(fails ? 1 : 0);
