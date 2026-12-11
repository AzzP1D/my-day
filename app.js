const catalogData = typeof module === 'undefined' ? { schoolMenu, schoolCategories } : require('./menu-data.js');
const meals = {
  breakfast: { label: 'Завтрак' },
  lunch: { label: 'Обед' },
  snack: { label: 'Полдник' },
};
const mealOrder = Object.keys(meals);
const number = new Intl.NumberFormat('ru', { maximumFractionDigits: 2 });
// Диапазоны AMDR для 4–18 лет по таблицам DRI. Доли вычисляются от оценки энергии.
const dailyNutrients = [
  { key: 'kcal', label: 'Энергия', unit: 'ккал', low: 1, high: 1, kcalPerGram: 1 },
  { key: 'protein', label: 'Белки', unit: 'г', low: 0.10, high: 0.30, kcalPerGram: 4 },
  { key: 'fat', label: 'Жиры', unit: 'г', low: 0.25, high: 0.35, kcalPerGram: 9 },
  { key: 'carbs', label: 'Углеводы', unit: 'г', low: 0.45, high: 0.65, kcalPerGram: 4 },
  { key: 'freeSugar', label: 'Из них свободные сахара', unit: 'г', low: 0, high: 0.10, kcalPerGram: 4 },
  { key: 'transFat', label: 'Из них трансжиры', unit: 'г', low: 0, high: 0.01, kcalPerGram: 9 },
  { key: 'unsaturatedFat', label: 'Из них ненасыщенные жиры', unit: 'г', high: null },
];

function dailyNutrition(entries, estimate) {
  const ready = Number.isFinite(estimate) && estimate > 0;
  return dailyNutrients.map(({ key, label, unit, low, high, kcalPerGram }) => {
    const known = entries.map(dish => dish[key]).filter(Number.isFinite);
    const incomplete = known.length < entries.length;
    const sum = known.reduce((total, value) => total + value, 0);
    const value = incomplete && !known.length ? null : Math.round(sum * 100) / 100;
    const sugar = key === 'freeSugar';
    const upperLimitOnly = low === 0;
    const hasGuide = ready && high !== null;
    const min = hasGuide ? Math.round(estimate * low / kcalPerGram) : null;
    const limit = hasGuide ? estimate * high / kcalPerGram : null;
    const max = hasGuide ? (upperLimitOnly ? Math.round(limit * 100) / 100 : Math.round(limit)) : null;
    const guide = ready && sugar ? Math.round((estimate * 0.05 / 4) * 100) / 100 : null;
    let state = 'unrated';
    let difference = null;
    if (hasGuide && value !== null && value > max) {
      state = incomplete ? 'partial-above' : 'above';
      difference = value - max;
    } else if (hasGuide && upperLimitOnly && value === max) {
      state = incomplete ? 'partial-at-limit' : 'at-limit';
    } else if (incomplete) {
      state = 'partial';
    } else if (hasGuide && value < min) {
      state = 'below';
      difference = min - value;
    } else if (hasGuide) {
      state = 'within';
      difference = max - value;
    }
    return { key, label, unit, value, min, max, guide, difference, state, incomplete };
  });
}

function formatDishMacros({ protein, fat, carbs }) {
  return [['Белки', protein], ['Жиры', fat], ['Углеводы', carbs]]
    .filter(([, value]) => Number.isFinite(value))
    .map(([label, value]) => `${label} ${number.format(value)} г`);
}

function renderDishMacros(element, serving) {
  const chips = formatDishMacros(serving).map(text => {
    const chip = element.ownerDocument.createElement('span');
    chip.textContent = text;
    return chip;
  });
  element.replaceChildren(...chips);
  element.hidden = chips.length === 0;
}

