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
  week: 1,
  totalWeeks: 11,
  asOf: "Dec 4, 2026",
  notice: "",
  teams: [
    { name: "Lee",         won: 3, lost: 0, pins: 1705, avg: 852, highGame: 867 },
    { name: "McCann Tech", won: 3, lost: 0, pins: 1369, avg: 684, highGame: 729 },
    { name: "Taconic",     won: 3, lost: 0, pins: 1249, avg: 780, highGame: 0 },
    { name: "Pittsfield",  won: 0, lost: 3, pins: 1335, avg: 667, highGame: 695 },
    { name: "Monument Mt", won: 0, lost: 3, pins: 803,  avg: 669, highGame: 0, us: true },
    { name: "Mt. Everett", won: 0, lost: 3, pins: 663,  avg: 552, highGame: 0 }
  ],
  // Latest week's team results: total pins and league points won by each team.
  resultsLabel: "Week 1",
  results: [
    { a: "Lee",         aTotal: 1705, aPts: 3, b: "Pittsfield",  bTotal: 1335, bPts: 0 },
    { a: "McCann Tech", aTotal: 1369, aPts: 3, b: "Monument Mt", bTotal: 803,  bPts: 0 },
    { a: "Taconic",     aTotal: 1249, aPts: 3, b: "Mt. Everett", bTotal: 663,  bPts: 0 }
  ]
};
