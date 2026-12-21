// Monument Bowling — team standings (TEAM data only; no individual bowler info).
// This is the ONLY file you edit to update standings each week.
//
// Weekly update:
//   1. Change week, asOf, and each team's won / lost / pins / avg / highGame.
//      (Win % and the ranking are calculated automatically.)
//   2. Replace the "results" rows with last week's team matchups.
//   3. Set notice to "" to hide the yellow-ish note once real 2026-27 numbers are in.
//   4. Commit and push.
//
// Column meanings (same as the league standings sheet):
//   won / lost = league points won / lost     pins = total scratch pins
//   avg = team average per game                highGame = team high game
//   (The sheet shows a high game of 0 for some teams early on; enter 0 and the site shows "—".)

window.MB_STANDINGS = {
  season: "2026–27",
  league: "Berkshire County League — HS Varsity",
  week: 3,
  totalWeeks: 10,
  asOf: "Dec 18, 2026",
  notice: "",
  teams: [
    { name: "Lee",         won: 9, lost: 0, pins: 5053, avg: 842, highGame: 887 },
    { name: "Taconic",     won: 8, lost: 1, pins: 4231, avg: 755, highGame: 841 },
    { name: "McCann Tech", won: 6, lost: 3, pins: 4271, avg: 736, highGame: 795 },
    { name: "Pittsfield",  won: 3, lost: 6, pins: 3712, avg: 618, highGame: 695 },
    { name: "Monument Mt", won: 1, lost: 8, pins: 3151, avg: 605, highGame: 613, us: true },
    { name: "Mt. Everett", won: 0, lost: 9, pins: 1537, avg: 480, highGame: 459 }
  ],
  // Latest week's team results: total pins and league points won by each team.
  resultsLabel: "Week 3",
  results: [
    { a: "Lee",         aTotal: 1771, aPts: 3, b: "Mt. Everett", bTotal: 0,    bPts: 0 },
    { a: "Taconic",     aTotal: 1584, aPts: 2, b: "Monument Mt", bTotal: 1216, bPts: 1 },
    { a: "McCann Tech", aTotal: 1581, aPts: 3, b: "Pittsfield",  bTotal: 1175, bPts: 0 }
  ]
};
