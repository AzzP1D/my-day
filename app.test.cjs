const test = require('node:test');
const assert = require('node:assert/strict');

const app = require('./app.js');
const storeProducts = require('./shop-products.js');

test('energy estimate follows table 5-15 and changes the growth allowance at age 14', () => {
  const profile = { age: 13, height: 160, weight: 50, sex: 'female', activity: 'low' };
  assert.equal(app.estimateEnergy(profile).toFixed(2), '2222.91');
  assert.equal(app.estimateEnergy({ ...profile, age: 14 }).toFixed(2), '2190.66');
  assert.equal(app.estimateEnergy({ age: 14, height: 168, weight: 55, sex: 'male', activity: 'active' }).toFixed(2), '2935.51');
});

test('unsupported age, missing measurements and unknown categories give no estimate', () => {
  const profile = { age: 13, height: 160, weight: 50, sex: 'female', activity: 'low' };
  assert.equal(app.estimateEnergy({ ...profile, age: 19 }), null);
  assert.equal(app.estimateEnergy({ ...profile, weight: 0 }), null);
  assert.equal(app.estimateEnergy({ ...profile, activity: '' }), null);
});

test('out-of-range measurements are rejected and decimal measurements work', () => {
  const profile = { age: 14, height: 157.5, weight: 52.3, sex: 'female', activity: 'low' };
  assert.equal(app.estimateEnergy(profile).toFixed(2), '2192.61');
  for (const [field, value] of [
    ['weight', 5200000], ['weight', 250.01], ['weight', 14.99],
    ['height', 230.01], ['height', 89.99], ['height', 1.57], ['age', 14.5],
  ]) {
    assert.equal(app.estimateEnergy({ ...profile, [field]: value }), null, `${field}: ${value}`);
  }
  assert.ok(Number.isFinite(app.estimateEnergy({ ...profile, age: 9, height: 90, weight: 15 })));
  assert.ok(Number.isFinite(app.estimateEnergy({ ...profile, age: 18, height: 230, weight: 250 })));
});

test('half a serving and a whole serving add together; removing tea leaves the pasta', () => {
  const plate = app.createPlate();
  plate.setPortion('pasta', 0.5);
  plate.setPortion('tea', 1);
  assert.equal(plate.totalKcal(), 140.5);

  plate.remove('tea');
  assert.equal(plate.totalKcal(), 81.5);
  assert.equal(plate.entries()[0].grams, 55);
});

test('changing a portion replaces the previous selection', () => {
  const plate = app.createPlate();
  plate.setPortion('pasta', 0.5);
  plate.setPortion('pasta', 1);
  assert.equal(plate.entries().length, 1);
  assert.equal(plate.totalKcal(), 163);
});

test('all five full portions match the published breakfast total', () => {
  const plate = app.createPlate();
  for (const id of ['sausage', 'pasta', 'tea', 'vegetables', 'cookies']) {
    plate.setPortion(id, 1);
  }
  assert.equal(plate.totalKcal(), 556.3);
});

test('portions from breakfast, lunch and afternoon snack share the day total', () => {
  const plate = app.createPlate();
  plate.setPortion('pasta', 0.5);
  plate.setPortion('bifshteks', 1);
  plate.setPortion('bun', 0.5);
  assert.equal(plate.totalKcal(), 427.5);
  plate.remove('bifshteks');
  assert.equal(plate.totalKcal(), 176.9);
});

test('search finds one catalog card per dish and keeps distinct options from the source menus', () => {
  const hits = app.findDishes('  МАКАРОНЫ С СЫРОМ ');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].category, 'Гарниры, каши и крупы');
  assert.ok(hits[0].portions.some(option => option.grams === 110 && option.kcal === 163));
  const sausages = app.findDishes('колбасные');
  assert.equal(sausages.length, 1);
  assert.ok(sausages[0].portions.some(option => option.kcal === 202));
  assert.ok(sausages[0].portions.some(option => option.kcal === 207));
  assert.deepEqual(app.findDishes('несуществующее блюдо'), []);
  assert.deepEqual(app.findDishes(' '), []);
});

