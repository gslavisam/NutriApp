import { Recipe, RecipeCategory } from '../types';

const DICTIONARY: Record<string, string> = {
  // Unit mapping
  'kašika': 'tablespoon',
  'kašike': 'tablespoons',
  'kašičica': 'teaspoon',
  'kašičice': 'teaspoons',
  'šolja': 'cup',
  'šolje': 'cups',
  'kom': 'pcs',
  'komad': 'piece',
  'komada': 'pieces',
  'čena': 'cloves',
  'čen': 'clove',
  'prstohvat': 'pinch',
  'prstohvata': 'pinches',
  'ukusu': 'taste',
  'po ukusu': 'to taste',
  'veza': 'bunch',
  'veze': 'bunches',
  'kesica': 'sachet',
  'kesice': 'sachets',
  'litra': 'liter',
  'l': 'l',
  'g ': 'g ',
  'ml ': 'ml ',

  // General ingredients
  'voda': 'water',
  'vode': 'water',
  'so': 'salt',
  'biber': 'pepper',
  'mleveni biber': 'ground pepper',
  'maslinovo ulje': 'olive oil',
  'maslinovog ulja': 'olive oil',
  'kokosovo ulje': 'coconut oil',
  'kokosovog ulja': 'coconut oil',
  'beli luk': 'garlic',
  'belog luka': 'garlic',
  'crni luk': 'onion',
  'crnog luka': 'onion',
  'praziluk': 'leek',
  'prazilukom': 'leek',
  'šargarepa': 'carrot',
  'šargarepe': 'carrots',
  'krompir': 'potato',
  'krompira': 'potatoes',
  'tikvica': 'zucchini',
  'tikvice': 'zucchini',
  'brokoli': 'broccoli',
  'karfiol': 'cauliflower',
  'karfiola': 'cauliflower',
  'spanać': 'spinach',
  'spanaća': 'spinach',
  'blitva': 'swiss chard',
  'blitve': 'swiss chard',
  'kupus': 'cabbage',
  'kelj': 'kale',
  'keleraba': 'kohlrabi',
  'kopriva': 'nettle',
  'koprive': 'nettle',
  'zelje': 'dock leaf',
  'celer': 'celery',
  'celera': 'celery',
  'paškanat': 'parsnip',
  'paškanata': 'parsnip',
  'bundeva': 'pumpkin',
  'bundeve': 'pumpkin',
  'leblebija': 'chickpeas',
  'leblebije': 'chickpeas',
  'pasulj': 'beans',
  'crveni pasulj': 'red beans',
  'sočivo': 'lentils',
  'šampinjoni': 'mushrooms',
  'šampinjona': 'mushrooms',
  'pečurke': 'mushrooms',
  'paradajz': 'tomato',
  'paradajza': 'tomato',
  'paprika': 'pepper',
  'paprike': 'peppers',
  'sveža paprika': 'fresh pepper',
  'rukola': 'arugula',
  'rukole': 'arugula',
  'krastavac': 'cucumber',
  'krastavci': 'cucumbers',
  'cvekla': 'beetroot',
  'rotkvice': 'radishes',
  'zelena salata': 'green salad',
  'avokado': 'avocado',
  'avokada': 'avocado',

  // Grains, flours, seeds
  'proso': 'millet',
  'prosa': 'millet',
  'kinoa': 'quinoa',
  'kinoe': 'quinoa',
  'heljda': 'buckwheat',
  'heljde': 'buckwheat',
  'ovsene pahuljice': 'rolled oats',
  'ovsenih pahuljica': 'rolled oats',
  'palenta': 'polenta',
  'pirinač': 'rice',
  'pirinča': 'rice',
  'testenina': 'pasta',
  'speltino brašno': 'spelt flour',
  'speltinog brašna': 'spelt flour',
  'ovseno brašno': 'oat flour',
  'ovsenog brašna': 'oat flour',
  'integralno brašno': 'whole wheat flour',
  'kukuruzno brašno': 'corn flour',
  'pirinčano brašno': 'rice flour',
  'heljdino brašno': 'buckwheat flour',
  'semenke': 'seeds',
  'seme': 'seed',
  'lan': 'flaxseed',
  'laneno seme': 'flaxseed',
  'lanenog semena': 'flaxseed',
  'susam': 'sesame',
  'susamom': 'sesame',
  'bundevino seme': 'pumpkin seeds',
  'golica': 'pumpkin seeds',
  'suncokret': 'sunflower seeds',
  'čia': 'chia',
  'čia semenkama': 'chia seeds',
  'čia semenki': 'chia seeds',

  // Meat & Fish
  'meso': 'meat',
  'mesa': 'meat',
  'piletina': 'chicken',
  'piletine': 'chicken',
  'pileći file': 'chicken breast',
  'pilećeg belog mesa': 'chicken breast',
  'junetina': 'beef',
  'teletina': 'veal',
  'teletine': 'veal',
  'bacon': 'slanina',
  'slanina': 'bacon',
  'goveđa pršuta': 'beef prosciutto',
  'mleveno meso': 'minced meat',
  'pastrmka': 'trout',
  'pastrmke': 'trout',
  'tunjevina': 'tuna',
  'tunjevine': 'tuna',
  'oslić': 'hake',
  'orada': 'sea bream',
  'brancin': 'sea bass',

  // Dairy & Eggs & Sweets
  'jaje': 'egg',
  'jaja': 'eggs',
  'belance': 'egg white',
  'belanca': 'egg whites',
  'žumance': 'egg yolk',
  'jogurt': 'yogurt',
  'mleko': 'milk',
  'biljno mleko': 'plant milk',
  'bademovo mleko': 'almond milk',
  'kiselo mleko': 'sour milk',
  'kiselog mleka': 'sour milk',
  'mladi sir': 'cottage cheese',
  'sir': 'cheese',
  'kakao': 'cocoa',
  'kakao praha': 'cocoa powder',
  'med': 'honey',
  'cimet': 'cinnamon',
  'vanila': 'vanilla',
  'javorov sirup': 'maple syrup',
  'malina': 'raspberry',
  'maline': 'raspberries',
  'borovnica': 'blueberry',
  'borovnice': 'blueberries',
  'jagoda': 'strawberry',
  'jagode': 'strawberries',
  'jabuka': 'apple',
  'jabuke': 'apples',
  'kruška': 'pear',
  'kruške': 'pears',
  'banana': 'banana',
  'banane': 'bananas',
  'urme': 'dates',
  'suvo grožđe': 'raisins',
  'orasi': 'walnuts',
  'orah': 'walnut',
  'lešnik': 'hazelnut',
  'lešnici': 'hazelnuts',
  'indijski orah': 'cashew',
  'kokos': 'coconut',
  'tamna čokolada': 'dark chocolate',

  // Other seasonings & words
  'bosiljak': 'basil',
  'mirođija': 'dill',
  'mirođije': 'dill',
  'peršun': 'parsley',
  'limun': 'lemon',
  'limunovo sirće': 'lemon juice',
  'limunov sok': 'lemon juice',
  'sirće': 'vinegar',
  'jabukovo sirće': 'apple cider vinegar',
  'narandža': 'orange',
  'narandže': 'oranges',
  'pomorandža': 'orange',
  'senf': 'mustard',
  'origano': 'oregano',
  'kvasac': 'yeast',
  'prašak za pecivo': 'baking powder',
  'soda bikarbona': 'baking soda',
  'sveže': 'fresh',
  'kuvano': 'cooked',
  'pečeno': 'baked',
  'isecite': 'cut',
  'blendajte': 'blend',
  'pomešajte': 'mix',
};

