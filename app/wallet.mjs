export const MATCH_COIN_REWARD_MIN = 5;
export const MATCH_COIN_REWARD_MAX = 25;
export const BONUS_COIN_REWARD_MIN = 30;
export const BONUS_COIN_REWARD_MAX = 45;
export const DIAMOND_FRUIT_SPAWN_CHANCE = 0.02;
export const BONUS_MAP_DIAMOND_FRUIT_SPAWN_CHANCE = 0.25;
export const MAX_DIAMOND_FRUITS_PER_GAME = 2;
export const MAX_BONUS_DIAMOND_FRUITS_PER_GAME = 4;
export const BONUS_MAP_DIAMOND_FRUIT_REWARD = 2;
export const SHOP_PRICE_MULTIPLIER = 5;
export const SHOP_COIN_PRICE_PER_DIAMOND = 8;
export const POWERUP_DIAMOND_PRICE = 3;
export const WALLET_HISTORY_LIMIT = 25;

export const DIAMOND_COIN_EXCHANGE_PACKS = [
  { id: 'exchange_small', name: 'Small Coin Exchange', coins: 150, diamonds: 3, icon: '🪙' },
  { id: 'exchange_medium', name: 'Explorer Coin Exchange', coins: 600, diamonds: 10, icon: '🎁' },
  { id: 'exchange_large', name: 'Orchard Coin Exchange', coins: 1750, diamonds: 25, icon: '💎' },
];

export const DEMO_DIAMOND_PACKS = [
  { id: 'demo_diamonds_100', name: 'Pocket Gem Pouch', diamonds: 100, demoPrice: '$0.99', icon: '💎' },
  { id: 'demo_diamonds_250', name: 'Explorer Gem Chest', diamonds: 250, demoPrice: '$1.99', icon: '🪙' },
  { id: 'demo_diamonds_500', name: 'Royal Gem Vault', diamonds: 500, demoPrice: '$3.99', icon: '👑' },
  { id: 'demo_diamonds_1000', name: 'Mythic Gem Treasury', diamonds: 1000, demoPrice: '$6.99', icon: '✨' },
];

export const VIRTUAL_TOP_UP_PACKS = [
  { id: 'demo_starter_top_up', name: 'Demo Starter Top-Up', coins: 250, icon: '🎁' },
];

export function getShopPrice(basePrice) {
  if (!Number.isSafeInteger(basePrice) || basePrice < 0) {
    throw new RangeError('Shop prices must be non-negative safe integers.');
  }

  const price = basePrice * SHOP_PRICE_MULTIPLIER;
  if (!Number.isSafeInteger(price)) {
    throw new RangeError('Shop price would exceed the safe integer limit.');
  }

  return price;
}

export function getDiamondShopPrice(basePrice) {
  const coinPrice = getShopPrice(basePrice);
  return coinPrice === 0 ? 0 : Math.max(1, Math.ceil(coinPrice / SHOP_COIN_PRICE_PER_DIAMOND));
}

function getRandomRoll(random) {
  const roll = random();
  if (!Number.isFinite(roll) || roll < 0 || roll >= 1) {
    throw new RangeError('Random source must return a number from 0 inclusive to 1 exclusive.');
  }
  return roll;
}

function validateOccurredAt(occurredAt) {
  if (!(occurredAt instanceof Date) || !Number.isFinite(occurredAt.getTime())) {
    throw new TypeError('Wallet transaction time must be a valid Date.');
  }
}

export function getRandomMatchCoinReward(random = Math.random, isBonusMapCompletion = false) {
  const min = isBonusMapCompletion ? BONUS_COIN_REWARD_MIN : MATCH_COIN_REWARD_MIN;
  const max = isBonusMapCompletion ? BONUS_COIN_REWARD_MAX : MATCH_COIN_REWARD_MAX;
  const range = max - min + 1;
  return min + Math.floor(getRandomRoll(random) * range);
}