test('the same catalog dish can be assigned independently to breakfast and lunch', () => {
  const plate = app.createPlate({});
  const dish = app.findDishes('колбасные')[0];
  plate.addDish(dish, 0, 'breakfast', 0.5);
  plate.addDish(dish, 0, 'lunch', 1);
  assert.equal(plate.entries().length, 2);
  assert.equal(plate.totalKcal(), dish.portions[0].kcal * 1.5);
  plate.addDish(dish, 1, 'lunch', 1);
  assert.equal(plate.entries().length, 2);
  assert.equal(plate.totalKcal(), dish.portions[0].kcal * 0.5 + dish.portions[1].kcal);
});

test('school plate restores both meals, the selected serving variant and portion size after reload', () => {
  const storage = new Map();
  const view = { sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) } };
  const dish = app.findDishes('каша вязкая').find(dish => dish.name === 'Каша вязкая');
  const plate = app.createSchoolPlate(view);
  plate.addDish(dish, 0, 'breakfast', 0.5);
  plate.addDish(dish, 1, 'lunch', 0.5);
  plate.setPortion(`lunch:${dish.id}`, 1);

  const restored = app.createSchoolPlate(view);
  assert.deepEqual(restored.entries(), plate.entries());
  assert.equal(restored.portion(`breakfast:${dish.id}`), 0.5);
  assert.equal(restored.option(`lunch:${dish.id}`), 1);

  restored.remove(`breakfast:${dish.id}`);
  restored.remove(`lunch:${dish.id}`);
  assert.deepEqual(app.createSchoolPlate(view).entries(), []);
});

test('malformed or unavailable session storage leaves the school plate usable', () => {
  const dish = app.findDishes('каша вязкая')[0];
  for (const view of [
    { sessionStorage: { getItem: () => '{', setItem() { throw new Error('Storage full'); } } },
    { get sessionStorage() { throw new Error('Storage disabled'); } },
  ]) {
    const plate = app.createSchoolPlate(view);
    assert.deepEqual(plate.entries(), []);
    plate.addDish(dish, 0, 'breakfast', 1);
    assert.equal(plate.entries().length, 1);
  }
});

test('dish cards show available nutrients in grams and keep a recorded zero', () => {
  assert.deepEqual(app.formatDishMacros({ protein: 1.6, fat: 4.6, carbs: 9.4 }),
    ['Белки 1,6 г', 'Жиры 4,6 г', 'Углеводы 9,4 г']);
  assert.deepEqual(app.formatDishMacros({ protein: null, fat: 0 }), ['Жиры 0 г']);
  assert.deepEqual(app.formatDishMacros({ protein: null, fat: null, carbs: null }), []);
});

test('equal weights and calories get one source serving, and physically impossible servings are skipped', () => {
  const rye = app.findDishes('хлеб ржаной')[0].portions;
  assert.equal(rye.filter(({ grams, kcal }) => grams === 35 && kcal === 60.9).length, 1);
  assert.equal(rye.some(({ grams, kcal }) => grams === 40 && kcal === 104.5), false);
  assert.ok(rye.some(({ grams, kcal }) => grams === 40 && kcal === 69.6));
  const wheat = app.findDishes('хлеб пшеничный')[0].portions;
  assert.equal(wheat.find(({ grams, kcal }) => grams === 35 && kcal === 94.5).protein, 3.7);
  assert.equal(wheat.find(({ grams, kcal }) => grams === 30 && kcal === 81).protein, 3.2);
  const pear = app.findDishes('компот груш')[0].portions;
  assert.equal(pear.length, 1);
  assert.deepEqual(pear[0], { grams: 200, kcal: 88, protein: 0.2, fat: 0.2, carbs: 21.8 });
});

