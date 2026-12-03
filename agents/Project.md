# SouthBound website

- The site is not launched. `vercel.json` sends `X-Robots-Tag: noindex` on every path; remove it at launch.
- Products and prices live in `src/constants/shops/ShopConstants.js`; the giveaway lives in `src/constants/giveaways/GiveawayConstants.js`.
- The Official Rules page reads the same giveaway file as the hero. Keep one source so they can't disagree.
- Leave an empty field empty, never a placeholder date: visitors would read it as real. The countdown and prize show only once both prize and end time are set; until then the hero points to Instagram.
- There is no database and no keys.
- `api/version.js` reports the commit the deployment was built from.
- `middleware.js` holds the site offline while TaylorURL has it paused. A slow or failed status check leaves the site up.
- `scripts/prerender.js` writes each route with its own title, description, canonical, inline stylesheet and preloaded fonts, and lifts React's image preloads into the head.
- `VITE_SITE_URL` sets the domain for canonicals and Open Graph.
- Needs Node 22 or newer. Commands: `npm run dev`, `npm run build` (writes `dist/`), `npm run preview`, `npm run lint`, `npm run format:check`.
