# FRUITVERSE

FRUITVERSE is a browser-based fruit-slicing arcade game. The production app uses
the Next.js App Router and React while preserving the original game screens,
visual styles, canvas gameplay, progression, profiles, shop, and Fruitdex.

## Requirements

- Node.js 20.9 or newer
- npm
- A modern browser with Canvas and Web Audio support

## Getting started

From the `FRUITVERSE` project directory:

```powershell
npm install
npm run dev
```

Open the local URL printed by Next.js (normally `http://localhost:3000`).
Keep the development server running while using the app. If port 3000 is
already occupied, use the URL printed by the new server or stop the existing
server before starting another copy.

## Production

```powershell
npm run build
npm start
```

The production server listens on port 3000 by default. Deploy the project to a
host that supports Node.js and Next.js; serve it over HTTPS in production.

## Project structure

| Path | Responsibility |
| --- | --- |
| `app/layout.js` | Root document, metadata, and application-wide stylesheet |
| `app/page.js` | Home route composition |
| `app/game-ui.jsx` | React/JSX for the game screens, dashboards, and gameplay modals |
| `app/game-runtime.jsx` | Client-only React lifecycle bridge for the game engine |
| `app/game-engine.js` | Browser game engine, canvas rendering, input, audio, and level-map progression |
| `app/wallet.mjs` | Random game rewards, capped diamond-fruit spawns, currency exchanges, shop pricing, and wallet ledger |
| `app/progression.mjs` | Bonus-map milestones and sequential level unlock rules |
| `app/rating.mjs` | Performance-based match ratings from score, accuracy, combos, misses, and completion |
| `app/globals.css` | Application-wide styles and responsive game dashboards |
| `public/worlds/` | Original illustrated SVG backdrops for the five worlds |
| `app/legacy-game.js/route.js` | Compatibility route serving the app-local game engine |

The original `index.html` has been removed. The React interface in
`app/game-ui.jsx` is now the source of the page markup. Its IDs and data
attributes are intentionally preserved because the game engine uses them to
connect gameplay and screen controls.

The app loads the browser-only engine from `app/game-runtime.jsx` after React
has mounted the interface. The engine continues to use Canvas and the existing
DOM hooks for real-time gameplay; this client-only boundary prevents browser
APIs from running during server rendering.

The standalone `css/style.css` and `js/game.js` files were migrated into the
`app/` directory and removed. The app-local files are now the single source of
truth, so styling and game-engine changes do not need to be duplicated.

## Game data

Player profiles, scores, inventory, settings, and discoveries are stored in the
browser's `localStorage` under the `fruitverse_save_v2` key. No server-side
database or account service is required.

The main menu opens directly to the active-world map: the desktop navigation
keeps coin and diamond balances visible, places Profile at the upper-right, and
provides links for Home, Daily Challenge, Endless Challenge, World, Wallet,
Shop, Fruitdex, Achievements, and Settings. Home shows only the active world's
map. Each navigation link opens a full-page dashboard. On mobile, a
touch-friendly hamburger drawer exposes all navigation options and closes after
selection. Dashboards scroll independently and reflow for smaller screens.
During mobile gameplay, the app requests fullscreen and landscape orientation
where supported, hides navigation, and pauses behind a rotate-device prompt
until the device is landscape when the browser cannot lock orientation.

World 1's first level is unlocked for a new profile. The active-world map keeps
its themed illustrated backdrop, winding path, and accessible level buttons,
with completed, current, and locked states. The next world unlocks only after
the current world's final regular level is cleared. The World dashboard opens
on the active world's map and offers completed worlds as replay selections.
Each of the five worlds contains 15 regular levels (75 total), with a bonus map
after each set of 10 regular levels. Successful levels
earn one to five stars based on score, accuracy, combo size, and remaining
lives; better play earns more stars.

