# FRUITVERSE

FRUITVERSE is a browser-based fruit-slicing adventure built with Next.js, React, and the Canvas API. Slice fruit, activate special abilities, discover 16 botanical fruits, complete 75 regular levels across five worlds, and build a persistent explorer profile.

## Team

**Team Name:** QWERTY

**Team Members**

- Sagar Kumar Jha
- Mohammad Suleman Kazi
- Vishal Mourya
- Raj Jaiswal

## Features

- Five themed worlds with 15 regular levels in each world
- Candy Crush-style level maps with accessible, numbered nodes
- Bonus maps after every 10 regular levels
- Level targets, lives, accuracy, combos, stars, and match ratings
- Daily Blitz, Endless Run, and ordinary level challenges
- 16-fruit Fruitdex with botanical facts, origin, season, vitamins, and minerals
- Explorer profiles, achievements, inventory, and cosmetic shop
- Virtual coin and diamond wallet with exchange packs and transaction history
- Rare diamond fruit, random match rewards, and bonus-map rewards
- Canvas particles, juice splashes, combo calls, audio, and special-fruit effects
- Responsive desktop and mobile interfaces with fullscreen and rotate prompts for mobile gameplay
- Persistent browser-only progress with no account or database service

## Special Mechanism

FRUITVERSE uses a combination of special-fruit abilities and bomb-safe chain reactions.

### Special fruits

Special fruits appear periodically during a match and have a limited visual aura:

| Fruit | Mechanism |
| --- | --- |
| Golden | Awards a bonus and creates a gold visual burst |
| Fire | Enables 2x score for a limited time |
| Ice | Activates a time-freeze effect for a limited time |
| Rainbow | Randomly awards bonus points or XP |
| Magic | Randomly grants double score, magnet, or an expanded combo window |
| World | Awards bonus XP |
| Nova | Releases a large circular blast that slices nearby fruit |

Nova blasts are calculated from the Nova fruit's position and radius. The blast selects nearby unsliced fruit within the area, but explicitly excludes bombs and already-sliced targets.

### Domino chain reaction

Regular and special fruit slices have a chance to trigger a short, delayed **Domino** chain. The mechanism:

1. Finds the nearest eligible fruit targets around the sliced fruit.
2. Limits the chain to up to three targets.
3. Processes targets with a short delay between slices.
4. Continually excludes bombs, already-sliced fruit, and queued targets.

The chain produces colorful shockwaves and sliced fruit effects without allowing bombs to enter the reaction.

### Combo and rating mechanism

Sliced fruit increases the combo counter. Higher combinations provide a score multiplier, with larger combinations recording milestone achievements. The match rating combines:

- Target completion
- Score performance
- Accuracy
- Highest combo
- Combo sequences
- Fruit slicing success
- Missed fruit
- Special-fruit slices
- Win or Endless mode behavior

Level stars independently combine target score, accuracy, remaining lives, and highest combo.

## Game Modes

### World levels

Each world has a themed map and 15 regular levels. The first regular level is available immediately. Later levels unlock after the previous level is cleared. If a bonus map is placed after a completed level, the bonus map must also be cleared before the next regular level opens.

Cleared world maps remain replayable from the World dashboard.

### Bonus maps

A bonus map unlocks after every set of 10 regular levels. Its first clear grants a one-time virtual coin reward. Bonus maps have enhanced diamond-fruit spawn chances and rewards.

### Daily Blitz

Daily Blitz provides a rotating score and time objective. Each profile can complete the active objective once per UTC day. A countdown shows the time remaining until the next reset.

### Endless Run

Endless Run has no timer or final level. It continues through fruit waves until lives run out. Missed fruit does not cost lives in Endless mode, but bombs do. Last-run and personal-best scores are stored separately from level records.

## Worlds

| World | Theme | Fruit examples |
| --- | --- | --- |
| Tropical Paradise | Tropical island and ocean | Mango, pineapple, coconut, banana, watermelon, peach |
| Berry Kingdom | Purple berry forest | Strawberry, blueberry, pomegranate, dragonfruit, apple, grapes |
| Citrus Valley | Sunlit citrus orchards | Orange, kiwi, starfruit, mango, apple |
| Frozen Gardens | Arctic garden and aurora | Blueberry, kiwi, dragonfruit, apple, pomegranate |
| Mystic Orchard | Enchanted cosmic orchard | Passion fruit, starfruit, dragonfruit, pomegranate, mango |

