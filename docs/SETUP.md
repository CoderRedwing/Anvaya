# Setup and waitlist tracking

React + Vite + Tailwind (JavaScript). No backend.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/
    npm run og         # regenerate public/og-image.png from public/og-image.svg

Before launch, edit `src/data/site.js` (email, form URL, community link, social links)
and replace `https://anvaya.example/` in `index.html`, `public/robots.txt`, `public/sitemap.xml`.
All page copy lives in `src/data/`.

## Tracking (Google Sheet, no personal data needed for clicks)

1. Create a Google Sheet. Extensions > Apps Script. Paste `scripts/waitlist-apps-script.gs`.
2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the URL.
3. Paste the URL into `waitlistUrl` in `src/data/site.js`.
4. After changing the script, redeploy: Deploy > Manage deployments > Edit > New version.

Owner view (private, in the Sheet):
- Unique interested devices: `=COUNTA(UNIQUE(Clicks!C2:C))`
- Clicks per button: `=COUNTIF(Clicks!B2:B,"hero_waitlist")` (also `header_waitlist`, `menu_waitlist`)
- Emails on the waitlist: `=COUNTA(Signups!B2:B)`
- Anonymous "count me in" taps: `=COUNTIF(Clicks!B2:B,"waitlist_anonymous")`

Public meter: the page shows "N+ people are interested" only when unique devices reach
`PUBLIC_THRESHOLD` (1000, set at the top of the script). Below that the server sends no number at all.

Full-site sections are parked in `src/components/sections/later/`. To restore them,
import them in `App.jsx` and pass `total={11}` to each `Section`.
