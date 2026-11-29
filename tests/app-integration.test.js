const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');

const projectRoot = join(__dirname, '..');

test('React layout uses the application stylesheet', () => {
  const layout = readFileSync(join(projectRoot, 'app', 'layout.js'), 'utf8');

  assert.match(layout, /import ['"]\.\/globals\.css['"]/);
});

test('client runtime loads the app-local game engine', () => {
  const runtime = readFileSync(join(projectRoot, 'app', 'game-runtime.jsx'), 'utf8');

  assert.match(runtime, /import\(['"]\.\/game-engine\.js['"]\)/);
});

test('compatibility route serves the app-local engine', () => {
  const route = readFileSync(join(projectRoot, 'app', 'legacy-game.js', 'route.js'), 'utf8');

  assert.match(route, /join\(process\.cwd\(\), 'app', 'game-engine\.js'\)/);
});

test('migrated engine retains fruit juice splash behavior', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(engine, /function spawnJuiceSplat/);
  assert.match(engine, /splatters: \[\]/);
});

test('mouse hover and touch contact slice fruit and render the trailing blade effect', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const pointerDown = engine.match(/canvas\.addEventListener\('pointerdown', \(e\) => \{([\s\S]*?)\n  \}\);/);
  const pointerMove = engine.match(/canvas\.addEventListener\('pointermove', \(e\) => \{([\s\S]*?)\n  \}\);/);

  assert.ok(pointerDown);
  assert.ok(pointerMove);
  assert.match(pointerDown[1], /addBladeTrailPoint\(pos\)/);
  assert.match(pointerDown[1], /checkSliceSegment\(pos, pos\)/);
  assert.match(pointerMove[1], /if \(!game\.pointerDown\) \{[\s\S]*?e\.pointerType === 'mouse' \|\| e\.pointerType === 'pen'[\s\S]*?addBladeTrailPoint\(pos\)[\s\S]*?checkSliceSegment\(game\.lastPointer \|\| pos, pos\)/);
  assert.match(engine, /function addBladeTrailPoint\(pos\)[\s\S]*?game\.trail\.push/);
  assert.match(engine, /function drawBladeTrail\(p, now\)/);
});

test('game engine wires rare diamond fruit, bonus rewards, and premium purchases', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');

  assert.match(engine, /getRandomMatchCoinReward\(\s*Math\.random,\s*Boolean\(game\.bonusRewardAvailable && won\)/);
  assert.match(engine, /shouldSpawnDiamondFruit\(/);
  assert.match(engine, /getBonusMapMilestones\(REGULAR_LEVELS\.length\)/);
  assert.match(engine, /game\.diamondsCollected \+= diamondReward/);
  assert.match(engine, /getDiamondFruitReward\(isBonusMap\)/);
  assert.match(engine, /Boolean\(game\.world && game\.world\.isBonusMap\)/);
  assert.match(engine, /isRegularLevelPlayable\(/);
  assert.match(engine, /getShopPrice\(pw\.price\)/);
  assert.match(engine, /getShopPrice\(item\.price\)/);
  assert.match(engine, /getDiamondShopPrice\(item\.price\)/);
  assert.equal([...engine.matchAll(/const diamondPrice = POWERUP_DIAMOND_PRICE;/g)].length, 2);
  assert.match(engine, /purchaseShopItem\(p, 0, diamondPrice, item\.name\)/);
  assert.doesNotMatch(engine, /diamondPrice:\s*\d+|item\.diamondPrice|isPremium/);
  assert.match(engine, /exchangeDiamondsForCoins\(p, pack\.id\)/);
  assert.doesNotMatch(engine, /MATCH_WIN_REWARD|scaleCoinReward|rewardCoins/);
  assert.doesNotMatch(engine, /Target: \$\{lv\.target\} pts • \+\$\{[^}]+\} 🪙/);
  assert.match(engine, /A rare diamond fruit may appear in any map/);
  assert.doesNotMatch(gameUi, /TIME LIMIT|REWARDS|Special Fruits Active/);
});

test('Home and World use the static winding map without changing level interactions', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');
  const extendedTitles = engine.match(/const EXTENDED_LEVEL_TITLES = \{([\s\S]*?)\n  \};/);

  assert.ok(extendedTitles);
  const titleGroups = [...extendedTitles[1].matchAll(/\w+: \[([^\]]+)\]/g)];
  assert.equal(titleGroups.length, 5);
  titleGroups.forEach(([, titles]) => assert.equal(titles.split(',').length, 12));
  assert.match(engine, /world\.levels\.push\(/);
  assert.match(engine, /world\.mapScenery/);
  assert.match(engine, /class="map-landmarks" aria-hidden="true">\$\{mapLandmarks\}/);
  assert.match(engine, /level-tone-\$\{levelTone\}/);
  assert.match(engine, /class="level-path-shadow"/);
  assert.match(engine, /class="level-path-dash"/);
  assert.match(engine, /level-path-segment \$\{mapNodes\[index\]\.isCleared \|\| mapNodes\[index\]\.isCurrent \? 'is-lit'/);
  assert.match(engine, /const isStaticMap = containerId === 'home-worlds-list' \|\| containerId === 'worlds-list'/);
  assert.match(engine, /if \(isStaticMap\) card\.classList\.add\('has-static-adventure-map'\)/);
  assert.match(engine, /const diamondNote = isStaticMap\s*\? ''/);
  assert.doesNotMatch(engine, /world-map-scene|mountWorldMapScene|disposeWorldMapScene/);
  assert.match(engine, /container\.querySelectorAll\('\[data-launch-level\]'\)/);
  assert.match(engine, /openLevelIntro\(button\.dataset\.launchWorld, button\.dataset\.launchLevel\)/);
  assert.match(stylesheet, /\.map-landmark-\d/);
  assert.match(stylesheet, /\.level-map-path\s*\{[\s\S]*?var\(--world-art\)/);
  assert.match(stylesheet, /\.level-node\.is-cleared\.level-tone-sky/);
  assert.match(stylesheet, /#screen-home \.world-card\.has-static-adventure-map \.level-map-path/);
  assert.match(stylesheet, /#screen-worlds \.world-card\.has-static-adventure-map \.level-map-path/);
  assert.match(stylesheet, /#screen-home \.world-card\.has-static-adventure-map \.level-map-path::before/);
  assert.match(stylesheet, /#screen-worlds \.world-card\.has-static-adventure-map \.level-map-path::before/);
  assert.match(stylesheet, /#screen-worlds \.world-card\.has-static-adventure-map \.level-map-lines/);
  assert.doesNotMatch(stylesheet, /world-map-canvas|has-3d-map|home-adventure-canvas|home-map-camera-controls|has-home-adventure-map/);
});

test('mobile navigation and gameplay provide touch-friendly landscape behavior', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(gameUi, /className="nav-menu-toggle"/);
  assert.match(gameUi, /aria-controls="primary-nav-menu"/);
  assert.match(gameUi, /mobile-profile-nav/);
  assert.match(engine, /function setMobileMenuOpen\(open\)/);
  assert.match(engine, /document\.addEventListener\('keydown', event =>/);
  assert.match(gameUi, /className="game-rotate-overlay"/);
  assert.match(engine, /function isMobileDevice\(\)[\s\S]*?any-pointer: coarse/);
  assert.match(engine, /function requestGameplayViewport\(\)/);
  assert.match(engine, /orientation\.lock\('landscape'\)/);
  assert.match(engine, /function restoreGameplayViewport\(\)/);
  assert.match(engine, /function syncGameOrientation\(\)/);
  assert.match(stylesheet, /@media \(max-width: 860px\) and \(any-pointer: coarse\)/);
  assert.match(stylesheet, /@media \(max-width: 860px\) and \(orientation: portrait\)/);
  assert.match(stylesheet, /body\.gameplay-active \.top-nav\s*\{\s*display:\s*none/);
});

test('every non-game screen offers profile access and successful levels show earned stars', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');

  assert.match(gameUi, /function AppSidebar/);
  assert.match(gameUi, /<AppSidebar active="home" \/>[\s\S]*?id="screen-home"/);
  assert.match(gameUi, /id="screen-game"[\s\S]*?id="game-canvas"/);
  assert.equal((gameUi.match(/<AppSidebar/g) || []).length, 1);
  assert.match(engine, /button\.classList\.toggle\('active', active\)/);
  assert.match(gameUi, /id="go-star-result"/);
  assert.match(engine, /calculateLevelStars\(/);
  assert.match(engine, /p\.levelStars\[game\.level\.id\] = Math\.max/);
  assert.match(engine, /go-star-result'\)\.style\.display = game\.mode === 'level' && won/);
});

test('wallet UI keeps purchases accurate while removing demo copy from the dashboard', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  const wallet = gameUi.match(/id="screen-wallet"[\s\S]*?<\/section>\s*<\/main>\s*<\/section>/);
  assert.ok(wallet);
  assert.doesNotMatch(wallet[0], /demo|sample|placeholder/i);
  assert.match(gameUi, /No payment is processed/);
  assert.doesNotMatch(engine, /claimVirtualTopUp|data-virtual-topup/);
});

test('home shows one active-world map beneath the horizontal navigation and visible balances', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(gameUi, /<AppSidebar active="home" \/>[\s\S]*?id="screen-home"[\s\S]*?className="map-main-shell"/);
  assert.match(gameUi, /className="top-nav" aria-label="Main navigation"/);
  assert.match(gameUi, /className=\{`nav-profile-button/);
  assert.match(gameUi, /className="hud-stat-pill coin-stat-pill"/);
  assert.match(gameUi, /className="hud-stat-pill diamond-stat-pill"/);
  assert.match(engine, /renderWorlds\('home-worlds-list', \[currentWorld\]\)/);
  assert.match(gameUi, /className="home-map-caption"/);
  assert.match(engine, /home-map-current-world'\)\.textContent = `Continue exploring \$\{currentWorld\.name\}`/);
  assert.match(stylesheet, /\.home-map-caption\s*\{/);
  assert.match(engine, /function renderCompletedWorlds\(\)[\s\S]*?world\.levels\.every\(level => p\.clearedLevels\.includes\(level\.id\)\)/);
  assert.match(engine, /renderWorlds\('worlds-list', \[selectedWorld\]\)/);
  assert.match(gameUi, /id="completed-world-tabs"/);
  assert.match(engine, /aria-current="\$\{isCurrent \? 'step' : 'false'\}"/);
  assert.match(engine, /is-world-locked/);
  assert.match(stylesheet, /background-image:[\s\S]*var\(--world-art\)/);
  assert.match(stylesheet, /\.top-nav\s*\{[\s\S]*?flex-direction:\s*row/);
  assert.match(stylesheet, /\.top-nav > \.nav-profile-button\s*\{ grid-area: profile;/);
  assert.match(stylesheet, /\.screen > \.map-main-shell\s*\{[\s\S]*?margin:\s*0;/);
  assert.match(stylesheet, /\.top-nav\s*\{[\s\S]*?position:\s*fixed;[\s\S]*?top:\s*0;/);
  assert.match(stylesheet, /\.screen\s*\{[\s\S]*?inset:\s*var\(--app-nav-height\)\s+0\s+0;/);
  assert.match(stylesheet, /#screen-game \.game-hud\s*\{[\s\S]*?position:\s*absolute;/);
});

test('horizontal navigation options each route to their own full-page dashboard', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const destinations = ['home', 'daily', 'endless', 'worlds', 'wallet', 'shop', 'settings', 'fruitdex', 'achievements'];

  destinations.forEach(destination => {
    assert.match(gameUi, new RegExp(`\\{ id: "${destination}", label:`));
    assert.match(gameUi, new RegExp(`id="screen-${destination}"`));
  });
  assert.match(gameUi, /data-nav="profile" aria-label="Open player profile"/);
  assert.doesNotMatch(gameUi, /className="sidebar-player-chip"/);
  assert.match(engine, /showScreen\(`screen-\$\{el\.dataset\.nav\}`\)/);
  assert.doesNotMatch(engine, /openModal\('modal-profile'\)|openModal\('modal-settings'\)/);
});

test('shop categories and wallet balances render as separate horizontal sections', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(gameUi, /id="shop-tabs" className="shop-category-tabs"/);
  assert.match(stylesheet, /\.shop-category-tabs\s*\{[\s\S]*?display:\s*flex;[\s\S]*?overflow-x:\s*auto;/);
  assert.match(gameUi, /className="wallet-balance-grid"/);
  assert.match(gameUi, /className="wallet-info-card"/);
  assert.match(gameUi, /className="diamond-topup-section wallet-service-card"/);
  assert.match(gameUi, /className="wallet-history-card"/);
  assert.match(gameUi, /id="profile-wallet-transactions"/);
});

test('combo statistics and milestone chain counts persist and explain their calculation', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const comboRenderStart = engine.indexOf('function renderComboStatistics(profile)');
  const comboRenderEnd = engine.indexOf('function renderAchievements(', comboRenderStart);
  const comboRender = engine.slice(comboRenderStart, comboRenderEnd);

  assert.match(gameUi, /id="combo-stat-cards"/);
  assert.match(gameUi, /id="combo-milestone-grid"/);
  assert.match(gameUi, /id="combo-best-record"/);
  assert.match(gameUi, /Each chain counts once when it first reaches a multiplier/);
  assert.match(engine, /totalComboHits:\s*0/);
  assert.match(engine, /comboSequences:\s*0/);
  assert.match(engine, /comboMilestones:\s*\{\}/);
  assert.match(engine, /function recordComboHit\(profile, previousCount, currentCount\)/);
  assert.match(engine, /profile\.comboMilestones\[milestone\] = \(profile\.comboMilestones\[milestone\] \|\| 0\) \+ 1/);
  assert.match(engine, /function completeComboSequence\(\)/);
  assert.match(engine, /COMBO_MILESTONES = \[2, 3, 5, 7, 10/);
  assert.match(engine, /SLICES IN COMBOS/);
  assert.match(comboRender, /achieved\.toLocaleString\(\)\} <small>chains<\/small>/);
  assert.doesNotMatch(comboRender, /progress-track|progress-fill|combo-milestone-status|Best chain progress/);
});

test('two new fruits are included in the Fruitdex and themed gameplay pools', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const fruitRoster = engine.match(/const FRUITS = \[([\s\S]*?)\n  \];/);

  assert.ok(fruitRoster);
  const fruitIds = [...fruitRoster[1].matchAll(/id: '([^']+)'/g)].map(([, id]) => id);
  assert.equal(fruitIds.length, 16);
  assert.equal(new Set(fruitIds).size, 16);
  assert.ok(fruitIds.includes('peach'));
  assert.ok(fruitIds.includes('grapes'));
  assert.match(engine, /fruits: \[[^\]]*'peach'/);
  assert.match(engine, /fruits: \[[^\]]*'grapes'/);
  assert.match(engine, /fruit\.id === 'peach'/);
  assert.match(engine, /fruit\.id === 'grapes'/);
  assert.match(gameUi, /className="nav-fruitdex-count">0 \/ 16<\/span>/);
});

test('achievement helpers are scoped for gameplay completion and dashboard rendering', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const expansionStart = engine.indexOf('WORLDS.forEach(world => {', engine.indexOf('const EXTENDED_LEVEL_TITLES'));
  const expansionEnd = engine.indexOf('\n  });', expansionStart);
  const statsHelper = engine.indexOf('function getAchievementStats(profile)');
  const unlockHelper = engine.indexOf('function unlockAchievements(profile)');

  assert.ok(expansionStart >= 0);
  assert.ok(expansionEnd > expansionStart);
  assert.ok(statsHelper > expansionEnd);
  assert.ok(unlockHelper > expansionEnd);
  assert.match(engine, /function finishMatch\(won\)[\s\S]*?unlockAchievements\(p\)/);
  assert.match(engine, /function renderAchievements\(containerId = 'achievements-grid'\)[\s\S]*?getAchievementStats\(p\)/);
});

test('level progression paths use smooth curves and world cards provide layered scenery', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(engine, /const buildSmoothSegment = index =>/);
  assert.match(engine, / C \$\{controlOne\.x\} \$\{controlOne\.y\}, \$\{controlTwo\.x\} \$\{controlTwo\.y\}, \$\{end\.x\} \$\{end\.y\}/);
  assert.match(stylesheet, /\.world-card\s*\{[\s\S]*?repeating-linear-gradient/);
  assert.match(stylesheet, /\.level-map-path\s*\{[\s\S]*?radial-gradient/);
});

test('game canvas dimensions follow the space below the fixed navbar', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(engine, /const rect = canvas\.getBoundingClientRect\(\);\s*canvas\.width = Math\.round\(rect\.width \* dpr\)/);
  assert.match(engine, /function getGameViewport\(\)/);
  assert.match(engine, /new ResizeObserver\(\(\) =>/);
  assert.match(stylesheet, /#screen-game\s*\{[\s\S]*?inset:\s*var\(--app-nav-height\)\s+0\s+0;/);
});

test('result screen stays centered and fruit cut surfaces retain per-fruit detail', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(stylesheet, /#screen-gameover \.parchment-board\s*\{[\s\S]*?margin:\s*auto;/);
  assert.match(engine, /function drawFruitArtwork\(ctx, fruit, r, halfSide = 0\)/);
  assert.match(engine, /fruit\.id === 'blueberry'/);
  assert.match(engine, /fruit\.id === 'starfruit'/);
  assert.match(engine, /fruit\.id === 'watermelon'/);
  assert.match(engine, /fruit\.id === 'pineapple'/);
  assert.match(engine, /ctx\.bezierCurveTo\(x \+ r \* 0\.12/);
  assert.match(engine, /Cross-section flesh when sliced into halves/);
  assert.match(engine, /ctx\.shadowColor = fruit\.juice/);
  assert.match(engine, /spawnBurst\(item\.x, item\.y, '#fff7ed'/);
  assert.match(engine, /function spawnJuiceSplat/);
  assert.match(engine, /const duration = 2\.8/);
});

test('new Fruitdex entries are hidden until discovered and discoveries persist to the profile', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(engine, /discovered:\s*\[\]/);
  assert.match(engine, /const unlocked = p\.discovered\.includes\(f\.id\)/);
  assert.match(engine, /p\.totalSliced\+\+;[\s\S]*?p\.fruitCounts\[fid\] =[\s\S]*?p\.discovered\.push\(fid\)[\s\S]*?saveState\(\);/);
  assert.match(engine, /game\.newlyDiscovered\.push\(fid\)/);
});

test('worlds have local themed backdrops and daily challenges rotate on UTC dates', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const worldAssets = ['tropical-paradise', 'berry-kingdom', 'citrus-valley', 'frozen-gardens', 'mystic-orchard'];

  worldAssets.forEach(asset => {
    const svg = readFileSync(join(projectRoot, 'public', 'worlds', `${asset}.svg`), 'utf8');
    assert.match(svg, /<svg/);
  });
  assert.match(engine, /function getDailyChallengeForDate\(date = new Date\(\)\)/);
  assert.match(engine, /Date\.UTC\(date\.getUTCFullYear\(\), date\.getUTCMonth\(\), date\.getUTCDate\(\)\)/);
  assert.match(engine, /p\.dailyLastDate = game\.dailyDate/);
  assert.match(engine, /game\.dailyChallenge\.target/);
});

test('daily and endless navigation controls keep completion and record state separate', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(gameUi, /daily-countdown/);
  assert.match(engine, /p\.dailyLastDate === today/);
  assert.match(engine, /startMatch\('endless'/);
  assert.match(engine, /p\.endlessBestScore = game\.score/);
  assert.match(engine, /p\.endlessLastScore = game\.score/);
  assert.match(engine, /mode === 'endless' \? p\.endlessBestScore : p\.bestScore/);
  assert.match(engine, /startMatch\('endless', ENDLESS_ARENA, null\)/);
  assert.match(engine, /fruits: FRUITS\.map\(fruit => fruit\.id\)/);
  assert.match(engine, /hasTimer: mode === 'daily' \|\| Boolean\(level && level\.timeLimit > 0\)/);
  assert.match(engine, /if \(!game\.hasTimer && game\.mode !== 'endless'\)/);
  assert.match(engine, /game\.mode !== 'endless' && game\.score > p\.bestScore/);
  assert.match(engine, /if \(game\.mode === 'endless'\) return 'screen-endless'/);
  assert.match(gameUi, /Missed fruit is safe; bombs cost lives/);
});

test('settings persist audio, graphics, and gameplay preferences', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');

  assert.match(engine, /function normalizeSettings\(settings\)/);
  assert.match(engine, /appState\.settings\.juiceEffects/);
  assert.match(engine, /appState\.settings\.gameplayCallouts/);
  assert.match(engine, /document\.getElementById\('btn-toggle-juice'\)\.addEventListener/);
  assert.match(engine, /document\.getElementById\('btn-toggle-callouts'\)\.addEventListener/);
  assert.match(gameUi, /settings-account-name/);
});

test('clearing the current level celebrates newly unlocked progression', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(engine, /const nextBeforeWin = getNextPlayableLevel\(p\)/);
  assert.match(engine, /Bonus map unlocked: \$\{nextAfterWin\.level\.title\}/);
  assert.match(engine, /New region unlocked: \$\{nextAfterWin\.world\.name\}/);
  assert.match(engine, /Level \$\{nextAfterWin\.level\.mapNumber\} unlocked!/);
  assert.match(engine, /if \(progressionUnlockMessage\) showToast\(progressionUnlockMessage\)/);
});

test('diamond bundle selection confirms the in-game balance update', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(gameUi, /DIAMOND TOP-UP/);
  assert.match(gameUi, /No payment is processed/);
  assert.match(gameUi, /id="btn-confirm-diamond-purchase"/);
  assert.match(engine, /data-demo-diamond-pack/);
  assert.match(engine, /purchaseDemoDiamondPack\(getProfile\(\), pack\.id\)/);
  assert.match(engine, /No payment was made/);
});

test('expanded shop cosmetics are connected to their gameplay renderers', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(engine, /id: 'trail_mint'/);
  assert.match(engine, /id: 'trail_solar'/);
  assert.match(engine, /id: 'bg_sakura'/);
  assert.match(engine, /id: 'bg_aurora'/);
  assert.match(engine, /id: 'av_tiger'/);
  assert.match(engine, /id: 'fx_blossom'/);
  assert.match(engine, /id: 'vfx_prism'/);
  assert.match(engine, /trailId === 'trail_mint'/);
  assert.match(engine, /bgChoice === 'bg_sakura'/);
  assert.match(engine, /p\.equipped\.Particles === 'fx_blossom'/);
});

test('navbar is hidden only for live matches and restored on result screens', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(engine, /document\.body\.classList\.toggle\('gameplay-active', id === 'screen-game'\)/);
  assert.match(stylesheet, /\.gameplay-active\s*\{[\s\S]*?--app-nav-height:\s*0px/);
  assert.match(stylesheet, /\.gameplay-active \.top-nav\s*\{[\s\S]*?visibility:\s*hidden/);
});

test('home opens directly onto the map without an introductory dashboard header', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const home = gameUi.match(/id="screen-home"[\s\S]*?<\/section>/);

  assert.ok(home);
  assert.match(home[0], /id="home-worlds-list"/);
  assert.doesNotMatch(home[0], /Your Adventure Map|Explore Your Journey|map-screen-heading|home-world-progress/);
});

test('profile focuses on account and rating stats without repeating achievements', () => {
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const profileStart = gameUi.indexOf('id="screen-profile"');
  const profileEnd = gameUi.indexOf('id="screen-wallet"');
  const profile = gameUi.slice(profileStart, profileEnd);

  assert.ok(profileStart >= 0 && profileEnd > profileStart);
  assert.doesNotMatch(profile, /Achievements &amp; Progress|profile-achievements-grid/);
  assert.match(engine, /\['CURRENT RATING',/);
  assert.match(engine, /p\.rating\.toLocaleString\(\)/);
  assert.match(engine, /'TOTAL SCORE', p\.totalScore/);
  assert.match(engine, /profile-rating-history/);
});

test('match results persist performance rating and show missed fruit and combo totals', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');

  assert.match(engine, /calculateMatchRating\(/);
  assert.match(engine, /p\.ratingHistory\.unshift/);
  assert.match(engine, /game\.missedFruits\s*\+=\s*1/);
  assert.match(engine, /game\.comboSequences/);
  assert.match(gameUi, /id="go-rating"/);
  assert.match(gameUi, /id="go-missed"/);
  assert.match(gameUi, /id="go-combos"/);
});

test('shop supports diamond-only purchasing for cosmetics and stackable power-ups', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const wallet = readFileSync(join(projectRoot, 'app', 'wallet.mjs'), 'utf8');

  assert.match(engine, /data-shop-payment="diamonds"/);
  assert.match(engine, /data-powerup-payment="diamonds"/);
  assert.match(engine, /purchaseShopItem\(p, 0, diamondPrice/);
  assert.match(wallet, /if \(coinPrice === 0 && diamondPrice === 0\)/);
});

test('map cards use low-cost pointer parallax and honor reduced-motion preferences', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(engine, /data-map-parallax/);
  assert.match(stylesheet, /\.world-card\[data-map-parallax\]/);
  assert.match(stylesheet, /transform:\s*perspective\(1450px\) rotateX/);
  assert.match(stylesheet, /@keyframes map-scenery-drift/);
  assert.match(stylesheet, /prefers-reduced-motion:\s*reduce/);
});

test('shop cards fit the viewport and purchase buttons have a clear tap target', () => {
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');

  assert.match(stylesheet, /#shop-grid\.grid-3\s*\{[\s\S]*?grid-template-columns:\s*repeat\(auto-fit, minmax\(min\(100%, 300px\), 1fr\)\)/);
  assert.match(stylesheet, /#shop-grid > \.menu-card\s*\{[\s\S]*?min-width:\s*0/);
  assert.match(stylesheet, /#shop-grid \.menu-card > \.btn-arcade,[\s\S]*?min-height:\s*44px/);
  assert.match(stylesheet, /\.screen\s*\{[\s\S]*?scroll-padding-bottom/);
  assert.match(stylesheet, /\.screen > \.home-container,[\s\S]*?\.screen > \.dashboard-shell\s*\{[\s\S]*?flex:\s*0 0 auto/);
});

test('wallet removes the starter coin panel and expands diamond top-ups', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');
  const stylesheet = readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8');
  const walletStart = gameUi.indexOf('id="screen-wallet"');
  const walletEnd = gameUi.indexOf('id="screen-settings"');
  const wallet = gameUi.slice(walletStart, walletEnd);

  assert.doesNotMatch(engine, /starterTopupPanel|claimVirtualTopUp|data-virtual-topup/);
  assert.doesNotMatch(gameUi, /wallet-topup-panel|profile-wallet-topups|Starter coin pack/);
  assert.doesNotMatch(wallet, /className="dashboard-heading"|PLAYER ECONOMY|Manage balances/);
  assert.match(wallet, /aria-label="Wallet dashboard"/);
  assert.match(stylesheet, /\.wallet-services-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.match(stylesheet, /\.wallet-diamond-pack \.btn-arcade\s*\{[^}]*min-height:\s*46px/);
  assert.match(stylesheet, /\.wallet-exchange-pack \.btn-arcade\s*\{[^}]*min-height:\s*46px/);
});

test('World dashboard puts completed maps before the current map', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(engine, /previousWorlds\[0\][\s\S]*?const availableWorlds = \[\.\.\.previousWorlds, currentWorld\]/);
  assert.match(engine, /button\.dataset\.worldMap === currentWorld\.id\)\s*\{\s*showScreen\('screen-home'\)/);
});

test('match results show only a new-fruit count and Continue starts the next unlocked level', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const gameUi = readFileSync(join(projectRoot, 'app', 'game-ui.jsx'), 'utf8');

  assert.doesNotMatch(gameUi, /go-discovery-section|YOUR FRUIT DISCOVERIES/);
  assert.match(gameUi, /NEW FRUITS DISCOVERED[\s\S]*?id="go-discoveries"/);
  assert.match(gameUi, /id="go-discoveries"[^>]*color: "#451a03"/);
  assert.doesNotMatch(readFileSync(join(projectRoot, 'app', 'globals.css'), 'utf8'), /\.discovery-stat/);
  assert.match(engine, /getElementById\('go-discoveries'\)\.textContent = game\.newlyDiscovered\.length\.toLocaleString\(\)/);
  assert.match(engine, /game\.nextLevel = allRegularLevelsCleared && allBonusMapsCleared \? null : getNextPlayableLevel\(p\)/);
  assert.match(engine, /game\.mode === 'level' && game\.won && game\.nextLevel[\s\S]*?startMatch\('level', game\.nextLevel\.world, game\.nextLevel\.level\)/);
});

test('fruit slices can trigger a delayed colorful domino chain without slicing bombs', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const domino = readFileSync(join(projectRoot, 'app', 'domino.mjs'), 'utf8');

  assert.match(engine, /spawnBurst\(item\.x, item\.y, color/);
  assert.match(engine, /scheduleDominoChain\(item, a, b\)/);
  assert.match(engine, /sliceEntity\(domino\.fruit, domino\.a, domino\.b, false\)/);
  assert.match(domino, /!fruit\.isBomb/);
});

test('Nova fruit blasts nearby fruit without triggering or slicing bombs', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');
  const blast = readFileSync(join(projectRoot, 'app', 'area-blast.mjs'), 'utf8');

  assert.match(engine, /'world', 'nova'/);
  assert.match(engine, /triggerNovaBlast\(item\)/);
  assert.match(engine, /getAreaBlastTargets\(game\.fruits, source, blastRadius\)/);
  assert.match(engine, /sliceEntity\([\s\S]*?false,\s*false\s*\)/);
  assert.match(blast, /fruit\.isBomb/);
});
