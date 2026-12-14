import React, { useState, useEffect } from 'react';
import { BASE_RECIPES } from './data/recipes';
import { BASE_RECIPES_EN } from './data/recipes_en';
import { translateRecipeToEnglish, translateCategory } from './utils/recipeTranslator';
import { Recipe, RecipeCategory, Message, MealVariant } from './types';
import RecipeCard from './components/RecipeCard';
import MealPlanView from './components/MealPlanView';
import NutritionGuideView from './components/NutritionGuideView';
import FridgeDetective from './components/FridgeDetective';
import ShoppingListView from './components/ShoppingListView';
import SmartChat from './components/SmartChat';
import IntegrationsView from './components/IntegrationsView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { Sparkles, Utensils, Search, Calendar, Apple, ClipboardList, BookOpen, ChefHat, Activity, Plus, Minus, ShoppingBag, Check, MessageSquare, Calculator, Globe } from 'lucide-react';
import { convertToStandardPackage } from './utils/shoppingUtils';
import { getBestImageForRecipe, setAvailableLocalImages } from './utils/imageMatcher';

interface ShoppingItem {
  id: string;
  name: string;
  checked: boolean;
}

// Pomoćna funkcija za množenje količina u sastojcima
function multiplyIngredient(ing: string, multiplier: number): string {
  if (multiplier === 1) return ing;
  
  const cleanIng = ing.replace(/^[•-\s*]+/, '').trim();
  
  // 1. Provera za razlomke na početku (npr. 1/2, 3/4)
  const fractionRegex = /^(\d+)\/(\d+)(.*)$/;
  const fractionMatch = cleanIng.match(fractionRegex);
  if (fractionMatch) {
    const num = parseInt(fractionMatch[1], 10);
    const den = parseInt(fractionMatch[2], 10);
    const rest = fractionMatch[3];
    const val = (num / den) * multiplier;
    const formattedVal = val % 1 === 0 ? val.toString() : val.toFixed(1).replace('.0', '');
    return `${formattedVal}${rest}`;
  }
  
  // 2. Provera za cele i decimalne brojeve na početku (npr. 100, 1.5, 1,5)
  const numberRegex = /^(\d+(?:[.,]\d+)?)(.*)$/;
  const numberMatch = cleanIng.match(numberRegex);
  if (numberMatch) {
    const rawNum = numberMatch[1].replace(',', '.');
    const num = parseFloat(rawNum);
    const rest = numberMatch[2];
    if (!isNaN(num)) {
      const val = num * multiplier;
      const formattedVal = val % 1 === 0 ? val.toString() : val.toFixed(2).replace(/\.?0+$/, '');
      return `${formattedVal}${rest}`;
    }
  }
  
  return cleanIng;
}

// Pomoćna funkcija za raspoređivanje u 4 reda po 3 recepta
function getMealTypeForCategory(category: RecipeCategory): 'dorucak' | 'uzina' | 'rucak' | 'vecera' {
  switch (category) {
    case 'kaše':
    case 'testo':
    case 'sendviči':
    case 'paštete-i-namazi':
      return 'dorucak';
    case 'slatkiši':
    case 'sokovi-i-smoothie':
      return 'uzina';
    case 'supe-i-čorbe':
    case 'kuvana-jela':
    case 'meso':
    case 'riba':
      return 'rucak';
    case 'salate':
    case 'jela-bez-mesa':
    default:
      return 'vecera';
  }
}

const THEME_CONFIGS = {
  svezina: {
    gradientBar: 'from-amber-500 via-emerald-500 to-rose-400',
    logoBg: 'bg-[#1E3932]',
    logoText: 'text-[#1E3932]',
    logoSpanBg: 'bg-[#C9E265]',
    logoSpanText: 'text-[#1E3932]',
    logoEmoji: '🥑',
    sloganText: 'text-[#2D5047]',
    navActive: 'bg-[#1E3932] text-[#C9E265] shadow-xs',
    heroBg: 'bg-[#D9E9D5]/90 border-[#c3d5bf]/60',
    heroText: 'text-[#1E3932]',
    heroSubtext: 'text-[#2D5047]',
    heroBadgeBg: 'bg-[#C9E265] text-[#1E3932]',
    heroEmojiBg: 'bg-[#1E3932]',
    heroEmoji: '🍰',
    modalHeader: 'bg-[#1E3932]',
    modalConfirmBtn: 'bg-emerald-600 hover:bg-[#1E3932] text-white',
    modalConfirmBadge: 'bg-[#C9E265] text-[#1E3932]',
    toastBg: 'bg-[#1E3932] text-[#C9E265]'
  },
  mediteran: {
    gradientBar: 'from-amber-400 via-orange-500 to-amber-600',
    logoBg: 'bg-[#9A3412]',
    logoText: 'text-[#9A3412]',
    logoSpanBg: 'bg-[#FBBF24]',
    logoSpanText: 'text-[#7C2D12]',
    logoEmoji: '🍋',
    sloganText: 'text-[#9A3412]',
    navActive: 'bg-[#9A3412] text-[#FEF3C7] shadow-xs',
    heroBg: 'bg-[#FEF3C7]/80 border-[#FDE68A]/60',
    heroText: 'text-[#7C2D12]',
    heroSubtext: 'text-[#9A3412]',
    heroBadgeBg: 'bg-[#FBBF24] text-[#7C2D12]',
    heroEmojiBg: 'bg-[#9A3412]',
    heroEmoji: '🍊',
    modalHeader: 'bg-[#9A3412]',
    modalConfirmBtn: 'bg-[#9A3412] hover:bg-[#7C2D12] text-white',
    modalConfirmBadge: 'bg-[#FBBF24] text-[#7C2D12]',
    toastBg: 'bg-[#9A3412] text-[#FEF3C7]'
  },
  nordic: {
    gradientBar: 'from-slate-600 via-slate-700 to-slate-900',
    logoBg: 'bg-[#0F172A]',
    logoText: 'text-[#0F172A]',
    logoSpanBg: 'bg-[#10B981]',
    logoSpanText: 'text-[#0F172A]',
    logoEmoji: '🏔️',
    sloganText: 'text-[#334155]',
    navActive: 'bg-[#0F172A] text-[#10B981] shadow-xs',
    heroBg: 'bg-[#E2E8F0]/90 border-[#CBD5E1]/60',
    heroText: 'text-[#0F172A]',
    heroSubtext: 'text-[#334155]',
    heroBadgeBg: 'bg-[#10B981] text-[#0F172A]',
    heroEmojiBg: 'bg-[#0F172A]',
    heroEmoji: '🥗',
    modalHeader: 'bg-[#0F172A]',
    modalConfirmBtn: 'bg-[#0F172A] hover:bg-slate-800 text-white',
    modalConfirmBadge: 'bg-[#10B981] text-[#0F172A]',
    toastBg: 'bg-[#0F172A] text-[#10B981]'
  }
};