The five SVG world backdrops are stored in `public/worlds/`.

## Virtual Economy

FRUITVERSE uses client-side demo currencies only:

- Regular match completion awards 5–25 coins.
- A one-time first win on a bonus map awards 30–45 coins.
- Diamond fruit grants one diamond in regular maps and two diamonds in bonus maps.
- Regular maps cap diamond-fruit spawns at two per game.
- Bonus maps cap them at four per game.
- Diamonds can be exchanged for coins through virtual exchange packs.
- Cosmetics and power-ups can be purchased with coins or diamonds.

The wallet, purchases, top-ups, and transaction history are all stored in browser `localStorage`. Demo diamond packs display prices for UI purposes but do not perform any payment or contact a payment provider.

> **Virtual economy notice:** Coins and diamonds have no cash value and are not tamper-resistant. This project does not process payments or generate revenue. A real-money system would require server-side accounts, an authenticated and audited ledger, payment-provider webhooks, idempotent fulfillment, fraud controls, and relevant platform/legal review.

## Technology

- Next.js App Router
- React 19
- HTML Canvas
- Web Audio API
- JavaScript ES modules
- Browser `localStorage`
- Next.js server for development and production hosting
- Node.js built-in test runner

## Project Structure

| Path | Responsibility |
| --- | --- |
| `app/page.js` | Root page composition |
| `app/layout.js` | Document metadata and global application stylesheet |
| `app/game-ui.jsx` | React screens, navigation, dashboards, modals, and gameplay HUD |
| `app/game-runtime.jsx` | Client lifecycle bridge that loads the browser engine |
| `app/game-engine.js` | Canvas rendering, input, fruit spawning, scoring, audio, worlds, and game state |
| `app/area-blast.mjs` | Nova blast target selection |
| `app/domino.mjs` | Bomb-safe domino-chain target selection |
| `app/progression.mjs` | Bonus milestones, level unlock rules, and level stars |
| `app/rating.mjs` | Dynamic match-rating calculation |
| `app/wallet.mjs` | Rewards, exchanges, shop purchases, and wallet ledger |
| `app/globals.css` | Application and responsive interface styles |
| `public/worlds/` | Five illustrated SVG world backgrounds |
| `app/legacy-game.js/route.js` | Compatibility route exposing the app-local engine |
| `tests/` | Unit and integration tests |
| `index.html` | Legacy standalone reference page; the active Next.js interface is in `app/` |

## Storage

FRUITVERSE stores profile data in `localStorage` under the key `fruitverse_save_v2`.

Stored information includes:

- Profiles and player settings
- Coins and diamonds
- Cleared levels and unlocked worlds
- Level stars and Endless records
- Achievements and inventory
- Discovered fruit and fruit-slice counts
- Combo milestones and match history
- Wallet balances and the recent transaction ledger

No server-side database or account system is used.

## Requirements

- Node.js 20.9 or newer
- npm
- A modern browser with Canvas and Web Audio support

## Getting Started

Run the following commands from the project directory:

```powershell
npm install
npm run dev
```

Open the URL printed by Next.js, normally `http://localhost:3000`.

## Production Build

```powershell
npm run build
npm start
```

The production server listens on port `3000` by default. HTTPS is recommended when deploying to a public host.

## Testing

```powershell
npm test
npm run build
npm audit
```

The test suite covers:

- Bonus-map milestones and level unlock sequencing
- Level stars and match ratings
- Nova area-blast targeting
- Domino chains and bomb exclusion
- Wallet rewards and limits
- Coin and diamond exchanges
- Shop affordability and diamond-only purchases
- Legacy profile migration
- Dashboard and map integration
- Fruit discovery and juice-splash behavior

## Maintenance Notes

- Keep browser-only gameplay code inside `app/game-engine.js` and the client runtime boundary.
- Preserve DOM IDs and `data-*` attributes in `app/game-ui.jsx` because the engine reads them for controls and updates.
- Run `npm test` and `npm run build` after changes to progression, wallet, special-fruit, or UI logic.
- Test gameplay in a desktop browser and in a mobile landscape viewport.

## Troubleshooting

- **Port 3000 is busy:** stop the existing server or use the alternate URL printed by Next.js.
- **Changes do not appear:** restart `npm run dev` and reload the browser.
- **The game engine does not start:** inspect the browser console and Next.js terminal output.
- **Progress is missing:** verify that the browser allows `localStorage` and has not been reset or opened in private mode.