function searchName(value) {
  return value.toLocaleLowerCase('ru').replaceAll('ё', 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function catalogPortions(source) {
  const groups = new Map();
  for (const { grams, kcal, protein, fat, carbs } of source) {
    const recordedMacros = [protein, fat, carbs].filter(Number.isFinite);
    const macroMass = recordedMacros.reduce((sum, grams) => sum + grams, 0);
    // В исходном Excel часть БЖУ округлена до десятых грамма.
    if (Number.isFinite(grams) && macroMass > grams + 0.15) continue;

    const servingKey = JSON.stringify([grams, kcal]);
    if (!groups.has(servingKey)) groups.set(servingKey, new Map());
    const candidates = groups.get(servingKey);
    const macroKey = JSON.stringify([protein, fat, carbs]);
    if (!candidates.has(macroKey)) {
      candidates.set(macroKey, {
        serving: { grams, kcal, protein, fat, carbs },
        completeness: recordedMacros.length,
        count: 0,
      });
    }
    candidates.get(macroKey).count += 1;
  }
  const portions = [...groups.values()].map(candidates => {
    const ranked = [...candidates.values()].sort((a, b) => b.completeness - a.completeness || b.count - a.count);
    return ranked[0].serving;
  });
  if (!portions.length) {
    return [{ grams: source[0].grams, kcal: null, protein: null, fat: null, carbs: null }];
  }
  return portions.sort((a, b) => Number(a.kcal === null) - Number(b.kcal === null));
}

const sourceByImage = new Map();
for (const dish of catalogData.schoolMenu.flatMap(variant => variant.flatMap(day => mealOrder.flatMap(meal => day[meal])))) {
  if (!sourceByImage.has(dish.image)) sourceByImage.set(dish.image, []);
  sourceByImage.get(dish.image).push(dish);
}
const dishCatalog = Object.entries(catalogData.schoolCategories).flatMap(([category, ids]) => ids.map(id => {
  const image = `${id}.webp`;
  const source = sourceByImage.get(image);
  const name = id === 'smetana' ? 'Сметана' : id === 'povidlo' ? 'Повидло' : source[0].name;
  const portions = catalogPortions(source);
  const names = [name, ...source.flatMap(dish => [dish.name, dish.sourceName ?? dish.name])].map(searchName);
  return { id, image, category, name, portions, names: [...new Set(names)] };
}));

function findDishes(query) {
  const name = searchName(query);
  if (!name) return [];
  const words = name.split(' ');
  return dishCatalog.filter(dish => dish.names.some(alias => words.every(word => alias.includes(word))));
}

// National Academies, Dietary Reference Intakes for Energy (2023), таблица 5-15.
// В каждой строке: константа, коэффициенты возраста, роста в см и массы в кг.
const energyCoefficients = {
  male: {
    inactive: [-447.51, 3.68, 13.01, 13.15],
    low: [19.12, 3.68, 8.62, 20.28],
    active: [-388.19, 3.68, 12.66, 20.46],
    very: [-671.75, 3.68, 15.38, 23.25],
  },
  female: {
    inactive: [55.59, -22.25, 8.43, 17.07],
    low: [-297.54, -22.25, 12.77, 14.73],
    active: [-189.55, -22.25, 11.74, 18.34],
    very: [-709.59, -22.25, 18.22, 14.25],
  },
};

// Границы ввода школьного калькулятора, а не нормы роста и массы тела.
const profileLimits = {
  age: { min: 9, max: 18, step: 1, unit: 'лет' },
  height: { min: 90, max: 230, step: 'any', unit: 'см' },
  weight: { min: 15, max: 250, step: 'any', unit: 'кг' },
};

function profileFieldError(name, value) {
  const limits = profileLimits[name];
  if (limits) {
    const { min, max, step, unit } = limits;
    if (Number.isFinite(value) && value >= min && value <= max &&
        (step === 'any' || Number.isInteger(value))) return '';
    const instruction = step === 1 ? 'Введи полный возраст' : 'Введи число';
    return `${instruction} от ${min} до ${max} ${unit}.`;
  }
  if (name === 'sex') return Object.hasOwn(energyCoefficients, value) ? '' : 'Выбери вариант.';
  return Object.hasOwn(energyCoefficients.male, value) ? '' : 'Выбери уровень активности.';
}

function estimateEnergy(profile) {
  const { age, sex, height, weight, activity } = profile;
  if (['age', 'sex', 'height', 'weight', 'activity'].some(name => profileFieldError(name, profile[name]))) {
    return null;
  }
  const [base, ageFactor, heightFactor, weightFactor] = energyCoefficients[sex][activity];
  const growth = age >= 14 ? 20 : { male: 25, female: 30 }[sex];
  const estimate = base + ageFactor * age + heightFactor * height + weightFactor * weight + growth;
  return Number.isFinite(estimate) && estimate > 0 ? estimate : null;
}

function motionAllowed() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
    typeof Element.prototype.animate === 'function';
}

function playMotion(element, keyframes, timing) {
  if (!motionAllowed()) return null;
  for (const animation of element.getAnimations()) animation.cancel();
  return element.animate(keyframes, timing);
}

function rollIn(element, direction = 1, duration = 440) {
  playMotion(element, [
    { clipPath: 'inset(0 0 100% 0)', transform: `translateY(${direction * 20}px)`, opacity: 0.4 },
    { clipPath: 'inset(0 0 0 0)', transform: 'translateY(0)', opacity: 1 },
  ], { duration, easing: 'cubic-bezier(.16,1,.3,1)' });
}

function visibleRect(element) {
  const rect = element.getBoundingClientRect();
  const viewport = element.ownerDocument.documentElement;
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  if (rect.width && rect.height && centerX > 0 && centerX < viewport.clientWidth &&
      centerY > 0 && centerY < viewport.clientHeight) {
    return rect;
  }
  return null;
}

function showLanding(element) {
  playMotion(element, [
    { boxShadow: 'inset 3px 0 #2d66d2, inset 0 0 0 1px #94b5ef', transform: 'scale(.982)' },
    { boxShadow: 'inset 3px 0 #3b82f6, inset 0 0 0 1px #bdd4fa', transform: 'scale(1.014)', offset: 0.28 },
    { boxShadow: 'inset 3px 0 transparent, inset 0 0 0 1px transparent', transform: 'scale(1)' },
  ], { duration: 570, easing: 'cubic-bezier(.18,.72,.25,1)' });
}

function flyToPlate(root, source, item, shortcut, portion) {
  if (!motionAllowed()) return false;
  const destination = item.querySelector('.plate-image');
  const start = visibleRect(source);
  const itemRect = visibleRect(destination);
  const end = itemRect ?? visibleRect(shortcut);
  if (!start || !end || !source.complete || !source.naturalWidth) return false;

  const size = start.width;
  const endSize = itemRect ? end.width : 26;
  const finishX = itemRect ? end.left + end.width / 2 : end.left + 20;
  const shiftX = finishX - start.left - size / 2;
  const shiftY = end.top + end.height / 2 - start.top - size / 2;
  const arc = Math.min(115, Math.max(50, Math.abs(shiftX) * 0.16), start.top * 0.65);
  const turn = Math.sign(shiftX) || 1;
  const token = root.ownerDocument.createElement('span');
  const badge = root.ownerDocument.createElement('span');
  token.className = 'portion-flight';
  badge.className = 'flight-portion';
  badge.textContent = portion === 0.5 ? '½' : '1';
  token.append(source.cloneNode(), badge);
  token.setAttribute('aria-hidden', 'true');
  Object.assign(token.style, {
    top: `${start.top}px`, left: `${start.left}px`, width: `${size}px`, height: `${size}px`,
  });
  root.querySelector('#menu-screen').append(token);

  const frame = (x, y, scale, rotation, offset, opacity = 1) => ({
    transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`,
    offset, opacity,
  });
  playMotion(source, [
    { transform: 'scale(1)', opacity: 1 },
    { transform: 'scale(.88)', opacity: 0.45, offset: 0.45 },
    { transform: 'scale(1)', opacity: 1 },
  ], { duration: 350, easing: 'ease-out' });
  const flight = token.animate([
    frame(0, 0, 1, 0, 0),
    frame(shiftX * 0.045, shiftY * 0.045 - arc * 0.45, 1.15, -turn * 10, 0.16),
    frame(shiftX * 0.47, shiftY * 0.47 - arc, 1.12, turn * 6, 0.46),
    frame(shiftX * 0.89, shiftY * 0.89 - arc * 0.36, Math.max(endSize / size, 0.88), turn * 10, 0.75),
    frame(shiftX, shiftY, endSize / size, 0, 0.92, 0.95),
    frame(shiftX, shiftY, endSize / size, 0, 1, 0),
  ], { duration: 690, easing: 'cubic-bezier(.34,.48,.28,1)' });
  flight.finished.then(() => {
    token.remove();
    const target = itemRect ? item : shortcut;
    if (item.isConnected && target.isConnected) showLanding(target);
  }, () => token.remove());
  return true;
}

function startCalculator(root, onScreenChange) {
  const form = root.querySelector('#energy-form');
  const error = root.querySelector('#form-error');
  const hint = root.querySelector('#estimate-hint');
  const result = root.querySelector('#estimate-result');
  const number = root.querySelector('#estimate-number');
  const menuEstimate = root.querySelector('#menu-estimate');
  const menuNumber = root.querySelector('#menu-estimate-number');
  const screens = new Map([
    ['energy', root.querySelector('#energy-screen')],
    ['menu', root.querySelector('#menu-screen')],
    ['recommendations', root.querySelector('#recommendations-screen')],
  ]);
  const navButtons = [...root.querySelectorAll('.page-nav [data-screen]')];
  const format = new Intl.NumberFormat('ru');
  const profileFields = [...form.querySelectorAll('.profile-field :is(input, select)')];
  const fieldNotes = new Map(profileFields.map(field => [field, root.querySelector('#' + field.getAttribute('aria-describedby'))]));
  let dailyEstimate = null;
  let age = null;

  function showFieldNote(field, message = '') {
    const limits = profileLimits[field.name];
    const note = fieldNotes.get(field);
    note.textContent = message || (limits ? `${limits.min}–${limits.max} ${limits.unit}` : '');
    note.hidden = !note.textContent;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  function fieldValue(field) {
    return field.type === 'number' ? field.valueAsNumber : field.value;
  }

  for (const field of profileFields) {
    const limits = profileLimits[field.name];
    if (limits) {
      field.min = limits.min;
      field.max = limits.max;
      field.step = limits.step;
    }
    showFieldNote(field);
  }

  function showScreen(name) {
    const screen = screens.get(name);
    if (!screen || navButtons.find(button => button.dataset.screen === name)?.disabled) return;
    for (const [id, element] of screens) element.hidden = id !== name;
    for (const button of navButtons) {
      if (button.dataset.screen === name) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    onScreenChange(name);
    screen.querySelector('h1').focus({ preventScroll: true });
    root.ownerDocument.defaultView.scrollTo(0, 0);
  }

  function renderEstimate(estimate) {
    const ready = estimate !== null;
    dailyEstimate = ready ? Math.round(estimate / 50) * 50 : null;
    hint.hidden = ready;
    result.hidden = !ready;
    menuEstimate.hidden = !ready;
    if (ready) {
      const displayed = format.format(dailyEstimate);
      number.textContent = displayed;
      menuNumber.textContent = displayed;
      rollIn(result, 1, 540);
      playMotion(result.closest('.estimate-panel'), [
        { backgroundColor: '#e6f0ff', boxShadow: 'inset 0 0 0 1px transparent' },
        { backgroundColor: '#f5f9ff', boxShadow: 'inset 0 0 0 1px #93b7f4', offset: 0.33 },
        { backgroundColor: '#e6f0ff', boxShadow: 'inset 0 0 0 1px transparent' },
      ], { duration: 760, easing: 'ease-out' });
    }
  }

  function calculate() {
    const profile = Object.fromEntries(profileFields.map(field => [field.name, fieldValue(field)]));
    const invalid = profileFields.filter(field => {
      const message = profileFieldError(field.name, profile[field.name]);
      showFieldNote(field, message);
      return message;
    });
    const estimate = invalid.length ? null : estimateEnergy(profile);
    age = estimate === null ? null : profile.age;
    error.textContent = invalid.length ? 'Проверь выделенные поля.' : '';
    renderEstimate(estimate);
    invalid[0]?.focus();
  }

  root.querySelector('#calculate-energy').addEventListener('click', calculate);
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing && event.target.tagName === 'INPUT') {
      event.preventDefault();
      calculate();
    }
  });

  form.addEventListener('input', event => {
    const field = event.target;
    if (field.getAttribute('aria-invalid') === 'true') {
      showFieldNote(field, profileFieldError(field.name, fieldValue(field)));
    }
    error.textContent = '';
    age = null;
    renderEstimate(null);
  });

  root.querySelector('#show-example').addEventListener('click', () => {
    const example = { age: '14', sex: 'male', height: '168', weight: '55', activity: 'active' };
    for (const [field, value] of Object.entries(example)) form.elements[field].value = value;
    calculate();
  });

  for (const button of root.querySelectorAll('[data-screen]')) {
    button.addEventListener('click', () => showScreen(button.dataset.screen));
  }
  root.querySelector('#continue-to-menu').addEventListener('click', () => showScreen('menu'));
  return { showScreen, getEstimate: () => dailyEstimate, getAge: () => age };
}

function createPlate(menu = catalogData.schoolMenu[0][0], onChange = () => {}) {
  const portions = new Map();
  const dishes = new Map(mealOrder.flatMap(meal =>
    (menu[meal] ?? []).map(dish => [dish.id, { ...dish, meal }])));

  function entries() {
    return [...portions].filter(([id]) => dishes.has(id)).map(([id, portion]) => {
      const { option, ...dish } = dishes.get(id);
      return {
        ...dish,
        grams: dish.grams == null ? null : dish.grams * portion,
        kcal: dish.kcal == null ? null : dish.kcal * portion,
        protein: dish.protein == null ? null : dish.protein * portion,
        fat: dish.fat == null ? null : dish.fat * portion,
        carbs: dish.carbs == null ? null : dish.carbs * portion,
      };
    });
  }

  return {
    addDish(dish, option, meal, portion) {
      const id = `${meal}:${dish.id}`;
      dishes.set(id, { ...dish.portions[option], id, name: dish.name, image: dish.image, meal, option });
      portions.set(id, portion);
      onChange();
    },
    setPortion(id, portion) {
      portions.set(id, portion);
      onChange();
    },
    remove(id) {
      portions.delete(id);
      onChange();
    },
    portion(id) { return portions.get(id); },
    option(id) { return portions.has(id) ? dishes.get(id)?.option : undefined; },
    selection() {
      return [...portions].map(([id, portion]) => {
        const { image, meal, grams, kcal } = dishes.get(id);
        return { image, meal, grams, kcal, portion };
      });
    },
    entries,
    totalKcal() {
      const total = entries().reduce((sum, dish) => sum + (dish.kcal ?? 0), 0);
      // Половина порции может дать две цифры после запятой.
      return Math.round(total * 100) / 100;
    },
    hasUnknownEnergy() {
      return [...portions.keys()].some(id => dishes.has(id) && dishes.get(id).kcal == null);
    },
  };
}

const schoolPlateStorageKey = 'my-day-school-plate-v1';

function createSchoolPlate(view) {
  let storage;
  const plate = createPlate({}, () => {
    if (!storage) return;
    try {
      storage.setItem(schoolPlateStorageKey, JSON.stringify(plate.selection()));
    } catch {
      // Тарелка остаётся доступной в памяти, если браузер не разрешил запись.
    }
  });

  try {
    const session = view.sessionStorage;
    const saved = session.getItem(schoolPlateStorageKey);
    storage = session;
    if (saved === null) return plate;
    const selection = JSON.parse(saved);
    if (!Array.isArray(selection)) return plate;

    storage = null;
    const catalogByImage = new Map(dishCatalog.map(dish => [dish.image, dish]));
    for (const entry of selection) {
      if (!entry || !mealOrder.includes(entry.meal) || ![0.5, 1].includes(entry.portion)) continue;
      const dish = catalogByImage.get(entry.image);
      const option = dish?.portions.findIndex(serving => serving.grams === entry.grams && serving.kcal === entry.kcal);
      if (dish && option >= 0) plate.addDish(dish, option, entry.meal, entry.portion);
    }
    storage = session;
  } catch {
    // Недоступное хранилище или повреждённая запись не мешают начать с пустой тарелки.
  }
  return plate;
}

function nutrientDifference(row) {
  const amount = `≈ ${number.format(row.difference)} ${row.unit}`;
  switch (row.state) {
    case 'partial': return 'Разницу пока нельзя оценить';
    case 'partial-at-limit': return 'По известным данным ориентир уже достигнут';
    case 'at-limit': return 'Ориентир уже достигнут';
    case 'partial-above': return `По известным данным выше ориентира на ${amount}`;
    case 'above': return `Выше ориентира на ${amount}`;
    case 'below': return row.key === 'kcal' ? `До оценки на сутки ${amount}` : `До нижней границы ${amount}`;
    case 'within':
      if (row.key === 'kcal') return 'Примерно на уровне оценки';
      if (row.min === 0) return `До ориентира ${amount}`;
      return row.difference === 0 ? 'У верхней границы диапазона' : `В диапазоне · до верхней границы ${amount}`;
    default: return 'Сравнение появится после расчёта';
  }
}

const servingNutrients = [...dailyNutrients.map(row => row.key), 'totalSugar', 'freeSugarMax', 'transFatMax'];

function formatUpperBound(value) {
  return number.format(Math.ceil(value * 100) / 100);
}

function scaleStoreServing(product, amount) {
  const serving = { ...product, grams: amount };
  for (const key of servingNutrients) {
    if (Number.isFinite(product[key])) serving[key] = product[key] * (amount / product.grams);
  }
  return serving;
}

function storeServingDetails(serving) {
  const energy = Number.isFinite(serving.kcal) ? `${number.format(serving.kcal)} ккал` : 'ккал не указаны';
  return `${number.format(serving.grams)} ${serving.unit ?? 'г'} · ${energy}`;
}

const schoolProduce = new Map([
  ['yabloko.webp', 'fruit'], ['grusha.webp', 'fruit'], ['frukty.webp', 'fruit'],
  ['ovoshchi-portsionnye.webp', 'vegetable'], ['ogurets-konserv.webp', 'vegetable'],
]);

function produceTotals(entries) {
  const result = { fruit: 0, vegetable: 0 };
  for (const entry of entries) {
    const kind = entry.produce ?? schoolProduce.get(entry.image);
    if (Object.hasOwn(result, kind) && Number.isFinite(entry.grams)) result[kind] += entry.grams;
  }
  return result;
}

function createStorePlan(products) {
  const amounts = new Map();
  const eaten = new Map();
  const portionSizes = new Map();
  const byId = new Map(products.map(product => [product.id, product]));
  let nextRecordId = 0;
  const quantity = id => amounts.get(id) ?? 0;
  const serving = id => {
    const product = byId.get(id);
    return scaleStoreServing(product, portionSizes.get(id) ?? product.grams);
  };
  return {
    quantity,
    serving,
    addProduct(product, portion) {
      byId.set(product.id, product);
      portionSizes.set(product.id, portion);
    },
    logEaten(id) {
      if (!byId.has(id)) return null;
      const record = { ...serving(id), recordId: ++nextRecordId };
      eaten.set(record.recordId, record);
      return record;
    },
    removeEaten(recordId) { return eaten.delete(recordId); },
    eatenEntries() { return [...eaten.values()]; },
    setServing(id, grams) {
      if (!byId.has(id) || !Number.isFinite(grams) || grams <= 0) return false;
      portionSizes.set(id, grams);
      return true;
    },
    adjust(id, step) {
      if (!byId.has(id) || ![-1, 1].includes(step)) return false;
      const next = quantity(id) + step;
      if (next < 0) return false;
      if (next === 0) amounts.delete(id);
      else amounts.set(id, next);
      return true;
    },
    entries() {
      return [...amounts].map(([id, count]) => {
        const product = byId.get(id);
        const total = (portionSizes.get(id) ?? product.grams) * count;
        return { ...scaleStoreServing(product, total), count };
      });
    },
  };
}

function startStoreCatalog(root, plan, onChange) {
  const search = root.querySelector('#store-search');
  const sort = root.querySelector('#store-sort');
  const sortGuide = root.querySelector('#store-sort-guide');
  const list = root.querySelector('#store-product-list');
  const template = root.querySelector('#store-product');
  const emptyResults = root.querySelector('#store-empty-results');
  const planCount = root.querySelector('#store-plan-count');
  const status = root.querySelector('#store-plan-status');
  const manual = root.querySelector('#store-manual');
  const form = root.querySelector('#store-manual-form');
  const manualUnit = root.querySelector('#store-manual-unit');
  const manualError = root.querySelector('#store-manual-error');
  const eatenSection = root.querySelector('#store-eaten');
  const eatenList = root.querySelector('#store-eaten-list');
  const eatenTemplate = root.querySelector('#store-eaten-item');
  let manualCount = 0;

  function renderEaten() {
    const records = plan.eatenEntries();
    eatenSection.hidden = records.length === 0;
    eatenList.replaceChildren(...records.map((record, index) => {
      const row = eatenTemplate.content.firstElementChild.cloneNode(true);
      const details = storeServingDetails(record);
      row.querySelector('strong').textContent = record.name;
      row.querySelector('small').textContent = details;
      const remove = row.querySelector('button');
      remove.setAttribute('aria-label', `Убрать из съеденного — ${record.name}, ${details}`);
      remove.addEventListener('click', () => {
        if (!plan.removeEaten(record.recordId)) return;
        renderEaten();
        onChange();
        const remaining = eatenList.querySelectorAll('button');
        (remaining[index] ?? remaining[index - 1] ?? search).focus();
        status.textContent = `${record.name} убран из съеденного.`;
      });
      return row;
    }));
  }

  function createCard(product) {
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.product = product.id;
    card.querySelector('.store-product-category').textContent = product.category;
    card.querySelector('h3').textContent = product.name;
    const unit = product.unit ?? 'г';
    const portion = card.querySelector('.store-amount');
    portion.value = plan.serving(product.id).grams;
    portion.setAttribute('aria-label', `Порция, ${unit} — ${product.name}`);
    card.querySelector('.store-serving-unit').textContent = unit;
    const servingInfo = card.querySelector('.store-product-serving');
    const macroInfo = card.querySelector('.store-product-macros');
    const rankInfo = card.querySelector('.store-product-ranked');
    const unsaturatedFatInfo = card.querySelector('.store-product-unsaturated-fat');
    unsaturatedFatInfo.hidden = !Number.isFinite(product.unsaturatedFat);
    const sugarInfo = card.querySelector('.store-product-sugar');
    const transFatInfo = card.querySelector('.store-product-trans-fat');
    transFatInfo.hidden = !Number.isFinite(product.transFat) && !Number.isFinite(product.transFatMax);
    const hint = card.querySelector('.store-product-hint');
    hint.hidden = !product.note;
    if (product.note) hint.textContent = product.note;
    const source = card.querySelector('.store-product-source');
    source.hidden = !product.sourceUrl;
    if (product.sourceUrl) {
      source.href = product.sourceUrl;
      source.textContent = product.sourceLabel;
    }
    const add = card.querySelector('.store-add');
    const eat = card.querySelector('.store-eat');
    const remove = card.querySelector('.store-remove');
    const count = card.querySelector('.store-quantity');
    const note = card.querySelector('.store-product-limit');
    portion.addEventListener('input', () => {
      const valid = plan.setServing(product.id, portion.valueAsNumber);
      if (valid) portion.removeAttribute('aria-invalid');
      else portion.setAttribute('aria-invalid', 'true');
      onChange();
    });
    remove.setAttribute('aria-label', `Убрать порцию — ${product.name}`);
    remove.addEventListener('click', () => {
      if (!plan.adjust(product.id, -1)) return;
      onChange();
      if (plan.quantity(product.id) === 0) add.focus();
      status.textContent = `Порция убрана. ${planCount.textContent}.`;
    });
    add.addEventListener('click', () => {
      if (portion.hasAttribute('aria-invalid') || !plan.adjust(product.id, 1)) return;
      onChange();
      status.textContent = `Порция добавлена. ${planCount.textContent}.`;
    });
    eat.setAttribute('aria-label', `Уже съел — ${product.name}`);
    eat.addEventListener('click', () => {
      if (portion.hasAttribute('aria-invalid') || !plan.logEaten(product.id)) return;
      renderEaten();
      onChange();
      status.textContent = `${product.name} добавлен в съеденное.`;
    });
    return { product, card, add, eat, remove, count, note, portion, servingInfo, macroInfo, rankInfo, sugarInfo, unsaturatedFatInfo, transFatInfo };
  }

  const cards = storeProducts.map(createCard);
  const sections = {
    protein: { label: 'белки', examples: 'Курица, рыба, яйца и молочные продукты.' },
    fat: { label: 'жиры', examples: 'Рыба, яйца, орехи, семена, авокадо и растительное масло.' },
    carbs: { label: 'углеводы', examples: 'Крупы, гарниры, хлеб, цельные фрукты и ягоды.' },
    unsaturatedFat: { label: 'ненасыщенные жиры', examples: 'Продукты с известным количеством ненасыщенных жиров.' },
  };

  function filterCards() {
    const words = searchName(search.value).split(' ');
    const key = sort.value;
    for (const { product, card } of cards) {
      const description = searchName(`${product.name} ${product.category} ${product.searchAliases ?? ''}`);
      const inSection = !key || (key === 'unsaturatedFat'
        ? product.unsaturatedFat > 0
        : product.macroGroups?.includes(key));
      card.hidden = !inSection || !words.every(word => description.includes(word));
    }
    emptyResults.hidden = cards.some(({ card }) => !card.hidden);
    emptyResults.textContent = key
      ? 'В этой подборке ничего не нашлось. Выбери «Все продукты», чтобы поискать во всём каталоге.'
      : 'По этому запросу ничего не нашлось.';
  }

  function sortCards() {
    const key = sort.value;
    const section = sections[key];
    sortGuide.hidden = !section;
    if (section) {
      sortGuide.textContent = `${section.examples} Порядок по количеству на стандартную порцию.`;
    }
    const ordered = section
      ? [...cards].sort((a, b) => (b.product[key] ?? -1) - (a.product[key] ?? -1))
      : cards;
    for (const { product, rankInfo } of ordered) {
      rankInfo.hidden = !section;
      if (!section) continue;
      const amount = Number.isFinite(product[key]) ? `${number.format(product[key])} г` : 'нет данных';
      rankInfo.textContent = `На стандартную порцию (${number.format(product.grams)} ${product.unit ?? 'г'}) · ${section.label}: ${amount}`;
    }
    list.append(...ordered.map(item => item.card));
    filterCards();
  }

  search.addEventListener('input', filterCards);
  sort.addEventListener('change', sortCards);
  sortCards();
  form.elements.unit.addEventListener('change', () => {
    manualUnit.textContent = form.elements.unit.value;
  });
  form.addEventListener('input', () => { manualError.hidden = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const readNumber = key => Number(data.get(key).replace(',', '.'));
    const name = data.get('name').trim();
    const grams = readNumber('basis');
    const portion = readNumber('portion');
    const kcal = readNumber('kcal');
    const protein = readNumber('protein');
    const fat = readNumber('fat');
    const carbs = readNumber('carbs');
    if (!name || ![grams, portion, kcal, protein, fat, carbs].every(Number.isFinite) || grams <= 0 || portion <= 0) {
      manualError.textContent = 'Введи название. В полях «Данные на» и «Твоя порция» укажи число больше нуля.';
      manualError.hidden = false;
      return;
    }
    const product = {
      id: `manual-${++manualCount}`, name, category: 'Свой продукт', unit: data.get('unit'),
      grams, kcal, protein, fat, carbs,
    };
    plan.addProduct(product, portion);
    const eaten = event.submitter?.value === 'eaten';
    if (eaten) {
      plan.logEaten(product.id);
      renderEaten();
    } else {
      plan.adjust(product.id, 1);
    }
    const item = createCard(product);
    cards.unshift(item);
    search.value = '';
    sort.value = '';
    sortCards();
    form.reset();
    manualUnit.textContent = form.elements.unit.value;
    manualError.hidden = true;
    manual.open = false;
    onChange();
    const heading = item.card.querySelector('h3');
    heading.tabIndex = -1;
    heading.focus();
    status.textContent = eaten ? `${name} добавлен в съеденное.` : `${name} добавлен в план. ${planCount.textContent}.`;
  });

  return (sugar, sugarEstimate, quantityInPlan) => {
    planCount.textContent = `Порций в плане: ${number.format(quantityInPlan)}`;
    for (const { product, card, add, eat, remove, count, note, portion, servingInfo, macroInfo, sugarInfo, unsaturatedFatInfo, transFatInfo } of cards) {
      const amount = plan.quantity(product.id);
      const serving = plan.serving(product.id);
      servingInfo.textContent = storeServingDetails(serving);
      macroInfo.textContent = formatDishMacros(serving).join(' · ');
      if (Number.isFinite(serving.unsaturatedFat)) {
        unsaturatedFatInfo.textContent = `Из жиров ненасыщенные: ${number.format(serving.unsaturatedFat)} г`;
      }
      if (Number.isFinite(serving.transFat)) {
        transFatInfo.textContent = `Из жиров трансжиры: ${number.format(serving.transFat)} г`;
      } else if (Number.isFinite(serving.transFatMax)) {
        transFatInfo.textContent = `Из жиров трансжиры: менее ${formatUpperBound(serving.transFatMax)} г (по маркировке)`;
      }
      const sugars = [];
      if (Number.isFinite(serving.totalSugar) && serving.totalSugar !== serving.freeSugar) {
        sugars.push(`Всего сахаров: ${number.format(serving.totalSugar)} г`);
      }
      if (Number.isFinite(serving.freeSugar)) sugars.push(`Свободные: ${number.format(serving.freeSugar)} г`);
      else if (Number.isFinite(serving.freeSugarMax)) sugars.push(`Свободные: до ${number.format(serving.freeSugarMax)} г (оценка)`);
      else sugars.push('Свободные сахара: нет данных');
      sugarInfo.textContent = sugars.join(' · ');
      const invalid = portion.hasAttribute('aria-invalid');
      const knownInServing = serving.freeSugar ?? 0;
      const estimatedInServing = knownInServing + (serving.freeSugarMax ?? 0);
      const overWithPortion = sugar.max !== null && knownInServing > 0 &&
        (sugar.value ?? 0) + knownInServing >= sugar.max;
      const maybeOverWithPortion = sugar.max !== null && estimatedInServing > 0 &&
        sugarEstimate + estimatedInServing >= sugar.max;
      card.classList.toggle('store-in-plan', amount > 0);
      add.textContent = amount ? 'Ещё' : 'В план';
      add.setAttribute('aria-label', `${add.textContent} — ${product.name}`);
      add.setAttribute('aria-disabled', String(invalid));
      eat.setAttribute('aria-disabled', String(invalid));
      remove.hidden = count.hidden = amount === 0;
      count.textContent = number.format(amount);
      note.hidden = !maybeOverWithPortion && !invalid;
      if (invalid) {
        note.textContent = 'Укажи порцию больше нуля.';
      } else {
        note.textContent = overWithPortion
          ? 'С этой порцией известное количество свободных сахаров достигнет ориентира.'
          : 'С этой порцией свободные сахара могут достигнуть ориентира.';
      }
    }
  };
}

function startDaySummary(root, plate, calculator) {
  const cards = root.querySelector('#day-nutrients');
  const energySlot = root.querySelector('#day-summary-energy');
  const energyPlan = root.ownerDocument.createElement('p');
  energyPlan.className = 'day-energy-plan';
  const template = root.querySelector('#day-nutrient');
  const profileNote = root.querySelector('#day-summary-profile');
  const partialNote = root.querySelector('#day-summary-partial');
  const planNote = root.querySelector('#day-summary-plan');
  const produceTotal = root.querySelector('#day-produce-total');
  const produceGuide = root.querySelector('#day-produce-guide');
  const advice = root.querySelector('#day-summary-advice');
  const miniMeters = root.querySelector('#store-mini-meters');
  const fatGroup = root.ownerDocument.createElement('div');
  const carbGroup = root.ownerDocument.createElement('div');
  fatGroup.className = carbGroup.className = 'day-nutrient-group';
  const plan = createStorePlan(storeProducts);
  const updateStore = startStoreCatalog(root, plan, render);
  const nutrientCards = new Map(dailyNutrients.map(({ key, label }) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.nutrient = key;
    card.querySelector('h3').textContent = label;
    if (key === 'fat') cards.append(fatGroup);
    if (key === 'carbs') cards.append(carbGroup);
    if (key === 'kcal') {
      const portions = root.ownerDocument.createElement('div');
      portions.className = 'day-energy-portions';
      const actual = card.querySelector('.day-nutrient-eaten');
      actual.before(portions);
      portions.append(actual, energyPlan);
      energySlot.append(card);
    } else if (['fat', 'transFat', 'unsaturatedFat'].includes(key)) fatGroup.append(card);
    else if (key === 'carbs' || key === 'freeSugar') carbGroup.append(card);
    else cards.append(card);
    if (key === 'transFat' || key === 'unsaturatedFat') {
      card.querySelector('.day-meter-threshold').hidden = true;
      return [key, { card }];
    }
    const mini = root.ownerDocument.createElement('div');
    const miniLabel = root.ownerDocument.createElement('span');
    const miniValue = root.ownerDocument.createElement('strong');
    const miniBar = root.ownerDocument.createElement('i');
    mini.className = 'store-mini-meter';
    mini.dataset.nutrient = key;
    miniLabel.textContent = { kcal: 'ккал', protein: 'Белки', fat: 'Жиры', carbs: 'Углев.', freeSugar: 'Сахар' }[key];
    mini.append(miniLabel, miniValue, miniBar);
    miniMeters.append(mini);
    return [key, { card, mini, miniValue }];
  }));
  let sugarWasAbove = false;

  function render() {
    const estimate = calculator.getEstimate();
    const planned = plan.entries();
    const school = plate.entries().map(dish => schoolProduce.get(dish.image) === 'fruit'
      ? { ...dish, freeSugar: 0 } : dish);
    const eaten = [...school, ...plan.eatenEntries()];
    const entries = [...eaten, ...planned];
    const rows = dailyNutrition(entries, estimate);
    const actualByNutrient = planned.length
      ? new Map(dailyNutrition(eaten, null).map(row => [row.key, row]))
      : new Map();
    const plannedEnergy = planned.length ? dailyNutrition(planned, null).find(row => row.key === 'kcal') : null;
    const planValue = plannedEnergy?.value;
    energyPlan.textContent = planValue === null
      ? 'В плане: нет данных о ккал'
      : `В плане: ${plannedEnergy?.incomplete ? '≥ ' : ''}${number.format(planValue ?? 0)} ккал`;
    const fat = rows.find(row => row.key === 'fat');
    const sugar = rows.find(row => row.key === 'freeSugar');
    const sugarAbove = sugar.state.endsWith('above');
    const possibleSugar = entries.reduce((sum, item) => sum + (item.freeSugarMax ?? 0), 0);
    const sugarEstimate = (sugar.value ?? 0) + possibleSugar;
    const estimateReachesLimit = sugar.max !== null && possibleSugar > 0 && sugarEstimate >= sugar.max;
    const possibleTransFat = entries.reduce((sum, item) => sum + (item.transFatMax ?? 0), 0);
    const knownTransFat = entries.reduce((sum, item) => sum + (item.transFat ?? 0), 0);
    const missingTransFat = entries.some(item =>
      !Number.isFinite(item.transFat) && !Number.isFinite(item.transFatMax));
    const { fruit, vegetable } = produceTotals(entries);
    const age = calculator.getAge();
    const produceWeight = fruit + vegetable;
    const produceMinimum = age === 9 ? 350 : 400;
    const produceAge = age === 9 ? 'для 6–9 лет' : 'с 10 лет';
    const remainingProduce = produceMinimum - produceWeight;
    const produceStatus = remainingProduce > 0
      ? `До минимума ${number.format(remainingProduce)} г.`
      : 'Минимум набран.';
    produceTotal.textContent = `Отмечено ${number.format(produceWeight)} г · фрукты и ягоды ${number.format(fruit)} г · овощи ${number.format(vegetable)} г`;
    produceGuide.textContent = `ВОЗ ${produceAge} рекомендует не менее ${produceMinimum} г в день суммарно. Это нижний ориентир. ${produceStatus}`;
    profileNote.hidden = estimate !== null;
    partialNote.hidden = !rows.some(row => row.key !== 'transFat' && row.key !== 'unsaturatedFat' && row.incomplete);
    planNote.hidden = planned.length === 0;
    updateStore(sugar, sugarEstimate, planned.reduce((count, item) => count + item.count, 0));

    for (const row of rows) {
      const { card, mini, miniValue } = nutrientCards.get(row.key);
      card.dataset.state = row.state;
      if (mini) mini.dataset.state = row.state;
      if (row.key === 'freeSugar') {
        const estimateFill = row.max !== null && possibleSugar > 0 ? Math.min(100, sugarEstimate / row.max * 100) : 0;
        for (const element of [card, mini]) {
          element.style.setProperty('--nutrient-estimate', `${estimateFill}%`);
          if (!sugarAbove) delete element.dataset.sugarAlert;
          else if (!sugarWasAbove) element.dataset.sugarAlert = 'true';
        }
      }
      const prefix = planned.length ? 'С планом: ' : 'Съедено: ';
      const hasTransFatEstimate = row.key === 'transFat' && possibleTransFat > 0;
      const noValue = row.key === 'freeSugar' || hasTransFatEstimate ? 'Точное количество неизвестно' : 'Нет данных';
      card.querySelector('.day-nutrient-value').textContent = row.value === null
        ? noValue : `${prefix}${row.incomplete ? '≥ ' : ''}${number.format(row.value)} ${row.unit}`;
      const actual = card.querySelector('.day-nutrient-eaten');
      const actualRow = actualByNutrient.get(row.key);
      actual.hidden = !actualRow;
      if (actualRow) {
        const hasEatenEstimate = row.key === 'transFat' && eaten.some(item => Number.isFinite(item.transFatMax));
        actual.textContent = actualRow.value === null
          ? (hasEatenEstimate ? 'Съедено: точное количество неизвестно' : 'Съедено: нет данных')
          : `Съедено: ${actualRow.incomplete ? '≥ ' : ''}${number.format(actualRow.value)} ${row.unit}`;
      }
      const target = card.querySelector('.day-nutrient-target');
      const meter = card.querySelector('.day-nutrient-meter');
      target.hidden = row.max === null;
      meter.hidden = row.max === null || (row.value === null && row.key !== 'freeSugar' && !hasTransFatEstimate);
      if (row.min !== null) {
        const range = row.min === row.max ? number.format(row.max)
          : `${number.format(row.min)}–${number.format(row.max)}`;
        if (row.key === 'transFat') {
          target.textContent = `Ориентир ВОЗ (1%) · не более ${number.format(row.max)} г`;
          const estimateFill = hasTransFatEstimate ? Math.min(100, (knownTransFat + possibleTransFat) / row.max * 100) : 0;
          card.style.setProperty('--nutrient-estimate', `${estimateFill}%`);
        } else {
          target.textContent = row.key === 'freeSugar' ? `Ориентир ВОЗ (10%) · меньше ${number.format(row.max)} г`
            : `Ориентир на сутки · ≈ ${range} ${row.unit}`;
        }
        const fill = `${Math.min(100, (row.value ?? 0) / row.max * 100)}%`;
        meter.style.setProperty('--nutrient-fill', fill);
        mini?.style.setProperty('--nutrient-fill', fill);
        const marker = row.guide !== null ? row.guide / row.max * 100 : Math.min(100, row.min / row.max * 100);
        meter.style.setProperty('--nutrient-threshold', `${marker}%`);
      } else {
        mini?.style.setProperty('--nutrient-fill', '0%');
      }
      if (miniValue) miniValue.textContent = row.value === null ? '—' : number.format(row.value);
      const possibleCrossing = row.key === 'freeSugar' && estimateReachesLimit &&
        !row.state.endsWith('above') && !row.state.endsWith('at-limit');
      const difference = card.querySelector('.day-nutrient-difference');
      difference.textContent = possibleCrossing
        ? 'По верхней оценке сахара могут достигнуть ориентира.' : nutrientDifference(row);
      if (row.key === 'unsaturatedFat') {
        difference.hidden = !row.incomplete || row.value === null;
        difference.textContent = 'Для части порций данных о ненасыщенных жирах нет.';
      }
      const headroom = card.querySelector('.day-nutrient-headroom');
      headroom.hidden = row.key === 'kcal' || row.state !== 'below';
      if (row.key !== 'kcal' && row.state === 'below') {
        headroom.textContent = `До верхней границы ≈ ${number.format(row.max - row.value)} г`;
      }
      if (row.key === 'freeSugar') {
        headroom.hidden = row.guide === null && possibleSugar === 0;
        const guide = row.guide === null ? '' : `Отметка 5%: ${number.format(row.guide)} г. `;
        const estimateNote = possibleSugar === 0 ? '' :
          `Известное количество вместе с оценками — до ${number.format(sugarEstimate)} г. Штриховка показывает оценку.`;
        headroom.textContent = (guide + estimateNote).trim();
      }
      if (row.key === 'transFat') {
        const notes = [];
        if (hasTransFatEstimate) {
          notes.push(`С учётом округления может добавиться ещё до ${formatUpperBound(possibleTransFat)} г. Штриховка показывает эту оценку.`);
        }
        if (missingTransFat && (hasTransFatEstimate || row.value !== null)) {
          notes.push('Для части порций данных о трансжирах нет.');
        }
        headroom.hidden = notes.length === 0;
        headroom.textContent = notes.join(' ');
      }
    }
    sugarWasAbove = sugarAbove;

    if (sugarAbove || sugar.state.endsWith('at-limit')) {
      advice.textContent = 'По известным данным порции уже достигают ориентира по свободным сахарам. Попробуй убрать сладкий продукт из плана или сравнить его с порцией цельного фрукта.';
    } else if (estimateReachesLimit) {
      advice.textContent = 'Свободные сахара могут достигнуть ориентира. Оценка учитывает данные об общих сахарах или углеводах с этикеток. Сравни меньшую порцию сладкого с цельным фруктом.';
    } else if (fat.state.endsWith('above') || (fat.state === 'within' && fat.difference <= fat.max * 0.15)) {
      advice.textContent = 'По жирам ты уже близко к верхней границе или выше неё. Если выбираешь следующую порцию, сравни, сколько жира и белка в каждом блюде. Даже при оставшихся ккал блюда с одинаковой калорийностью по-разному меняют БЖУ.';
    } else if (fat.incomplete) {
      advice.textContent = 'Для части блюд количество жиров неизвестно. Для сравнения посмотри на этикетку или спроси состав блюда в столовой.';
    } else {
      advice.textContent = 'Сравни две порции по ккал и БЖУ. Например, сок в основном добавляет углеводы, а печенье — ещё и жиры. Так можно понять, как следующий выбор изменит рацион.';
    }
  }

  root.querySelector('#day-summary-calculate').addEventListener('click', () => calculator.showScreen('energy'));
  return render;
}

function startPage(root, embeddedImages = {}) {
  const plate = createSchoolPlate(root.ownerDocument.defaultView);
  const calculator = startCalculator(root, name => {
    if (name === 'recommendations') renderDaySummary();
  });
  const renderDaySummary = startDaySummary(root, plate, calculator);
  const recommendationsTab = root.querySelector('[data-screen="recommendations"]');
  const summaryButton = root.querySelector('#open-day-summary');
  const summaryAction = root.querySelector('#day-summary-action');
  const summaryHint = root.querySelector('#recommendations-hint');
  const menuList = root.querySelector('#menu-list');
  const plateGroupsContainer = root.querySelector('#plate-groups');
  const emptyPlate = root.querySelector('#plate-empty');
  const total = root.querySelector('#total');
  const partialTotal = root.querySelector('#partial-total');
  const status = root.querySelector('#status');
  const categoryControl = root.querySelector('#dish-category');
  const search = root.querySelector('#dish-search');
  const searchStatus = root.querySelector('#search-status');
  const menuTemplate = root.querySelector('#menu-item');
  const plateTemplate = root.querySelector('#plate-item');
  const plateGroupTemplate = root.querySelector('#plate-group-item');
  const mealButtons = root.querySelectorAll('[data-meal-choice]');
  const menuHero = root.querySelector('#menu-hero');
  const activeMeal = root.querySelector('#active-meal');
  const mealSwitcher = root.querySelector('.meal-switcher');
  const mealCovers = new Map([...menuHero.querySelectorAll('[data-cover]')].map(cover => [cover.dataset.cover, cover]));
  const lightPass = menuHero.querySelector('.meal-light-pass');
  const lightWash = menuHero.querySelector('.meal-light-wash');
  const plateHeading = root.querySelector('#plate-title');
  const plateCount = root.querySelector('#plate-count');
  const plateJump = root.querySelector('#plate-jump');
  const jumpTotal = root.querySelector('#plate-jump-total');
  const portionButtons = [];
  const plateRows = new Map();
  const plateGroups = new Map();
  const selectedOptions = new Map(plate.entries().map(({ id }) => [id, plate.option(id)]));
  let expandedMeal = 'breakfast';
  let reviewState = 'editing';
  let finishRequest = null;

  function showReviewState(state, hasEntries) {
    reviewState = state;
    const confirmed = state === 'confirmed';
    const finishing = state === 'finishing';
    recommendationsTab.disabled = !confirmed;
    summaryButton.disabled = !hasEntries && !confirmed;
    summaryButton.dataset.ready = String(confirmed);
    summaryButton.setAttribute('aria-busy', String(finishing));
    summaryAction.textContent = confirmed ? 'К рекомендациям' : 'Всё добавил';
    summaryHint.textContent = confirmed ? 'Твой итог и варианты следующей порции'
      : hasEntries ? 'Нажми, когда отметишь всё съеденное' : 'Добавь блюда, которые уже съел';
  }

  summaryButton.addEventListener('click', async () => {
    if (reviewState === 'confirmed') {
      calculator.showScreen('recommendations');
      return;
    }
    if (reviewState === 'finishing' || !plate.entries().length) return;
    const request = Symbol();
    finishRequest = request;
    showReviewState('finishing', true);
    setExpandedPlateMeal(null);
    const animations = plateGroupsContainer.getAnimations?.({ subtree: true }) ?? [];
    await Promise.allSettled(animations.map(animation => animation.finished));
    if (finishRequest !== request) return;
    finishRequest = null;
    showReviewState('confirmed', true);
    status.textContent = 'Рекомендации доступны.';
  });

  root.querySelector('#continue-without-school').addEventListener('click', () => {
    showReviewState('confirmed', false);
    calculator.showScreen('recommendations');
  });

  for (const category of Object.keys(catalogData.schoolCategories)) {
    categoryControl.add(new Option(category, category));
  }

  for (const mealButton of mealButtons) {
    const meal = mealButton.dataset.mealChoice;
    const group = plateGroupTemplate.content.firstElementChild.cloneNode(true);
    group.dataset.meal = meal;
    const summary = group.querySelector('.plate-group-summary');
    const name = group.querySelector('.plate-group-name');
    const subtotal = group.querySelector('.plate-group-total');
    const list = group.querySelector('.plate-list');
    const thumbnails = group.querySelector('.plate-group-thumbnails');
    name.textContent = mealButton.textContent.trim();
    list.id = `plate-dishes-${meal}`;
    summary.setAttribute('aria-controls', list.id);
    summary.addEventListener('click', () => {
      if (reviewState !== 'finishing') setExpandedPlateMeal(expandedMeal === meal ? null : meal);
    });
    plateGroups.set(meal, { group, summary, subtotal, list, thumbnails });
    plateGroupsContainer.append(group);
  }

  function dishImage(dish) {
    const filename = dish.image ?? 'placeholder-food.webp';
    return embeddedImages[filename] ?? `assets/${filename}`;
  }

  function dishDetails(dish) {
    const grams = dish.grams == null ? 'Масса не указана' : `${number.format(dish.grams)} г`;
    const kcal = dish.kcal == null ? 'ккал не указаны' : `${number.format(dish.kcal)} ккал`;
    return `${grams} · ${kcal}`;
  }

  function plateTotalLabel() {
    if (plate.hasUnknownEnergy() && plate.entries().every(dish => dish.kcal == null)) {
      return 'Калорийность выбранных порций не указана.';
    }
    const total = number.format(plate.totalKcal());
    return plate.hasUnknownEnergy() ? `Известно ${total} ккал. Для части порций ккал не указаны.` : `Итого ${total} ккал.`;
  }

  function syncPlateGroup(meal, group) {
    const expanded = meal === expandedMeal;
    group.summary.setAttribute('aria-expanded', expanded);
    group.list.hidden = !expanded;
    group.thumbnails.hidden = expanded;
  }

  function measureGroupImages(group) {
    const images = group.group.querySelectorAll('img[data-dish]');
    return new Map([...images].map(image => [image.dataset.dish, visibleRect(image)]).filter(([, rect]) => rect));
  }

  function moveGroupImages(group, before, expanded) {
    const nextImages = expanded
      ? group.list.querySelectorAll('.plate-image')
      : group.thumbnails.querySelectorAll('img');
    for (const [index, image] of [...nextImages].entries()) {
      const start = before.get(image.dataset.dish);
      const end = visibleRect(image);
      if (!start || !end) continue;
      const scale = start.width / end.width;
      playMotion(image, [
        { transform: `translate(${start.left - end.left}px, ${start.top - end.top}px) scale(${scale})` },
        { transform: 'translate(0, 0) scale(1)' },
      ], { duration: 390, delay: Math.min(index, 6) * 17, fill: 'backwards', easing: 'cubic-bezier(.22,.75,.22,1)' });
    }

    if (!expanded) {
      playMotion(group.group.querySelector('.plate-group-paint'), [
        { clipPath: 'polygon(0 100%, 0 100%, 0 100%, 0 100%)' },
        { clipPath: 'polygon(0 0, 0 100%, 100% 100%, 0 0)', offset: 0.53 },
        { clipPath: 'polygon(0 0, 0 100%, 100% 100%, 100% 0)' },
      ], { duration: 440, delay: 370, fill: 'backwards', easing: 'ease-in-out' });
      playMotion(group.group.querySelector('.plate-group-caption'), [
        { opacity: 0, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 190, delay: 800, fill: 'backwards', easing: 'ease-out' });
    }
  }

  function setExpandedPlateMeal(meal) {
    if (expandedMeal === meal) return;
    const changing = [expandedMeal, meal].filter(id => id && !plateGroups.get(id).group.hidden);
    const snapshots = motionAllowed()
      ? changing.map(id => [id, measureGroupImages(plateGroups.get(id))])
      : [];
    expandedMeal = meal;
    for (const [id, group] of plateGroups) {
      for (const animation of group.group.getAnimations?.({ subtree: true }) ?? []) animation.cancel();
      syncPlateGroup(id, group);
    }
    for (const [id, before] of snapshots) moveGroupImages(plateGroups.get(id), before, id === meal);
  }

  function transitionMeals(previous, next, opacities) {
    const direction = mealOrder.indexOf(next) > mealOrder.indexOf(previous) ? 1 : -1;
    // Both frames fill the banner. Their weights always add up to one.
    for (const [meal, cover] of mealCovers) {
      playMotion(cover, [{ opacity: opacities.get(meal) }, { opacity: meal === next ? 1 : 0 }],
        { duration: 790, easing: 'ease-in-out' });
    }

    const incoming = mealCovers.get(next);
    const photo = incoming.firstElementChild;
    const initialPose = opacities.get(next) > 0.01
      ? getComputedStyle(photo).transform
      : `translateX(${direction * 10}px) scale(1.04)`;
    playMotion(photo, [
      { transform: initialPose },
      { transform: 'translateX(0) scale(1)' },
    ], { duration: 890, easing: 'ease-out' });

    const left = -lightPass.offsetWidth - 2;
    const right = menuHero.clientWidth + 2;
    const from = direction > 0 ? left : right;
    const to = direction > 0 ? right : left;
    const lightFrame = (offset, opacity) => ({
      transform: `translateX(${from + (to - from) * offset}px)`, offset, opacity,
    });
    playMotion(lightPass, [
      lightFrame(0, 0), lightFrame(0.18, 0.66), lightFrame(0.50, 0.9),
      lightFrame(0.83, 0.72), lightFrame(1, 0),
    ], { duration: 930, easing: 'linear' });
    playMotion(lightWash, [
      { opacity: Number(getComputedStyle(lightWash).opacity) },
      { opacity: 0.56, offset: 0.46 },
      { opacity: 0 },
    ], { duration: 980, easing: 'ease-in-out' });

    rollIn(activeMeal, direction, 520);
    for (const [index, row] of [...menuList.children].slice(0, 7).entries()) {
      playMotion(row, [
        { opacity: 0.4, transform: `translateX(${direction * 14}px) translateY(8px)` },
        { opacity: 1, transform: 'translate(0, 0)' },
      ], { duration: 430, delay: Math.min(index, 6) * 32 + 65, fill: 'backwards', easing: 'cubic-bezier(.18,.75,.22,1)' });
    }
  }

  function showMeal(mealId) {
    const previousMeal = menuHero.dataset.meal;
    const changed = previousMeal !== mealId;
    const opacities = changed && motionAllowed()
      ? new Map([...mealCovers].map(([key, cover]) => [key, Number(getComputedStyle(cover).opacity)]))
      : null;
    menuHero.dataset.meal = mealId;
    mealSwitcher.style.setProperty('--tab-index', mealOrder.indexOf(mealId));
    activeMeal.textContent = `на ${meals[mealId].label.toLowerCase()}`;
    for (const button of mealButtons) {
      button.setAttribute('aria-pressed', button.dataset.mealChoice === mealId);
    }
    renderCatalog();
    if (reviewState === 'editing') setExpandedPlateMeal(mealId);
    if (opacities) transitionMeals(previousMeal, mealId, opacities);
  }

  function renderCatalog() {
    const mealId = menuHero.dataset.meal;
    const query = search.value.trim();
    const candidates = query ? findDishes(query) : dishCatalog;
    const matches = categoryControl.value ? candidates.filter(dish => dish.category === categoryControl.value) : candidates;
    searchStatus.textContent = matches.length
      ? `Блюд: ${number.format(matches.length)}`
      : 'Ничего не найдено. Попробуй другое название или категорию «Все блюда».';
    const rows = root.ownerDocument.createDocumentFragment();
    portionButtons.length = 0;
    let category = '';
    for (const dish of matches) {
      if (!query && !categoryControl.value && dish.category !== category) {
        category = dish.category;
        const group = root.ownerDocument.createElement('li');
        const heading = root.ownerDocument.createElement('h3');
        group.className = 'catalog-category';
        group.setAttribute('role', 'presentation');
        heading.textContent = category;
        group.append(heading);
        rows.append(group);
      }
      const id = `${mealId}:${dish.id}`;
      const row = menuTemplate.content.firstElementChild.cloneNode(true);
      const art = row.querySelector('.dish-image');
      art.src = dishImage(dish);
      row.querySelector('.dish-name').textContent = dish.name;
      const details = row.querySelector('.dish-details');
      const picker = row.querySelector('.dish-option');
      const macros = row.querySelector('.dish-macros');
      const optionLabels = dish.portions.map(dishDetails);
      let option = selectedOptions.get(id) ?? 0;
      details.textContent = optionLabels[option];
      renderDishMacros(macros, dish.portions[option]);
      if (dish.portions.length > 1) {
        picker.hidden = false;
        details.hidden = true;
        picker.setAttribute('aria-label', `Вес и состав порции — ${dish.name}`);
        for (const [index, label] of optionLabels.entries()) {
          picker.add(new Option(label, index));
        }
        picker.value = option;
        picker.addEventListener('change', () => {
          option = Number(picker.value);
          selectedOptions.set(id, option);
          renderDishMacros(macros, dish.portions[option]);
          const portion = plate.portion(id);
          if (portion === undefined) return;
          plate.addDish(dish, option, mealId, portion);
          renderPlate(id);
          status.textContent = `Порция изменена. ${plateTotalLabel()}`;
        });
      }

      for (const button of row.querySelectorAll('button')) {
        const portion = Number(button.dataset.portion);
        const portionLabel = button.textContent;
        button.setAttribute('aria-label', `${portionLabel} — ${dish.name}`);
        button.addEventListener('click', () => {
          const previous = plate.portion(id);
          if (previous === portion) return;
          plate.addDish(dish, option, mealId, portion);
          setExpandedPlateMeal(mealId);
          const item = renderPlate(id);
          const flying = previous === undefined && flyToPlate(root, art, item, plateJump, portion);
          if (!flying) showLanding(item);
          const entry = plate.entries().find(entry => entry.id === id);
          status.textContent = `${dish.name}: ${dishDetails(entry)}. ${plateTotalLabel()}`;
        });
        portionButtons.push({ button, id, portion });
      }

      rows.append(row);
    }
    menuList.replaceChildren(rows);
    updatePortionButtons();
  }

  function updatePortionButtons() {
    for (const { button, id, portion } of portionButtons) {
      button.setAttribute('aria-pressed', plate.portion(id) === portion);
    }
  }

  function renderPlate(changedId) {
    const entries = plate.entries();
    const hasEntries = entries.length > 0;
    finishRequest = null;
    showReviewState('editing', hasEntries);
    const incomplete = plate.hasUnknownEnergy();
    const hasKnownEnergy = !incomplete || entries.some(dish => dish.kcal != null);
    const totalLabel = hasKnownEnergy ? number.format(plate.totalKcal()) : '—';
    if (total.textContent !== totalLabel) {
      total.textContent = totalLabel;
      playMotion(total, [
        { transform: 'translateY(12px)', clipPath: 'inset(0 0 45% 0)', opacity: 0.5 },
        { transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)', opacity: 1 },
      ], { duration: 440, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
    emptyPlate.hidden = hasEntries;
    partialTotal.hidden = !incomplete;
    plateCount.hidden = !hasEntries;
    plateJump.hidden = !hasEntries;
    plateCount.textContent = number.format(entries.length);
    plateCount.setAttribute('aria-label', `Количество блюд: ${entries.length}`);
    jumpTotal.textContent = hasKnownEnergy ? `${incomplete ? '≥ ' : ''}${totalLabel} ккал` : 'Ккал не указаны';
    for (const [id, row] of plateRows) {
      if (plate.portion(id) === undefined) {
        row.remove();
        plateRows.delete(id);
      }
    }
    updatePortionButtons();

    for (const [meal, group] of plateGroups) {
      const selected = entries.filter(dish => dish.meal === meal);
      group.group.hidden = selected.length === 0;
      syncPlateGroup(meal, group);
      if (!selected.length) continue;
      const kcal = selected.reduce((sum, dish) => sum + (dish.kcal ?? 0), 0);
      const qualifier = selected.some(dish => dish.kcal == null) ? '≥ ' : '';
      group.subtotal.textContent = selected.some(dish => dish.kcal != null)
        ? `${qualifier}${number.format(kcal)} ккал` : 'Ккал не указаны';
      for (const [index, dish] of selected.entries()) {
        const row = plateRows.get(dish.id) ?? createPlateRow(dish);
        row.querySelector('.plate-details').textContent = dishDetails(dish);
        row.querySelector('.plate-portion').value = plate.portion(dish.id);
        if (group.list.children[index] !== row) group.list.insertBefore(row, group.list.children[index] ?? null);
      }

      const thumbnailKey = selected.map(dish => dish.id).join(' ');
      if (group.thumbnails.dataset.dishes !== thumbnailKey) {
        const photos = selected.map(dish => {
          const photo = root.ownerDocument.createElement('img');
          photo.alt = '';
          photo.src = dishImage(dish);
          photo.dataset.dish = dish.id;
          return photo;
        });
        group.thumbnails.replaceChildren(...photos);
        group.thumbnails.dataset.dishes = thumbnailKey;
        group.thumbnails.style.setProperty('--thumbnail-count', selected.length);
      }
    }
    return plateRows.get(changedId);
  }

  function createPlateRow(dish) {
    const row = plateTemplate.content.firstElementChild.cloneNode(true);
    plateRows.set(dish.id, row);
    const image = row.querySelector('.plate-image');
    image.src = dishImage(dish);
    image.dataset.dish = dish.id;
    row.querySelector('.plate-dish').textContent = dish.name;
    const portionPicker = row.querySelector('.plate-portion');
    portionPicker.setAttribute('aria-label', `Порция — ${dish.name}`);
    portionPicker.addEventListener('change', () => {
      plate.setPortion(dish.id, Number(portionPicker.value));
      showLanding(renderPlate(dish.id));
      status.textContent = `Порция изменена. ${plateTotalLabel()}`;
    });
    const removeButton = row.querySelector('button');
    removeButton.setAttribute('aria-label', `Убрать — ${dish.name}`);
    removeButton.addEventListener('click', () => {
      const selectedPortion = plate.portion(dish.id);
      plate.remove(dish.id);
      renderPlate();
      const previousButton = portionButtons.find(item => item.id === dish.id && item.portion === selectedPortion);
      const group = plateGroups.get(dish.meal);
      const focusTarget = previousButton?.button || (!group.group.hidden && group.summary) ||
        plateGroupsContainer.querySelector('.plate-group:not([hidden]) .plate-group-summary') ||
        root.querySelector('[data-meal-choice][aria-pressed="true"]');
      focusTarget.focus();
      status.textContent = `${dish.name} убрано. ${plateTotalLabel()}`;
    });
    return row;
  }

  for (const button of mealButtons) {
    button.addEventListener('click', () => showMeal(button.dataset.mealChoice));
  }
  categoryControl.addEventListener('change', renderCatalog);
  search.addEventListener('input', () => {
    if (search.value.trim()) categoryControl.value = '';
    renderCatalog();
  });
  search.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !search.value) return;
    search.value = '';
    renderCatalog();
  });
  plateJump.addEventListener('click', () => {
    plateHeading.focus({ preventScroll: true });
    plateHeading.scrollIntoView({ block: 'center', behavior: motionAllowed() ? 'smooth' : 'instant' });
  });
  const restoredMeal = plate.entries()[0]?.meal;
  showMeal(restoredMeal ?? 'breakfast');
  if (restoredMeal) {
    renderPlate();
    calculator.showScreen('menu');
  }
}

if (typeof document !== 'undefined') {
  startPage(document.getElementById('my-day-preview') || document.body);
} else {
  module.exports = { createPlate, createSchoolPlate, createStorePlan, dailyNutrition, estimateEnergy, findDishes, formatDishMacros, produceTotals };
}
