import { RecipeCategory } from '../types';

interface CuratedImage {
  url: string;
  category: RecipeCategory;
  description: string;
  tags: string[]; // Keywords in Serbian (stems) and English
}

export const CURATED_IMAGES: CuratedImage[] = [
  // ==========================================
  // SUPE I ČORBE (Soups & Broths)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1547592165-e1d17f576555?auto=format&fit=crop&w=600&q=80',
    category: 'supe-i-čorbe',
    description: 'Vruća biljna čorba u šerpi sa začinskim biljem i povrćem',
    tags: ['supa', 'corba', 'bujon', 'potaz', 'karfiol', 'povrc', 'meso', 'soup', 'broth', 'vegetable', 'cooking', 'vruca', 'šerpa']
  },
  {
    url: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=600&q=80',
    category: 'supe-i-čorbe',
    description: 'Čorba od paradajza u crvenoj posudi sa kašikom i peršunom',
    tags: ['paradajz', 'paradajz corba', 'soup', 'tomato', 'corba', 'supa', 'crvena', 'minestrone']
  },
  {
    url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    category: 'supe-i-čorbe',
    description: 'Proključala bistra supa sa korenastim povrćem šargarepom i paškanatom',
    tags: ['kuvanje', 'bujon', 'voda', 'bistra', 'mrkva', 'sargarep', 'paskanat', 'broth', 'stew', 'cooking', 'soup']
  },
  {
    url: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80',
    category: 'supe-i-čorbe',
    description: 'Supa od kostiju (goveđi/teleći bujon) u keramičkoj posudi',
    tags: ['kosti', 'kostiju', 'supa od kostiju', 'bujon', 'kolagen', 'goved', 'telec', 'bone broth', 'broth', 'clear stock']
  },
  {
    url: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?auto=format&fit=crop&w=600&q=80',
    category: 'supe-i-čorbe',
    description: 'Gusti krem potaž od šargarepe, bundeve ili sočiva',
    tags: ['potaz', 'krem', 'sociv', 'leblebij', 'bundev', 'cvekl', 'lentils', 'pumpkin', 'soup', 'creamy', 'narandzast', 'gusti']
  },
  {
    url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    category: 'supe-i-čorbe',
    description: 'Zelena čorba od koprive, spanaća, blitve ili zelja',
    tags: ['kopriv', 'zelj', 'spanac', 'blitv', 'zelena', 'corba', 'supa', 'potaz', 'nettle', 'spinach', 'green soup']
  },
  {
    url: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=600&q=80',
    category: 'supe-i-čorbe',
    description: 'Kremasti potaž od bundeve sa semenkama bundeve',
    tags: ['bundev', 'potaz', 'krem', 'narandzast', 'pumpkin', 'squash', 'soup', 'creamy']
  },

  // ==========================================
  // KUVANA JELA (Cooked Meals & Stews)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80',
    category: 'kuvana-jela',
    description: 'Kuvani domaći pasulj, sočivo, prebranac ili varivo od graha',
    tags: ['pasulj', 'grah', 'sociv', 'leblebij', 'prebranac', 'varivo', 'beans', 'lentils', 'stew', 'chili', 'bakrač']
  },
  {
    url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    category: 'kuvana-jela',
    description: 'Kuvani integralni pirinač, rižoto ili pilav sa graškom i povrćem',
    tags: ['rizoto', 'pirinac', 'povrc', 'kinoa', 'proso', 'heljda', 'grasak', 'boranij', 'cooked', 'rice', 'risotto', 'grain']
  },
  {
    url: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80',
    category: 'kuvana-jela',
    description: 'Gulaš sa mesom, dinstani kupus, kelj ili đuveč',
    tags: ['gulas', 'kupus', 'kelj', 'paprikas', 'musaka', 'sarma', 'dinstano', 'duvec', 'muckalic', 'stew', 'goulash', 'cabbage', 'meat', 'kelerab']
  },
  {
    url: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    category: 'kuvana-jela',
    description: 'Punjene paprike, punjene tikvice ili sarmice od zelja',
    tags: ['paprik', 'punjene', 'tikvic', 'patlidzan', 'zapeceno', 'sarma', 'sarmice', 'zelj', 'stuffed peppers', 'baked zucchini', 'moussaka', 'musaka']
  },
  {
    url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    category: 'kuvana-jela',
    description: 'Lagano dinstano zeleno povrće, spanać, brokoli sa pirinčem',
    tags: ['spanac', 'blitv', 'brokoli', 'karfiol', 'boranij', 'tikvic', 'dinstano', 'rizoto', 'pilav', 'zeleno', 'spinach', 'broccoli', 'sauteed']
  },

  // ==========================================
  // MESO (Meat Dishes)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80',
    category: 'meso',
    description: 'Grilovana ćureća ili pileća prsa na gril tiganju sa povrćem',
    tags: ['piletina', 'curetina', 'belo meso', 'snicle', 'grilovano', 'rostilj', 'file', 'teletina', 'junetina', 'chicken', 'turkey', 'grilled breast']
  },
  {
    url: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    category: 'meso',
    description: 'Piletina u aromatičnom limun sosu sa biljem',
    tags: ['piletina u sosu', 'limun', 'belo meso', 'filet', 'sos', 'dinstano', 'senf', 'susam', 'chicken sauce', 'pan seared']
  },
  {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    category: 'meso',
    description: 'Ukusni pečeni juneći ili teleći biftek, šnicle ili ćevapi',
    tags: ['biftek', 'junet', 'tele', 'snicle', 'gove', 'pršut', 'cevapi', 'peceno', 'steak', 'beef', 'meat', 'roast', 'grilovano']
  },
  {
    url: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
    category: 'meso',
    description: 'Ukusne mesne ćufte od ćuretine ili junetine u crvenom paradajz sosu',
    tags: ['cufte', 'mleveno', 'paradajz', 'sos', 'fasirane', 'meatballs', 'sauce', 'fasir']
  },

  // ==========================================
  // RIBA (Fish & Seafood)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&w=600&q=80',
    category: 'riba',
    description: 'Pečeni komadi lososa ili fileti oslića sa šparglom i ruzmarinom',
    tags: ['losos', 'pastrmk', 'oslic', 'filet', 'orada', 'brancin', 'riba', 'salmon', 'fish', 'lemon', 'ruzmar']
  },
  {
    url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    category: 'riba',
    description: 'Grilovana cela orada ili brancin na papiru za pečenje sa limunom',
    tags: ['orada', 'brancin', 'pastrmk', 'riba', 'cela riba', 'mediterans', 'bareni spanac', 'grilled fish', 'whole fish', 'seabass']
  },
  {
    url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    category: 'riba',
    description: 'Tuna salata sa crvenim pasuljem, lukom i začinskim biljem',
    tags: ['tunj', 'tunjevina', 'sardin', 'konzerva', 'riblja salata', 'tuna', 'sardines', 'salad', 'pasulj']
  },

  // ==========================================
  // JELA BEZ MESA (Vegetarian / Vegan Grains & Bowls)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    category: 'jela-bez-mesa',
    description: 'Vegetarijanska kinoa, proso ili heljda činija sa avokadom, leblebijom i brokolijem',
    tags: ['kinoa', 'proso', 'heljda', 'avokado', 'leblebij', 'karfiol', 'brokoli', 'bez mesa', 'tofu', 'buddha bowl', 'vegetarian', 'vegan']
  },
  {
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    category: 'jela-bez-mesa',
    description: 'Pljeskavice od tikvica, karfiola ili leblebija pečene u rerni',
    tags: ['tikvic', 'pljeskavice', 'fasirane', 'karfiol', 'brokoli', 'omlet', 'sir', 'kozji sir', 'zucchini', 'fritters', 'veggie patties', 'jaja']
  },
  {
    url: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=600&q=80',
    category: 'jela-bez-mesa',
    description: 'Dinstani šampinjoni, vrganji ili bukovače na gril tiganju',
    tags: ['sampinjon', 'pecurk', 'bukovac', 'pecurke', 'dinstano', 'vrganj', 'mushrooms', 'sauteed']
  },

  // ==========================================
  // TESTO (Healthy Breads & Savory Pastries)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    category: 'testo',
    description: 'Domaći beskvasni integralni hleb od heljde i spelte',
    tags: ['hleb', 'hljeb', 'domaci', 'beskvasni', 'integralni', 'speltin', 'razan', 'heljdin', 'bread', 'rustic', 'wheat']
  },
  {
    url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    category: 'testo',
    description: 'Domaća beskvasna proja, mafini sa tikvicama ili pogačice od spelte',
    tags: ['proja', 'pogacice', 'zemick', 'pecivo', 'mafini slani', 'kukuruzn', 'heljd', 'buns', 'rolls', 'baked', 'cornbread']
  },
  {
    url: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=600&q=80',
    category: 'testo',
    description: 'Pita sa heljdinim korama, gibanica ili slana heljdina pita sa sirom',
    tags: ['pita', 'kore', 'heljdine kore', 'burek', 'gibanica', 'sir', 'pita sa sirom', 'pie', 'filo', 'buckwheat pastry']
  },
  {
    url: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80',
    category: 'testo',
    description: 'Hrskavi slani krekeri sa semenkama lana, susama i suncokreta',
    tags: ['krekeri', 'semenke', 'lan', 'susam', 'grickalice', 'suncokret', 'crackers', 'seeds']
  },

  // ==========================================
  // SENDVIČI (Sandwiches & Toast)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80',
    category: 'sendviči',
    description: 'Tost sa avokadom, mladim sirom ili klicama na integralnom hlebu',
    tags: ['tost', 'avokado', 'sendvic', 'namaz', 'toast', 'avocado toast', 'open sandwich', 'sir']
  },
  {
    url: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    category: 'sendviči',
    description: 'Bogat zdravi integralni sendvič sa piletinom ili tortilja wrap',
    tags: ['sendvic', 'tortilja', 'wrap', 'piletina', 'slan', 'pilecim prsima', 'sandwich', 'club sandwich']
  },

  // ==========================================
  // PAŠTETE I NAMAZI (Pates, Hummus & Dips)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80',
    category: 'paštete-i-namazi',
    description: 'Domaći humus sa maslinovim uljem i leblebijama u činiji',
    tags: ['namaz', 'pasteta', 'humus', 'leblebij', 'tahini', 'susam', 'sirni namaz', 'hummus', 'spread', 'chickpeas', 'dip']
  },
  {
    url: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80',
    category: 'paštete-i-namazi',
    description: 'Namaz od patlidžana (baba ganuš), ajvar ili namaz od suncokreta',
    tags: ['patlidzan', 'suncokret', 'baba ganus', 'ajvar', 'namaz', 'pasteta', 'tikvic', 'eggplant dip', 'spread']
  },

  // ==========================================
  // SOKOVI I SMOOTHIE (Detox Juices & Shakes)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=600&q=80',
    category: 'sokovi-i-smoothie',
    description: 'Zeleni sok od celera, krastavca, spanaća i limuna',
    tags: ['sok', 'zeleni', 'detoks', 'celer', 'krastavac', 'spanac', 'green juice', 'detox', 'celery']
  },
  {
    url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    category: 'sokovi-i-smoothie',
    description: 'Ukusni šejk ili smuti sa borovnicama, jogurtom i čia semenkama',
    tags: ['smoothie', 'borovnic', 'malin', 'sejk', 'smuti', 'voćni', 'banana', 'jagoda', 'jogurt', 'berry smoothie', 'shake']
  },
  {
    url: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80',
    category: 'sokovi-i-smoothie',
    description: 'Sveže ceđeni sok od pomorandže, limuna, đumbira ili nara',
    tags: ['pomorandz', 'nar', 'limunada', 'limun', 'sok od pomorandze', 'đumbir', 'orange juice', 'citrus']
  },

  // ==========================================
  // KAŠE (Healthy Porridges)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80',
    category: 'kaše',
    description: 'Ovsena ili zobena kaša sa jabukama, cimetom i bademima',
    tags: ['kasa', 'ovsen', 'zoben', 'jabuk', 'cimet', 'banan', 'med', 'oatmeal', 'porridge', 'palenta', 'griz', 'kinoa']
  },
  {
    url: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80',
    category: 'kaše',
    description: 'Heljdina ili kinoa slatka kaša sa borovnicama i čia semenkama',
    tags: ['kasa', 'borovnic', 'chia', 'kupin', 'malin', 'heljd', 'kinoa', 'berries', 'porridge', 'ovsene pahuljice']
  },
  {
    url: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    category: 'kaše',
    description: 'Čia puding sa džemom od malina ili jagoda u staklenoj posudi',
    tags: ['chia', 'puding', 'malin', 'chia puding', 'chia pudding', 'raspberry', 'jogurt sa chia']
  },

  // ==========================================
  // SALATE (Fresh Salads)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
    category: 'salate',
    description: 'Zelena salata sa rukolom, krastavcem i dresingom od maslinovog ulja',
    tags: ['zelena salata', 'rukol', 'spanac', 'blitv', 'salat', 'kupus salata', 'sezonska', 'jaja sa salatom', 'green salad', 'arugula']
  },
  {
    url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    category: 'salate',
    description: 'Mešana grčka ili šopska salata od paradajza, krastavca i mladog sira',
    tags: ['sopska', 'paradajz', 'krastavac', 'paprik', 'salat', 'mladi sir', 'grcka', 'mixed salad', 'cucumber', 'greek']
  },

  // ==========================================
  // SLATKIŠI (Healthy Sweets & Desserts)
  // ==========================================
  {
    url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
    category: 'slatkiši',
    description: 'Domaće sirove čokoladne kuglice (energetske bombe) od urmi i lešnika',
    tags: ['bombe', 'kuglice', 'cokoladne', 'urm', 'kakao', 'lesnik', 'badem', 'energy balls', 'truffles', 'raw']
  },
  {
    url: 'https://images.unsplash.com/photo-1541795795328-f073b763494e?auto=format&fit=crop&w=600&q=80',
    category: 'slatkiši',
    description: 'Čokoladni puding, mus od avokada ili slatki namaz od lešnika',
    tags: ['puding', 'mousse', 'mus', 'cokolad', 'avokado cokolada', 'pudding', 'chocolate mousse']
  },
  {
    url: 'https://images.unsplash.com/photo-1507226983735-a838615193b0?auto=format&fit=crop&w=600&q=80',
    category: 'slatkiši',
    description: 'Sirova voćna torta sa jagodama, borovnicama ili bademima',
    tags: ['mafini', 'kolac', 'torta', 'tart', 'slatko', 'jagode sa bademima', 'muffins', 'cake', 'berry tart']
  }
];

