# SouthBound website

- The site is not launched. `vercel.json` sends `X-Robots-Tag: noindex` on every path; remove it at launch.
- Products and prices live in `src/constants/shops/ShopConstants.js`; the giveaway lives in `src/constants/giveaways/GiveawayConstants.js`.
- A listing is one product with optional `colors` and `sizes`; a size can carry its own price. To put it on sale, set its price, photos and sizes, then `onSale: true`. Until then it reads Drops Soon and checkout refuses it.
- Clips for the home page go in `src/constants/videos/VideoConstants.js`. An empty list hides the section.
- The Official Rules page reads the same giveaway file as the hero. Keep one source so they can't disagree.
- Leave an empty field empty, never a placeholder date: visitors would read it as real. The countdown and prize show only once both prize and end time are set; until then the hero points to Instagram.
- There is no database. Stripe is the record of every order: paid orders, shipping addresses and phone numbers are in the Stripe dashboard.
- `api/checkout.js` opens the Stripe checkout. It prices the cart from `ShopConstants.js` and refuses anything not on sale there, so the browser never sets a price. It stays closed until `SHIPPING` is set, and adds shipping, Texas sales tax and the transaction fee.
- The money goes to SouthBound's own Stripe account, connected to TaylorURL's platform: a destination charge with TaylorURL's fee taken as the application fee.
- The function reads `STRIPE_SECRET_KEY` (TaylorURL's platform key) and `STRIPE_CONNECTED_ACCOUNT_ID` (SouthBound's `acct_…`) from the Vercel project. Until both are set, checkout answers "Checkout opens soon." and charges nothing.
- The cart lives in the browser's localStorage (`src/hooks/carts/useCart.js`). Checkout records the lines it sent under the Stripe session id, and `/thanks` takes out only the lines of the `session_id` in its address. A visit without one leaves the cart alone.
- `ShopConstants.js` and what it imports also run in `api/checkout.js`, outside the build: import by relative path there, never by alias.
- `middleware.js` holds the site offline while TaylorURL has it paused. A slow or failed status check leaves the site up.
- `scripts/PrerenderService.js` writes each route with its own title, description, canonical, inline stylesheet and preloaded fonts, and lifts React's image preloads into the head.
- The domain for canonicals and Open Graph is `ORIGIN` in `src/constants/seo/MetaConstants.js` and the tags in `index.html`; change both together. `VITE_SITE_URL` changes only the address shown in the Terms and the Official Rules.
- Needs Node 22 or newer. Commands: `npm run dev`, `npm run build` (writes `dist/`), `npm run preview`, `npm run lint`, `npm run format:check`.
