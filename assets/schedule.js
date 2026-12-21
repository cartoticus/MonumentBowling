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
//   opponent: optional. Monument's opponent, e.g. "Lee" (used by the weekly email graphic)
//   van:      optional. Time the van leaves the school for away matches, e.g. "3:00 PM"
//   arrive:   optional. Arrival time; league matches default to 15 minutes before start
//
// venues: address (and website, if any) for each location name used above. The
// Schedule page shows them under the location; a website turns the name into a link.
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
  updated: "Dec 21, 2026",
  weekly: "Practice every Wednesday, 5:30 PM at Cove Lanes.",
  notice: "League matches start at 4:00 PM (arrive by 3:45 PM). Most are Fridays, but Jan 6, Jan 20 and Feb 3 are Wednesdays. For away matches, the van leaves the school at the time shown in the notes.",
  venues: {
    "Cove Lanes":        { address: "109 Stockbridge Rd, Great Barrington, MA 01230", url: "https://covelanes-ma.com/" },
    "K & M Bowling":     { address: "555 Dalton Ave, Pittsfield, MA 01201", url: "https://kmbowling.com/" },
    "Greylock Bowl":     { address: "41 Roberts Dr, North Adams, MA", url: "https://www.facebook.com/GreylockBowlGolf/" },
    "Spare Time Northampton": { address: "525 Pleasant St, Northampton, MA 01060", url: "https://www.sparetimeentertainment.com/northampton/" }
  },
  events: [
    { date: "2026-12-02", type: "practice", time: "5:30 PM", location: "Cove Lanes",          note: "First practice" },
    { date: "2026-12-04", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "vs McCann", opponent: "McCann", won: 0, lost: 3 },
    { date: "2026-12-11", type: "match",    time: "4:00 PM", location: "K & M Bowling",       note: "vs Lee · Van leaves school 3:00 PM", opponent: "Lee", van: "3:00 PM", won: 0, lost: 3 },
    { date: "2026-12-18", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "vs Taconic", opponent: "Taconic", won: 1, lost: 2 },
    { date: "2027-01-06", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "vs PHS (Wednesday)", opponent: "PHS" },
    { date: "2027-01-08", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "vs Mt. Everett", opponent: "Mt. Everett" },
    { date: "2027-01-15", type: "match",    time: "4:00 PM", location: "Greylock Bowl",       note: "vs McCann · Van leaves school 2:45 PM", opponent: "McCann", van: "2:45 PM" },
    { date: "2027-01-20", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "vs Lee (Wednesday)", opponent: "Lee" },
    { date: "2027-01-22", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "vs Mt. Everett", opponent: "Mt. Everett" },
    { date: "2027-01-29", type: "match",    time: "4:00 PM", location: "K & M Bowling",       note: "vs Taconic · Van leaves school 3:00 PM", opponent: "Taconic", van: "3:00 PM" },
    { date: "2027-02-03", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "vs PHS (Wednesday)", opponent: "PHS" },
    { date: "2027-02-05", type: "match",    time: "4:00 PM", location: "Cove Lanes",          note: "Position Week" },
    { date: "2027-02-12", type: "event",    time: "4:00 PM", location: "Greylock Bowl",       note: "County Championship · Van leaves school 2:45 PM", van: "2:45 PM" },
    { date: "2027-02-27", type: "event",    time: "1:00 PM", location: "Spare Time Northampton", note: "State Championship: Teams", arrive: "TBD" },
    { date: "2027-02-28", type: "event",    time: "9:30 AM", location: "Spare Time Northampton", note: "State Championship: Individuals", arrive: "TBD" }
  ]
};
