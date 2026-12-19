# iRABu content engine

Three files, no dependencies.

- `puzzles.js`: the puzzle data. One object per day, in order. Add new days at the end.
- `engine.js`: pure functions for the daily puzzle, worlds, Fikra's mood and the streak.
- `engine.test.js`: run `node engine.test.js`. It must say ALL OK before you push new puzzles.

## Wire it into the page

```html
<script src="puzzles.js"></script>
<script src="engine.js"></script>
<script>
  var E = window.IRABU_ENGINE, P = window.IRABU_PUZZLES;
  var START = "2026-12-19";                       // the day your Day 1 starts
  var today = E.dayKey(new Date());
  var dayNum = E.dayNumber(START, today);         // 1, 2, 3 ...
  var puzzle = P[E.todayPuzzleIndex(P, START, today)];
  var world = E.worldForDay(dayNum);              // { id: "snow", name: "Snow Peaks", ... }
  var fikra = E.mascotState({
    hour: new Date().getHours(), streak: S.streak, doneToday: S.last === today
  });                                             // { mood, line }
  document.body.dataset.world = world.id;         // CSS picks the scenery from this
</script>
```

## Adding a puzzle

Append an object to the array in `puzzles.js`, then run `node engine.test.js`. The validator rejects a bad answer index, duplicate choices, empty text and em dashes.

## What is not here yet

Days 31 to 90 are still in `docs/daily-reasoning-puzzles.md` as text. Many are open-ended, so they need a multiple choice version before they can go in `puzzles.js`.
