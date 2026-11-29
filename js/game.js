(() => {
    'use strict';

    /* ============================================================
       1. BOTANICAL FRUIT DATABASE (14 ACCURATE FRUITS)
       ============================================================ */
    const FRUITS = [
      {
        id: 'mango', name: 'Mango', scientific: 'Mangifera indica', origin: 'South Asia (Northeast India & Myanmar)',
        color: '#f59e0b', flesh: '#fbbf24', rind: '#ea580c', juice: '#f59e0b', radius: 36, points: 15,
        vitamins: 'Vitamin C, Vitamin A, Folate', minerals: 'Potassium, Copper',
        highlights: 'Rich in Vitamin C, beta-carotene, and dietary fibre.',
        fact: 'Mango belongs to the Anacardiaceae family, making it a botanical relative of cashews and pistachios.',
        culinary: 'Enjoyed fresh, in smoothies, chutneys, salsas, sorbets, and sticky rice desserts.',
        season: 'Spring through Summer (March–July in South Asia)'
      },
      {
        id: 'watermelon', name: 'Watermelon', scientific: 'Citrullus lanatus', origin: 'Northeast Africa',
        color: '#ef4444', flesh: '#f43f5e', rind: '#15803d', juice: '#fb7185', radius: 44, points: 10,
        vitamins: 'Vitamin C, Vitamin A', minerals: 'Potassium, Magnesium',
        highlights: 'Over 90% water content; contains lycopene and citrulline.',
        fact: 'Watermelons were domesticated in Africa over 4,000 years ago and are botanically classified as a pepo berry.',
        culinary: 'Served chilled in slices, fruit salads, juices, granitas, and savoury feta salads.',
        season: 'Summer (June–August)'
      },
      {
        id: 'strawberry', name: 'Strawberry', scientific: 'Fragaria × ananassa', origin: 'Europe (18th-century hybrid of New World species)',
        color: '#e11d48', flesh: '#fb7185', rind: '#be123c', juice: '#f43f5e', radius: 30, points: 15,
        vitamins: 'Vitamin C, Folate', minerals: 'Manganese, Potassium',
        highlights: 'High in Vitamin C and anthocyanin antioxidants.',
        fact: 'Strawberries are the only fruit that wear their tiny achenes (seeds) on the outside—about 200 per berry.',
        culinary: 'Used fresh, in jams, shortcakes, tarts, smoothies, and balsamic reductions.',
        season: 'Spring to Early Summer'
      },
      {
        id: 'pineapple', name: 'Pineapple', scientific: 'Ananas comosus', origin: 'South America (Paraná–Paraguay River basin)',
        color: '#eab308', flesh: '#fde047', rind: '#a16207', juice: '#facc15', radius: 42, points: 20,
        vitamins: 'Vitamin C, Vitamin B6', minerals: 'Manganese, Copper',
        highlights: 'Contains bromelain enzyme and provides abundant Vitamin C & manganese.',
        fact: 'A pineapple is a multiple fruit formed by dozens of individual berry-like fruitlets fusing together.',
        culinary: 'Grilled rings, juices, salsas, curries, upside-down cakes, and marinades.',
        season: 'Year-round in tropics; peak March–July'
      },
      {
        id: 'kiwi', name: 'Kiwi', scientific: 'Actinidia deliciosa', origin: 'Central & Eastern China',
        color: '#84cc16', flesh: '#a3e635', rind: '#78552b', juice: '#84cc16', radius: 32, points: 15,
        vitamins: 'Vitamin C, Vitamin K, Vitamin E', minerals: 'Potassium, Copper',
        highlights: 'Exceptionally dense in Vitamin C, Vitamin K, and soluble fibre.',
        fact: 'Originally called Chinese gooseberry, it was renamed kiwifruit in New Zealand in the 1950s.',
        culinary: 'Scooped fresh, sliced onto pavlovas, blended in green smoothies, or paired with yogurt.',
        season: 'Autumn through Spring'
      },
      {
        id: 'dragonfruit', name: 'Dragon Fruit', scientific: 'Selenicereus undatus', origin: 'Southern Mexico & Central America',
        color: '#ec4899', flesh: '#f8fafc', rind: '#db2777', juice: '#f472b6', radius: 38, points: 25,
        vitamins: 'Vitamin C, B-group Vitamins', minerals: 'Magnesium, Iron',
        highlights: 'Low-calorie cactus fruit rich in magnesium, fibre, and betalains.',
        fact: 'Dragon fruit grows on night-blooming climbing cacti whose flowers open for only a single night.',
        culinary: 'Chilled halves, smoothie bowls, sorbets, fruit salads, and mocktails.',
        season: 'Summer to Early Autumn'
      },
      {
        id: 'blueberry', name: 'Blueberry', scientific: 'Vaccinium corymbosum', origin: 'North America',
        color: '#3b82f6', flesh: '#93c5fd', rind: '#1d4ed8', juice: '#60a5fa', radius: 28, points: 20,
        vitamins: 'Vitamin C, Vitamin K', minerals: 'Manganese',
        highlights: 'Packed with anthocyanins, Vitamin K, and manganese.',
        fact: 'Blueberries are one of the few commercially grown fruits native to North America.',
        culinary: 'Eaten fresh, baked into muffins and pancakes, or simmered into compotes.',
        season: 'Summer (June–August)'
      },
      {
        id: 'orange', name: 'Orange', scientific: 'Citrus × sinensis', origin: 'Southern China & Northeast India',
        color: '#f97316', flesh: '#fb923c', rind: '#ea580c', juice: '#fb923c', radius: 35, points: 12,
        vitamins: 'Vitamin C, Folate, Thiamine', minerals: 'Potassium, Calcium',
        highlights: 'Classic source of Vitamin C, flavonoids, and soluble pectin fibre.',
        fact: 'Sweet oranges are an ancient hybrid between pomelo (Citrus maxima) and mandarin (Citrus reticulata).',
        culinary: 'Fresh juice, segments in salads, marmalades, zest for baking, and glazes.',
        season: 'Winter through Spring'
      },
      {
        id: 'banana', name: 'Banana', scientific: 'Musa acuminata', origin: 'Malay Peninsula & Maritime Southeast Asia',
        color: '#facc15', flesh: '#fef9c3', rind: '#eab308', juice: '#fde047', radius: 36, points: 12,
        vitamins: 'Vitamin B6, Vitamin C', minerals: 'Potassium, Magnesium',
        highlights: 'High in potassium, Vitamin B6, and natural energy-rich carbohydrates.',
        fact: 'Botanically, bananas are berries growing on giant herbaceous plants rather than woody trees.',
        culinary: 'Fresh snack, smoothies, banana bread, caramelized desserts, and oatmeal toppings.',
        season: 'Available year-round'
      },
      {
        id: 'pomegranate', name: 'Pomegranate', scientific: 'Punica granatum', origin: 'Iran to Northern India',
        color: '#be123c', flesh: '#e11d48', rind: '#9f1239', juice: '#be123c', radius: 36, points: 22,
        vitamins: 'Vitamin C, Vitamin K, Folate', minerals: 'Potassium',
        highlights: 'Rich in punicalagin polyphenols, Vitamin K, and potassium.',
        fact: 'A single pomegranate can hold over 600 ruby-red, juice-filled seed sacs called arils.',
        culinary: 'Sprinkled over salads, grain bowls, yogurt, pressed into juice, or reduced into molasses.',
        season: 'Autumn to Early Winter'
      },
      {
        id: 'apple', name: 'Apple', scientific: 'Malus domestica', origin: 'Central Asia (Tian Shan mountains)',
        color: '#dc2626', flesh: '#fef3c7', rind: '#b91c1c', juice: '#fca5a5', radius: 35, points: 10,
        vitamins: 'Vitamin C', minerals: 'Potassium',
        highlights: 'Good source of dietary fibre (pectin) and quercetin polyphenols.',
        fact: 'Over 7,500 cultivars of apples exist worldwide, all tracing back to wild Malus sieversii.',
        culinary: 'Crisp snack, pies, ciders, applesauce, Waldorf salads, and roasted savory pairings.',
        season: 'Late Summer through Autumn'
      },
      {
        id: 'coconut', name: 'Coconut', scientific: 'Cocos nucifera', origin: 'Indo-Pacific Coastal Regions',
        color: '#78350f', flesh: '#f8fafc', rind: '#451a03', juice: '#e2e8f0', radius: 38, points: 18,
        vitamins: 'Vitamin C (in water), B Vitamins', minerals: 'Manganese, Copper, Iron, Potassium',
        highlights: 'Provides hydrating electrolytes in coconut water and manganese in the meat.',
        fact: 'Coconuts are buoyant drupes capable of drifting across oceans to sprout on distant beaches.',
        culinary: 'Coconut water, curries, coconut milk, toasted flakes, and tropical desserts.',
        season: 'Year-round in coastal tropics'
      },
      {
        id: 'starfruit', name: 'Starfruit', scientific: 'Averrhoa carambola', origin: 'Maritime Southeast Asia',
        color: '#eab308', flesh: '#fef08a', rind: '#ca8a04', juice: '#fde047', radius: 34, points: 24,
        vitamins: 'Vitamin C, Vitamin B5', minerals: 'Copper, Potassium',
        highlights: 'Crisp, low-calorie fruit rich in Vitamin C and copper.',
        fact: 'When sliced crosswise, its five-angled ribs reveal a natural five-pointed star shape.',
        culinary: 'Sliced fresh for salads, garnishes, chutneys, and refreshing tropical drinks.',
        season: 'Late Summer and Winter harvests'
      },
      {
        id: 'passionfruit', name: 'Passion Fruit', scientific: 'Passiflora edulis', origin: 'Southern Brazil, Paraguay & Northern Argentina',
        color: '#7e22ce', flesh: '#facc15', rind: '#581c87', juice: '#f59e0b', radius: 32, points: 22,
        vitamins: 'Vitamin C, Vitamin A', minerals: 'Iron, Potassium, Magnesium',
        highlights: 'Aromatic pulp packed with dietary fibre, Vitamin C, and provitamin A.',
        fact: 'Its name comes from 16th-century Spanish explorers who saw religious symbolism in its intricate flower.',
        culinary: 'Curds, mousses, cheesecakes, cocktails, glazes, and yogurt toppings.',
        season: 'Summer through Autumn'
      }
    ];

    /* ============================================================
       2. WORLDS & LEVELS (5 WORLDS x 3 LEVELS = 15 LEVELS)
       ============================================================ */
    const WORLDS = [
      {
        id: 'tropical', name: 'Tropical Paradise', icon: '🏝️',
        bgGradient: ['#0c4a6e', '#0e7490', '#f59e0b'],
        desc: 'Warm sunlight, ocean breezes, palm silhouettes, and golden-ripe tropical fruits.',
        fruits: ['mango', 'pineapple', 'coconut', 'banana', 'watermelon'],
        levels: [
          { id: 't1', num: 1, title: 'Island Beginning', difficulty: 'Easy', target: 300, timeLimit: 0, rewardCoins: 100, rewardXp: 50, specials: 'Golden Fruit, World Fruit' },
          { id: 't2', num: 2, title: 'Lagoon Breeze', difficulty: 'Normal', target: 520, timeLimit: 75, rewardCoins: 140, rewardXp: 75, specials: 'Golden, Fire, World Fruit' },
          { id: 't3', num: 3, title: 'Volcano Sunset', difficulty: 'Challenging', target: 800, timeLimit: 80, rewardCoins: 200, rewardXp: 110, specials: 'All Tropical Specials + Bombs' }
        ]
      },
      {
        id: 'berry', name: 'Berry Kingdom', icon: '🫐',
        bgGradient: ['#1e1b4b', '#4c1d95', '#be185d'],
        desc: 'Magical twilight forest with glowing fireflies, berry particles, and vibrant canopy light.',
        fruits: ['strawberry', 'blueberry', 'pomegranate', 'dragonfruit', 'apple'],
        levels: [
          { id: 'b1', num: 1, title: 'Firefly Glade', difficulty: 'Normal', target: 650, timeLimit: 75, rewardCoins: 150, rewardXp: 85, specials: 'Rainbow, Magic, World Fruit' },
          { id: 'b2', num: 2, title: 'Bramble Hollow', difficulty: 'Normal', target: 900, timeLimit: 80, rewardCoins: 190, rewardXp: 110, specials: 'Fire, Rainbow, World Fruit' },
          { id: 'b3', num: 3, title: 'Royal Berry Throne', difficulty: 'Hard', target: 1200, timeLimit: 85, rewardCoins: 260, rewardXp: 150, specials: 'All Specials + Rapid Waves' }
        ]
      },
      {
        id: 'citrus', name: 'Citrus Valley', icon: '🍊',
        bgGradient: ['#14532d', '#65a30d', '#f59e0b'],
        desc: 'Sun-drenched orange groves with golden-green hills and zesty citrus mist.',
        fruits: ['orange', 'kiwi', 'starfruit', 'mango', 'apple'],
        levels: [
          { id: 'c1', num: 1, title: 'Sunlit Groves', difficulty: 'Normal', target: 850, timeLimit: 75, rewardCoins: 180, rewardXp: 100, specials: 'Fire, Golden, World Fruit' },
          { id: 'c2', num: 2, title: 'Zest Cascade', difficulty: 'Hard', target: 1150, timeLimit: 80, rewardCoins: 230, rewardXp: 135, specials: 'Golden, Fire, Ice, World Fruit' },
          { id: 'c3', num: 3, title: 'Solar Harvest', difficulty: 'Hard', target: 1500, timeLimit: 85, rewardCoins: 300, rewardXp: 175, specials: 'All Specials + Double Volleys' }
        ]
      },
      {
        id: 'frozen', name: 'Frozen Gardens', icon: '❄️',
        bgGradient: ['#082f49', '#0369a1', '#67e8f9'],
        desc: 'Crystal ice canopies, drifting snow particles, and crisp arctic aurora light.',
        fruits: ['blueberry', 'kiwi', 'dragonfruit', 'apple', 'pomegranate'],
        levels: [
          { id: 'f1', num: 1, title: 'Frostbite Gate', difficulty: 'Hard', target: 1100, timeLimit: 75, rewardCoins: 220, rewardXp: 130, specials: 'Ice, Magic, World Fruit' },
          { id: 'f2', num: 2, title: 'Crystal Conservatory', difficulty: 'Hard', target: 1450, timeLimit: 80, rewardCoins: 280, rewardXp: 165, specials: 'Ice, Rainbow, Golden' },
          { id: 'f3', num: 3, title: 'Aurora Summit', difficulty: 'Expert', target: 1850, timeLimit: 85, rewardCoins: 360, rewardXp: 210, specials: 'All Specials + Blizzard Waves' }
        ]
      },
      {
        id: 'mystic', name: 'Mystic Orchard', icon: '🔮',
        bgGradient: ['#1e0a3c', '#581c87', '#c026d3'],
        desc: 'Enchanted purple twilight, floating arcane motes, and cosmic starfruit energy.',
        fruits: ['passionfruit', 'starfruit', 'dragonfruit', 'pomegranate', 'mango'],
        levels: [
          { id: 'm1', num: 1, title: 'Arcane Roots', difficulty: 'Hard', target: 1400, timeLimit: 75, rewardCoins: 280, rewardXp: 170, specials: 'Magic, Rainbow, World Fruit' },
          { id: 'm2', num: 2, title: 'Starlight Canopy', difficulty: 'Expert', target: 1800, timeLimit: 80, rewardCoins: 350, rewardXp: 215, specials: 'All Specials + High Combo' },
          { id: 'm3', num: 3, title: 'Crown of Fruitverse', difficulty: 'Master', target: 2300, timeLimit: 90, rewardCoins: 500, rewardXp: 300, specials: 'Grand Finale Barrage' }
        ]
      }
    ];

    /* ============================================================
       3. SHOP CATALOG & POWER-UP ITEMS
       ============================================================ */
    const SHOP_ITEMS = [
      // Trails
      { id: 'trail_default', cat: 'Trails', name: 'Classic Sky', desc: 'Bright white-blue blade trail with crisp taper.', price: 0, icon: '⚡', preview: '#38bdf8' },
      { id: 'trail_fire', cat: 'Trails', name: 'Blaze Ember', desc: 'Fiery orange-red glowing trail with ember sparks.', price: 180, icon: '🔥', preview: '#f97316' },
      { id: 'trail_ice', cat: 'Trails', name: 'Glacier Frost', desc: 'Crystalline cyan frozen trail with ice glints.', price: 200, icon: '❄️', preview: '#22d3ee' },
      { id: 'trail_rainbow', cat: 'Trails', name: 'Prism Arc', desc: 'Animated multicolored rainbow ribbon trail.', price: 280, icon: '🌈', preview: '#ec4899' },
      { id: 'trail_neon', cat: 'Trails', name: 'Cyber Neon', desc: 'Electric magenta-cyan high-voltage blade.', price: 320, icon: '💠', preview: '#a855f7' },

      // Backgrounds
      { id: 'bg_world', cat: 'Backgrounds', name: 'World Adaptive', desc: 'Automatically uses the active World backdrop.', price: 0, icon: '🗺️', preview: '#0e7490' },
      { id: 'bg_wood', cat: 'Backgrounds', name: 'Master Cutting Board', desc: 'Classic warm wooden arcade board with grain lighting.', price: 120, icon: '🪵', preview: '#78350f' },
      { id: 'bg_zen', cat: 'Backgrounds', name: 'Bamboo Dojo', desc: 'Rich dark walnut & bamboo arcade paneling.', price: 240, icon: '🎋', preview: '#14532d' },
      { id: 'bg_cosmic', cat: 'Backgrounds', name: 'Starlight Slate', desc: 'Deep obsidian nebula board with subtle stars.', price: 300, icon: '🌌', preview: '#312e81' },

      // Avatars
      { id: 'av_fox', cat: 'Avatars', name: 'Blaze Fox', desc: 'Agile forest explorer.', price: 0, icon: '🦊', preview: '#f97316' },
      { id: 'av_panda', cat: 'Avatars', name: 'Dojo Panda', desc: 'Calm master of precision.', price: 100, icon: '🐼', preview: '#64748b' },
      { id: 'av_owl', cat: 'Avatars', name: 'Scholar Owl', desc: 'Keeper of the Fruitdex.', price: 150, icon: '🦉', preview: '#8b5cf6' },
      { id: 'av_dragon', cat: 'Avatars', name: 'Citrus Dragon', desc: 'Mythic guardian of the orchard.', price: 280, icon: '🐲', preview: '#10b981' },

      // Particle Effects
      { id: 'fx_juicy', cat: 'Particles', name: 'Juicy Splash', desc: 'Natural fruit juice droplets and pulp bursts.', price: 0, icon: '💦', preview: '#fb7185' },
      { id: 'fx_sparkle', cat: 'Particles', name: 'Starburst Dust', desc: 'Adds shimmering star motes to every slice.', price: 190, icon: '✨', preview: '#fbbf24' },
      { id: 'fx_confetti', cat: 'Particles', name: 'Fiesta Pop', desc: 'Festive colorful ribbons burst on combos.', price: 240, icon: '🎉', preview: '#34d399' },

      // Special Visual Effects
      { id: 'vfx_clean', cat: 'Visual FX', name: 'Arcade Crisp', desc: 'Balanced screen flashes and combo rings.', price: 0, icon: '🎯', preview: '#38bdf8' },
      { id: 'vfx_shockwave', cat: 'Visual FX', name: 'Shockwave Rings', desc: 'Expanding kinetic rings on every combo & special.', price: 260, icon: '💫', preview: '#c084fc' }
    ];

    const POWERUPS = [
      { id: 'time_boost', name: 'Time Boost', icon: '⏳', price: 60, duration: 7, key: '1', desc: 'Slows fruit physics for 7s for surgical combos.' },
      { id: 'score_mult', name: 'Score Multiplier', icon: '✖️', price: 80, duration: 9, key: '2', desc: 'Grants 2x points on all slices for 9s.' },
      { id: 'magnet_bonus', name: 'Magnet Bonus', icon: '🧲', price: 75, duration: 10, key: '3', desc: 'Pulls special fruits slightly toward your blade.' },
      { id: 'extra_life', name: 'Extra Life', icon: '❤️', price: 90, duration: 0, key: '4', desc: 'Restores +1 life immediately (max 3 lives).' },
      { id: 'combo_boost', name: 'Combo Boost', icon: '🔥', price: 70, duration: 12, key: '5', desc: 'Doubles the combo timing window for 12s.' },
      { id: 'fruit_radar', name: 'Fruit Radar', icon: '📡', price: 65, duration: 12, key: '6', desc: 'Reveals incoming special fruit alerts ahead of launch.' }
    ];

    const ACHIEVEMENTS = [
      { id: 'first_slice', title: 'First Slice', desc: 'Slice your very first fruit.', target: 1, stat: 'totalSliced', rewardCoins: 50, icon: '🗡️' },
      { id: 'slice_100', title: 'Fruit Harvester', desc: 'Slice 100 fruits across all games.', target: 100, stat: 'totalSliced', rewardCoins: 150, icon: '🍉' },
      { id: 'combo_5', title: 'Blitz Maestro', desc: 'Achieve a x5 Combo in a single match.', target: 5, stat: 'highestCombo', rewardCoins: 120, icon: '⚡' },
      { id: 'disc_5', title: 'Botanical Novice', desc: 'Discover 5 unique fruits in Fruitdex.', target: 5, stat: 'discoveredCount', rewardCoins: 120, icon: '📖' },
      { id: 'disc_all', title: 'Grand Botanist', desc: 'Discover all 14 fruits in Fruitdex.', target: 14, stat: 'discoveredCount', rewardCoins: 400, icon: '👑' },
      { id: 'special_10', title: 'Power Seeker', desc: 'Slice 10 Special Fruits (Golden, Fire, Ice, etc.).', target: 10, stat: 'specialsSliced', rewardCoins: 180, icon: '🌟' },
      { id: 'world_clear', title: 'Island Conqueror', desc: 'Complete all 3 levels of Tropical Paradise.', target: 3, stat: 'tropicalCleared', rewardCoins: 250, icon: '🏝️' }
    ];

    /* ============================================================
       4. PERSISTENT PROFILE & STATE MANAGEMENT
       ============================================================ */
    const STORAGE_KEY = 'fruitverse_save_v2';

    function createDefaultProfile(name = 'Explorer', avatar = '🦊') {
      return {
        id: 'p_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        name,
        avatar,
        xp: 0,
        level: 1,
        coins: 250,
        bestScore: 0,
        totalSliced: 0,
        highestCombo: 1,
        gamesPlayed: 0,
        specialsSliced: 0,
        discovered: [],
        fruitCounts: {},
        clearedLevels: [],
        unlockedAchievements: [],
        ownedShop: ['trail_default', 'bg_world', 'av_fox', 'fx_juicy', 'vfx_clean'],
        equipped: {
          Trails: 'trail_default',
          Backgrounds: 'bg_world',
          Avatars: 'av_fox',
          Particles: 'fx_juicy',
          'Visual FX': 'vfx_clean'
        },
        inventory: {
          time_boost: 2,
          score_mult: 2,
          magnet_bonus: 1,
          extra_life: 1,
          combo_boost: 1,
          fruit_radar: 1
        },
        dailyLastDate: ''
      };
    }

    let appState = {
      activeProfileId: null,
      profiles: [],
      settings: { musicOn: true, sfxOn: true, musicVol: 0.35, sfxVol: 0.7, highPerf: true }
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
            appState = parsed;
            return;
          }
        }
      } catch (e) {}
      const def = createDefaultProfile('Explorer', '🦊');
      appState.profiles = [def];
      appState.activeProfileId = def.id;
      saveState();
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (e) {}
    }

    function getProfile() {
      let p = appState.profiles.find(x => x.id === appState.activeProfileId);
      if (!p) {
        p = appState.profiles[0];
        appState.activeProfileId = p.id;
      }
      return p;
    }

    function xpNeededForLevel(lvl) {
      return 100 + (lvl - 1) * 65;
    }

    function addXpToProfile(p, amount) {
      let leveledUp = false;
      p.xp += amount;
      while (p.xp >= xpNeededForLevel(p.level)) {
        p.xp -= xpNeededForLevel(p.level);
        p.level += 1;
        p.coins += 50;
        leveledUp = true;
      }
      return leveledUp;
    }

    /* ============================================================
       5. WEB AUDIO API SOUND & MUSIC ENGINE
       ============================================================ */
    const Sound = (() => {
      let ctx = null;
      let musicTimer = null;
      let currentTheme = 'menu';
      let noteIdx = 0;

      function ensureCtx() {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        return ctx;
      }

      function playTone(freq, dur, type = 'sine', vol = 0.25, slideTo = null) {
        if (!appState.settings.sfxOn) return;
        const c = ensureCtx();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
        const v = vol * appState.settings.sfxVol;
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(v, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
      }

      function slice(combo = 1) {
        playTone(460 + combo * 45, 0.09, 'triangle', 0.26, 180);
        playTone(900 + combo * 60, 0.06, 'sine', 0.14, 1300);
      }
      function combo(count) {
        const base = 523.25 * Math.pow(1.12, Math.min(count, 8));
        playTone(base, 0.14, 'sine', 0.22);
        setTimeout(() => playTone(base * 1.25, 0.18, 'triangle', 0.22), 55);
      }
      function golden() {
        [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playTone(f, 0.22, 'sine', 0.25), i * 55));
      }
      function fire() {
        playTone(220, 0.28, 'sawtooth', 0.2, 540);
      }
      function ice() {
        [1046, 1318, 1567].forEach((f, i) => setTimeout(() => playTone(f, 0.24, 'sine', 0.18), i * 45));
      }
      function rainbow() {
        [440, 554, 659, 880, 1108].forEach((f, i) => setTimeout(() => playTone(f, 0.2, 'triangle', 0.22), i * 45));
      }
      function bomb() {
        playTone(130, 0.45, 'sawtooth', 0.35, 34);
        playTone(85, 0.5, 'square', 0.25, 28);
      }
      function click() {
        playTone(620, 0.05, 'sine', 0.14, 780);
      }
      function victory() {
        [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => playTone(f, 0.28, 'triangle', 0.24), i * 80));
      }
      function gameover() {
        [392, 349, 311, 261].forEach((f, i) => setTimeout(() => playTone(f, 0.3, 'triangle', 0.22), i * 110));
      }

      const THEMES = {
        menu: [261.6, 329.6, 392.0, 493.9, 392.0, 329.6],
        game: [293.7, 349.2, 440.0, 523.3, 440.0, 392.0],
        world: [246.9, 329.6, 392.0, 440.0, 392.0, 293.7],
        victory: [392.0, 493.9, 587.3, 784.0],
        gameover: [220.0, 196.0, 174.6, 164.8]
      };

      function startMusic(theme = 'menu') {
        currentTheme = theme;
        if (musicTimer) clearInterval(musicTimer);
        musicTimer = setInterval(() => {
          if (!appState.settings.musicOn || appState.settings.musicVol <= 0.01) return;
          const c = ctx;
          if (!c || c.state !== 'running') return;
          const seq = THEMES[currentTheme] || THEMES.menu;
          const f = seq[noteIdx % seq.length];
          noteIdx++;
          const now = c.currentTime;
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now);
          const v = 0.08 * appState.settings.musicVol;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(v, now + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          osc.connect(gain);
          gain.connect(c.destination);
          osc.start(now);
          osc.stop(now + 0.58);
        }, 560);
      }

      return { ensureCtx, slice, combo, golden, fire, ice, rainbow, bomb, click, victory, gameover, startMusic };
    })();

    /* ============================================================
       6. UI HELPERS & NAVIGATION
       ============================================================ */
    function showToast(msg) {
      const stack = document.getElementById('toast-stack');
      const el = document.createElement('div');
      el.className = 'toast-item';
      el.textContent = msg;
      stack.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 250);
      }, 2800);
    }

    function showScreen(id) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      const target = document.getElementById(id);
      if (target) target.classList.add('active');
      if (id === 'screen-home') { renderHome(); Sound.startMusic('menu'); }
      if (id === 'screen-worlds') { renderWorlds(); Sound.startMusic('world'); }
      if (id === 'screen-shop') { renderShop(); Sound.startMusic('menu'); }
      if (id === 'screen-fruitdex') { renderFruitdex(); Sound.startMusic('world'); }
      if (id === 'screen-achievements') { renderAchievements(); Sound.startMusic('menu'); }
    }

    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }

    /* ============================================================
       7. RENDER HOME, WORLDS, SHOP, FRUITDEX, ACHIEVEMENTS, PROFILE
       ============================================================ */
    function getNextPlayableLevel(p) {
      for (const w of WORLDS) {
        for (const lv of w.levels) {
          if (!p.clearedLevels.includes(lv.id)) return { world: w, level: lv };
        }
      }
      return { world: WORLDS[0], level: WORLDS[0].levels[0] };
    }

    function renderHome() {
      const p = getProfile();
      document.getElementById('nav-coins').textContent = p.coins;
      document.querySelectorAll('.sync-coins').forEach(el => el.textContent = p.coins);
      document.getElementById('nav-avatar').textContent = p.avatar;
      document.getElementById('nav-player-name').textContent = p.name;
      document.getElementById('nav-level-badge').textContent = `Lv ${p.level}`;

      const next = getNextPlayableLevel(p);
      const clearedInWorld = next.world.levels.filter(l => p.clearedLevels.includes(l.id)).length;
      document.getElementById('home-world-badge').textContent = next.world.name;
      document.getElementById('home-world-icon').textContent = next.world.icon;
      document.getElementById('home-next-level-title').textContent = `Level ${next.level.num} — ${next.level.title}`;
      document.getElementById('home-world-progress-text').textContent = `${clearedInWorld} / ${next.world.levels.length} Levels Cleared`;
      document.getElementById('home-world-progress-bar').style.width = `${(clearedInWorld / next.world.levels.length) * 100}%`;

      const needed = xpNeededForLevel(p.level);
      document.getElementById('home-player-lvl').textContent = p.level;
      document.getElementById('home-xp-text').textContent = `${p.xp} / ${needed} XP`;
      document.getElementById('home-xp-bar').style.width = `${Math.min(100, (p.xp / needed) * 100)}%`;

      document.getElementById('home-fruitdex-count').textContent = `${p.discovered.length} / ${FRUITS.length}`;
      document.getElementById('home-fruitdex-bar').style.width = `${(p.discovered.length / FRUITS.length) * 100}%`;
      document.getElementById('home-best-score').textContent = p.bestScore;

      const eqTrail = SHOP_ITEMS.find(i => i.id === p.equipped.Trails);
      const eqBg = SHOP_ITEMS.find(i => i.id === p.equipped.Backgrounds);
      const eqFx = SHOP_ITEMS.find(i => i.id === p.equipped.Particles);
      document.getElementById('home-eq-trail').textContent = eqTrail ? eqTrail.name : 'Classic Sky';
      document.getElementById('home-eq-bg').textContent = eqBg ? eqBg.name : 'World Adaptive';
      document.getElementById('home-eq-particles').textContent = eqFx ? eqFx.name : 'Juicy Splash';

      const today = new Date().toISOString().slice(0, 10);
      const dailyDone = p.dailyLastDate === today;
      document.getElementById('daily-status-pill').textContent = dailyDone ? 'Completed' : 'Active';
      document.getElementById('daily-status-pill').style.background = dailyDone ? 'rgba(52,211,153,0.2)' : 'rgba(251,191,36,0.2)';
      document.getElementById('daily-status-pill').style.color = dailyDone ? '#6ee7b7' : '#fde68a';
    }

    function renderWorlds() {
      const p = getProfile();
      document.querySelectorAll('.sync-coins').forEach(el => el.textContent = p.coins);
      const container = document.getElementById('worlds-list');
      container.innerHTML = '';

      let prevCleared = true;
      WORLDS.forEach(w => {
        const card = document.createElement('div');
        card.style.cssText = `border-radius:20px;padding:20px;background:linear-gradient(120deg,${w.bgGradient[0]},${w.bgGradient[1]});border:1px solid rgba(255,255,255,0.18);`;
        const clearedCount = w.levels.filter(l => p.clearedLevels.includes(l.id)).length;

        let levelsHtml = '<div class="grid-3" style="margin-top:14px;">';
        w.levels.forEach(lv => {
          const isCleared = p.clearedLevels.includes(lv.id);
          const isUnlocked = prevCleared || isCleared;
          if (!isCleared) prevCleared = false;
          levelsHtml += `
            <div style="background:rgba(11,17,32,0.72);border:1px solid ${isCleared ? '#34d399' : isUnlocked ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)'};border-radius:14px;padding:14px;opacity:${isUnlocked ? 1 : 0.55};">
              <div style="display:flex;justify-content:space-between;font-size:0.76rem;font-weight:700;color:#cbd5e1;">
                <span>LEVEL ${lv.num}</span>
                <span>${isCleared ? '✅ Cleared' : isUnlocked ? lv.difficulty : '🔒 Locked'}</span>
              </div>
              <div class="font-display" style="font-size:1.1rem;margin:4px 0;">${lv.title}</div>
              <div style="font-size:0.8rem;color:#94a3b8;margin-bottom:10px;">Target: ${lv.target} pts • +${lv.rewardCoins} 🪙</div>
              <button class="btn-arcade ${isUnlocked ? 'btn-primary' : 'btn-glass'}" data-launch-world="${w.id}" data-launch-level="${lv.id}" ${isUnlocked ? '' : 'disabled'} style="width:100%;padding:8px;font-size:0.88rem;">
                ${isUnlocked ? '▶ Play Level' : 'Locked'}
              </button>
            </div>
          `;
        });
        levelsHtml += '</div>';

        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-size:2.2rem;">${w.icon}</span>
              <div>
                <h3 class="font-display" style="margin:0;font-size:1.4rem;">${w.name}</h3>
                <p style="margin:2px 0 0;font-size:0.86rem;color:rgba(255,255,255,0.85);">${w.desc}</p>
              </div>
            </div>
            <span style="padding:5px 12px;border-radius:999px;background:rgba(15,23,42,0.65);font-size:0.82rem;font-weight:700;">${clearedCount} / ${w.levels.length} Cleared</span>
          </div>
          ${levelsHtml}
        `;
        container.appendChild(card);
      });

      container.querySelectorAll('[data-launch-level]').forEach(btn => {
        btn.addEventListener('click', () => {
          Sound.click();
          openLevelIntro(btn.dataset.launchWorld, btn.dataset.launchLevel);
        });
      });
    }

    let currentShopCat = 'Trails';
    let previewShopItem = null;

    function renderShop() {
      const p = getProfile();
      document.querySelectorAll('.sync-coins').forEach(el => el.textContent = p.coins);
      const cats = ['Trails', 'Backgrounds', 'Avatars', 'Particles', 'Visual FX', 'Power-Ups'];
      const tabsEl = document.getElementById('shop-tabs');
      tabsEl.innerHTML = cats.map(c => `<button class="nav-pill ${c === currentShopCat ? 'active' : ''}" data-shop-cat="${c}">${c}</button>`).join('');
      tabsEl.querySelectorAll('[data-shop-cat]').forEach(b => {
        b.addEventListener('click', () => { Sound.click(); currentShopCat = b.dataset.shopCat; previewShopItem = null; renderShop(); });
      });

      const grid = document.getElementById('shop-grid');
      grid.innerHTML = '';

      if (currentShopCat === 'Power-Ups') {
        POWERUPS.forEach(pw => {
          const qty = p.inventory[pw.id] || 0;
          const card = document.createElement('div');
          card.className = 'menu-card';
          card.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:2rem;">${pw.icon}</span>
              <span style="font-size:0.78rem;padding:3px 9px;border-radius:999px;background:rgba(56,189,248,0.18);color:#7dd3fc;font-weight:700;">Owned: ${qty}</span>
            </div>
            <div class="font-display" style="font-size:1.15rem;">${pw.name}</div>
            <p style="margin:0;font-size:0.85rem;color:#94a3b8;flex:1;">${pw.desc}</p>
            <button class="btn-arcade btn-gold" data-buy-pw="${pw.id}" style="padding:10px;font-size:0.9rem;">Buy 1 for ${pw.price} 🪙</button>
          `;
          grid.appendChild(card);
        });
        grid.querySelectorAll('[data-buy-pw]').forEach(b => {
          b.addEventListener('click', () => {
            const pw = POWERUPS.find(x => x.id === b.dataset.buyPw);
            if (p.coins < pw.price) { showToast('Not enough coins!'); return; }
            p.coins -= pw.price;
            p.inventory[pw.id] = (p.inventory[pw.id] || 0) + 1;
            saveState();
            Sound.golden();
            showToast(`Purchased ${pw.name}!`);
            renderShop();
          });
        });
        updateShopPreview(POWERUPS[0], true);
        return;
      }

      const items = SHOP_ITEMS.filter(i => i.cat === currentShopCat);
      if (!previewShopItem || previewShopItem.cat !== currentShopCat) previewShopItem = items[0];

      items.forEach(item => {
        const owned = p.ownedShop.includes(item.id);
        const equipped = p.equipped[item.cat] === item.id;
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.style.cursor = 'pointer';
        if (previewShopItem && previewShopItem.id === item.id) card.style.borderColor = '#fbbf24';
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="width:48px;height:48px;border-radius:14px;background:${item.preview}25;border:2px solid ${item.preview};display:flex;align-items:center;justify-content:center;font-size:1.6rem;">${item.icon}</div>
            <span style="font-size:0.75rem;padding:3px 9px;border-radius:999px;font-weight:700;background:${equipped ? 'rgba(52,211,153,0.2)' : owned ? 'rgba(56,189,248,0.18)' : 'rgba(251,191,36,0.18)'};color:${equipped ? '#6ee7b7' : owned ? '#7dd3fc' : '#fde68a'};">
              ${equipped ? 'Equipped' : owned ? 'Owned' : `${item.price} 🪙`}
            </span>
          </div>
          <div class="font-display" style="font-size:1.15rem;">${item.name}</div>
          <p style="margin:0;font-size:0.84rem;color:#94a3b8;flex:1;">${item.desc}</p>
          <button class="btn-arcade ${equipped ? 'btn-glass' : owned ? 'btn-emerald' : 'btn-gold'}" data-shop-action="${item.id}" style="padding:9px;font-size:0.88rem;">
            ${equipped ? '✓ Active' : owned ? 'Equip' : `Buy (${item.price} 🪙)`}
          </button>
        `;
        card.addEventListener('click', (e) => {
          previewShopItem = item;
          updateShopPreview(item, false);
          if (e.target.dataset.shopAction) return;
          renderShop();
        });
        grid.appendChild(card);
      });

      grid.querySelectorAll('[data-shop-action]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const item = SHOP_ITEMS.find(x => x.id === btn.dataset.shopAction);
          handleShopItemAction(item);
        });
      });

      updateShopPreview(previewShopItem, false);
    }

    function handleShopItemAction(item) {
      const p = getProfile();
      if (p.ownedShop.includes(item.id)) {
        p.equipped[item.cat] = item.id;
        if (item.cat === 'Avatars') p.avatar = item.icon;
        saveState();
        Sound.click();
        showToast(`Equipped ${item.name}!`);
        renderShop();
      } else {
        if (p.coins < item.price) { showToast('Need more coins! Play levels to earn.'); return; }
        p.coins -= item.price;
        p.ownedShop.push(item.id);
        p.equipped[item.cat] = item.id;
        if (item.cat === 'Avatars') p.avatar = item.icon;
        saveState();
        Sound.golden();
        showToast(`Unlocked & Equipped ${item.name}!`);
        renderShop();
      }
    }

    function updateShopPreview(item, isPowerup) {
      if (!item) return;
      document.getElementById('shop-preview-visual').textContent = item.icon;
      document.getElementById('shop-preview-visual').style.borderColor = item.preview || '#fbbf24';
      document.getElementById('shop-preview-name').textContent = item.name;
      document.getElementById('shop-preview-desc').textContent = item.desc;
      document.getElementById('shop-preview-action').innerHTML = isPowerup ? '' : '';
    }

    function renderFruitdex() {
      const p = getProfile();
      document.getElementById('fruitdex-header-count').textContent = `${p.discovered.length} / ${FRUITS.length}`;
      const grid = document.getElementById('fruitdex-grid');
      grid.innerHTML = '';
      FRUITS.forEach(f => {
        const unlocked = p.discovered.includes(f.id);
        const count = p.fruitCounts[f.id] || 0;
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.style.cursor = unlocked ? 'pointer' : 'default';
        card.style.opacity = unlocked ? '1' : '0.55';
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <canvas width="64" height="64" class="fd-mini-canvas" data-fruit-id="${f.id}" data-unlocked="${unlocked}"></canvas>
            <span style="font-size:0.75rem;padding:3px 9px;border-radius:999px;background:${unlocked ? 'rgba(52,211,153,0.18)' : 'rgba(148,163,184,0.16)'};color:${unlocked ? '#6ee7b7' : '#94a3b8'};font-weight:700;">
              ${unlocked ? `Sliced ${count}x` : 'Undiscovered'}
            </span>
          </div>
          <div class="font-display" style="font-size:1.15rem;">${unlocked ? f.name : '???'}</div>
          <div style="font-size:0.78rem;color:#94a3b8;font-style:italic;">${unlocked ? f.scientific : 'Slice in-game to unlock'}</div>
        `;
        if (unlocked) {
          card.addEventListener('click', () => openFruitDetailModal(f));
        }
        grid.appendChild(card);
      });

      grid.querySelectorAll('.fd-mini-canvas').forEach(c => {
        const f = FRUITS.find(x => x.id === c.dataset.fruitId);
        const ctx = c.getContext('2d');
        ctx.save();
        ctx.translate(32, 32);
        if (c.dataset.unlocked !== 'true') ctx.filter = 'brightness(0) opacity(0.45)';
        drawFruitArtwork(ctx, f, 22);
        ctx.restore();
      });
    }

    function openFruitDetailModal(f) {
      Sound.click();
      document.getElementById('fd-modal-title').textContent = f.name;
      document.getElementById('fd-modal-body').innerHTML = buildFruitEducationalHtml(f);
      const c = document.getElementById('fd-modal-body').querySelector('canvas');
      if (c) {
        const ctx = c.getContext('2d');
        ctx.save(); ctx.translate(45, 45); drawFruitArtwork(ctx, f, 32); ctx.restore();
      }
      openModal('modal-fruit-detail');
    }

    function buildFruitEducationalHtml(f) {
      return `
        <div style="display:flex;gap:16px;align-items:center;margin-bottom:14px;flex-wrap:wrap;">
          <canvas width="90" height="90" style="background:rgba(0,0,0,0.08);border-radius:16px;"></canvas>
          <div>
            <div style="font-size:0.85rem;font-style:italic;opacity:0.85;">Scientific Name: <strong>${f.scientific}</strong></div>
            <div style="font-size:0.9rem;margin-top:4px;"><strong>Origin:</strong> ${f.origin}</div>
            <div style="font-size:0.9rem;margin-top:2px;"><strong>Season:</strong> ${f.season}</div>
          </div>
        </div>
        <div style="display:grid;gap:8px;font-size:0.9rem;line-height:1.45;">
          <div><strong>Nutritional Highlights:</strong> ${f.highlights}</div>
          <div><strong>Important Vitamins:</strong> ${f.vitamins}</div>
          <div><strong>Minerals:</strong> ${f.minerals}</div>
          <div><strong>Interesting Fact:</strong> ${f.fact}</div>
          <div><strong>Culinary Uses:</strong> ${f.culinary}</div>
        </div>
      `;
    }

    function renderAchievements() {
      const p = getProfile();
      document.querySelectorAll('.sync-coins').forEach(el => el.textContent = p.coins);
      const statsMap = {
        totalSliced: p.totalSliced,
        highestCombo: p.highestCombo,
        discoveredCount: p.discovered.length,
        specialsSliced: p.specialsSliced,
        tropicalCleared: WORLDS[0].levels.filter(l => p.clearedLevels.includes(l.id)).length
      };
      const grid = document.getElementById('achievements-grid');
      grid.innerHTML = '';
      ACHIEVEMENTS.forEach(a => {
        const val = statsMap[a.stat] || 0;
        const done = p.unlockedAchievements.includes(a.id);
        const pct = Math.min(100, (val / a.target) * 100);
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.style.borderColor = done ? '#fbbf24' : 'rgba(148,163,184,0.18)';
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:1.9rem;">${a.icon}</span>
              <div>
                <div class="font-display" style="font-size:1.1rem;">${a.title}</div>
                <div style="font-size:0.82rem;color:#94a3b8;">${a.desc}</div>
              </div>
            </div>
            <span style="font-size:0.8rem;font-weight:800;color:${done ? '#34d399' : '#fbbf24'};">${done ? '✅ Unlocked' : `+${a.rewardCoins} 🪙`}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <div style="font-size:0.75rem;color:#94a3b8;text-align:right;">${Math.min(val, a.target)} / ${a.target}</div>
        `;
        grid.appendChild(card);
      });
    }

    function renderProfileModal() {
      const p = getProfile();
      document.getElementById('profile-current-avatar').textContent = p.avatar;
      document.getElementById('profile-name-input').value = p.name;

      const list = document.getElementById('profile-switcher-list');
      list.innerHTML = appState.profiles.map(pr => `
        <button class="nav-pill ${pr.id === p.id ? 'active' : ''}" data-switch-prof="${pr.id}">
          <span>${pr.avatar}</span><span>${pr.name}</span>
        </button>
      `).join('');
      list.querySelectorAll('[data-switch-prof]').forEach(b => {
        b.addEventListener('click', () => {
          appState.activeProfileId = b.dataset.switchProf;
          saveState();
          Sound.click();
          renderProfileModal();
          renderHome();
        });
      });

      document.getElementById('profile-stats-grid').innerHTML = `
        <div class="menu-card" style="padding:12px;text-align:center;"><div style="font-size:0.72rem;color:#94a3b8;">BEST SCORE</div><div class="font-display" style="font-size:1.3rem;color:#fbbf24;">${p.bestScore}</div></div>
        <div class="menu-card" style="padding:12px;text-align:center;"><div style="font-size:0.72rem;color:#94a3b8;">TOTAL SLICED</div><div class="font-display" style="font-size:1.3rem;color:#34d399;">${p.totalSliced}</div></div>
        <div class="menu-card" style="padding:12px;text-align:center;"><div style="font-size:0.72rem;color:#94a3b8;">GAMES PLAYED</div><div class="font-display" style="font-size:1.3rem;color:#38bdf8;">${p.gamesPlayed}</div></div>
      `;
    }

    /* ============================================================
       8. PROCEDURAL FRUIT & SPECIAL ARTWORK RENDERER (CANVAS 2D)
       ============================================================ */
    function drawFruitArtwork(ctx, fruit, r, halfSide = 0) {
      ctx.save();
      if (halfSide !== 0) {
        ctx.beginPath();
        if (halfSide < 0) ctx.rect(-r * 1.6, -r * 1.6, r * 1.6, r * 3.2);
        else ctx.rect(0, -r * 1.6, r * 1.6, r * 3.2);
        ctx.clip();
      }

      // Outer body
      const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.15, 0, 0, r);
      grad.addColorStop(0, lightenHex(fruit.color, 35));
      grad.addColorStop(0.75, fruit.color);
      grad.addColorStop(1, fruit.rind);
      ctx.fillStyle = grad;

      ctx.beginPath();
      if (fruit.id === 'banana') {
        ctx.moveTo(-r * 0.9, -r * 0.3);
        ctx.quadraticCurveTo(0, r * 0.95, r * 0.95, -r * 0.35);
        ctx.quadraticCurveTo(0, r * 0.25, -r * 0.9, -r * 0.3);
      } else if (fruit.id === 'starfruit') {
        for (let i = 0; i < 10; i++) {
          const ang = (i * Math.PI) / 5 - Math.PI / 2;
          const rad = i % 2 === 0 ? r : r * 0.52;
          if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.closePath();
      } else if (fruit.id === 'strawberry') {
        ctx.moveTo(0, r);
        ctx.bezierCurveTo(-r * 1.05, r * 0.35, -r * 0.95, -r * 0.8, 0, -r * 0.72);
        ctx.bezierCurveTo(r * 0.95, -r * 0.8, r * 1.05, r * 0.35, 0, r);
      } else if (fruit.id === 'mango') {
        ctx.ellipse(0, 0, r * 0.86, r * 1.08, 0.25, 0, Math.PI * 2);
      } else {
        ctx.arc(0, 0, r, 0, Math.PI * 2);
      }
      ctx.fill();

      // Rind / details
      if (fruit.id === 'watermelon') {
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = r * 0.14;
        ctx.stroke();
        ctx.strokeStyle = '#bbf7d0';
        ctx.lineWidth = r * 0.05;
        ctx.beginPath(); ctx.arc(0, 0, r * 0.87, 0, Math.PI * 2); ctx.stroke();
      } else if (fruit.id === 'pineapple') {
        ctx.fillStyle = '#15803d';
        for (let k = -1; k <= 1; k++) {
          ctx.beginPath();
          ctx.moveTo(k * 7, -r * 0.75);
          ctx.lineTo(k * 14 - 4, -r * 1.38);
          ctx.lineTo(k * 7 + 8, -r * 0.75);
          ctx.fill();
        }
      } else if (fruit.id === 'strawberry') {
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.72, r * 0.45, r * 0.18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        for (let s = 0; s < 8; s++) {
          const sx = Math.sin(s * 2.1) * r * 0.42;
          const sy = -r * 0.2 + (s % 4) * r * 0.22;
          ctx.beginPath(); ctx.arc(sx, sy, 1.8, 0, Math.PI * 2); ctx.fill();
        }
      } else if (fruit.id === 'orange') {
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.6;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); ctx.stroke();
        }
      } else if (fruit.id === 'apple' || fruit.id === 'mango' || fruit.id === 'pomegranate') {
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(r * 0.22, -r * 0.92, r * 0.28, r * 0.13, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cross-section flesh when sliced into halves
      if (halfSide !== 0) {
        ctx.fillStyle = fruit.flesh;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.24, r * 0.84, 0, 0, Math.PI * 2);
        ctx.fill();
        if (fruit.id === 'kiwi' || fruit.id === 'dragonfruit' || fruit.id === 'watermelon') {
          ctx.fillStyle = '#0f172a';
          for (let s = -2; s <= 2; s++) {
            ctx.beginPath(); ctx.arc(0, s * r * 0.22, 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // Specular shine
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.32, -r * 0.34, r * 0.26, r * 0.14, -0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function lightenHex(hex, amt) {
      const num = parseInt(hex.replace('#', ''), 16);
      const r = Math.min(255, (num >> 16) + amt);
      const g = Math.min(255, ((num >> 8) & 0xff) + amt);
      const b = Math.min(255, (num & 0xff) + amt);
      return `rgb(${r},${g},${b})`;
    }

    /* ============================================================
       9. LEVEL INTRO & GAMEPLAY ENGINE
       ============================================================ */
    let pendingLaunch = { mode: 'arcade', world: WORLDS[0], level: null };

    function openLevelIntro(worldId, levelId) {
      const world = WORLDS.find(w => w.id === worldId) || WORLDS[0];
      const level = world.levels.find(l => l.id === levelId) || world.levels[0];
      pendingLaunch = { mode: 'level', world, level };

      const card = document.getElementById('intro-card');
      card.style.background = `linear-gradient(145deg, ${world.bgGradient[0]}ee, ${world.bgGradient[1]}ee)`;
      document.getElementById('screen-level-intro').style.background = `radial-gradient(circle at center, ${world.bgGradient[1]}, #070b16)`;

      document.getElementById('intro-world-name').textContent = `${world.icon} ${world.name}`;
      document.getElementById('intro-difficulty').textContent = level.difficulty;
      document.getElementById('intro-level-title').textContent = `LEVEL ${level.num} — ${level.title.toUpperCase()}`;
      document.getElementById('intro-objective').textContent = `Objective: Reach ${level.target} points${level.timeLimit ? ` within ${level.timeLimit}s` : ''}.`;
      document.getElementById('intro-target').textContent = level.target;
      document.getElementById('intro-time').textContent = level.timeLimit ? `${level.timeLimit}s` : 'Endless';
      document.getElementById('intro-rewards').textContent = `+${level.rewardCoins} 🪙 / +${level.rewardXp} XP`;
      document.getElementById('intro-specials').textContent = level.specials;

      showScreen('screen-level-intro');
    }

    // Gameplay State
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null;
    let game = null;

    function startMatch(mode, world = WORLDS[0], level = null) {
      Sound.ensureCtx();
      Sound.startMusic('game');
      showScreen('screen-game');

      const p = getProfile();
      game = {
        mode, // 'arcade' | 'level' | 'daily'
        world,
        level,
        score: 0,
        bestScore: p.bestScore,
        lives: 3,
        maxLives: 3,
        paused: false,
        ended: false,
        timeRemaining: mode === 'daily' ? 90 : (level && level.timeLimit ? level.timeLimit : 0),
        hasTimer: mode === 'daily' || (level && level.timeLimit > 0),
        fruits: [],
        halves: [],
        particles: [],
        popups: [],
        rings: [],
        trail: [],
        pointerDown: false,
        lastPointer: null,
        comboCount: 0,
        comboTimer: 0,
        highestCombo: 1,
        swipesTotal: 0,
        swipesHit: 0,
        slicedCount: 0,
        specialsSliced: 0,
        coinsEarned: 0,
        xpEarned: 0,
        sessionFruitCounts: {},
        newlyDiscovered: [],
        powers: {
          doubleScore: 0,
          timeFreeze: 0,
          magnet: 0,
          comboBoost: 0,
          radar: 0,
          fireTrail: 0
        },
        screenFlash: { color: null, alpha: 0 },
        shake: 0,
        waveTimer: 0.6,
        waveNumber: 0,
        specialCooldown: 4.5,
        bgStars: Array.from({ length: 42 }, () => ({
          x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.4, s: 0.2 + Math.random() * 0.6
        })),
        lastTime: performance.now()
      };

      resizeCanvas();
      renderPowerupDock();
      updateGameHud();

      if (animId) cancelAnimationFrame(animId);
      animId = requestAnimationFrame(gameLoop);
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', () => {
      if (document.getElementById('screen-game').classList.contains('active')) resizeCanvas();
    });

    function renderPowerupDock() {
      const p = getProfile();
      const dock = document.getElementById('hud-powerup-dock');
      dock.innerHTML = POWERUPS.map(pw => {
        const qty = p.inventory[pw.id] || 0;
        return `
          <button class="powerup-slot" data-use-pw="${pw.id}" title="${pw.name}: ${pw.desc}" ${qty <= 0 ? 'disabled' : ''}>
            <span class="powerup-key">${pw.key}</span>
            <span>${pw.icon}</span>
            <span class="powerup-qty">${qty}</span>
          </button>
        `;
      }).join('');
      dock.querySelectorAll('[data-use-pw]').forEach(btn => {
        btn.addEventListener('click', () => activatePowerupItem(btn.dataset.usePw));
      });
    }

    function activatePowerupItem(id) {
      if (!game || game.paused || game.ended) return;
      const p = getProfile();
      if ((p.inventory[id] || 0) <= 0) return;

      if (id === 'extra_life') {
        if (game.lives >= game.maxLives) { showToast('Lives already full!'); return; }
        game.lives++;
        Sound.golden();
        spawnCenterCallout('EXTRA LIFE +1 ❤️', '#fb7185');
      } else if (id === 'time_boost') {
        game.powers.timeFreeze = Math.max(game.powers.timeFreeze, 7);
        Sound.ice();
        spawnCenterCallout('TIME BOOST!', '#22d3ee');
      } else if (id === 'score_mult') {
        game.powers.doubleScore = Math.max(game.powers.doubleScore, 9);
        Sound.fire();
        spawnCenterCallout('2x SCORE ACTIVE!', '#f97316');
      } else if (id === 'magnet_bonus') {
        game.powers.magnet = Math.max(game.powers.magnet, 10);
        Sound.rainbow();
        spawnCenterCallout('MAGNET BONUS!', '#c084fc');
      } else if (id === 'combo_boost') {
        game.powers.comboBoost = Math.max(game.powers.comboBoost, 12);
        Sound.combo(4);
        spawnCenterCallout('COMBO WINDOW EXTENDED!', '#fbbf24');
      } else if (id === 'fruit_radar') {
        game.powers.radar = Math.max(game.powers.radar, 12);
        Sound.click();
        spawnCenterCallout('FRUIT RADAR ONLINE 📡', '#34d399');
      }

      p.inventory[id]--;
      saveState();
      renderPowerupDock();
      updateGameHud();
    }

    /* ============================================================
       10. WAVE SPAWNING & SPECIAL FRUITS
       ============================================================ */
    function spawnWave() {
      const W = window.innerWidth;
      const H = window.innerHeight;
      game.waveNumber++;
      const poolIds = game.world ? game.world.fruits : FRUITS.map(f => f.id);
      const waveCount = Math.min(6, 2 + Math.floor(Math.random() * 3) + Math.floor(game.waveNumber / 6));
      const pattern = game.waveNumber % 4; // 0: arc, 1: cross, 2: fountain, 3: cascade

      for (let i = 0; i < waveCount; i++) {
        const isBomb = game.waveNumber > 2 && Math.random() < (game.mode === 'level' && game.level.num === 1 ? 0.08 : 0.14);
        let specialType = null;
        if (!isBomb && game.specialCooldown <= 0 && i === 0) {
          const specials = ['golden', 'fire', 'ice', 'rainbow', 'magic', 'world'];
          specialType = specials[Math.floor(Math.random() * specials.length)];
          game.specialCooldown = 5.5 + Math.random() * 4;
        }

        const fruitDef = FRUITS.find(f => f.id === poolIds[Math.floor(Math.random() * poolIds.length)]) || FRUITS[0];
        let x, vx, vy;
        const baseVy = -(Math.sqrt(2 * 980 * (H * (0.62 + Math.random() * 0.22))));

        if (pattern === 1) { // Cross-screen
          const fromLeft = i % 2 === 0;
          x = fromLeft ? W * 0.15 : W * 0.85;
          vx = (fromLeft ? 1 : -1) * (140 + Math.random() * 140);
          vy = baseVy * 0.95;
        } else if (pattern === 2) { // Fountain center
          x = W * 0.5 + (Math.random() - 0.5) * 90;
          vx = (Math.random() - 0.5) * 260;
          vy = baseVy * 1.03;
        } else { // Arc / Cascade
          x = W * (0.14 + Math.random() * 0.72);
          vx = (W * 0.5 - x) * (0.35 + Math.random() * 0.35);
          vy = baseVy;
        }

        game.fruits.push({
          id: Math.random(),
          fruit: fruitDef,
          isBomb,
          specialType,
          x,
          y: H + 45 + i * 26,
          vx,
          vy,
          r: isBomb ? 32 : (fruitDef.radius * (specialType ? 1.12 : 1)),
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 4.5,
          sliced: false,
          enteredScreen: false
        });
      }
    }

    /* ============================================================
       11. POINTER / TOUCH SLICING & COLLISION
       ============================================================ */
    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (!game || game.paused || game.ended) return;
      Sound.ensureCtx();
      game.pointerDown = true;
      const pos = getPointerPos(e);
      game.lastPointer = pos;
      game.trail.push({ x: pos.x, y: pos.y, life: 1 });
      game.swipesTotal++;
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!game || !game.pointerDown || game.paused || game.ended) return;
      const pos = getPointerPos(e);
      game.trail.push({ x: pos.x, y: pos.y, life: 1 });
      if (game.trail.length > 26) game.trail.shift();

      if (game.lastPointer) {
        const dx = pos.x - game.lastPointer.x;
        const dy = pos.y - game.lastPointer.y;
        if (dx * dx + dy * dy > 16) {
          checkSliceSegment(game.lastPointer, pos);
          game.lastPointer = pos;
        }
      }
    });

    window.addEventListener('pointerup', () => {
      if (game) {
        game.pointerDown = false;
        game.lastPointer = null;
      }
    });

    function distPointToSegment(px, py, ax, ay, bx, by) {
      const abx = bx - ax, aby = by - ay;
      const lenSq = abx * abx + aby * aby;
      if (lenSq === 0) return Math.hypot(px - ax, py - ay);
      let t = ((px - ax) * abx + (py - ay) * aby) / lenSq;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(px - (ax + t * abx), py - (ay + t * aby));
    }

    function checkSliceSegment(a, b) {
      let hitAny = false;
      for (const item of game.fruits) {
        if (item.sliced) continue;
        if (distPointToSegment(item.x, item.y, a.x, a.y, b.x, b.y) <= item.r + 8) {
          sliceEntity(item, a, b);
          hitAny = true;
        }
      }
      if (hitAny) game.swipesHit++;
    }

    function sliceEntity(item, a, b) {
      item.sliced = true;

      if (item.isBomb) {
        Sound.bomb();
        game.lives = Math.max(0, game.lives - 1);
        game.comboCount = 0;
        game.shake = 18;
        game.screenFlash = { color: '#ef4444', alpha: 0.55 };
        spawnBurst(item.x, item.y, '#ef4444', 28);
        spawnFloatingText(item.x, item.y, '💥 BOOM! -1 LIFE', '#fca5a5', 22);
        updateGameHud();
        if (game.lives <= 0) finishMatch(false);
        return;
      }

      // Record fruit discovery silently (NO gameplay interruption!)
      const p = getProfile();
      const fid = item.fruit.id;
      game.slicedCount++;
      game.sessionFruitCounts[fid] = (game.sessionFruitCounts[fid] || 0) + 1;
      if (!p.discovered.includes(fid) && !game.newlyDiscovered.includes(fid)) {
        game.newlyDiscovered.push(fid);
      }

      // Combo logic
      const comboWin = game.powers.comboBoost > 0 ? 1.15 : 0.55;
      game.comboCount++;
      game.comboTimer = comboWin;
      if (game.comboCount > game.highestCombo) game.highestCombo = game.comboCount;

      let mult = game.powers.doubleScore > 0 ? 2 : 1;
      let comboMult = game.comboCount >= 5 ? 3 : game.comboCount >= 3 ? 2 : game.comboCount >= 2 ? 1.5 : 1;
      let pts = Math.round(item.fruit.points * mult * comboMult);

      // Special fruit powers
      if (item.specialType) {
        game.specialsSliced++;
        triggerSpecialFruitPower(item);
        pts += 30;
      } else {
        Sound.slice(game.comboCount);
      }

      if (game.comboCount >= 2) {
        Sound.combo(game.comboCount);
        if (game.comboCount === 2 || game.comboCount === 3 || game.comboCount === 5) {
          spawnCenterCallout(`COMBO x${game.comboCount}!`, '#fde047');
        }
      }

      game.score += pts;
      game.xpEarned += 3;
      if (game.score > game.bestScore) game.bestScore = game.score;

      // Split into two halves
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const sep = 115;
      [-1, 1].forEach(side => {
        game.halves.push({
          fruit: item.fruit,
          x: item.x,
          y: item.y,
          vx: item.vx + Math.cos(angle + side * Math.PI / 2) * sep,
          vy: item.vy - 60,
          r: item.r,
          rot: angle,
          vRot: side * (3.5 + Math.random() * 2.5),
          side
        });
      });

      // Juice particles & shockwave
      const pCount = appState.settings.highPerf ? 18 : 9;
      spawnBurst(item.x, item.y, item.fruit.juice, pCount);
      if (p.equipped['Visual FX'] === 'vfx_shockwave' || item.specialType) {
        game.rings.push({ x: item.x, y: item.y, r: item.r * 0.5, maxR: item.r * 3.1, color: item.fruit.juice, alpha: 0.9 });
      }
      spawnFloatingText(item.x, item.y, `+${pts}`, item.specialType ? '#fde047' : '#ffffff', 18);

      updateGameHud();

      // Check level target victory
      if (game.mode === 'level' && game.score >= game.level.target) {
        finishMatch(true);
      }
    }

    function triggerSpecialFruitPower(item) {
      const t = item.specialType;
      if (t === 'golden') {
        Sound.golden();
        game.coinsEarned += 35;
        game.screenFlash = { color: '#fbbf24', alpha: 0.35 };
        spawnBurst(item.x, item.y, '#fbbf24', 32);
        spawnCenterCallout('GOLDEN BONUS! +35 🪙', '#fbbf24');
      } else if (t === 'fire') {
        Sound.fire();
        game.powers.doubleScore = Math.max(game.powers.doubleScore, 8);
        game.powers.fireTrail = 8;
        game.screenFlash = { color: '#f97316', alpha: 0.25 };
        spawnBurst(item.x, item.y, '#f97316', 28);
        spawnCenterCallout('🔥 DOUBLE SCORE (2x)!', '#fb923c');
      } else if (t === 'ice') {
        Sound.ice();
        game.powers.timeFreeze = Math.max(game.powers.timeFreeze, 6);
        game.screenFlash = { color: '#22d3ee', alpha: 0.3 };
        spawnBurst(item.x, item.y, '#67e8f9', 28);
        spawnCenterCallout('❄️ TIME FREEZE!', '#67e8f9');
      } else if (t === 'rainbow') {
        Sound.rainbow();
        const roll = Math.floor(Math.random() * 3);
        if (roll === 0) { game.coinsEarned += 40; spawnCenterCallout('🌈 RAINBOW: +40 COINS!', '#f472b6'); }
        else if (roll === 1) { game.xpEarned += 30; spawnCenterCallout('🌈 RAINBOW: +30 XP!', '#38bdf8'); }
        else { game.score += 75; spawnCenterCallout('🌈 RAINBOW: +75 PTS!', '#a3e635'); }
        spawnBurst(item.x, item.y, '#ec4899', 30);
      } else if (t === 'magic') {
        Sound.rainbow();
        const powers = ['doubleScore', 'magnet', 'comboBoost'];
        const pick = powers[Math.floor(Math.random() * powers.length)];
        game.powers[pick] = Math.max(game.powers[pick], 8);
        const label = pick === 'doubleScore' ? '2x SCORE' : pick === 'magnet' ? 'MAGNET' : 'COMBO BOOST';
        spawnBurst(item.x, item.y, '#c084fc', 28);
        spawnCenterCallout(`🔮 MAGIC POWER: ${label}!`, '#d8b4fe');
      } else if (t === 'world') {
        Sound.golden();
        game.xpEarned += 25;
        game.coinsEarned += 15;
        spawnBurst(item.x, item.y, '#34d399', 28);
        spawnCenterCallout('🌍 WORLD BONUS! +25 XP', '#34d399');
      }
    }

    function spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 70 + Math.random() * 260;
        game.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          r: 2.5 + Math.random() * 4.5,
          color,
          life: 1
        });
      }
    }

    function spawnFloatingText(x, y, text, color, size = 18) {
      game.popups.push({ x, y, vy: -75, text, color, size, life: 1 });
    }

    function spawnCenterCallout(text, color) {
      game.popups.push({
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.24,
        vy: -26,
        text,
        color,
        size: 28,
        life: 1.35
      });
    }

    /* ============================================================
       12. MAIN GAME LOOP (60 FPS)
       ============================================================ */
    function gameLoop(now) {
      if (!game || game.ended) return;
      const rawDt = Math.min(0.05, (now - game.lastTime) / 1000);
      game.lastTime = now;

      if (!game.paused) {
        updateGame(rawDt);
      }
      renderGame(now);
      animId = requestAnimationFrame(gameLoop);
    }

    function updateGame(rawDt) {
      const slowFactor = game.powers.timeFreeze > 0 ? 0.48 : 1;
      const dt = rawDt * slowFactor;
      const W = window.innerWidth;
      const H = window.innerHeight;

      // Timers
      if (game.hasTimer) {
        game.timeRemaining -= rawDt;
        if (game.timeRemaining <= 0) {
          game.timeRemaining = 0;
          const won = game.mode === 'level' ? game.score >= game.level.target : game.score >= 450;
          finishMatch(won);
          return;
        }
      }

      Object.keys(game.powers).forEach(k => {
        if (game.powers[k] > 0) game.powers[k] = Math.max(0, game.powers[k] - rawDt);
      });

      if (game.comboTimer > 0) {
        game.comboTimer -= rawDt;
        if (game.comboTimer <= 0) game.comboCount = 0;
      }

      if (game.screenFlash.alpha > 0) game.screenFlash.alpha = Math.max(0, game.screenFlash.alpha - rawDt * 1.4);
      if (game.shake > 0) game.shake = Math.max(0, game.shake - rawDt * 45);

      game.specialCooldown -= rawDt;
      game.waveTimer -= dt;
      if (game.waveTimer <= 0) {
        spawnWave();
        game.waveTimer = Math.max(1.25, 2.35 - Math.min(0.9, game.waveNumber * 0.04));
      }

      // Update fruits
      for (let i = game.fruits.length - 1; i >= 0; i--) {
        const f = game.fruits[i];
        if (f.sliced) { game.fruits.splice(i, 1); continue; }

        // Magnet bonus gently curves special fruits toward pointer
        if (game.powers.magnet > 0 && f.specialType && game.lastPointer) {
          f.vx += (game.lastPointer.x - f.x) * 1.4 * dt;
          f.vy += (game.lastPointer.y - f.y) * 1.4 * dt;
        }

        f.vy += 980 * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rot += f.vRot * dt;

        if (f.y < H - 20) f.enteredScreen = true;

        if (f.y > H + 75 && f.vy > 0 && f.enteredScreen) {
          if (!f.isBomb && !game.hasTimer) {
            game.lives = Math.max(0, game.lives - 1);
            spawnFloatingText(Math.min(W - 60, Math.max(60, f.x)), H - 40, 'Missed!', '#fb7185', 16);
            updateGameHud();
            if (game.lives <= 0) { finishMatch(false); return; }
          }
          game.fruits.splice(i, 1);
        }
      }

      // Halves
      for (let i = game.halves.length - 1; i >= 0; i--) {
        const h = game.halves[i];
        h.vy += 980 * dt;
        h.x += h.vx * dt;
        h.y += h.vy * dt;
        h.rot += h.vRot * dt;
        if (h.y > H + 90) game.halves.splice(i, 1);
      }

      // Particles
      for (let i = game.particles.length - 1; i >= 0; i--) {
        const pt = game.particles[i];
        pt.vy += 420 * rawDt;
        pt.x += pt.vx * rawDt;
        pt.y += pt.vy * rawDt;
        pt.life -= rawDt * 1.6;
        if (pt.life <= 0) game.particles.splice(i, 1);
      }

      // Rings & Popups & Trail
      for (let i = game.rings.length - 1; i >= 0; i--) {
        const rg = game.rings[i];
        rg.r += (rg.maxR - rg.r) * rawDt * 8;
        rg.alpha -= rawDt * 2.2;
        if (rg.alpha <= 0) game.rings.splice(i, 1);
      }
      for (let i = game.popups.length - 1; i >= 0; i--) {
        const pp = game.popups[i];
        pp.y += pp.vy * rawDt;
        pp.life -= rawDt;
        if (pp.life <= 0) game.popups.splice(i, 1);
      }
      for (let i = game.trail.length - 1; i >= 0; i--) {
        game.trail[i].life -= rawDt * 4.5;
        if (game.trail[i].life <= 0) game.trail.splice(i, 1);
      }

      updateGameHud();
    }

    function renderGame(now) {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const p = getProfile();

      ctx.save();
      if (game.shake > 0) {
        ctx.translate((Math.random() - 0.5) * game.shake, (Math.random() - 0.5) * game.shake);
      }

      // 1. Background (World-themed or Equipped Board)
      drawArenaBackground(W, H, now, p);

      // 2. Fruit Radar indicator
      if (game.powers.radar > 0) {
        game.fruits.filter(f => f.specialType && f.y > H - 10).forEach(f => {
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(Math.max(25, Math.min(W - 25, f.x)), H - 18, 8 + Math.sin(now * 0.015) * 3, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 3. Particles & Shockwaves
      game.particles.forEach(pt => {
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      game.rings.forEach(rg => {
        ctx.globalAlpha = Math.max(0, rg.alpha);
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.globalAlpha = 1;

      // 4. Sliced Halves
      game.halves.forEach(h => {
        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.rotate(h.rot);
        drawFruitArtwork(ctx, h.fruit, h.r, h.side);
        ctx.restore();
      });

      // 5. Active Fruits & Bombs
      game.fruits.forEach(f => {
        ctx.save();
        ctx.translate(f.x, f.y);
        if (f.isBomb) {
          drawBombArtwork(ctx, f.r, now);
        } else {
          if (f.specialType) drawSpecialAura(ctx, f.specialType, f.r, now);
          ctx.rotate(f.rot);
          drawFruitArtwork(ctx, f.fruit, f.r, 0);
        }
        ctx.restore();
      });

      // 6. Slicing Trail
      drawBladeTrail(p, now);

      // 7. Floating Score / Combo Popups
      game.popups.forEach(pp => {
        ctx.save();
        ctx.globalAlpha = Math.min(1, pp.life);
        ctx.font = `700 ${pp.size}px 'Fredoka', sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = 'rgba(0,0,0,0.65)';
        ctx.lineWidth = 4;
        ctx.strokeText(pp.text, pp.x, pp.y);
        ctx.fillStyle = pp.color;
        ctx.fillText(pp.text, pp.x, pp.y);
        ctx.restore();
      });

      // 8. Screen Flash / Frost Vignette
      if (game.powers.timeFreeze > 0) {
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.45)';
        ctx.lineWidth = 18;
        ctx.strokeRect(0, 0, W, H);
      }
      if (game.screenFlash.alpha > 0) {
        ctx.fillStyle = game.screenFlash.color;
        ctx.globalAlpha = game.screenFlash.alpha;
        ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
    }

    function drawArenaBackground(W, H, now, p) {
      const bgChoice = p.equipped.Backgrounds;
      if (bgChoice === 'bg_wood' || (bgChoice === 'bg_world' && game.mode === 'arcade')) {
        // Rich Wooden Cutting Board (Reference 1)
        const g = ctx.createRadialGradient(W * 0.5, H * 0.45, 40, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
        g.addColorStop(0, '#7c4a21');
        g.addColorStop(1, '#3b1e08');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(20, 8, 2, 0.28)';
        ctx.lineWidth = 2;
        const plankW = 90;
        for (let x = 0; x < W; x += plankW) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        return;
      }

      if (bgChoice === 'bg_zen') {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#0f291e'); g.addColorStop(1, '#06130d');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        return;
      }
      if (bgChoice === 'bg_cosmic') {
        ctx.fillStyle = '#090d1f'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        game.bgStars.forEach(st => {
          ctx.beginPath(); ctx.arc(st.x * W, st.y * H, st.r, 0, Math.PI * 2); ctx.fill();
        });
        return;
      }

      // World-specific atmospheric background
      const w = game.world || WORLDS[0];
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, w.bgGradient[0]);
      g.addColorStop(0.6, w.bgGradient[1]);
      g.addColorStop(1, w.bgGradient[2]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Ambient world particles (snow, fireflies, sun motes)
      ctx.fillStyle = w.id === 'frozen' ? 'rgba(255,255,255,0.65)' : 'rgba(253,224,71,0.35)';
      game.bgStars.forEach(st => {
        const px = ((st.x * W) + Math.sin(now * 0.0008 * st.s + st.y * 10) * 20) % W;
        const py = ((st.y * H) + (now * 0.02 * st.s)) % H;
        ctx.beginPath(); ctx.arc(px, py, st.r, 0, Math.PI * 2); ctx.fill();
      });
    }

    function drawBombArtwork(ctx, r, now) {
      // Warning glow
      ctx.fillStyle = `rgba(239, 68, 68, ${0.22 + Math.sin(now * 0.014) * 0.14})`;
      ctx.beginPath(); ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2); ctx.fill();

      const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 4, 0, 0, r);
      grad.addColorStop(0, '#475569');
      grad.addColorStop(1, '#090d16');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();

      // Fuse
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.85); ctx.quadraticCurveTo(10, -r * 1.35, 18, -r * 1.25); ctx.stroke();

      // Spark
      ctx.fillStyle = Math.sin(now * 0.03) > 0 ? '#fde047' : '#f97316';
      ctx.beginPath(); ctx.arc(18, -r * 1.25, 5 + Math.random() * 3, 0, Math.PI * 2); ctx.fill();

      // Warning X
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(10, 10); ctx.moveTo(10, -10); ctx.lineTo(-10, 10); ctx.stroke();
    }

    function drawSpecialAura(ctx, type, r, now) {
      const colors = {
        golden: '#fbbf24', fire: '#f97316', ice: '#22d3ee',
        rainbow: `hsl(${(now * 0.25) % 360}, 90%, 60%)`,
        magic: '#c084fc', world: '#34d399'
      };
      const col = colors[type] || '#fff';
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = 4;
      ctx.shadowColor = col;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(0, 0, r + 6 + Math.sin(now * 0.01) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    function drawBladeTrail(p, now) {
      if (game.trail.length < 2) return;
      const trailId = game.powers.fireTrail > 0 ? 'trail_fire' : p.equipped.Trails;
      for (let i = 1; i < game.trail.length; i++) {
        const a = game.trail[i - 1];
        const b = game.trail[i];
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(2, b.life * 13);
        ctx.globalAlpha = Math.max(0, b.life);
        if (trailId === 'trail_fire') ctx.strokeStyle = '#f97316';
        else if (trailId === 'trail_ice') ctx.strokeStyle = '#22d3ee';
        else if (trailId === 'trail_rainbow') ctx.strokeStyle = `hsl(${(i * 18 + now * 0.3) % 360}, 95%, 62%)`;
        else if (trailId === 'trail_neon') ctx.strokeStyle = '#d946ef';
        else ctx.strokeStyle = '#e0f2fe';
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.restore();
      }
    }

    function updateGameHud() {
      if (!game) return;
      document.getElementById('hud-score').textContent = game.score;
      document.getElementById('hud-best').textContent = game.bestScore;
      document.getElementById('hud-mode-label').textContent =
        game.mode === 'level' ? `${game.world.name} • Lv ${game.level.num}` :
        game.mode === 'daily' ? 'DAILY BLITZ' : 'ENDLESS ARCADE';

      const comboEl = document.getElementById('hud-combo');
      if (game.comboCount >= 2) {
        comboEl.textContent = `COMBO x${game.comboCount}`;
        comboEl.classList.add('visible');
      } else {
        comboEl.classList.remove('visible');
      }

      const livesEl = document.getElementById('hud-lives');
      livesEl.innerHTML = Array.from({ length: game.maxLives }, (_, idx) =>
        `<span class="life-icon ${idx >= game.lives ? 'lost' : ''}">🍎</span>`
      ).join('');

      const pwBar = document.getElementById('hud-active-powers');
      const pills = [];
      if (game.powers.doubleScore > 0) pills.push(`<span class="power-pill">🔥 2x Score ${Math.ceil(game.powers.doubleScore)}s</span>`);
      if (game.powers.timeFreeze > 0) pills.push(`<span class="power-pill">❄️ Freeze ${Math.ceil(game.powers.timeFreeze)}s</span>`);
      if (game.powers.magnet > 0) pills.push(`<span class="power-pill">🧲 Magnet ${Math.ceil(game.powers.magnet)}s</span>`);
      if (game.powers.comboBoost > 0) pills.push(`<span class="power-pill">⚡ Combo+ ${Math.ceil(game.powers.comboBoost)}s</span>`);
      if (game.powers.radar > 0) pills.push(`<span class="power-pill">📡 Radar ${Math.ceil(game.powers.radar)}s</span>`);
      pwBar.innerHTML = pills.join('');

      const objText = document.getElementById('hud-obj-text');
      const timerText = document.getElementById('hud-timer-text');
      const objBar = document.getElementById('hud-obj-bar');
      if (game.mode === 'level') {
        objText.textContent = `Target: ${game.score} / ${game.level.target}`;
        objBar.style.width = `${Math.min(100, (game.score / game.level.target) * 100)}%`;
      } else if (game.mode === 'daily') {
        objText.textContent = `Daily Goal: ${game.score} / 450`;
        objBar.style.width = `${Math.min(100, (game.score / 450) * 100)}%`;
      } else {
        objText.textContent = `Sliced: ${game.slicedCount}`;
        objBar.style.width = `${Math.min(100, (game.score % 500) / 5)}%`;
      }
      timerText.textContent = game.hasTimer ? `⏱ ${Math.ceil(game.timeRemaining)}s` : '';
    }

    /* ============================================================
       13. GAME OVER & POST-GAME DISCOVERY FLOW (STEP 1–5)
       ============================================================ */
    function finishMatch(won) {
      if (!game || game.ended) return;
      game.ended = true;
      if (animId) cancelAnimationFrame(animId);

      const p = getProfile();
      p.gamesPlayed += 1;
      p.totalSliced += game.slicedCount;
      p.specialsSliced += game.specialsSliced;
      if (game.highestCombo > p.highestCombo) p.highestCombo = game.highestCombo;

      const isNewBest = game.score > p.bestScore;
      if (isNewBest) p.bestScore = game.score;

      // Merge fruit counts & discoveries
      Object.entries(game.sessionFruitCounts).forEach(([fid, cnt]) => {
        p.fruitCounts[fid] = (p.fruitCounts[fid] || 0) + cnt;
      });
      let discoveryXp = 0;
      game.newlyDiscovered.forEach(fid => {
        if (!p.discovered.includes(fid)) {
          p.discovered.push(fid);
          discoveryXp += 20;
        }
      });

      let bonusCoins = Math.floor(game.score / 20);
      let bonusXp = Math.floor(game.score / 25) + discoveryXp;

      if (game.mode === 'level' && won) {
        if (!p.clearedLevels.includes(game.level.id)) {
          p.clearedLevels.push(game.level.id);
          bonusCoins += game.level.rewardCoins;
          bonusXp += game.level.rewardXp;
        } else {
          bonusCoins += Math.floor(game.level.rewardCoins * 0.4);
          bonusXp += Math.floor(game.level.rewardXp * 0.4);
        }
      } else if (game.mode === 'daily' && won) {
        const today = new Date().toISOString().slice(0, 10);
        if (p.dailyLastDate !== today) {
          p.dailyLastDate = today;
          bonusCoins += 150;
          bonusXp += 80;
        }
      }

      const totalCoins = game.coinsEarned + bonusCoins;
      const totalXp = game.xpEarned + bonusXp;
      p.coins += totalCoins;
      const leveledUp = addXpToProfile(p, totalXp);

      // Check Achievements
      const statsNow = {
        totalSliced: p.totalSliced,
        highestCombo: p.highestCombo,
        discoveredCount: p.discovered.length,
        specialsSliced: p.specialsSliced,
        tropicalCleared: WORLDS[0].levels.filter(l => p.clearedLevels.includes(l.id)).length
      };
      ACHIEVEMENTS.forEach(a => {
        if (!p.unlockedAchievements.includes(a.id) && (statsNow[a.stat] || 0) >= a.target) {
          p.unlockedAchievements.push(a.id);
          p.coins += a.rewardCoins;
          showToast(`🏆 Achievement Unlocked: ${a.title} (+${a.rewardCoins} 🪙)`);
        }
      });

      saveState();

      // Render Game Over Parchment Screen
      if (won) { Sound.victory(); Sound.startMusic('victory'); }
      else { Sound.gameover(); Sound.startMusic('gameover'); }

      document.getElementById('go-outcome-badge').textContent = won ? '🏆 VICTORY!' : 'SESSION COMPLETE';
      document.getElementById('go-outcome-badge').style.background = won ? '#15803d' : '#92400e';
      document.getElementById('go-new-best').style.display = isNewBest ? 'inline-block' : 'none';
      document.getElementById('go-best').textContent = p.bestScore;
      document.getElementById('go-sliced').textContent = game.slicedCount;
      document.getElementById('go-combo').textContent = `x${game.highestCombo}`;
      const acc = game.swipesTotal > 0 ? Math.min(100, Math.round((game.swipesHit / game.swipesTotal) * 100)) : 100;
      document.getElementById('go-accuracy').textContent = `${acc}%`;
      document.getElementById('go-xp').textContent = `+${totalXp}`;
      document.getElementById('go-coins').textContent = `+${totalCoins}`;
      document.getElementById('go-lives').textContent = game.lives;
      document.getElementById('go-disc-count').textContent = game.newlyDiscovered.length;

      const lvlBanner = document.getElementById('go-levelup-banner');
      if (leveledUp) {
        lvlBanner.style.display = 'block';
        document.getElementById('go-new-level').textContent = p.level;
      } else {
        lvlBanner.style.display = 'none';
      }

      // Animate Score Counter
      const scoreEl = document.getElementById('go-score-counter');
      let cur = 0;
      const targetScore = game.score;
      const step = Math.max(1, Math.ceil(targetScore / 28));
      const timer = setInterval(() => {
        cur = Math.min(targetScore, cur + step);
        scoreEl.textContent = cur;
        if (cur >= targetScore) clearInterval(timer);
      }, 22);

      // Step 2: Fruit Discovery Reveal
      const discSec = document.getElementById('go-discovery-section');
      const carousel = document.getElementById('go-discovery-carousel');
      const eduPanel = document.getElementById('go-edu-panel');
      eduPanel.style.display = 'none';

      if (game.newlyDiscovered.length > 0) {
        discSec.style.display = 'block';
        document.getElementById('go-discovery-bonus-pill').textContent = `+${discoveryXp} Discovery XP Earned!`;
        carousel.innerHTML = '';
        game.newlyDiscovered.forEach((fid, idx) => {
          const f = FRUITS.find(x => x.id === fid);
          const card = document.createElement('div');
          card.className = 'discovery-card' + (idx === 0 ? ' selected' : '');
          card.innerHTML = `
            <div style="font-size:0.68rem;font-weight:800;color:#b45309;letter-spacing:0.05em;margin-bottom:4px;">NEW FRUIT DISCOVERED!</div>
            <canvas width="78" height="78" style="margin:0 auto;display:block;"></canvas>
            <div class="font-display" style="font-size:1.15rem;color:#451a03;margin-top:4px;">${f.name}</div>
            <div style="font-size:0.74rem;color:#15803d;font-weight:700;">+20 Discovery XP</div>
          `;
          const c = card.querySelector('canvas');
          const cctx = c.getContext('2d');
          cctx.save(); cctx.translate(39, 39); drawFruitArtwork(cctx, f, 28); cctx.restore();

          card.addEventListener('click', () => {
            Sound.click();
            carousel.querySelectorAll('.discovery-card').forEach(x => x.classList.remove('selected'));
            card.classList.add('selected');
            showDiscoveryEdu(f);
          });
          carousel.appendChild(card);
        });
        showDiscoveryEdu(FRUITS.find(x => x.id === game.newlyDiscovered[0]));
      } else {
        discSec.style.display = 'none';
      }

      showScreen('screen-gameover');
    }

    function showDiscoveryEdu(f) {
      if (!f) return;
      const panel = document.getElementById('go-edu-panel');
      panel.style.display = 'block';
      panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <h4 class="font-display" style="margin:0;font-size:1.3rem;color:#7c2d12;">${f.name} — Botanical Profile</h4>
        </div>
        ${buildFruitEducationalHtml(f)}
      `;
      const c = panel.querySelector('canvas');
      if (c) {
        const cctx = c.getContext('2d');
        cctx.save(); cctx.translate(45, 45); drawFruitArtwork(cctx, f, 32); cctx.restore();
      }
    }

    /* ============================================================
       14. EVENT LISTENERS & INITIALIZATION
       ============================================================ */
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => { Sound.click(); showScreen(`screen-${el.dataset.nav}`); });
    });
    document.querySelectorAll('[data-close-modal]').forEach(el => {
      el.addEventListener('click', () => { Sound.click(); closeModal(el.dataset.closeModal); });
    });

    document.getElementById('btn-play-now').addEventListener('click', () => {
      Sound.click();
      const next = getNextPlayableLevel(getProfile());
      openLevelIntro(next.world.id, next.level.id);
    });
    document.getElementById('btn-go-worlds').addEventListener('click', () => { Sound.click(); showScreen('screen-worlds'); });
    document.getElementById('btn-arcade-endless').addEventListener('click', () => { Sound.click(); startMatch('arcade', WORLDS[0], null); });
    document.getElementById('btn-daily-challenge').addEventListener('click', () => { Sound.click(); startMatch('daily', WORLDS[2], null); });

    document.getElementById('btn-intro-back').addEventListener('click', () => { Sound.click(); showScreen('screen-worlds'); });
    document.getElementById('btn-intro-start').addEventListener('click', () => {
      Sound.click();
      startMatch(pendingLaunch.mode, pendingLaunch.world, pendingLaunch.level);
    });

    // Pause / Resume / Quit
    function togglePause() {
      if (!game || game.ended) return;
      game.paused = !game.paused;
      if (game.paused) openModal('pause-overlay');
      else { closeModal('pause-overlay'); game.lastTime = performance.now(); }
    }
    document.getElementById('btn-pause-game').addEventListener('click', togglePause);
    document.getElementById('btn-resume-game').addEventListener('click', togglePause);
    document.getElementById('btn-restart-from-pause').addEventListener('click', () => {
      closeModal('pause-overlay');
      startMatch(game.mode, game.world, game.level);
    });
    document.getElementById('btn-quit-from-pause').addEventListener('click', () => {
      closeModal('pause-overlay');
      game.ended = true;
      if (animId) cancelAnimationFrame(animId);
      showScreen('screen-home');
    });

    // Game Over Buttons
    document.getElementById('btn-go-retry').addEventListener('click', () => {
      Sound.click();
      startMatch(game.mode, game.world, game.level);
    });
    document.getElementById('btn-go-continue').addEventListener('click', () => { Sound.click(); showScreen('screen-worlds'); });
    document.getElementById('btn-go-fruitdex').addEventListener('click', () => { Sound.click(); showScreen('screen-fruitdex'); });
    document.getElementById('btn-go-quit').addEventListener('click', () => { Sound.click(); showScreen('screen-home'); });

    // Profile & Settings Modals
    document.getElementById('btn-open-profile').addEventListener('click', () => { Sound.click(); renderProfileModal(); openModal('modal-profile'); });
    document.getElementById('btn-save-profile-name').addEventListener('click', () => {
      const val = document.getElementById('profile-name-input').value.trim();
      if (!val) return;
      getProfile().name = val;
      saveState();
      Sound.click();
      renderProfileModal();
      renderHome();
      showToast('Profile name updated!');
    });
    document.getElementById('btn-create-new-profile').addEventListener('click', () => {
      const avatars = ['🦊', '🐼', '🦉', '🐲', '🐯', '🦁'];
      const np = createDefaultProfile(`Explorer ${appState.profiles.length + 1}`, avatars[appState.profiles.length % avatars.length]);
      appState.profiles.push(np);
      appState.activeProfileId = np.id;
      saveState();
      Sound.golden();
      renderProfileModal();
      renderHome();
    });

    document.getElementById('btn-open-settings').addEventListener('click', () => { Sound.click(); openModal('modal-settings'); });
    document.getElementById('btn-toggle-music').addEventListener('click', (e) => {
      appState.settings.musicOn = !appState.settings.musicOn;
      e.target.textContent = appState.settings.musicOn ? 'ON' : 'OFF';
      saveState();
    });
    document.getElementById('btn-toggle-sfx').addEventListener('click', (e) => {
      appState.settings.sfxOn = !appState.settings.sfxOn;
      e.target.textContent = appState.settings.sfxOn ? 'ON' : 'OFF';
      saveState();
    });
    document.getElementById('slider-music-vol').addEventListener('input', (e) => {
      appState.settings.musicVol = parseFloat(e.target.value);
      saveState();
    });
    document.getElementById('slider-sfx-vol').addEventListener('input', (e) => {
      appState.settings.sfxVol = parseFloat(e.target.value);
      saveState();
    });
    document.getElementById('btn-toggle-perf').addEventListener('click', (e) => {
      appState.settings.highPerf = !appState.settings.highPerf;
      e.target.textContent = appState.settings.highPerf ? 'High' : 'Balanced';
      saveState();
    });

    // Keyboard shortcuts (Pause + Power-ups 1-6)
    window.addEventListener('keydown', (e) => {
      if (!document.getElementById('screen-game').classList.contains('active')) return;
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
      const idx = ['1', '2', '3', '4', '5', '6'].indexOf(e.key);
      if (idx !== -1) activatePowerupItem(POWERUPS[idx].id);
    });

    window.onload = () => {
      loadState();
      renderHome();
    };
  })();