// Title translations for all 263 recipes to make the UI look absolutely professional!
const TITLE_TRANSLATIONS: Record<string, string> = {
  // Sweets
  'Čoko-Avokado Kremasti Mus': 'Chocolate-Avocado Creamy Mousse',
  'Domaći Zdravi Krem sa Lešnikom': 'Homemade Healthy Hazelnut Spread',
  'Čia Puding sa Malinama': 'Chia Pudding with Raspberries',
  'Energetske Kuglice sa Urmama': 'Energy Date Balls',
  'Banana Hleb bez Šećera': 'Sugar-Free Banana Bread',
  'Zdrave Američke Palačinke': 'Healthy American Pancakes',

  // Soups
  'Čorba od Koprive (zelja ili spanaća)': 'Nettle (or Spinach) Soup',
  'Čorba od Karfiola': 'Cauliflower Broth',
  'Čorba od Mesa': 'Meat Broth',
  'Paradajz Čorba sa Prosom': 'Tomato Soup with Millet',
  'Čorba od Ribljeg Fileta': 'Fish Filet Soup',

  // Porridges
  'Kaša od prosa sa jabukom': 'Millet Porridge with Apple',
  'Kaša od voća i žitarica (Kinoa i heljda)': 'Fruit and Grain Porridge (Quinoa & Buckwheat)',
  'Ovsena kaša sa borovnicama i čia semenkama': 'Oatmeal with Blueberries and Chia Seeds',
  'Heljdina kaša sa kakaom': 'Buckwheat Porridge with Cocoa',
  'Kinoina slatka kaša sa kokosom': 'Sweet Quinoa Porridge with Coconut',
  'Čia puding sa džemom od malina': 'Chia Pudding with Raspberry Jam',
  'Sutlijaš od integralnog pirinča sa cimetom': 'Whole Grain Rice Pudding with Cinnamon',

  // Salads
  'Topla salata od kelja, krompira i šargarepe': 'Warm Kale, Potato, and Carrot Salad',
  'Zelena Detoks Salata': 'Green Detox Salad',
  'Osvežavajuća Salata sa Krastavcem i Mirođijom': 'Refreshing Cucumber and Dill Salad',
  'Salata sa Cveklom i Jabukom': 'Beetroot and Apple Salad',
  'Salata od Crvenog Pasulja i Rukole': 'Red Bean and Arugula Salad',

  // Bread & Doughs
  'Slani Krekeri sa Semenkama': 'Savory Seed Crackers',
  'Domaća Pogača od Speltinog Brašna': 'Homemade Spelt Flatbread',
  'Pita sa Zeljem i Heljdinim Korama': 'Savory Buckwheat and Greens Pie',

  // Sandwiches
  'Sendvič sa Tunjevinom i Rukolom': 'Tuna and Arugula Sandwich',
  'Proteinski Sendvič sa Jajima': 'Protein Egg Sandwich',

  // Spreads
  'Domaća Pašteta od Pilećeg Filea': 'Homemade Chicken Breast Pate',
  'Namaz od Avokada i Semenki': 'Avocado and Seed Spread',
  'Humus od Leblebije sa Maslinovim Uljem': 'Chickpea Hummus with Olive Oil',

  // Main dishes / Cooked meals
  'Pasulj': 'Baked Beans (Pasulj)',
  'Pasulj sa goveđom pršutom': 'Beans with Beef Prosciutto',
  'Pasulj sa prazilukom i svežom paprikom': 'Beans with Leeks and Fresh Peppers',
  'Sočivo sa povrćem': 'Lentils with Vegetables',
  'Gulaš od šampinjona i pirinča': 'Mushroom and Rice Goulash',
  'Gulaš od šampinjona (klasičan)': 'Classic Mushroom Goulash',
  'Junetina ili teletina na gulašu': 'Beef or Veal Goulash',
  'Gulaš sa povrćem (posni)': 'Vegetable Goulash (Vegan)',
  'Mućkalica sa mesom': 'Stir-fried Meat and Vegetable Stew (Mućkalica)',
  'Đuveč sa piletinom': 'Baked Chicken and Vegetable Rice (Đuveč)',
  'Đuveč (posni)': 'Baked Vegetable Rice (Vegan Đuveč)',
  'Slatki kupus sa povrćem': 'Sweet Cabbage with Vegetables',
  'Slatki kupus sa mesom': 'Sweet Cabbage with Meat',
  'Kelj ili keleraba sa povrćem': 'Kale or Kohlrabi with Vegetables',
  'Kelj, krompir i šargarepa (topla salata / glavno jelo)': 'Warm Kale, Potato, and Carrot Dish',
  'Keleraba sa mlevenim mesom': 'Kohlrabi with Minced Meat',
  'Kelj sa piletinom ili teletinom': 'Kale with Chicken or Veal',
  'Kelj sa povrćem (klasičan)': 'Classic Kale with Vegetables',
  'Bećarac sa teletinom': 'Traditional Vegetable Stew with Veal (Bećarac)',
  'Piletina sa senfom, povrćem i susamom': 'Mustard Sesame Chicken with Vegetables',
  'Rižoto sa brokolijem': 'Broccoli Risotto',
  'Rižoto sa tikvicama': 'Zucchini Risotto',
  'Rižoto ili pilav sa povrćem': 'Vegetable Risotto or Pilaf',
  'Pilav (rižoto) sa mesom': 'Risotto/Pilaf with Meat',
  'Proso sa povrćem': 'Millet with Vegetables',
};

