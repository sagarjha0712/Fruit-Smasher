import {
  applyDiamondTransaction,
  applyWalletTransaction,
  DEMO_DIAMOND_PACKS,
  DIAMOND_COIN_EXCHANGE_PACKS,
  getDiamondShopPrice,
  getDiamondFruitReward,
  exchangeDiamondsForCoins,
  getRandomMatchCoinReward,
  getShopPrice,
  normalizeWallet,
  POWERUP_DIAMOND_PRICE,
  purchaseShopItem,
  purchaseDemoDiamondPack,
  shouldSpawnDiamondFruit,
} from './wallet.mjs';
import {
  calculateLevelStars,
  getBonusMapMilestones,
  isRegularLevelPlayable
} from './progression.mjs';
import { getDominoChainTargets } from './domino.mjs';
import { getAreaBlastTargets } from './area-blast.mjs';
import { calculateMatchRating } from './rating.mjs';

(() => {
  'use strict';

  const DOMINO_CHAIN_CHANCE = 0.2;
  const DOMINO_CHAIN_MAX_TARGETS = 3;
  const DOMINO_CHAIN_STEP_DELAY = 0.14;
  const NOVA_BLAST_RADIUS_MULTIPLIER = 4.5;

  /* ============================================================
     1. BOTANICAL FRUIT DATABASE (16 ACCURATE FRUITS)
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
    },
    {
      id: 'peach', name: 'Peach', scientific: 'Prunus persica', origin: 'Northwest China',
      color: '#fb7185', flesh: '#fed7aa', rind: '#ea580c', juice: '#fda4af', radius: 34, points: 17,
      vitamins: 'Vitamin C, Vitamin A', minerals: 'Potassium',
      highlights: 'A juicy stone fruit with fibre and antioxidant-rich plant compounds.',
      fact: 'Peaches were cultivated in China thousands of years ago and later spread along trade routes.',
      culinary: 'Enjoyed fresh, grilled, baked into cobblers, or blended into smoothies.',
      season: 'Late Spring through Summer'
    },
    {
      id: 'grapes', name: 'Grapes', scientific: 'Vitis vinifera', origin: 'Western Asia and the Mediterranean',
      color: '#7c3aed', flesh: '#c4b5fd', rind: '#4c1d95', juice: '#8b5cf6', radius: 35, points: 19,
      vitamins: 'Vitamin C, Vitamin K', minerals: 'Potassium, Copper',
      highlights: 'A naturally sweet fruit containing fibre and polyphenol antioxidants.',
      fact: 'Grapes grow in clusters on woody vines and are among the oldest cultivated fruits.',
      culinary: 'Eaten fresh, dried as raisins, or added to salads, juices, and desserts.',
      season: 'Late Summer through Autumn'
    }
  ];

  /* ============================================================
     2. WORLDS & LEVELS (5 WORLDS x 15 LEVELS = 75 LEVELS)
     ============================================================ */
  const WORLDS = [
    {
      id: 'tropical', name: 'Tropical Paradise', icon: '🏝️',
      backgroundImage: '/worlds/tropical-paradise.svg',
      bgGradient: ['#0c4a6e', '#0e7490', '#f59e0b'],
      mapScenery: '🌴',
      mapLandmarks: ['🌴', '🌺', '🐚', '🦜'],
      desc: 'Warm sunlight, ocean breezes, palm silhouettes, and golden-ripe tropical fruits.',
      fruits: ['mango', 'pineapple', 'coconut', 'banana', 'watermelon', 'peach'],
      levels: [
        { id: 't1', num: 1, title: 'Island Beginning', difficulty: 'Easy', target: 300, timeLimit: 0, rewardXp: 50, specials: 'Golden Fruit, World Fruit' },
        { id: 't2', num: 2, title: 'Lagoon Breeze', difficulty: 'Normal', target: 520, timeLimit: 75, rewardXp: 75, specials: 'Golden, Fire, World Fruit' },
        { id: 't3', num: 3, title: 'Volcano Sunset', difficulty: 'Challenging', target: 800, timeLimit: 80, rewardXp: 110, specials: 'All Tropical Specials + Bombs' }
      ]
    },
    {
      id: 'berry', name: 'Berry Kingdom', icon: '🫐',
      backgroundImage: '/worlds/berry-kingdom.svg',
      bgGradient: ['#1e1b4b', '#4c1d95', '#be185d'],
      mapScenery: '🍓',
      mapLandmarks: ['🌲', '🍄', '🦋', '🌸'],
      desc: 'Magical twilight forest with glowing fireflies, berry particles, and vibrant canopy light.',
      fruits: ['strawberry', 'blueberry', 'pomegranate', 'dragonfruit', 'apple', 'grapes'],
      levels: [
        { id: 'b1', num: 1, title: 'Firefly Glade', difficulty: 'Normal', target: 650, timeLimit: 75, rewardXp: 85, specials: 'Rainbow, Magic, World Fruit' },
        { id: 'b2', num: 2, title: 'Bramble Hollow', difficulty: 'Normal', target: 900, timeLimit: 80, rewardXp: 110, specials: 'Fire, Rainbow, World Fruit' },
        { id: 'b3', num: 3, title: 'Royal Berry Throne', difficulty: 'Hard', target: 1200, timeLimit: 85, rewardXp: 150, specials: 'All Specials + Rapid Waves' }
      ]
    },
    {
      id: 'citrus', name: 'Citrus Valley', icon: '🍊',
      backgroundImage: '/worlds/citrus-valley.svg',
      bgGradient: ['#14532d', '#65a30d', '#f59e0b'],
      mapScenery: '🍊',
      mapLandmarks: ['🌳', '🍋', '🐝', '🌼'],
      desc: 'Sun-drenched orange groves with golden-green hills and zesty citrus mist.',
      fruits: ['orange', 'kiwi', 'starfruit', 'mango', 'apple'],
      levels: [
        { id: 'c1', num: 1, title: 'Sunlit Groves', difficulty: 'Normal', target: 850, timeLimit: 75, rewardXp: 100, specials: 'Fire, Golden, World Fruit' },
        { id: 'c2', num: 2, title: 'Zest Cascade', difficulty: 'Hard', target: 1150, timeLimit: 80, rewardXp: 135, specials: 'Golden, Fire, Ice, World Fruit' },
        { id: 'c3', num: 3, title: 'Solar Harvest', difficulty: 'Hard', target: 1500, timeLimit: 85, rewardXp: 175, specials: 'All Specials + Double Volleys' }
      ]
    },
    {
      id: 'frozen', name: 'Frozen Gardens', icon: '❄️',
      backgroundImage: '/worlds/frozen-gardens.svg',
      bgGradient: ['#082f49', '#0369a1', '#67e8f9'],
      mapScenery: '❄️',
      mapLandmarks: ['🌲', '❄️', '🦌', '🧊'],
      desc: 'Crystal ice canopies, drifting snow particles, and crisp arctic aurora light.',
      fruits: ['blueberry', 'kiwi', 'dragonfruit', 'apple', 'pomegranate'],
      levels: [
        { id: 'f1', num: 1, title: 'Frostbite Gate', difficulty: 'Hard', target: 1100, timeLimit: 75, rewardXp: 130, specials: 'Ice, Magic, World Fruit' },
        { id: 'f2', num: 2, title: 'Crystal Conservatory', difficulty: 'Hard', target: 1450, timeLimit: 80, rewardXp: 165, specials: 'Ice, Rainbow, Golden' },
        { id: 'f3', num: 3, title: 'Aurora Summit', difficulty: 'Expert', target: 1850, timeLimit: 85, rewardXp: 210, specials: 'All Specials + Blizzard Waves' }
      ]
    },
    {
      id: 'mystic', name: 'Mystic Orchard', icon: '🔮',
      backgroundImage: '/worlds/mystic-orchard.svg',
      bgGradient: ['#1e0a3c', '#581c87', '#c026d3'],
      mapScenery: '✨',
      mapLandmarks: ['🍄', '🔮', '✨', '🌙'],
      desc: 'Enchanted purple twilight, floating arcane motes, and cosmic starfruit energy.',
      fruits: ['passionfruit', 'starfruit', 'dragonfruit', 'pomegranate', 'mango'],
      levels: [
        { id: 'm1', num: 1, title: 'Arcane Roots', difficulty: 'Hard', target: 1400, timeLimit: 75, rewardXp: 170, specials: 'Magic, Rainbow, World Fruit' },
        { id: 'm2', num: 2, title: 'Starlight Canopy', difficulty: 'Expert', target: 1800, timeLimit: 80, rewardXp: 215, specials: 'All Specials + High Combo' },
        { id: 'm3', num: 3, title: 'Crown of Fruitverse', difficulty: 'Master', target: 2300, timeLimit: 90, rewardXp: 300, specials: 'Grand Finale Barrage' }
      ]
    }
  ];

  const EXTENDED_LEVEL_TITLES = {
    tropical: ['Coral Cove', 'Tidepool Twist', 'Palm Canopy', 'Coconut Crossing', 'Sunset Boardwalk', 'Lagoon Lighthouse', 'Mango Mirage', 'Volcano Orchard', 'Island Crown', 'Tropical Tempest', 'Paradise Overlook', 'Golden Horizon'],
    berry: ['Blueberry Trail', 'Firefly Crossing', 'Mulberry Maze', 'Rosehip Ridge', 'Bramble Bridge', 'Berryglass Lake', 'Cranberry Keep', 'Raspberry Run', 'Wildflower Grove', 'Moonberry Hollow', 'Royal Harvest', 'Twilight Crown'],
    citrus: ['Lemon Grove', 'Lime Cascade', 'Clementine Court', 'Pomelo Path', 'Golden Peel Pass', 'Tangerine Terrace', 'Citrus Springs', 'Yuzu Summit', 'Zestwind Valley', 'Mandarin Mirage', 'Sunfruit Citadel', 'Solar Crown'],
    frozen: ['Snowdrop Pass', 'Glacier Path', 'Icicle Bridge', 'Blue Frost Basin', 'Crystal Stair', 'Aurora Crossing', 'Winterglass Lake', 'Frostfire Ridge', 'Snowflake Spire', 'Polar Blossom', 'Everice Summit', 'Northern Crown'],
    mystic: ['Wispwood Trail', 'Moonstone Gate', 'Nebula Grove', 'Prism Hollow', 'Stardust Bridge', 'Astral Canopy', 'Eclipse Orchard', 'Cometfall Path', 'Lunar Conservatory', 'Cosmic Bloom', 'Celestial Crown', 'Fruitverse Zenith']
  };
  WORLDS.forEach(world => {
    const titles = EXTENDED_LEVEL_TITLES[world.id];
    for (const title of titles) {
      const previousLevel = world.levels[world.levels.length - 1];
      const num = previousLevel.num + 1;
      world.levels.push({
        id: `${world.id[0]}${num}`,
        num,
        title,
        difficulty: num < 6 ? 'Normal' : num < 10 ? 'Hard' : num < 13 ? 'Expert' : 'Master',
        target: previousLevel.target + 180 + Math.floor(num / 5) * 20,
        timeLimit: Math.min(95, 75 + Math.floor(num / 4) * 3),
        rewardXp: previousLevel.rewardXp + 20,
        specials: 'All fruit powers'
      });
    }

  });

  function getAchievementStats(profile) {
    return {
      totalSliced: profile.totalSliced,
      highestCombo: profile.highestCombo,
      discoveredCount: profile.discovered.length,
      specialsSliced: profile.specialsSliced,
      tropicalCleared: WORLDS[0].levels.filter(level => profile.clearedLevels.includes(level.id)).length
    };
  }

  function unlockAchievements(profile) {
    const stats = getAchievementStats(profile);
    if (!Array.isArray(profile.unlockedAchievements)) profile.unlockedAchievements = [];
    ACHIEVEMENTS.forEach(achievement => {
      if (!profile.unlockedAchievements.includes(achievement.id)
        && (stats[achievement.stat] || 0) >= achievement.target) {
        profile.unlockedAchievements.push(achievement.id);
        showToast(`🏆 Achievement Unlocked: ${achievement.title}`);
      }
    });
  }

  const REGULAR_LEVELS = [];
  WORLDS.forEach(world => world.levels.forEach(level => {
    level.mapNumber = REGULAR_LEVELS.length + 1;
    REGULAR_LEVELS.push({ world, level });
  }));

  const bonusMilestones = new Set(getBonusMapMilestones(REGULAR_LEVELS.length));
  const BONUS_MAPS = REGULAR_LEVELS
    .filter(({ level }) => bonusMilestones.has(level.mapNumber))
    .map(({ level }) => {
      const bonusLevel = {
        id: `bonus-${level.mapNumber}`,
        num: level.num,
        mapNumber: level.mapNumber,
        title: 'Gem Blossom',
        difficulty: 'Bonus',
        target: 1650 + level.mapNumber * 20,
        timeLimit: 80,
        rewardXp: 240,
        specials: 'Bonus fruit waves'
      };
      return {
        world: {
          id: bonusLevel.id,
          name: 'Bonus Orchard',
          icon: '💎',
          backgroundImage: '/worlds/mystic-orchard.svg',
          mapScenery: '💎',
          mapLandmarks: ['💎', '🌸', '✨', '💎'],
          bgGradient: ['#312e81', '#7e22ce', '#f0abfc'],
          desc: 'A sparkling bonus path with a better chance to find rare diamond fruit.',
          fruits: ['starfruit', 'dragonfruit', 'passionfruit', 'pomegranate', 'mango'],
          isBonusMap: true,
          levels: [bonusLevel]
        },
        level: bonusLevel
      };
    });

  const ENDLESS_ARENA = {
    id: 'endless',
    name: 'Endless Orchard',
    icon: '♾️',
    bgGradient: ['#164e63', '#0f172a', '#020617'],
    fruits: FRUITS.map(fruit => fruit.id)
  };

  const DAILY_CHALLENGES = [
    { title: 'Fruit Rush', description: 'Reach 450 points in 90 seconds.', target: 450, timeLimit: 90, rewardXp: 80 },
    { title: 'Orchard Sprint', description: 'Reach 650 points in 105 seconds.', target: 650, timeLimit: 105, rewardXp: 105 },
    { title: 'Golden Harvest', description: 'Reach 800 points in 120 seconds.', target: 800, timeLimit: 120, rewardXp: 130 }
  ];

  function getDailyChallengeForDate(date = new Date()) {
    const utcDay = Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86400000);
    return DAILY_CHALLENGES[((utcDay % DAILY_CHALLENGES.length) + DAILY_CHALLENGES.length) % DAILY_CHALLENGES.length];
  }

  /* ============================================================
     3. SHOP CATALOG & POWER-UP ITEMS
     ============================================================ */
  const SHOP_ITEMS = [
    // Trails
    { id: 'trail_default', cat: 'Trails', name: 'Classic Sky', desc: 'Bright white-blue blade trail with crisp taper.', price: 0, icon: '⚡', preview: '#38bdf8' },
    { id: 'trail_fire', cat: 'Trails', name: 'Blaze Ember', desc: 'Fiery orange-red glowing trail with ember sparks.', price: 180, icon: '🔥', preview: '#f97316' },
    { id: 'trail_ice', cat: 'Trails', name: 'Glacier Frost', desc: 'Crystalline cyan frozen trail with ice glints.', price: 200, icon: '❄️', preview: '#22d3ee' },
    { id: 'trail_mint', cat: 'Trails', name: 'Mint Comet', desc: 'A crisp emerald blade streak with a cool comet glow.', price: 250, icon: '☄️', preview: '#34d399' },
    { id: 'trail_rainbow', cat: 'Trails', name: 'Prism Arc', desc: 'Animated multicolored rainbow ribbon trail.', price: 280, icon: '🌈', preview: '#ec4899' },
    { id: 'trail_solar', cat: 'Trails', name: 'Solar Flare', desc: 'A bright golden trail with a warm sunlit shimmer.', price: 330, icon: '🌞', preview: '#fbbf24' },
    { id: 'trail_neon', cat: 'Trails', name: 'Cyber Neon', desc: 'Electric magenta-cyan high-voltage blade.', price: 320, icon: '💠', preview: '#a855f7' },

    // Backgrounds
    { id: 'bg_world', cat: 'Backgrounds', name: 'World Adaptive', desc: 'Automatically uses the active World backdrop.', price: 0, icon: '🗺️', preview: '#0e7490' },
    { id: 'bg_wood', cat: 'Backgrounds', name: 'Master Cutting Board', desc: 'Classic warm wooden arcade board with grain lighting.', price: 120, icon: '🪵', preview: '#78350f' },
    { id: 'bg_zen', cat: 'Backgrounds', name: 'Bamboo Dojo', desc: 'Rich dark walnut & bamboo arcade paneling.', price: 240, icon: '🎋', preview: '#14532d' },
    { id: 'bg_sakura', cat: 'Backgrounds', name: 'Sakura Twilight', desc: 'A dusky rose sky with drifting blossom lights.', price: 280, icon: '🌸', preview: '#be185d' },
    { id: 'bg_aurora', cat: 'Backgrounds', name: 'Aurora Canopy', desc: 'A deep polar sky washed with aurora ribbons.', price: 340, icon: '🌌', preview: '#0e7490' },
    { id: 'bg_cosmic', cat: 'Backgrounds', name: 'Starlight Slate', desc: 'Deep obsidian nebula board with subtle stars.', price: 300, icon: '🌌', preview: '#312e81' },

    // Avatars
    { id: 'av_fox', cat: 'Avatars', name: 'Blaze Fox', desc: 'Agile forest explorer.', price: 0, icon: '🦊', preview: '#f97316' },
    { id: 'av_panda', cat: 'Avatars', name: 'Dojo Panda', desc: 'Calm master of precision.', price: 100, icon: '🐼', preview: '#64748b' },
    { id: 'av_owl', cat: 'Avatars', name: 'Scholar Owl', desc: 'Keeper of the Fruitdex.', price: 150, icon: '🦉', preview: '#8b5cf6' },
    { id: 'av_tiger', cat: 'Avatars', name: 'Sunstripe Tiger', desc: 'A fearless guide through the golden groves.', price: 230, icon: '🐯', preview: '#ea580c' },
    { id: 'av_dragon', cat: 'Avatars', name: 'Citrus Dragon', desc: 'Mythic guardian of the orchard.', price: 280, icon: '🐲', preview: '#10b981' },

    // Particle Effects
    { id: 'fx_juicy', cat: 'Particles', name: 'Juicy Splash', desc: 'Natural fruit juice droplets and pulp bursts.', price: 0, icon: '💦', preview: '#fb7185' },
    { id: 'fx_sparkle', cat: 'Particles', name: 'Starburst Dust', desc: 'Adds shimmering star motes to every slice.', price: 190, icon: '✨', preview: '#fbbf24' },
    { id: 'fx_blossom', cat: 'Particles', name: 'Petal Pop', desc: 'Adds a burst of soft pink blossom particles to every slice.', price: 225, icon: '🌸', preview: '#f472b6' },
    { id: 'fx_confetti', cat: 'Particles', name: 'Fiesta Pop', desc: 'Festive colorful ribbons burst on combos.', price: 240, icon: '🎉', preview: '#34d399' },

    // Special Visual Effects
    { id: 'vfx_clean', cat: 'Visual FX', name: 'Arcade Crisp', desc: 'Balanced screen flashes and combo rings.', price: 0, icon: '🎯', preview: '#38bdf8' },
    { id: 'vfx_prism', cat: 'Visual FX', name: 'Prism Pulse', desc: 'A bright cyan shockwave ring ripples out from each slice.', price: 310, icon: '🔷', preview: '#22d3ee' },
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
    { id: 'first_slice', title: 'First Slice', desc: 'Slice your very first fruit.', target: 1, stat: 'totalSliced', icon: '🗡️' },
    { id: 'slice_100', title: 'Fruit Harvester', desc: 'Slice 100 fruits across all games.', target: 100, stat: 'totalSliced', icon: '🍉' },
    { id: 'combo_5', title: 'Blitz Maestro', desc: 'Achieve a x5 Combo in a single match.', target: 5, stat: 'highestCombo', icon: '⚡' },
    { id: 'disc_5', title: 'Botanical Novice', desc: 'Discover 5 unique fruits in Fruitdex.', target: 5, stat: 'discoveredCount', icon: '📖' },
    { id: 'disc_all', title: 'Grand Botanist', desc: 'Discover all 14 fruits in Fruitdex.', target: 14, stat: 'discoveredCount', icon: '👑' },
    { id: 'special_10', title: 'Power Seeker', desc: 'Slice 10 Special Fruits (Golden, Fire, Ice, etc.).', target: 10, stat: 'specialsSliced', icon: '🌟' },
    { id: 'world_clear', title: 'Island Conqueror', desc: 'Complete all 15 levels of Tropical Paradise.', target: 15, stat: 'tropicalCleared', icon: '🏝️' }
  ];
  const COMBO_MILESTONES = [2, 3, 5, 7, 10, 15, 20, 25, 30, 50, 100];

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
      diamonds: 0,
      totalCoinsEarned: 250,
      totalCoinsSpent: 0,
      totalCoinsExchanged: 0,
      totalDiamondsEarned: 0,
      totalDiamondsSpent: 0,
      walletTransactions: [{
        id: `welcome_${Date.now()}`,
        amount: 250,
        description: 'Explorer welcome bonus',
        occurredAt: new Date().toISOString()
      }],
      bestScore: 0,
      totalScore: 0,
      totalMissedFruits: 0,
      endlessBestScore: 0,
      endlessLastScore: 0,
      totalSliced: 0,
      rating: 0,
      bestRating: 0,
      ratingMatches: 0,
      ratingHistory: [],
      highestCombo: 1,
      totalComboHits: 0,
      comboSequences: 0,
      comboMilestones: {},
      gamesPlayed: 0,
      specialsSliced: 0,
      discovered: [],
      fruitCounts: {},
      clearedLevels: [],
      levelStars: {},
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

  const DEFAULT_SETTINGS = {
    musicOn: true,
    sfxOn: true,
    musicVol: 0.35,
    sfxVol: 0.7,
    highPerf: true,
    juiceEffects: true,
    gameplayCallouts: true
  };

  let appState = {
    activeProfileId: null,
    profiles: [],
    settings: { ...DEFAULT_SETTINGS }
  };

  function normalizeSettings(settings) {
    const normalized = { ...DEFAULT_SETTINGS, ...(settings && typeof settings === 'object' ? settings : {}) };
    for (const key of ['musicOn', 'sfxOn', 'highPerf', 'juiceEffects', 'gameplayCallouts']) {
      normalized[key] = typeof normalized[key] === 'boolean' ? normalized[key] : DEFAULT_SETTINGS[key];
    }
    for (const key of ['musicVol', 'sfxVol']) {
      normalized[key] = Number.isFinite(normalized[key])
        ? Math.min(1, Math.max(0, normalized[key]))
        : DEFAULT_SETTINGS[key];
    }
    return normalized;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          appState = parsed;
          appState.settings = normalizeSettings(parsed.settings);
          return;
        }
      }
    } catch (e) { }
    const def = createDefaultProfile('Explorer', '🦊');
    appState.profiles = [def];
    appState.activeProfileId = def.id;
    saveState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) { }
  }

  function getProfile() {
    let p = appState.profiles.find(x => x.id === appState.activeProfileId);
    if (!p) {
      p = appState.profiles[0];
      appState.activeProfileId = p.id;
    }
    let changed = normalizeWallet(p);
    for (const field of ['bestScore', 'totalScore', 'totalMissedFruits', 'totalSliced', 'gamesPlayed', 'specialsSliced', 'rating', 'bestRating', 'ratingMatches']) {
      if (!Number.isSafeInteger(p[field]) || p[field] < 0) {
        p[field] = 0;
        changed = true;
      }
    }
    if (!Array.isArray(p.ratingHistory)) {
      p.ratingHistory = [];
      changed = true;
    } else {
      const history = p.ratingHistory.filter(entry =>
        entry && Number.isSafeInteger(entry.matchRating) && entry.matchRating >= 0
        && Number.isSafeInteger(entry.rating) && entry.rating >= 0
      ).slice(0, 20);
      if (history.length !== p.ratingHistory.length) {
        p.ratingHistory = history;
        changed = true;
      }
    }
    if (!Array.isArray(p.discovered)) {
      p.discovered = [];
      changed = true;
    }
    if (!Array.isArray(p.unlockedAchievements)) {
      p.unlockedAchievements = [];
      changed = true;
    }
    if (!p.fruitCounts || typeof p.fruitCounts !== 'object' || Array.isArray(p.fruitCounts)) {
      p.fruitCounts = {};
      changed = true;
    }
    if (!Number.isSafeInteger(p.endlessBestScore) || p.endlessBestScore < 0) {
      p.endlessBestScore = 0;
      changed = true;
    }
    if (!Number.isSafeInteger(p.endlessLastScore) || p.endlessLastScore < 0) {
      p.endlessLastScore = 0;
      changed = true;
    }
    if (!Array.isArray(p.clearedLevels)) {
      p.clearedLevels = [];
      changed = true;
    }
    if (!p.levelStars || typeof p.levelStars !== 'object' || Array.isArray(p.levelStars)) {
      p.levelStars = {};
      changed = true;
    }
    if (!Number.isSafeInteger(p.highestCombo) || p.highestCombo < 1) {
      p.highestCombo = 1;
      changed = true;
    }
    if (!Number.isSafeInteger(p.totalComboHits) || p.totalComboHits < 0) {
      p.totalComboHits = 0;
      changed = true;
    }
    if (!Number.isSafeInteger(p.comboSequences) || p.comboSequences < 0) {
      p.comboSequences = 0;
      changed = true;
    }
    if (!p.comboMilestones || typeof p.comboMilestones !== 'object' || Array.isArray(p.comboMilestones)) {
      p.comboMilestones = {};
      changed = true;
    } else {
      Object.keys(p.comboMilestones).forEach(key => {
        const count = p.comboMilestones[key];
        if (!/^\d+$/.test(key) || Number(key) < 2 || !Number.isSafeInteger(count) || count < 0) {
          delete p.comboMilestones[key];
          changed = true;
        }
      });
    }
    if (changed) saveState();
    return p;
  }

  function syncCurrencyBalances(profile) {
    document.querySelectorAll('.sync-coins').forEach(el => { el.textContent = profile.coins.toLocaleString(); });
    document.querySelectorAll('.sync-diamonds').forEach(el => { el.textContent = profile.diamonds.toLocaleString(); });
    document.querySelectorAll('.sync-avatar').forEach(el => { el.textContent = profile.avatar; });
    document.querySelectorAll('.sync-player-name').forEach(el => { el.textContent = profile.name; });
    document.querySelectorAll('.sync-player-level').forEach(el => { el.textContent = `Lv ${profile.level}`; });
    document.querySelectorAll('.sync-endless-best').forEach(el => { el.textContent = (profile.endlessBestScore || 0).toLocaleString(); });
  }

  function spendWalletCoins(profile, amount, description) {
    return applyWalletTransaction(profile, -amount, description);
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
        ctx.resume().catch(() => { });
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

  function setMobileMenuOpen(open) {
    const nav = document.querySelector('.top-nav');
    const toggle = nav && nav.querySelector('.nav-menu-toggle');
    if (!nav || !toggle) return;
    nav.classList.toggle('mobile-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  let gameplayViewportRequestId = 0;
  let ownsGameplayFullscreen = false;

  function isMobileDevice() {
    return window.matchMedia('(max-width: 860px) and (any-pointer: coarse)').matches;
  }

  function isMobilePortrait() {
    return isMobileDevice() && window.innerHeight > window.innerWidth;
  }

  function requestGameplayViewport() {
    if (!isMobileDevice()) return;

    const requestId = ++gameplayViewportRequestId;
    const root = document.documentElement;
    const orientation = window.screen && window.screen.orientation;
    const lockLandscape = () => {
      if (requestId !== gameplayViewportRequestId || !document.body.classList.contains('gameplay-active')) return;
      if (orientation && typeof orientation.lock === 'function') {
        orientation.lock('landscape').catch(error => {
          console.info('Landscape orientation lock unavailable; rotate the device to continue.', error && error.name ? error.name : error);
        });
      }
    };

    if (!document.fullscreenElement && typeof root.requestFullscreen === 'function') {
      root.requestFullscreen().then(() => {
        if (requestId !== gameplayViewportRequestId || !document.body.classList.contains('gameplay-active')) {
          if (document.fullscreenElement === root && typeof document.exitFullscreen === 'function') {
            document.exitFullscreen().catch(error => console.info('Could not exit gameplay fullscreen.', error && error.name ? error.name : error));
          }
          return;
        }
        ownsGameplayFullscreen = document.fullscreenElement === root;
        lockLandscape();
      }).catch(error => {
        console.info('Fullscreen unavailable; using the browser viewport for gameplay.', error && error.name ? error.name : error);
        lockLandscape();
      });
    } else {
      ownsGameplayFullscreen = document.fullscreenElement === root;
      lockLandscape();
    }
  }

  function restoreGameplayViewport() {
    gameplayViewportRequestId += 1;
    const orientation = window.screen && window.screen.orientation;
    if (orientation && typeof orientation.unlock === 'function') {
      try {
        orientation.unlock();
      } catch (error) {
        console.info('Could not unlock gameplay orientation.', error && error.name ? error.name : error);
      }
    }
    if (ownsGameplayFullscreen && document.fullscreenElement === document.documentElement && typeof document.exitFullscreen === 'function') {
      document.exitFullscreen().catch(error => console.info('Could not exit gameplay fullscreen.', error && error.name ? error.name : error));
    }
    ownsGameplayFullscreen = false;
  }

  function syncGameOrientation() {
    if (!game || game.ended) return;
    if (isMobilePortrait()) {
      if (!game.paused) {
        game.paused = true;
        game.pausedForRotation = true;
      }
      return;
    }
    if (game.pausedForRotation) {
      game.paused = false;
      game.pausedForRotation = false;
      game.lastTime = performance.now();
    }
  }

  function showScreen(id) {
    const leavingGameplay = document.body.classList.contains('gameplay-active') && id !== 'screen-game';
    if (leavingGameplay) restoreGameplayViewport();
    setMobileMenuOpen(false);
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    document.body.classList.toggle('gameplay-active', id === 'screen-game');
    if (target) {
      target.classList.add('active');
      target.scrollTop = 0;
      target.querySelectorAll('.map-main-shell').forEach(map => { map.scrollTop = 0; });
    }
    const activeNav = id === 'screen-profile' ? 'profile'
      : id === 'screen-game' || id === 'screen-gameover' || id === 'screen-level-intro' ? 'worlds'
        : id.replace(/^screen-/, '');
    document.querySelectorAll('.top-nav [data-nav]').forEach(button => {
      const active = button.dataset.nav === activeNav;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    if (id === 'screen-home') { renderHome(); Sound.startMusic('menu'); }
    if (id === 'screen-worlds') { selectedWorldMapId = null; renderCompletedWorlds(); Sound.startMusic('world'); }
    if (id === 'screen-daily') { renderDailyChallenge(); Sound.startMusic('menu'); }
    if (id === 'screen-endless') { renderEndlessDashboard(); Sound.startMusic('menu'); }
    if (id === 'screen-wallet') { renderAccountDashboards(); Sound.startMusic('menu'); }
    if (id === 'screen-profile') { renderAccountDashboards(); Sound.startMusic('menu'); }
    if (id === 'screen-settings') { renderSettingsDashboard(); Sound.startMusic('menu'); }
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
    for (let index = 0; index < REGULAR_LEVELS.length; index++) {
      const entry = REGULAR_LEVELS[index];
      if (!p.clearedLevels.includes(entry.level.id)) return entry;

      const milestone = entry.level.mapNumber;
      const bonus = BONUS_MAPS.find(candidate => candidate.level.mapNumber === milestone);
      if (bonus && !p.clearedLevels.includes(bonus.level.id)) return bonus;
    }
    return REGULAR_LEVELS[0];
  }

  function getCurrentRegularWorld(p) {
    const next = getNextPlayableLevel(p);
    if (!next.world.isBonusMap) return next.world;
    return REGULAR_LEVELS.find(entry => entry.level.mapNumber === next.level.mapNumber).world;
  }

  function isRegularLevelUnlocked(index, p) {
    if (index === 0) return isRegularLevelPlayable(index, null, null, p.clearedLevels);
    const previousLevel = REGULAR_LEVELS[index - 1].level;
    const milestoneBonus = BONUS_MAPS.find(entry => entry.level.mapNumber === previousLevel.mapNumber);
    return isRegularLevelPlayable(index, previousLevel, milestoneBonus && milestoneBonus.level, p.clearedLevels);
  }

  function updateDailyChallengeSidebar() {
    const p = getProfile();
    const today = new Date().toISOString().slice(0, 10);
    const dailyDone = p.dailyLastDate === today;
    const challenge = getDailyChallengeForDate();
    const resetAt = new Date();
    resetAt.setUTCHours(24, 0, 0, 0);
    const remaining = Math.max(0, resetAt.getTime() - Date.now());
    const hours = String(Math.floor(remaining / 3600000)).padStart(2, '0');
    const minutes = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, '0');
    const seconds = String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0');

    document.querySelectorAll('.daily-status-pill').forEach(element => {
      element.textContent = dailyDone ? 'Completed' : 'Available';
      element.classList.toggle('is-complete', dailyDone);
    });
    document.querySelectorAll('.daily-countdown').forEach(element => {
      element.textContent = dailyDone
        ? `New challenge in ${hours}:${minutes}:${seconds}`
        : `Resets in ${hours}:${minutes}:${seconds}`;
    });
    document.querySelectorAll('.btn-daily-challenge').forEach(button => {
      button.disabled = dailyDone;
      button.textContent = dailyDone ? 'Completed for today' : 'Start Today’s Challenge';
    });
    const challengeTitle = document.getElementById('daily-page-title');
    const challengeDescription = document.getElementById('daily-page-description');
    const challengeReward = document.getElementById('daily-page-reward');
    const activeChallenge = document.getElementById('daily-active-challenge');
    const completedChallenge = document.getElementById('daily-completed-challenge');
    if (challengeTitle) challengeTitle.textContent = challenge.title;
    if (challengeDescription) challengeDescription.textContent = challenge.description;
    if (challengeReward) challengeReward.textContent = `Reward · ${challenge.rewardXp} XP + match rewards`;
    if (activeChallenge) activeChallenge.hidden = dailyDone;
    if (completedChallenge) completedChallenge.hidden = !dailyDone;
  }

  function renderDailyChallenge() {
    updateDailyChallengeSidebar();
  }

  function renderEndlessDashboard() {
    const p = getProfile();
    syncCurrencyBalances(p);
    document.getElementById('endless-last-score').textContent = p.endlessLastScore.toLocaleString();
    document.getElementById('endless-best-score').textContent = p.endlessBestScore.toLocaleString();
  }

  function renderSettingsDashboard() {
    const p = getProfile();
    syncCurrencyBalances(p);
    const settings = appState.settings;
    document.getElementById('btn-toggle-music').textContent = settings.musicOn ? 'ON' : 'OFF';
    document.getElementById('btn-toggle-sfx').textContent = settings.sfxOn ? 'ON' : 'OFF';
    document.getElementById('btn-toggle-perf').textContent = settings.highPerf ? 'High' : 'Balanced';
    document.getElementById('btn-toggle-juice').textContent = settings.juiceEffects ? 'ON' : 'OFF';
    document.getElementById('btn-toggle-callouts').textContent = settings.gameplayCallouts ? 'ON' : 'OFF';
    document.getElementById('slider-music-vol').value = settings.musicVol;
    document.getElementById('slider-sfx-vol').value = settings.sfxVol;
    document.getElementById('settings-account-avatar').textContent = p.avatar;
    document.getElementById('settings-account-name').textContent = p.name;
  }

  let selectedWorldMapId = null;

  function renderCompletedWorlds() {
    const p = getProfile();
    const completedWorlds = WORLDS.filter(world =>
      world.levels.every(level => p.clearedLevels.includes(level.id))
    );
    const currentWorld = getCurrentRegularWorld(p);
    const previousWorlds = completedWorlds.filter(world => world.id !== currentWorld.id);
    const selectedWorld = previousWorlds.find(world => world.id === selectedWorldMapId)
      || previousWorlds[0]
      || currentWorld;
    const tabs = document.getElementById('completed-world-tabs');
    const availableWorlds = [...previousWorlds, currentWorld];

    tabs.innerHTML = availableWorlds.map(world => `
      <button class="world-map-tab ${world.id === selectedWorld.id ? 'active' : ''}"
        type="button" data-world-map="${world.id}" aria-pressed="${world.id === selectedWorld.id}">
        <span>${world.icon}</span>
        <span>${world.id === currentWorld.id ? 'Current · ' : 'Replay · '}${world.name}</span>
      </button>
    `).join('');
    tabs.querySelectorAll('[data-world-map]').forEach(button => {
      button.addEventListener('click', () => {
        Sound.click();
        if (button.dataset.worldMap === currentWorld.id) {
          showScreen('screen-home');
          return;
        }
        selectedWorldMapId = button.dataset.worldMap;
        renderCompletedWorlds();
      });
    });
    renderWorlds('worlds-list', [selectedWorld]);
  }

  function renderHome() {
    const p = getProfile();
    syncCurrencyBalances(p);
    const currentWorld = getCurrentRegularWorld(p);
    document.getElementById('home-map-current-world').textContent = `Continue exploring ${currentWorld.name}`;
    updateDailyChallengeSidebar();
    renderWorlds('home-worlds-list', [currentWorld]);
  }

  function renderWorlds(containerId = 'worlds-list', worldsToRender = WORLDS) {
    const p = getProfile();
    syncCurrencyBalances(p);
    const container = document.getElementById(containerId);
    if (!container) return;
    const isStaticMap = containerId === 'home-worlds-list' || containerId === 'worlds-list';
    const columns = window.innerWidth <= 480 ? 3 : window.innerWidth <= 860 ? 4 : 5;
    const next = getNextPlayableLevel(p);
    const currentWorld = getCurrentRegularWorld(p);
    container.innerHTML = '';
    if (worldsToRender.length === 0) return;

    worldsToRender.forEach(world => {
      const card = document.createElement('section');
      const worldEntries = REGULAR_LEVELS
        .map((entry, index) => ({ ...entry, index }))
        .filter(entry => entry.world.id === world.id);
      const clearedCount = worldEntries.filter(entry => p.clearedLevels.includes(entry.level.id)).length;
      const isWorldUnlocked = worldEntries.some(entry => isRegularLevelUnlocked(entry.index, p));
      const isCurrentWorld = currentWorld.id === world.id;
      card.className = `world-card ${isWorldUnlocked ? '' : 'is-world-locked'} ${isCurrentWorld ? 'is-current-world' : ''}`.trim();
      if (isStaticMap) card.classList.add('has-static-adventure-map');
      else card.setAttribute('data-map-parallax', 'true');
      card.style.setProperty('--world-from', world.bgGradient[0]);
      card.style.setProperty('--world-to', world.bgGradient[1]);
      card.style.setProperty('--world-art', `url("${world.backgroundImage}")`);
      const mapNodes = [];
      const mapLandmarks = (world.mapLandmarks || [world.mapScenery, world.icon, '✨', '🌟'])
        .map((landmark, index) => `<span class="map-landmark map-landmark-${index}">${landmark}</span>`)
        .join('');

      worldEntries.forEach(({ level, index }) => {
        const isCleared = p.clearedLevels.includes(level.id);
        const isUnlocked = isRegularLevelUnlocked(index, p);
        const isCurrent = next.level.id === level.id && next.world.id === world.id && !isCleared;
        const levelTone = ['mint', 'sky', 'orange', 'violet'][(level.mapNumber - 1) % 4];
        const levelStars = Number.isSafeInteger(p.levelStars && p.levelStars[level.id])
          ? Math.min(5, Math.max(0, p.levelStars[level.id]))
          : 0;
        mapNodes.push({
          id: level.id,
          isCleared,
          isUnlocked,
          isCurrent,
          tone: levelTone,
          isBonus: false,
          wrapClass: '',
          html: `
            <button class="level-node level-tone-${levelTone} ${isCleared ? 'is-cleared' : ''} ${isCurrent ? 'is-current' : ''} ${!isUnlocked ? 'is-locked' : ''}"
              data-launch-world="${world.id}" data-launch-level="${level.id}"
              aria-current="${isCurrent ? 'step' : 'false'}"
              aria-label="Level ${level.mapNumber}${isCleared ? `, cleared with ${levelStars} stars` : isCurrent ? ', current level' : isUnlocked ? ', unlocked' : ', locked'}"
              ${isUnlocked ? '' : 'disabled'}>
              <span class="level-node-number">${String(level.mapNumber).padStart(2, '0')}</span>
              ${levelStars > 0 ? `<span class="level-node-status">${levelStars}★</span>` : !isUnlocked ? '<span class="level-node-status">🔒</span>' : ''}
            </button>
          `
        });

        const bonus = BONUS_MAPS.find(candidate => candidate.level.mapNumber === level.mapNumber);
        if (bonus) {
          const isClearedBonus = p.clearedLevels.includes(bonus.level.id);
          const isUnlockedBonus = REGULAR_LEVELS
            .slice(0, level.mapNumber)
            .every(entry => p.clearedLevels.includes(entry.level.id));
          const isCurrentBonus = next.level.id === bonus.level.id && next.world.id === bonus.world.id && !isClearedBonus;
          const bonusStars = Number.isSafeInteger(p.levelStars && p.levelStars[bonus.level.id])
            ? Math.min(5, Math.max(0, p.levelStars[bonus.level.id]))
            : 0;
          mapNodes.push({
            id: bonus.level.id,
            isCleared: isClearedBonus,
            isUnlocked: isUnlockedBonus,
            isCurrent: isCurrentBonus,
            tone: 'violet',
            isBonus: true,
            wrapClass: 'bonus-node-wrap',
            html: `
              <span class="bonus-node-label">BONUS MAP</span>
              <button class="level-node level-tone-violet bonus-node ${isClearedBonus ? 'is-cleared' : ''} ${isCurrentBonus ? 'is-current' : ''} ${!isUnlockedBonus ? 'is-locked' : ''}"
                data-launch-world="${bonus.world.id}" data-launch-level="${bonus.level.id}"
                aria-current="${isCurrentBonus ? 'step' : 'false'}"
                aria-label="Bonus map after level ${level.mapNumber}${isClearedBonus ? `, cleared with ${bonusStars} stars` : isCurrentBonus ? ', current bonus map' : isUnlockedBonus ? ', unlocked' : ', locked'}"
                ${isUnlockedBonus ? '' : 'disabled'}>
                <span class="level-node-number">💎</span>
                ${bonusStars > 0 ? `<span class="level-node-status">${bonusStars}★</span>` : !isUnlockedBonus ? '<span class="level-node-status">🔒</span>' : ''}
              </button>
            `
          });
        }
      });

      const rows = Math.ceil(mapNodes.length / columns);
      const points = mapNodes.map((node, index) => {
        const row = Math.floor(index / columns);
        const offset = index % columns;
        const column = row % 2 === 0 ? offset : columns - 1 - offset;
        node.gridPlacement = `grid-column:${column + 1};grid-row:${row + 1};`;
        return { x: (column + 0.5) * 100, y: (row + 0.5) * 100 };
      });
      const buildSmoothSegment = index => {
        const start = points[index];
        const end = points[index + 1];
        const previous = points[Math.max(0, index - 1)];
        const nextPoint = points[Math.min(points.length - 1, index + 2)];
        const controlOne = {
          x: start.x + (end.x - previous.x) / 6,
          y: start.y + (end.y - previous.y) / 6
        };
        const controlTwo = {
          x: end.x - (nextPoint.x - start.x) / 6,
          y: end.y - (nextPoint.y - start.y) / 6
        };
        return `M ${start.x} ${start.y} C ${controlOne.x} ${controlOne.y}, ${controlTwo.x} ${controlTwo.y}, ${end.x} ${end.y}`;
      };
      const buildSmoothPath = () =>
        `M ${points[0].x} ${points[0].y} ` + points.slice(1).map((_, index) =>
          buildSmoothSegment(index).replace(/^M [^ ]+ [^ ]+ /, '')
        ).join(' ');
      const pathSegments = points.slice(1).map((point, index) => `
        <path class="level-path-segment ${mapNodes[index].isCleared || mapNodes[index].isCurrent ? 'is-lit' : ''}"
          d="${buildSmoothSegment(index)}"></path>
      `).join('');
      const diamondNote = isStaticMap
        ? ''
        : ' <span class="world-diamond-note">💎 A rare diamond fruit may appear in any map.</span>';
      const pathSvg = `
        <svg class="level-map-lines" viewBox="0 0 ${columns * 100} ${rows * 100}" preserveAspectRatio="none" aria-hidden="true">
          <path class="level-path-shadow" d="${buildSmoothPath()}"></path>
          <path class="level-path-base" d="${buildSmoothPath()}"></path>
          <path class="level-path-dash" d="${buildSmoothPath()}"></path>
          ${pathSegments}
        </svg>
      `;

      card.innerHTML = `
        <span class="world-scenery" aria-hidden="true">${world.mapScenery}</span>
        <div class="world-card-heading">
          <div class="world-card-title">
            <span class="world-card-icon">${world.icon}</span>
            <div>
              <h3 class="font-display">${world.name}</h3>
              <p>${world.desc}${diamondNote}</p>
            </div>
          </div>
          <span class="world-progress-badge ${isWorldUnlocked ? '' : 'is-world-locked-badge'}">
            ${isWorldUnlocked ? `${clearedCount} / ${world.levels.length} Cleared` : '🔒 Region Locked'}
          </span>
        </div>
        <div class="level-map-path" style="--map-rows:${rows};">
          <div class="map-landmarks" aria-hidden="true">${mapLandmarks}</div>
          ${pathSvg}
          ${mapNodes.map(node => `<div class="level-node-wrap ${node.wrapClass}" style="${node.gridPlacement}">${node.html}</div>`).join('')}
        </div>
      `;
      container.appendChild(card);
      if (!isStaticMap) {
        card.addEventListener('pointermove', event => {
          if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          const bounds = card.getBoundingClientRect();
          const horizontal = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
          const vertical = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
          card.style.setProperty('--map-shift-x', `${horizontal * 8}px`);
          card.style.setProperty('--map-shift-y', `${vertical * 6}px`);
          card.style.setProperty('--map-tilt-x', `${vertical * -1.2}deg`);
          card.style.setProperty('--map-tilt-y', `${horizontal * 1.2}deg`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.removeProperty('--map-shift-x');
          card.style.removeProperty('--map-shift-y');
          card.style.removeProperty('--map-tilt-x');
          card.style.removeProperty('--map-tilt-y');
        });
      }
    });

    container.querySelectorAll('[data-launch-level]').forEach(button => {
      button.addEventListener('click', () => {
        Sound.click();
        openLevelIntro(button.dataset.launchWorld, button.dataset.launchLevel);
      });
    });
    const currentWorldIndex = WORLDS.findIndex(world => world.id === currentWorld.id);
    if (containerId === 'home-worlds-list' && currentWorldIndex > 0
      && document.getElementById('screen-home').classList.contains('active')) {
      const currentCard = container.querySelector('.is-current-world');
      if (currentCard) requestAnimationFrame(() => currentCard.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }
  }

  let currentShopCat = 'Trails';
  let previewShopItem = null;

  function renderShop() {
    const p = getProfile();
    syncCurrencyBalances(p);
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
        const diamondPrice = POWERUP_DIAMOND_PRICE;
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:2rem;">${pw.icon}</span>
              <span class="shop-owned-count">Owned: ${qty}</span>
            </div>
            <div class="font-display" style="font-size:1.15rem;">${pw.name}</div>
            <p style="margin:0;font-size:0.85rem;color:#94a3b8;flex:1;">${pw.desc}</p>
            <div class="shop-payment-actions">
              <button class="btn-arcade btn-glass" data-buy-pw="${pw.id}" data-powerup-payment="coins">Buy · ${getShopPrice(pw.price)} 🪙</button>
              <button class="btn-arcade btn-gold" data-buy-pw="${pw.id}" data-powerup-payment="diamonds">Buy · ${diamondPrice} 💎</button>
            </div>
          `;
        grid.appendChild(card);
      });
      grid.querySelectorAll('[data-buy-pw]').forEach(b => {
        b.addEventListener('click', () => {
          const pw = POWERUPS.find(x => x.id === b.dataset.buyPw);
          const price = getShopPrice(pw.price);
          const diamondPrice = POWERUP_DIAMOND_PRICE;
          const payment = b.dataset.powerupPayment;
          const purchased = payment === 'diamonds'
            ? purchaseShopItem(p, 0, diamondPrice, pw.name)
            : purchaseShopItem(p, price, 0, pw.name);
          if (!purchased) {
            showToast(payment === 'diamonds' ? 'Not enough diamonds for this power-up.' : 'Not enough coins for this power-up.');
            return;
          }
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
      const diamondPrice = getDiamondShopPrice(item.price);
      const priceLabel = item.price === 0
        ? 'Free'
        : `${getShopPrice(item.price)} 🪙 or ${diamondPrice} 💎`;
      const purchaseControls = equipped
        ? '<button class="btn-arcade btn-glass" disabled>✓ Active</button>'
        : owned
          ? `<button class="btn-arcade btn-emerald" data-shop-action="${item.id}" data-shop-payment="equip">Equip</button>`
          : item.price === 0
            ? `<button class="btn-arcade btn-emerald" data-shop-action="${item.id}" data-shop-payment="free">Claim free</button>`
            : `<div class="shop-payment-actions">
                <button class="btn-arcade btn-glass" data-shop-action="${item.id}" data-shop-payment="coins">${getShopPrice(item.price)} 🪙</button>
                <button class="btn-arcade btn-gold" data-shop-action="${item.id}" data-shop-payment="diamonds">${diamondPrice} 💎</button>
              </div>`;
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.style.cursor = 'pointer';
      if (previewShopItem && previewShopItem.id === item.id) card.style.borderColor = '#fbbf24';
      card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="width:48px;height:48px;border-radius:14px;background:${item.preview}25;border:2px solid ${item.preview};display:flex;align-items:center;justify-content:center;font-size:1.6rem;">${item.icon}</div>
            <span class="shop-item-status ${equipped ? 'is-equipped' : owned ? 'is-owned' : ''}">
              ${equipped ? 'Equipped' : owned ? 'Owned' : priceLabel}
            </span>
          </div>
          <div class="font-display" style="font-size:1.15rem;">${item.name}</div>
          <p style="margin:0;font-size:0.84rem;color:#94a3b8;flex:1;">${item.desc}</p>
          ${purchaseControls}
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
        handleShopItemAction(item, btn.dataset.shopPayment);
      });
    });

    updateShopPreview(previewShopItem, false);
  }

  function handleShopItemAction(item, payment = 'coins') {
    const p = getProfile();
    if (p.ownedShop.includes(item.id)) {
      p.equipped[item.cat] = item.id;
      if (item.cat === 'Avatars') p.avatar = item.icon;
      saveState();
      Sound.click();
      showToast(`Equipped ${item.name}!`);
      renderShop();
    } else {
      const diamondPrice = getDiamondShopPrice(item.price);
      const purchased = item.price === 0 && payment === 'free'
        ? true
        : payment === 'diamonds'
          ? purchaseShopItem(p, 0, diamondPrice, item.name)
          : purchaseShopItem(p, getShopPrice(item.price), 0, item.name);
      if (!purchased) {
        showToast(payment === 'diamonds'
          ? 'Not enough diamonds for this item.'
          : 'Need more coins! Play levels to earn.');
        return;
      }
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
    syncCurrencyBalances(p);
    document.querySelectorAll('.nav-fruitdex-count').forEach(el => { el.textContent = `${p.discovered.length} / ${FRUITS.length}`; });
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

  function renderComboStatistics(profile) {
    const statGrid = document.getElementById('combo-stat-cards');
    const milestoneGrid = document.getElementById('combo-milestone-grid');
    const record = document.getElementById('combo-best-record');
    if (!statGrid || !milestoneGrid || !record) return;

    record.textContent = `x${profile.highestCombo}`;
    statGrid.innerHTML = [
      { label: 'SLICES IN COMBOS', value: profile.totalComboHits, icon: '⚡', tone: 'gold' },
      { label: 'SUCCESSFUL CHAINS', value: profile.comboSequences, icon: '🔗', tone: 'cyan' },
      { label: 'HIGHEST COMBO', value: `x${profile.highestCombo}`, icon: '🏆', tone: 'purple' }
    ].map(stat => `
      <article class="combo-stat-card tone-${stat.tone}">
        <span class="combo-stat-icon">${stat.icon}</span>
        <div><span class="combo-stat-label">${stat.label}</span><strong>${stat.value.toLocaleString()}</strong></div>
      </article>
    `).join('');

    const milestones = Array.from(new Set([
      ...COMBO_MILESTONES,
      ...Object.keys(profile.comboMilestones).map(Number)
    ])).sort((left, right) => left - right);
    milestoneGrid.innerHTML = milestones.map(milestone => {
      const achieved = profile.comboMilestones[milestone] || 0;
      return `
        <article class="combo-milestone-card ${achieved > 0 ? 'is-achieved' : ''}">
          <div class="combo-milestone-top">
            <span class="combo-milestone-badge">x${milestone}</span>
            <strong>${achieved.toLocaleString()} <small>chains</small></strong>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderAchievements(containerId = 'achievements-grid') {
    const p = getProfile();
    syncCurrencyBalances(p);
    if (containerId === 'achievements-grid') renderComboStatistics(p);
    const statsMap = getAchievementStats(p);
    const grid = document.getElementById(containerId);
    grid.innerHTML = '';
    ACHIEVEMENTS.forEach(a => {
      const val = statsMap[a.stat] || 0;
      const done = p.unlockedAchievements.includes(a.id);
      const pct = Math.min(100, (val / a.target) * 100);
      const card = document.createElement('div');
      card.className = `menu-card achievement-card ${done ? 'is-unlocked' : 'is-locked'}`;
      card.style.borderColor = done ? '#fbbf24' : 'rgba(148,163,184,0.18)';
      card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="achievement-icon">${a.icon}</span>
              <div>
                <div class="font-display" style="font-size:1.1rem;">${a.title}</div>
                <div style="font-size:0.82rem;color:#94a3b8;">${a.desc}</div>
              </div>
            </div>
            <span style="font-size:0.8rem;font-weight:800;color:${done ? '#34d399' : '#fbbf24'};">${done ? '✅ Unlocked' : 'Milestone'}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <div style="font-size:0.75rem;color:#94a3b8;text-align:right;">${Math.min(val, a.target)} / ${a.target}</div>
        `;
      grid.appendChild(card);
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function renderAccountDashboards() {
    const p = getProfile();
    syncCurrencyBalances(p);
    document.getElementById('profile-current-avatar').textContent = p.avatar;
    document.getElementById('profile-name-input').value = p.name;
    document.getElementById('profile-level-display').textContent = p.level;
    document.getElementById('settings-account-avatar').textContent = p.avatar;
    document.getElementById('settings-account-name').textContent = p.name;
    document.getElementById('profile-wallet-balance').textContent = p.coins.toLocaleString();
    document.getElementById('profile-wallet-diamond-balance').textContent = p.diamonds.toLocaleString();
    document.getElementById('profile-wallet-earned').textContent = p.totalCoinsEarned.toLocaleString();
    document.getElementById('profile-wallet-spent').textContent = p.totalCoinsSpent.toLocaleString();
    document.getElementById('profile-wallet-exchanged').textContent = p.totalCoinsExchanged.toLocaleString();
    document.getElementById('profile-wallet-topped-up').textContent = p.totalCoinsToppedUp.toLocaleString();
    document.getElementById('profile-diamonds-earned').textContent = p.totalDiamondsEarned.toLocaleString();
    document.getElementById('profile-diamonds-spent').textContent = p.totalDiamondsSpent.toLocaleString();
    document.getElementById('profile-diamonds-topped-up').textContent = p.totalDiamondsToppedUp.toLocaleString();
    document.getElementById('profile-wallet-count').textContent = p.walletTransactions.length.toLocaleString();

    const list = document.getElementById('profile-switcher-list');
    list.innerHTML = appState.profiles.map(pr => `
        <button class="nav-pill ${pr.id === p.id ? 'active' : ''}" data-switch-prof="${escapeHtml(pr.id)}">
          <span>${escapeHtml(pr.avatar)}</span><span>${escapeHtml(pr.name)}</span>
        </button>
      `).join('');
    list.querySelectorAll('[data-switch-prof]').forEach(b => {
      b.addEventListener('click', () => {
        appState.activeProfileId = b.dataset.switchProf;
        saveState();
        Sound.click();
        renderAccountDashboards();
        renderHome();
      });
    });

    const diamondPackGrid = document.getElementById('profile-diamond-packs');
    diamondPackGrid.innerHTML = DEMO_DIAMOND_PACKS.map(pack => `
      <article class="wallet-diamond-pack">
        <span class="wallet-diamond-pack-icon">${pack.icon}</span>
        <span class="wallet-diamond-pack-name">${escapeHtml(pack.name)}</span>
        <strong>+${pack.diamonds.toLocaleString()} 💎</strong>
        <span class="wallet-diamond-pack-price">${escapeHtml(pack.demoPrice)}</span>
        <button class="btn-arcade btn-gold" data-demo-diamond-pack="${escapeHtml(pack.id)}">Select bundle</button>
      </article>
    `).join('');
    diamondPackGrid.querySelectorAll('[data-demo-diamond-pack]').forEach(button => {
      button.addEventListener('click', () => {
        const pack = DEMO_DIAMOND_PACKS.find(item => item.id === button.dataset.demoDiamondPack);
        if (!pack) {
          showToast('That diamond bundle is unavailable.');
          return;
        }
        pendingDiamondPackId = pack.id;
        document.getElementById('diamond-purchase-description').textContent =
          `Add ${pack.diamonds.toLocaleString()} diamonds for ${pack.demoPrice}.`;
        Sound.click();
        openModal('modal-diamond-purchase');
      });
    });

    const exchangeGrid = document.getElementById('profile-wallet-exchanges');
    exchangeGrid.innerHTML = DIAMOND_COIN_EXCHANGE_PACKS.map(pack => {
      return `
        <article class="wallet-exchange-pack">
          <span class="wallet-exchange-icon">${pack.icon}</span>
          <span class="wallet-exchange-name">${escapeHtml(pack.name)}</span>
          <strong>${pack.coins.toLocaleString()} 🪙</strong>
          <span class="wallet-exchange-cost">Costs ${pack.diamonds} 💎</span>
          <button class="btn-arcade btn-emerald" data-diamond-exchange="${escapeHtml(pack.id)}">Exchange</button>
        </article>
      `;
    }).join('');
    exchangeGrid.querySelectorAll('[data-diamond-exchange]').forEach(button => {
      button.addEventListener('click', () => {
        const pack = DIAMOND_COIN_EXCHANGE_PACKS.find(item => item.id === button.dataset.diamondExchange);
        if (!pack || !exchangeDiamondsForCoins(p, pack.id)) {
          showToast('Not enough diamonds for this exchange.');
          return;
        }
        saveState();
        Sound.golden();
        showToast(`Exchanged ${pack.diamonds} diamonds for ${pack.coins.toLocaleString()} coins.`);
        renderAccountDashboards();
        renderHome();
      });
    });

    const transactions = p.walletTransactions.slice(0, 8);
    const transactionList = document.getElementById('profile-wallet-transactions');
    transactionList.innerHTML = transactions.length ? transactions.map(transaction => {
      const timestamp = Date.parse(transaction.occurredAt);
      const date = Number.isFinite(timestamp) ? new Date(timestamp).toLocaleString() : 'Date unavailable';
      const amount = Number.isSafeInteger(transaction.amount) ? transaction.amount : 0;
      const direction = amount > 0 ? 'credit' : 'debit';
      const currencyIcon = transaction.currency === 'diamond' ? '💎' : '🪙';
      const formattedAmount = `${amount > 0 ? '+' : ''}${amount.toLocaleString()} ${currencyIcon}`;

      return `
        <div class="wallet-transaction">
          <div class="wallet-transaction-copy">
            <span class="wallet-transaction-title">${escapeHtml(transaction.description || 'Wallet activity')}</span>
            <span class="wallet-transaction-date">${escapeHtml(date)}</span>
          </div>
          <span class="wallet-transaction-amount ${direction}">${formattedAmount}</span>
        </div>
      `;
    }).join('') : '<div class="wallet-empty-state">Your wallet activity will appear here after you earn or spend game coins.</div>';

    const stats = [
      ['PLAYER ID', p.id, '#cbd5e1'],
      ['CURRENT LEVEL', p.level, '#38bdf8'],
      ['CURRENT RATING', `${p.rating.toLocaleString()} / 1000`, '#fbbf24'],
      ['TOTAL SCORE', p.totalScore.toLocaleString(), '#a78bfa'],
      ['MATCHES PLAYED', p.gamesPlayed.toLocaleString(), '#38bdf8'],
      ['BEST SCORE', p.bestScore.toLocaleString(), '#fbbf24'],
      ['BEST MATCH RATING', `${p.bestRating.toLocaleString()} / 1000`, '#34d399'],
      ['FRUITS SLICED', p.totalSliced.toLocaleString(), '#fb7185']
    ];
    document.getElementById('profile-stats-grid').innerHTML = stats.map(([label, value, color]) => `
      <div class="menu-card" style="padding:12px;text-align:center;">
        <div style="font-size:0.68rem;color:#94a3b8;letter-spacing:0.04em;">${label}</div>
        <div class="font-display" style="font-size:1.15rem;color:${color};overflow-wrap:anywhere;">${escapeHtml(value)}</div>
      </div>
    `).join('');
    document.getElementById('profile-rating-current').textContent = `${p.rating.toLocaleString()} / 1000`;
    const ratingHistory = document.getElementById('profile-rating-history');
    ratingHistory.innerHTML = p.ratingHistory.length
      ? p.ratingHistory.slice(0, 8).map((entry, index) => `
        <article class="rating-history-entry">
          <div class="rating-history-label"><span>Match ${p.ratingMatches - index} · ${escapeHtml(entry.mode || 'game')}</span><strong>${entry.matchRating.toLocaleString()}</strong></div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, entry.matchRating / 10)}%;"></div></div>
          <small>${entry.delta >= 0 ? '+' : ''}${Number.isSafeInteger(entry.delta) ? entry.delta : 0} overall rating</small>
        </article>
      `).join('')
      : '<p class="rating-history-empty">Complete a match to earn your first performance rating.</p>';
  }

  /* ============================================================
     8. PROCEDURAL FRUIT & SPECIAL ARTWORK RENDERER (CANVAS 2D)
     ============================================================ */
  function drawFruitArtwork(ctx, fruit, r, halfSide = 0) {
    ctx.save();
    const grapeBerries = [
      [-0.32, -0.48, 0.39], [0.17, -0.55, 0.39],
      [-0.53, -0.08, 0.38], [-0.08, -0.12, 0.4], [0.4, -0.12, 0.37],
      [-0.32, 0.34, 0.38], [0.13, 0.33, 0.39], [-0.1, 0.72, 0.32]
    ];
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
    } else if (fruit.id === 'peach') {
      ctx.moveTo(0, r * 0.9);
      ctx.bezierCurveTo(-r * 0.78, r * 0.88, -r * 1.02, r * 0.28, -r * 0.9, -r * 0.3);
      ctx.bezierCurveTo(-r * 0.77, -r * 0.83, -r * 0.27, -r * 0.98, 0, -r * 0.72);
      ctx.bezierCurveTo(r * 0.24, -r * 0.97, r * 0.78, -r * 0.83, r * 0.9, -r * 0.3);
      ctx.bezierCurveTo(r * 1.03, r * 0.28, r * 0.78, r * 0.88, 0, r * 0.9);
    } else if (fruit.id === 'grapes') {
      grapeBerries.forEach(([x, y, radius]) => {
        ctx.moveTo(x * r + radius * r, y * r);
        ctx.arc(x * r, y * r, radius * r, 0, Math.PI * 2);
      });
    } else if (fruit.id === 'mango') {
      ctx.ellipse(0, 0, r * 0.86, r * 1.08, 0.25, 0, Math.PI * 2);
    } else if (fruit.id === 'watermelon') {
      ctx.ellipse(0, 0, r * 1.06, r * 0.88, -0.08, 0, Math.PI * 2);
    } else if (fruit.id === 'pineapple') {
      ctx.ellipse(0, r * 0.06, r * 0.76, r * 1.02, 0, 0, Math.PI * 2);
    } else if (fruit.id === 'apple' || fruit.id === 'pomegranate') {
      ctx.moveTo(0, -r * 0.88);
      ctx.bezierCurveTo(r * 0.45, -r * 1.12, r * 1.04, -r * 0.58, r * 0.9, r * 0.2);
      ctx.bezierCurveTo(r * 0.78, r * 0.86, r * 0.26, r * 1.02, 0, r * 0.92);
      ctx.bezierCurveTo(-r * 0.26, r * 1.02, -r * 0.78, r * 0.86, -r * 0.9, r * 0.2);
      ctx.bezierCurveTo(-r * 1.04, -r * 0.58, -r * 0.45, -r * 1.12, 0, -r * 0.88);
    } else if (fruit.id === 'kiwi' || fruit.id === 'passionfruit') {
      ctx.ellipse(0, 0, r * 0.94, r * 0.82, -0.15, 0, Math.PI * 2);
    } else if (fruit.id === 'coconut') {
      ctx.ellipse(0, 0, r * 0.92, r * 1.06, 0.12, 0, Math.PI * 2);
    } else if (fruit.id === 'blueberry') {
      ctx.arc(0, 0, r * 0.91, 0, Math.PI * 2);
    } else {
      ctx.arc(0, 0, r, 0, Math.PI * 2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = Math.max(1, r * 0.035);
    ctx.stroke();

    // Rind / details
    if (fruit.id === 'watermelon') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.06, r * 0.88, -0.08, 0, Math.PI * 2);
      ctx.clip();
      for (let stripe = -3; stripe <= 3; stripe++) {
        const x = stripe * r * 0.31;
        const edge = Math.sqrt(Math.max(0, 1 - (x / (r * 1.06)) ** 2));
        if (edge < 0.08) continue;
        ctx.strokeStyle = stripe % 2 === 0 ? '#14532d' : '#166534';
        ctx.lineWidth = Math.max(2, r * 0.09);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, -r * 0.82 * edge);
        ctx.bezierCurveTo(x + r * 0.12, -r * 0.35, x - r * 0.12, r * 0.35, x, r * 0.82 * edge);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = '#0f5132';
      ctx.lineWidth = Math.max(2, r * 0.055);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.02, r * 0.84, -0.08, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(220,252,231,0.64)';
      ctx.lineWidth = Math.max(1, r * 0.025);
      ctx.beginPath();
      ctx.ellipse(-r * 0.015, -r * 0.01, r * 0.97, r * 0.79, -0.08, Math.PI * 1.12, Math.PI * 1.87);
      ctx.stroke();
    } else if (fruit.id === 'pineapple') {
      ctx.fillStyle = '#166534';
      for (let k = -3; k <= 3; k++) {
        const leafHeight = 1.1 + (3 - Math.abs(k)) * 0.12;
        ctx.beginPath();
        ctx.moveTo(k * r * 0.11, -r * 0.82);
        ctx.quadraticCurveTo(k * r * 0.2 - r * 0.15, -r * leafHeight, k * r * 0.2, -r * 1.5);
        ctx.quadraticCurveTo(k * r * 0.22 + r * 0.18, -r * 1.08, k * r * 0.1 + r * 0.08, -r * 0.74);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(187,247,208,0.55)';
      ctx.lineWidth = Math.max(1, r * 0.025);
      for (let k = -2; k <= 2; k++) {
        ctx.beginPath();
        ctx.moveTo(k * r * 0.1, -r * 0.88);
        ctx.quadraticCurveTo(k * r * 0.2, -r * 1.12, k * r * 0.2, -r * 1.42);
        ctx.stroke();
      }
      ctx.save();
      ctx.beginPath(); ctx.ellipse(0, r * 0.06, r * 0.76, r * 1.02, 0, 0, Math.PI * 2); ctx.clip();
      ctx.strokeStyle = 'rgba(120,53,15,0.48)';
      ctx.lineWidth = Math.max(1, r * 0.035);
      for (let k = -3; k <= 3; k++) {
        ctx.beginPath();
        ctx.moveTo(-r, k * r * 0.29);
        ctx.lineTo(r, k * r * 0.29 + r * 0.55);
        ctx.moveTo(-r, k * r * 0.29 + r * 0.55);
        ctx.lineTo(r, k * r * 0.29);
        ctx.stroke();
      }
      ctx.restore();
    } else if (fruit.id === 'strawberry') {
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.72, r * 0.45, r * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      for (let row = 0; row < 4; row++) {
        for (let column = -2; column <= 2; column++) {
          const sx = column * r * 0.23 + (row % 2) * r * 0.11;
          const sy = -r * 0.42 + row * r * 0.29;
          if (Math.abs(sx) < r * (0.83 - row * 0.08)) {
            ctx.beginPath(); ctx.ellipse(sx, sy, r * 0.035, r * 0.055, -0.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    } else if (fruit.id === 'peach') {
      ctx.strokeStyle = 'rgba(255,237,213,0.78)';
      ctx.lineWidth = Math.max(1, r * 0.035);
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.68);
      ctx.bezierCurveTo(-r * 0.1, -r * 0.14, -r * 0.08, r * 0.43, 0, r * 0.82);
      ctx.stroke();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(r * 0.36, -r * 0.84, r * 0.29, r * 0.12, -0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (fruit.id === 'grapes') {
      ctx.strokeStyle = '#5b3b20';
      ctx.lineWidth = Math.max(1.5, r * 0.06);
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.83);
      ctx.quadraticCurveTo(r * 0.04, -r * 1.02, r * 0.21, -r * 1.08);
      ctx.stroke();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(-r * 0.08, -r * 0.93, r * 0.3, r * 0.13, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      grapeBerries.forEach(([x, y, radius]) => {
        ctx.beginPath();
        ctx.ellipse((x - radius * 0.28) * r, (y - radius * 0.34) * r, Math.max(1, r * 0.07), Math.max(1, r * 0.045), -0.55, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (fruit.id === 'orange') {
      ctx.fillStyle = 'rgba(255,245,210,0.56)';
      for (let i = 0; i < 28; i++) {
        const angle = i * 2.399;
        const distance = r * Math.sqrt((i + 0.5) / 28) * 0.83;
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * distance, Math.sin(angle) * distance, Math.max(0.7, r * 0.018), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (fruit.id === 'blueberry') {
      ctx.strokeStyle = '#dbeafe';
      ctx.lineWidth = Math.max(1, r * 0.055);
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * r * 0.12, -r * 0.83 + Math.sin(angle) * r * 0.12);
        ctx.lineTo(Math.cos(angle) * r * 0.28, -r * 0.83 + Math.sin(angle) * r * 0.28);
        ctx.stroke();
      }
      ctx.fillStyle = '#dbeafe';
      ctx.beginPath(); ctx.arc(0, -r * 0.83, r * 0.13, 0, Math.PI * 2); ctx.fill();
    } else if (fruit.id === 'dragonfruit') {
      ctx.fillStyle = '#16a34a';
      for (let i = 0; i < 7; i++) {
        const angle = (i * Math.PI * 2) / 7;
        ctx.save();
        ctx.translate(Math.cos(angle) * r * 0.78, Math.sin(angle) * r * 0.72);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.moveTo(-r * 0.08, 0);
        ctx.quadraticCurveTo(-r * 0.2, -r * 0.35, r * 0.05, -r * 0.4);
        ctx.quadraticCurveTo(r * 0.14, -r * 0.12, r * 0.08, 0);
        ctx.fill();
        ctx.restore();
      }
    } else if (fruit.id === 'coconut') {
      ctx.strokeStyle = 'rgba(255,230,190,0.32)';
      ctx.lineWidth = Math.max(1, r * 0.04);
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.75, r * 0.94, 0.12, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#1c1917';
      [-0.16, 0, 0.16].forEach(offset => {
        ctx.beginPath(); ctx.arc(offset * r, -r * 0.65, r * 0.045, 0, Math.PI * 2); ctx.fill();
      });
    } else if (fruit.id === 'banana') {
      ctx.strokeStyle = 'rgba(120,53,15,0.45)';
      ctx.lineWidth = Math.max(1, r * 0.045);
      ctx.beginPath();
      ctx.moveTo(-r * 0.68, -r * 0.26);
      ctx.quadraticCurveTo(0, r * 0.5, r * 0.72, -r * 0.28);
      ctx.stroke();
      ctx.fillStyle = '#78350f';
      [-0.9, 0.9].forEach(end => {
        ctx.beginPath(); ctx.arc(end * r, -r * (end < 0 ? 0.3 : 0.35), r * 0.055, 0, Math.PI * 2); ctx.fill();
      });
    } else if (fruit.id === 'starfruit') {
      ctx.strokeStyle = 'rgba(255,255,190,0.62)';
      ctx.lineWidth = Math.max(1, r * 0.055);
      for (let ridge = 0; ridge < 5; ridge++) {
        const angle = (ridge * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * r * 0.22, Math.sin(angle) * r * 0.22);
        ctx.lineTo(Math.cos(angle) * r * 0.94, Math.sin(angle) * r * 0.94);
        ctx.stroke();
      }
    } else if (fruit.id === 'apple' || fruit.id === 'mango' || fruit.id === 'pomegranate') {
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = Math.max(1.5, r * 0.075);
      ctx.beginPath(); ctx.moveTo(0, -r * 0.84); ctx.lineTo(r * 0.06, -r * 1.04); ctx.stroke();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(r * 0.29, -r * 0.94, r * 0.3, r * 0.13, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cross-section flesh when sliced into halves
    if (halfSide !== 0) {
      const flesh = ctx.createRadialGradient(-r * 0.03, -r * 0.12, r * 0.03, 0, 0, r * 0.85);
      flesh.addColorStop(0, lightenHex(fruit.flesh, 24));
      flesh.addColorStop(1, fruit.flesh);
      ctx.fillStyle = flesh;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.29, r * 0.79, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = Math.max(1, r * 0.035);
      ctx.stroke();
      if (['kiwi', 'dragonfruit', 'watermelon', 'passionfruit', 'pomegranate', 'orange'].includes(fruit.id)) {
        ctx.fillStyle = fruit.id === 'dragonfruit' || fruit.id === 'passionfruit' ? '#1f2937' : '#0f172a';
        const count = fruit.id === 'passionfruit' ? 18 : 10;
        for (let seed = 0; seed < count; seed++) {
          const angle = (seed / count) * Math.PI * 2;
          const sx = Math.cos(angle) * r * 0.2;
          const sy = Math.sin(angle) * r * 0.61;
          ctx.beginPath();
          ctx.ellipse(sx, sy, r * 0.025, r * 0.045, angle, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.save();
      ctx.shadowColor = fruit.juice;
      ctx.shadowBlur = r * 0.22;
      ctx.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx.lineWidth = Math.max(1.5, r * 0.055);
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.72);
      ctx.lineTo(0, r * 0.72);
      ctx.stroke();
      ctx.restore();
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
  let pendingLaunch = { mode: 'endless', world: WORLDS[0], level: null };
  let pendingDiamondPackId = null;

  function openLevelIntro(worldId, levelId) {
    const bonus = BONUS_MAPS.find(entry => entry.world.id === worldId);
    const world = WORLDS.find(w => w.id === worldId) || (bonus && bonus.world) || WORLDS[0];
    const level = world.levels.find(l => l.id === levelId) || world.levels[0];
    const activeScreen = document.querySelector('.screen.active');
    pendingLaunch = { mode: 'level', world, level, returnScreen: activeScreen ? activeScreen.id : 'screen-home' };

    const card = document.getElementById('intro-card');
    card.style.background = `linear-gradient(145deg, ${world.bgGradient[0]}ee, ${world.bgGradient[1]}ee)`;
    document.getElementById('screen-level-intro').style.background = `radial-gradient(circle at center, ${world.bgGradient[1]}, #070b16)`;

    document.getElementById('intro-world-name').textContent = `${world.icon} ${world.name}`;
    document.getElementById('intro-level-title').textContent = `${world.isBonusMap ? 'BONUS MAP' : `LEVEL ${level.mapNumber}`} — ${level.title.toUpperCase()}`;
    document.getElementById('intro-target').textContent = level.target;

    showScreen('screen-level-intro');
  }

  // Gameplay State
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  let animId = null;
  let game = null;

  function recordComboHit(profile, previousCount, currentCount) {
    if (currentCount < 2) return;
    profile.totalComboHits += 1;
    profile.highestCombo = Math.max(profile.highestCombo, currentCount);
    const milestones = COMBO_MILESTONES.slice();
    for (let milestone = 150; milestone <= currentCount; milestone += 50) milestones.push(milestone);
    milestones.forEach(milestone => {
      if (previousCount < milestone && currentCount >= milestone) {
        profile.comboMilestones[milestone] = (profile.comboMilestones[milestone] || 0) + 1;
      }
    });
    saveState();
  }

  function completeComboSequence() {
    if (!game || game.comboCount < 2) return;
    const profile = getProfile();
    profile.comboSequences += 1;
    game.comboSequences += 1;
    game.comboCount = 0;
    game.comboTimer = 0;
    saveState();
  }

  function startMatch(mode, world = WORLDS[0], level = null) {
    Sound.ensureCtx();
    Sound.startMusic('game');
    showScreen('screen-game');

    const p = getProfile();
    const dailyChallenge = mode === 'daily' ? getDailyChallengeForDate() : null;
    game = {
      mode, // 'endless' | 'level' | 'daily'
      world,
      level,
      dailyChallenge,
      dailyDate: mode === 'daily' ? new Date().toISOString().slice(0, 10) : null,
      bonusRewardAvailable: Boolean(world && world.isBonusMap && !p.clearedLevels.includes(level && level.id)),
      diamondsSpawned: 0,
      diamondsCollected: 0,
      score: 0,
      bestScore: mode === 'endless' ? p.endlessBestScore : p.bestScore,
      lives: 3,
      maxLives: 3,
      paused: false,
      pausedForRotation: false,
      ended: false,
      timeRemaining: dailyChallenge ? dailyChallenge.timeLimit : (level && level.timeLimit ? level.timeLimit : 0),
      hasTimer: mode === 'daily' || Boolean(level && level.timeLimit > 0),
      fruits: [],
      halves: [],
      particles: [],
      splatters: [],
      popups: [],
      rings: [],
      trail: [],
      pointerDown: false,
      lastPointer: null,
      comboCount: 0,
      comboTimer: 0,
      comboSequences: 0,
      highestCombo: 1,
      slicedCount: 0,
      missedFruits: 0,
      specialsSliced: 0,
      earnedStars: 0,
      xpEarned: 0,
      newlyDiscovered: [],
      dominoQueue: [],
      nextLevel: null,
      won: false,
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
    syncGameOrientation();
    requestGameplayViewport();
    renderPowerupDock();
    updateGameHud();

    if (animId) cancelAnimationFrame(animId);
    animId = requestAnimationFrame(gameLoop);
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', () => {
    if (document.getElementById('screen-game').classList.contains('active')) resizeCanvas();
    syncGameOrientation();
  });
  window.addEventListener('orientationchange', syncGameOrientation);
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (document.getElementById('screen-game').classList.contains('active')) resizeCanvas();
    }).observe(document.getElementById('screen-game'));
  }

  function getGameViewport() {
    const rect = canvas.getBoundingClientRect();
    return { width: rect.width || window.innerWidth, height: rect.height || window.innerHeight };
  }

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
    const viewport = getGameViewport();
    const W = viewport.width;
    const H = viewport.height;
    game.waveNumber++;
    const poolIds = game.world ? game.world.fruits : FRUITS.map(f => f.id);
    const waveCount = Math.min(6, 2 + Math.floor(Math.random() * 3) + Math.floor(game.waveNumber / 6));
    const pattern = game.waveNumber % 4; // 0: arc, 1: cross, 2: fountain, 3: cascade

    for (let i = 0; i < waveCount; i++) {
      const isBomb = game.waveNumber > 2 && Math.random() < (game.mode === 'level' && game.level.num === 1 ? 0.08 : 0.14);
      let specialType = null;
      if (!isBomb && game.specialCooldown <= 0 && i === 0) {
        const specials = ['golden', 'fire', 'ice', 'rainbow', 'magic', 'world', 'nova'];
        specialType = specials[Math.floor(Math.random() * specials.length)];
        game.specialCooldown = 5.5 + Math.random() * 4;
      }
      const isDiamond = !isBomb && !specialType && shouldSpawnDiamondFruit(
        game.diamondsSpawned,
        Boolean(game.world && game.world.isBonusMap)
      );
      if (isDiamond) game.diamondsSpawned++;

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
        isDiamond,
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

  function addBladeTrailPoint(pos) {
    game.trail.push({ x: pos.x, y: pos.y, life: 1 });
    if (game.trail.length > 26) game.trail.shift();
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (!game || game.paused || game.ended) return;
    Sound.ensureCtx();
    game.pointerDown = true;
    const pos = getPointerPos(e);
    game.lastPointer = pos;
    addBladeTrailPoint(pos);
    game.swipesTotal++;
    checkSliceSegment(pos, pos);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!game || game.paused || game.ended) return;
    const pos = getPointerPos(e);
    if (!game.pointerDown) {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        addBladeTrailPoint(pos);
        checkSliceSegment(game.lastPointer || pos, pos);
        game.lastPointer = pos;
      }
      return;
    }
    addBladeTrailPoint(pos);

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

  canvas.addEventListener('pointerleave', () => {
    if (game && !game.pointerDown) game.lastPointer = null;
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
    for (const item of game.fruits) {
      if (item.sliced) continue;
      if (distPointToSegment(item.x, item.y, a.x, a.y, b.x, b.y) <= item.r + 8) {
        sliceEntity(item, a, b);
      }
    }
  }

  function sliceEntity(item, a, b, allowDomino = true, allowSpecialBlast = true) {
    item.sliced = true;

    if (item.isBomb) {
      Sound.bomb();
      game.lives = Math.max(0, game.lives - 1);
      completeComboSequence();
      game.comboCount = 0;
      game.shake = 18;
      game.screenFlash = { color: '#ef4444', alpha: 0.55 };
      spawnBurst(item.x, item.y, '#ef4444', 28);
      spawnFloatingText(item.x, item.y, '💥 BOOM! -1 LIFE', '#fca5a5', 22);
      updateGameHud();
      if (game.lives <= 0) finishMatch(false);
      return;
    }

    if (item.isDiamond) {
      const p = getProfile();
      const points = game.powers.doubleScore > 0 ? 100 : 50;
      const isBonusMap = Boolean(game.world && game.world.isBonusMap);
      const diamondReward = getDiamondFruitReward(isBonusMap);
      game.diamondsCollected += diamondReward;
      game.slicedCount++;
      game.specialsSliced++;
      p.totalSliced++;
      p.specialsSliced++;
      game.score += points;
      game.xpEarned += 5;
      const previousComboCount = game.comboCount;
      game.comboCount++;
      game.comboTimer = 0.7;
      game.highestCombo = Math.max(game.highestCombo, game.comboCount);
      recordComboHit(p, previousComboCount, game.comboCount);
      game.bestScore = Math.max(game.bestScore, game.score);
      applyDiamondTransaction(p, diamondReward, `Diamond fruit sliced in ${game.world.name}`, new Date(), 'drop');
      unlockAchievements(p);
      saveState();
      Sound.golden();
      spawnBurst(item.x, item.y, '#c084fc', 24);
      game.rings.push({ x: item.x, y: item.y, r: 12, maxR: item.r * 3, color: '#c084fc', alpha: 0.95 });
      spawnFloatingText(item.x, item.y, `💎 +${diamondReward}`, '#e9d5ff', 22);
      spawnCenterCallout(isBonusMap ? `BONUS DIAMOND +${diamondReward}!` : 'RARE DIAMOND +1!', '#e9d5ff');
      updateGameHud();
      if (game.mode === 'level' && game.score >= game.level.target) finishMatch(true);
      return;
    }

    // Record fruit discovery silently (NO gameplay interruption!)
    const p = getProfile();
    const fid = item.fruit.id;
    game.slicedCount++;
    p.totalSliced++;
    p.fruitCounts[fid] = (p.fruitCounts[fid] || 0) + 1;
    if (!p.discovered.includes(fid) && !game.newlyDiscovered.includes(fid)) {
      game.newlyDiscovered.push(fid);
      p.discovered.push(fid);
    }
    if (item.specialType) {
      game.specialsSliced++;
      p.specialsSliced++;
    }
    unlockAchievements(p);
    saveState();

    // Combo logic
    const comboWin = game.powers.comboBoost > 0 ? 1.15 : 0.55;
    const previousComboCount = game.comboCount;
    game.comboCount++;
    game.comboTimer = comboWin;
    if (game.comboCount > game.highestCombo) game.highestCombo = game.comboCount;
    recordComboHit(p, previousComboCount, game.comboCount);

    let mult = game.powers.doubleScore > 0 ? 2 : 1;
    let comboMult = game.comboCount >= 5 ? 3 : game.comboCount >= 3 ? 2 : game.comboCount >= 2 ? 1.5 : 1;
    let pts = Math.round(item.fruit.points * mult * comboMult);

    // Special fruit powers
    if (item.specialType) {
      if (item.specialType !== 'nova' || allowSpecialBlast) triggerSpecialFruitPower(item);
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
    spawnJuiceSplat(item.x, item.y, item.fruit.juice, item.r);
    spawnBurst(item.x, item.y, item.fruit.juice, pCount);
    spawnBurst(item.x, item.y, '#fff7ed', Math.max(2, Math.ceil(pCount / 6)));
    ['#fb7185', '#fde047', '#22d3ee'].forEach(color => {
      spawnBurst(item.x, item.y, color, Math.max(2, Math.ceil(pCount / 3)));
    });
    if (p.equipped['Visual FX'] === 'vfx_shockwave' || item.specialType) {
      game.rings.push({ x: item.x, y: item.y, r: item.r * 0.5, maxR: item.r * 3.1, color: item.fruit.juice, alpha: 0.9 });
    }
    if (p.equipped.Particles === 'fx_blossom') {
      spawnBurst(item.x, item.y, '#f9a8d4', Math.ceil(pCount / 2));
    }
    if (p.equipped['Visual FX'] === 'vfx_prism') {
      game.rings.push({ x: item.x, y: item.y, r: item.r * 0.35, maxR: item.r * 3.5, color: '#22d3ee', alpha: 0.95 });
    }
    spawnFloatingText(item.x, item.y, `+${pts}`, item.specialType ? '#fde047' : '#ffffff', 18);

    updateGameHud();

    if (item.specialType === 'nova' && allowSpecialBlast && !game.ended) {
      triggerNovaBlast(item);
    }

    if (game.ended) return;

    // Check level target victory
    if (game.mode === 'level' && game.score >= game.level.target) {
      finishMatch(true);
    } else if (game.mode === 'daily' && game.score >= game.dailyChallenge.target) {
      finishMatch(true);
    } else if (allowDomino && item.specialType !== 'nova') {
      scheduleDominoChain(item, a, b);
    }
  }

  function triggerNovaBlast(source) {
    const blastRadius = source.r * NOVA_BLAST_RADIUS_MULTIPLIER;
    const targets = getAreaBlastTargets(game.fruits, source, blastRadius);

    game.rings.push({
      x: source.x,
      y: source.y,
      r: source.r,
      maxR: blastRadius,
      color: '#e879f9',
      alpha: 1
    });
    ['#e879f9', '#67e8f9', '#fde047'].forEach(color => {
      spawnBurst(source.x, source.y, color, 12);
    });
    spawnCenterCallout('💥 NOVA BLAST!', '#f0abfc');

    for (const fruit of targets) {
      if (game.ended) break;
      const halfWidth = Math.max(4, fruit.r * 0.18);
      sliceEntity(
        fruit,
        { x: fruit.x - halfWidth, y: fruit.y },
        { x: fruit.x + halfWidth, y: fruit.y },
        false,
        false
      );
    }
  }

  function scheduleDominoChain(source, a, b) {
    if (Math.random() >= DOMINO_CHAIN_CHANCE) return;
    const targets = getDominoChainTargets(game.fruits, source, source.r * 3.5 + 24, DOMINO_CHAIN_MAX_TARGETS);
    if (targets.length === 0) return;

    spawnCenterCallout('DOMINO!', '#67e8f9');
    targets.forEach((fruit, index) => {
      fruit.dominoQueued = true;
      game.dominoQueue.push({
        fruit,
        delay: DOMINO_CHAIN_STEP_DELAY * (index + 1),
        a: { x: a.x, y: a.y },
        b: { x: b.x, y: b.y }
      });
    });
  }

  function triggerSpecialFruitPower(item) {
    const t = item.specialType;
    if (t === 'golden') {
      Sound.golden();
      game.screenFlash = { color: '#fbbf24', alpha: 0.35 };
      spawnBurst(item.x, item.y, '#fbbf24', 32);
      spawnCenterCallout('GOLDEN BONUS! +30 PTS', '#fbbf24');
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
      if (roll === 0) { game.score += 75; spawnCenterCallout('🌈 RAINBOW: +75 PTS!', '#a3e635'); }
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
    } else if (t === 'nova') {
      Sound.rainbow();
      game.screenFlash = { color: '#e879f9', alpha: 0.34 };
    } else if (t === 'world') {
      Sound.golden();
      game.xpEarned += 25;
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

  function spawnJuiceSplat(x, y, color, size) {
    if (!appState.settings.juiceEffects) return;
    const duration = 2.8;
    game.splatters.push({
      x,
      y,
      rx: size * (0.42 + Math.random() * 0.16),
      ry: size * (0.24 + Math.random() * 0.12),
      rotation: Math.random() * Math.PI,
      color,
      life: duration,
      duration
    });

    const dropletCount = 5 + Math.floor(Math.random() * 4);
    for (let i = 0; i < dropletCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = size * (0.55 + Math.random() * 0.95);
      const duration = 2.4 + Math.random() * 0.8;
      game.splatters.push({
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance * 0.65,
        rx: 2 + Math.random() * 4,
        ry: 3 + Math.random() * 5,
        rotation: Math.random() * Math.PI,
        color,
        life: duration,
        duration
      });
    }
  }

  function spawnFloatingText(x, y, text, color, size = 18) {
    game.popups.push({ x, y, vy: -75, text, color, size, life: 1 });
  }

  function spawnCenterCallout(text, color) {
    if (!appState.settings.gameplayCallouts) return;
    const viewport = getGameViewport();
    game.popups.push({
      x: viewport.width / 2,
      y: viewport.height * 0.24,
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
    const viewport = getGameViewport();
    const W = viewport.width;
    const H = viewport.height;

    // Timers
    if (game.hasTimer) {
      game.timeRemaining -= rawDt;
      if (game.timeRemaining <= 0) {
        game.timeRemaining = 0;
        const target = game.mode === 'level' ? game.level.target : game.dailyChallenge.target;
        const won = game.mode === 'level' || game.mode === 'daily' ? game.score >= target : false;
        finishMatch(won);
        return;
      }
    }

    Object.keys(game.powers).forEach(k => {
      if (game.powers[k] > 0) game.powers[k] = Math.max(0, game.powers[k] - rawDt);
    });

    if (game.comboTimer > 0) {
      game.comboTimer -= rawDt;
      if (game.comboTimer <= 0) completeComboSequence();
    }

    for (let index = game.dominoQueue.length - 1; index >= 0; index--) {
      const domino = game.dominoQueue[index];
      domino.delay -= rawDt;
      if (domino.delay > 0) continue;

      game.dominoQueue.splice(index, 1);
      domino.fruit.dominoQueued = false;
      if (domino.fruit.sliced || domino.fruit.isBomb) continue;
      game.rings.push({
        x: domino.fruit.x,
        y: domino.fruit.y,
        r: 8,
        maxR: domino.fruit.r * 2.8,
        color: '#67e8f9',
        alpha: 0.9
      });
      sliceEntity(domino.fruit, domino.a, domino.b, false);
      if (game.ended) return;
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
        if (!f.isBomb) {
          game.missedFruits += 1;
          getProfile().totalMissedFruits += 1;
          saveState();
          if (!game.hasTimer && game.mode !== 'endless') {
            game.lives = Math.max(0, game.lives - 1);
            spawnFloatingText(Math.min(W - 60, Math.max(60, f.x)), H - 40, 'Missed!', '#fb7185', 16);
            updateGameHud();
            if (game.lives <= 0) { finishMatch(false); return; }
          }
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

    // Juice stains remain on the arena briefly, then fade away.
    for (let i = game.splatters.length - 1; i >= 0; i--) {
      game.splatters[i].life -= rawDt;
      if (game.splatters[i].life <= 0) game.splatters.splice(i, 1);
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
    const viewport = getGameViewport();
    const W = viewport.width;
    const H = viewport.height;
    const p = getProfile();

    ctx.save();
    if (game.shake > 0) {
      ctx.translate((Math.random() - 0.5) * game.shake, (Math.random() - 0.5) * game.shake);
    }

    // 1. Background (World-themed or Equipped Board)
    drawArenaBackground(W, H, now, p);

    // 1a. Temporary juice stains on the arena background
    game.splatters.forEach(splat => {
      ctx.save();
      ctx.translate(splat.x, splat.y);
      ctx.rotate(splat.rotation);
      ctx.globalAlpha = Math.max(0, splat.life / splat.duration) * 0.55;
      ctx.fillStyle = splat.color;
      ctx.shadowColor = splat.color;
      ctx.shadowBlur = 9;
      ctx.beginPath();
      ctx.ellipse(0, 0, splat.rx, splat.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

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
      if (f.fruit && f.fruit.id === 'watermelon') {
        const extent = f.r * 1.12;
        if (f.x < extent || f.x > W - extent || f.y < extent || f.y > H - extent) return;
      }
      ctx.save();
      ctx.translate(f.x, f.y);
      if (f.isDiamond) {
        ctx.rotate(f.rot);
        drawDiamondArtwork(ctx, f.r, now);
      } else if (f.isBomb) {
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
    if (bgChoice === 'bg_wood' || (bgChoice === 'bg_world' && game.mode === 'endless')) {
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
    if (bgChoice === 'bg_sakura') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#4c1d3d'); g.addColorStop(0.55, '#31204f'); g.addColorStop(1, '#101327');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(249,168,212,0.3)';
      game.bgStars.forEach(st => {
        ctx.beginPath(); ctx.arc(st.x * W, st.y * H, st.r * 1.8, 0, Math.PI * 2); ctx.fill();
      });
      return;
    }
    if (bgChoice === 'bg_aurora') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#071b36'); g.addColorStop(0.6, '#0f2940'); g.addColorStop(1, '#07111f');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = Math.max(28, W * 0.06);
      ['#34d399', '#22d3ee', '#a78bfa'].forEach((color, index) => {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(-W * 0.1, H * (0.18 + index * 0.1));
        ctx.bezierCurveTo(W * 0.25, H * (0.02 + index * 0.1), W * 0.62, H * (0.4 + index * 0.1), W * 1.1, H * (0.12 + index * 0.1));
        ctx.stroke();
      });
      ctx.restore();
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

  function drawDiamondArtwork(ctx, r, now) {
    ctx.save();
    ctx.shadowColor = '#c084fc';
    ctx.shadowBlur = 16 + Math.sin(now * 0.008) * 5;
    const gradient = ctx.createLinearGradient(-r, -r, r, r);
    gradient.addColorStop(0, '#f5d0fe');
    gradient.addColorStop(0.42, '#a78bfa');
    gradient.addColorStop(1, '#6d28d9');
    ctx.fillStyle = gradient;
    ctx.strokeStyle = '#f5d0fe';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, -r * 0.3);
    ctx.lineTo(-r * 0.48, -r * 0.86);
    ctx.lineTo(r * 0.48, -r * 0.86);
    ctx.lineTo(r * 0.8, -r * 0.3);
    ctx.lineTo(0, r * 0.94);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.moveTo(-r * 0.48, -r * 0.86);
    ctx.lineTo(0, -r * 0.28);
    ctx.lineTo(-r * 0.8, -r * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.32)';
    ctx.beginPath();
    ctx.moveTo(-r * 0.48, -r * 0.86);
    ctx.lineTo(r * 0.48, -r * 0.86);
    ctx.lineTo(0, -r * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(76,29,149,0.28)';
    ctx.beginPath();
    ctx.moveTo(r * 0.48, -r * 0.86);
    ctx.lineTo(r * 0.8, -r * 0.3);
    ctx.lineTo(0, r * 0.94);
    ctx.lineTo(0, -r * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.48)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, -r * 0.3);
    ctx.lineTo(0, -r * 0.28);
    ctx.lineTo(r * 0.8, -r * 0.3);
    ctx.moveTo(0, -r * 0.28);
    ctx.lineTo(0, r * 0.94);
    ctx.moveTo(-r * 0.48, -r * 0.86);
    ctx.lineTo(-r * 0.2, -r * 0.3);
    ctx.lineTo(0, -r * 0.28);
    ctx.moveTo(r * 0.48, -r * 0.86);
    ctx.lineTo(r * 0.2, -r * 0.3);
    ctx.lineTo(0, -r * 0.28);
    ctx.stroke();

    ctx.fillStyle = '#fff';
    ctx.globalAlpha = 0.72 + Math.sin(now * 0.014) * 0.2;
    ctx.beginPath();
    ctx.arc(r * 0.98, -r * 0.72, 2.5, 0, Math.PI * 2);
    ctx.arc(-r * 0.96, r * 0.45, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSpecialAura(ctx, type, r, now) {
    const colors = {
      golden: '#fbbf24', fire: '#f97316', ice: '#22d3ee',
      rainbow: `hsl(${(now * 0.25) % 360}, 90%, 60%)`,
      magic: '#c084fc', world: '#34d399', nova: '#e879f9'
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
    if (type === 'nova') {
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r + 13 + Math.cos(now * 0.008) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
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
      else if (trailId === 'trail_mint') ctx.strokeStyle = '#34d399';
      else if (trailId === 'trail_rainbow') ctx.strokeStyle = `hsl(${(i * 18 + now * 0.3) % 360}, 95%, 62%)`;
      else if (trailId === 'trail_solar') ctx.strokeStyle = '#fbbf24';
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
      game.mode === 'level' ? `${game.world.name} • ${game.world.isBonusMap ? 'Bonus Map' : `Lv ${game.level.mapNumber}`}` :
        game.mode === 'daily' ? 'DAILY BLITZ' : 'ENDLESS RUN';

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
      objText.textContent = `Daily Goal: ${game.score} / ${game.dailyChallenge.target}`;
      objBar.style.width = `${Math.min(100, (game.score / game.dailyChallenge.target) * 100)}%`;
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
    game.won = won;
    if (animId) cancelAnimationFrame(animId);
    completeComboSequence();

    const p = getProfile();
    p.gamesPlayed += 1;
    p.totalScore += game.score;
    if (game.highestCombo > p.highestCombo) p.highestCombo = game.highestCombo;

    const previousModeBest = game.mode === 'endless' ? p.endlessBestScore : p.bestScore;
    const isNewBest = game.score > previousModeBest;
    if (game.mode !== 'endless' && game.score > p.bestScore) p.bestScore = game.score;
    if (game.mode === 'endless') {
      p.endlessLastScore = game.score;
      if (isNewBest) p.endlessBestScore = game.score;
    }
    const fruitAttempts = game.slicedCount + game.missedFruits;
    const acc = fruitAttempts > 0
      ? Math.round((game.slicedCount / fruitAttempts) * 100)
      : 0;
    const matchRating = calculateMatchRating({
      score: game.score,
      target: game.mode === 'endless' ? 0 : game.mode === 'daily' ? game.dailyChallenge.target : game.level.target,
      accuracy: acc,
      highestCombo: game.highestCombo,
      comboSequences: game.comboSequences,
      slicedCount: game.slicedCount,
      missedFruits: game.missedFruits,
      specialsSliced: game.specialsSliced,
      won,
      mode: game.mode
    });
    const ratingBefore = p.rating;
    const ratedMatchesBefore = p.ratingMatches;
    p.rating = Math.round(((p.rating * ratedMatchesBefore) + matchRating) / (ratedMatchesBefore + 1));
    p.ratingMatches += 1;
    p.bestRating = Math.max(p.bestRating, matchRating);
    const ratingChange = p.rating - ratingBefore;
    p.ratingHistory.unshift({
      matchRating,
      rating: p.rating,
      delta: ratingChange,
      mode: game.mode,
      occurredAt: new Date().toISOString()
    });
    p.ratingHistory = p.ratingHistory.slice(0, 20);
    game.earnedStars = game.mode === 'level' && won
      ? calculateLevelStars({
        score: game.score,
        target: game.level.target,
        lives: game.lives,
        maxLives: game.maxLives,
        accuracy: acc,
        highestCombo: game.highestCombo
      })
      : 0;

    const discoveryXp = game.newlyDiscovered.length * 20;

    const coinReward = getRandomMatchCoinReward(
      Math.random,
      Boolean(game.bonusRewardAvailable && won)
    );
    let bonusXp = Math.floor(game.score / 25) + discoveryXp;
    let progressionUnlockMessage = '';

    if (game.mode === 'level' && won) {
      const nextBeforeWin = getNextPlayableLevel(p);
      if (!p.levelStars || typeof p.levelStars !== 'object' || Array.isArray(p.levelStars)) {
        p.levelStars = {};
      }
      const previousStars = Number.isSafeInteger(p.levelStars[game.level.id])
        ? Math.min(5, Math.max(0, p.levelStars[game.level.id]))
        : 0;
      p.levelStars[game.level.id] = Math.max(previousStars, game.earnedStars);
      const newlyCleared = !p.clearedLevels.includes(game.level.id);
      if (newlyCleared) {
        p.clearedLevels.push(game.level.id);
        bonusXp += game.level.rewardXp;
      } else {
        bonusXp += Math.floor(game.level.rewardXp * 0.4);
      }
      if (newlyCleared && nextBeforeWin.level.id === game.level.id) {
        const nextAfterWin = getNextPlayableLevel(p);
        if (nextAfterWin.level.id !== game.level.id) {
          if (nextAfterWin.world.isBonusMap) {
            progressionUnlockMessage = `Bonus map unlocked: ${nextAfterWin.level.title}!`;
          } else if (nextAfterWin.world.id !== game.world.id) {
            progressionUnlockMessage = `New region unlocked: ${nextAfterWin.world.name}!`;
          } else {
            progressionUnlockMessage = `Level ${nextAfterWin.level.mapNumber} unlocked!`;
          }
        }
      }
    } else if (game.mode === 'daily' && won) {
      if (p.dailyLastDate !== game.dailyDate) {
        p.dailyLastDate = game.dailyDate;
        bonusXp += game.dailyChallenge.rewardXp;
      }
    }

    if (game.mode === 'level' && won) {
      const allRegularLevelsCleared = REGULAR_LEVELS.every(({ level }) => p.clearedLevels.includes(level.id));
      const allBonusMapsCleared = BONUS_MAPS.every(({ level }) => p.clearedLevels.includes(level.id));
      game.nextLevel = allRegularLevelsCleared && allBonusMapsCleared ? null : getNextPlayableLevel(p);
    }

    const totalCoins = coinReward;
    const totalXp = game.xpEarned + bonusXp;
    applyWalletTransaction(p, totalCoins, game.bonusRewardAvailable && won
      ? 'First bonus map completion reward'
      : 'Random game completion reward');
    const leveledUp = addXpToProfile(p, totalXp);
    syncCurrencyBalances(p);

    unlockAchievements(p);

    saveState();
    if (progressionUnlockMessage) showToast(progressionUnlockMessage);

    // Render Game Over Parchment Screen
    if (won) { Sound.victory(); Sound.startMusic('victory'); }
    else { Sound.gameover(); Sound.startMusic('gameover'); }

    document.getElementById('go-outcome-badge').textContent = won ? '🏆 VICTORY!' : 'SESSION COMPLETE';
    document.getElementById('go-outcome-badge').style.background = won ? '#15803d' : '#92400e';
    document.getElementById('go-new-best').style.display = isNewBest ? 'inline-block' : 'none';
    document.getElementById('go-best').textContent = game.mode === 'endless' ? p.endlessBestScore : p.bestScore;
    document.getElementById('go-sliced').textContent = game.slicedCount;
    document.getElementById('go-discoveries').textContent = game.newlyDiscovered.length.toLocaleString();
    document.getElementById('go-combo').textContent = `x${game.highestCombo}`;
    document.getElementById('go-combos').textContent = game.comboSequences.toLocaleString();
    document.getElementById('go-accuracy').textContent = `${acc}%`;
    document.getElementById('go-missed').textContent = game.missedFruits.toLocaleString();
    document.getElementById('go-specials').textContent = game.specialsSliced.toLocaleString();
    document.getElementById('go-rating').textContent = matchRating.toLocaleString();
    document.getElementById('go-rating-total').textContent = p.rating.toLocaleString();
    document.getElementById('go-rating-best').textContent = p.bestRating.toLocaleString();
    document.getElementById('go-rating-change').textContent = ratedMatchesBefore === 0
      ? 'First match rated'
      : `${ratingChange >= 0 ? '+' : ''}${ratingChange} overall`;
    document.getElementById('go-xp').textContent = `+${totalXp}`;
    document.getElementById('go-coins').textContent = `+${totalCoins}`;
    document.getElementById('go-diamonds').textContent = `+${game.diamondsCollected}`;
    document.getElementById('go-star-result').style.display = game.mode === 'level' && won ? 'flex' : 'none';
    document.getElementById('go-stars').textContent = `${'★'.repeat(game.earnedStars)}${'☆'.repeat(5 - game.earnedStars)}`;
    document.getElementById('go-star-caption').textContent = `${game.earnedStars} / 5 stars`;
    document.getElementById('go-lives').textContent = game.lives;
    document.getElementById('btn-go-continue').textContent = game.nextLevel
      ? '➡️ NEXT LEVEL'
      : game.mode === 'endless'
        ? '↩️ ENDLESS DASHBOARD'
        : game.mode === 'daily'
          ? '📅 DAILY CHALLENGE'
          : '🗺️ CONTINUE ADVENTURE';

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

    showScreen('screen-gameover');
  }

  /* ============================================================
     14. EVENT LISTENERS & INITIALIZATION
     ============================================================ */
  const mobileMenuToggle = document.querySelector('.nav-menu-toggle');
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      Sound.click();
      const nav = document.querySelector('.top-nav');
      setMobileMenuOpen(!(nav && nav.classList.contains('mobile-menu-open')));
    });
  }
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => { Sound.click(); showScreen(`screen-${el.dataset.nav}`); });
  });
  document.addEventListener('pointerdown', event => {
    const nav = document.querySelector('.top-nav');
    if (nav && nav.classList.contains('mobile-menu-open') && !nav.contains(event.target)) setMobileMenuOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMobileMenuOpen(false);
  });
  document.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', () => { Sound.click(); closeModal(el.dataset.closeModal); });
  });

  document.querySelectorAll('.btn-arcade-endless').forEach(button => {
    button.addEventListener('click', () => {
      Sound.click();
      startMatch('endless', ENDLESS_ARENA, null);
    });
  });
  document.querySelectorAll('.btn-daily-challenge').forEach(button => {
    button.addEventListener('click', () => {
      const today = new Date().toISOString().slice(0, 10);
      if (getProfile().dailyLastDate === today) {
        updateDailyChallengeSidebar();
        showToast('Today’s Daily Blitz is already complete.');
        return;
      }
      Sound.click();
      startMatch('daily', WORLDS[2], null);
    });
  });
  document.getElementById('btn-confirm-diamond-purchase').addEventListener('click', () => {
    const packId = pendingDiamondPackId;
    pendingDiamondPackId = null;
    const pack = DEMO_DIAMOND_PACKS.find(item => item.id === packId);
    if (!pack || !purchaseDemoDiamondPack(getProfile(), pack.id)) {
      closeModal('modal-diamond-purchase');
      showToast('The diamond bundle could not be added.');
      return;
    }

    saveState();
    Sound.golden();
    closeModal('modal-diamond-purchase');
    renderAccountDashboards();
    renderHome();
    showToast(`Added ${pack.diamonds.toLocaleString()} diamonds. No payment was made.`);
  });

  document.getElementById('btn-intro-back').addEventListener('click', () => {
    Sound.click();
    showScreen(pendingLaunch.returnScreen || 'screen-home');
  });
  document.getElementById('btn-intro-start').addEventListener('click', () => {
    Sound.click();
    startMatch(pendingLaunch.mode, pendingLaunch.world, pendingLaunch.level);
  });

  // Pause / Resume / Quit
  function getMatchReturnScreen() {
    if (!game) return 'screen-home';
    if (game.mode === 'endless') return 'screen-endless';
    if (game.mode === 'daily') return 'screen-daily';
    return 'screen-home';
  }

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
    showScreen(getMatchReturnScreen());
  });

  // Game Over Buttons
  document.getElementById('btn-go-retry').addEventListener('click', () => {
    Sound.click();
    startMatch(game.mode, game.world, game.level);
  });
  document.getElementById('btn-go-continue').addEventListener('click', () => {
    Sound.click();
    if (game.mode === 'level' && game.won && game.nextLevel) {
      startMatch('level', game.nextLevel.world, game.nextLevel.level);
      return;
    }
    showScreen(getMatchReturnScreen());
  });
  document.getElementById('btn-go-fruitdex').addEventListener('click', () => { Sound.click(); showScreen('screen-fruitdex'); });
  document.getElementById('btn-go-quit').addEventListener('click', () => { Sound.click(); showScreen(getMatchReturnScreen()); });

  document.getElementById('btn-wallet-open-shop').addEventListener('click', () => {
    Sound.click();
    showScreen('screen-shop');
  });
  document.getElementById('btn-save-profile-name').addEventListener('click', () => {
    const val = document.getElementById('profile-name-input').value.trim();
    if (!val) {
      showToast('Explorer name cannot be empty.');
      return;
    }
    getProfile().name = val;
    saveState();
    Sound.click();
    renderAccountDashboards();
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
    renderAccountDashboards();
    renderHome();
  });

  document.getElementById('btn-toggle-music').addEventListener('click', (e) => {
    appState.settings.musicOn = !appState.settings.musicOn;
    saveState();
    renderSettingsDashboard();
  });
  document.getElementById('btn-toggle-sfx').addEventListener('click', (e) => {
    appState.settings.sfxOn = !appState.settings.sfxOn;
    saveState();
    renderSettingsDashboard();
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
    saveState();
    renderSettingsDashboard();
  });
  document.getElementById('btn-toggle-juice').addEventListener('click', () => {
    appState.settings.juiceEffects = !appState.settings.juiceEffects;
    saveState();
    renderSettingsDashboard();
  });
  document.getElementById('btn-toggle-callouts').addEventListener('click', () => {
    appState.settings.gameplayCallouts = !appState.settings.gameplayCallouts;
    saveState();
    renderSettingsDashboard();
  });

  // Keyboard shortcuts (Pause + Power-ups 1-6)
  window.addEventListener('keydown', (e) => {
    if (!document.getElementById('screen-game').classList.contains('active')) return;
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
    const idx = ['1', '2', '3', '4', '5', '6'].indexOf(e.key);
    if (idx !== -1) activatePowerupItem(POWERUPS[idx].id);
  });

  loadState();
  renderHome();
  window.setInterval(updateDailyChallengeSidebar, 1000);
})();