/**
 * Clean & Stem Serbian words for precise keyword matching.
 * This function strips typical endings and replaces diacritics.
 */
export const tokenizeAndStem = (text: string): string[] => {
  if (!text) return [];
  const normalized = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritical marks
    .replace(/đ/g, 'dj')
    .replace(/ž/g, 'z')
    .replace(/ć/g, 'c')
    .replace(/č/g, 'c')
    .replace(/š/g, 's')
    .replace(/[.,\-\/#!$%\^&\*;:{}=\-_`~()?"']/g, ' ')
    .split(/\s+/);

  return normalized
    .map(word => {
      if (word.length <= 2) return '';
      
      let stem = word;
      // Stemming endings common to Serbian nouns/adjectives
      if (stem.endsWith('ima') || stem.endsWith('ama') || stem.endsWith('ice')) {
        stem = stem.slice(0, -3);
      } else if (
        stem.endsWith('ina') ||
        stem.endsWith('ine') ||
        stem.endsWith('inu') ||
        stem.endsWith('ica') ||
        stem.endsWith('ice') ||
        stem.endsWith('icu') ||
        stem.endsWith('ici')
      ) {
        stem = stem.slice(0, -3);
      } else if (
        stem.endsWith('em') ||
        stem.endsWith('om') ||
        stem.endsWith('oj') ||
        stem.endsWith('eg') ||
        stem.endsWith('ih') ||
        stem.endsWith('im') ||
        stem.endsWith('ov') ||
        stem.endsWith('ev')
      ) {
        stem = stem.slice(0, -2);
      } else if (
        stem.endsWith('a') ||
        stem.endsWith('e') ||
        stem.endsWith('i') ||
        stem.endsWith('o') ||
        stem.endsWith('u') ||
        stem.endsWith('y')
      ) {
        stem = stem.slice(0, -1);
      }
      return stem;
    })
    .filter(word => word.length >= 2);
};

/**
 * Computes Cosine Similarity between two term-frequency vector maps.
 */
export const cosineSimilarity = (
  vecA: Record<string, number>,
  vecB: Record<string, number>
): number => {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (const key in vecA) {
    if (Object.prototype.hasOwnProperty.call(vecA, key)) {
      dotProduct += (vecA[key] || 0) * (vecB[key] || 0);
      normA += vecA[key] * vecA[key];
    }
  }

  for (const key in vecB) {
    if (Object.prototype.hasOwnProperty.call(vecB, key)) {
      normB += vecB[key] * vecB[key];
    }
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

/**
 * Converts a recipe title to a clean lowercase slug based on ASCII representation.
 * Handles diacritics and removes parentheticals for clean naming, e.g. "Čorba od Koprive" -> "corba-od-koprive"
 */
export const slugifyRecipeTitle = (title: string): string => {
  if (!title) return '';
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritical marks
    .replace(/đ/g, 'dj')
    .replace(/ž/g, 'z')
    .replace(/ć/g, 'c')
    .replace(/č/g, 'c')
    .replace(/š/g, 's')
    .replace(/\([^)]*\)/g, '') // remove parentheticals like (zelja ili spanaća)
    .replace(/[^a-z0-9\s-_]/g, '') // remove special chars
    .trim()
    .replace(/[\s-_]+/g, '-') // replace spaces/hyphens with a single hyphen
    .replace(/-+$/, ''); // remove trailing hyphens
};

let cachedLocalImages: string[] = [];

/**
 * Sets the list of available local image filenames fetched from the server.
 */
export const setAvailableLocalImages = (files: string[]) => {
  cachedLocalImages = Array.isArray(files) ? files : [];
};

/**
 * Helper to normalize Serbian and other characters for loose comparison.
 */
const normalizeStringForMatching = (text: string): string => {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritical marks
    .replace(/đ/g, 'dj')
    .replace(/ž/g, 'z')
    .replace(/ć/g, 'c')
    .replace(/č/g, 'c')
    .replace(/š/g, 's')
    .replace(/\([^)]*\)/g, ' ') // remove parentheses and their contents
    .replace(/[^a-z0-9\s]/g, ' ') // replace special chars/punctuation/dashes with space
    .replace(/\s+/g, ' ') // compress whitespace
    .trim();
};

/**
 * Dynamically finds the best matching local image using loose normalized and regex matching.
 * Handles variations in parentheses, casing, Serbian diacritics, and dashes.
 */
export const findBestMatchingLocalImage = (title: string, availableFiles: string[]): string | null => {
  const normTitle = normalizeStringForMatching(title);
  if (!normTitle) return null;

  // 1. Exact match on normalized strings (without extension)
  for (const file of availableFiles) {
    const nameWithoutExt = file.substring(0, file.lastIndexOf('.')) || file;
    const normFile = normalizeStringForMatching(nameWithoutExt);
    if (normTitle === normFile) {
      return file;
    }
  }

  // 2. Substring containment check (normalized)
  for (const file of availableFiles) {
    const nameWithoutExt = file.substring(0, file.lastIndexOf('.')) || file;
    const normFile = normalizeStringForMatching(nameWithoutExt);
    if (normFile.length > 2 && (normTitle.includes(normFile) || normFile.includes(normTitle))) {
      return file;
    }
  }

  // 3. Regex keyword match (all title words must be present in the filename)
  const titleWords = normTitle.split(' ').filter(w => w.length > 2); // words longer than 2 chars
  if (titleWords.length > 0) {
    for (const file of availableFiles) {
      const nameWithoutExt = file.substring(0, file.lastIndexOf('.')) || file;
      const normFile = normalizeStringForMatching(nameWithoutExt);
      
      const allWordsMatch = titleWords.every(word => {
        const regex = new RegExp(word, 'i');
        return regex.test(normFile);
      });

      if (allWordsMatch) {
        return file;
      }
    }
  }

  // 4. Partial regex match (at least 70% of words of the title match)
  if (titleWords.length > 1) {
    for (const file of availableFiles) {
      const nameWithoutExt = file.substring(0, file.lastIndexOf('.')) || file;
      const normFile = normalizeStringForMatching(nameWithoutExt);
      
      let matchedCount = 0;
      for (const word of titleWords) {
        if (new RegExp(word, 'i').test(normFile)) {
          matchedCount++;
        }
      }

      if (matchedCount / titleWords.length >= 0.7) {
        return file;
      }
    }
  }

  return null;
};

/**
 * Returns the expected local path for a recipe's custom image based on its exact title or a regex match.
 * Since your images are named exactly according to the recipes and DO NOT have hyphens (crtice),
 * we keep the spaces, casing, and Serbian characters intact.
 * We also perform a smart regex match if the server list of available images is present.
 */
export const getLocalRecipeImagePath = (title: string): string => {
  if (!title) return '';

  // If we have cached local images from the server, let's use the regex matcher!
  if (cachedLocalImages.length > 0) {
    const matchedFile = findBestMatchingLocalImage(title, cachedLocalImages);
    if (matchedFile) {
      return `/images/${matchedFile}`;
    }
  }

  // Fallback to strict exact match path
  const cleanTitle = title
    .replace(/\//g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return `/images/${cleanTitle}.jpg`;
};

/**
 * Finds the absolute best matching image for a given recipe.
 * Utilizes advanced term-frequency vector cosine similarity.
 */
export const getBestImageForRecipe = (
  title: string,
  category: RecipeCategory,
  ingredients: string[] = []
): string => {
  // Normalize category names mapping to handle variations gracefully
  let mappedCategory = category;
  if (category === 'moji-recepti') {
    mappedCategory = 'kuvana-jela';
  }

  // Generate tokens for query (Title + Ingredients)
  const queryText = `${title} ${ingredients.join(' ')}`;
  const queryStems = tokenizeAndStem(queryText);

  // Build Query TF Vector
  const queryVector: Record<string, number> = {};
  for (const stem of queryStems) {
    queryVector[stem] = (queryVector[stem] || 0) + 1;
  }

  let bestImg = '';
  let highestScore = -1;

  // Compute cosine similarity against each curated image
  for (const img of CURATED_IMAGES) {
    // Collect all terms in the curated image (description stems + tags)
    const imgText = `${img.description} ${img.tags.join(' ')}`;
    const imgStems = tokenizeAndStem(imgText);

    // Build Image TF Vector
    const imgVector: Record<string, number> = {};
    for (const stem of imgStems) {
      imgVector[stem] = (imgVector[stem] || 0) + 1;
    }

    // Calculate Cosine Similarity
    let simScore = cosineSimilarity(queryVector, imgVector);

    // If similarity score is > 0, we apply a contextual boost
    if (simScore > 0) {
      // 1. Heavy category boost
      if (img.category === mappedCategory) {
        simScore *= 2.5;
      } else {
        simScore *= 0.4; // Penalize mismatching categories
      }

      // 2. Extra bonus for exact word matches in the title
      const titleStems = tokenizeAndStem(title);
      for (const tStem of titleStems) {
        if (img.tags.includes(tStem) || imgText.toLowerCase().includes(tStem)) {
          simScore += 0.2;
        }
      }
    } else {
      // If there is no term overlap, but category matches, we give a tiny baseline score
      if (img.category === mappedCategory) {
        simScore = 0.01;
      }
    }

    if (simScore > highestScore) {
      highestScore = simScore;
      bestImg = img.url;
    }
  }

  // Return best matched image
  if (bestImg && highestScore > 0) {
    return bestImg;
  }

  // Infallible Fallback Map
  const fallbackImages: Partial<Record<RecipeCategory, string>> = {
    'supe-i-čorbe': 'https://images.unsplash.com/photo-1547592165-e1d17f576555?auto=format&fit=crop&w=600&q=80',
    'kuvana-jela': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    'meso': 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80',
    'riba': 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&w=600&q=80',
    'jela-bez-mesa': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    'testo': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    'sendviči': 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    'paštete-i-namazi': 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80',
    'sokovi-i-smoothie': 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    'kaše': 'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80',
    'salate': 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
    'slatkiši': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
    'moji-recepti': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'
  };

  return fallbackImages[category] || fallbackImages['kuvana-jela'];
};