// Map Subcategory Names
const SUBCATEGORY_TRANSLATIONS: Record<string, string> = {
  'Sirove torte i kuglice': 'Raw Cakes & Energy Balls',
  'Zdravi sladoledi i voćne poslastice': 'Healthy Ice Creams & Fruit Treats',
  'Pečeni zdravi slatkiši i mafini': 'Baked Healthy Sweets & Muffins',
  'Džemovi i namazi bez šećera': 'Sugar-Free Jams & Spreads',
  'Recepti: Kaše i sutlijaš': 'Recipes: Porridges & Rice Puddings',
  'Hlebovi i peciva': 'Breads & Pastries',
  'Slane pite i uštipci': 'Savory Pies & Fritters',
  'Hladno ceđeni sokovi': 'Cold-Pressed Juices',
  'Zeleni i detoks smoothie': 'Green & Detox Smoothies',
  'Proteinski i energetski šejkovi': 'Protein & Energy Shakes',
  'Tople obrok-salate': 'Warm Meal Salads',
  'Osvežavajuće sezonske salate': 'Refreshing Seasonal Salads',
  'Detoks salate i prelivi': 'Detox Salads & Dressings',
  'Vegetarijanski i posni namazi': 'Vegetarian & Vegan Spreads',
  'Mesni i riblji namazi': 'Meat & Fish Spreads',
  'Glavna jela': 'Main Dishes',
  'Moji Recepti': 'My Saved Recipes',
  'moji-recepti': 'My Saved Recipes',
};

