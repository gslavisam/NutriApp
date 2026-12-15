import React, { useState, useEffect } from 'react';
import { MealPlan, UserStats, MealItem, DayPlan, Recipe, CustomPlan, WeekPlan } from '../types';
import { Sparkles, Calendar, Award, Flame, Heart, Activity, Plus, RefreshCw, Check, CheckCircle2, ChevronRight, MessageSquare, BookOpen, Clock, Lightbulb, X, FileText, Search, GripVertical, Copy } from 'lucide-react';
import { WEEK_1_PLAN, WEEK_2_PLAN, WEEK_3_PLAN, WEEK_4_PLAN, WEEK_5_PLAN, WEEK_6_PLAN, generateWeekPlan } from '../data/weeksData';
import { INITIAL_MM_14_PLAN } from '../data/mmProgramData';
import { BASE_RECIPES } from '../data/recipes';
import CustomPlanManager from './CustomPlanManager';
import MMProgramRulesModal from './MMProgramRulesModal';
import { getBestImageForRecipe, getLocalRecipeImagePath } from '../utils/imageMatcher';
import { getSelectedAIProvider } from '../utils/aiProviderClient';

const CATEGORY_NAMES_SERBIAN: Record<string, string> = {
  'supe-i-čorbe': 'Supe i Čorbe 🥣',
  'kuvana-jela': 'Kuvana Jela 🍲',
  'meso': 'Meso 🥩',
  'riba': 'Riba 🐟',
  'jela-bez-mesa': 'Jela Bez Mesa 🥦',
  'testo': 'Testo i Hleb 🍞',
  'sendviči': 'Sendviči 🥪',
  'paštete-i-namazi': 'Paštete i Namazi 🍯',
  'sokovi-i-smoothie': 'Sokovi i Smuti 🍹',
  'kaše': 'Kaše 🥣',
  'salate': 'Salate 🥗',
  'slatkiši': 'Slatkiši 🍰',
  'moji-recepti': 'Moji Recepti 📝'
};

interface MealPlanViewProps {
  onAddToShoppingList: (ingredients: string[], recipeTitle?: string, category?: string) => void;
  language?: 'sr' | 'en';
}

export const getMealMacros = (meal?: MealItem | null, mealKey?: 'dorucak' | 'uzina' | 'rucak' | 'vecera') => {
  if (!meal || !meal.title) {
    return { protein: 0, carbs: 0, fat: 0, pPct: 0, cPct: 0, fPct: 0, totalCal: 0 };
  }

  let p = typeof meal.protein === 'number' ? meal.protein : undefined;
  let c = typeof meal.carbs === 'number' ? meal.carbs : undefined;
  let f = typeof meal.fat === 'number' ? meal.fat : undefined;

  if (p === undefined || c === undefined || f === undefined) {
    const matching = BASE_RECIPES.find(r => r.title.trim().toLowerCase() === meal.title.trim().toLowerCase());
    if (matching && typeof matching.protein === 'number') {
      p = matching.protein;
      c = matching.carbs;
      f = matching.fat;
    } else {
      const cal = meal.calories || 300;
      let pRatio = 0.35, cRatio = 0.40, fRatio = 0.25;
      if (mealKey === 'dorucak') { pRatio = 0.30; cRatio = 0.45; fRatio = 0.25; }
      else if (mealKey === 'uzina') { pRatio = 0.15; cRatio = 0.60; fRatio = 0.25; }
      else if (mealKey === 'rucak') { pRatio = 0.40; cRatio = 0.35; fRatio = 0.25; }
      else if (mealKey === 'vecera') { pRatio = 0.45; cRatio = 0.20; fRatio = 0.35; }

      p = Math.round((cal * pRatio) / 4);
      c = Math.round((cal * cRatio) / 4);
      f = Math.round((cal * fRatio) / 9);
    }
  }

  const cal = meal.calories || (p * 4 + c * 4 + f * 9) || 300;
  const pCal = p * 4;
  const cCal = c * 4;
  const fCal = f * 9;
  const totalCal = pCal + cCal + fCal || 1;

  const pPct = Math.round((pCal / totalCal) * 100);
  const cPct = Math.round((cCal / totalCal) * 100);
  const fPct = Math.max(0, 100 - pPct - cPct);

  return { protein: p, carbs: c, fat: f, pPct, cPct, fPct, totalCal: cal };
};

