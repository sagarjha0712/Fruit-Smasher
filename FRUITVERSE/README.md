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
| `app/game-ui.jsx` | React/JSX for every original game screen and modal |
| `app/game-runtime.jsx` | Client-only React lifecycle bridge for the game engine |
| `app/game-engine.js` | Browser game engine, canvas rendering, input, audio, and progression |
| `app/globals.css` | Application-wide styles |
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

## Validation and maintenance

```powershell
npm test
npm run build
npm audit
```

`npm test` uses Node's built-in test runner to check the app stylesheet, the
client-only game-engine integration, the compatibility route, and the juice
splash behavior.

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