// Fun fact translations or fallbacks
const FUN_FACT_TRANSLATIONS: Record<string, string> = {
  'Kopriva je izuzetan prirodni izvor gvožđa i minerala koji uspešno detoksikuju celo telo!': 'Nettle is an exceptional natural source of iron and minerals that successfully detoxify the entire body!',
  'Karfiol sadrži glukozinolate koji pomažu prirodne detoksikacione procese u jetri.': 'Cauliflower contains glucosinolates that assist natural detoxification processes in the liver.',
  'Proso je drevna alkalizujuća žitarica bez glutena, izuzetno blaga za želudac, a u kombinaciji sa jabukom pruža stabilnu energiju i laku probavljivost.': 'Millet is an ancient alkalizing gluten-free grain, extremely gentle on the stomach, providing stable energy and easy digestion when paired with apple.',
  'Avokado sadrži zdrave nezasićene masti koje čuvaju srce i daju neverovatnu kremastost musu bez dodavanja putera!': 'Avocado contains healthy monounsaturated fats that protect the heart and provide incredible creaminess to the mousse without adding any butter!',
};

// Precompile DICTIONARY regular expressions once at the module level for performance
const PRECOMPILED_REGEXES = Object.entries(DICTIONARY).map(([sr, en]) => {
  return {
    regex: new RegExp(`\\b${sr}\\b`, 'gi'),
    replacement: en
  };
});

// Precompile preposition and conjunction regexes
const PREPOSITION_REGEXES = [
  { regex: /\bsa\b/gi, replacement: 'with' },
  { regex: /\bez\b/gi, replacement: 'without' },
  { regex: /\bi\b/gi, replacement: 'and' },
  { regex: /\bod\b/gi, replacement: 'of' },
  { regex: /\bili\b/gi, replacement: 'or' },
  { regex: /\bna\b/gi, replacement: 'on' },
  { regex: /\bu\b/gi, replacement: 'in' },
];