export default function MealPlanView({ onAddToShoppingList, language = 'sr' }: MealPlanViewProps) {
  const isEn = language === 'en';
  // Weekly Calendar / Drag and Drop States
  const [viewMode, setViewMode] = useState<'daily' | 'calendar'>('daily');
  const [calendarSearch, setCalendarSearch] = useState('');
  const [calendarCategory, setCalendarCategory] = useState('all');
  const [dragOverSlot, setDragOverSlot] = useState<{ dayIdx: number; mealKey: 'dorucak' | 'uzina' | 'rucak' | 'vecera' } | null>(null);
  const [mobileAssigningRecipe, setMobileAssigningRecipe] = useState<Recipe | null>(null);
  const [mobileAssignDayIdx, setMobileAssignDayIdx] = useState<number>(0);
  const [mobileAssignMealKey, setMobileAssignMealKey] = useState<'dorucak' | 'uzina' | 'rucak' | 'vecera'>('dorucak');
  const [showDayMacroModal, setShowDayMacroModal] = useState(false);
  const [dayMacroGoal, setDayMacroGoal] = useState<'mrsavljenje' | 'odrzavanje' | 'misici'>('mrsavljenje');

  const handleUpdateMeal = (
    dayIdx: number,
    mealKey: 'dorucak' | 'uzina' | 'rucak' | 'vecera',
    recipe: Recipe
  ) => {
    let currentPlanId = activePlanId;
    let currentPlans = [...customPlans];

    if (activePlanId === 'official') {
      // Auto-duplicate official plan to custom
      const weeks: WeekPlan[] = Array.from({ length: 12 }, (_, i) => {
        const wNum = i + 1;
        let wDays: DayPlan[] = [];
        if (wNum === 1) wDays = WEEK_1_PLAN;
        else if (wNum === 2) wDays = WEEK_2_PLAN;
        else if (wNum === 3) wDays = WEEK_3_PLAN;
        else if (wNum === 4) wDays = WEEK_4_PLAN;
        else if (wNum === 5) wDays = WEEK_5_PLAN;
        else if (wNum === 6) wDays = WEEK_6_PLAN;
        else wDays = generateWeekPlan(wNum);
        return {
          weekName: `Nedelja ${wNum}`,
          days: JSON.parse(JSON.stringify(wDays))
        };
      });

      const newPlanId = 'custom-' + Math.random().toString(36).substring(2, 9);
      const newPlan: CustomPlan = {
        id: newPlanId,
        name: `Zvanični Plan (Prilagođeno)`,
        weeks
      };

      currentPlans = [...customPlans, newPlan];
      currentPlanId = newPlanId;
      setActivePlanId(newPlanId);
      
      alert('Zvanični plan je automatski kopiran u sekciju "Moji Planovi" kao "Zvanični Plan (Prilagođeno)" kako biste mogli slobodno da ga menjate i prilagođavate!');
    }

    // Update targeted custom plan
    const updatedPlans = currentPlans.map(plan => {
      if (plan.id === currentPlanId) {
        const updatedWeeks = plan.weeks.map((week, wIdx) => {
          if (wIdx === selectedWeek - 1) {
            const updatedDays = week.days.map((day, dIdx) => {
              if (dIdx === dayIdx) {
                const updatedMeals = {
                  ...day.meals,
                  [mealKey]: {
                    title: recipe.title,
                    description: recipe.funFact || recipe.instructions[0] || 'Zdrav obrok pripremljen po hemijskom principu.',
                    ingredients: recipe.ingredients,
                    calories: recipe.calories,
                    prepTime: `${recipe.prepTime} min`,
                    protein: recipe.protein,
                    carbs: recipe.carbs,
                    fat: recipe.fat
                  }
                };

                const dailyCalories = 
                  (updatedMeals.dorucak?.calories || 0) + 
                  (updatedMeals.uzina?.calories || 0) + 
                  (updatedMeals.rucak?.calories || 0) + 
                  (updatedMeals.vecera?.calories || 0);

                const mDor = getMealMacros(updatedMeals.dorucak, 'dorucak');
                const mUzi = getMealMacros(updatedMeals.uzina, 'uzina');
                const mRuc = getMealMacros(updatedMeals.rucak, 'rucak');
                const mVec = getMealMacros(updatedMeals.vecera, 'vecera');

                const dailyProtein = mDor.protein + mUzi.protein + mRuc.protein + mVec.protein;
                const dailyCarbs = mDor.carbs + mUzi.carbs + mRuc.carbs + mVec.carbs;
                const dailyFat = mDor.fat + mUzi.fat + mRuc.fat + mVec.fat;

                return {
                  ...day,
                  meals: updatedMeals,
                  dailyCalories,
                  dailyProtein,
                  dailyCarbs,
                  dailyFat
                };
              }
              return day;
            });
            return { ...week, days: updatedDays };
          }
          return week;
        });
        return { ...plan, weeks: updatedWeeks };
      }
      return plan;
    });

    saveCustomPlans(updatedPlans);
  };

  const handleRemoveMealFromDay = (
    dayIdx: number,
    mealKey: 'dorucak' | 'uzina' | 'rucak' | 'vecera'
  ) => {
    let currentPlanId = activePlanId;
    let currentPlans = [...customPlans];

    if (activePlanId === 'official') {
      const weeks: WeekPlan[] = Array.from({ length: 12 }, (_, i) => {
        const wNum = i + 1;
        let wDays: DayPlan[] = [];
        if (wNum === 1) wDays = WEEK_1_PLAN;
        else if (wNum === 2) wDays = WEEK_2_PLAN;
        else if (wNum === 3) wDays = WEEK_3_PLAN;
        else if (wNum === 4) wDays = WEEK_4_PLAN;
        else if (wNum === 5) wDays = WEEK_5_PLAN;
        else if (wNum === 6) wDays = WEEK_6_PLAN;
        else wDays = generateWeekPlan(wNum);
        return {
          weekName: `Nedelja ${wNum}`,
          days: JSON.parse(JSON.stringify(wDays))
        };
      });

      const newPlanId = 'custom-' + Math.random().toString(36).substring(2, 9);
      const newPlan: CustomPlan = {
        id: newPlanId,
        name: `Zvanični Plan (Prilagođeno)`,
        weeks
      };

      currentPlans = [...customPlans, newPlan];
      currentPlanId = newPlanId;
      setActivePlanId(newPlanId);
      
      alert('Zvanični plan je automatski kopiran u sekciju "Moji Planovi" kao "Zvanični Plan (Prilagođeno)" kako biste mogli slobodno da ga menjate i prilagođavate!');
    }

    const updatedPlans = currentPlans.map(plan => {
      if (plan.id === currentPlanId) {
        const updatedWeeks = plan.weeks.map((week, wIdx) => {
          if (wIdx === selectedWeek - 1) {
            const updatedDays = week.days.map((day, dIdx) => {
              if (dIdx === dayIdx) {
                const updatedMeals = { ...day.meals };
                delete updatedMeals[mealKey];

                const dailyCalories = 
                  (updatedMeals.dorucak?.calories || 0) + 
                  (updatedMeals.uzina?.calories || 0) + 
                  (updatedMeals.rucak?.calories || 0) + 
                  (updatedMeals.vecera?.calories || 0);

                const mDor = getMealMacros(updatedMeals.dorucak, 'dorucak');
                const mUzi = getMealMacros(updatedMeals.uzina, 'uzina');
                const mRuc = getMealMacros(updatedMeals.rucak, 'rucak');
                const mVec = getMealMacros(updatedMeals.vecera, 'vecera');

                const dailyProtein = mDor.protein + mUzi.protein + mRuc.protein + mVec.protein;
                const dailyCarbs = mDor.carbs + mUzi.carbs + mRuc.carbs + mVec.carbs;
                const dailyFat = mDor.fat + mUzi.fat + mRuc.fat + mVec.fat;

                return {
                  ...day,
                  meals: updatedMeals,
                  dailyCalories,
                  dailyProtein,
                  dailyCarbs,
                  dailyFat
                };
              }
              return day;
            });
            return { ...week, days: updatedDays };
          }
          return week;
        });
        return { ...plan, weeks: updatedWeeks };
      }
      return plan;
    });

    saveCustomPlans(updatedPlans);
  };

  // 12 Weeks Program Setup
  const [selectedWeek, setSelectedWeekState] = useState<number>(() => {
    const saved = localStorage.getItem('zdrava_ishrana_selected_week');
    return saved ? parseInt(saved, 10) : 1;
  });
  const setSelectedWeek = (week: number) => {
    setSelectedWeekState(week);
    localStorage.setItem('zdrava_ishrana_selected_week', week.toString());
  };

  const [selectedDayIdx, setSelectedDayIdxState] = useState<number>(() => {
    const saved = localStorage.getItem('zdrava_ishrana_selected_day_idx');
    return saved ? parseInt(saved, 10) : 0;
  });
  const setSelectedDayIdx = (idx: number) => {
    setSelectedDayIdxState(idx);
    localStorage.setItem('zdrava_ishrana_selected_day_idx', idx.toString());
  };

  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [userCustomDays, setUserCustomDays] = useState<DayPlan[]>([]);
  const [showCustomDayModal, setShowCustomDayModal] = useState(false);
  const [showCustomPlanManager, setShowCustomPlanManager] = useState(false);
  const [showMMRulesModal, setShowMMRulesModal] = useState(false);

  // Custom Plan States
  const [activePlanId, setActivePlanIdState] = useState<string>(() => {
    return localStorage.getItem('zdrava_ishrana_active_plan_id') || 'mm-14-weeks';
  });
  const setActivePlanId = (id: string) => {
    setActivePlanIdState(id);
    localStorage.setItem('zdrava_ishrana_active_plan_id', id);
  };
  const [customPlans, setCustomPlans] = useState<CustomPlan[]>([]);
  const [editingDayIdx, setEditingDayIdx] = useState<number | null>(null);
  
  const [formDayName, setFormDayName] = useState('');
  const [formMeals, setFormMeals] = useState({
    dorucak: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' },
    uzina: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' },
    rucak: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' },
    vecera: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' }
  });

  // Recipe browser/picker states inside Custom Day Modal
  const [activePickerMealKey, setActivePickerMealKey] = useState<'dorucak' | 'uzina' | 'rucak' | 'vecera' | null>(null);
  const [recipeSearchQuery, setRecipeSearchQuery] = useState('');
  const [selectedRecipeCategory, setSelectedRecipeCategory] = useState<string>('all');

  useEffect(() => {
    const savedDays = localStorage.getItem('zdrava_ishrana_custom_days');
    if (savedDays) {
      setUserCustomDays(JSON.parse(savedDays));
    }
    const savedPlans = localStorage.getItem('zdrava_ishrana_custom_plans');
    let loadedPlans: CustomPlan[] = [];
    if (savedPlans) {
      try {
        loadedPlans = JSON.parse(savedPlans);
      } catch (e) {
        loadedPlans = [];
      }
    }
    // Always sync 'mm-14-weeks' with the latest JSON data from INITIAL_MM_14_PLAN
    const mmIndex = loadedPlans.findIndex(p => p.id === 'mm-14-weeks');
    if (mmIndex >= 0) {
      loadedPlans[mmIndex] = INITIAL_MM_14_PLAN;
    } else {
      loadedPlans = [INITIAL_MM_14_PLAN, ...loadedPlans];
    }
    localStorage.setItem('zdrava_ishrana_custom_plans', JSON.stringify(loadedPlans));
    setCustomPlans(loadedPlans);
  }, []);

  const saveCustomPlans = (newPlans: CustomPlan[]) => {
    setCustomPlans(newPlans);
    localStorage.setItem('zdrava_ishrana_custom_plans', JSON.stringify(newPlans));
  };

  // AI Meal Modification States
  const [modifyingMealKey, setModifyingMealKey] = useState<'dorucak' | 'rucak' | 'vecera' | 'uzina' | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string>('');
  const [showAiModal, setShowAiModal] = useState(false);

  // Daily Tracker Stats
  const [stats, setStats] = useState<UserStats>({
    weightGoal: 'gubitak',
    dietType: 'sve',
    waterIntake: 500,
    waterGoal: 2500, // 2.5l recommended in the guide
    calorieGoal: 1300,
    caloriesConsumed: 0,
    mood: 'srećan',
    completedTasks: []
  });

  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);
  const [selectedRecipeForModal, setSelectedRecipeForModal] = useState<Recipe | null>(null);
  const [isGeneratingModalImprovements, setIsGeneratingModalImprovements] = useState(false);
  const [modalImprovementError, setModalImprovementError] = useState<string | null>(null);

  const handleGenerateModalImprovements = async () => {
    if (!selectedRecipeForModal || isGeneratingModalImprovements) return;
    setIsGeneratingModalImprovements(true);
    setModalImprovementError(null);

    try {
      const response = await fetch('/api/generate-improvements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: selectedRecipeForModal.title,
          ingredients: selectedRecipeForModal.ingredients,
          instructions: selectedRecipeForModal.instructions,
          provider: getSelectedAIProvider()
        })
      });

      if (!response.ok) {
        throw new Error('Neuspešno generisanje poboljšanja.');
      }

      const data = await response.json();
      if (data.improvements && Array.isArray(data.improvements)) {
        setSelectedRecipeForModal(prev => prev ? ({
          ...prev,
          improvements: data.improvements,
          improvementsEn: data.improvementsEn || [],
          funFact: data.funFact || prev.funFact,
          funFactEn: data.funFactEn || prev.funFactEn
        }) : null);
      } else {
        throw new Error('Nisu dobijeni ispravni podaci sa servera.');
      }
    } catch (err: any) {
      setModalImprovementError(err.message || 'Greška tokom poziva AI servisa.');
    } finally {
      setIsGeneratingModalImprovements(false);
    }
  };

  // Known Dish Types to prevent matching unrelated categories (e.g. omlet with ražnjići, salata with pasulj)
  const DISH_TYPES = [
    'omlet', 'musaka', 'salata', 'sendvič', 'hleb', 'potaž', 'supa', 'čorba',
    'rižoto', 'pilav', 'pljeskavice', 'pljeskavica', 'ćufte', 'gulaš', 'paprikaš',
    'pita', 'proja', 'burek', 'mafin', 'mafini', 'palačinke', 'palačinka',
    'kaša', 'pahuljice', 'ovsene', 'smoothie', 'smuti', 'orada', 'brancin', 'pastrmka',
    'losos', 'riba', 'pašteta', 'namaz', 'puding', 'sarma', 'sarmice', 'đuveč',
    'sataraš', 'bećarac', 'mućkalica', 'ražnjići', 'cezar', 'palenta', 'pasulj',
    'boranija', 'grašak', 'sočivo', 'spanać', 'kupus', 'brokoli', 'karfiol',
    'bundeva', 'cvekla', 'nutela', 'humus'
  ];

  const getDishType = (title: string): string | null => {
    const t = title.toLowerCase();
    for (const dt of DISH_TYPES) {
      if (t.includes(dt)) return dt;
    }
    return null;
  };

  // Smart Recipe Matcher
  const findMatchingRecipe = (mealTitle: string): Recipe | undefined => {
    const cleanTitle = mealTitle.toLowerCase().trim();
    const mealDishType = getDishType(cleanTitle);

    // 1. Try exact match
    let found = BASE_RECIPES.find(r => r.title.toLowerCase().trim() === cleanTitle);
    if (found) return found;

    // 2. Try substring match where recipe title is inside meal title or vice versa (must respect dish type)
    found = BASE_RECIPES.find(r => {
      const rTitle = r.title.toLowerCase().trim();
      const recipeDishType = getDishType(rTitle);
      if (mealDishType && recipeDishType && mealDishType !== recipeDishType) {
        return false;
      }
      return (cleanTitle.length >= 5 && rTitle.length >= 5) && (cleanTitle.includes(rTitle) || rTitle.includes(cleanTitle));
    });
    if (found) return found;

    // 3. Try fuzzy match based on common words (at least 2 words match & dish types compatible)
    const stopWords = new Set([
      'sa', 'i', 'ili', 'od', 'bez', 'za', 'u', 'na', 'do', 'po', 'kod', 'hleba', 'hlebom',
      'domaći', 'domaća', 'fit', 'svež', 'sveže', 'lagana', 'lagani', 'bogata', 'bogati',
      'mesom', 'meso', 'povrćem', 'povrće', 'sirom', 'sir', 'piletinom', 'piletina',
      'pileće', 'ćureće', 'junetinom', 'teletinom', 'kiselim', 'mlekom', 'jogurtom', 'kefirom',
      'sosu', 'sos', 'dresingom', 'dresing', 'hladnim', 'toplim', 'barenim', 'bareni',
      'grilovano', 'grilovani', 'grilovanim', 'pečenim', 'pečeni', 'pečena', 'zapečeni',
      'zapečena', 'kuvani', 'kuvana', 'kuvano', 'seckani', 'seckanom'
    ]);

    const getWords = (str: string) => str.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").split(/\s+/).filter(w => w.length >= 4 && !stopWords.has(w));
    const mealWords = getWords(mealTitle);
    if (mealWords.length >= 2) {
      found = BASE_RECIPES.find(r => {
        const rTitle = r.title.toLowerCase().trim();
        const recipeDishType = getDishType(rTitle);
        if (mealDishType && recipeDishType && mealDishType !== recipeDishType) {
          return false;
        }
        const rWords = getWords(r.title);
        const common = rWords.filter(w => mealWords.includes(w));
        return common.length >= 2;
      });
      if (found) return found;
    }

    // Do NOT fallback to single-word matching (e.g. "paprikom") to prevent unrelated recipe matches
    return undefined;
  };

  // Dynamic Fun Fact & Recipe Improvements Generator for meals
  const getMealFunFactAndImprovements = (title: string, ingredients: string[]) => {
    const titleLower = title.toLowerCase();

    let funFact = 'Obrok je sastavljen u skladu sa dijetetskim pravilima zdrave ishrane za optimalnu energiju, sitost i regulaciju metabolizma.';
    let improvements = [
      'Dodajte prstohvat svežih aromatičnih biljaka (peršun, bosiljak ili origano) za puniji ukus i antioksidanse.',
      'Nakapajte nekoliko kapi sveže ceđenog limuna pre serviranja kako biste poboljšali apsorpciju gvožđa i minerala.',
      'Zamenite kuhinjsku so kalijumovom ili himalajskom solju radi očuvanja balansa tečnosti u organizmu.'
    ];

    if (titleLower.includes('omlet') || titleLower.includes('jaja') || titleLower.includes('jajima')) {
      funFact = 'Jaja su kompletan izvor esencijalnih aminokiselina i holina koji podržava zdravlje mozga i jetre.';
      improvements = [
        'Za kremastiju teksturu omleta bez dodavanja ulja, umutite jaja sa kašikom mineralne vode.',
        'Dodajte seckani spanać ili papriku u jaja za bogatu dozu biljnih vlakana i vitamina C.',
        'Pecite na suvom teflonskom tiganju na umerenoj temperaturi kako se belančevine ne bi prepekle.'
      ];
    } else if (titleLower.includes('hleb') || titleLower.includes('sendvič') || titleLower.includes('pita') || titleLower.includes('proja') || titleLower.includes('mafin')) {
      funFact = 'Priprema pečenih obroka bez industrijskog kvasca sprečava nepoželjnu fermentaciju u crevu i nadutost.';
      improvements = [
        'Nasecite hleb na tanje kriške i lagano tostirajte radi lakšeg varenja i hrskave teksture.',
        'Dodajte kašičicu mlevenog lana ili chia semenki u namaz za bogatstvo omega-3 masnih kiselina.',
        'Sveža šargarepa ili krastavac naseckan uz sendvič daje savršen hrskavi kontrast i osveženje.'
      ];
    } else if (titleLower.includes('piletin') || titleLower.includes('ćureti') || titleLower.includes('meso') || titleLower.includes('junet') || titleLower.includes('telet')) {
      funFact = 'Nemasno belo meso pruža čiste proteine visoke biološke vrednosti neophodne za obnovu tkiva i mišićnu masu.';
      improvements = [
        'Marinirajte meso u soku od limuna i ruzmarinu 20 minuta pre pečenja radi sočnosti i lakšeg varenja.',
        'Za grilovanje uvek koristite teflonski tiganj ili papir za pečenje bez kapi rafinisanog ulja.',
        'Prilikom serviranja pospite pečenim susamom za finu orašastu notu i dodatni kalcijum.'
      ];
    } else if (titleLower.includes('riba') || titleLower.includes('orada') || titleLower.includes('brancin') || titleLower.includes('pastrmka') || titleLower.includes('losos') || titleLower.includes('tuna')) {
      funFact = 'Riba je izvanredan izvor omega-3 masnih kiselina i joda koji podržavaju zdravlje srca i štitaste žlezde.';
      improvements = [
        'Pre pečenja ribu pospite ruzmarinom i belim lukom u prahu za mediteransku aromu.',
        'Servirajte uz bareni brokoli ili blitvu preliveno kašičicom hladno ceđenog maslinovog ulja.',
        'Nakon pečenja nakapajte svež limunov sok radi svežine i bolje apsorpcije hranljivih materija.'
      ];
    } else if (titleLower.includes('salata')) {
      funFact = 'Sveža salata obiluje hlorofilom, enzimima i dijetetskim vlaknima koji podstiču prirodnu detoksikaciju.';
      improvements = [
        'Za prirodni dresing pomešajte limunov sok, malo jabukovog sirćeta i prstohvat origana.',
        'Ubacite šaku prepečenih suncokretovih semenki za bogatstvo vitamina E i sjajnu hrskavost.',
        'Dodajte kockice nemasnog sira ili kuvano belance za kompletan proteinski obrok.'
      ];
    } else if (titleLower.includes('potaž') || titleLower.includes('supa') || titleLower.includes('čorba')) {
      funFact = 'Topli potaži od povrća hidriraju organizam i umiruju sluzokožu želuca dok pružaju bogatstvo minerala.';
      improvements = [
        'Zgusnite potaž izblendiranom kuvanom šargarepom ili bundevom umesto pšenične zaprške.',
        'Dodajte prstohvat muskatnog oraščića ili kurkume za prijatnu toplinu i protivupalno dejstvo.',
        'Na samom kraju umešajte kašičicu nemasnog kiselog mleka ili kefira radi kremastog ukusa.'
      ];
    } else if (titleLower.includes('smoothie') || titleLower.includes('smuti') || titleLower.includes('kaša') || titleLower.includes('pahuljice') || titleLower.includes('ovsen')) {
      funFact = 'Ovsena vlakna (beta-glukan) usporavaju apsorpciju šećera i održavaju stabilnu energiju tokom celog jutra.';
      improvements = [
        'Ubacite kašičicu sirovog kakao praha ili cejlonskog cimeta za antioksidativnu zaštitu.',
        'Potopite ovsene pahuljice u toplu vodu ili biljno mleko 10 minuta pre konzumiranja radi lakšeg varenja.',
        'Preko pospite naseckane sirove bademe ili lešnike za zdrave masti i hrskavost.'
      ];
    }

    return { funFact, improvements };
  };

  // Get instructions (either from match or dynamically generated)
  const getMealInstructions = (meal: MealItem, matchingRecipe?: Recipe): string[] => {
    if (matchingRecipe && matchingRecipe.instructions && matchingRecipe.instructions.length > 0) {
      return matchingRecipe.instructions;
    }

    const title = meal.title.toLowerCase();
    const desc = meal.description || '';
    const ings = meal.ingredients || [];
    const steps: string[] = [];

    // Special handler for Omlet
    if (title.includes('omlet')) {
      steps.push('Umutite jaja (i belanca) viljuškom u posudi sa prstohvatom kalijumove ili himalajske soli.');
      steps.push('Očistite i iseckajte povrće (papriku, tikvice ili spanać), pa ga kratko prodinstajte ili ubacite u tiganj.');
      steps.push('Sipajte umućena jaja preko povrća i pecite na teflonskom tiganju bez dodavanja ulja na umerenoj vatri sa obe strane dok ne porumeni.');
      steps.push('Poslužite toplo uz pripremljene kriške integralnog hleba i svežu salatu.');
      return steps;
    }

    // Step 1: Prep
    if (title.includes('jaja') || title.includes('jajima') || ings.some(i => i.includes('jaje') || i.includes('belanac') || i.includes('jaja'))) {
      steps.push('Skuvajte jaja (ili belanca) do željene tvrdoće (oko 8-10 minuta u ključaloj vodi).');
    } else if (title.includes('palenta') || title.includes('kaša') || title.includes('zobene') || title.includes('pahuljice')) {
      steps.push('Prokuvajte vodu ili biljno mleko, dodajte osnovu (palentu ili ovsene pahuljice) i kuvajte na umerenoj vatri uz mešanje nekoliko minuta dok se ne zgusne.');
    } else if (title.includes('piletina') || title.includes('pileće') || title.includes('meso') || title.includes('ćureće') || title.includes('riba') || title.includes('orada') || title.includes('pastrmka')) {
      steps.push('Očistite i pripremite meso ili ribu. Začinite prstohvatom himalajske soli.');
    } else if (title.includes('salata') || title.includes('voće') || title.includes('povrće') || title.includes('nar')) {
      steps.push('Temeljno operite sveže voće ili povrće pod mlazom hladne vode.');
    } else {
      steps.push('Pripremite sve sastojke i izmerite preporučene količine.');
    }

    // Step 2: Cook
    if (title.includes('sendvič') || title.includes('hleb')) {
      steps.push('Nasecite hleb na tanke kriške (do 40g po šniti). Premažite sirnim namazom i poređajte ostale sastojke (pileća prsa, povrće).');
    } else if (title.includes('piletina') || title.includes('pileće') || title.includes('meso') || title.includes('ćureće')) {
      steps.push('Ispecite meso na suvom teflonskom tiganju, električnom grilu ili u rerni na papiru za pečenje - strogo bez dodavanja ulja ili masti.');
    } else if (title.includes('riba') || title.includes('orada') || title.includes('pastrmka')) {
      steps.push('Ispecite ribu na papiru za pečenje ili grilu bez dodavanja ulja dok ne dobije finu teksturu.');
    } else if (title.includes('salata') || title.includes('sir sa paradajzom') || title.includes('sirna salata')) {
      steps.push('Naseckajte sastojke na kockice ili tanke šnite. Pomešajte ih u većoj posudi.');
    } else if (title.includes('potaž') || title.includes('paprike')) {
      steps.push('Kuvajte u šerpi sa vodom i prirodnim začinima. Izbegavajte prženje, zaprške i rafinisano ulje.');
    } else {
      steps.push('Sjedinite sastojke u posudi prema preporuci: ' + desc.replace(/^[A-Z]/, c => c.toLowerCase()) + '.');
    }

    // Step 3: Serve
    if (ings.some(i => i.toLowerCase().includes('maslinov'))) {
      steps.push('Na samom kraju, kada se jelo malo prohladi, prelijte kašikom hladno ceđenog maslinovog ulja i poslužite.');
    } else if (title.includes('uzina') || title.includes('uži') || title.includes('salata sa sirom') || title.includes('mleko') || title.includes('jogurt')) {
      steps.push('Servirajte rashlađeno i uživajte u laganom, hemijski izbalansiranom obroku koji ne opterećuje stomak.');
    } else {
      steps.push('Poslužite toplo uz svežu sezonsku salatu (kupus, krastavac ili zelena salata) i konzumirajte u miru.');
    }

    return steps;
  };

  // Populate meal plan based on selected week
  useEffect(() => {
    let days: DayPlan[] = [];
    if (activePlanId === 'official') {
      if (selectedWeek === 1) {
        days = WEEK_1_PLAN;
      } else if (selectedWeek === 2) {
        days = WEEK_2_PLAN;
      } else if (selectedWeek === 3) {
        days = WEEK_3_PLAN;
      } else if (selectedWeek === 4) {
        days = WEEK_4_PLAN;
      } else if (selectedWeek === 5) {
        days = WEEK_5_PLAN;
      } else if (selectedWeek === 6) {
        days = WEEK_6_PLAN;
      } else {
        days = generateWeekPlan(selectedWeek);
      }

      // Add custom days if any
      if (userCustomDays.length > 0) {
        days = [...days, ...userCustomDays];
      }
    } else {
      const currentCustomPlan = customPlans.find(p => p.id === activePlanId);
      if (currentCustomPlan) {
        const currentWeekPlan = currentCustomPlan.weeks[selectedWeek - 1];
        days = currentWeekPlan ? currentWeekPlan.days : [];
      }
    }

    const daysWithMacros = days.map(day => {
      const mDor = getMealMacros(day.meals?.dorucak, 'dorucak');
      const mUzi = getMealMacros(day.meals?.uzina, 'uzina');
      const mRuc = getMealMacros(day.meals?.rucak, 'rucak');
      const mVec = getMealMacros(day.meals?.vecera, 'vecera');

      const dailyProtein = (typeof day.dailyProtein === 'number' && day.dailyProtein > 0)
        ? day.dailyProtein
        : (mDor.protein + mUzi.protein + mRuc.protein + mVec.protein);

      const dailyCarbs = (typeof day.dailyCarbs === 'number' && day.dailyCarbs > 0)
        ? day.dailyCarbs
        : (mDor.carbs + mUzi.carbs + mRuc.carbs + mVec.carbs);

      const dailyFat = (typeof day.dailyFat === 'number' && day.dailyFat > 0)
        ? day.dailyFat
        : (mDor.fat + mUzi.fat + mRuc.fat + mVec.fat);

      const dailyCalories = (typeof day.dailyCalories === 'number' && day.dailyCalories > 0)
        ? day.dailyCalories
        : ((day.meals?.dorucak?.calories || 0) + (day.meals?.uzina?.calories || 0) + (day.meals?.rucak?.calories || 0) + (day.meals?.vecera?.calories || 0) || 1300);

      return {
        ...day,
        dailyCalories,
        dailyProtein,
        dailyCarbs,
        dailyFat,
        meals: {
          dorucak: day.meals?.dorucak ? { ...day.meals.dorucak, protein: mDor.protein, carbs: mDor.carbs, fat: mDor.fat } : day.meals?.dorucak,
          uzina: day.meals?.uzina ? { ...day.meals.uzina, protein: mUzi.protein, carbs: mUzi.carbs, fat: mUzi.fat } : day.meals?.uzina,
          rucak: day.meals?.rucak ? { ...day.meals.rucak, protein: mRuc.protein, carbs: mRuc.carbs, fat: mRuc.fat } : day.meals?.rucak,
          vecera: day.meals?.vecera ? { ...day.meals.vecera, protein: mVec.protein, carbs: mVec.carbs, fat: mVec.fat } : day.meals?.vecera,
        }
      };
    });

    setMealPlan({
      goal: 'gubitak',
      dietType: 'sve',
      days: daysWithMacros
    });

    // Keep stats synchronized with active day
    const activeDay = daysWithMacros[selectedDayIdx] || daysWithMacros[0];
    if (activeDay) {
      setStats(prev => ({
        ...prev,
        calorieGoal: activeDay.dailyCalories,
        caloriesConsumed: 0,
        completedTasks: [] // reset daily eaten checklist on week/day change
      }));
    }
  }, [selectedWeek, selectedDayIdx, activePlanId, customPlans, userCustomDays]);

  const handleAddWater = () => {
    setStats((prev) => {
      const newIntake = Math.min(prev.waterIntake + 250, 3500);
      return { ...prev, waterIntake: newIntake };
    });
  };

  const handleResetWater = () => {
    setStats((prev) => ({ ...prev, waterIntake: 0 }));
  };

  const toggleMealComplete = (mealId: string, calories: number) => {
    setStats((prev) => {
      const isCompleted = prev.completedTasks.includes(mealId);
      let newCompleted = [];
      let newCalories = prev.caloriesConsumed;

      if (isCompleted) {
        newCompleted = prev.completedTasks.filter((id) => id !== mealId);
        newCalories = Math.max(0, prev.caloriesConsumed - calories);
      } else {
        newCompleted = [...prev.completedTasks, mealId];
        newCalories = prev.caloriesConsumed + calories;
      }

      return {
        ...prev,
        completedTasks: newCompleted,
        caloriesConsumed: newCalories
      };
    });
  };

  // AI - Consult Gemini for a healthy meal replacement
  const handleRequestReplacement = async (mealKey: 'dorucak' | 'rucak' | 'vecera' | 'uzina', originalMeal: MealItem) => {
    setModifyingMealKey(mealKey);
    setShowAiModal(true);
    setAiLoading(true);
    setAiSuggestion('');

    try {
      const prompt = `Kao stručni AI Nutri-Asistent koji u potpunosti poštuje pravila i principe zdrave ishrane ("Dijeta nije rešenje, rešenje je trajna promena navika"), predloži jednu zdravu zamenu za obrok: ${mealKey.toUpperCase()}.
Originalni obrok je: "${originalMeal.title}" sa sastojcima: [${originalMeal.ingredients.join(', ')}].

Tvoj predlog zamene MORA strogo poštovati sledeća pravila:
1. Bez mleka (dozvoljeni su niskomasni jogurt, kiselo mleko 2.8%, kefir 0.5%, mladi sir 0-1%, ali nikada feta, kačkavalj ili parmezan).
2. Nikada ne kombinuj mlečne proizvode sa jajima, mesom ili ribom!
3. Nikada ne koristi pečurke u kombinaciji sa mesom, jajima ili mlečnim proizvodima.
4. Ukoliko je doručak, može sadržati integralni pšenični hleb (do 40g), palentu, ili jaja (bolje belanca).
5. Bez zaprške, bez prženja na ulju. Sve se priprema kuvanjem, pečenjem na suvom teflonu/foliji ili grilu. Maslinovo ulje ide samo hladno na kraju.
6. Bez rafinisanog šećera, belog brašna i obične soli (koristi se himalajska ili kalijumova).

Napiši prelep, jasan i ohrabrujuć odgovor na srpskom jeziku sa:
- Nazivom zamenskog jela
- Potrebnim sastojcima i količinama
- Kratkim uputstvom za zdravu pripremu bez ulja
- Zbog čega je ova zamena idealna i hemijski ispravna.`;

      const response = await fetch('/api/fridge-detective', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients: [prompt], provider: getSelectedAIProvider() }), // We hijack the existing api with our prompt for replacement
      });

      if (!response.ok) {
        throw new Error('Problem sa kontaktiranjem kulinarskog asistenta.');
      }

      const data = await response.json();
      // Format response nicely
      if (data.title) {
        setAiSuggestion(`✨ **${data.title}** (${data.calories || 350} kcal)\n\n**Sastojci:**\n${data.ingredients ? data.ingredients.map((i: string) => `• ${i}`).join('\n') : ''}\n\n**Uputstvo za pripremu:**\n${data.instructions ? data.instructions.map((i: string, idx: number) => `${idx + 1}. ${i}`).join('\n') : ''}\n\n💡 **Činjenica:** ${data.funFact || ''}\n\n👨‍🍳 **Savet nutricioniste:** ${data.chefRemark || ''}`);
      } else {
        setAiSuggestion('Došlo je do problema pri strukturisanju predloga. Molimo pokušajte ponovo.');
      }
    } catch (err) {
      console.error(err);
      setAiSuggestion('Zahtev za zamenu obroka trenutno nije mogao biti obrađen. Proverite da li je vaš API ključ podešen u Secrets panelu.');
    } finally {
      setAiLoading(false);
    }
  };

  const getMoodComment = (mood: string) => {
    switch (mood) {
      case 'srećan': return 'Zdrava hrana i ritam donose fantastičan osmeh na lice!';
      case 'energičan': return 'Maksimalna vitalnost i lakoća pokreta tokom celog dana!';
      case 'pun': return 'Hranljivo, sito i bez imalo težine u želucu!';
      case 'umoran': return 'Vreme je za topao biljni čaj sa cimetom ili kratku šetnju!';
      default: return '';
    }
  };

  const handleAddWeek = () => {
    const plan = customPlans.find(p => p.id === activePlanId);
    if (!plan) return;
    const nextWeekNum = plan.weeks.length + 1;
    const newWeek: WeekPlan = {
      weekName: `Nedelja ${nextWeekNum}`,
      days: []
    };
    const updatedPlans = customPlans.map(p => {
      if (p.id === activePlanId) {
        return {
          ...p,
          weeks: [...p.weeks, newWeek]
        };
      }
      return p;
    });
    saveCustomPlans(updatedPlans);
    setSelectedWeek(nextWeekNum);
    setSelectedDayIdx(0);
  };

  const handleDeleteWeek = (weekIdx: number) => {
    const plan = customPlans.find(p => p.id === activePlanId);
    if (!plan) return;
    const updatedWeeks = plan.weeks.filter((_, idx) => idx !== weekIdx);
    const updatedPlans = customPlans.map(p => {
      if (p.id === activePlanId) {
        return {
          ...p,
          weeks: updatedWeeks
        };
      }
      return p;
    });
    saveCustomPlans(updatedPlans);
    setSelectedWeek(Math.max(1, selectedWeek - 1));
    setSelectedDayIdx(0);
  };

  const handleOpenAddDayModal = () => {
    setEditingDayIdx(null);
    setFormDayName('');
    setFormMeals({
      dorucak: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' },
      uzina: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' },
      rucak: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' },
      vecera: { title: '', description: '', ingredients: '', calories: '', prepTime: '', protein: '', carbs: '', fat: '' }
    });
    setActivePickerMealKey(null);
    setRecipeSearchQuery('');
    setSelectedRecipeCategory('all');
    setShowCustomDayModal(true);
  };

  const handleOpenEditDayModal = () => {
    const days = mealPlan?.days || [];
    const dayToEdit = days[selectedDayIdx];
    if (!dayToEdit) return;
    
    setEditingDayIdx(selectedDayIdx);
    setFormDayName(dayToEdit.dayName);
    setFormMeals({
      dorucak: {
        title: dayToEdit.meals.dorucak?.title || '',
        description: dayToEdit.meals.dorucak?.description || '',
        ingredients: dayToEdit.meals.dorucak?.ingredients.join(', ') || '',
        calories: dayToEdit.meals.dorucak?.calories.toString() || '',
        prepTime: dayToEdit.meals.dorucak?.prepTime || '',
        protein: dayToEdit.meals.dorucak?.protein?.toString() || '',
        carbs: dayToEdit.meals.dorucak?.carbs?.toString() || '',
        fat: dayToEdit.meals.dorucak?.fat?.toString() || ''
      },
      uzina: {
        title: dayToEdit.meals.uzina?.title || '',
        description: dayToEdit.meals.uzina?.description || '',
        ingredients: dayToEdit.meals.uzina?.ingredients.join(', ') || '',
        calories: dayToEdit.meals.uzina?.calories.toString() || '',
        prepTime: dayToEdit.meals.uzina?.prepTime || '',
        protein: dayToEdit.meals.uzina?.protein?.toString() || '',
        carbs: dayToEdit.meals.uzina?.carbs?.toString() || '',
        fat: dayToEdit.meals.uzina?.fat?.toString() || ''
      },
      rucak: {
        title: dayToEdit.meals.rucak?.title || '',
        description: dayToEdit.meals.rucak?.description || '',
        ingredients: dayToEdit.meals.rucak?.ingredients.join(', ') || '',
        calories: dayToEdit.meals.rucak?.calories.toString() || '',
        prepTime: dayToEdit.meals.rucak?.prepTime || '',
        protein: dayToEdit.meals.rucak?.protein?.toString() || '',
        carbs: dayToEdit.meals.rucak?.carbs?.toString() || '',
        fat: dayToEdit.meals.rucak?.fat?.toString() || ''
      },
      vecera: {
        title: dayToEdit.meals.vecera?.title || '',
        description: dayToEdit.meals.vecera?.description || '',
        ingredients: dayToEdit.meals.vecera?.ingredients.join(', ') || '',
        calories: dayToEdit.meals.vecera?.calories.toString() || '',
        prepTime: dayToEdit.meals.vecera?.prepTime || '',
        protein: dayToEdit.meals.vecera?.protein?.toString() || '',
        carbs: dayToEdit.meals.vecera?.carbs?.toString() || '',
        fat: dayToEdit.meals.vecera?.fat?.toString() || ''
      }
    });
    setActivePickerMealKey(null);
    setRecipeSearchQuery('');
    setSelectedRecipeCategory('all');
    setShowCustomDayModal(true);
  };

  const handleDeleteDay = (dayIdx: number) => {
    if (activePlanId === 'official') {
      const officialDaysCount = (mealPlan?.days.length || 0) - userCustomDays.length;
      const customIndex = dayIdx - officialDaysCount;
      if (customIndex >= 0) {
        const updated = userCustomDays.filter((_, idx) => idx !== customIndex);
        setUserCustomDays(updated);
        localStorage.setItem('zdrava_ishrana_custom_days', JSON.stringify(updated));
        setSelectedDayIdx(0);
      }
    } else {
      const updatedPlans = customPlans.map(plan => {
        if (plan.id === activePlanId) {
          const updatedWeeks = plan.weeks.map((week, wIdx) => {
            if (wIdx === selectedWeek - 1) {
              const updatedDays = week.days.filter((_, idx) => idx !== dayIdx);
              return { ...week, days: updatedDays };
            }
            return week;
          });
          return { ...plan, weeks: updatedWeeks };
        }
        return plan;
      });
      saveCustomPlans(updatedPlans);
      setSelectedDayIdx(0);
    }
  };

  const handleSaveDay = () => {
    if (!formDayName.trim()) return;

    const parsedDay: DayPlan = {
      dayName: formDayName.trim(),
      dailyCalories: 0,
      dailyProtein: 0,
      dailyCarbs: 0,
      dailyFat: 0,
      meals: {
        dorucak: {
          title: formMeals.dorucak.title || 'Slobodan doručak',
          description: formMeals.dorucak.description || '',
          ingredients: formMeals.dorucak.ingredients.split(',').map(i => i.trim()).filter(Boolean),
          calories: parseInt(formMeals.dorucak.calories) || 0,
          prepTime: formMeals.dorucak.prepTime || '10 min',
          protein: formMeals.dorucak.protein ? parseInt(formMeals.dorucak.protein) : undefined,
          carbs: formMeals.dorucak.carbs ? parseInt(formMeals.dorucak.carbs) : undefined,
          fat: formMeals.dorucak.fat ? parseInt(formMeals.dorucak.fat) : undefined
        },
        uzina: {
          title: formMeals.uzina.title || 'Zdrava užina',
          description: formMeals.uzina.description || '',
          ingredients: formMeals.uzina.ingredients.split(',').map(i => i.trim()).filter(Boolean),
          calories: parseInt(formMeals.uzina.calories) || 0,
          prepTime: formMeals.uzina.prepTime || '5 min',
          protein: formMeals.uzina.protein ? parseInt(formMeals.uzina.protein) : undefined,
          carbs: formMeals.uzina.carbs ? parseInt(formMeals.uzina.carbs) : undefined,
          fat: formMeals.uzina.fat ? parseInt(formMeals.uzina.fat) : undefined
        },
        rucak: {
          title: formMeals.rucak.title || 'Glavni ručak',
          description: formMeals.rucak.description || '',
          ingredients: formMeals.rucak.ingredients.split(',').map(i => i.trim()).filter(Boolean),
          calories: parseInt(formMeals.rucak.calories) || 0,
          prepTime: formMeals.rucak.prepTime || '25 min',
          protein: formMeals.rucak.protein ? parseInt(formMeals.rucak.protein) : undefined,
          carbs: formMeals.rucak.carbs ? parseInt(formMeals.rucak.carbs) : undefined,
          fat: formMeals.rucak.fat ? parseInt(formMeals.rucak.fat) : undefined
        },
        vecera: {
          title: formMeals.vecera.title || 'Lagana večera',
          description: formMeals.vecera.description || '',
          ingredients: formMeals.vecera.ingredients.split(',').map(i => i.trim()).filter(Boolean),
          calories: parseInt(formMeals.vecera.calories) || 0,
          prepTime: formMeals.vecera.prepTime || '15 min',
          protein: formMeals.vecera.protein ? parseInt(formMeals.vecera.protein) : undefined,
          carbs: formMeals.vecera.carbs ? parseInt(formMeals.vecera.carbs) : undefined,
          fat: formMeals.vecera.fat ? parseInt(formMeals.vecera.fat) : undefined
        }
      },
      wellnessTip: 'Uživajte u svom kreiranom danu!'
    };

    // Calculate calories
    parsedDay.dailyCalories = parsedDay.meals.dorucak.calories + parsedDay.meals.uzina.calories + parsedDay.meals.rucak.calories + parsedDay.meals.vecera.calories;
    
    // Calculate macro specifications using getMealMacros
    const mDor = getMealMacros(parsedDay.meals.dorucak, 'dorucak');
    const mUzi = getMealMacros(parsedDay.meals.uzina, 'uzina');
    const mRuc = getMealMacros(parsedDay.meals.rucak, 'rucak');
    const mVec = getMealMacros(parsedDay.meals.vecera, 'vecera');

    parsedDay.meals.dorucak.protein = mDor.protein;
    parsedDay.meals.dorucak.carbs = mDor.carbs;
    parsedDay.meals.dorucak.fat = mDor.fat;

    parsedDay.meals.uzina.protein = mUzi.protein;
    parsedDay.meals.uzina.carbs = mUzi.carbs;
    parsedDay.meals.uzina.fat = mUzi.fat;

    parsedDay.meals.rucak.protein = mRuc.protein;
    parsedDay.meals.rucak.carbs = mRuc.carbs;
    parsedDay.meals.rucak.fat = mRuc.fat;

    parsedDay.meals.vecera.protein = mVec.protein;
    parsedDay.meals.vecera.carbs = mVec.carbs;
    parsedDay.meals.vecera.fat = mVec.fat;

    parsedDay.dailyProtein = mDor.protein + mUzi.protein + mRuc.protein + mVec.protein;
    parsedDay.dailyCarbs = mDor.carbs + mUzi.carbs + mRuc.carbs + mVec.carbs;
    parsedDay.dailyFat = mDor.fat + mUzi.fat + mRuc.fat + mVec.fat;

    if (activePlanId === 'official') {
      let updatedCustomDays = [...userCustomDays];
      if (editingDayIdx !== null) {
        const officialDaysCount = (mealPlan?.days.length || 0) - userCustomDays.length;
        const customIndex = editingDayIdx - officialDaysCount;
        if (customIndex >= 0) {
          updatedCustomDays[customIndex] = parsedDay;
        }
      } else {
        updatedCustomDays.push(parsedDay);
      }
      setUserCustomDays(updatedCustomDays);
      localStorage.setItem('zdrava_ishrana_custom_days', JSON.stringify(updatedCustomDays));
    } else {
      const updatedPlans = customPlans.map(plan => {
        if (plan.id === activePlanId) {
          const updatedWeeks = plan.weeks.map((week, wIdx) => {
            if (wIdx === selectedWeek - 1) {
              let updatedDays = [...week.days];
              if (editingDayIdx !== null) {
                updatedDays[editingDayIdx] = parsedDay;
              } else {
                updatedDays.push(parsedDay);
              }
              return { ...week, days: updatedDays };
            }
            return week;
          });
          return { ...plan, weeks: updatedWeeks };
        }
        return plan;
      });
      saveCustomPlans(updatedPlans);
    }

    setShowCustomDayModal(false);
    setEditingDayIdx(null);
  };

  const handleMealChange = (mealKey: 'dorucak' | 'uzina' | 'rucak' | 'vecera', field: string, value: string) => {
    setFormMeals(prev => ({
      ...prev,
      [mealKey]: {
        ...prev[mealKey],
        [field]: value
      }
    }));
  };

  const activeDay = mealPlan?.days[selectedDayIdx];

  return (
    <div className="space-y-8" id="meal-plan-view">
      
      {/* 12 Weeks Program Selection Bar */}
      <div className="bg-white border border-stone-100 rounded-3xl p-6 shadow-xs space-y-4">
        {activePlanId === 'official' ? (
          <div>
            <div className="flex justify-between items-center flex-wrap gap-2">
              <span className="text-xs font-extrabold text-theme-primary bg-theme-accent-light px-3 py-1 rounded-full uppercase tracking-wider transition-all duration-500">
                Zvanični Plan Ishrane — 12 Nedelja
              </span>
              <div className="flex gap-2">
                <button onClick={() => setShowMMRulesModal(true)} className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs font-extrabold transition shadow-2xs">
                  <BookOpen className="w-4 h-4 text-emerald-600" /> Pravila Ishrane & Vodič
                </button>
                <button onClick={() => setShowCustomPlanManager(true)} className="flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2 rounded-xl text-xs font-bold transition shadow-xs">
                  <FileText className="w-4 h-4" /> Moji Planovi
                </button>
              </div>
            </div>
            <h2 className="font-display font-extrabold text-2xl text-stone-950 mt-2">
              Započni svoj 12-nedeljni program
            </h2>
            <p className="text-stone-500 text-xs mt-1">
              Izaberite bilo koju od 12 nedelja. Prve dve nedelje sadrže tačan meni iz vašeg programa ishrane, dok preostale nedelje prate iste hemijske zakone kombinovanja i ritma obroka.
            </p>
          </div>
        ) : activePlanId === 'mm-14-weeks' ? (
          <div>
            <div className="flex justify-between items-center flex-wrap gap-2">
              <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full uppercase tracking-wider">
                👦 MM 14-Nedeljni Program (Za Sina)
              </span>
              <div className="flex gap-2 flex-wrap">
                <button onClick={() => setShowMMRulesModal(true)} className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition shadow-xs">
                  <BookOpen className="w-4 h-4" /> 📋 Opšta Pravila, Ritam & Tabela
                </button>
                <button onClick={() => setActivePlanId('official')} className="bg-theme-accent-light hover:bg-theme-accent text-theme-primary px-3 py-1.5 rounded-xl text-xs font-bold transition">
                  Zvanični 12-nedeljni plan
                </button>
                <button onClick={() => setShowCustomPlanManager(true)} className="flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2 rounded-xl text-xs font-bold transition">
                  <FileText className="w-4 h-4" /> Promeni Plan
                </button>
              </div>
            </div>
            <h2 className="font-display font-extrabold text-2xl text-stone-950 mt-2">
              MM 14-Nedeljni Program Ishrane 👦
            </h2>
            <p className="text-stone-500 text-xs mt-1">
              Kompletan program od 14 nedelja sa svim obrocima, receptima i detoks pravilima.
            </p>
          </div>
        ) : (() => {
          const activePlan = customPlans.find(p => p.id === activePlanId);
          return (
            <div>
              <div className="flex justify-between items-center flex-wrap gap-2">
                <span className="text-xs font-extrabold text-amber-700 bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-full uppercase tracking-wider">
                  Moj Prilagođeni Plan — {activePlan?.name || 'Prilagođeni plan'}
                </span>
                <div className="flex gap-2">
                  <button onClick={() => setShowMMRulesModal(true)} className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs font-extrabold transition shadow-2xs">
                    <BookOpen className="w-4 h-4 text-emerald-600" /> Pravila Ishrane
                  </button>
                  <button onClick={() => setActivePlanId('official')} className="bg-theme-accent-light hover:bg-theme-accent text-theme-primary px-3 py-1.5 rounded-xl text-xs font-bold transition">
                    Nazad na zvanični plan
                  </button>
                  <button onClick={() => setShowCustomPlanManager(true)} className="flex items-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2 rounded-xl text-xs font-bold transition">
                    <FileText className="w-4 h-4" /> Promeni Plan
                  </button>
                </div>
              </div>
              <h2 className="font-display font-extrabold text-2xl text-stone-950 mt-2">
                Napravi svoj sopstveni raspored obroka 📋
              </h2>
              <p className="text-stone-500 text-xs mt-1">
                Slobodno dodajte nove nedelje i dane, a zatim prilagodite doručak, užinu, ručak i večeru po svojoj želji.
              </p>
            </div>
          );
        })()}

        {/* Weeks Horizontal Scroll Selector */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin items-center">
          {activePlanId === 'official' ? (
            Array.from({ length: 12 }, (_, i) => i + 1).map((weekNum) => (
              <button
                key={weekNum}
                id={`week-btn-${weekNum}`}
                onClick={() => {
                  setSelectedWeek(weekNum);
                  setSelectedDayIdx(0);
                }}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition shrink-0 duration-300 ${
                  selectedWeek === weekNum
                    ? 'bg-theme-primary text-theme-accent shadow-xs'
                    : 'bg-stone-50 text-stone-600 border border-stone-200/60 hover:bg-stone-100'
                }`}
              >
                Nedelja {weekNum}
                {weekNum <= 6 && <span className="ml-1 text-[9px] bg-amber-100 text-amber-800 px-1 py-0.5 rounded-md font-medium">Zvanična</span>}
              </button>
            ))
          ) : (() => {
            const activePlan = customPlans.find(p => p.id === activePlanId);
            const weeks = activePlan?.weeks || [];
            return (
              <>
                {weeks.map((week, idx) => {
                  const weekNum = idx + 1;
                  return (
                    <div key={idx} className="relative group shrink-0">
                      <button
                        onClick={() => {
                          setSelectedWeek(weekNum);
                          setSelectedDayIdx(0);
                        }}
                        className={`py-2.5 px-4 rounded-xl text-xs font-bold transition duration-300 ${
                          selectedWeek === weekNum
                            ? 'bg-theme-primary text-theme-accent shadow-xs'
                            : 'bg-stone-50 text-stone-600 border border-stone-200/60 hover:bg-stone-100'
                        }`}
                      >
                        {week.weekName || `Nedelja ${weekNum}`}
                      </button>
                      {weeks.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm('Da li ste sigurni da želite da obrišete ovu nedelju i sve njene dane?')) {
                              handleDeleteWeek(idx);
                            }
                          }}
                          className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 hover:scale-110 transition duration-200 shadow-sm"
                          title="Obriši nedelju"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
                <button
                  onClick={handleAddWeek}
                  className="flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold bg-theme-accent-light text-theme-primary hover:bg-theme-accent border border-theme-accent-border transition shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Dodaj Nedelju
                </button>
              </>
            );
          })()}
        </div>
      </div>

      {/* View Mode Toggle Switch */}
      {mealPlan && (
        <div className="flex bg-stone-100 p-1.5 rounded-2xl w-fit border border-stone-200/40">
          <button
            onClick={() => setViewMode('daily')}
            className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-extrabold transition-all duration-300 ${
              viewMode === 'daily'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            {isEn ? 'Daily Schedule 📝' : 'Dnevni Detalji 📝'}
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-extrabold transition-all duration-300 ${
              viewMode === 'calendar'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            <Calendar className="w-4 h-4 text-theme-primary" />
            {isEn ? 'Weekly Calendar (Drag & Drop) 📅' : 'Nedeljni Kalendar (Drag & Drop) 📅'}
          </button>
        </div>
      )}

      {mealPlan && viewMode === 'daily' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Plan Area */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Day Switcher */}
            <div className="bg-white p-2 rounded-2xl border border-stone-200/60 flex gap-2 overflow-x-auto items-center">
              {mealPlan.days.length === 0 ? (
                <span className="text-stone-400 text-xs py-2 px-3">Nema kreiranih dana u ovoj nedelji.</span>
              ) : (
                mealPlan.days.map((day, idx) => (
                  <button
                    key={idx}
                    id={`day-tab-${idx}`}
                    onClick={() => setSelectedDayIdx(idx)}
                    className={`flex-1 py-3 px-4 rounded-xl font-display font-bold text-xs transition-all shrink-0 duration-300 ${
                      selectedDayIdx === idx 
                        ? 'bg-theme-primary text-theme-accent shadow-sm' 
                        : 'text-stone-600 hover:bg-theme-accent-light/30 hover:text-stone-900'
                    }`}
                  >
                    {day.dayName.split(' ')[0]}
                  </button>
                ))
              )}
              <button
                onClick={handleOpenAddDayModal}
                className="flex-shrink-0 p-3 bg-stone-100 hover:bg-theme-accent-light text-stone-600 hover:text-theme-primary rounded-xl transition-all"
                title="Napravi svoj dan"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Day Overview Card */}
            {activeDay ? (
              <div className="bg-theme-primary text-white rounded-[2.5rem] p-6 relative overflow-hidden shadow-sm transition-all duration-500">
                <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-44 h-44 bg-theme-accent/10 rounded-full blur-3xl transition-all duration-500"></div>
                <div className="relative z-10 space-y-4">
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 text-theme-accent font-bold text-xs uppercase tracking-wider transition-colors duration-500">
                      <Calendar className="w-4 h-4" /> NEDELJA {selectedWeek} • AKTIVAN DAN
                    </div>
                    
                    {/* Edit/Delete Day Controls */}
                    {(activePlanId !== 'official' || selectedDayIdx >= (mealPlan.days.length - userCustomDays.length)) && (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={handleOpenEditDayModal}
                          className="bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-xl text-xs font-bold transition"
                        >
                          Izmeni Dan
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm(`Da li ste sigurni da želite da obrišete dan "${activeDay.dayName}"?`)) {
                              handleDeleteDay(selectedDayIdx);
                            }
                          }}
                          className="bg-red-500/20 hover:bg-red-500/40 text-red-200 px-3 py-1 rounded-xl text-xs font-bold transition"
                        >
                          Obriši
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="font-display font-extrabold text-2xl">{activeDay.dayName}</h3>
                  
                  {(() => {
                    const dailyTotalG = (activeDay.dailyProtein + activeDay.dailyCarbs + activeDay.dailyFat) || 1;
                    const dailyPPct = Math.round((activeDay.dailyProtein / dailyTotalG) * 100);
                    const dailyCPct = Math.round((activeDay.dailyCarbs / dailyTotalG) * 100);
                    const dailyFPct = Math.max(0, 100 - dailyPPct - dailyCPct);

                    return (
                      <div className="space-y-3 pt-4 border-t border-white/10 font-sans">
                        <div className="grid grid-cols-4 gap-2 md:gap-4 text-center">
                          <div>
                            <div className="text-[10px] text-stone-300">Dnevne kalorije</div>
                            <div className="text-sm md:text-base font-bold text-theme-accent transition-colors duration-500">{activeDay.dailyCalories} kcal</div>
                          </div>
                          <div>
                            <div className="text-[10px] text-emerald-300 font-medium">Proteini</div>
                            <div className="text-xs md:text-sm font-extrabold text-white">{activeDay.dailyProtein}g <span className="text-[10px] text-emerald-300 font-normal">({dailyPPct}%)</span></div>
                          </div>
                          <div>
                            <div className="text-[10px] text-sky-300 font-medium">Ugljeni H.</div>
                            <div className="text-xs md:text-sm font-extrabold text-white">{activeDay.dailyCarbs}g <span className="text-[10px] text-sky-300 font-normal">({dailyCPct}%)</span></div>
                          </div>
                          <div>
                            <div className="text-[10px] text-rose-300 font-medium">Masti</div>
                            <div className="text-xs md:text-sm font-extrabold text-white">{activeDay.dailyFat}g <span className="text-[10px] text-rose-300 font-normal">({dailyFPct}%)</span></div>
                          </div>
                        </div>

                        {/* Tri-color progress bar */}
                        <div className="space-y-1">
                          <div className="w-full h-2.5 bg-black/30 rounded-full overflow-hidden flex border border-white/10">
                            <div style={{ width: `${dailyPPct}%` }} className="bg-emerald-400 h-full transition-all duration-500" title={`Proteini: ${dailyPPct}%`} />
                            <div style={{ width: `${dailyCPct}%` }} className="bg-sky-400 h-full transition-all duration-500" title={`Ugljeni Hidrati: ${dailyCPct}%`} />
                            <div style={{ width: `${dailyFPct}%` }} className="bg-rose-400 h-full transition-all duration-500" title={`Masti: ${dailyFPct}%`} />
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-stone-300 px-0.5">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400"></span> Proteini {dailyPPct}%</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-400"></span> Ugljeni H. {dailyCPct}%</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-400"></span> Masti {dailyFPct}%</span>
                          </div>
                        </div>

                        {/* Button for Day Macro Optimization */}
                        <button
                          onClick={() => setShowDayMacroModal(true)}
                          className="w-full py-2 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                        >
                          <span>⚖️</span>
                          <span>{isEn ? 'Optimize Day Macronutrients Ratio' : 'Prilagodi i optimizuj makroe ovog dana'}</span>
                        </button>
                      </div>
                    );
                  })()}
                </div>
              </div>
            ) : (
              <div className="bg-stone-50 border border-dashed border-stone-200 rounded-[2.5rem] p-12 text-center text-stone-400 space-y-3">
                <Calendar className="w-10 h-10 mx-auto text-stone-300" />
                <h4 className="font-bold text-stone-700">Nema dodatih dana u ovoj nedelji</h4>
                <p className="text-xs max-w-sm mx-auto">Kliknite na dugme "+" u gornjem desnom uglu panela sa danima da biste kreirali svoj prvi dan u ovoj nedelji.</p>
                <button 
                  onClick={handleOpenAddDayModal}
                  className="bg-theme-primary hover:bg-theme-primary-hover text-white font-bold px-4 py-2 rounded-xl text-xs transition"
                >
                  Dodaj svoj dan
                </button>
              </div>
            )}

            {/* Meals List */}
            {activeDay && (
              <div className="space-y-4">
                {([
                  { key: 'dorucak', label: 'Doručak 🌅', color: 'border-l-amber-500' },
                  { key: 'uzina', label: 'Užina 🍎', color: 'border-l-pink-500' },
                  { key: 'rucak', label: 'Ručak ☀️', color: 'border-l-theme-primary' },
                  { key: 'vecera', label: 'Večera 🌌', color: 'border-l-indigo-500' }
                ] as const).map(({ key, label, color }) => {
                  const meal: MealItem = activeDay.meals[key];
                  if (!meal) return null;

                  const mealId = `${selectedWeek}-${selectedDayIdx}-${key}`;
                  const isCompleted = stats.completedTasks.includes(mealId);

                  return (
                    <div 
                      key={key}
                      className={`bg-white rounded-3xl border border-stone-100 p-5 shadow-sm border-l-4 ${color} transition-all duration-300 ${
                        isCompleted ? 'opacity-70 bg-stone-50/50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        
                        {/* Checkbox */}
                        <button
                          id={`complete-meal-${mealId}`}
                          onClick={() => toggleMealComplete(mealId, meal.calories)}
                          className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-1 transition-all ${
                            isCompleted 
                              ? 'bg-theme-primary border-theme-primary text-white' 
                              : 'border-stone-300 hover:border-theme-primary'
                          }`}
                        >
                          {isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
                        </button>

                        {/* Content */}
                        <div className="flex-grow space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">{label}</span>
                            <span className="text-stone-300 text-[10px]">•</span>
                            <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">{meal.calories} kcal</span>
                            <span className="text-stone-300 text-[10px]">•</span>
                            <span className="text-[10px] font-semibold text-stone-600">{meal.prepTime}</span>
                          </div>
                          <h4 className="font-display font-bold text-stone-900 text-sm md:text-base">{meal.title}</h4>
                          <p className="text-stone-500 text-xs leading-relaxed">{meal.description}</p>

                          {/* Per-meal Macronutrient Specifications */}
                          {(() => {
                            const macros = getMealMacros(meal, key);
                            return (
                              <div className="p-2.5 bg-stone-50/80 rounded-2xl border border-stone-200/60 space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-md">
                                    🥩 Proteini: {macros.protein}g <span className="text-[9px] text-emerald-600 font-normal">({macros.pPct}%)</span>
                                  </span>
                                  <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200/60 px-2 py-0.5 rounded-md">
                                    🌾 Ugljeni H: {macros.carbs}g <span className="text-[9px] text-sky-600 font-normal">({macros.cPct}%)</span>
                                  </span>
                                  <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200/60 px-2 py-0.5 rounded-md">
                                    🥑 Masti: {macros.fat}g <span className="text-[9px] text-rose-600 font-normal">({macros.fPct}%)</span>
                                  </span>
                                </div>
                                <div className="w-full h-1.5 bg-stone-200/60 rounded-full overflow-hidden flex">
                                  <div style={{ width: `${macros.pPct}%` }} className="bg-emerald-500 h-full" title={`Proteini: ${macros.pPct}%`} />
                                  <div style={{ width: `${macros.cPct}%` }} className="bg-sky-500 h-full" title={`Ugljeni H: ${macros.cPct}%`} />
                                  <div style={{ width: `${macros.fPct}%` }} className="bg-rose-500 h-full" title={`Masti: ${macros.fPct}%`} />
                                </div>
                              </div>
                            );
                          })()}

                          {/* Expandable ingredients list */}
                          <div className="pt-2 flex flex-wrap items-center gap-2 md:gap-4">
                            <button
                              id={`expand-ingredients-${mealId}`}
                              onClick={() => setExpandedMeal(expandedMeal === mealId ? null : mealId)}
                              className="text-[11px] font-bold text-theme-primary hover:text-theme-primary-hover flex items-center gap-1"
                            >
                              {expandedMeal === mealId ? 'Sakrij sastojke ▲' : 'Pogledaj detalje ▼'}
                            </button>

                            <button
                              id={`ai-replace-btn-${mealId}`}
                              onClick={() => handleRequestReplacement(key, meal)}
                              className="text-[11px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 bg-amber-50 hover:bg-amber-100/60 px-2.5 py-1 rounded-lg transition"
                            >
                              <MessageSquare className="w-3 h-3" /> Zameni preko AI
                            </button>
                          </div>

                          {expandedMeal === mealId && (() => {
                            const matchingRecipe = findMatchingRecipe(meal.title);
                            const instructions = getMealInstructions(meal, matchingRecipe);
                            const { funFact, improvements } = getMealFunFactAndImprovements(meal.title, meal.ingredients);
                            const imgUrl = matchingRecipe?.imageUrl || getBestImageForRecipe(
                              meal.title,
                              key === 'uzina' ? 'slatkiši' : key === 'dorucak' ? 'kaše' : key === 'vecera' ? 'salate' : 'kuvana-jela',
                              meal.ingredients
                            );
                            
                            // Construct virtual recipe so we can open ANY meal in the full recipe modal!
                            const virtualRecipe: Recipe = matchingRecipe ? {
                              ...matchingRecipe,
                              funFact: matchingRecipe.funFact || funFact,
                              improvements: matchingRecipe.improvements && matchingRecipe.improvements.length > 0 ? matchingRecipe.improvements : improvements
                            } : {
                              id: `temp-${mealId}`,
                              title: meal.title,
                              category: key === 'uzina' ? 'slatkiši' : 'kuvana-jela',
                              prepTime: parseInt(meal.prepTime) || 15,
                              calories: meal.calories,
                              protein: key === 'dorucak' ? 25 : key === 'rucak' ? 35 : key === 'vecera' ? 20 : 10,
                              carbs: key === 'dorucak' ? 30 : key === 'rucak' ? 40 : key === 'vecera' ? 10 : 25,
                              fat: key === 'dorucak' ? 10 : key === 'rucak' ? 12 : key === 'vecera' ? 8 : 4,
                              ingredients: meal.ingredients,
                              instructions: instructions,
                              imageUrl: imgUrl,
                              difficulty: 'Lako',
                              funFact: funFact,
                              improvements: improvements
                            };

                            return (
                              <div className="mt-4 bg-stone-50 rounded-3xl p-5 border border-stone-200/60 animate-fade-in space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
                                  {/* Ingredients column */}
                                  <div className="md:col-span-2 space-y-2">
                                    <h5 className="text-[10px] font-bold text-stone-800 uppercase tracking-wide border-b border-stone-200 pb-1 flex items-center gap-1">
                                      🍎 Potrebni sastojci:
                                    </h5>
                                    <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                                      {meal.ingredients.map((ing, idx) => (
                                        <div key={idx} className="text-xs text-stone-600 flex items-start gap-1.5">
                                          <span className="text-theme-primary font-bold shrink-0">•</span>
                                          <span>{ing}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Instructions column */}
                                  <div className="md:col-span-3 space-y-2">
                                    <h5 className="text-[10px] font-bold text-stone-800 uppercase tracking-wide border-b border-stone-200 pb-1 flex items-center gap-1">
                                      🧑‍🍳 Način pripreme (Recept):
                                    </h5>
                                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                                      {instructions.map((step, idx) => (
                                        <div key={idx} className="text-xs text-stone-600 flex gap-2">
                                          <span className="flex items-center justify-center w-4 h-4 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold shrink-0 mt-0.5">
                                            {idx + 1}
                                          </span>
                                          <p className="flex-1">{step}</p>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {/* Actions Bar */}
                                <div className="pt-3 border-t border-stone-200/60 flex flex-wrap gap-2 items-center justify-between">
                                  <button
                                    id={`add-meal-shopping-${mealId}`}
                                    onClick={() => {
                                      onAddToShoppingList(meal.ingredients, meal.title, key === 'uzina' ? 'slatkiši' : 'obrok');
                                    }}
                                    className="bg-theme-primary hover:bg-theme-primary-hover text-theme-accent font-bold text-xs py-2 px-4 rounded-xl transition flex items-center gap-1.5 animate-fade-in"
                                  >
                                    <Plus className="w-4 h-4" /> Dodaj u šoping listu
                                  </button>

                                  <button
                                    id={`open-full-recipe-${mealId}`}
                                    onClick={() => setSelectedRecipeForModal(virtualRecipe)}
                                    className="bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 font-bold text-xs py-2 px-4 rounded-xl transition flex items-center gap-1.5"
                                  >
                                    <BookOpen className="w-3.5 h-3.5 text-stone-500" /> 
                                    {matchingRecipe ? 'Otvori ceo recept 📖' : 'Pogledaj ceo prozor recepta 🔍'}
                                  </button>
                                </div>
                              </div>
                            );
                          })()}

                        </div>

                        {/* Image Thumbnail */}
                        {(() => {
                          const matchingRecipe = findMatchingRecipe(meal.title);
                          const imgUrl = matchingRecipe?.imageUrl || getBestImageForRecipe(
                            meal.title,
                            key === 'uzina' ? 'slatkiši' : key === 'dorucak' ? 'kaše' : key === 'vecera' ? 'salate' : 'kuvana-jela',
                            meal.ingredients
                          );
                          return (
                            <div 
                              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden shrink-0 border border-stone-100 shadow-xs cursor-pointer group hover:border-theme-primary/50 transition-all duration-300"
                              onClick={() => {
                                const { funFact, improvements } = getMealFunFactAndImprovements(meal.title, meal.ingredients);
                                if (matchingRecipe) {
                                  setSelectedRecipeForModal({
                                    ...matchingRecipe,
                                    funFact: matchingRecipe.funFact || funFact,
                                    improvements: matchingRecipe.improvements && matchingRecipe.improvements.length > 0 ? matchingRecipe.improvements : improvements
                                  });
                                } else {
                                  const instructions = getMealInstructions(meal, null);
                                  const virtualRecipe: Recipe = {
                                    id: `temp-${mealId}`,
                                    title: meal.title,
                                    category: key === 'uzina' ? 'slatkiši' : 'kuvana-jela',
                                    prepTime: parseInt(meal.prepTime) || 15,
                                    calories: meal.calories,
                                    protein: key === 'dorucak' ? 25 : key === 'rucak' ? 35 : key === 'vecera' ? 20 : 10,
                                    carbs: key === 'dorucak' ? 30 : key === 'rucak' ? 40 : key === 'vecera' ? 10 : 25,
                                    fat: key === 'dorucak' ? 10 : key === 'rucak' ? 12 : key === 'vecera' ? 8 : 4,
                                    ingredients: meal.ingredients,
                                    instructions: instructions,
                                    imageUrl: imgUrl,
                                    difficulty: 'Lako',
                                    funFact: funFact,
                                    improvements: improvements
                                  };
                                  setSelectedRecipeForModal(virtualRecipe);
                                }
                              }}
                            >
                              <img 
                                src={getLocalRecipeImagePath(meal.title)} 
                                alt={meal.title} 
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  const currentSrc = e.currentTarget.src;
                                  if (!currentSrc.includes(imgUrl)) {
                                    e.currentTarget.src = imgUrl;
                                  } else {
                                    e.currentTarget.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80';
                                  }
                                }}
                                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                              />
                            </div>
                          );
                        })()}

                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Wellness Tip */}
            {activeDay && activeDay.wellnessTip && (
              <div className="bg-theme-accent-light/80 border border-theme-accent-border p-5 rounded-3xl flex gap-3.5 shadow-xs">
                <Heart className="w-6 h-6 text-theme-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-theme-primary text-sm">Preporuka dana</h4>
                  <p className="text-theme-text/80 text-xs mt-1 leading-relaxed">{activeDay.wellnessTip}</p>
                </div>
              </div>
            )}

          </div>

          {/* Interactive Trackers Sidebar */}
          <div className="space-y-6">
            
            {/* Calorie Progress Meter */}
            <div className="bg-white rounded-3xl border border-stone-100 p-6 shadow-sm space-y-5">
              <h3 className="font-display font-bold text-stone-900 text-base border-b border-stone-100 pb-3 flex items-center gap-2">
                <Activity className="w-5 h-5 text-amber-500" /> Dnevni Unos Kalorija
              </h3>

              <div className="flex flex-col items-center justify-center py-4">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                      className="text-stone-100"
                      strokeWidth="3.2"
                      stroke="currentColor"
                      fill="transparent"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-theme-primary transition-all duration-500"
                      strokeWidth="3.2"
                      strokeDasharray={`${Math.min((stats.caloriesConsumed / stats.calorieGoal) * 100, 100)}, 100`}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-bold font-display text-stone-900">{stats.caloriesConsumed}</span>
                    <span className="text-[9px] text-stone-400 uppercase tracking-wider font-bold">od {stats.calorieGoal} kcal</span>
                  </div>
                </div>

                <div className="text-center mt-4 space-y-1">
                  <div className="text-xs text-stone-500 font-bold">
                    Cilj: <span className="text-theme-primary font-extrabold">{Math.round((stats.caloriesConsumed / stats.calorieGoal) * 100)}%</span>
                  </div>
                  <p className="text-[10px] text-stone-400 max-w-[200px] mx-auto leading-relaxed">
                    Čekirajte obroke na levoj strani nakon što ih pojedete.
                  </p>
                </div>
              </div>
            </div>

            {/* Hydration Tracker */}
            <div className="bg-white rounded-3xl border border-stone-100 p-6 shadow-sm space-y-4">
              <h3 className="font-display font-bold text-stone-900 text-base border-b border-stone-100 pb-3 flex items-center justify-between">
                <span>🥤 Čuvar Hidratacije</span>
                {stats.waterIntake > 0 && (
                  <button 
                    id="reset-water-btn"
                    onClick={handleResetWater} 
                    className="text-[10px] text-stone-400 hover:text-red-500 font-bold"
                  >
                    Reset
                  </button>
                )}
              </h3>

              <div className="flex items-center gap-6 py-1">
                {/* Visual Water Cup */}
                <div className="relative w-14 h-20 border-3 border-stone-300 rounded-b-xl rounded-t-sm overflow-hidden shrink-0 bg-stone-50">
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-blue-500/85 transition-all duration-500"
                    style={{ height: `${Math.min((stats.waterIntake / stats.waterGoal) * 100, 100)}%` }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-blue-400/50 animate-pulse"></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-stone-800">
                    {stats.waterIntake}ml
                  </div>
                </div>

                <div className="flex-grow space-y-2">
                  <div className="text-xs text-stone-600 font-medium">
                    Unos danas: <span className="font-extrabold text-theme-primary">{stats.waterIntake}ml</span> / {stats.waterGoal}ml
                  </div>
                  <button
                    id="add-water-cup-btn"
                    onClick={handleAddWater}
                    className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1 border border-blue-100"
                  >
                    <Plus className="w-3.5 h-3.5" /> Popij čašu vode (+250ml)
                  </button>
                </div>
              </div>

              {stats.waterIntake >= stats.waterGoal && (
                <div className="bg-blue-50 text-blue-800 text-[10px] font-bold p-3 rounded-xl flex items-center gap-2 animate-bounce">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                  Sjajno! Uneli ste preporučenu tečnost! 💧
                </div>
              )}
            </div>

            {/* Mood Tracker */}
            <div className="bg-white rounded-3xl border border-stone-100 p-6 shadow-sm space-y-4">
              <h3 className="font-display font-bold text-stone-900 text-base border-b border-stone-100 pb-3">
                🥑 Kako se osećaš danas?
              </h3>
              
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'srećan', emoji: '😄', label: 'Srećno' },
                  { id: 'energičan', emoji: '🏃', label: 'Sveže' },
                  { id: 'pun', emoji: '🥑', label: 'Sito' },
                  { id: 'umoran', emoji: '😴', label: 'Umor' }
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`mood-btn-${item.id}`}
                    onClick={() => setStats(prev => ({ ...prev, mood: item.id }))}
                    className={`p-2 rounded-xl text-center border transition ${
                      stats.mood === item.id 
                        ? 'bg-theme-accent-light border-theme-accent-border ring-2 ring-theme-primary/10' 
                        : 'bg-stone-50 border-stone-100 hover:bg-stone-100/50'
                    }`}
                  >
                    <div className="text-xl">{item.emoji}</div>
                    <div className="text-[9px] text-stone-500 font-bold mt-1">{item.label}</div>
                  </button>
                ))}
              </div>

              <div className="bg-stone-50 p-3 rounded-xl border border-stone-100/60 flex items-center">
                <p className="text-[11px] text-stone-600 italic">
                  "{getMoodComment(stats.mood)}"
                </p>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* WEEKLY CALENDAR VIEW MODE */}
      {mealPlan && viewMode === 'calendar' && (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 animate-fade-in" id="calendar-grid-view">
          
          {/* Left Column: Draggable Recipe List */}
          <div className="xl:col-span-1 bg-white border border-stone-100 rounded-3xl p-5 shadow-xs space-y-4 max-h-[85vh] flex flex-col sticky top-4">
            <div>
              <h3 className="font-display font-extrabold text-base text-stone-900">
                {isEn ? 'Healthy Recipe Database' : 'Baza Zdravih Recepata'}
              </h3>
              <p className="text-stone-400 text-[11px] mt-0.5">
                {isEn ? 'Drag recipes or use quick-add buttons' : 'Prevucite obroke u kalendar ili koristite brze tastere'}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder={isEn ? "Search by name or ingredients..." : "Pretraži po nazivu / sastojku..."}
                value={calendarSearch}
                onChange={(e) => setCalendarSearch(e.target.value)}
                className="w-full p-2.5 pl-8 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-theme-primary bg-stone-50"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-2.5 top-3" />
              {calendarSearch && (
                <button
                  onClick={() => setCalendarSearch('')}
                  className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1 pb-2 border-b border-stone-100">
              <button
                onClick={() => setCalendarCategory('all')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                  calendarCategory === 'all'
                    ? 'bg-theme-primary text-theme-accent shadow-xs'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200/50'
                }`}
              >
                {isEn ? 'All' : 'Sve'}
              </button>
              {Object.entries(CATEGORY_NAMES_SERBIAN).map(([catKey, catName]) => (
                <button
                  key={catKey}
                  onClick={() => setCalendarCategory(catKey)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                    calendarCategory === catKey
                      ? 'bg-theme-primary text-theme-accent shadow-xs'
                      : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200/50'
                  }`}
                >
                  {catName}
                </button>
              ))}
            </div>

            {/* Recipes Scrollable List */}
            <div className="flex-grow overflow-y-auto pr-1 space-y-2.5 scrollbar-thin">
              {(() => {
                const filtered = BASE_RECIPES.filter(recipe => {
                  const matchesCategory = calendarCategory === 'all' || recipe.category === calendarCategory;
                  const matchesSearch = recipe.title.toLowerCase().includes(calendarSearch.toLowerCase()) ||
                    recipe.ingredients.some(i => i.toLowerCase().includes(calendarSearch.toLowerCase()));
                  return matchesCategory && matchesSearch;
                });

                if (filtered.length === 0) {
                  return (
                    <div className="text-center py-8 text-stone-400 text-xs">
                      {isEn ? 'No recipes found' : 'Nema pronađenih recepata'}
                    </div>
                  );
                }

                return filtered.map(recipe => (
                  <div
                    key={recipe.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', recipe.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    className="p-2.5 bg-white border border-stone-200/70 hover:border-theme-primary rounded-2xl cursor-grab active:cursor-grabbing transition duration-200 flex items-center justify-between gap-2 shadow-xs hover:shadow-md group relative font-sans"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={getLocalRecipeImagePath(recipe.title)}
                          alt={recipe.title}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-xl object-cover border border-stone-100"
                          onError={(e) => {
                            const currentSrc = e.currentTarget.src;
                            const fallback = recipe.imageUrl || getBestImageForRecipe(recipe.title, recipe.category, recipe.ingredients);
                            if (!currentSrc.includes(fallback)) {
                              e.currentTarget.src = fallback;
                            } else {
                              e.currentTarget.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80';
                            }
                          }}
                        />
                        <div className="absolute -top-1 -left-1 bg-white rounded-full p-0.5 border border-stone-100 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                          <GripVertical className="w-3 h-3 text-stone-500" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-stone-800 leading-tight truncate group-hover:text-theme-primary">
                          {recipe.title}
                        </h4>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[9px] font-extrabold text-amber-600 bg-amber-50 px-1 py-0.2 rounded">
                            {recipe.calories} kcal
                          </span>
                          <span className="text-[9px] text-stone-400 font-medium">
                            {recipe.prepTime} min
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Quick schedule assign / More Info */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        title={isEn ? "Add to calendar" : "Rasporedi u kalendar"}
                        onClick={() => {
                          setMobileAssigningRecipe(recipe);
                          if (recipe.category === 'testo' || recipe.category === 'sendviči') {
                            setMobileAssignMealKey('dorucak');
                          } else if (recipe.category === 'slatkiši' || recipe.category === 'sokovi-i-smoothie') {
                            setMobileAssignMealKey('uzina');
                          } else if (recipe.category === 'kuvana-jela' || recipe.category === 'meso' || recipe.category === 'riba') {
                            setMobileAssignMealKey('rucak');
                          } else {
                            setMobileAssignMealKey('vecera');
                          }
                        }}
                        className="bg-theme-accent-light hover:bg-theme-accent text-theme-primary p-1.5 rounded-xl transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>

          {/* Right Column: Weekly Grid */}
          <div className="xl:col-span-3 space-y-4">
            <div className="bg-theme-primary text-theme-accent rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
              <div>
                <h3 className="font-display font-extrabold text-lg text-white">
                  {isEn ? `Weekly Meal Calendar — Week ${selectedWeek}` : `Nedeljni Kalendar Obroka — Nedelja ${selectedWeek}`}
                </h3>
                <p className="text-theme-accent/80 text-xs mt-0.5 font-sans">
                  {isEn ? 'Drag healthy recipes directly into meal slots' : 'Prevucite zdrave recepte direktno u polja za doručak, užinu, ručak ili večeru.'}
                </p>
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/5 text-xs font-bold shrink-0 self-start md:self-auto flex items-center gap-2 font-sans">
                <Sparkles className="w-4 h-4 text-theme-accent animate-pulse" />
                {isEn ? 'Interactive Planner Active' : 'Interaktivni planer je aktivan'}
              </div>
            </div>

            {/* 7-Day Columns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4">
              {mealPlan.days.map((day, dIdx) => (
                <div key={dIdx} className="bg-white border border-stone-200/60 rounded-[1.75rem] p-4 flex flex-col justify-between shadow-xs hover:border-stone-300 transition-all duration-300">
                  <div className="space-y-3.5">
                    {/* Day Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-2.5">
                      <div>
                        <h4 className="font-display font-extrabold text-sm text-stone-900 leading-tight">
                          {day.dayName}
                        </h4>
                        <span className="text-[10px] text-stone-400 font-medium font-sans">
                          {isEn ? 'Scheduled meals' : 'Planirani obroci'}
                        </span>
                      </div>
                      <span className="text-[10px] font-extrabold text-theme-primary bg-theme-accent-light px-2 py-0.5 rounded-lg shrink-0 font-sans">
                        {day.dailyCalories} kcal
                      </span>
                    </div>

                    {/* Meal Slots List */}
                    <div className="space-y-2.5 font-sans">
                      {([
                        { key: 'dorucak', label: isEn ? 'Breakfast' : 'Doručak', emoji: '🌅', color: 'border-l-amber-400 bg-amber-50/15' },
                        { key: 'uzina', label: isEn ? 'Snack' : 'Užina', emoji: '🍎', color: 'border-l-pink-400 bg-pink-50/15' },
                        { key: 'rucak', label: isEn ? 'Lunch' : 'Ručak', emoji: '☀️', color: 'border-l-theme-primary bg-theme-accent-light/15' },
                        { key: 'vecera', label: isEn ? 'Dinner' : 'Večera', emoji: '🌌', color: 'border-l-indigo-400 bg-indigo-50/15' }
                      ] as const).map(({ key, label, emoji, color }) => {
                        const meal = day.meals[key];
                        const isOver = dragOverSlot?.dayIdx === dIdx && dragOverSlot?.mealKey === key;

                        return (
                          <div
                            key={key}
                            onDragOver={(e) => {
                              e.preventDefault();
                              if (dragOverSlot?.dayIdx !== dIdx || dragOverSlot?.mealKey !== key) {
                                setDragOverSlot({ dayIdx: dIdx, mealKey: key });
                              }
                            }}
                            onDragLeave={() => {
                              setDragOverSlot(null);
                            }}
                            onDrop={(e) => {
                              e.preventDefault();
                              setDragOverSlot(null);
                              const recipeId = e.dataTransfer.getData('text/plain');
                              const foundRecipe = BASE_RECIPES.find(r => r.id === recipeId);
                              if (foundRecipe) {
                                handleUpdateMeal(dIdx, key, foundRecipe);
                              }
                            }}
                            className={`border border-stone-200/60 border-l-4 rounded-xl p-2.5 transition-all duration-300 flex flex-col justify-between gap-1 group/slot ${color} ${
                              isOver 
                                ? 'border-dashed border-theme-primary scale-[1.02] bg-theme-accent-light/40 ring-2 ring-theme-primary/20' 
                                : ''
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[9px] font-extrabold uppercase tracking-wider text-stone-500 flex items-center gap-1">
                                <span>{emoji}</span> {label}
                              </span>
                              {meal && (
                                <button
                                  onClick={() => handleRemoveMealFromDay(dIdx, key)}
                                  className="text-stone-400 hover:text-red-500 hover:bg-stone-100 rounded-md p-0.5 opacity-0 group-hover/slot:opacity-100 transition duration-150 shrink-0"
                                  title={isEn ? "Remove meal" : "Ukloni obrok"}
                                >
                                  <X className="w-3 h-3 stroke-[3]" />
                                </button>
                              )}
                            </div>

                            {meal ? (() => {
                              const macros = getMealMacros(meal, key);
                              return (
                                <div className="mt-0.5 min-w-0 space-y-1">
                                  <p className="font-bold text-xs text-stone-800 leading-tight truncate">
                                    {meal.title}
                                  </p>
                                  <div className="flex flex-wrap items-center gap-1">
                                    <span className="text-[8px] font-bold text-amber-700 bg-amber-50 px-1 rounded">
                                      {meal.calories} kcal
                                    </span>
                                    <span className="text-[8px] text-stone-400">
                                      {meal.prepTime}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-1 text-[8px] font-bold">
                                    <span className="text-emerald-700 bg-emerald-50 px-1 rounded">P: {macros.protein}g</span>
                                    <span className="text-sky-700 bg-sky-50 px-1 rounded">UH: {macros.carbs}g</span>
                                    <span className="text-rose-700 bg-rose-50 px-1 rounded">M: {macros.fat}g</span>
                                  </div>
                                </div>
                              );
                            })() : (
                              <div className="py-2.5 border border-dashed border-stone-200 rounded-lg text-center mt-1">
                                <span className="text-[9px] text-stone-400 font-medium">
                                  {isOver ? (isEn ? 'Drop here!' : 'Spusti obrok!') : (isEn ? '+ Drag or Add' : '+ Prevuci')}
                                </span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100 mt-4 flex flex-wrap items-center justify-between text-[10px] font-sans gap-1">
                    <div className="text-stone-500">
                      P: <span className="font-bold text-emerald-700">{day.dailyProtein}g</span>
                    </div>
                    <div className="text-stone-500">
                      UH: <span className="font-bold text-sky-700">{day.dailyCarbs}g</span>
                    </div>
                    <div className="text-stone-500">
                      M: <span className="font-bold text-rose-700">{day.dailyFat}g</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* MOBILE QUICK ASSIGN MODAL */}
      {mobileAssigningRecipe && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="mobile-assign-modal">
          <div className="bg-white rounded-3xl border border-stone-100 max-w-md w-full overflow-hidden shadow-2xl flex flex-col p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-display font-extrabold text-base text-stone-900">
                {isEn ? 'Schedule Recipe' : 'Rasporedi recept'}
              </h3>
              <button onClick={() => setMobileAssigningRecipe(null)} className="p-1 hover:bg-stone-100 rounded-lg transition">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-100 font-sans">
              <img
                src={getLocalRecipeImagePath(mobileAssigningRecipe.title)}
                alt={mobileAssigningRecipe.title}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shrink-0 border border-stone-200"
                onError={(e) => {
                  const currentSrc = e.currentTarget.src;
                  const fallback = mobileAssigningRecipe.imageUrl || getBestImageForRecipe(mobileAssigningRecipe.title, mobileAssigningRecipe.category, mobileAssigningRecipe.ingredients);
                  if (!currentSrc.includes(fallback)) {
                    e.currentTarget.src = fallback;
                  } else {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80';
                  }
                }}
              />
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-stone-950 leading-tight truncate">{mobileAssigningRecipe.title}</h4>
                <span className="text-[11px] font-bold text-theme-primary bg-theme-accent-light px-1.5 py-0.5 rounded mt-1 inline-block">
                  {mobileAssigningRecipe.calories} kcal
                </span>
              </div>
            </div>

            <div className="space-y-3 font-sans">
              {/* Day selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-500 uppercase">
                  {isEn ? 'Select Day' : 'Izaberi Dan'}
                </label>
                <select
                  value={mobileAssignDayIdx}
                  onChange={(e) => setMobileAssignDayIdx(parseInt(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-sm font-medium focus:outline-none focus:border-theme-primary bg-white"
                >
                  {mealPlan.days.map((day, idx) => (
                    <option key={idx} value={idx}>
                      {day.dayName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Meal slot selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-500 uppercase">
                  {isEn ? 'Select Meal' : 'Izaberi Obrok'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {([
                    { key: 'dorucak', label: isEn ? 'Breakfast 🌅' : 'Doručak 🌅' },
                    { key: 'uzina', label: isEn ? 'Snack 🍎' : 'Užina 🍎' },
                    { key: 'rucak', label: isEn ? 'Lunch ☀️' : 'Ručak ☀️' },
                    { key: 'vecera', label: isEn ? 'Dinner 🌌' : 'Večera 🌌' }
                  ] as const).map(({ key, label }) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMobileAssignMealKey(key)}
                      className={`py-2 px-3 rounded-xl border font-bold text-xs transition ${
                        mobileAssignMealKey === key
                          ? 'bg-theme-primary text-theme-accent border-theme-primary'
                          : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-3 font-sans">
              <button
                onClick={() => setMobileAssigningRecipe(null)}
                className="flex-1 bg-white border border-stone-200 text-stone-700 font-bold py-2.5 rounded-xl text-xs hover:bg-stone-50 transition"
              >
                {isEn ? 'Cancel' : 'Otkaži'}
              </button>
              <button
                onClick={() => {
                  handleUpdateMeal(mobileAssignDayIdx, mobileAssignMealKey, mobileAssigningRecipe);
                  setMobileAssigningRecipe(null);
                }}
                className="flex-1 bg-theme-primary text-white font-bold py-2.5 rounded-xl text-xs hover:bg-theme-primary-hover transition shadow-xs"
              >
                {isEn ? 'Schedule' : 'Rasporedi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI MEAL REPLACEMENT MODAL */}
      {showAiModal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="ai-modal">
          <div className="bg-white rounded-[2rem] border border-stone-100 max-w-lg w-full overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            
            {/* Header */}
            <div className="bg-theme-primary text-white p-6 flex justify-between items-start transition-all duration-500">
              <div>
                <span className="text-[10px] font-bold text-theme-accent bg-white/10 px-2 py-0.5 rounded-full uppercase tracking-wider transition-colors duration-500">
                  AI Nutri-Asistent
                </span>
                <h3 className="font-display font-extrabold text-lg mt-1">Zamena za {modifyingMealKey === 'dorucak' ? 'Doručak' : modifyingMealKey === 'rucak' ? 'Ručak' : modifyingMealKey === 'vecera' ? 'Večeru' : 'Užinu'}</h3>
              </div>
              <button 
                onClick={() => setShowAiModal(false)}
                className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-xl transition font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 overflow-y-auto space-y-4 flex-grow">
              {aiLoading ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-4">
                  <RefreshCw className="w-10 h-10 text-theme-primary animate-spin" />
                  <p className="text-xs text-stone-500 font-bold animate-pulse">Konsultujemo kulinarska i nutricionistička pravila... 🥦</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-xs text-stone-700 leading-relaxed bg-theme-accent-light/35 p-4 rounded-2xl border border-theme-accent-border/30">
                    <p className="whitespace-pre-line font-medium text-stone-800">
                      {aiSuggestion.replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  </div>
                  
                  <div className="bg-stone-50 p-3 rounded-xl text-[10px] text-stone-400 leading-relaxed font-semibold">
                    💡 Svi AI predlozi su generisani u skladu sa zvaničnim hemijskim pravilima ishrane (nekombinovanje mleka, bez zaprške, bez prženja).
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end">
              <button
                onClick={() => setShowAiModal(false)}
                className="bg-theme-primary hover:bg-theme-primary-hover text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all duration-300"
              >
                U redu, hvala! 👍
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CUSTOM DAY MODAL */}
      {showCustomDayModal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="custom-day-modal">
          <div className="bg-white rounded-[2rem] border border-stone-100 max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h3 className="font-display font-extrabold text-lg text-stone-900">
                {editingDayIdx !== null ? 'Izmeni dan' : 'Napravi svoj dan'}
              </h3>
              <button 
                onClick={() => {
                  setShowCustomDayModal(false);
                  setEditingDayIdx(null);
                }}
                className="p-1 hover:bg-stone-100 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-500 uppercase">Naziv dana</label>
                <input 
                  type="text" 
                  value={formDayName}
                  onChange={(e) => setFormDayName(e.target.value)}
                  placeholder="npr. 'Moj Savršeni Utorak', 'Dan 1'..." 
                  className="w-full p-3 rounded-xl border border-stone-200 focus:outline-none focus:border-theme-primary text-sm font-medium" 
                />
              </div>

              {(['dorucak', 'uzina', 'rucak', 'vecera'] as const).map(mealKey => (
                <div key={mealKey} className="p-4 bg-stone-50/50 rounded-2xl border border-stone-100 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-theme-primary flex items-center gap-1">
                      🥦 {mealKey === 'dorucak' ? 'Doručak' : mealKey === 'uzina' ? 'Užina' : mealKey === 'rucak' ? 'Ručak' : 'Večera'}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        if (activePickerMealKey === mealKey) {
                          setActivePickerMealKey(null);
                        } else {
                          setActivePickerMealKey(mealKey);
                          // Select intelligent defaults based on meal type
                          if (mealKey === 'dorucak') setSelectedRecipeCategory('testo');
                          else if (mealKey === 'uzina') setSelectedRecipeCategory('slatkiši');
                          else if (mealKey === 'rucak') setSelectedRecipeCategory('kuvana-jela');
                          else if (mealKey === 'vecera') setSelectedRecipeCategory('jela-bez-mesa');
                          else setSelectedRecipeCategory('all');
                          setRecipeSearchQuery('');
                        }
                      }}
                      className="text-[11px] font-bold text-theme-primary hover:text-theme-primary-hover flex items-center gap-1 bg-theme-accent-light hover:bg-theme-accent px-2.5 py-1.5 rounded-lg transition-all duration-300 self-start sm:self-auto"
                    >
                      <BookOpen className="w-3 h-3" />
                      {activePickerMealKey === mealKey ? 'Zatvori pretragu ✕' : 'Izaberi iz baze recepata 📋'}
                    </button>
                  </div>

                  {activePickerMealKey === mealKey && (
                    <div className="p-3 bg-stone-100/80 rounded-xl border border-stone-200/60 space-y-3 animate-fade-in">
                      {/* Search & Category Header */}
                      <div className="space-y-2">
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Pretraži po nazivu (npr. 'mus', 'salata', 'hleb')..."
                            value={recipeSearchQuery}
                            onChange={(e) => setRecipeSearchQuery(e.target.value)}
                            className="w-full p-2.5 pl-8 rounded-lg border border-stone-200 text-xs bg-white focus:outline-none focus:border-theme-primary font-medium"
                          />
                          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-3" />
                        </div>

                        {/* Category filter pills */}
                        <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pb-1">
                          <button
                            type="button"
                            onClick={() => setSelectedRecipeCategory('all')}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                              selectedRecipeCategory === 'all'
                                ? 'bg-theme-primary text-theme-accent'
                                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                            }`}
                          >
                            Sve kategorije
                          </button>
                          {Object.entries(CATEGORY_NAMES_SERBIAN).map(([catKey, catName]) => (
                            <button
                              key={catKey}
                              type="button"
                              onClick={() => setSelectedRecipeCategory(catKey)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                                selectedRecipeCategory === catKey
                                  ? 'bg-theme-primary text-theme-accent'
                                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                              }`}
                            >
                              {catName}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Recipe results list */}
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {(() => {
                          const filtered = BASE_RECIPES.filter(recipe => {
                            const matchesCategory = selectedRecipeCategory === 'all' || recipe.category === selectedRecipeCategory;
                            const matchesSearch = recipe.title.toLowerCase().includes(recipeSearchQuery.toLowerCase()) ||
                              recipe.ingredients.some(i => i.toLowerCase().includes(recipeSearchQuery.toLowerCase()));
                            return matchesCategory && matchesSearch;
                          });

                          if (filtered.length === 0) {
                            return <p className="text-[11px] text-stone-500 text-center py-4">Nema pronađenih recepata.</p>;
                          }

                          return filtered.map(recipe => (
                            <div
                              key={recipe.id}
                              onClick={() => {
                                setFormMeals(prev => ({
                                  ...prev,
                                  [mealKey]: {
                                    title: recipe.title,
                                    description: recipe.funFact || recipe.instructions[0] || 'Zdrav obrok pripremljen po hemijskom principu.',
                                    ingredients: recipe.ingredients.join(', '),
                                    calories: recipe.calories.toString(),
                                    prepTime: `${recipe.prepTime} min`,
                                    protein: (recipe.protein || 0).toString(),
                                    carbs: (recipe.carbs || 0).toString(),
                                    fat: (recipe.fat || 0).toString()
                                  }
                                }));
                                setActivePickerMealKey(null);
                              }}
                              className="p-2 bg-white hover:bg-theme-accent-light rounded-lg border border-stone-200/60 hover:border-theme-primary cursor-pointer flex justify-between items-center transition group"
                            >
                              <div className="flex items-center gap-2">
                                <img
                                  src={getLocalRecipeImagePath(recipe.title)}
                                  alt={recipe.title}
                                  referrerPolicy="no-referrer"
                                  onError={(e) => {
                                    const currentSrc = e.currentTarget.src;
                                    const fallback = recipe.imageUrl || getBestImageForRecipe(recipe.title, recipe.category, recipe.ingredients);
                                    if (!currentSrc.includes(fallback)) {
                                      e.currentTarget.src = fallback;
                                    } else {
                                      e.currentTarget.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80';
                                    }
                                  }}
                                  className="w-8 h-8 rounded-md object-cover"
                                />
                                <div className="text-left">
                                  <p className="text-[11px] font-bold text-stone-800 group-hover:text-theme-primary leading-tight">
                                    {recipe.title}
                                  </p>
                                  <p className="text-[9px] text-stone-500">
                                    {CATEGORY_NAMES_SERBIAN[recipe.category] || recipe.category} • {recipe.prepTime} min
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="text-[10px] font-bold text-theme-primary bg-theme-accent-light px-1.5 py-0.5 rounded">
                                  {recipe.calories} kcal
                                </span>
                              </div>
                            </div>
                          ));
                        })()}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-stone-400 uppercase">Naslov obroka</label>
                      <input 
                        type="text" 
                        placeholder="Upišite sami ili izaberite iz baze" 
                        value={formMeals[mealKey].title}
                        onChange={(e) => handleMealChange(mealKey, 'title', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-stone-200 text-xs bg-white focus:outline-none focus:border-theme-primary font-medium" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-stone-400 uppercase">Kratak opis pripreme</label>
                      <input 
                        type="text" 
                        placeholder="Kratak opis ili zabavna činjenica" 
                        value={formMeals[mealKey].description}
                        onChange={(e) => handleMealChange(mealKey, 'description', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-stone-200 text-xs bg-white focus:outline-none focus:border-theme-primary font-medium" 
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-stone-400 uppercase">Sastojci (odvojeni zarezima)</label>
                    <input 
                      type="text" 
                      placeholder="Sastojak 1, Sastojak 2, Sastojak 3..." 
                      value={formMeals[mealKey].ingredients}
                      onChange={(e) => handleMealChange(mealKey, 'ingredients', e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-stone-200 text-xs bg-white focus:outline-none focus:border-theme-primary font-medium" 
                    />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-stone-400 uppercase">Kalorije (kcal)</label>
                      <input 
                        type="number" 
                        placeholder="kcal" 
                        value={formMeals[mealKey].calories}
                        onChange={(e) => handleMealChange(mealKey, 'calories', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-stone-200 text-xs bg-white focus:outline-none focus:border-theme-primary font-medium" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-emerald-600 uppercase">Proteini (g)</label>
                      <input 
                        type="number" 
                        placeholder="g" 
                        value={formMeals[mealKey].protein}
                        onChange={(e) => handleMealChange(mealKey, 'protein', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-emerald-200 text-xs bg-emerald-50/20 focus:outline-none focus:border-emerald-500 font-medium" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-sky-600 uppercase">Ugljeni H. (g)</label>
                      <input 
                        type="number" 
                        placeholder="g" 
                        value={formMeals[mealKey].carbs}
                        onChange={(e) => handleMealChange(mealKey, 'carbs', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-sky-200 text-xs bg-sky-50/20 focus:outline-none focus:border-sky-500 font-medium" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-rose-600 uppercase">Masti (g)</label>
                      <input 
                        type="number" 
                        placeholder="g" 
                        value={formMeals[mealKey].fat}
                        onChange={(e) => handleMealChange(mealKey, 'fat', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-rose-200 text-xs bg-rose-50/20 focus:outline-none focus:border-rose-500 font-medium" 
                      />
                    </div>
                    <div className="space-y-1 col-span-2 md:col-span-1">
                      <label className="text-[9px] font-bold text-stone-400 uppercase">Vreme pripr.</label>
                      <input 
                        type="text" 
                        placeholder="npr. 15 min" 
                        value={formMeals[mealKey].prepTime}
                        onChange={(e) => handleMealChange(mealKey, 'prepTime', e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-stone-200 text-xs bg-white focus:outline-none focus:border-theme-primary font-medium" 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end gap-2">
              <button 
                onClick={() => {
                  setShowCustomDayModal(false);
                  setEditingDayIdx(null);
                }}
                className="bg-white border border-stone-200 text-stone-700 font-bold px-4 py-2 rounded-xl text-xs hover:bg-stone-50 transition"
              >
                Otkaži
              </button>
              <button 
                onClick={handleSaveDay} 
                className="bg-theme-primary text-white font-bold px-5 py-2.5 rounded-xl text-xs hover:bg-theme-primary/90 transition shadow-xs"
              >
                Sačuvaj Dan
              </button>
            </div>
          </div>
        </div>
      )}

      {showCustomPlanManager && (
        <CustomPlanManager 
          onClose={() => setShowCustomPlanManager(false)} 
          activePlanId={activePlanId}
          setActivePlanId={setActivePlanId}
          customPlans={customPlans}
          onUpdatePlans={saveCustomPlans}
        />
      )}
      {/* DETAILED RECIPE OVERLAY MODAL */}
      {selectedRecipeForModal && (
        <div className="fixed inset-0 bg-stone-950/45 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="recipe-detail-modal">
          <div className="bg-stone-50 w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Modal Image Header */}
            <div className="relative h-64 bg-stone-200">
              <img 
                src={getLocalRecipeImagePath(selectedRecipeForModal.title)} 
                alt={selectedRecipeForModal.title} 
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const currentSrc = e.currentTarget.src;
                  const fallback = selectedRecipeForModal.imageUrl || getBestImageForRecipe(selectedRecipeForModal.title, selectedRecipeForModal.category, selectedRecipeForModal.ingredients);
                  if (!currentSrc.includes(fallback)) {
                    e.currentTarget.src = fallback;
                  } else {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80';
                  }
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent flex flex-col justify-end p-6">
                <span className="self-start mb-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border bg-theme-accent-light text-theme-primary border-theme-accent-border/30">
                  {selectedRecipeForModal.category === 'slatkiši' ? 'Zdravi Slatkiš 🍰' : 'Zdravi Obrok 🍽️'}
                </span>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-white">
                  {selectedRecipeForModal.title}
                </h2>
              </div>
              <button 
                id="close-recipe-modal-btn"
                onClick={() => setSelectedRecipeForModal(null)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition font-bold"
              >
                ✕
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-grow">
              
              {/* Macros Breakdown */}
              <div className="bg-white p-4 rounded-2xl border border-stone-200/60 grid grid-cols-4 gap-2 text-center shadow-xs">
                <div>
                  <div className="text-xs text-stone-500 font-medium font-sans">Kalorije</div>
                  <div className="text-lg font-bold font-display text-amber-600">{selectedRecipeForModal.calories} kcal</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 font-medium font-sans">Proteini</div>
                  <div className="text-lg font-bold font-display text-theme-primary">{selectedRecipeForModal.protein}g</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 font-medium font-sans">Ugljeni H.</div>
                  <div className="text-lg font-bold font-display text-blue-600">{selectedRecipeForModal.carbs}g</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 font-medium font-sans">Masti</div>
                  <div className="text-lg font-bold font-display text-rose-600">{selectedRecipeForModal.fat}g</div>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-stone-100 p-3 rounded-xl flex items-center gap-2.5 text-stone-700">
                  <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider font-sans">Vreme pripreme</div>
                    <div className="text-sm font-semibold font-sans">{selectedRecipeForModal.prepTime} minuta</div>
                  </div>
                </div>
                <div className="bg-stone-100 p-3 rounded-xl flex items-center gap-2.5 text-stone-700">
                  <Award className="w-5 h-5 text-theme-primary shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider font-sans">Težina recepta</div>
                    <div className="text-sm font-semibold font-sans">{selectedRecipeForModal.difficulty || 'Lako'}</div>
                  </div>
                </div>
              </div>

              {/* Ingredients & Instructions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                
                {/* Ingredients */}
                <div className="md:col-span-2 space-y-3">
                  <h4 className="font-display font-bold text-stone-900 border-b border-stone-200 pb-2 flex items-center gap-1.5 text-sm uppercase tracking-wide">
                    🍎 Sastojci
                  </h4>
                  <ul className="space-y-2">
                    {selectedRecipeForModal.ingredients.map((ing, idx) => (
                      <li key={idx} className="text-sm text-stone-600 flex items-start gap-2">
                        <span className="text-theme-primary font-bold shrink-0">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div className="md:col-span-3 space-y-3">
                  <h4 className="font-display font-bold text-stone-900 border-b border-stone-200 pb-2 flex items-center gap-1.5 text-sm uppercase tracking-wide">
                    🧑‍🍳 Priprema
                  </h4>
                  <ol className="space-y-3">
                    {selectedRecipeForModal.instructions.map((step, idx) => (
                      <li key={idx} className="text-sm text-stone-600 flex gap-3">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="flex-1 leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

              </div>

              {/* Fun Fact Callout */}
              {selectedRecipeForModal.funFact && (
                <div className="bg-amber-50 border border-amber-200/70 p-4 rounded-2xl flex gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <h5 className="font-bold text-xs text-amber-900 uppercase tracking-wide font-sans">Zabavna činjenica</h5>
                    <p className="text-xs md:text-sm text-amber-800 mt-1 leading-relaxed">
                      {selectedRecipeForModal.funFact}
                    </p>
                  </div>
                </div>
              )}

              {/* Kako dodatno unaprediti recept (AI Feature) */}
              <div className="bg-theme-accent-light/60 border border-theme-accent-border/30 p-4 rounded-2xl space-y-3">
                <div className="flex items-center justify-between border-b border-theme-accent-border/30 pb-2">
                  <h5 className="font-display font-extrabold text-theme-primary text-xs uppercase tracking-wide flex items-center gap-1.5">
                    <span>💡</span> Kako dodatno unaprediti recept?
                  </h5>
                  <button
                    id="generate-modal-recipe-improvements-btn"
                    onClick={handleGenerateModalImprovements}
                    disabled={isGeneratingModalImprovements}
                    className="text-[11px] text-theme-primary hover:text-theme-primary-hover font-bold flex items-center gap-1 cursor-pointer hover:underline disabled:opacity-50"
                  >
                    {isGeneratingModalImprovements ? 'Analiziranje...' : (selectedRecipeForModal.improvements && selectedRecipeForModal.improvements.length > 0 ? 'Osveži uz AI 🔄' : 'Generiši savete uz AI ✨')}
                  </button>
                </div>

                {selectedRecipeForModal.improvements && selectedRecipeForModal.improvements.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedRecipeForModal.improvements.map((imp, i) => (
                      <div key={i} className="bg-white/90 p-2.5 rounded-xl border border-stone-200/60 flex items-start gap-2 shadow-2xs">
                        <span className="text-theme-primary font-bold text-xs mt-0.5">✦</span>
                        <p className="text-xs text-stone-600 leading-relaxed">{imp}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-2 space-y-2">
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Kliknite na &quot;Generiši savete uz AI ✨&quot; iznad da vam naš AI nutricionista kreira 3 inovativna kulinarska saveta!
                    </p>
                  </div>
                )}
                {modalImprovementError && <p className="text-rose-600 text-[11px] font-medium">{modalImprovementError}</p>}
              </div>

            </div>

            {/* Footer buttons */}
            <div className="p-4 bg-white border-t border-stone-200 flex gap-3">
              <button
                id="add-recipe-ingredients-modal-btn"
                onClick={() => {
                  onAddToShoppingList(selectedRecipeForModal.ingredients, selectedRecipeForModal.title, selectedRecipeForModal.category);
                  setSelectedRecipeForModal(null);
                }}
                className="flex-1 bg-theme-primary hover:bg-theme-primary-hover text-white font-medium py-3 rounded-2xl transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" /> Ubaci sve sastojke u šoping listu
              </button>
              <button
                id="close-recipe-modal-footer-btn"
                onClick={() => setSelectedRecipeForModal(null)}
                className="px-5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-2xl transition text-sm"
              >
                Zatvori
              </button>
            </div>

          </div>
        </div>
      )}

      {/* DAY MACRONUTRIENT OPTIMIZATION MODAL */}
      {showDayMacroModal && activeDay && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in font-sans">
          <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-stone-100 flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="bg-theme-primary text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 text-lg">
                  ⚖️
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">
                    {isEn ? 'Optimize Day Macros' : 'Optimizacija makronutrijenata dana'}
                  </h3>
                  <p className="text-xs text-stone-300">
                    {activeDay.dayName} • Ukupno {activeDay.dailyCalories} kcal
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowDayMacroModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6 overflow-y-auto">
              {/* Presets */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-700 uppercase tracking-wider">Preporučeni ciljevi unosa</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setDayMacroGoal({ pPct: 30, cPct: 45, fPct: 25 })}
                    className={`p-3 rounded-2xl border text-left transition ${
                      dayMacroGoal.pPct === 30 && dayMacroGoal.cPct === 45
                        ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                        : 'border-stone-200 hover:border-stone-300 bg-stone-50'
                    }`}
                  >
                    <div className="font-bold text-xs text-stone-800">Izbalansiran</div>
                    <div className="text-[10px] text-stone-500 mt-1">30% P • 45% UH • 25% M</div>
                  </button>
                  <button
                    onClick={() => setDayMacroGoal({ pPct: 40, cPct: 30, fPct: 30 })}
                    className={`p-3 rounded-2xl border text-left transition ${
                      dayMacroGoal.pPct === 40 && dayMacroGoal.cPct === 30
                        ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                        : 'border-stone-200 hover:border-stone-300 bg-stone-50'
                    }`}
                  >
                    <div className="font-bold text-xs text-stone-800">Visoko-Proteinski</div>
                    <div className="text-[10px] text-stone-500 mt-1">40% P • 30% UH • 30% M</div>
                  </button>
                  <button
                    onClick={() => setDayMacroGoal({ pPct: 25, cPct: 55, fPct: 20 })}
                    className={`p-3 rounded-2xl border text-left transition ${
                      dayMacroGoal.pPct === 25 && dayMacroGoal.cPct === 55
                        ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                        : 'border-stone-200 hover:border-stone-300 bg-stone-50'
                    }`}
                  >
                    <div className="font-bold text-xs text-stone-800">Umeren Inzulinski</div>
                    <div className="text-[10px] text-stone-500 mt-1">25% P • 55% UH • 20% M</div>
                  </button>
                </div>
              </div>

              {/* Sliders / Percent inputs */}
              <div className="space-y-4 p-4 bg-stone-50 rounded-2xl border border-stone-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-stone-700">
                  <span>Procentualni cilj celog dana</span>
                  <span className={dayMacroGoal.pPct + dayMacroGoal.cPct + dayMacroGoal.fPct === 100 ? 'text-emerald-600' : 'text-amber-600'}>
                    Ukupno: {dayMacroGoal.pPct + dayMacroGoal.cPct + dayMacroGoal.fPct}%
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-emerald-800 mb-1">
                      <span>🥩 Proteini</span>
                      <span className="font-bold">{dayMacroGoal.pPct}% ({Math.round((activeDay.dailyCalories * (dayMacroGoal.pPct/100))/4)}g)</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="60"
                      value={dayMacroGoal.pPct}
                      onChange={(e) => setDayMacroGoal(prev => ({ ...prev, pPct: parseInt(e.target.value) }))}
                      className="w-full accent-emerald-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-sky-800 mb-1">
                      <span>🌾 Ugljeni Hidrati</span>
                      <span className="font-bold">{dayMacroGoal.cPct}% ({Math.round((activeDay.dailyCalories * (dayMacroGoal.cPct/100))/4)}g)</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="70"
                      value={dayMacroGoal.cPct}
                      onChange={(e) => setDayMacroGoal(prev => ({ ...prev, cPct: parseInt(e.target.value) }))}
                      className="w-full accent-sky-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-rose-800 mb-1">
                      <span>🥑 Masti</span>
                      <span className="font-bold">{dayMacroGoal.fPct}% ({Math.round((activeDay.dailyCalories * (dayMacroGoal.fPct/100))/9)}g)</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="50"
                      value={dayMacroGoal.fPct}
                      onChange={(e) => setDayMacroGoal(prev => ({ ...prev, fPct: parseInt(e.target.value) }))}
                      className="w-full accent-rose-500"
                    />
                  </div>
                </div>
              </div>

              {/* Comparison table */}
              {(() => {
                const totalCal = activeDay.dailyCalories || 1800;
                const targetPGrams = Math.round((totalCal * (dayMacroGoal.pPct / 100)) / 4);
                const targetCGrams = Math.round((totalCal * (dayMacroGoal.cPct / 100)) / 4);
                const targetFGrams = Math.round((totalCal * (dayMacroGoal.fPct / 100)) / 9);

                return (
                  <div className="p-4 bg-emerald-50/50 border border-emerald-200/60 rounded-2xl space-y-3">
                    <h4 className="font-bold text-xs text-emerald-900 uppercase tracking-wide">Poređenje sa trenutnim obrocima dana</h4>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 bg-white rounded-xl border border-stone-200/60">
                        <div className="text-[10px] text-stone-500">Proteini</div>
                        <div className="text-stone-400 line-through text-[11px]">{activeDay.dailyProtein}g</div>
                        <div className="font-bold text-emerald-700 text-sm">{targetPGrams}g</div>
                      </div>
                      <div className="p-2 bg-white rounded-xl border border-stone-200/60">
                        <div className="text-[10px] text-stone-500">Ugljeni H.</div>
                        <div className="text-stone-400 line-through text-[11px]">{activeDay.dailyCarbs}g</div>
                        <div className="font-bold text-sky-700 text-sm">{targetCGrams}g</div>
                      </div>
                      <div className="p-2 bg-white rounded-xl border border-stone-200/60">
                        <div className="text-[10px] text-stone-500">Masti</div>
                        <div className="text-stone-400 line-through text-[11px]">{activeDay.dailyFat}g</div>
                        <div className="font-bold text-rose-700 text-sm">{targetFGrams}g</div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Footer */}
            <div className="p-4 bg-stone-50 border-t border-stone-100 flex justify-end gap-2">
              <button
                onClick={() => setShowDayMacroModal(false)}
                className="bg-white border border-stone-200 text-stone-700 font-bold px-4 py-2.5 rounded-xl text-xs hover:bg-stone-50 transition"
              >
                Otkaži
              </button>
              <button
                onClick={() => {
                  const totalCal = activeDay.dailyCalories || 1800;
                  const targetPGrams = Math.round((totalCal * (dayMacroGoal.pPct / 100)) / 4);
                  const targetCGrams = Math.round((totalCal * (dayMacroGoal.cPct / 100)) / 4);
                  const targetFGrams = Math.round((totalCal * (dayMacroGoal.fPct / 100)) / 9);

                  const currP = activeDay.dailyProtein || 1;
                  const currC = activeDay.dailyCarbs || 1;
                  const currF = activeDay.dailyFat || 1;

                  const pFactor = targetPGrams / currP;
                  const cFactor = targetCGrams / currC;
                  const fFactor = targetFGrams / currF;

                  const updatedMeals = { ...activeDay.meals };
                  (['dorucak', 'uzina', 'rucak', 'vecera'] as const).forEach(mKey => {
                    if (updatedMeals[mKey]) {
                      const m = getMealMacros(updatedMeals[mKey], mKey);
                      updatedMeals[mKey] = {
                        ...updatedMeals[mKey],
                        protein: Math.round(m.protein * pFactor),
                        carbs: Math.round(m.carbs * cFactor),
                        fat: Math.round(m.fat * fFactor)
                      };
                    }
                  });

                  // Create updated day
                  const updatedDay: DayPlan = {
                    ...activeDay,
                    meals: updatedMeals,
                    dailyProtein: targetPGrams,
                    dailyCarbs: targetCGrams,
                    dailyFat: targetFGrams
                  };

                  if (activePlanId === 'official') {
                    const officialDaysCount = (mealPlan?.days.length || 0) - userCustomDays.length;
                    const customIndex = selectedDayIdx - officialDaysCount;
                    if (customIndex >= 0) {
                      const newCustomDays = [...userCustomDays];
                      newCustomDays[customIndex] = updatedDay;
                      setUserCustomDays(newCustomDays);
                      localStorage.setItem('zdrava_ishrana_custom_days', JSON.stringify(newCustomDays));
                    }
                  } else {
                    const updatedPlans = customPlans.map(plan => {
                      if (plan.id === activePlanId) {
                        const updatedWeeks = plan.weeks.map((week, wIdx) => {
                          if (wIdx === selectedWeek - 1) {
                            const updatedDays = [...week.days];
                            updatedDays[selectedDayIdx] = updatedDay;
                            return { ...week, days: updatedDays };
                          }
                          return week;
                        });
                        return { ...plan, weeks: updatedWeeks };
                      }
                      return plan;
                    });
                    saveCustomPlans(updatedPlans);
                  }

                  setShowDayMacroModal(false);
                  alert('Makronutrijenti dana su uspešno optimizovani i usklađeni sa preporukama!');
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-sm flex items-center gap-2"
              >
                <span>✨</span> Primeni i optimizuj obroke
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MM Program General Rules & Food Selection Modal */}
      <MMProgramRulesModal 
        isOpen={showMMRulesModal} 
        onClose={() => setShowMMRulesModal(false)} 
        language={language} 
      />

    </div>
  );
}
