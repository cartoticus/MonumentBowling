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
  week: 2,
  totalWeeks: 10,
  asOf: "Dec 11, 2026",
  notice: "",
  teams: [
    { name: "Lee",         won: 6, lost: 0, pins: 3282, avg: 820, highGame: 867 },
    { name: "Taconic",     won: 6, lost: 0, pins: 2647, avg: 735, highGame: 729 },
    { name: "McCann Tech", won: 3, lost: 3, pins: 2690, avg: 707, highGame: 729 },
    { name: "Pittsfield",  won: 3, lost: 3, pins: 2537, avg: 634, highGame: 695 },
    { name: "Monument Mt", won: 0, lost: 6, pins: 1935, avg: 604, highGame: 601, us: true },
    { name: "Mt. Everett", won: 0, lost: 6, pins: 1537, avg: 480, highGame: 459 }
  ],
  // Latest week's team results: total pins and league points won by each team.
  resultsLabel: "Week 2",
  results: [
    { a: "Monument Mt", aTotal: 1132, aPts: 0, b: "Lee",         bTotal: 1577, bPts: 3 },
    { a: "McCann Tech", aTotal: 1321, aPts: 0, b: "Taconic",     bTotal: 1398, bPts: 3 },
    { a: "Pittsfield",  aTotal: 1202, aPts: 3, b: "Mt. Everett", bTotal: 874,  bPts: 0 }
  ]
};