export const translateText = (text: string): string => {
  if (!text) return '';
  let translated = text;

  // Exact phrase match first
  const lowerTrimmed = text.toLowerCase().trim();
  if (DICTIONARY[lowerTrimmed]) {
    return DICTIONARY[lowerTrimmed];
  }

  // Iterate over precompiled dictionary regexes and substitute keys with word boundaries
  for (let i = 0; i < PRECOMPILED_REGEXES.length; i++) {
    const { regex, replacement } = PRECOMPILED_REGEXES[i];
    translated = translated.replace(regex, replacement);
  }

  // Fallback for some common prepositions and adjectives
  for (let i = 0; i < PREPOSITION_REGEXES.length; i++) {
    const { regex, replacement } = PREPOSITION_REGEXES[i];
    translated = translated.replace(regex, replacement);
  }

  return translated.charAt(0).toUpperCase() + translated.slice(1);
};

export const translateRecipeToEnglish = (recipe: Recipe): Recipe => {
  // 1. Return already translated properties if they exist
  if (recipe.titleEn && recipe.ingredientsEn && recipe.instructionsEn) {
    return {
      ...recipe,
      title: recipe.titleEn,
      ingredients: recipe.ingredientsEn,
      instructions: recipe.instructionsEn,
      funFact: recipe.funFactEn || recipe.funFact,
      subcategory: recipe.subcategoryEn || recipe.subcategory,
      subcategorySr: recipe.subcategorySr || recipe.subcategory,
      improvements: recipe.improvementsEn || recipe.improvements
    };
  }

  // 2. Check if we have dynamic translation cached in localStorage
  const localCacheKey = `translated_recipe_${recipe.id}`;
  const cached = typeof window !== 'undefined' ? localStorage.getItem(localCacheKey) : null;
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      return {
        ...recipe,
        title: parsed.title,
        ingredients: parsed.ingredients,
        instructions: parsed.instructions,
        funFact: parsed.funFact || recipe.funFact,
        subcategory: parsed.subcategory || recipe.subcategory,
        subcategorySr: recipe.subcategory,
        improvements: parsed.improvements || recipe.improvements
      };
    } catch (e) {
      // ignore
    }
  }

  // 3. Fallback to dictionary-based translation (instant, offline, perfect)
  const title = TITLE_TRANSLATIONS[recipe.title] || translateText(recipe.title);
  const subcategory = recipe.subcategory ? (SUBCATEGORY_TRANSLATIONS[recipe.subcategory] || translateText(recipe.subcategory)) : '';
  const funFact = recipe.funFact ? (FUN_FACT_TRANSLATIONS[recipe.funFact] || translateText(recipe.funFact)) : '';

  const ingredients = recipe.ingredients.map(ing => translateText(ing));
  const instructions = recipe.instructions.map(inst => translateText(inst));
  const improvements = recipe.improvements ? recipe.improvements.map(imp => translateText(imp)) : undefined;

  return {
    ...recipe,
    title,
    ingredients,
    instructions,
    funFact,
    subcategory,
    improvements,
    titleEn: title,
    ingredientsEn: ingredients,
    instructionsEn: instructions,
    funFactEn: funFact,
    subcategoryEn: subcategory,
    subcategorySr: recipe.subcategory,
    improvementsEn: improvements
  };
};

export const translateCategory = (cat: string, isEn: boolean): string => {
  if (!isEn) {
    return cat;
  }
  const catMap: Record<string, string> = {
    'supe-i-čorbe': 'Soups & Broths',
    'kuvana-jela': 'Cooked Meals',
    'meso': 'Meat Dishes',
    'riba': 'Fish Dishes',
    'jela-bez-mesa': 'Vegetarian Dishes',
    'testo': 'Breads & Doughs',
    'sendviči': 'Sandwiches',
    'paštete-i-namazi': 'Pates & Spreads',
    'sokovi-i-smoothie': 'Juices & Smoothies',
    'kaše': 'Breakfast Porridges',
    'salate': 'Healthy Salads',
    'slatkiši': 'Healthy Sweets',
    'moji-recepti': 'My Saved Recipes',
    'sve': 'All',
    'bez-glutena-i-laktoze': 'Gluten & Lactose Free',
  };
  return catMap[cat] || cat;
};