test('portions for a different menu day scale the nutrients and preserve unknown energy', () => {
  const plate = app.createPlate({ lunch: [
    { id: 'soup', grams: 200, kcal: 72, protein: 4, fat: 3, carbs: 12 },
    { id: 'addon', grams: 8, kcal: null, protein: null, fat: 2, carbs: null },
  ] });
  plate.setPortion('soup', 0.5);
  plate.setPortion('addon', 1);
  assert.deepEqual(plate.entries().map(({ grams, kcal, protein, fat, carbs }) =>
    [grams, kcal, protein, fat, carbs]), [[100, 36, 2, 1.5, 6], [8, null, null, 2, null]]);
  assert.equal(plate.totalKcal(), 36);
  assert.equal(plate.hasUnknownEnergy(), true);
  plate.remove('addon');
  assert.equal(plate.hasUnknownEnergy(), false);
});

test('daily summary compares actual portions with the energy estimate and separate macro ranges', () => {
  const rows = app.dailyNutrition([
    { kcal: 400, protein: 15, fat: 45, carbs: 20 },
    { kcal: 500, protein: 30, fat: 45, carbs: 50 },
  ], 2000);
  assert.deepEqual(rows.slice(0, 4).map(({ key, value, min, max, difference, state }) =>
    [key, value, min, max, difference, state]), [
    ['kcal', 900, 2000, 2000, 1100, 'below'],
    ['protein', 45, 50, 150, 5, 'below'],
    ['fat', 90, 56, 78, 12, 'above'],
    ['carbs', 70, 225, 325, 155, 'below'],
  ]);
});

test('daily summary distinguishes missing food values from zero and withholds a remaining estimate', () => {
  const [energy, protein, fat] = app.dailyNutrition([
    { kcal: 80, protein: 3, fat: 0, carbs: null },
    { kcal: null, protein: null, fat: 0, carbs: null },
  ], 2000);
  assert.equal(energy.value, 80);
  assert.equal(energy.state, 'partial');
  assert.equal(energy.difference, null);
  assert.equal(protein.state, 'partial');
  assert.equal(fat.value, 0);
  assert.equal(fat.state, 'below');
  const withoutProfile = app.dailyNutrition([], null)[0];
  assert.equal(withoutProfile.value, 0);
  assert.equal(withoutProfile.max, null);
  assert.equal(withoutProfile.state, 'unrated');
});

test('daily summary preserves a known crossing of the upper range even if some values are missing', () => {
  const rows = app.dailyNutrition([{ fat: 90 }, { fat: null }], 2000);
  const fat = rows.find(row => row.key === 'fat');
  assert.equal(fat.state, 'partial-above');
  assert.equal(fat.difference, 12);
  assert.equal(rows[0].value, null);
});

test('free sugar uses the WHO threshold and carries unknown sugar through the summary', () => {
  const row = (entries) => app.dailyNutrition(entries, 2000).find(item => item.key === 'freeSugar');
  assert.equal(row([{ freeSugar: 0 }]).max, 50);
  assert.equal(row([{ freeSugar: 50 }]).state, 'at-limit');
  assert.equal(row([{ freeSugar: 23 }, { freeSugar: null }]).state, 'partial');
  assert.equal(row([{ freeSugar: 50 }, { freeSugar: null }]).state, 'partial-at-limit');
  const above = row([{ freeSugar: 25 }, { freeSugar: 27 }, { freeSugar: null }]);
  assert.equal(above.state, 'partial-above');
  assert.equal(above.difference, 2);
  assert.equal(row([{ freeSugar: 24 }]).difference, 26);
});

test('recorded portions keep their size when the same product is changed in the plan', () => {
  const chocolate = storeProducts.find(product => product.id === 'chocolate');
  const plan = app.createStorePlan([chocolate]);
  plan.setServing('chocolate', 43);
  const eaten = plan.logEaten('chocolate');
  plan.setServing('chocolate', 86);
  plan.adjust('chocolate', 1);
  const larger = plan.logEaten('chocolate');
  assert.deepEqual(plan.eatenEntries().map(({ grams, kcal, freeSugar }) => [grams, kcal, freeSugar]),
    [[43, 210, 21], [86, 420, 42]]);
  assert.equal(plan.entries()[0].kcal, 420);
  plan.removeEaten(eaten.recordId);
  assert.deepEqual(plan.eatenEntries().map(entry => entry.recordId), [larger.recordId]);
  assert.equal(plan.quantity('chocolate'), 1);
});

