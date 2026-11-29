export default function GameUI() {
  return (
    <>

  {/* Toast Stack */}
  <div id="toast-stack" className="toast-stack"></div>

  {/* ==================== 1. HOMEPAGE / MAIN MENU ==================== */}
  <section id="screen-home" className="screen active">
    <nav className="top-nav">
      <div className="brand-logo" id="nav-brand-home">
        <span style={{ fontSize: "1.7rem" }}>🍉</span>
        <span className="brand-title">FRUITVERSE</span>
      </div>
      <div className="nav-pills">
        <button className="nav-pill active" data-nav="home">🏠 Home</button>
        <button className="nav-pill" data-nav="worlds">🗺️ Worlds</button>
        <button className="nav-pill" data-nav="shop">🛒 Shop</button>
        <button className="nav-pill" data-nav="fruitdex">📖 Fruitdex</button>
        <button className="nav-pill" data-nav="achievements">🏆 Trophies</button>
      </div>
      <div className="nav-pills">
        <div className="hud-stat-pill" style={{ borderColor: "rgba(251,191,36,0.4)", color: "#fde68a" }}>
          <span>🪙</span><span id="nav-coins">0</span>
        </div>
        <button className="nav-pill" id="btn-open-profile" title="Player Profile">
          <span id="nav-avatar">🦊</span>
          <span id="nav-player-name">Explorer</span>
          <span id="nav-level-badge" style={{ background: "#38bdf8", color: "#082f49", padding: "1px 7px", borderRadius: "999px", fontSize: "0.74rem", fontWeight: "800" }}>Lv 1</span>
        </button>
        <button className="nav-pill" id="btn-open-settings" title="Audio & Settings">⚙️</button>
      </div>
    </nav>

    <main className="home-container">
      {/* Hero Adventure Banner */}
      <div className="hero-banner">
        <div>
          <div className="hero-badge">✨ Arcade Adventure • 5 Worlds • 14 Discoverable Fruits</div>
          <h1 className="font-display" style={{ fontSize: "clamp(2rem,4vw,3.1rem)", margin: "0 0 10px", lineHeight: "1.08" }}>
            Slice. Discover.<br />Explore. Conquer.
          </h1>
          <p style={{ color: "#cbd5e1", fontSize: "1rem", lineHeight: "1.55", margin: "0 0 22px", maxWidth: "540px" }}>
            Master precision blade combos across enchanted orchards, unleash Golden, Fire, Ice, Rainbow &amp; Magic fruit powers, and build your permanent Fruitdex encyclopedia.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <button id="btn-play-now" className="btn-arcade btn-primary" style={{ padding: "14px 28px", fontSize: "1.12rem" }}>
              ⚔️ PLAY NOW
            </button>
            <button id="btn-go-worlds" className="btn-arcade btn-gold" style={{ padding: "14px 22px", fontSize: "1rem" }}>
              🗺️ WORLD MAP
            </button>
            <button id="btn-arcade-endless" className="btn-arcade btn-glass" style={{ padding: "14px 20px", fontSize: "0.98rem" }}>
              🔥 Endless Arcade
            </button>
          </div>
        </div>

        {/* Current World & Player XP Card */}
        <div style={{ background: "rgba(11,17,32,0.72)", border: "1px solid rgba(148,163,184,0.22)", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "#94a3b8", fontWeight: "700" }}>Active Expedition</span>
            <span id="home-world-badge" style={{ fontSize: "0.78rem", padding: "3px 10px", borderRadius: "999px", background: "rgba(52,211,153,0.18)", color: "#6ee7b7", fontWeight: "700" }}>Tropical Paradise</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div id="home-world-icon" style={{ width: "56px", height: "56px", borderRadius: "16px", background: "linear-gradient(135deg,#059669,#fbbf24)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem" }}>🏝️</div>
            <div style={{ flex: "1" }}>
              <div id="home-next-level-title" className="font-display" style={{ fontSize: "1.18rem", fontWeight: "600" }}>Level 1 — Island Beginning</div>
              <div id="home-world-progress-text" style={{ fontSize: "0.84rem", color: "#94a3b8" }}>0 / 3 Levels Cleared</div>
              <div className="progress-track"><div id="home-world-progress-bar" className="progress-fill" style={{ width: "0%" }}></div></div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(148,163,184,0.15)", paddingTop: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: "5px" }}>
              <span style={{ color: "#cbd5e1", fontWeight: "600" }}>Explorer Level <strong id="home-player-lvl">1</strong></span>
              <span id="home-xp-text" style={{ color: "#38bdf8", fontWeight: "700" }}>0 / 100 XP</span>
            </div>
            <div className="progress-track"><div id="home-xp-bar" className="progress-fill" style={{ width: "0%", background: "linear-gradient(90deg,#38bdf8,#a855f7)" }}></div></div>
          </div>
        </div>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="hero-grid-cards">
        {/* Daily Challenge */}
        <div className="menu-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="font-display" style={{ fontSize: "1.1rem", color: "#fde68a" }}>⚡ Daily Challenge</span>
            <span id="daily-status-pill" style={{ fontSize: "0.75rem", padding: "3px 9px", borderRadius: "999px", background: "rgba(251,191,36,0.2)", color: "#fde68a", fontWeight: "700" }}>Active</span>
          </div>
          <p id="daily-desc" style={{ margin: "0", fontSize: "0.88rem", color: "#cbd5e1", lineHeight: "1.45" }}>
            90-second Blitz! Score 450+ points to earn +150 Coins &amp; +80 XP.
          </p>
          <button id="btn-daily-challenge" className="btn-arcade btn-gold" style={{ padding: "10px 14px", fontSize: "0.9rem", marginTop: "auto" }}>
            ⚡ Start Daily Blitz
          </button>
        </div>

        {/* Fruitdex Progress */}
        <div className="menu-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="font-display" style={{ fontSize: "1.1rem", color: "#6ee7b7" }}>📖 Fruitdex Progress</span>
            <span id="home-fruitdex-count" style={{ fontSize: "0.85rem", fontWeight: "800", color: "#34d399" }}>0 / 14</span>
          </div>
          <p style={{ margin: "0", fontSize: "0.88rem", color: "#cbd5e1", lineHeight: "1.45" }}>
            Discover new fruits during gameplay and unlock botanical profiles after each match.
          </p>
          <div className="progress-track"><div id="home-fruitdex-bar" className="progress-fill" style={{ width: "0%" }}></div></div>
          <button className="btn-arcade btn-glass" data-nav="fruitdex" style={{ padding: "10px 14px", fontSize: "0.9rem", marginTop: "auto" }}>
            🔍 Explore Fruitdex
          </button>
        </div>

        {/* Equipped Gear & Best Score */}
        <div className="menu-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="font-display" style={{ fontSize: "1.1rem", color: "#f9a8d4" }}>✨ Blade &amp; Records</span>
            <span style={{ fontSize: "0.82rem", fontWeight: "700", color: "#fbbf24" }}>Best: <span id="home-best-score">0</span></span>
          </div>
          <div style={{ fontSize: "0.86rem", color: "#cbd5e1", display: "flex", flexDirection: "column", gap: "4px" }}>
            <div>Trail: <strong id="home-eq-trail" style={{ color: "#fff" }}>Classic Sky</strong></div>
            <div>Board: <strong id="home-eq-bg" style={{ color: "#fff" }}>World Theme</strong></div>
            <div>Particles: <strong id="home-eq-particles" style={{ color: "#fff" }}>Juicy Splash</strong></div>
          </div>
          <button className="btn-arcade btn-glass" data-nav="shop" style={{ padding: "10px 14px", fontSize: "0.9rem", marginTop: "auto" }}>
            🛒 Customize in Shop
          </button>
        </div>
      </div>
    </main>
  </section>

  {/* ==================== 2. WORLD MAP ==================== */}
  <section id="screen-worlds" className="screen" style={{ background: "linear-gradient(180deg,#091020 0%,#121d38 100%)" }}>
    <nav className="top-nav">
      <div className="brand-logo" data-nav="home"><span style={{ fontSize: "1.5rem" }}>🍉</span><span className="brand-title">FRUITVERSE</span></div>
      <div className="nav-pills">
        <button className="nav-pill" data-nav="home">🏠 Home</button>
        <button className="nav-pill active" data-nav="worlds">🗺️ Worlds</button>
        <button className="nav-pill" data-nav="shop">🛒 Shop</button>
        <button className="nav-pill" data-nav="fruitdex">📖 Fruitdex</button>
        <button className="nav-pill" data-nav="achievements">🏆 Trophies</button>
      </div>
      <div className="hud-stat-pill" style={{ borderColor: "rgba(251,191,36,0.4)", color: "#fde68a" }}>🪙 <span className="sync-coins">0</span></div>
    </nav>
    <div className="home-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h2 className="font-display" style={{ fontSize: "2rem", margin: "0" }}>World Adventure Map</h2>
          <p style={{ margin: "4px 0 0", color: "#94a3b8" }}>Each world transforms the arena atmosphere, lighting, and fruit waves.</p>
        </div>
      </div>
      <div id="worlds-list" style={{ display: "flex", flexDirection: "column", gap: "18px" }}></div>
    </div>
  </section>

  {/* ==================== 3. LEVEL INTRODUCTION SCENE ==================== */}
  <section id="screen-level-intro" className="screen" style={{ alignItems: "center", justifyContent: "center", padding: "24px" }}>
    <div id="intro-card" style={{ maxWidth: "660px", width: "100%", borderRadius: "26px", padding: "32px", border: "2px solid rgba(255,255,255,0.22)", boxShadow: "0 28px 64px rgba(0,0,0,0.65)", backdropFilter: "blur(12px)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <span id="intro-world-name" style={{ fontSize: "0.85rem", fontWeight: "800", letterSpacing: "0.08em", textTransform: "uppercase", color: "#fde68a" }}>TROPICAL PARADISE</span>
        <span id="intro-difficulty" style={{ fontSize: "0.78rem", padding: "4px 10px", borderRadius: "999px", background: "rgba(255,255,255,0.16)", fontWeight: "700" }}>Normal</span>
      </div>
      <h2 id="intro-level-title" className="font-display" style={{ fontSize: "2.2rem", margin: "0 0 8px" }}>LEVEL 1 — ISLAND BEGINNING</h2>
      <p id="intro-objective" style={{ fontSize: "1.05rem", color: "#e2e8f0", margin: "0 0 20px" }}>Objective: Reach 300 points before losing 3 lives.</p>

      <div className="grid-3" style={{ marginBottom: "22px" }}>
        <div style={{ background: "rgba(15,23,42,0.65)", borderRadius: "14px", padding: "12px", textAlign: "center" }}>
          <div style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: "600" }}>TARGET SCORE</div>
          <div id="intro-target" className="font-display" style={{ fontSize: "1.4rem", color: "#fde68a" }}>300</div>
        </div>
        <div style={{ background: "rgba(15,23,42,0.65)", borderRadius: "14px", padding: "12px", textAlign: "center" }}>
          <div style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: "600" }}>TIME LIMIT</div>
          <div id="intro-time" className="font-display" style={{ fontSize: "1.4rem", color: "#38bdf8" }}>Unlimited</div>
        </div>
        <div style={{ background: "rgba(15,23,42,0.65)", borderRadius: "14px", padding: "12px", textAlign: "center" }}>
          <div style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: "600" }}>REWARDS</div>
          <div id="intro-rewards" className="font-display" style={{ fontSize: "1.15rem", color: "#34d399" }}>+100 🪙 / +50 XP</div>
        </div>
      </div>

      <div style={{ background: "rgba(15,23,42,0.55)", borderRadius: "14px", padding: "14px", marginBottom: "24px", fontSize: "0.9rem", color: "#cbd5e1" }}>
        <strong style={{ color: "#fff" }}>Special Fruits Active:</strong> <span id="intro-specials">Golden Fruit, Fire Fruit, World Fruit</span>
      </div>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "flex-end" }}>
        <button id="btn-intro-back" className="btn-arcade btn-glass" style={{ padding: "12px 20px" }}>← Back</button>
        <button id="btn-intro-start" className="btn-arcade btn-primary" style={{ padding: "14px 30px", fontSize: "1.1rem" }}>⚔️ START LEVEL</button>
      </div>
    </div>
  </section>

  {/* ==================== 4. GAMEPLAY SCREEN (FULL VIEWPORT) ==================== */}
  <section id="screen-game" className="screen">
    <canvas id="game-canvas"></canvas>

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
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>ACCURACY</div>
          <div id="go-accuracy" className="font-display" style={{ fontSize: "1.35rem", color: "#451a03" }}>100%</div>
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
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>LIVES LEFT</div>
          <div id="go-lives" className="font-display" style={{ fontSize: "1.35rem", color: "#be123c" }}>0</div>
        </div>
        <div className="stat-parchment-box">
          <div style={{ fontSize: "0.72rem", fontWeight: "700", color: "#78350f" }}>DISCOVERIES</div>
          <div id="go-disc-count" className="font-display" style={{ fontSize: "1.35rem", color: "#15803d" }}>0</div>
        </div>
      </div>

      {/* Level Up Banner (shown when earned XP levels up) */}
      <div id="go-levelup-banner" style={{ display: "none", background: "linear-gradient(90deg,#f59e0b,#ec4899)", color: "#fff", borderRadius: "14px", padding: "10px 16px", textAlign: "center", fontFamily: "'Fredoka',sans-serif", fontSize: "1.05rem", marginBottom: "16px" }}>
        🎉 LEVEL UP! You reached Explorer Level <span id="go-new-level">2</span>!
      </div>

      {/* Step 2: Post-Game Fruit Discovery Reveal */}
      <div id="go-discovery-section" style={{ borderTop: "2px dashed rgba(139,90,43,0.35)", paddingTop: "18px", marginBottom: "18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "10px" }}>
          <h3 className="font-display" style={{ margin: "0", fontSize: "1.4rem", color: "#7c2d12" }}>🌟 YOUR FRUIT DISCOVERIES!</h3>
          <span id="go-discovery-bonus-pill" style={{ fontSize: "0.82rem", fontWeight: "700", color: "#15803d", background: "#dcfce7", padding: "4px 10px", borderRadius: "999px" }}>Select any card to explore</span>
        </div>
        <div id="go-discovery-carousel" className="discovery-carousel"></div>

        {/* Step 3: Educational Info Panel */}
        <div id="go-edu-panel" style={{ display: "none", background: "#fffbf2", border: "2px solid #d97706", borderRadius: "18px", padding: "18px", marginTop: "12px" }}></div>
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
    <nav className="top-nav">
      <div className="brand-logo" data-nav="home"><span style={{ fontSize: "1.5rem" }}>🍉</span><span className="brand-title">FRUITVERSE</span></div>
      <div className="nav-pills">
        <button className="nav-pill" data-nav="home">🏠 Home</button>
        <button className="nav-pill" data-nav="worlds">🗺️ Worlds</button>
        <button className="nav-pill active" data-nav="shop">🛒 Shop</button>
        <button className="nav-pill" data-nav="fruitdex">📖 Fruitdex</button>
        <button className="nav-pill" data-nav="achievements">🏆 Trophies</button>
      </div>
      <div className="hud-stat-pill" style={{ borderColor: "rgba(251,191,36,0.4)", color: "#fde68a" }}>🪙 <span className="sync-coins">0</span></div>
    </nav>
    <div className="home-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h2 className="font-display" style={{ fontSize: "2rem", margin: "0" }}>Armory &amp; Power-Up Shop</h2>
          <p style={{ margin: "4px 0 0", color: "#94a3b8" }}>Equip trails, backgrounds, particles, and stock up on active gameplay items.</p>
        </div>
        <div id="shop-tabs" className="nav-pills"></div>
      </div>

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
    <nav className="top-nav">
      <div className="brand-logo" data-nav="home"><span style={{ fontSize: "1.5rem" }}>🍉</span><span className="brand-title">FRUITVERSE</span></div>
      <div className="nav-pills">
        <button className="nav-pill" data-nav="home">🏠 Home</button>
        <button className="nav-pill" data-nav="worlds">🗺️ Worlds</button>
        <button className="nav-pill" data-nav="shop">🛒 Shop</button>
        <button className="nav-pill active" data-nav="fruitdex">📖 Fruitdex</button>
        <button className="nav-pill" data-nav="achievements">🏆 Trophies</button>
      </div>
      <div className="hud-stat-pill" style={{ borderColor: "rgba(52,211,153,0.4)", color: "#6ee7b7" }}>📖 <span id="fruitdex-header-count">0 / 14</span></div>
    </nav>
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
    <nav className="top-nav">
      <div className="brand-logo" data-nav="home"><span style={{ fontSize: "1.5rem" }}>🍉</span><span className="brand-title">FRUITVERSE</span></div>
      <div className="nav-pills">
        <button className="nav-pill" data-nav="home">🏠 Home</button>
        <button className="nav-pill" data-nav="worlds">🗺️ Worlds</button>
        <button className="nav-pill" data-nav="shop">🛒 Shop</button>
        <button className="nav-pill" data-nav="fruitdex">📖 Fruitdex</button>
        <button className="nav-pill active" data-nav="achievements">🏆 Trophies</button>
      </div>
      <div className="hud-stat-pill" style={{ borderColor: "rgba(251,191,36,0.4)", color: "#fde68a" }}>🪙 <span className="sync-coins">0</span></div>
    </nav>
    <div className="home-container">
      <div>
        <h2 className="font-display" style={{ fontSize: "2rem", margin: "0" }}>Achievements &amp; Quests</h2>
        <p style={{ margin: "4px 0 0", color: "#94a3b8" }}>Every slice, combo, and world victory advances your permanent milestones.</p>
      </div>
      <div id="achievements-grid" className="grid-2"></div>
    </div>
  </section>

  {/* ==================== MODALS: PROFILE, SETTINGS, FRUIT DETAIL ==================== */}
  <div id="modal-profile" className="modal-backdrop">
    <div className="modal-panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 className="font-display" style={{ fontSize: "1.5rem", margin: "0" }}>Explorer Profile</h3>
        <button className="btn-arcade btn-glass" data-close-modal="modal-profile" style={{ padding: "6px 12px" }}>✕</button>
      </div>
      <div style={{ display: "flex", gap: "14px", alignItems: "center", marginBottom: "18px", flexWrap: "wrap" }}>
        <div id="profile-current-avatar" style={{ width: "64px", height: "64px", borderRadius: "18px", background: "#1e293b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.3rem", border: "2px solid #fbbf24" }}>🦊</div>
        <div style={{ flex: "1", minWidth: "180px" }}>
          <label style={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: "700" }}>EXPLORER NAME</label>
          <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
            <input id="profile-name-input" type="text" maxLength="18" style={{ flex: "1", padding: "9px 12px", borderRadius: "10px", background: "#0b1120", border: "1px solid rgba(148,163,184,0.3)", color: "#fff", fontWeight: "600" }} />
            <button id="btn-save-profile-name" className="btn-arcade btn-emerald" style={{ padding: "9px 14px" }}>Save</button>
          </div>
        </div>
      </div>
      <div style={{ marginBottom: "18px" }}>
        <div style={{ fontSize: "0.78rem", color: "#94a3b8", fontWeight: "700", marginBottom: "8px" }}>SWITCH / CREATE PROFILE</div>
        <div id="profile-switcher-list" style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}></div>
        <button id="btn-create-new-profile" className="btn-arcade btn-glass" style={{ padding: "8px 14px", fontSize: "0.85rem" }}>+ New Explorer Profile</button>
      </div>
      <div className="grid-3" id="profile-stats-grid"></div>
    </div>
  </div>

  <div id="modal-settings" className="modal-backdrop">
    <div className="modal-panel" style={{ maxWidth: "440px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
        <h3 className="font-display" style={{ fontSize: "1.5rem", margin: "0" }}>Audio &amp; Performance</h3>
        <button className="btn-arcade btn-glass" data-close-modal="modal-settings" style={{ padding: "6px 12px" }}>✕</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <label style={{ fontWeight: "600" }}>🎵 Music Volume</label>
            <button id="btn-toggle-music" className="btn-arcade btn-glass" style={{ padding: "4px 10px", fontSize: "0.8rem" }}>ON</button>
          </div>
          <input id="slider-music-vol" type="range" min="0" max="1" step="0.05" defaultValue="0.4" style={{ width: "100%" }} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <label style={{ fontWeight: "600" }}>🔊 Sound Effects Volume</label>
            <button id="btn-toggle-sfx" className="btn-arcade btn-glass" style={{ padding: "4px 10px", fontSize: "0.8rem" }}>ON</button>
          </div>
          <input id="slider-sfx-vol" type="range" min="0" max="1" step="0.05" defaultValue="0.7" style={{ width: "100%" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: "600" }}>⚡ High-Performance Particles</span>
          <button id="btn-toggle-perf" className="btn-arcade btn-glass" style={{ padding: "6px 12px", fontSize: "0.85rem" }}>High</button>
        </div>
      </div>
    </div>
  </div>

  <div id="modal-fruit-detail" className="modal-backdrop">
    <div className="modal-panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <h3 id="fd-modal-title" className="font-display" style={{ fontSize: "1.65rem", margin: "0" }}>Fruit Details</h3>
        <button className="btn-arcade btn-glass" data-close-modal="modal-fruit-detail" style={{ padding: "6px 12px" }}>✕</button>
      </div>
      <div id="fd-modal-body"></div>
    </div>
  </div>

  

    </>
  );
}