export function shouldSpawnDiamondFruit(spawnedCount, isBonusMap, random = Math.random) {
  if (!Number.isSafeInteger(spawnedCount) || spawnedCount < 0) {
    throw new RangeError('Spawned diamond count must be a non-negative safe integer.');
  }
  const maxSpawned = isBonusMap ? MAX_BONUS_DIAMOND_FRUITS_PER_GAME : MAX_DIAMOND_FRUITS_PER_GAME;
  if (spawnedCount >= maxSpawned) return false;

  const chance = isBonusMap ? BONUS_MAP_DIAMOND_FRUIT_SPAWN_CHANCE : DIAMOND_FRUIT_SPAWN_CHANCE;
  return getRandomRoll(random) < chance;
}

export function getDiamondFruitReward(isBonusMap) {
  return isBonusMap ? BONUS_MAP_DIAMOND_FRUIT_REWARD : 1;
}

export function normalizeWallet(profile) {
  let changed = false;
  const defaults = {
    diamonds: 0,
    totalCoinsEarned: 0,
    totalCoinsSpent: 0,
    totalCoinsToppedUp: 0,
    totalCoinsExchanged: 0,
    totalDiamondsEarned: 0,
    totalDiamondsSpent: 0,
    totalDiamondsToppedUp: 0,
  };

  if (!Array.isArray(profile.walletTransactions)) {
    profile.walletTransactions = [];
    changed = true;
  }
  for (const [field, initialValue] of Object.entries(defaults)) {
    if (!Number.isSafeInteger(profile[field]) || profile[field] < 0) {
      profile[field] = initialValue;
      changed = true;
    }
  }
  if (!Array.isArray(profile.walletClaimedPacks)) {
    profile.walletClaimedPacks = [];
    changed = true;
  }

  return changed;
}

function recordWalletTransaction(profile, amount, description, occurredAt, type, currency) {
  if (!Number.isSafeInteger(amount) || amount === 0) {
    throw new RangeError('Wallet transactions must use a non-zero safe integer amount.');
  }
  if (currency !== 'coin' && currency !== 'diamond') {
    throw new TypeError('Wallet transaction currency must be coin or diamond.');
  }
  validateOccurredAt(occurredAt);

  normalizeWallet(profile);
  const balanceField = currency === 'diamond' ? 'diamonds' : 'coins';
  const currentBalance = profile[balanceField];
  if (!Number.isSafeInteger(currentBalance) || currentBalance < 0) {
    throw new TypeError(`${currency} balance must be a non-negative safe integer.`);
  }
  if (!Number.isSafeInteger(currentBalance + amount)) {
    throw new RangeError('Wallet transaction would exceed the safe balance limit.');
  }
  if (currentBalance + amount < 0) return false;

  let totalField = null;
  if (currency === 'diamond') {
    totalField = amount > 0
      ? type === 'top-up' ? 'totalDiamondsToppedUp' : 'totalDiamondsEarned'
      : 'totalDiamondsSpent';
  } else if (amount > 0) {
    totalField = type === 'exchange'
      ? 'totalCoinsExchanged'
      : type === 'top-up'
        ? 'totalCoinsToppedUp'
        : 'totalCoinsEarned';
  } else {
    totalField = 'totalCoinsSpent';
  }

  const totalAmount = Math.abs(amount);
  if (!Number.isSafeInteger(profile[totalField] + totalAmount)) {
    throw new RangeError('Wallet transaction total would exceed the safe integer limit.');
  }

  profile[balanceField] += amount;
  profile[totalField] += totalAmount;
  profile.walletTransactions.unshift({
    id: `${occurredAt.getTime()}_${Math.random().toString(36).slice(2, 8)}`,
    amount,
    currency,
    type,
    description,
    occurredAt: occurredAt.toISOString(),
  });
  profile.walletTransactions = profile.walletTransactions.slice(0, WALLET_HISTORY_LIMIT);

  return true;
}

export function applyWalletTransaction(profile, amount, description, occurredAt = new Date(), type = amount < 0 ? 'purchase' : 'reward') {
  return recordWalletTransaction(profile, amount, description, occurredAt, type, 'coin');
}

export function applyDiamondTransaction(profile, amount, description, occurredAt = new Date(), type = amount < 0 ? 'spend' : 'drop') {
  return recordWalletTransaction(profile, amount, description, occurredAt, type, 'diamond');
}

