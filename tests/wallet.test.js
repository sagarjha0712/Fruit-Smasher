const assert = require('node:assert/strict');
const test = require('node:test');
const {
  applyDiamondTransaction,
  applyWalletTransaction,
  BONUS_COIN_REWARD_MAX,
  BONUS_COIN_REWARD_MIN,
  BONUS_MAP_DIAMOND_FRUIT_REWARD,
  BONUS_MAP_DIAMOND_FRUIT_SPAWN_CHANCE,
  claimVirtualTopUp,
  DEMO_DIAMOND_PACKS,
  DIAMOND_COIN_EXCHANGE_PACKS,
  DIAMOND_FRUIT_SPAWN_CHANCE,
  exchangeDiamondsForCoins,
  getDiamondShopPrice,
  getDiamondFruitReward,
  getRandomMatchCoinReward,
  getShopPrice,
  MAX_DIAMOND_FRUITS_PER_GAME,
  MAX_BONUS_DIAMOND_FRUITS_PER_GAME,
  MATCH_COIN_REWARD_MAX,
  MATCH_COIN_REWARD_MIN,
  normalizeWallet,
  POWERUP_DIAMOND_PRICE,
  purchaseShopItem,
  purchaseDemoDiamondPack,
  shouldSpawnDiamondFruit,
  VIRTUAL_TOP_UP_PACKS,
} = require('../app/wallet.mjs');

test('finished games award a random small amount of coins, always below 50', () => {
  assert.equal(getRandomMatchCoinReward(() => 0), MATCH_COIN_REWARD_MIN);
  assert.equal(getRandomMatchCoinReward(() => 0.999999), MATCH_COIN_REWARD_MAX);
  assert.ok(MATCH_COIN_REWARD_MIN > 0);
  assert.ok(MATCH_COIN_REWARD_MAX < 50);
  assert.throws(() => getRandomMatchCoinReward(() => 1), RangeError);
});

test('a first-time bonus-map win has a larger, still bounded coin reward', () => {
  assert.equal(getRandomMatchCoinReward(() => 0, true), BONUS_COIN_REWARD_MIN);
  assert.equal(getRandomMatchCoinReward(() => 0.999999, true), BONUS_COIN_REWARD_MAX);
  assert.ok(BONUS_COIN_REWARD_MAX < 50);
});

test('bonus maps spawn more diamond fruit and reward more diamonds per fruit', () => {
  assert.equal(shouldSpawnDiamondFruit(0, false, () => 0), true);
  assert.equal(shouldSpawnDiamondFruit(0, false, () => DIAMOND_FRUIT_SPAWN_CHANCE), false);
  assert.equal(shouldSpawnDiamondFruit(1, true, () => BONUS_MAP_DIAMOND_FRUIT_SPAWN_CHANCE - 0.001), true);
  assert.equal(shouldSpawnDiamondFruit(1, true, () => BONUS_MAP_DIAMOND_FRUIT_SPAWN_CHANCE), false);
  assert.equal(shouldSpawnDiamondFruit(MAX_DIAMOND_FRUITS_PER_GAME, false, () => 0), false);
  assert.equal(shouldSpawnDiamondFruit(MAX_DIAMOND_FRUITS_PER_GAME, true, () => 0), true);
  assert.equal(shouldSpawnDiamondFruit(MAX_BONUS_DIAMOND_FRUITS_PER_GAME, true, () => 0), false);
  assert.equal(getDiamondFruitReward(false), 1);
  assert.equal(getDiamondFruitReward(true), BONUS_MAP_DIAMOND_FRUIT_REWARD);
  assert.throws(() => shouldSpawnDiamondFruit(-1, false, () => 0), RangeError);
});

test('shop diamond prices scale with item cost, reaching about 200 for premium items', () => {
  assert.equal(getShopPrice(0), 0);
  assert.equal(getShopPrice(180), 900);
  assert.equal(getShopPrice(60), 300);
  assert.equal(getDiamondShopPrice(0), 0);
  assert.equal(getDiamondShopPrice(100), 63);
  assert.equal(getDiamondShopPrice(180), 113);
  assert.equal(getDiamondShopPrice(200), 125);
  assert.equal(getDiamondShopPrice(250), 157);
  assert.equal(getDiamondShopPrice(320), 200);
  assert.equal(getDiamondShopPrice(330), 207);
  assert.equal(POWERUP_DIAMOND_PRICE, 3);
  assert.ok(DIAMOND_COIN_EXCHANGE_PACKS.every(pack => pack.diamonds > 0));
});