Daily Blitz rotates among score-and-time objectives and can be completed once
per UTC day. Its full-page dashboard reports the active objective, completion
state, reward, and countdown to the next UTC reset. Endless Run has no timer or
final level; its dashboard tracks the last-run score and a separate personal
best. Settings for audio, particle detail, juice splashes, and gameplay
callouts persist with the local profile. Profile dashboards include account
switching, progress, and achievements.
Fruitdex contains 16 fruit, including peaches and grapes; both can appear in
their themed maps and are discovered by slicing them. Fruit slices, discovered
fruit, completed combo sequences, the best combo, missed fruit, and counts for
each reached combo milestone are stored per explorer profile. A combo chain
counts once for each milestone when it first reaches that multiplier. Match
ratings combine score, fruit accuracy, combo performance, special-fruit slices,
missed fruit, and level completion; the current rating, best match rating, and
recent rating history are saved with the profile.

Each completed game awards a random 5–25 coins, whether won or lost; maps and
level previews do not reveal the amount. A first-time bonus-map win awards
30–45 coins, also below the 50-coin cap. Rare diamond fruit can appear in any
map, at most twice in one game; bonus maps have a higher spawn chance, a
four-fruit cap, and award two diamonds per sliced fruit. Diamonds are credited
when the fruit is sliced and can be exchanged for coins
using the listed in-game exchange packs. The wallet offers four diamond bundles
(100, 250, 500, and 1,000 diamonds). Bundle selection requires confirmation;
the demo prices are display labels only and no payment or payment-provider
request occurs. Confirmed top-ups appear in the wallet transaction history.
Shop coin prices are five times their catalog base price. Paid cosmetics can
be bought with coins or diamonds; their diamond alternatives scale with the
coin price at 8 coins per diamond, rounded up. Premium cosmetics cost around
200 diamonds, while basic items cost less. Power-ups cost 3 diamonds each or
their listed coin price. No shop item requires both currencies.

Endless mode is a separate, untimed arena that cycles through every fruit and
keeps its last and best scores apart from level records. Missed fruit does not
cost lives there; bomb hits do. The Nova special fruit creates a short-range
blast that slices nearby fruit but never bombs.

The Profile dashboard focuses on explorer identity, rating, and match stats.
Achievement progress remains in its dedicated dashboard.

The level map uses numbered, Candy Crush-style nodes and reveals a level's
target only after the player selects it. A bonus map unlocks after each set of
10 regular levels; its map node is visibly distinct and its first-clear reward
is granted only once. The existing themed illustrated map and winding route
remain static, with accessible level buttons. Winning a level lets Continue
start the next unlocked level directly. Stars depend on score, accuracy, combo quality, and remaining
lives; match results show only the number of new fruits discovered, while fruit
details remain in Fruitdex. Fruit slices also produce multicolour sprays and
can trigger a short domino chain that explicitly skips bombs.

All progression and wallet state is virtual and stored in browser
`localStorage`; it has no cash value and is not tamper-resistant. The app does
not process payments and does not generate developer revenue. A production
real-money economy would require an authenticated server-side ledger, verified
payment-provider webhooks, idempotent fulfillment, fraud controls, and
applicable platform and legal review. Never treat a client-side demo purchase
as evidence of payment.

## Validation and maintenance

```powershell
npm test
npm run build
npm audit
```

`npm test` uses Node's built-in test runner to check random reward bounds,
bonus-map milestones and unlock rules, capped diamond-fruit spawn chances,
gameplay-based level ratings, currency exchange and premium purchase
affordability, top-up transaction history, legacy profile
migration, diamond-only shop purchases, bomb-safe domino chains, responsive
dashboard layout, dynamic rating calculations, map/sidebar integration, and
the juice splash behavior.

When adding or changing game controls, preserve the DOM IDs and `data-*`
attributes consumed by `app/game-engine.js`. Keep browser-only work inside the
client runtime boundary, and validate both a production build and gameplay in a
browser before release.

## Troubleshooting

- **Port is already in use:** open the existing app at the reported URL or stop
  the old server before running `npm run dev` again.
- **Changes do not appear:** restart the Next.js server after dependency or
  configuration changes, then reload the browser.
- **Game engine fails to start:** check the browser console and the terminal
  running Next.js for the original error.
