// SWING — live program data
// ------------------------------------------------------------
// This is the ONLY file you need to touch to change the program.
//   • One line per show. Two shows on one night = two lines with the same date.
//   • date:    YYYY-MM-DD        time: HH:MM (24h)
//   • act:     the name as it should appear (Cyrillic is fine)
//   • sub:     optional italic line under the act ("Italian night")
//   • allAges: true adds the ALL AGES badge
//   • cap:     optional, max guests for online reservations on that show (default: 45 for shows starting
//              19:00–21:00 / small stage, 90 for 22:00–00:00 / big stage). Example: cap: 60
//   • noReserve: true keeps the show on the program but out of the reservation form (and closes
//              "just the bar" bookings for that date). Example: New Year's Eve.
//   • Past dates disappear from the site by themselves — delete them or leave them, it doesn't matter.
//   • Change "updated" to today's date when you edit, it shows on the page.
// Keep the commas and quotes as they are — one missing comma and the page shows an error.
// ------------------------------------------------------------

window.SWING_PROGRAM = {
  updated: "2026-12-07",

  shows: [
    { date: "2026-12-04", time: "20:00", act: "Дует Симбио" },
    { date: "2026-12-04", time: "23:00", act: "Tornado" },
    { date: "2026-12-05", time: "22:00", act: "Monikah" },
    { date: "2026-12-05", time: "23:00", act: "Amalia & Dirty Purchase" },
    { date: "2026-12-08", time: "19:00", act: "Sofia Youth", sub: "Тихо четене" },
    { date: "2026-12-09", time: "19:00", act: "Quiz Night" },
    { date: "2026-12-11", time: "20:00", act: "Elittna & Slaggs", allAges: true },
    { date: "2026-12-12", time: "23:00", act: "Vibe City" },
    { date: "2026-12-13", time: "19:00", act: "Social Experiment & Rekviem & Velmora", allAges: true },
    { date: "2026-12-16", time: "19:00", act: "B.D.S & Makarov Blues Band & Rocking Chair Band" },
    // 18 Dec stays at 22:00 so the tables already booked for this night stay attached to it (bookings are stored per date + time).
    { date: "2026-12-18", time: "22:00", act: "Tsunami" },
    { date: "2026-12-19", time: "20:00", act: "Kala & Emo Acoustic" },
    { date: "2026-12-19", time: "23:00", act: "Бандата на ПЕ ЦА ТА" },
    { date: "2026-12-21", time: "20:00", act: "Zhana Bergendorff" },
    { date: "2026-12-25", time: "22:00", act: "No More Many More" },
    { date: "2026-12-28", time: "19:00", act: "Quiz Night - Movies & series" },
    { date: "2026-12-29", time: "19:00", act: "Bait!", allAges: true },
    { date: "2026-12-31", time: "20:00", act: "NYE w/ Samodiva", sub: "Live & Electronic", noReserve: true }
  ]
};