test('shop price scaling rejects invalid prices', () => {
  assert.throws(() => getShopPrice(-1), RangeError);
  assert.throws(() => getShopPrice(1.5), RangeError);
});

test('legacy profiles gain diamond tracking without losing coins', () => {
  const profile = { coins: 275 };

  assert.equal(normalizeWallet(profile), true);
  assert.equal(profile.coins, 275);
  assert.equal(profile.diamonds, 0);
  assert.equal(profile.totalCoinsEarned, 0);
  assert.equal(profile.totalCoinsSpent, 0);
  assert.equal(profile.totalCoinsExchanged, 0);
  assert.equal(profile.totalDiamondsEarned, 0);
  assert.equal(profile.totalDiamondsSpent, 0);
  assert.deepEqual(profile.walletTransactions, []);
  assert.equal(normalizeWallet(profile), false);
});

test('diamond fruit rewards update balance and appear in wallet history', () => {
  const profile = { coins: 0, diamonds: 0 };
  const occurredAt = new Date('2026-11-29T08:00:00.000Z');

  assert.equal(applyDiamondTransaction(profile, 1, 'Diamond fruit sliced', occurredAt), true);
  assert.equal(profile.diamonds, 1);
  assert.equal(profile.totalDiamondsEarned, 1);
  assert.equal(profile.walletTransactions[0].currency, 'diamond');
  assert.equal(profile.walletTransactions[0].amount, 1);
});

test('demo diamond bundles credit only virtual balance and record a no-payment top-up', () => {
  const profile = { coins: 25, diamonds: 3 };
  const pack = DEMO_DIAMOND_PACKS.find(item => item.diamonds === 250);
  const occurredAt = new Date('2026-11-29T08:00:00.000Z');

  assert.deepEqual(DEMO_DIAMOND_PACKS.map(item => item.diamonds), [100, 250, 500, 1000]);
  assert.ok(pack);
  assert.equal(purchaseDemoDiamondPack(profile, pack.id, occurredAt), true);
  assert.equal(profile.coins, 25);
  assert.equal(profile.diamonds, 253);
  assert.equal(profile.totalDiamondsToppedUp, 250);
  assert.equal(profile.walletTransactions[0].currency, 'diamond');
  assert.equal(profile.walletTransactions[0].type, 'top-up');
  assert.match(profile.walletTransactions[0].description, /no payment/);
  assert.equal(purchaseDemoDiamondPack(profile, 'missing-pack', occurredAt), false);
  assert.equal(profile.diamonds, 253);
  assert.equal(profile.walletTransactions.length, 1);
});

test('coin exchanges deduct diamonds and record both sides of the exchange', () => {
  const profile = { coins: 100, diamonds: 10 };
  const occurredAt = new Date('2026-11-29T08:00:00.000Z');

  assert.equal(exchangeDiamondsForCoins(profile, 'exchange_medium', occurredAt), true);
  assert.equal(profile.coins, 700);
  assert.equal(profile.diamonds, 0);
  assert.equal(profile.totalCoinsExchanged, 600);
  assert.equal(profile.totalDiamondsSpent, 10);
  assert.equal(profile.walletTransactions[0].currency, 'coin');
  assert.equal(profile.walletTransactions[0].type, 'exchange');
  assert.equal(profile.walletTransactions[1].currency, 'diamond');
  assert.equal(profile.walletTransactions[1].type, 'exchange');
});

test('an unaffordable diamond exchange leaves both balances unchanged', () => {
  const profile = { coins: 100, diamonds: 2 };

  assert.equal(exchangeDiamondsForCoins(profile, 'exchange_medium'), false);
  assert.equal(profile.coins, 100);
  assert.equal(profile.diamonds, 2);
  assert.equal(profile.walletTransactions.length, 0);
});

