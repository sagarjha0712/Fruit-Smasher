function AppSidebar({ active }) {
  const navItems = [
    { id: "home", label: "🏠 Home", ariaLabel: "Home" },
    { id: "daily", label: "⚡ Daily", ariaLabel: "Daily Challenge" },
    { id: "endless", label: "♾ Endless", ariaLabel: "Endless Challenge" },
    { id: "worlds", label: "🌍 World", ariaLabel: "World Map" },
    { id: "wallet", label: "💎 Wallet", ariaLabel: "Wallet" },
    { id: "shop", label: "🛒 Shop", ariaLabel: "Shop" },
    { id: "fruitdex", label: "📖 Fruitdex", ariaLabel: "Fruitdex" },
    { id: "achievements", label: "🏆 Awards", ariaLabel: "Achievements" },
    { id: "settings", label: "⚙ Settings", ariaLabel: "Settings" }
  ];

  return (
    <nav className="top-nav" aria-label="Main navigation">
      <button
        className="nav-menu-toggle"
        type="button"
        aria-label="Open navigation menu"
        aria-controls="primary-nav-menu"
        aria-expanded="false"
      >
        <span aria-hidden="true">☰</span>
      </button>

      <div className="brand-logo" data-nav="home">
        <span className="brand-fruit">🍉</span>
        <span className="brand-title">FRUITVERSE</span>
      </div>

      <div className="primary-nav" id="primary-nav-menu">
        {navItems.map(item => (
          <button key={item.id} className={`nav-pill ${active === item.id ? "active" : ""}`} data-nav={item.id} aria-label={item.ariaLabel} title={item.ariaLabel}>
            {item.id === "fruitdex" ? <>{item.label} <span className="nav-fruitdex-count">0 / 16</span></> : item.label}
          </button>
        ))}
        <button className={`nav-pill mobile-profile-nav ${active === "profile" ? "active" : ""}`} data-nav="profile" aria-label="Open player profile">
          🧑 Profile
        </button>
      </div>

      <div className="nav-pills currency-nav" aria-label="Currency balances">
        <div className="hud-stat-pill coin-stat-pill" aria-label="Coins"><span>🪙</span><span className="sync-coins">0</span></div>
        <div className="hud-stat-pill diamond-stat-pill" aria-label="Diamonds"><span>💎</span><span className="sync-diamonds">0</span></div>
      </div>

      <button className={`nav-profile-button ${active === "profile" ? "active" : ""}`} data-nav="profile" aria-label="Open player profile">
        <span className="nav-profile-avatar sync-avatar">🦊</span>
        <span className="nav-profile-copy"><strong className="sync-player-name">Explorer</strong><small className="sync-player-level">Lv 1</small></span>
      </button>
    </nav>
  );
}

