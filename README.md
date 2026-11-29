# swingsofia.com

The SWING homepage. Static site, no build step — Vercel deploys every commit to `main` in about 30 seconds.

## Updating the program (the only routine job)

1. Open `program.js` on GitHub and press the pencil (**Edit**).
2. Change `updated` to today's date.
3. Add one line per show, copying an existing line:

   ```js
   { date: "2026-12-05", time: "20:00", act: "Example Band", sub: "Album launch" },
   { date: "2026-12-05", time: "23:00", act: "Example DJ", allAges: true },
   ```

   Two shows on one night = two lines with the same date. `sub` and `allAges` are optional. `noReserve: true` keeps a show on the program but out of the reservation form (e.g. New Year's Eve).
4. **Commit changes** (keep "Commit directly to main"). Refresh swingsofia.com after half a minute.

Past dates disappear from the page by themselves. A cancelled gig: delete its line. A changed time: edit the time.

If the page shows a red "program.js has a typo" box, a comma or quote went missing — open the file's **History** on GitHub and restore the previous version, or ask Claude to fix the line.

## Reservations and capacity

`/reserve` takes table bookings. Seats are counted per show: shows starting 19:00–21:00 (small stage) take up to **45** guests online, shows starting 22:00–00:00 (big stage) up to **90**. From 40 % booked the site shows **High interest**; at 100 % the show shows **Tables sold out** and can't be booked online (walk-ins still welcome). A show can have its own limit with `cap: 60` on its line in `program.js`.

Every booking lands in the `#reservations` Discord channel (one message per show, kept current) with a **cancel** link for staff that frees the seats. The bits behind it: `api/reserve.js`, `api/availability.js`, `api/cancel.js`, `lib/capacity.js`; keys in Vercel → Environment Variables (`RESEND_API_KEY`, `DISCORD_WEBHOOK_URL`, the `KV_*` ones from the Upstash store, `ADMIN_KEY`).

## Company parties page

`/private-parties` (`private-parties.html`; the old address `/parties` redirects to it) is the landing page for the email and ad campaigns: the offer, the three spaces, the programme options and an inquiry form. Bulgarian by default, English with the switch or `?lang=en` in the link. All copy is in the `T` dictionary at the bottom of the file; photos are in `assets/parties/`.

The form posts to `api/inquiry.js`, which emails the venue inbox (reply goes straight to the person who asked), sends them a short "we got it" copy, and drops a card in its own Discord channel (`INQUIRY_DISCORD_WEBHOOK_URL` in Vercel; without it, inquiries fall back to the reservations channel). `utm_source` / `utm_medium` / `utm_campaign` / `utm_content` from the campaign link arrive with the inquiry as "Campaign". A sent inquiry fires the Meta `Lead` event.

The homepage points to it from two temporary places, both marked `TEMP: company-parties promo` in `index.html`: the cream bar above the header and the link under "Book the place". The comment in the CSS lists what to delete when the campaign is over.

## Everything else

- `index.html` — layout, styles, copy in English and Bulgarian, and the script that draws the program. The `CONFIG` block at the top of the script holds the phone number, Google Maps link, and the (currently empty) email, Instagram, Facebook and stage-photo fields: fill a field and the matching link or image appears.
- `assets/` — logo, "Swingin' since '95" script, starburst, instruments, grain, `og.jpg` (link preview), `icon-180.png` (home-screen icon).

The bar menu is a separate site: [swing-menu](https://github.com/swingsofia95/swing-menu) → menu.swingsofia.com.