export function exchangeDiamondsForCoins(profile, packId, occurredAt = new Date()) {
  const pack = DIAMOND_COIN_EXCHANGE_PACKS.find(item => item.id === packId);
  if (!pack) return false;

  normalizeWallet(profile);
  if (!Number.isSafeInteger(profile.coins) || profile.coins < 0) {
    throw new TypeError('Coin balance must be a non-negative safe integer.');
  }
  if (profile.diamonds < pack.diamonds) return false;
  if (!Number.isSafeInteger(profile.coins + pack.coins)) {
    throw new RangeError('Coin exchange would exceed the safe balance limit.');
  }
  if (!Number.isSafeInteger(profile.totalCoinsExchanged + pack.coins)) {
    throw new RangeError('Coin exchange total would exceed the safe integer limit.');
  }
  if (!Number.isSafeInteger(profile.totalDiamondsSpent + pack.diamonds)) {
    throw new RangeError('Diamond exchange total would exceed the safe integer limit.');
  }

  validateOccurredAt(occurredAt);
  if (!applyDiamondTransaction(profile, -pack.diamonds, `Coin exchange: ${pack.coins} coins`, occurredAt, 'exchange')) {
    return false;
  }
  applyWalletTransaction(profile, pack.coins, `Diamond exchange: ${pack.diamonds} diamonds`, occurredAt, 'exchange');
  return true;
}

export function claimVirtualTopUp(profile, packId, occurredAt = new Date()) {
  const pack = VIRTUAL_TOP_UP_PACKS.find(item => item.id === packId);
  if (!pack) return false;

  normalizeWallet(profile);
  if (profile.walletClaimedPacks.includes(packId) || profile.totalCoinsToppedUp > 0) return false;
  const claimed = recordWalletTransaction(
    profile,
    pack.coins,
    `${pack.name} (virtual demo)`,
    occurredAt,
    'top-up',
    'coin'
  );
  if (claimed) profile.walletClaimedPacks.push(packId);
  return claimed;
}

export function purchaseDemoDiamondPack(profile, packId, occurredAt = new Date()) {
  const pack = DEMO_DIAMOND_PACKS.find(item => item.id === packId);
  if (!pack) return false;

  return applyDiamondTransaction(
    profile,
    pack.diamonds,
    `Demo diamond top-up: ${pack.name} (${pack.demoPrice}; no payment)`,
    occurredAt,
    'top-up'
  );
}

export function purchaseShopItem(profile, coinPrice, diamondPrice, itemName, occurredAt = new Date()) {
  if (!Number.isSafeInteger(coinPrice) || coinPrice < 0 || !Number.isSafeInteger(diamondPrice) || diamondPrice < 0) {
    throw new RangeError('Shop currency prices must be non-negative safe integers.');
  }
  if (coinPrice === 0 && diamondPrice === 0) {
    throw new RangeError('Shop items must cost coins or diamonds.');
  }
  normalizeWallet(profile);
  if (!Number.isSafeInteger(profile.coins) || profile.coins < 0) {
    throw new TypeError('Coin balance must be a non-negative safe integer.');
  }
  if (!Number.isSafeInteger(profile.diamonds) || profile.diamonds < 0) {
    throw new TypeError('Diamond balance must be a non-negative safe integer.');
  }
  if (profile.coins < coinPrice || profile.diamonds < diamondPrice) return false;
  if (!Number.isSafeInteger(profile.totalCoinsSpent + coinPrice)) {
    throw new RangeError('Coin shop total would exceed the safe integer limit.');
  }
  if (!Number.isSafeInteger(profile.totalDiamondsSpent + diamondPrice)) {
    throw new RangeError('Diamond shop total would exceed the safe integer limit.');
  }
  validateOccurredAt(occurredAt);

  if (coinPrice > 0) {
    applyWalletTransaction(profile, -coinPrice, `Shop: ${itemName}`, occurredAt, 'purchase');
  }
  if (diamondPrice > 0) {
    applyDiamondTransaction(profile, -diamondPrice, `Shop: ${itemName}`, occurredAt, 'purchase');
  }
  return true;
}