export default function GameUI() {
  return (
    <>
  <AppSidebar active="home" />

  {/* Toast Stack */}
  <div id="toast-stack" className="toast-stack"></div>

  {/* ==================== 1. HOMEPAGE / MAIN MENU ==================== */}
  <section id="screen-home" className="screen active">
    <main className="map-main-shell">
      <div className="map-main-content">
        <div className="home-map-caption">
          <span className="home-map-caption-icon" aria-hidden="true">🧭</span>
          <strong>YOUR ADVENTURE</strong>
          <span className="home-map-caption-divider" aria-hidden="true">·</span>
          <span id="home-map-current-world">Discover your next world</span>
        </div>
        <div id="home-worlds-list" className="map-world-list"></div>
      </div>
    </main>
  </section>

  {/* ==================== 2. WORLD MAP ==================== */}
  <section id="screen-worlds" className="screen" style={{ background: "linear-gradient(180deg,#091020 0%,#121d38 100%)" }}>
    <main className="map-main-shell">
      <div className="map-main-content">
        <header className="map-screen-heading map-fullscreen-heading">
          <div className="map-heading-emblem">🌍</div>
          <div>
            <div className="map-heading-kicker">YOUR ACTIVE EXPEDITION</div>
            <h1 className="font-display">World Map</h1>
            <p>Follow your current world’s path, or revisit a completed realm.</p>
          </div>
        </header>
        <div id="completed-world-tabs" className="completed-world-tabs" aria-label="World map selection"></div>
        <div id="worlds-list" className="map-world-list"></div>
      </div>
    </main>
  </section>

  {/* ==================== 3. DAILY CHALLENGE DASHBOARD ==================== */}
  <section id="screen-daily" className="screen">
    <main className="dashboard-shell">
      <header className="dashboard-heading">
        <span className="dashboard-heading-icon">⚡</span>
        <div><span className="dashboard-eyebrow">A FRESH RUN EVERY DAY</span><h1 className="font-display">Daily Blitz</h1>
          <p>Complete today’s rotating score challenge to claim bonus XP. A fresh objective arrives at the UTC reset.</p></div>
      </header>
      <div className="dashboard-feature daily-feature">
        <div className="dashboard-feature-art">🍊</div>
        <div className="dashboard-feature-copy">
          <span className="daily-status-pill" id="daily-page-status">Available</span>
          <div id="daily-active-challenge">
            <h2 className="font-display" id="daily-page-title">Today’s Fruit Rush</h2>
            <p id="daily-page-description">Make every swipe count. Your challenge refreshes at midnight UTC.</p>
            <div className="daily-challenge-reward" id="daily-page-reward">Reward · 80 XP + match rewards</div>
          </div>
          <div id="daily-completed-challenge" className="daily-completed-note" hidden>
            Today’s challenge is complete. Your next challenge will open at the reset.
          </div>
          <div className="daily-countdown" id="daily-page-countdown">Resets in --:--:--</div>
          <button className="btn-arcade btn-gold btn-daily-challenge">Start Today’s Challenge</button>
        </div>
      </div>
    </main>
  </section>

  {/* ==================== 4. ENDLESS CHALLENGE DASHBOARD ==================== */}
  <section id="screen-endless" className="screen">
    <main className="dashboard-shell">
      <header className="dashboard-heading">
        <span className="dashboard-heading-icon endless-icon">♾️</span>
        <div><span className="dashboard-eyebrow">NO FINISH LINE</span><h1 className="font-display">Endless Run</h1>
          <p>Survive endless waves, build your combo, and beat your separate Endless record.</p></div>
      </header>
      <div className="endless-scoreboard">
        <article className="endless-score-card"><span>LAST RUN</span><strong id="endless-last-score">0</strong><small>points</small></article>
        <article className="endless-score-card is-record"><span>PERSONAL BEST</span><strong id="endless-best-score">0</strong><small>points</small></article>
      </div>
      <section className="dashboard-feature endless-feature">
        <div className="dashboard-feature-art">🍉</div>
        <div className="dashboard-feature-copy">
          <span className="dashboard-eyebrow">ENDLESS MODE</span>
          <h2 className="font-display">How far can you go?</h2>
          <p>No timer or level path. Missed fruit is safe; bombs cost lives. Your Endless record is saved separately.</p>
          <button className="btn-arcade btn-primary btn-arcade-endless">Start Endless Run</button>
        </div>
      </section>
    </main>
  </section>

  {/* ==================== 5. LEVEL INTRODUCTION SCENE ==================== */}
  <section id="screen-level-intro" className="screen level-intro-screen">
    <div id="intro-card" className="level-intro-card">
      <div id="intro-world-name" className="level-intro-world">🏝️ TROPICAL PARADISE</div>
      <h2 id="intro-level-title" className="font-display level-intro-title">LEVEL 1 — ISLAND BEGINNING</h2>
      <div className="level-target-panel">
        <span className="level-target-label">YOUR TARGET</span>
        <strong id="intro-target" className="font-display">300</strong>
        <span className="level-target-unit">POINTS</span>
      </div>
      <div className="level-intro-actions">
        <button id="btn-intro-back" className="btn-arcade btn-glass">← Map</button>
        <button id="btn-intro-start" className="btn-arcade btn-primary">⚔️ START LEVEL</button>
      </div>
    </div>
  </section>

  {/* ==================== 4. GAMEPLAY SCREEN (FULL VIEWPORT) ==================== */}
  <section id="screen-game" className="screen">
    <canvas id="game-canvas"></canvas>

    <div className="game-rotate-overlay" role="status" aria-live="polite">
      <div className="game-rotate-card">
        <span className="game-rotate-icon" aria-hidden="true">📱</span>
        <h2 className="font-display">Rotate your device</h2>
        <p>Turn your phone sideways for full-screen Fruit Smasher gameplay.</p>
      </div>
    </div>

    <div className="game-hud">
      <div className="hud-top">
        {/* Top Left: Score, Best, Combo */}
        <div className="hud-box">
          <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "#d6c7a9", fontWeight: "700" }} id="hud-mode-label">ARCADE</div>
          <div id="hud-score" className="hud-score-val">0</div>
          <div className="hud-best-val">BEST: <span id="hud-best">0</span></div>
          <div id="hud-combo" className="hud-combo-badge">COMBO x2</div>
        </div>

        {/* Top Right: Lives, Active Powers, Pause */}
        <div className="hud-right">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div className="hud-box" style={{ padding: "8px 12px" }}>
              <div id="hud-lives" className="hud-lives-row">
                <span className="life-icon">🍎</span>
                <span className="life-icon">🍎</span>
                <span className="life-icon">🍎</span>
              </div>
            </div>
            <button id="btn-pause-game" className="hud-pause-btn" title="Pause (Esc)">⏸</button>
          </div>
          <div id="hud-active-powers" className="active-powers-bar"></div>
        </div>
      </div>

      {/* Bottom: Objective / Timer + Usable Power-Ups */}
      <div className="hud-bottom">
        <div id="hud-objective-box" className="objective-pill">
          <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "0.8rem", fontWeight: "700", color: "#fef3c7" }}>
            <span id="hud-obj-text">Endless Slice</span>
            <span id="hud-timer-text"></span>
          </div>
          <div className="progress-track"><div id="hud-obj-bar" className="progress-fill" style={{ width: "0%" }}></div></div>
        </div>

        <div id="hud-powerup-dock" className="powerup-dock"></div>
      </div>
    </div>

    {/* Pause Overlay */}
    <div id="pause-overlay" className="modal-backdrop">
      <div className="modal-panel" style={{ maxWidth: "400px", textAlign: "center" }}>
        <h2 className="font-display" style={{ fontSize: "2rem", margin: "0 0 8px" }}>Game Paused</h2>
        <p style={{ color: "#94a3b8", margin: "0 0 22px" }}>Catch your breath, explorer.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <button id="btn-resume-game" className="btn-arcade btn-emerald" style={{ padding: "13px" }}>▶ Resume</button>
          <button id="btn-restart-from-pause" className="btn-arcade btn-gold" style={{ padding: "13px" }}>↻ Restart Match</button>
          <button id="btn-quit-from-pause" className="btn-arcade btn-glass" style={{ padding: "13px" }}>🏠 Quit to Menu</button>
        </div>
      </div>
    </div>
  </section>

  {/* ==================== 5. GAME OVER & POST-GAME DISCOVERY (REFERENCE 3) ==================== */}
  <section id="screen-gameover" className="screen">
    <div className="parchment-board">
      {/* Original SVG Mascot Character Illustration in Corner */}
      <svg className="mascot-corner" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="64" r="42" fill="#f97316" stroke="#7c2d12" strokeWidth="4" />
        <ellipse cx="60" cy="68" rx="34" ry="30" fill="#fb923c" />
        <path d="M46 24 C50 10, 68 8, 72 24" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
        <path d="M22 50 L98 50 L95 62 L25 62 Z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
        <circle cx="46" cy="68" r="5" fill="#1e1b4b" />
        <circle cx="74" cy="68" r="5" fill="#1e1b4b" />
        <circle cx="47.5" cy="66.5" r="1.8" fill="#fff" />
        <circle cx="75.5" cy="66.5" r="1.8" fill="#fff" />
        <path d="M48 82 Q60 92 72 82" fill="none" stroke="#7c2d12" strokeWidth="3.5" strokeLinecap="round" />
      </svg>

      <div style={{ textAlign: "center", marginBottom: "18px" }}>
        <div id="go-outcome-badge" style={{ display: "inline-block", padding: "4px 14px", borderRadius: "999px", background: "#92400e", color: "#fef3c7", fontSize: "0.8rem", fontWeight: "800", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>
          SESSION COMPLETE
        </div>
        <h2 id="go-title" className="font-display" style={{ fontSize: "2.1rem", margin: "0", color: "#451a03" }}>FINAL SCORE</h2>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginTop: "4px" }}>
          <div id="go-score-counter" className="font-display" style={{ fontSize: "3.6rem", fontWeight: "700", color: "#b45309", lineHeight: "1" }}>0</div>
          <span id="go-new-best" style={{ display: "none", background: "#dc2626", color: "#fff", padding: "4px 10px", borderRadius: "10px", fontFamily: "'Fredoka',sans-serif", fontSize: "0.9rem", fontWeight: "700", transform: "rotate(-4deg)" }}>NEW BEST!</span>
        </div>
      </div>

      <div id="go-star-result" className="star-result" style={{ display: "none" }} aria-live="polite">
        <div id="go-stars" className="earned-stars" aria-label="Level stars">☆☆☆☆☆</div>
        <div id="go-star-caption" className="star-result-caption">0 / 5 stars</div>
      </div>

      <section className="match-rating-result" aria-label="Match rating">
        <div><span>MATCH RATING</span><strong id="go-rating">0</strong><small>/ 1000</small></div>
        <div><span>PLAYER RATING</span><strong id="go-rating-total">0</strong><small id="go-rating-change">First match</small></div>
        <div><span>BEST MATCH</span><strong id="go-rating-best">0</strong><small>/ 1000</small></div>
      </section>

      {/* Step 1: Detailed Stats */}
      <div className="grid-4" style={{ marginBottom: "18px" }}>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>BEST SCORE</div>
          <div id="go-best" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>FRUITS SLICED</div>
          <div id="go-sliced" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>HIGHEST COMBO</div>
          <div id="go-combo" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>x1</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>COMBO CHAINS</div>
          <div id="go-combos" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>ACCURACY</div>
          <div id="go-accuracy" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>0%</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>FRUITS MISSED</div>
          <div id="go-missed" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>SPECIAL FRUITS</div>
          <div id="go-specials" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>XP EARNED</div>
          <div id="go-xp" className="font-display" style={{ fontSize: "1.35rem", color: "#0369a1" }}>+0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>COINS EARNED</div>
          <div id="go-coins" className="font-display" style={{ fontSize: "1.35rem", color: "#b45309" }}>+0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>DIAMONDS EARNED</div>
          <div id="go-diamonds" className="font-display" style={{ fontSize: "1.35rem", color: "#7e22ce" }}>+0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>LIVES LEFT</div>
          <div id="go-lives" className="font-display" style={{ fontSize: "1.35rem", color: "#be123c" }}>0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>NEW FRUITS DISCOVERED</div>
          <div id="go-discoveries" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>0</div>
        </div>
      </div>

      {/* Level Up Banner (shown when earned XP levels up) */}
      <div id="go-levelup-banner" style={{ display: "none", background: "linear-gradient(90deg,#f59e0b,#ec4899)", color: "#fff", borderRadius: "14px", padding: "10px 16px", textAlign: "center", fontFamily: "'Fredoka',sans-serif", fontSize: "1.05rem", marginBottom: "16px" }}>
        🎉 LEVEL UP! You reached Explorer Level <span id="go-new-level">2</span>!
      </div>

      {/* Step 5: Continue Actions */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
        <button id="btn-go-retry" className="btn-arcade btn-primary" style={{ padding: "12px 24px", fontSize: "1rem" }}>↻ PLAY AGAIN</button>
        <button id="btn-go-continue" className="btn-arcade btn-emerald" style={{ padding: "12px 22px", fontSize: "1rem" }}>🗺️ CONTINUE ADVENTURE</button>
        <button id="btn-go-fruitdex" className="btn-arcade btn-gold" style={{ padding: "12px 20px", fontSize: "1rem" }}>📖 VIEW FRUITDEX</button>
        <button id="btn-go-quit" className="btn-arcade btn-glass" style={{ padding: "12px 20px", fontSize: "1rem", background: "#451a03", color: "#fef3c7" }}>🏠 RETURN HOME</button>
      </div>
    </div>
  </section>

  {/* ==================== 6. SHOP ==================== */}
  <section id="screen-shop" className="screen" style={{ background: "linear-gradient(180deg,#091020 0%,#121d38 100%)" }}>
    <div className="home-container">
      <header className="shop-dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">CUSTOMIZE YOUR RUN</span>
          <h1 className="font-display">Armory &amp; Power-Up Shop</h1>
          <p>Equip trails, backgrounds, particles, and stock up on active gameplay items.</p>
        </div>
      </header>
      <nav id="shop-tabs" className="shop-category-tabs" aria-label="Shop categories"></nav>

      {/* Live Preview Strip */}
      <div id="shop-preview-bar" style={{ background: "rgba(22,34,62,0.85)", border: "1px solid rgba(56,189,248,0.3)", borderRadius: "18px", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div id="shop-preview-visual" style={{ width: "62px", height: "62px", borderRadius: "14px", background: "#0b1120", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", border: "1px solid rgba(255,255,255,0.18)" }}>⚔️</div>
          <div>
            <div style={{ fontSize: "0.75rem", color: "#38bdf8", fontWeight: "700", textTransform: "uppercase" }}>Live Preview</div>
            <div id="shop-preview-name" className="font-display" style={{ fontSize: "1.25rem" }}>Select an item to preview</div>
            <div id="shop-preview-desc" style={{ fontSize: "0.86rem", color: "#cbd5e1" }}>Purchased items visibly transform your slicing &amp; arena!</div>
          </div>
        </div>
        <div id="shop-preview-action"></div>
      </div>

      <div id="shop-grid" className="grid-3"></div>
    </div>
  </section>

  {/* ==================== 7. FRUITDEX ==================== */}
  <section id="screen-fruitdex" className="screen" style={{ background: "linear-gradient(180deg,#091020 0%,#121d38 100%)" }}>
    <div className="home-container">
      <div>
        <h2 className="font-display" style={{ fontSize: "2rem", margin: "0" }}>Fruitdex Encyclopedia</h2>
        <p style={{ margin: "4px 0 0", color: "#94a3b8" }}>Slice fruits in any mode to unlock their botanical origin, vitamins, and culinary facts.</p>
      </div>
      <div id="fruitdex-grid" className="grid-4"></div>
    </div>
  </section>

  {/* ==================== 8. ACHIEVEMENTS & QUESTS ==================== */}
  <section id="screen-achievements" className="screen" style={{ background: "linear-gradient(180deg,#091020 0%,#121d38 100%)" }}>
    <div className="home-container">
      <div>
        <h2 className="font-display" style={{ fontSize: "2rem", margin: "0" }}>Achievements &amp; Quests</h2>
        <p style={{ margin: "4px 0 0", color: "#94a3b8" }}>Every slice, combo, and world victory advances your permanent milestones.</p>
      </div>
      <section className="combo-achievement-panel">
        <header className="combo-achievement-heading">
          <div>
            <span className="dashboard-eyebrow">RUN PERFORMANCE</span>
            <h2 className="font-display">Combo Records</h2>
          </div>
          <div className="combo-record-badge"><span>PERSONAL BEST</span><strong id="combo-best-record">x1</strong></div>
        </header>
        <div id="combo-stat-cards" className="combo-stat-grid"></div>
        <div className="combo-milestone-heading">
          <h3 className="font-display">Combo milestones</h3>
          <span>Each chain counts once when it first reaches a multiplier; one chain can reach several milestones.</span>
        </div>
        <div id="combo-milestone-grid" className="combo-milestone-grid"></div>
      </section>
      <div id="achievements-grid" className="grid-2"></div>
    </div>
  </section>

  {/* ==================== PROFILE DASHBOARD ==================== */}
  <section id="screen-profile" className="screen">
    <main className="dashboard-shell">
      <header className="dashboard-heading">
        <span className="dashboard-heading-icon">🧑</span>
        <div><span className="dashboard-eyebrow">YOUR PLAYER CARD</span><h1 className="font-display">Explorer Profile</h1>
          <p>Your identity, rating, and match record.</p></div>
      </header>
      <section className="profile-identity-card">
        <div id="profile-current-avatar" className="profile-avatar-large">🦊</div>
        <div className="profile-identity-edit">
          <label htmlFor="profile-name-input">EXPLORER NAME</label>
          <div className="profile-name-row">
            <input id="profile-name-input" type="text" maxLength="18" />
            <button id="btn-save-profile-name" className="btn-arcade btn-emerald">Save name</button>
          </div>
        </div>
        <div className="profile-level-badge">LEVEL <strong id="profile-level-display">1</strong></div>
      </section>
      <div className="grid-3" id="profile-stats-grid"></div>
      <section className="dashboard-section profile-rating-section">
        <header className="dashboard-section-heading">
          <div><span className="dashboard-eyebrow">RECENT MATCHES</span><h2 className="font-display">Rating progression</h2></div>
          <strong id="profile-rating-current">0 / 1000</strong>
        </header>
        <div id="profile-rating-history" className="profile-rating-history"></div>
      </section>
      <section className="dashboard-section account-switcher">
        <header className="dashboard-section-heading"><div><span className="dashboard-eyebrow">ACCOUNT</span><h2 className="font-display">Explorer profiles</h2></div></header>
        <div id="profile-switcher-list" className="profile-switcher-list"></div>
        <button id="btn-create-new-profile" className="btn-arcade btn-glass">+ New Explorer Profile</button>
      </section>
    </main>
  </section>

  {/* ==================== WALLET DASHBOARD ==================== */}
  <section id="screen-wallet" className="screen">
    <main className="dashboard-shell" aria-label="Wallet dashboard">
      <section className="wallet-balance-grid" aria-label="Wallet balances">
        <div className="wallet-balance-card wallet-coin-card">
          <div className="wallet-account-header">
            <div>
              <div className="wallet-eyebrow">COIN BALANCE</div>
              <h4 className="font-display">Available coins</h4>
            </div>
            <span className="wallet-currency-badge">COINS</span>
          </div>
          <div className="wallet-balance">
            <span id="profile-wallet-balance">250</span>
            <span className="wallet-coin-icon" aria-label="coins">🪙</span>
          </div>
        </div>
        <div className="wallet-balance-card wallet-diamond-card">
          <div className="wallet-account-header">
            <div>
              <div className="wallet-eyebrow">DIAMOND BALANCE</div>
              <h4 className="font-display">Available diamonds</h4>
            </div>
            <span className="wallet-currency-badge">DIAMONDS</span>
          </div>
          <div className="wallet-diamond-total">
            <strong id="profile-wallet-diamond-balance">0</strong>
            <span aria-hidden="true">💎</span>
          </div>
        </div>
      </section>
      <section className="wallet-info-card" aria-labelledby="profile-wallet-title">
        <div className="wallet-history-header">
          <div>
            <div className="wallet-eyebrow">PLAYER ACCOUNT</div>
            <h4 id="profile-wallet-title" className="font-display">Coin Information</h4>
          </div>
          <span className="wallet-currency-badge">ACCOUNT ACTIVITY</span>
        </div>
        <div className="wallet-metrics">
          <div>
            <span>Earned (tracked)</span>
            <strong id="profile-wallet-earned">0</strong>
          </div>
          <div>
            <span>Spent (tracked)</span>
            <strong id="profile-wallet-spent">0</strong>
          </div>
          <div>
            <span>Coins exchanged</span>
            <strong id="profile-wallet-exchanged">0</strong>
          </div>
          <div>
            <span>Coins topped up</span>
            <strong id="profile-wallet-topped-up">0</strong>
          </div>
          <div>
            <span>Diamonds earned</span>
            <strong id="profile-diamonds-earned">0</strong>
          </div>
          <div>
            <span>Diamonds spent</span>
            <strong id="profile-diamonds-spent">0</strong>
          </div>
          <div>
            <span>Diamonds topped up</span>
            <strong id="profile-diamonds-topped-up">0</strong>
          </div>
          <div>
            <span>Recent activity</span>
            <strong id="profile-wallet-count">0</strong>
          </div>
        </div>
      </section>
      <div className="wallet-services-grid">
        <section className="diamond-topup-section wallet-service-card">
          <div className="wallet-eyebrow">DIAMOND TOP-UP</div>
          <h5 className="font-display">Choose a diamond bundle</h5>
          <div id="profile-diamond-packs" className="wallet-diamond-pack-grid"></div>
        </section>
        <section className="wallet-exchange-card wallet-service-card">
        <div className="wallet-exchange-header">
          <div>
            <div className="wallet-eyebrow">GAME CURRENCY EXCHANGE</div>
            <h5 className="font-display">Add coins with diamonds</h5>
          </div>
          <span>Diamond costs</span>
        </div>
        <div id="profile-wallet-exchanges" className="wallet-exchange-grid"></div>
        </section>
      </div>
      <div className="wallet-footer-actions">
        <button id="btn-wallet-open-shop" className="btn-arcade btn-gold wallet-shop-button">
          🛒 Browse the in-game shop
        </button>
      </div>
      <section className="wallet-history-card" aria-labelledby="profile-wallet-history-title">
        <div className="wallet-history-header">
          <div>
            <div className="wallet-eyebrow">ACCOUNT ACTIVITY</div>
            <h4 id="profile-wallet-history-title" className="font-display">Recent wallet history</h4>
          </div>
          <span className="wallet-history-limit">Latest 8</span>
        </div>
        <div id="profile-wallet-transactions" className="wallet-transaction-list"></div>
      </section>
    </main>
  </section>

  {/* ==================== SETTINGS DASHBOARD ==================== */}
  <section id="screen-settings" className="screen">
    <main className="dashboard-shell">
      <header className="dashboard-heading">
        <span className="dashboard-heading-icon settings-icon">⚙️</span>
        <div><span className="dashboard-eyebrow">MAKE IT YOURS</span><h1 className="font-display">Game Settings</h1>
          <p>Audio, visual effects, gameplay feedback, and explorer account controls.</p></div>
      </header>
      <div className="settings-grid">
        <section className="settings-card">
          <span className="settings-card-icon">🎵</span><h2 className="font-display">Audio</h2>
          <div className="settings-row">
            <label htmlFor="slider-music-vol">Music volume</label>
            <button id="btn-toggle-music" className="settings-toggle" type="button">ON</button>
          </div>
          <input id="slider-music-vol" type="range" min="0" max="1" step="0.05" defaultValue="0.35" />
          <div className="settings-row">
            <label htmlFor="slider-sfx-vol">Sound effects</label>
            <button id="btn-toggle-sfx" className="settings-toggle" type="button">ON</button>
          </div>
          <input id="slider-sfx-vol" type="range" min="0" max="1" step="0.05" defaultValue="0.7" />
        </section>
        <section className="settings-card">
          <span className="settings-card-icon">✨</span><h2 className="font-display">Graphics</h2>
          <div className="settings-row"><span>Particle detail</span><button id="btn-toggle-perf" className="settings-toggle" type="button">High</button></div>
          <p>Balanced detail reduces particle counts on slower devices.</p>
          <div className="settings-row"><span>Juice splashes</span><button id="btn-toggle-juice" className="settings-toggle" type="button">ON</button></div>
        </section>
        <section className="settings-card">
          <span className="settings-card-icon">🎮</span><h2 className="font-display">Gameplay</h2>
          <div className="settings-row"><span>Gameplay callouts</span><button id="btn-toggle-callouts" className="settings-toggle" type="button">ON</button></div>
          <p>Choose whether special fruit and combo messages appear during a run.</p>
        </section>
        <section className="settings-card">
          <span className="settings-card-icon">🧑</span><h2 className="font-display">Explorer account</h2>
          <div className="settings-account-summary"><span id="settings-account-avatar">🦊</span><strong id="settings-account-name">Explorer</strong></div>
          <p>Rename, switch, or create a local explorer profile. Progress is saved on this device.</p>
          <button className="btn-arcade btn-glass" data-nav="profile">Manage profile</button>
        </section>
      </div>
    </main>
  </section>

  {/* ==================== MODALS: FRUIT DETAIL & DIAMOND PURCHASE CONFIRMATION ==================== */}
  <div id="modal-fruit-detail" className="modal-backdrop">
    <div className="modal-panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <h3 id="fd-modal-title" className="font-display" style={{ fontSize: "1.65rem", margin: "0" }}>Fruit Details</h3>
        <button className="btn-arcade btn-glass" data-close-modal="modal-fruit-detail" style={{ padding: "6px 12px" }}>✕</button>
      </div>
      <div id="fd-modal-body"></div>
    </div>
  </div>

  <div id="modal-diamond-purchase" className="modal-backdrop">
    <div className="modal-panel diamond-purchase-panel" role="dialog" aria-modal="true" aria-labelledby="diamond-purchase-title">
      <div className="diamond-purchase-emblem" aria-hidden="true">💎</div>
      <div className="wallet-eyebrow">DIAMOND TOP-UP</div>
      <h3 id="diamond-purchase-title" className="font-display">Confirm bundle</h3>
      <p id="diamond-purchase-description"></p>
      <div className="diamond-purchase-notice">No payment is processed. The diamond balance is updated in this game.</div>
      <div className="diamond-purchase-actions">
        <button className="btn-arcade btn-glass" data-close-modal="modal-diamond-purchase">Cancel</button>
        <button id="btn-confirm-diamond-purchase" className="btn-arcade btn-gold">Confirm bundle</button>
      </div>
    </div>
  </div>

    </>
  );
}