export default function App() {
  const [language] = useState<'sr' | 'en'>('sr');

  const [currentTheme, setCurrentTheme] = useState<'svezina' | 'mediteran' | 'nordic'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('zdrava_ishrana_theme') as any) || 'svezina';
    }
    return 'svezina';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('theme-svezina', 'theme-mediteran', 'theme-nordic');
      document.documentElement.classList.add(`theme-${currentTheme}`);
      document.body.classList.remove('theme-svezina', 'theme-mediteran', 'theme-nordic');
      document.body.classList.add(`theme-${currentTheme}`);
    }
  }, [currentTheme]);
  const [activeTab, setActiveTab] = useState<'baza' | 'smernice' | 'planer' | 'detektiv' | 'shopping' | 'chat' | 'integracije'>('baza');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RecipeCategory | 'sve' | 'bez-glutena-i-laktoze'>('sve');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('sve');
  const [localImages, setLocalImages] = useState<string[]>([]);

  // Fetch local custom uploaded images to match them dynamically
  useEffect(() => {
    const fetchLocalImages = async () => {
      try {
        const res = await fetch('/api/local-images');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setAvailableLocalImages(data);
            setLocalImages(data);
          }
        }
      } catch (err) {
        console.error('Error fetching local images:', err);
      }
    };
    fetchLocalImages();
  }, []);


  useEffect(() => {
    setSelectedSubcategory('sve');
  }, [selectedCategory]);
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Zdravo! Ja sam tvoj pametni kulinarski asistent. 🥑\n\nOvde možeš opisati šta ti se jede (npr. sastojke koje imaš ili želju poput "nešto lagano sa piletinom i brokolijem za večeru"), a ja ću ti kreirati **3 zdrave i ukusne varijante** obroka po pravilima zdrave ishrane i bez suvišnih masti.\n\nKako ti danas mogu pomoći?',
      timestamp: new Date()
    }
  ]);
  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>([]);
  const [userRecipes, setUserRecipes] = useState<Recipe[]>([]);

  // Load user saved recipes
  useEffect(() => {
    const saved = localStorage.getItem('zdrava_ishrana_saved_recipes');
    if (saved) {
      try {
        setUserRecipes(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved recipes', e);
      }
    }
  }, []);
  
  // Save user saved recipes
  const saveRecipesToLocalStorage = (newRecipes: Recipe[]) => {
    setUserRecipes(newRecipes);
    localStorage.setItem('zdrava_ishrana_saved_recipes', JSON.stringify(newRecipes));
  };
  
  const handleSaveRecipe = (variant: MealVariant) => {
    const newRecipe: Recipe = {
      id: Math.random().toString(36).substring(2, 9),
      title: variant.name,
      category: 'moji-recepti', // Default category
      prepTime: parseInt(variant.prepTime) || 20,
      calories: variant.calories,
      protein: parseInt(variant.nutrition.protein) || 0,
      carbs: parseInt(variant.nutrition.carbs) || 0,
      fat: parseInt(variant.nutrition.fat) || 0,
      ingredients: variant.ingredients,
      instructions: variant.instructions && variant.instructions.length > 0 
        ? variant.instructions 
        : [variant.description],
      imageUrl: getBestImageForRecipe(variant.name, 'moji-recepti', variant.ingredients),
      difficulty: 'Lako',
      funFact: variant.funFact || 'Sačuvani recept iz Nutri Chata.',
      funFactEn: variant.funFactEn || 'Saved recipe from Nutri Chat.',
      improvements: variant.improvements || [],
      improvementsEn: variant.improvementsEn || []
    };
    
    saveRecipesToLocalStorage([...userRecipes, newRecipe]);
    setGlobalToast(language === 'en' ? 'Recipe successfully saved to My Recipes! 💾' : 'Recept uspešno sačuvan u bazu! 💾');
    setTimeout(() => setGlobalToast(''), 3000);
  };

  const handleUpdateRecipe = (updatedRecipe: Recipe) => {
    const exists = userRecipes.some(r => r.id === updatedRecipe.id);
    let newRecipes: Recipe[];
    if (exists) {
      newRecipes = userRecipes.map(r => r.id === updatedRecipe.id ? updatedRecipe : r);
    } else {
      newRecipes = [...userRecipes, updatedRecipe];
    }
    saveRecipesToLocalStorage(newRecipes);
    setGlobalToast(language === 'en' ? 'Recipe successfully improved and saved! ✨' : 'Recept uspešno unapređen i sačuvan! ✨');
    setTimeout(() => setGlobalToast(''), 3000);
  };

  const tc = THEME_CONFIGS[currentTheme];

  const handleThemeChange = (theme: 'svezina' | 'mediteran' | 'nordic') => {
    setCurrentTheme(theme);
    localStorage.setItem('zdrava_ishrana_theme', theme);
  };

  // Stanje za pametni šoping modal sa množiteljem
  const [multiplierModal, setMultiplierModal] = useState<{
    isOpen: boolean;
    ingredients: string[];
    recipeTitle: string;
    category?: string;
  } | null>(null);
  const [modalMultiplier, setModalMultiplier] = useState<number>(2);
  const [globalToast, setGlobalToast] = useState<string>('');

  // Prilagođavanje podrazumevane vrednosti množitelja kada se otvori modal
  useEffect(() => {
    if (multiplierModal) {
      const titleLower = multiplierModal.recipeTitle.toLowerCase();
      const isCake = multiplierModal.category === 'slatkiši' || 
                    titleLower.includes('kolač') || 
                    titleLower.includes('mafin') || 
                    titleLower.includes('torta') || 
                    titleLower.includes('keks') || 
                    titleLower.includes('desert') || 
                    titleLower.includes('sufle');
      if (isCake) {
        setModalMultiplier(1);
      } else {
        setModalMultiplier(2);
      }
    }
  }, [multiplierModal]);

  // Load shopping list from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('zdrava_ishrana_shopping_list');
    if (saved) {
      try {
        setShoppingItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse shopping list', e);
      }
    }
  }, []);

  // Save shopping list to localStorage
  const saveToLocalStorage = (newItems: ShoppingItem[]) => {
    setShoppingItems(newItems);
    localStorage.setItem('zdrava_ishrana_shopping_list', JSON.stringify(newItems));
  };

  const handleAddToShoppingList = (ingredients: string[], recipeTitle?: string, category?: string) => {
    if (recipeTitle) {
      setMultiplierModal({
        isOpen: true,
        ingredients,
        recipeTitle,
        category
      });
    } else {
      performAddToShoppingList(ingredients, 1);
    }
  };

  const performAddToShoppingList = (ingredients: string[], multiplier: number, labelSuffix?: string) => {
    const cleanIngredients: string[] = [];
    ingredients.forEach(ing => {
      const { name, isTrivial } = convertToStandardPackage(ing, multiplier);
      if (!isTrivial && name) {
        let finalName = name;
        if (labelSuffix && !name.includes('standardno') && !name.includes('pakovanje') && !name.includes('kesica') && !name.includes('flaša') && !name.includes('tegla')) {
          finalName = `${name} ${labelSuffix}`;
        }
        cleanIngredients.push(finalName.replace(/^[•-\s]+/, '').trim());
      }
    });

    const newItems = [...shoppingItems];
    cleanIngredients.forEach(ing => {
      const exists = newItems.some(item => item.name.toLowerCase() === ing.toLowerCase());
      if (!exists) {
        newItems.unshift({
          id: Math.random().toString(36).substring(2, 9),
          name: ing,
          checked: false
        });
      }
    });
    saveToLocalStorage(newItems);

    setGlobalToast(language === 'en' ? 'Ingredients successfully added to the shopping list! 🛒' : 'Sastojci su uspešno dodati u šoping listu! 🛒');
    setTimeout(() => setGlobalToast(''), 3000);
  };

  const handleToggleShoppingItem = (id: string) => {
    const updated = shoppingItems.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    saveToLocalStorage(updated);
  };

  const handleRemoveShoppingItem = (id: string) => {
    const updated = shoppingItems.filter(item => item.id !== id);
    saveToLocalStorage(updated);
  };

  const handleAddCustomShoppingItem = (name: string) => {
    const newItem: ShoppingItem = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      checked: false
    };
    saveToLocalStorage([newItem, ...shoppingItems]);
  };

  const handleClearShoppingList = () => {
    saveToLocalStorage([]);
  };

  const handleClearCheckedShoppingList = () => {
    const updated = shoppingItems.filter(item => !item.checked);
    saveToLocalStorage(updated);
  };

  // Filter recipes logic
  const activeBaseRecipes = language === 'en' ? BASE_RECIPES_EN : BASE_RECIPES;
  const translatedUserRecipes = userRecipes.map(recipe => language === 'en' ? translateRecipeToEnglish(recipe) : recipe);

  const filteredRecipes = [
    ...activeBaseRecipes.filter(br => !translatedUserRecipes.some(ur => ur.id === br.id || ur.title.toLowerCase().trim() === br.title.toLowerCase().trim())),
    ...translatedUserRecipes
  ].filter(recipe => {
    const matchesCategory = selectedCategory === 'sve' || 
      recipe.category === selectedCategory ||
      (selectedCategory === 'bez-glutena-i-laktoze' && (
        recipe.subcategory === 'Bez glutena i laktoze' || 
        recipe.subcategory === 'Gluten & Lactose Free' ||
        recipe.subcategorySr === 'Bez glutena i laktoze'
      ));
    const matchesSubcategory = selectedSubcategory === 'sve' || 
      recipe.subcategory === selectedSubcategory ||
      (recipe.subcategorySr && recipe.subcategorySr === selectedSubcategory);
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      recipe.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSubcategory && matchesSearch;
  });

  // Categorize filtered recipes for "Sve" view (4 rows of 3 recipes)
  const dorucakRecipes = filteredRecipes.filter(r => getMealTypeForCategory(r.category) === 'dorucak').slice(0, 3);
  const uzinaRecipes = filteredRecipes.filter(r => getMealTypeForCategory(r.category) === 'uzina').slice(0, 3);
  const rucakRecipes = filteredRecipes.filter(r => getMealTypeForCategory(r.category) === 'rucak').slice(0, 3);
  const veceraRecipes = filteredRecipes.filter(r => getMealTypeForCategory(r.category) === 'vecera').slice(0, 3);

  return (
    <div className={`min-h-screen flex flex-col overflow-x-clip pb-[env(safe-area-inset-bottom)] theme-${currentTheme} bg-theme-bg text-theme-text transition-colors duration-500 selection:bg-theme-accent/20 selection:text-theme-primary`}>
      
      {/* Decorative Top Bar */}
      <div className={`bg-gradient-to-r ${tc.gradientBar} h-2 w-full transition-all duration-500`}></div>

      {/* Main Header */}
      <header className="bg-white/85 backdrop-blur-md sticky top-0 z-40 border-b border-stone-100/80 transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-4 flex flex-col lg:flex-row items-center justify-between gap-2.5 sm:gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('baza')} id="app-logo">
            <div className={`w-11 h-11 ${tc.logoBg} rounded-2xl flex items-center justify-center text-xl shadow-md transition-all duration-500`}>
              {tc.logoEmoji}
            </div>
            <div>
              <h1 className="font-display font-extrabold text-lg md:text-xl tracking-tight flex items-center gap-1.5 transition-all duration-500">
                Zdravo & <span className={`${tc.logoSpanBg} ${tc.logoSpanText} px-2.5 py-0.5 rounded-xl font-bold transition-all duration-500`}>Slasno</span>
              </h1>
              <p className={`text-[10px] md:text-xs font-semibold tracking-wide transition-all duration-500 ${tc.sloganText}`}>
                {language === 'en' ? 'Your smart culinary planner and healthy bite database' : 'Tvoj pametni kulinarski planer i baza zdravih zalogaja'}
              </p>
            </div>
          </div>

          {/* Navigation & Theme Switcher Wrapper */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 w-full lg:w-auto min-w-0">
            {/* Navigation Bar */}
            <nav className="flex items-center gap-1 bg-stone-100/80 p-1.5 rounded-2xl border border-stone-200/50 w-full sm:w-auto overflow-x-auto scrollbar-none">
              <button
                id="nav-tab-baza"
                onClick={() => setActiveTab('baza')}
                className={`shrink-0 whitespace-nowrap py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === 'baza' 
                    ? tc.navActive 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                {language === 'en' ? 'Recipes' : 'Recepti'}
              </button>
              <button
                id="nav-tab-smernice"
                onClick={() => setActiveTab('smernice')}
                className={`shrink-0 whitespace-nowrap py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === 'smernice' 
                    ? tc.navActive 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Activity className="w-3.5 h-3.5 shrink-0" />
                {language === 'en' ? 'Nutri Guide' : 'Nutri Vodič'}
              </button>
              <button
                id="nav-tab-planer"
                onClick={() => setActiveTab('planer')}
                className={`shrink-0 whitespace-nowrap py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === 'planer' 
                    ? tc.navActive 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                {language === 'en' ? 'Meal Plan' : 'Planer obroka'}
              </button>
              <button
                id="nav-tab-detektiv"
                onClick={() => setActiveTab('detektiv')}
                className={`shrink-0 whitespace-nowrap py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === 'detektiv' 
                    ? tc.navActive 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Calculator className="w-3.5 h-3.5 shrink-0" />
                {language === 'en' ? 'Fridge Detective' : 'Reverzni kalkulator'}
              </button>
              <button
                id="nav-tab-chat"
                onClick={() => setActiveTab('chat')}
                className={`shrink-0 whitespace-nowrap py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === 'chat' 
                    ? tc.navActive 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                {language === 'en' ? 'Nutri Chat' : 'Nutri Chat'}
              </button>
              <button
                id="nav-tab-integracije"
                onClick={() => setActiveTab('integracije')}
                className={`shrink-0 whitespace-nowrap py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === 'integracije' 
                    ? tc.navActive 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Globe className="w-3.5 h-3.5 shrink-0" />
                {language === 'en' ? 'Integrations' : 'Integracije'}
              </button>
              <button
                id="nav-tab-shopping"
                onClick={() => setActiveTab('shopping')}
                className={`shrink-0 whitespace-nowrap py-2 px-3 sm:px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  activeTab === 'shopping' 
                    ? tc.navActive 
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <ClipboardList className="w-3.5 h-3.5 shrink-0" />
                {language === 'en' ? 'Shopping List' : 'Šoping lista'}
                {shoppingItems.length > 0 && (
                  <span className="ml-0.5 bg-rose-500 text-white text-[9px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                    {shoppingItems.length}
                  </span>
                )}
              </button>
            </nav>

            {/* Design Style Selector & PWA Install */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end">
              <div className="flex items-center gap-1 bg-stone-100/80 p-1 rounded-2xl border border-stone-200/50 flex-1 sm:flex-initial justify-center">
                <button
                  onClick={() => handleThemeChange('svezina')}
                  title={language === 'en' ? '🌿 Natural Freshness' : '🌿 Prirodna Svežina'}
                  className={`flex-1 sm:flex-initial px-2.5 py-1.5 rounded-xl text-[10px] font-bold transition-all flex items-center justify-center gap-1 ${
                    currentTheme === 'svezina' 
                      ? 'bg-white text-[#1E3932] shadow-sm' 
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  🌿 <span className="sm:hidden md:inline">{language === 'en' ? 'Freshness' : 'Svežina'}</span>
                </button>
                <button
                  onClick={() => handleThemeChange('mediteran')}
                  title={language === 'en' ? '🌅 Sunny Mediterranean' : '🌅 Sunčani Mediteran'}
                  className={`flex-1 sm:flex-initial px-2.5 py-1.5 rounded-xl text-[10px] font-bold transition-all flex items-center justify-center gap-1 ${
                    currentTheme === 'mediteran' 
                      ? 'bg-white text-[#9A3412] shadow-sm' 
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  🌅 <span className="sm:hidden md:inline">{language === 'en' ? 'Mediterranean' : 'Mediteran'}</span>
                </button>
                <button
                  onClick={() => handleThemeChange('nordic')}
                  title={language === 'en' ? '🖤 Nordic Minimal' : '🖤 Nordijski Minimal'}
                  className={`flex-1 sm:flex-initial px-2.5 py-1.5 rounded-xl text-[10px] font-bold transition-all flex items-center justify-center gap-1 ${
                    currentTheme === 'nordic' 
                      ? 'bg-white text-[#0F172A] shadow-sm' 
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  🖤 <span className="sm:hidden md:inline">{language === 'en' ? 'Nordic' : 'Nordik'}</span>
                </button>
              </div>
              <PWAInstallButton language={language} />
            </div>
          </div>

        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: Recipe Base */}
        {activeTab === 'baza' && (
          <div className="space-y-8 animate-fade-in" id="tab-recipes-container">
            
            {/* Curated Hero Panel */}
            <div className={`border rounded-[2.5rem] p-6 md:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative transition-all duration-500 ${tc.heroBg}`}>
              <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-48 h-48 bg-theme-accent/20 rounded-full blur-3xl"></div>
              <div className="space-y-3 max-w-xl relative z-10">
                <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full tracking-wider transition-all duration-500 ${tc.heroBadgeBg}`}>
                  Kulinarska Baza 🍧
                </span>
                <h2 className={`font-display font-bold text-2xl md:text-3xl transition-all duration-500 ${tc.heroText}`}>
                  Naša Baza Zdravih i Jednostavnih Zalogaja
                </h2>
                <p className={`text-sm leading-relaxed transition-all duration-500 ${tc.heroSubtext}`}>
                  Započnite svoju istragu sa našom ručno biranom kolekcijom laganih slatkiša, osvežavajućih salata i krepkih zdravih obroka. Kliknite na recept da otkrijete korake, makronutrijente i zabavne činjenice!
                </p>
              </div>
              <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center text-4xl shrink-0 shadow-lg transition-all duration-500 rotate-3 hover:rotate-6 ${tc.heroEmojiBg}`}>
                {tc.heroEmoji}
              </div>
            </div>

            {/* Filters and Search Strip */}
            <div className="flex flex-col gap-6 bg-white border border-stone-100 p-6 rounded-3xl shadow-xs">
              
              {/* Category Pills Header */}
              <div className="space-y-1">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                  <span>📂</span> {language === 'en' ? 'Filter by category' : 'Filtriraj po kategorijama'}
                </h3>
              </div>

              {/* Category Pills Container */}
              <div className="flex flex-wrap gap-2">
                {([
                  { id: 'sve', label: language === 'en' ? 'All Categories 🍽️' : 'Sve Kategorije 🍽️', activeCls: 'bg-theme-primary text-theme-accent border-theme-primary', inactiveCls: 'bg-stone-50 border-stone-200 hover:bg-stone-100 text-stone-600' },
                  { id: 'supe-i-čorbe', label: language === 'en' ? 'Soups & Broths 🥣' : 'Supe & Čorbe 🥣', activeCls: 'bg-amber-600 text-white border-amber-600', inactiveCls: 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100' },
                  { id: 'kuvana-jela', label: language === 'en' ? 'Cooked Meals 🍲' : 'Kuvana Jela 🍲', activeCls: 'bg-emerald-600 text-white border-emerald-600', inactiveCls: 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100' },
                  { id: 'meso', label: language === 'en' ? 'Meat Dishes 🥩' : 'Meso 🥩', activeCls: 'bg-rose-600 text-white border-rose-600', inactiveCls: 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100' },
                  { id: 'riba', label: language === 'en' ? 'Fish Dishes 🐟' : 'Riba 🐟', activeCls: 'bg-blue-600 text-white border-blue-600', inactiveCls: 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100' },
                  { id: 'jela-bez-mesa', label: language === 'en' ? 'Vegetarian 🥕' : 'Bez Mesa 🥕', activeCls: 'bg-teal-600 text-white border-teal-600', inactiveCls: 'bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100' },
                  { id: 'testo', label: language === 'en' ? 'Doughs & Breads 🥖' : 'Testo 🥖', activeCls: 'bg-yellow-600 text-white border-yellow-600', inactiveCls: 'bg-yellow-50 border-yellow-200 text-yellow-800 hover:bg-yellow-100' },
                  { id: 'sendviči', label: language === 'en' ? 'Sandwiches 🥪' : 'Sendviči 🥪', activeCls: 'bg-orange-600 text-white border-orange-600', inactiveCls: 'bg-orange-50 border-orange-200 text-orange-800 hover:bg-orange-100' },
                  { id: 'paštete-i-namazi', label: language === 'en' ? 'Pates & Spreads 🍯' : 'Namazi 🍯', activeCls: 'bg-amber-700 text-white border-amber-700', inactiveCls: 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100' },
                  { id: 'sokovi-i-smoothie', label: language === 'en' ? 'Juices & Smoothies 🥤' : 'Sokovi & Smoothie 🥤', activeCls: 'bg-purple-600 text-white border-purple-600', inactiveCls: 'bg-purple-50 border-[#E9D5FF] text-purple-800 hover:bg-purple-100' },
                  { id: 'kaše', label: language === 'en' ? 'Porridges 🥣' : 'Kaše 🥣', activeCls: 'bg-indigo-600 text-white border-indigo-600', inactiveCls: 'bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100' },
                  { id: 'salate', label: language === 'en' ? 'Salads 🥗' : 'Salate 🥗', activeCls: 'bg-lime-600 text-white border-lime-600', inactiveCls: 'bg-lime-50 border-lime-200 text-lime-800 hover:bg-lime-100' },
                  { id: 'slatkiši', label: language === 'en' ? 'Sweets 🍰' : 'Slatkiši 🍰', activeCls: 'bg-pink-600 text-white border-pink-600', inactiveCls: 'bg-[#FCE7F3] border-[#F9D2E8] text-[#9D174D] hover:bg-[#FBCFE8]' },
                  { id: 'bez-glutena-i-laktoze', label: language === 'en' ? 'Gluten & Lactose Free 🌾🥛' : 'Bez Glutena & Laktoze 🌾🥛', activeCls: 'bg-[#0D9488] text-white border-[#0D9488]', inactiveCls: 'bg-[#F0FDFA] border-[#CCFBF1] text-[#0F766E] hover:bg-[#CCFBF1]' },
                  { id: 'moji-recepti', label: language === 'en' ? 'My Saved Recipes 💾' : 'Moji Recepti 💾', activeCls: 'bg-amber-600 text-white border-amber-600', inactiveCls: 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100' }
                ] as const).map(pill => (
                  <button
                    key={pill.id}
                    id={`filter-pill-${pill.id}`}
                    onClick={() => setSelectedCategory(pill.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition shadow-2xs ${
                      selectedCategory === pill.id
                        ? pill.activeCls
                        : pill.inactiveCls
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* Subcategory Pills for Kuvana Jela */}
              {selectedCategory === 'kuvana-jela' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🍲</span> {language === 'en' ? 'Cooked meals subcategories:' : 'Podkategorije kuvanih jela:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All Cooked Meals 🍲' : 'Sva Kuvana Jela 🍲' },
                      { id: 'Pasulj', label: language === 'en' ? 'Beans 🥣' : 'Pasulj 🥣' },
                      { id: 'Sočivo', label: language === 'en' ? 'Lentils 🥘' : 'Sočivo 🥘' },
                      { id: 'Gulaš', label: language === 'en' ? 'Goulash 🥩' : 'Gulaš 🥩' },
                      { id: 'Mućkalica', label: language === 'en' ? 'Muckalica 🥘' : 'Mućkalica 🥘' },
                      { id: 'Đuveč', label: language === 'en' ? 'Djuvec 🍛' : 'Đuveč 🍛' },
                      { id: 'Slatki kupus', label: language === 'en' ? 'Sweet cabbage 🥬' : 'Slatki kupus 🥬' },
                      { id: 'Kelj i keleraba', label: language === 'en' ? 'Kale & Kohlrabi 🥦' : 'Kelj & Keleraba 🥦' },
                      { id: 'Bećarac', label: language === 'en' ? 'Becarac 🍳' : 'Bećarac 🍳' },
                      { id: 'Piletina', label: language === 'en' ? 'Chicken 🍗' : 'Piletina 🍗' },
                      { id: 'Rižoto i žitarice', label: language === 'en' ? 'Risotto & Grains 🌾' : 'Rižoto & Žitarice 🌾' },
                      { id: 'Musake', label: language === 'en' ? 'Moussaka 🥘' : 'Musake 🥘' },
                      { id: 'Grašak i boranija', label: language === 'en' ? 'Peas & Green Beans 🥦' : 'Grašak & Boranija 🥦' },
                      { id: 'Punjeno povrće', label: language === 'en' ? 'Stuffed Vegetables 🌶️' : 'Punjeno Povrće 🌶️' },
                      { id: 'Paprikaši', label: language === 'en' ? 'Paprikash 🍲' : 'Paprikaši 🍲' },
                      { id: 'Ćufte i sarme', label: language === 'en' ? 'Meatballs & Sarma 🧆' : 'Ćufte & Sarme 🧆' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Meso */}
              {selectedCategory === 'meso' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🥩</span> {language === 'en' ? 'Meat dishes subcategories:' : 'Podkategorije jela od mesa:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All meat dishes 🥩' : 'Sva jela od mesa 🥩' },
                      { id: 'Jela od živinskog mesa', label: language === 'en' ? 'Poultry (Chicken / Turkey) 🍗' : 'Živinsko meso (piletina / ćuretina) 🍗' },
                      { id: 'Teletina i junetina', label: language === 'en' ? 'Veal & Beef 🥩' : 'Teletina & Junetina 🥩' },
                      { id: 'Pljeskavice, burgeri i ćevapi', label: language === 'en' ? 'Patties, burgers & cevapi 🍔' : 'Pljeskavice, burgeri & ćevapi 🍔' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-meso-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Riba */}
              {selectedCategory === 'riba' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🐟</span> {language === 'en' ? 'Fish dishes subcategories:' : 'Podkategorije jela od ribe:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All fish dishes 🐟' : 'Sva jela od ribe 🐟' },
                      { id: 'Bela riba', label: language === 'en' ? 'White Fish (Hake, Sea Bass, Trout) 🐟' : 'Bela riba (oslić, brancin, pastrmka) 🐟' },
                      { id: 'Plava riba', label: language === 'en' ? 'Blue Fish (Salmon, Mackerel) 🍣' : 'Plava riba (losos, skuša) 🍣' },
                      { id: 'Pljeskavice i salate', label: language === 'en' ? 'Patties & Salads 🥗' : 'Pljeskavice & Salate 🥗' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-riba-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Jela bez Mesa */}
              {selectedCategory === 'jela-bez-mesa' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🥕</span> {language === 'en' ? 'Meat-free dishes subcategories:' : 'Podkategorije jela bez mesa:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All meat-free dishes 🥕' : 'Sva jela bez mesa 🥕' },
                      { id: 'Jela sa pečurkama', label: language === 'en' ? 'With mushrooms 🍄' : 'Sa pečurkama 🍄' },
                      { id: 'Punjena jela', label: language === 'en' ? 'Stuffed vegetables 🫑' : 'Punjeno povrće 🫑' },
                      { id: 'Testenine i pirea', label: language === 'en' ? 'Pasta & Purees 🍝' : 'Testenine & Pirea 🍝' },
                      { id: 'Sosevi i zimnica', label: language === 'en' ? 'Sauces & Preserves 🍅' : 'Sosevi & Zimnica 🍅' },
                      { id: 'Glavna jela i prilozi', label: language === 'en' ? 'Main dishes & Sides 🥗' : 'Glavna jela & Prilozi 🥗' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-veg-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Testo */}
              {selectedCategory === 'testo' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🥖</span> {language === 'en' ? 'Dough dishes subcategories:' : 'Podkategorije jela od testa:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All dough dishes 🥖' : 'Sva jela od testa 🥖' },
                      { id: 'Hlebovi i peciva', label: language === 'en' ? 'Breads & Pastries 🍞' : 'Hlebovi & Peciva 🍞' },
                      { id: 'Bureci i lazanje', label: language === 'en' ? 'Bureks & Lasagna 🥧' : 'Bureci & Lazanje 🥧' },
                      { id: 'Pice', label: language === 'en' ? 'Pizzas 🍕' : 'Pice 🍕' },
                      { id: 'Testenine', label: language === 'en' ? 'Pasta 🍝' : 'Testenine 🍝' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-testo-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-yellow-600 text-white border-yellow-600 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Paštete i Namazi */}
              {selectedCategory === 'paštete-i-namazi' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🍯</span> {language === 'en' ? 'Spreads subcategories:' : 'Podkategorije namaza:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All spreads & pates 🍯' : 'Svi namazi i paštete 🍯' },
                      { id: 'Paštete i namazi od povrća i mahunarki', label: language === 'en' ? 'Vegetables & Legumes 🥑' : 'Povrće & Mahunarke 🥑' },
                      { id: 'Namazi od sira i orašastih plodova', label: language === 'en' ? 'Cheese & Nuts 🧀' : 'Sir & Orašasti plodovi 🧀' },
                      { id: 'Domaći sosovi i umaci', label: language === 'en' ? 'Homemade sauces & dips 🌶️' : 'Domaći sosovi & Umaci 🌶️' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-namazi-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-amber-700 text-white border-amber-700 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Sokovi i Smoothie */}
              {selectedCategory === 'sokovi-i-smoothie' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🥤</span> {language === 'en' ? 'Drinks subcategories:' : 'Podkategorije napitaka:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All juices & smoothies 🥤' : 'Svi sokovi i smutiji 🥤' },
                      { id: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)', label: language === 'en' ? 'Fresh juices & smoothies 🍏' : 'Ceđeni sokovi & Smutiji 🍏' },
                      { id: 'Specijalni sokovi od cvekle (Sa pasterizacijom/odstajanjem)', label: language === 'en' ? 'Special beet juices 🩸' : 'Specijalni sokovi od cvekle 🩸' },
                      { id: 'Nutribullet detox i energy smutiji', label: language === 'en' ? 'Detox & Energy Smoothies ⚡' : 'Detox & Energy Smutiji ⚡' },
                      { id: 'Slani i pikantni sokovi od povrća', label: language === 'en' ? 'Savory & Spicy vegetable juices 🍅' : 'Slani & Pikantni sokovi 🍅' },
                      { id: 'Mešani voćni kokteli (Nutribullet / Blender)', label: language === 'en' ? 'Mixed fruit smoothies 🍇' : 'Mešani voćni kokteli 🍇' },
                      { id: 'Lekoviti napici od đumbira', label: language === 'en' ? 'Ginger healing drinks 🫚' : 'Lekoviti napici od đumbira 🫚' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-sokovi-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Kaše */}
              {selectedCategory === 'kaše' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🥣</span> {language === 'en' ? 'Porridges subcategories:' : 'Podkategorije kaša:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All porridges & fruit mixes 🥣' : 'Sve kaše i voćni miksevi 🥣' },
                      { id: 'Recepti: Kaše i sutlijaš', label: language === 'en' ? 'Porridges & Rice Puddings 🍚' : 'Kaše & Sutlijaš 🍚' },
                      { id: 'Bogati voćno-žitarni miksevi', label: language === 'en' ? 'Fruit-grain mixes 🍓' : 'Voćno-žitarni miksevi 🍓' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-kase-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-indigo-700 text-white border-indigo-700 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Salate */}
              {selectedCategory === 'salate' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🥗</span> {language === 'en' ? 'Salads subcategories:' : 'Podkategorije salata:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All salads 🥗' : 'Sve salate 🥗' },
                      { id: 'Voćne i osvežavajuće salate', label: language === 'en' ? 'Fruit & Refreshing 🍎' : 'Voćne & Osvežavajuće 🍎' },
                      { id: 'Vegetarijanske i povrtne salate', label: language === 'en' ? 'Vegetarian & Vegetable 🥦' : 'Vegetarijanske & Povrtne 🥦' },
                      { id: 'Proteinske obrok-salate sa mesom', label: language === 'en' ? 'Protein with Meat 🍗' : 'Proteinske sa mesom 🍗' },
                      { id: 'Proteinske obrok-salate sa ribom i sirom', label: language === 'en' ? 'Protein with Fish/Cheese 🐟' : 'Proteinske sa ribom/sirom 🐟' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-salate-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-lime-700 text-white border-lime-700 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subcategory Pills for Slatkiši */}
              {selectedCategory === 'slatkiši' && (
                <div className="space-y-2 border-t border-dashed border-stone-100 pt-4">
                  <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                    <span>🍰</span> {language === 'en' ? 'Sweets subcategories:' : 'Podkategorije slatkiša:'}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'sve', label: language === 'en' ? 'All sweets 🍰' : 'Svi slatkiši 🍰' },
                      { id: 'Zdravi sladoledi i voćne poslastice', label: language === 'en' ? 'Ice Creams & Fruit Treats 🍦' : 'Sladoledi & Voćne poslastice 🍦' },
                      { id: 'Palačinke i pudinzi', label: language === 'en' ? 'Pancakes & Puddings 🥞' : 'Palačinke & Pudinzi 🥞' },
                      { id: 'Domaći keksi, kolači i džemovi', label: language === 'en' ? 'Cookies, Cakes & Jams 🍪' : 'Keksi, kolači & džemovi 🍪' },
                      { id: 'Domaće pite i knedle', label: language === 'en' ? 'Pies & Dumplings 🥧' : 'Pite & Knedle 🥧' },
                      { id: 'Sirove torte i kuglice', label: language === 'en' ? 'Raw Cakes & Energy Balls 🎂' : 'Sirove torte & Kuglice 🎂' },
                      { id: 'Bez glutena i laktoze', label: language === 'en' ? 'Gluten & Lactose Free 🌾🥛' : 'Bez glutena & laktoze 🌾🥛' }
                    ].map(sub => (
                      <button
                        key={sub.id}
                        id={`filter-subpill-slatkiši-${sub.id}`}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                          selectedSubcategory === sub.id
                            ? 'bg-pink-700 text-white border-pink-700 shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Bar Wrap */}
              <div className="flex justify-end w-full border-t border-stone-100 pt-4">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input
                    type="text"
                    id="recipe-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={language === 'en' ? 'Search by name or ingredient...' : 'Pretraži po nazivu ili sastojku...'}
                    className="w-full bg-stone-50 hover:bg-stone-100/50 border border-stone-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/10"
                  />
                </div>
              </div>

            </div>

            {/* Recipes Grid */}
            {filteredRecipes.length > 0 ? (
              selectedCategory === 'sve' ? (
                <div className="space-y-12" id="recipes-grid-list">
                  {/* Row 1: Doručak */}
                  {dorucakRecipes.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200/60 pb-3">
                        <div>
                          <h3 className="font-display font-extrabold text-stone-950 text-base md:text-lg flex items-center gap-2">
                            {language === 'en' ? 'Breakfast 🍳' : 'Doručak 🍳'}
                          </h3>
                          <p className="text-stone-500 text-xs mt-0.5">
                            {language === 'en' ? 'Healthy and filling morning meals, rich in complex carbohydrates and fiber' : 'Zdravi i zasitni jutarnji obroci, bogati sporim ugljenim hidratima i vlaknima'}
                          </p>
                        </div>
                        <span className="text-[10px] bg-stone-100 text-stone-600 font-bold px-2.5 py-1 rounded-full border border-stone-200/40 mt-2 sm:mt-0 self-start sm:self-auto">
                          {language === 'en' ? `Showing ${dorucakRecipes.length} recipes` : `Prikazano ${dorucakRecipes.length} recepta`}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dorucakRecipes.map(recipe => (
                          <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onAddToShoppingList={handleAddToShoppingList}
                            onUpdateRecipe={handleUpdateRecipe}
                            language={language}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Row 2: Užina */}
                  {uzinaRecipes.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200/60 pb-3">
                        <div>
                          <h3 className="font-display font-extrabold text-stone-950 text-base md:text-lg flex items-center gap-2">
                            {language === 'en' ? 'Snacks & Treats 🍎' : 'Užina 🍎'}
                          </h3>
                          <p className="text-stone-500 text-xs mt-0.5">
                            {language === 'en' ? 'Refreshing fruit elixirs and light healthy treats for an energy boost' : 'Voćni osvežavajući eliksiri i lagane zdrave poslastice za energiju'}
                          </p>
                        </div>
                        <span className="text-[10px] bg-stone-100 text-stone-600 font-bold px-2.5 py-1 rounded-full border border-stone-200/40 mt-2 sm:mt-0 self-start sm:self-auto">
                          {language === 'en' ? `Showing ${uzinaRecipes.length} recipes` : `Prikazano ${uzinaRecipes.length} recepta`}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {uzinaRecipes.map(recipe => (
                          <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onAddToShoppingList={handleAddToShoppingList}
                            onUpdateRecipe={handleUpdateRecipe}
                            language={language}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Row 3: Ručak */}
                  {rucakRecipes.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200/60 pb-3">
                        <div>
                          <h3 className="font-display font-extrabold text-stone-950 text-base md:text-lg flex items-center gap-2">
                            {language === 'en' ? 'Lunch 🍲' : 'Ručak 🍲'}
                          </h3>
                          <p className="text-stone-500 text-xs mt-0.5">
                            {language === 'en' ? 'Hearty warm meals, lean meats, nutritious broths, and wholesome cooked food' : 'Krepka topla jela, nemasna mesa, bogate čorbe i zdrava kuvana hrana'}
                          </p>
                        </div>
                        <span className="text-[10px] bg-stone-100 text-stone-600 font-bold px-2.5 py-1 rounded-full border border-stone-200/40 mt-2 sm:mt-0 self-start sm:self-auto">
                          {language === 'en' ? `Showing ${rucakRecipes.length} recipes` : `Prikazano ${rucakRecipes.length} recepta`}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rucakRecipes.map(recipe => (
                          <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onAddToShoppingList={handleAddToShoppingList}
                            onUpdateRecipe={handleUpdateRecipe}
                            language={language}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Row 4: Večera */}
                  {veceraRecipes.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200/60 pb-3">
                        <div>
                          <h3 className="font-display font-extrabold text-stone-950 text-base md:text-lg flex items-center gap-2">
                            {language === 'en' ? 'Dinner 🥗' : 'Večera 🥗'}
                          </h3>
                          <p className="text-stone-500 text-xs mt-0.5">
                            {language === 'en' ? 'Light proteins paired with fresh leafy greens for a restful sleep' : 'Laki proteini uz obilje svežeg lisnatog povrća za miran san'}
                          </p>
                        </div>
                        <span className="text-[10px] bg-stone-100 text-stone-600 font-bold px-2.5 py-1 rounded-full border border-stone-200/40 mt-2 sm:mt-0 self-start sm:self-auto">
                          {language === 'en' ? `Showing ${veceraRecipes.length} recipes` : `Prikazano ${veceraRecipes.length} recepta`}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {veceraRecipes.map(recipe => (
                          <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onAddToShoppingList={handleAddToShoppingList}
                            onUpdateRecipe={handleUpdateRecipe}
                            language={language}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {selectedCategory === 'supe-i-čorbe' && (
                    <div className="bg-theme-primary/5 border border-theme-primary/10 rounded-3xl p-6 md:p-8 space-y-4 animate-fade-in text-stone-800" id="supe-corbe-smernice">
                      <div className="flex items-center gap-3 border-b border-theme-primary/10 pb-3">
                        <span className="text-2xl">🥣</span>
                        <div>
                          <h4 className="font-display font-bold text-stone-950 text-base">
                            {language === 'en' ? 'General guidelines for soup and broth preparation' : 'Opšte smernice za pripremu supa i čorbi'}
                          </h4>
                          <p className="text-stone-500 text-[11px]">
                            {language === 'en' ? 'How to prepare a perfect and healthy culinary base' : 'Kako pripremiti savršenu i zdravu kulinarsku osnovu'}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-2">
                          <p>
                            🥕 <strong>{language === 'en' ? 'Vegetables:' : 'Povrće:'}</strong>{' '}
                            {language === 'en'
                              ? 'Always choose fresh vegetables. For better flavor, be sure to use root vegetables (bouquet garni: carrot, parsnip, parsley, celery). Wash, peel, wash again, and cut into halves, quarters, or cubes.'
                              : 'Uvek birajte sveže povrće. Za bolji ukus obavezno koristite korenasto povrće (garni buket: šargarepa, paštrnak, peršun, celer). Povrće se dobro opere, oljušti, ponovo opere i seče na polovine, četvrtine ili kockice.'}
                          </p>
                          <p>
                            🌿 <strong>{language === 'en' ? 'Seasonings:' : 'Začini:'}</strong>{' '}
                            {language === 'en'
                              ? 'Completely eliminate industrial seasonings. Use less salt (Himalayan or potassium), and more fresh herbs (bay leaf, dill, parsley, thyme, oregano, rosemary, marjoram, etc.).'
                              : 'Potpuno izbacite industrijske začine. Koristite manje soli (himalajske ili kalijumove), a više začinskog bilja (lovorov list, mirođija, peršun, majčina dušica, origano, ruzmarin, majoran i dr.).'}
                          </p>
                        </div>
                        <div className="space-y-2">
                          <p>
                            🥔 <strong>{language === 'en' ? 'Thickening:' : 'Zgušnjavanje:'}</strong>{' '}
                            {language === 'en'
                              ? 'To thicken the soup or broth naturally, grate 1/2 of a small potato near the end of cooking and boil until fully cooked (natural thickness without flour or roux!).'
                              : 'Da bi se čorba ili potaž prirodno zgusnuli, pred kraj kuvanja u jelo izrendajte 1/2 manjeg krompira i kuvajte do kraja (prirodna gustina bez zaprške sa brašnom!).'}
                          </p>
                          <p>
                            🧅 <strong>{language === 'en' ? 'Onions (Base):' : 'Luk (baza):'}</strong>{' '}
                            {language === 'en'
                              ? 'Steam half an onion in a little water, then add the bouquet garni. If you do not want to steam onion, put the whole peeled and washed onion directly into the water, and discard it after cooking.'
                              : 'Izdinstajte pola glavice crnog luka na malo vode, pa dodajte garni buket. Ako ne želite da dinstate luk, ubacite celu oljuštenu i opranu glavicu direktno u vodu, pa je po završetku kuvanja izbacite.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="recipes-grid-list">
                    {filteredRecipes.map(recipe => (
                      <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        onAddToShoppingList={handleAddToShoppingList}
                        onUpdateRecipe={handleUpdateRecipe}
                        language={language}
                      />
                    ))}
                  </div>
                </div>
              )
            ) : (
              <div className="text-center py-12 bg-white rounded-3xl border border-stone-100 shadow-xs max-w-md mx-auto space-y-3">
                <p className="text-4xl">🔬</p>
                <h3 className="font-display font-bold text-stone-950 text-base">Recept nije pronađen</h3>
                <p className="text-stone-500 text-xs px-6">
                  Nismo pronašli recept sa pojmom "{searchQuery}". Pokušajte da pretražite drugu reč ili promenite kategoriju.
                </p>
              </div>
            )}

          </div>
        )}

        {/* TAB: Nutrition Guide */}
        {activeTab === 'smernice' && (
          <div className="animate-fade-in">
            <NutritionGuideView language={language} />
          </div>
        )}

        {/* TAB 2: Personalized Meal Planner */}
        {activeTab === 'planer' && (
          <div className="animate-fade-in">
            <MealPlanView onAddToShoppingList={handleAddToShoppingList} language={language} />
          </div>
        )}

        {/* TAB 3: Fridge Detective */}
        {activeTab === 'detektiv' && (
          <div className="animate-fade-in">
            <FridgeDetective onAddToShoppingList={handleAddToShoppingList} language={language} />
          </div>
        )}

        {/* TAB 4: Shopping List */}
        {activeTab === 'shopping' && (
          <div className="animate-fade-in">
            <ShoppingListView
              items={shoppingItems}
              onToggleItem={handleToggleShoppingItem}
              onRemoveItem={handleRemoveShoppingItem}
              onAddItem={handleAddCustomShoppingItem}
              onClearAll={handleClearShoppingList}
              onClearChecked={handleClearCheckedShoppingList}
              language={language}
            />
          </div>
        )}

        {/* TAB 5: Smart Chat */}
        {activeTab === 'chat' && (
          <div className="animate-fade-in">
            <SmartChat onAddToShoppingList={handleAddToShoppingList} onSaveRecipe={handleSaveRecipe} messages={chatMessages} setMessages={setChatMessages} language={language} />
          </div>
        )}

        {/* TAB 6: Integrations Web Import */}
        {activeTab === 'integracije' && (
          <div className="animate-fade-in">
            <IntegrationsView 
              onSaveScrapedRecipe={(newRecipe) => {
                const updated = [...userRecipes, newRecipe];
                saveRecipesToLocalStorage(updated);
                setGlobalToast(language === 'en' ? 'Recipe successfully saved to My Recipes! 💾' : 'Recept uspešno sačuvan u kategoriju Moji Recepti! 💾');
                setTimeout(() => setGlobalToast(''), 3000);
              }}
              currentTheme={currentTheme}
              language={language}
            />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-100 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-xs text-center sm:text-left">
          <div className="space-y-1">
            <p className="font-bold text-stone-800">🥗 Zdrava i Zabavna Ishrana © {new Date().getFullYear()}</p>
            <p>Tvoj zabavni vodič kroz svet nutritivnih i pametnih recepata.</p>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-[11px] text-stone-400 bg-stone-50 px-3 py-1.5 rounded-full border border-stone-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            Pokreće Gemini 3.5-flash & AI kulinarski asistent
          </div>
        </div>
      </footer>

      {/* SHOPPING MULTIPLIER MODAL */}
      {multiplierModal && multiplierModal.isOpen && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="multiplier-modal">
          <div className="bg-white rounded-[2.5rem] border border-stone-100 max-w-lg w-full overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className={`${tc.modalHeader} text-white p-6 flex justify-between items-start transition-colors duration-500`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl text-theme-accent">
                  🛒
                </div>
                <div>
                  <span className="text-[10px] font-bold text-theme-accent bg-white/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Pametno Dodavanje
                  </span>
                  <h3 className="font-display font-extrabold text-lg mt-0.5">Dodaj u šoping listu</h3>
                </div>
              </div>
              <button 
                onClick={() => setMultiplierModal(null)}
                className="text-white/85 hover:text-white bg-white/10 hover:bg-white/20 w-8 h-8 rounded-xl transition flex items-center justify-center font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 overflow-y-auto space-y-6 flex-grow">
              
              {/* Recipe/Meal details */}
              <div className="bg-stone-50 p-4 rounded-3xl border border-stone-100 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {(() => {
                      const titleLower = multiplierModal.recipeTitle.toLowerCase();
                      const isCake = multiplierModal.category === 'slatkiši' || 
                                    titleLower.includes('kolač') || 
                                    titleLower.includes('mafin') || 
                                    titleLower.includes('torta') || 
                                    titleLower.includes('keks') || 
                                    titleLower.includes('desert') || 
                                    titleLower.includes('sufle');
                      return isCake ? 'Zdravi slatkiš / Kolač 🍰' : 'Standardno Jelo 🥗';
                    })()}
                  </span>
                </div>
                <h4 className="font-display font-bold text-stone-900 text-base">
                  {multiplierModal.recipeTitle}
                </h4>
                
                {(() => {
                  const titleLower = multiplierModal.recipeTitle.toLowerCase();
                  const isCake = multiplierModal.category === 'slatkiši' || 
                                titleLower.includes('kolač') || 
                                titleLower.includes('mafin') || 
                                titleLower.includes('torta') || 
                                titleLower.includes('keks') || 
                                titleLower.includes('desert') || 
                                titleLower.includes('sufle');
                  return isCake ? (
                    <p className="text-stone-500 text-xs leading-relaxed">
                      Kolači i slatkiši su nutritivno planirani kao <strong>jedna standardna mera</strong> (ceo pleh, kalup ili jedna tura). Ako želiš više od jedne mere, možeš povećati količinu.
                    </p>
                  ) : (
                    <p className="text-stone-500 text-xs leading-relaxed">
                      Ovaj recept je standardno planiran za <strong>jednu osobu</strong> (1 porciju). Da li želiš da prilagodiš količinu sastojaka za više osoba?
                    </p>
                  );
                })()}
              </div>

              {/* Multiplier controller */}
              <div className="space-y-3 text-center">
                <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block">
                  {(() => {
                    const titleLower = multiplierModal.recipeTitle.toLowerCase();
                    const isCake = multiplierModal.category === 'slatkiši' || 
                                  titleLower.includes('kolač') || 
                                  titleLower.includes('mafin') || 
                                  titleLower.includes('torta') || 
                                  titleLower.includes('keks') || 
                                  titleLower.includes('desert') || 
                                  titleLower.includes('sufle');
                    return isCake ? 'Izaberi broj mera' : 'Izaberi broj porcija (osoba)';
                  })()}
                </label>
                
                {(() => {
                  const titleLower = multiplierModal.recipeTitle.toLowerCase();
                  const isCake = multiplierModal.category === 'slatkiši' || 
                                titleLower.includes('kolač') || 
                                titleLower.includes('mafin') || 
                                titleLower.includes('torta') || 
                                titleLower.includes('keks') || 
                                titleLower.includes('desert') || 
                                titleLower.includes('sufle');
                  return !isCake ? (
                    <div className="flex justify-center gap-2 mb-3">
                      <button
                        onClick={() => setModalMultiplier(2)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          modalMultiplier === 2 
                            ? 'bg-emerald-600 text-white shadow-xs' 
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        Za 2 osobe (Preporučeno) 👥
                      </button>
                      <button
                        onClick={() => setModalMultiplier(4)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          modalMultiplier === 4 
                            ? 'bg-[#1E3932] text-[#C9E265] shadow-xs' 
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        Za porodice (4 osobe) 👨‍👩‍👧‍👦
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-center gap-2 mb-3">
                      <button
                        onClick={() => setModalMultiplier(1)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          modalMultiplier === 1 
                            ? 'bg-emerald-600 text-white shadow-xs' 
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        1 standardna mera (Pleh) 🥧
                      </button>
                      <button
                        onClick={() => setModalMultiplier(2)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          modalMultiplier === 2 
                            ? 'bg-[#1E3932] text-[#C9E265] shadow-xs' 
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        Dve mere (Dupla tura) 🧁🧁
                      </button>
                    </div>
                  );
                })()}

                {/* Counter Control */}
                <div className="flex items-center justify-center gap-5 bg-stone-50 border border-stone-100 rounded-2xl py-3 px-5 max-w-[200px] mx-auto">
                  <button
                    onClick={() => setModalMultiplier(prev => Math.max(1, prev - 1))}
                    disabled={modalMultiplier <= 1}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-200 text-stone-600 hover:bg-stone-100 transition flex items-center justify-center font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    -
                  </button>
                  <span className="font-display font-extrabold text-2xl text-[#1E3932]">
                    {modalMultiplier}x
                  </span>
                  <button
                    onClick={() => setModalMultiplier(prev => Math.min(10, prev + 1))}
                    disabled={modalMultiplier >= 10}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-200 text-stone-600 hover:bg-stone-100 transition flex items-center justify-center font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Live Preview List */}
              <div className="space-y-2 border-t border-stone-100 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-extrabold text-stone-400 uppercase tracking-wider">
                    Sastojci koji se dodaju (Uživo presek):
                  </span>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    Pomnoženo sa {modalMultiplier}
                  </span>
                </div>
                <div className="bg-stone-50/50 rounded-2xl p-4 border border-stone-100 max-h-40 overflow-y-auto space-y-2">
                  {multiplierModal.ingredients.map((ing, idx) => {
                    const multiIng = multiplyIngredient(ing, modalMultiplier);
                    return (
                      <div key={idx} className="text-xs text-stone-600 flex items-center gap-2">
                        <span className="text-emerald-500 font-bold">•</span>
                        <span className="font-medium">{multiIng}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-between items-center gap-3">
              <button
                onClick={() => setMultiplierModal(null)}
                className="px-5 py-3 text-stone-600 hover:bg-stone-200/50 rounded-2xl text-xs font-bold transition"
              >
                Otkaži
              </button>
              <button
                onClick={() => {
                  const titleLower = multiplierModal.recipeTitle.toLowerCase();
                  const isCake = multiplierModal.category === 'slatkiši' || 
                                titleLower.includes('kolač') || 
                                titleLower.includes('mafin') || 
                                titleLower.includes('torta') || 
                                titleLower.includes('keks') || 
                                titleLower.includes('desert') || 
                                titleLower.includes('sufle');
                  const labelSuffix = isCake 
                    ? `(za ${modalMultiplier} ${modalMultiplier === 1 ? 'meru' : modalMultiplier < 5 ? 'mere' : 'mera'})` 
                    : `(za ${modalMultiplier} ${modalMultiplier === 1 ? 'osobu' : modalMultiplier < 5 ? 'osobe' : 'osoba'})`;
                  
                  performAddToShoppingList(multiplierModal.ingredients, modalMultiplier, labelSuffix);
                  setMultiplierModal(null);
                }}
                className={`${tc.modalConfirmBtn} font-bold px-6 py-3 rounded-2xl text-xs transition shadow-md flex items-center gap-1.5 duration-500`}
              >
                <span>Potvrdi i ubaci u korpu</span>
                <span className={`${tc.modalConfirmBadge} font-extrabold text-[10px] px-2 py-0.5 rounded-md transition-colors duration-500`}>+{multiplierModal.ingredients.length}</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* GLOBAL SUCCESS TOAST */}
      {globalToast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 z-50 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium">{globalToast}</span>
        </div>
      )}

      <OfflineIndicator language={language} />

    </div>
  );
}