test('a manually entered product can be counted as eaten without adding it to the plan', () => {
  const plan = app.createStorePlan([]);
  plan.addProduct({ id: 'yogurt', grams: 100, kcal: 80, protein: 4, fat: 2, carbs: 10 }, 150);
  plan.logEaten('yogurt');
  const eaten = app.dailyNutrition(plan.eatenEntries(), 2000);
  assert.deepEqual(eaten.slice(0, 4).map(row => row.value), [120, 6, 3, 15]);
  assert.equal(eaten.find(row => row.key === 'freeSugar').value, null);
  assert.deepEqual(plan.entries(), []);
});

test('store plan sums multiple servings of chocolate and allows undo', () => {
  const chocolate = storeProducts.find(product => product.id === 'chocolate');
  const apple = { id: 'apple', kcal: 52, grams: 100, protein: 0.3, fat: 0.2, carbs: 14, freeSugar: 0 };
  const plan = app.createStorePlan([chocolate, apple]);
  assert.equal(plan.adjust('chocolate', 1), true);
  assert.equal(plan.adjust('chocolate', 1), true);
  assert.equal(plan.adjust('apple', 1), true);
  assert.equal(plan.adjust('apple', 1), true);
  assert.equal(plan.quantity('apple'), 2);
  const [chocolateEntry, appleEntry] = plan.entries();
  assert.deepEqual([chocolateEntry.grams, chocolateEntry.kcal, chocolateEntry.freeSugar], [86, 420, 42]);
  assert.equal(appleEntry.kcal, 104);
  assert.equal(appleEntry.freeSugar, 0);
  assert.equal(plan.adjust('chocolate', -1), true);
  assert.equal(plan.adjust('chocolate', -1), true);
  assert.equal(plan.adjust('chocolate', -1), false);
  assert.deepEqual(plan.entries().map(dish => dish.id), ['apple']);
});

test('editing grams rescales all nutrient values in the plan while preserving missing values', () => {
  const plan = app.createStorePlan([
    { id: 'juice', grams: 200, unit: 'мл', kcal: 90, protein: 1.4, fat: 0.4, carbs: 20.8, freeSugar: 16.8, totalSugar: 16.8 },
    { id: 'zefir', grams: 35, kcal: 112, protein: 0.35, fat: 0, carbs: 28, totalSugar: 25, freeSugar: null },
    storeProducts.find(product => product.id === 'chocolate'),
  ]);
  assert.equal(plan.setServing('juice', 100), true);
  plan.adjust('juice', 1);
  const [juice] = plan.entries();
  assert.deepEqual([juice.grams, juice.kcal, juice.protein, juice.fat, juice.carbs, juice.totalSugar, juice.freeSugar],
    [100, 45, 0.7, 0.2, 10.4, 8.4, 8.4]);
  assert.equal(plan.setServing('juice', 0), false);
  assert.equal(plan.setServing('juice', 400), true);
  assert.equal(plan.entries()[0].freeSugar, 33.6);
  assert.equal(plan.setServing('chocolate', 86), true);
  assert.equal(plan.serving('chocolate').kcal, 420);
  plan.adjust('zefir', 1);
  assert.equal(plan.entries()[1].freeSugar, null);
});

test('sugar summary displays the 5% guide separately from the 10% limit', () => {
  const sugar = app.dailyNutrition([{ freeSugar: 26 }], 2000).find(item => item.key === 'freeSugar');
  assert.equal(sugar.guide, 25);
  assert.equal(sugar.max, 50);
  assert.equal(sugar.state, 'within');
});

test('produce summary counts whole fruit and vegetables in grams without counting juice', () => {
  const entries = [{ produce: 'fruit', grams: 150 }, { produce: 'vegetable', grams: 120 },
    { id: 'orange-juice', grams: 200 }, { image: 'yabloko.webp', grams: 90 }];
  assert.deepEqual(app.produceTotals(entries), { fruit: 240, vegetable: 120 });
});
