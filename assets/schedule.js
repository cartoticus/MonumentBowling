// Monument Bowling — season schedule.
// This is the ONLY file you edit to change the schedule. Add, remove or edit rows,
// commit, and push — the Schedule page updates itself.
//
// Each entry:
//   date:     "YYYY-MM-DD"
//   type:     "practice" | "match" | "event"
//   time:     free text, e.g. "5:30 PM"
//   location: free text, e.g. "Cove Lanes"
//   note:     optional free text (opponent, JV/Varsity, etc.)
//   won, lost: optional. Monument's league points won / lost in that match, as
//             numbers, e.g. won: 2, lost: 1. Add these after each week's match and the
//             page shows a W/L/T badge and the running season points total.
//
// Page-level text:
//   weekly:  one line shown above the table (recurring practice info). "" hides it.
//   notice:  a highlighted note above the table (what's confirmed / TBD). "" hides it.
//   updated: shown at the top right of the page.
//
// Each week: add  won: N, lost: N  to that match's row (and update standings.js too).

window.MB_SCHEDULE = {
  updated: "Dec 4, 2026",
  weekly: "Practice every Wednesday, 5:30 PM at Cove Lanes.",
  notice: "All matches start at 4:00 PM. The first three matches are set. The rest of the match schedule is still to be determined and will be added here as soon as it's published.",
  events: [
    { date: "2026-12-02", type: "practice", time: "5:30 PM", location: "Cove Lanes",     note: "First practice" },
    { date: "2026-12-04", type: "match",    time: "4:00 PM", location: "Cove Lanes",     note: "Opponent TBD" },
    { date: "2026-12-11", type: "match",    time: "4:00 PM", location: "K & M Bowling",  note: "Opponent TBD" },
    { date: "2026-12-18", type: "match",    time: "4:00 PM", location: "Cove Lanes",     note: "Opponent TBD" }
  ]
};