test('shop purchases can charge both currencies atomically when requested', () => {
  const profile = { coins: 800, diamonds: 20 };

  assert.equal(purchaseShopItem(profile, 700, 10, 'Premium Trail'), true);
  assert.equal(profile.coins, 100);
  assert.equal(profile.diamonds, 10);
  assert.equal(profile.totalCoinsSpent, 700);
  assert.equal(profile.totalDiamondsSpent, 10);
  assert.equal(profile.walletTransactions.length, 2);
});

test('diamond-only shop purchases debit only the diamond balance', () => {
  const profile = { coins: 1000, diamonds: 1000 };

  assert.equal(purchaseShopItem(profile, 0, 25, 'Diamond-only item'), true);
  assert.equal(profile.coins, 1000);
  assert.equal(profile.diamonds, 975);
  assert.equal(profile.walletTransactions[0].currency, 'diamond');
  assert.equal(profile.walletTransactions[0].amount, -25);
});

test('an unaffordable diamond-only purchase leaves the wallet unchanged', () => {
  const profile = { coins: 1000, diamonds: 4 };

  assert.equal(purchaseShopItem(profile, 0, 5, 'Diamond-only item'), false);
  assert.equal(profile.coins, 1000);
  assert.equal(profile.diamonds, 4);
  assert.equal(profile.walletTransactions.length, 0);
});

test('an unaffordable dual-currency purchase charges neither balance', () => {
  const profile = { coins: 800, diamonds: 499 };

  assert.equal(purchaseShopItem(profile, 700, 500, 'Premium Trail'), false);
  assert.equal(profile.coins, 800);
  assert.equal(profile.diamonds, 499);
  assert.equal(profile.walletTransactions.length, 0);
});

test('coin credits and shop purchases update balance and activity history', () => {
  const profile = { coins: 250 };
  const occurredAt = new Date('2026-11-29T08:00:00.000Z');
  normalizeWallet(profile);

  assert.equal(applyWalletTransaction(profile, 40, 'Game completion reward', occurredAt), true);
  assert.equal(applyWalletTransaction(profile, -75, 'Shop: Trail', occurredAt), true);
  assert.equal(profile.coins, 215);
  assert.equal(profile.totalCoinsEarned, 40);
  assert.equal(profile.totalCoinsSpent, 75);
  assert.equal(profile.walletTransactions[0].description, 'Shop: Trail');
  assert.equal(profile.walletTransactions[1].amount, 40);
});

test('wallet rejects an unaffordable coin purchase without changing its balance', () => {
  const profile = { coins: 10 };
  normalizeWallet(profile);

  assert.equal(applyWalletTransaction(profile, -11, 'Shop: Item'), false);
  assert.equal(profile.coins, 10);
  assert.equal(profile.walletTransactions.length, 0);
});

test('wallet history is capped to the most recent 25 entries', () => {
  const profile = { coins: 0 };
  normalizeWallet(profile);

  for (let amount = 1; amount <= 30; amount += 1) {
    applyWalletTransaction(profile, amount, `Reward ${amount}`);
  }

  assert.equal(profile.walletTransactions.length, 25);
  assert.equal(profile.walletTransactions[0].description, 'Reward 30');
  assert.equal(profile.walletTransactions.at(-1).description, 'Reward 6');
});

test('virtual starter top-up credits once per profile and tracks the source separately', () => {
  const profile = { coins: 25 };
  const pack = VIRTUAL_TOP_UP_PACKS[0];
  const occurredAt = new Date('2026-11-29T08:00:00.000Z');

  assert.equal(claimVirtualTopUp(profile, pack.id, occurredAt), true);
  assert.equal(profile.coins, 25 + pack.coins);
  assert.equal(profile.totalCoinsToppedUp, pack.coins);
  assert.equal(profile.walletClaimedPacks.includes(pack.id), true);
  assert.equal(profile.walletTransactions[0].type, 'top-up');
  assert.equal(claimVirtualTopUp(profile, pack.id, occurredAt), false);
  assert.equal(profile.coins, 25 + pack.coins);
  assert.equal(profile.walletTransactions.length, 1);
});

test('existing top-up history prevents a duplicate virtual starter grant', () => {
  const profile = { coins: 300, totalCoinsToppedUp: 250 };

  assert.equal(claimVirtualTopUp(profile, VIRTUAL_TOP_UP_PACKS[0].id), false);
  assert.equal(profile.coins, 300);
  assert.equal(profile.walletTransactions.length, 0);
});
