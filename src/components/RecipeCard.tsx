import React, { useState, useEffect } from 'react';
import { Recipe } from '../types';
import { Clock, Flame, Award, Lightbulb, Check, Plus, AlertCircle } from 'lucide-react';
import { getLocalRecipeImagePath, getBestImageForRecipe } from '../utils/imageMatcher';
import { translateRecipeToEnglish } from '../utils/recipeTranslator';
import { getSelectedAIProvider } from '../utils/aiProviderClient';

interface RecipeCardProps {
  key?: string;
  recipe: Recipe;
  onAddToShoppingList: (ingredients: string[], recipeTitle?: string, category?: string) => void;
  onAddToPlan?: (recipe: Recipe) => void;
  onUpdateRecipe?: (recipe: Recipe) => void;
  language?: 'sr' | 'en';
}

export default function RecipeCard({ recipe, onAddToShoppingList, onAddToPlan, onUpdateRecipe, language = 'sr' }: RecipeCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showAddedToast, setShowAddedToast] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [cardLang, setCardLang] = useState<'sr' | 'en'>(language);

  // Macro Optimization state
  const [showMacroOptimizer, setShowMacroOptimizer] = useState(false);
  const [macroGoal, setMacroGoal] = useState<'mrsavljenje' | 'odrzavanje' | 'misici'>('mrsavljenje');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optError, setOptError] = useState<string | null>(null);
  const [optimizationResult, setOptimizationResult] = useState<{
    targetPct?: { protein: number; carbs: number; fat: number };
    currentPct?: { protein: number; carbs: number; fat: number };
    adjustedProtein?: number;
    adjustedCarbs?: number;
    adjustedFat?: number;
    adjustedCalories?: number;
    adjustedIngredients?: string[];
    adjustmentSteps?: string[];
    nutriExplanation?: string;
  } | null>(null);
  const [optSuccessToast, setOptSuccessToast] = useState<string | null>(null);

  // Sync cardLang with global language when it changes
  useEffect(() => {
    setCardLang(language);
  }, [language]);

  // Synchronously compute active translated recipe to avoid any network delay or async state flickering
  const activeRecipe = cardLang === 'en' ? translateRecipeToEnglish(recipe) : recipe;

  const handleOptimizeMacros = async (selectedGoal = macroGoal) => {
    setIsOptimizing(true);
    setOptError(null);
    try {
      const response = await fetch('/api/optimize-recipe-macros', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipeTitle: activeRecipe.title,
          ingredients: activeRecipe.ingredients,
          protein: activeRecipe.protein,
          carbs: activeRecipe.carbs,
          fat: activeRecipe.fat,
          calories: activeRecipe.calories,
          goal: selectedGoal,
          provider: getSelectedAIProvider()
        })
      });
      if (!response.ok) throw new Error('Greška pri optimizaciji makroa.');
      const data = await response.json();
      setOptimizationResult(data);
    } catch (err: any) {
      console.error(err);
      setOptError(err.message || 'Neuspešna optimizacija.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleApplyOptimizedRecipe = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!optimizationResult || !onUpdateRecipe) return;
    const updatedRecipe: Recipe = {
      ...recipe,
      protein: optimizationResult.adjustedProtein ?? recipe.protein,
      carbs: optimizationResult.adjustedCarbs ?? recipe.carbs,
      fat: optimizationResult.adjustedFat ?? recipe.fat,
      calories: optimizationResult.adjustedCalories ?? recipe.calories,
      ingredients: optimizationResult.adjustedIngredients || recipe.ingredients
    };
    onUpdateRecipe(updatedRecipe);
    setOptSuccessToast(cardLang === 'en' ? 'Recipe successfully updated with optimal macros! ⚖️' : 'Recept uspešno prilagođen i sačuvan sa idealnim makroima! ⚖️');
    setTimeout(() => setOptSuccessToast(null), 3500);
  };

  const handleAddOptimizedIngredientsToShoppingList = (e: React.MouseEvent) => {
    e.stopPropagation();
    const ingList = optimizationResult?.adjustedIngredients || activeRecipe.ingredients;
    onAddToShoppingList(ingList, `${activeRecipe.title} (Optimizovani makroi)`, activeRecipe.category);
    setShowAddedToast(true);
    setTimeout(() => setShowAddedToast(false), 2500);
  };

  const generateImprovements = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onUpdateRecipe || isGenerating) return;

    setIsGenerating(true);
    setGenerationError(null);

    try {
      const response = await fetch('/api/generate-improvements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: recipe.title,
          ingredients: recipe.ingredients,
          instructions: recipe.instructions,
          provider: getSelectedAIProvider()
        })
      });

      if (!response.ok) {
        throw new Error('Neuspešno generisanje poboljšanja.');
      }

      const data = await response.json();
      if (data.improvements && Array.isArray(data.improvements)) {
        const updatedRecipe: Recipe = {
          ...recipe,
          improvements: data.improvements,
          improvementsEn: data.improvementsEn || [],
          funFact: data.funFact || recipe.funFact,
          funFactEn: data.funFactEn || recipe.funFactEn
        };
        onUpdateRecipe(updatedRecipe);
      } else {
        throw new Error('Nisu dobijeni ispravni podaci sa servera.');
      }
    } catch (error: any) {
      console.error(error);
      setGenerationError(error.message || 'Greška tokom poziva AI servisa.');
    } finally {
      setIsGenerating(false);
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'supe-i-čorbe':
        return 'bg-white text-amber-700 border-amber-200';
      case 'kuvana-jela':
        return 'bg-white text-emerald-700 border-emerald-200';
      case 'meso':
        return 'bg-white text-rose-700 border-rose-200';
      case 'riba':
        return 'bg-white text-blue-700 border-blue-200';
      case 'jela-bez-mesa':
        return 'bg-white text-teal-700 border-teal-200';
      case 'testo':
        return 'bg-white text-yellow-700 border-yellow-200';
      case 'sendviči':
        return 'bg-white text-orange-700 border-orange-200';
      case 'paštete-i-namazi':
        return 'bg-white text-amber-900 border-amber-200';
      case 'sokovi-i-smoothie':
        return 'bg-white text-purple-700 border-purple-200';
      case 'kaše':
        return 'bg-white text-indigo-700 border-indigo-200';
      case 'slatkiši':
        return 'bg-white text-[#9D174D] border-[#F9D2E8]';
      case 'salate':
        return 'bg-white text-[#9A3412] border-[#FBEACF]';
      case 'moji-recepti':
        return 'bg-white text-amber-800 border-amber-200';
      default:
        return 'bg-white text-stone-800 border-gray-200';
    }
  };

  const getBentoCardStyle = (cat: string) => {
    switch (cat) {
      case 'supe-i-čorbe':
        return 'bg-amber-50/50 border-amber-100 hover:border-amber-300/60';
      case 'kuvana-jela':
        return 'bg-emerald-50/50 border-emerald-100 hover:border-emerald-300/60';
      case 'meso':
        return 'bg-rose-50/50 border-rose-100 hover:border-rose-300/60';
      case 'riba':
        return 'bg-blue-50/50 border-blue-100 hover:border-blue-300/60';
      case 'jela-bez-mesa':
        return 'bg-teal-50/50 border-teal-100 hover:border-teal-300/60';
      case 'testo':
        return 'bg-yellow-50/50 border-yellow-100 hover:border-yellow-300/60';
      case 'sendviči':
        return 'bg-orange-50/50 border-orange-100 hover:border-orange-300/60';
      case 'paštete-i-namazi':
        return 'bg-amber-50/30 border-amber-100/80 hover:border-amber-300/50';
      case 'sokovi-i-smoothie':
        return 'bg-purple-50/50 border-purple-100 hover:border-purple-300/60';
      case 'kaše':
        return 'bg-indigo-50/50 border-indigo-100 hover:border-indigo-300/60';
      case 'slatkiši':
        return 'bg-[#FCE7F3] border-[#F9D2E8] hover:border-[#F472B6]/40';
      case 'salate':
        return 'bg-[#FFF4E0] border-[#FBEACF] hover:border-[#FFBB33]/40';
      case 'moji-recepti':
        return 'bg-amber-50/50 border-amber-100 hover:border-amber-300/60';
      default:
        return 'bg-[#F3F4F6] border-gray-200';
    }
  };

  const getCategoryLabel = (cat: string) => {
    const isEn = cardLang === 'en';
    switch (cat) {
      case 'supe-i-čorbe': return isEn ? 'Soup / Stew 🥣' : 'Supa / Čorba 🥣';
      case 'kuvana-jela': return isEn ? 'Cooked Meal 🍲' : 'Kuvano Jelo 🍲';
      case 'meso': return isEn ? 'Meat 🥩' : 'Meso 🥩';
      case 'riba': return isEn ? 'Fish 🐟' : 'Riba 🐟';
      case 'jela-bez-mesa': return isEn ? 'Meat-free 🥕' : 'Bez Mesa 🥕';
      case 'testo': return isEn ? 'Dough / Bread 🥖' : 'Testo 🥖';
      case 'sendviči': return isEn ? 'Sandwich 🥪' : 'Sendvič 🥪';
      case 'paštete-i-namazi': return isEn ? 'Spread 🍯' : 'Namaz 🍯';
      case 'sokovi-i-smoothie': return isEn ? 'Smoothie / Juice 🥤' : 'Smoothie / Sok 🥤';
      case 'kaše': return isEn ? 'Porridge 🥣' : 'Kaša 🥣';
      case 'slatkiši': return isEn ? 'Healthy Sweet 🍰' : 'Zdravi Slatkiš 🍰';
      case 'salate': return isEn ? 'Salad 🥗' : 'Salata 🥗';
      case 'moji-recepti': return isEn ? 'My Recipes 📝' : 'Moji Recepti 📝';
      default: return cat;
    }
  };

  const getSubcategoryColor = (cat: string) => {
    switch (cat) {
      case 'meso':
        return 'bg-amber-600 text-white border-amber-500';
      case 'riba':
        return 'bg-blue-600 text-white border-blue-500';
      case 'jela-bez-mesa':
        return 'bg-teal-600 text-white border-teal-500';
      default:
        return 'bg-emerald-600 text-white border-emerald-500';
    }
  };

  const handleAddIngredients = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToShoppingList(activeRecipe.ingredients, activeRecipe.title, activeRecipe.category);
  };

  return (
    <>
      {/* Recipe Card Visual */}
      <div 
        id={`recipe-card-${activeRecipe.id}`}
        onClick={() => setIsOpen(true)}
        className={`group bento-card border overflow-hidden cursor-pointer shadow-xs hover:shadow-lg flex flex-col h-full ${getBentoCardStyle(activeRecipe.category)}`}
      >
        <div className="relative h-48 w-full overflow-hidden bg-stone-100">
          <img 
            src={getLocalRecipeImagePath(recipe.title)} 
            alt={activeRecipe.title} 
            referrerPolicy="no-referrer"
            onError={(e) => {
              const currentSrc = e.currentTarget.src;
              const fallback = activeRecipe.imageUrl || getBestImageForRecipe(activeRecipe.title, activeRecipe.category, activeRecipe.ingredients);
              if (!currentSrc.includes(fallback)) {
                e.currentTarget.src = fallback;
              } else {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80';
              }
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-xs ${getCategoryColor(activeRecipe.category)}`}>
              {getCategoryLabel(activeRecipe.category)}
            </span>
            {activeRecipe.subcategory && (
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-xs ${getSubcategoryColor(activeRecipe.category)}`}>
                {activeRecipe.subcategory}
              </span>
            )}
          </div>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <h3 className="font-display font-bold text-lg text-[#1A1C19] line-clamp-1 mb-2 group-hover:text-theme-primary transition-colors">
            {activeRecipe.title}
          </h3>
          
          <div className="flex items-center gap-3 text-xs text-stone-600 mb-3 mt-auto">
            <span className="flex items-center gap-1 bg-white/60 border border-white/40 px-2.5 py-1 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              {activeRecipe.prepTime} min
            </span>
            <span className="flex items-center gap-1 bg-white/60 border border-white/40 px-2.5 py-1 rounded-xl">
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              {activeRecipe.calories} kcal
            </span>
            <span className="flex items-center gap-1 bg-white/60 border border-white/40 px-2.5 py-1 rounded-xl">
              <Award className="w-3.5 h-3.5 text-theme-primary" />
              {cardLang === 'en' ? (activeRecipe.difficulty === 'Lako' ? 'Easy' : activeRecipe.difficulty === 'Srednje' ? 'Medium' : 'Advanced') : activeRecipe.difficulty}
            </span>
          </div>

          {/* Mini Macro Ratio Bar */}
          {(() => {
            const p = activeRecipe.protein || 0;
            const c = activeRecipe.carbs || 0;
            const f = activeRecipe.fat || 0;
            const totalG = p + c + f || 1;
            const pP = Math.round((p / totalG) * 100);
            const cP = Math.round((c / totalG) * 100);
            const fP = Math.max(0, 100 - pP - cP);
            return (
              <div className="mb-3 space-y-1 bg-black/5 p-2 rounded-xl">
                <div className="flex justify-between items-center text-[10px] text-stone-600 font-semibold px-0.5">
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>P: {p}g</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block"></span>UH: {c}g</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block"></span>M: {f}g</span>
                </div>
                <div className="w-full h-1.5 bg-stone-200/80 rounded-full overflow-hidden flex shadow-inner">
                  <div style={{ width: `${pP}%` }} className="bg-emerald-500 h-full" title={`Proteini: ${p}g (${pP}%)`} />
                  <div style={{ width: `${cP}%` }} className="bg-blue-500 h-full" title={`Ugljeni hidrati: ${c}g (${cP}%)`} />
                  <div style={{ width: `${fP}%` }} className="bg-rose-500 h-full" title={`Masti: ${f}g (${fP}%)`} />
                </div>
              </div>
            );
          })()}

          <div className="flex gap-2 mt-2 pt-4 border-t border-black/5">
            <button
              id={`add-ingredients-${activeRecipe.id}`}
              onClick={handleAddIngredients}
              className="flex-1 text-xs font-bold text-theme-primary hover:text-white bg-white hover:bg-theme-primary border border-theme-primary/10 py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1 shadow-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> {cardLang === 'en' ? 'Cart' : 'U korpu'}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(true);
                setShowMacroOptimizer(true);
                if (!optimizationResult) {
                  handleOptimizeMacros(macroGoal);
                }
              }}
              className="flex-1 text-xs font-bold text-emerald-800 hover:text-white bg-emerald-50 hover:bg-emerald-700 border border-emerald-200 py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1 shadow-xs cursor-pointer font-display"
              title={cardLang === 'en' ? 'Adjust to recommended daily macro intake' : 'Doradi na preporučeni dnevni unos makroa'}
            >
              <span>⚖️</span> {cardLang === 'en' ? 'Macro Balance' : 'Doradi Makroe'}
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showAddedToast && (
        <div className="fixed bottom-6 right-6 bg-stone-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 z-50 animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium">
            {cardLang === 'en' ? 'Ingredients added to shopping list! 🛒' : 'Sastojci su dodati u šoping listu! 🛒'}
          </span>
        </div>
      )}

      {/* Detail Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-stone-950/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-stone-50 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Modal Image Header */}
            <div className="relative h-64 bg-stone-200">
              <img 
                src={getLocalRecipeImagePath(recipe.title)} 
                alt={activeRecipe.title} 
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const currentSrc = e.currentTarget.src;
                  const fallback = activeRecipe.imageUrl || getBestImageForRecipe(activeRecipe.title, activeRecipe.category, activeRecipe.ingredients);
                  if (!currentSrc.includes(fallback)) {
                    e.currentTarget.src = fallback;
                  } else {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80';
                  }
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent flex flex-col justify-end p-6">
                <div className="flex gap-2 mb-2 flex-wrap">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getCategoryColor(activeRecipe.category)}`}>
                    {getCategoryLabel(activeRecipe.category)}
                  </span>
                  {activeRecipe.subcategory && (
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getSubcategoryColor(activeRecipe.category)}`}>
                      {activeRecipe.subcategory}
                    </span>
                  )}
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-white">
                  {activeRecipe.title}
                </h2>
              </div>
              <button 
                id="close-recipe-modal"
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-grow">
              
              {/* Macros Breakdown */}
              <div className="bg-white p-4 rounded-2xl border border-stone-200/60 grid grid-cols-4 gap-2 text-center shadow-xs">
                <div>
                  <div className="text-xs text-stone-500 font-medium">
                    {cardLang === 'en' ? 'Calories' : 'Kalorije'}
                  </div>
                  <div className="text-lg font-bold font-display text-amber-600">{activeRecipe.calories} kcal</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 font-medium">
                    {cardLang === 'en' ? 'Proteins' : 'Proteini'}
                  </div>
                  <div className="text-lg font-bold font-display text-emerald-600">{activeRecipe.protein}g</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 font-medium">
                    {cardLang === 'en' ? 'Carbs' : 'Ugljeni H.'}
                  </div>
                  <div className="text-lg font-bold font-display text-blue-600">{activeRecipe.carbs}g</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 font-medium">
                    {cardLang === 'en' ? 'Fats' : 'Masti'}
                  </div>
                  <div className="text-lg font-bold font-display text-rose-600">{activeRecipe.fat}g</div>
                </div>
              </div>

              {/* Macro Circular Donut & Distribution Widget */}
              {(() => {
                const p = activeRecipe.protein || 0;
                const c = activeRecipe.carbs || 0;
                const f = activeRecipe.fat || 0;
                const totalG = p + c + f || 1;

                const pPct = Math.round((p / totalG) * 100);
                const cPct = Math.round((c / totalG) * 100);
                const fPct = Math.max(0, 100 - pPct - cPct);

                const pCal = p * 4;
                const cCal = c * 4;
                const fCal = f * 9;
                const totalCalFromMacros = pCal + cCal + fCal || 1;

                return (
                  <div className="bg-stone-50 border border-stone-200/70 p-4 rounded-2xl space-y-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-extrabold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-2">
                        <span>📊</span> {cardLang === 'en' ? 'Macronutrient Distribution' : 'Distribucija Makronutrijenata'}
                      </h4>
                      <span className="text-[10px] text-stone-500 font-semibold bg-white px-2 py-0.5 rounded-md border border-stone-200/60">
                        {totalCalFromMacros} kcal {cardLang === 'en' ? 'from macros' : 'iz makroa'}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* CSS Donut Chart */}
                      <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                        <div 
                          className="w-16 h-16 rounded-full shadow-inner transition-all"
                          style={{
                            background: `conic-gradient(#10b981 0% ${pPct}%, #3b82f6 ${pPct}% ${pPct + cPct}%, #f43f5e ${pPct + cPct}% 100%)`
                          }}
                        />
                        <div className="absolute w-10 h-10 bg-white rounded-full flex flex-col items-center justify-center text-center shadow-xs">
                          <span className="text-[10px] font-extrabold text-stone-800 leading-none">{totalG}g</span>
                          <span className="text-[7px] text-stone-400 font-bold uppercase">{cardLang === 'en' ? 'Total' : 'Ukupno'}</span>
                        </div>
                      </div>

                      {/* Stacked Progress Bar & Legend */}
                      <div className="flex-1 space-y-2">
                        <div className="w-full h-3.5 bg-stone-200 rounded-full overflow-hidden flex shadow-inner p-0.5">
                          <div 
                            style={{ width: `${pPct}%` }} 
                            className="bg-emerald-500 h-full rounded-l-full transition-all duration-500"
                            title={`Proteini: ${p}g (${pPct}%)`}
                          />
                          <div 
                            style={{ width: `${cPct}%` }} 
                            className="bg-blue-500 h-full transition-all duration-500"
                            title={`Ugljeni hidrati: ${c}g (${cPct}%)`}
                          />
                          <div 
                            style={{ width: `${fPct}%` }} 
                            className="bg-rose-500 h-full rounded-r-full transition-all duration-500"
                            title={`Masti: ${f}g (${fPct}%)`}
                          />
                        </div>

                        {/* Breakdown badges */}
                        <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                          <div className="bg-white border border-stone-200/60 rounded-xl p-1.5 text-center">
                            <div className="flex items-center justify-center gap-1 text-emerald-700 font-bold">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                              {cardLang === 'en' ? 'Protein' : 'Proteini'}
                            </div>
                            <div className="font-extrabold text-stone-800 text-xs">{pPct}%</div>
                            <div className="text-[9px] text-stone-400">{p}g ({pCal} kcal)</div>
                          </div>

                          <div className="bg-white border border-stone-200/60 rounded-xl p-1.5 text-center">
                            <div className="flex items-center justify-center gap-1 text-blue-700 font-bold">
                              <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                              {cardLang === 'en' ? 'Carbs' : 'Uglj. H.'}
                            </div>
                            <div className="font-extrabold text-stone-800 text-xs">{cPct}%</div>
                            <div className="text-[9px] text-stone-400">{c}g ({cCal} kcal)</div>
                          </div>

                          <div className="bg-white border border-stone-200/60 rounded-xl p-1.5 text-center">
                            <div className="flex items-center justify-center gap-1 text-rose-700 font-bold">
                              <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
                              {cardLang === 'en' ? 'Fats' : 'Masti'}
                            </div>
                            <div className="font-extrabold text-stone-800 text-xs">{fPct}%</div>
                            <div className="text-[9px] text-stone-400">{f}g ({fCal} kcal)</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Macro Optimization Action Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextState = !showMacroOptimizer;
                        setShowMacroOptimizer(nextState);
                        if (nextState && !optimizationResult) {
                          handleOptimizeMacros(macroGoal);
                        }
                      }}
                      className="w-full mt-2 py-2.5 px-3 rounded-xl font-bold text-xs bg-gradient-to-r from-emerald-800 to-teal-800 hover:from-emerald-900 hover:to-teal-900 text-emerald-100 flex items-center justify-center gap-2 shadow-xs transition cursor-pointer font-display border border-emerald-600/40"
                    >
                      <span>⚖️</span>
                      <span>{cardLang === 'en' ? 'Adjust Recipe to Recommended Daily Macro %' : 'Doradi recept na preporučeni dnevni unos makroa %'}</span>
                      <span className="text-[10px] bg-emerald-500/30 px-2 py-0.5 rounded-full text-white shrink-0">{showMacroOptimizer ? '▲ Sakrij' : '▼ Prikaži'}</span>
                    </button>

                    {/* Macro Optimizer Panel */}
                    {showMacroOptimizer && (
                      <div className="bg-gradient-to-b from-stone-900 to-stone-950 text-white p-4.5 rounded-2xl space-y-4 shadow-lg border border-emerald-500/30 animate-fade-in mt-3">
                        
                        {/* Goal Selectors */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 border-b border-stone-800 pb-3">
                          <div>
                            <span className="text-[9px] uppercase font-black tracking-widest text-emerald-400 block">
                              {cardLang === 'en' ? 'Macro Goal' : 'Cilj Optimizacije Makroa'}
                            </span>
                            <h5 className="font-display font-extrabold text-xs text-white">
                              {cardLang === 'en' ? 'Target Daily Percentage Ratio' : 'Preporučeni Dnevni Procentualni Odnos'}
                            </h5>
                          </div>

                          <div className="flex bg-stone-800 p-1 rounded-xl text-[11px] shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                            <button
                              onClick={() => { setMacroGoal('mrsavljenje'); handleOptimizeMacros('mrsavljenje'); }}
                              className={`px-2.5 py-1 rounded-lg font-bold transition ${macroGoal === 'mrsavljenje' ? 'bg-emerald-600 text-white shadow-xs' : 'text-stone-400 hover:text-white'}`}
                            >
                              {cardLang === 'en' ? 'Fat Loss' : 'Mršavljenje'}
                            </button>
                            <button
                              onClick={() => { setMacroGoal('odrzavanje'); handleOptimizeMacros('odrzavanje'); }}
                              className={`px-2.5 py-1 rounded-lg font-bold transition ${macroGoal === 'odrzavanje' ? 'bg-emerald-600 text-white shadow-xs' : 'text-stone-400 hover:text-white'}`}
                            >
                              {cardLang === 'en' ? 'Balance' : 'Balans'}
                            </button>
                            <button
                              onClick={() => { setMacroGoal('misici'); handleOptimizeMacros('misici'); }}
                              className={`px-2.5 py-1 rounded-lg font-bold transition ${macroGoal === 'misici' ? 'bg-emerald-600 text-white shadow-xs' : 'text-stone-400 hover:text-white'}`}
                            >
                              {cardLang === 'en' ? 'Muscle' : 'Mišići'}
                            </button>
                          </div>
                        </div>

                        {/* Loader */}
                        {isOptimizing && (
                          <div className="py-6 text-center space-y-2 text-stone-300">
                            <span className="inline-block animate-spin text-xl">⏳</span>
                            <p className="text-xs font-medium">
                              {cardLang === 'en' ? 'Calculating optimal macro ratio & ingredient adjustments...' : 'Analiziranje recepta i proračunavanje idealnih dodataka sastojaka...'}
                            </p>
                          </div>
                        )}

                        {/* Results Display */}
                        {!isOptimizing && optimizationResult && (
                          <div className="space-y-3.5">
                            
                            {/* Comparison Bars */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-stone-900/90 p-3 rounded-xl border border-stone-800">
                              
                              {/* Current Ratio */}
                              <div className="space-y-1.5 border-b sm:border-b-0 sm:border-r border-stone-800 pb-2 sm:pb-0 sm:pr-3">
                                <span className="text-[9px] text-stone-400 uppercase font-bold block">
                                  {cardLang === 'en' ? 'Current Recipe Ratio' : 'Trenutni Odnos u Receptu'}
                                </span>
                                <div className="flex items-baseline justify-between text-[11px] font-extrabold text-stone-200">
                                  <span>P: {activeRecipe.protein}g ({optimizationResult.currentPct?.protein}%)</span>
                                  <span>UH: {activeRecipe.carbs}g ({optimizationResult.currentPct?.carbs}%)</span>
                                  <span>M: {activeRecipe.fat}g ({optimizationResult.currentPct?.fat}%)</span>
                                </div>
                                <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden flex">
                                  <div style={{ width: `${optimizationResult.currentPct?.protein}%` }} className="bg-emerald-500 h-full" />
                                  <div style={{ width: `${optimizationResult.currentPct?.carbs}%` }} className="bg-blue-500 h-full" />
                                  <div style={{ width: `${optimizationResult.currentPct?.fat}%` }} className="bg-rose-500 h-full" />
                                </div>
                              </div>

                              {/* Adjusted Target Ratio */}
                              <div className="space-y-1.5 sm:pl-1">
                                <span className="text-[9px] text-emerald-400 uppercase font-bold block flex items-center gap-1">
                                  <span>✨</span> {cardLang === 'en' ? 'Optimized Target Ratio' : 'Optimizovani Ciljni Odnos'}
                                </span>
                                <div className="flex items-baseline justify-between text-[11px] font-extrabold text-emerald-300">
                                  <span>P: {optimizationResult.adjustedProtein}g ({optimizationResult.targetPct?.protein}%)</span>
                                  <span>UH: {optimizationResult.adjustedCarbs}g ({optimizationResult.targetPct?.carbs}%)</span>
                                  <span>M: {optimizationResult.adjustedFat}g ({optimizationResult.targetPct?.fat}%)</span>
                                </div>
                                <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden flex">
                                  <div style={{ width: `${optimizationResult.targetPct?.protein}%` }} className="bg-emerald-400 h-full" />
                                  <div style={{ width: `${optimizationResult.targetPct?.carbs}%` }} className="bg-blue-400 h-full" />
                                  <div style={{ width: `${optimizationResult.targetPct?.fat}%` }} className="bg-rose-400 h-full" />
                                </div>
                              </div>

                            </div>

                            {/* Nutri Explanation */}
                            {optimizationResult.nutriExplanation && (
                              <p className="text-xs text-stone-300 leading-relaxed bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-800/40">
                                💡 <strong>Nutri Savet:</strong> {optimizationResult.nutriExplanation}
                              </p>
                            )}

                            {/* Step-by-step Adjustments */}
                            {optimizationResult.adjustmentSteps && optimizationResult.adjustmentSteps.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-bold text-stone-300 uppercase tracking-wide block">
                                  {cardLang === 'en' ? 'Recommended Modifications:' : 'Preporučene Dorade Sastojaka:'}
                                </span>
                                <ul className="space-y-1 text-xs text-stone-300">
                                  {optimizationResult.adjustmentSteps.map((step, idx) => (
                                    <li key={idx} className="flex items-start gap-2 bg-stone-900 p-2 rounded-lg border border-stone-800">
                                      <span className="text-emerald-400 font-bold shrink-0">✔</span>
                                      <span>{step}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-2 pt-1">
                              {onUpdateRecipe && (
                                <button
                                  onClick={handleApplyOptimizedRecipe}
                                  className="flex-1 py-2.5 px-3 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                                >
                                  <span>✏️</span> {cardLang === 'en' ? 'Apply changes to recipe' : 'Sačuvaj izmene u receptu'}
                                </button>
                              )}

                              <button
                                onClick={handleAddOptimizedIngredientsToShoppingList}
                                className="flex-1 py-2.5 px-3 rounded-xl font-bold text-xs bg-stone-800 hover:bg-stone-700 text-stone-200 transition flex items-center justify-center gap-1.5 border border-stone-700 cursor-pointer"
                              >
                                <span>🛒</span> {cardLang === 'en' ? 'Add adjusted ingredients to cart' : 'Dodaj prilagođene sastojke u korpu'}
                              </button>
                            </div>

                            {optSuccessToast && (
                              <div className="p-2.5 bg-emerald-900/80 border border-emerald-500/50 text-emerald-200 text-xs font-bold rounded-xl text-center animate-fade-in">
                                {optSuccessToast}
                              </div>
                            )}

                          </div>
                        )}

                        {optError && (
                          <p className="text-rose-400 text-xs font-medium">{optError}</p>
                        )}

                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-stone-100 p-3 rounded-xl flex items-center gap-2.5 text-stone-700">
                  <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider">
                      {cardLang === 'en' ? 'Prep Time' : 'Vreme pripreme'}
                    </div>
                    <div className="text-sm font-semibold">
                      {cardLang === 'en' ? `${activeRecipe.prepTime} mins` : `${activeRecipe.prepTime} minuta`}
                    </div>
                  </div>
                </div>
                <div className="bg-stone-100 p-3 rounded-xl flex items-center gap-2.5 text-stone-700">
                  <Award className="w-5 h-5 text-theme-primary shrink-0" />
                  <div>
                    <div className="text-[10px] text-stone-500 uppercase tracking-wider">
                      {cardLang === 'en' ? 'Difficulty' : 'Težina recepta'}
                    </div>
                    <div className="text-sm font-semibold">
                      {cardLang === 'en' ? (activeRecipe.difficulty === 'Lako' ? 'Easy' : activeRecipe.difficulty === 'Srednje' ? 'Medium' : 'Advanced') : activeRecipe.difficulty}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ingredients & Instructions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                
                {/* Ingredients */}
                <div className="md:col-span-2 space-y-3">
                  <h4 className="font-display font-bold text-stone-900 border-b border-stone-200 pb-2 flex items-center gap-1.5">
                    {cardLang === 'en' ? '🍎 Ingredients' : '🍎 Sastojci'}
                  </h4>
                  <ul className="space-y-2">
                    {activeRecipe.ingredients.map((ing, idx) => (
                      <li key={idx} className="text-sm text-stone-600 flex items-start gap-2">
                        <span className="text-theme-primary font-bold shrink-0">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div className="md:col-span-3 space-y-3">
                  <h4 className="font-display font-bold text-stone-900 border-b border-stone-200 pb-2 flex items-center gap-1.5">
                    {cardLang === 'en' ? '🧑‍🍳 Preparation' : '🧑‍🍳 Priprema'}
                  </h4>
                  <ol className="space-y-3">
                    {activeRecipe.instructions.map((step, idx) => (
                      <li key={idx} className="text-sm text-stone-600 flex gap-3">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="flex-1">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

              </div>

              {/* Kulinarska poboljšanja */}
              {cardLang === 'sr' ? (
                activeRecipe.improvements && activeRecipe.improvements.length > 0 ? (
                  <div className="bg-theme-accent-light/60 border border-theme-accent-border/30 p-4 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between border-b border-theme-accent-border/30 pb-2">
                      <h5 className="font-display font-extrabold text-theme-primary text-xs uppercase tracking-wide flex items-center gap-1.5">
                        <span>💡</span> Kako dodatno unaprediti recept?
                      </h5>
                      {onUpdateRecipe && (
                        <button
                          onClick={generateImprovements}
                          disabled={isGenerating}
                          className="text-[10px] text-theme-primary hover:text-theme-primary-hover font-bold flex items-center gap-1 cursor-pointer hover:underline disabled:opacity-50"
                        >
                          {isGenerating ? 'Generisanje...' : 'Osveži uz AI 🔄'}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeRecipe.improvements.map((imp, i) => (
                        <div key={i} className="bg-white/90 p-2.5 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                          <span className="text-theme-primary font-bold text-xs mt-0.5">✦</span>
                          <p className="text-xs text-stone-600 leading-relaxed">{imp}</p>
                        </div>
                      ))}
                    </div>
                    {generationError && <p className="text-rose-600 text-[10px] mt-1">{generationError}</p>}
                  </div>
                ) : (
                  onUpdateRecipe && (
                    <div className="bg-stone-100/80 border border-stone-200/60 p-5 rounded-2xl text-center space-y-3">
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="text-xl">✨</span>
                        <h5 className="font-display font-bold text-stone-800 text-xs uppercase tracking-wider">
                          Kako dodatno unaprediti ovaj recept?
                        </h5>
                        <p className="text-stone-500 text-[11px] max-w-sm leading-relaxed">
                          Nemaš unete kulinarske savete za ovaj recept. Klikni na dugme ispod da ti naš pametni nutricionista generiše 3 inovativne ideje i zabavnu činjenicu!
                        </p>
                      </div>
                      <button
                        onClick={generateImprovements}
                        disabled={isGenerating}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-theme-primary hover:bg-theme-primary-hover text-theme-accent transition shadow-xs cursor-pointer disabled:opacity-50"
                      >
                        {isGenerating ? (
                          <>
                            <span className="animate-spin text-xs">⏳</span> Analiziranje recepta...
                          </>
                        ) : (
                          <>Generiši savete uz AI ✨</>
                        )}
                      </button>
                      {generationError && <p className="text-rose-600 text-[10px] mt-1">{generationError}</p>}
                    </div>
                  )
                )
              ) : (
                activeRecipe.improvementsEn && activeRecipe.improvementsEn.length > 0 ? (
                  <div className="bg-theme-accent-light/60 border border-theme-accent-border/30 p-4 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between border-b border-theme-accent-border/30 pb-2">
                      <h5 className="font-display font-extrabold text-theme-primary text-xs uppercase tracking-wide flex items-center gap-1.5">
                        <span>💡</span> How to further improve the recipe?
                      </h5>
                      {onUpdateRecipe && (
                        <button
                          onClick={generateImprovements}
                          disabled={isGenerating}
                          className="text-[10px] text-theme-primary hover:text-theme-primary-hover font-bold flex items-center gap-1 cursor-pointer hover:underline disabled:opacity-50"
                        >
                          {isGenerating ? 'Generating...' : 'Refresh with AI 🔄'}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeRecipe.improvementsEn.map((imp, i) => (
                        <div key={i} className="bg-white/90 p-2.5 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                          <span className="text-theme-primary font-bold text-xs mt-0.5">✦</span>
                          <p className="text-xs text-stone-600 leading-relaxed">{imp}</p>
                        </div>
                      ))}
                    </div>
                    {generationError && <p className="text-rose-600 text-[10px] mt-1">{generationError}</p>}
                  </div>
                ) : activeRecipe.improvements && activeRecipe.improvements.length > 0 ? (
                  <div className="bg-theme-accent-light/60 border border-theme-accent-border/30 p-4 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between border-b border-theme-accent-border/30 pb-2">
                      <h5 className="font-display font-extrabold text-theme-primary text-xs uppercase tracking-wide flex items-center gap-1.5">
                        <span>💡</span> How to further improve the recipe? (SRB fallback)
                      </h5>
                      {onUpdateRecipe && (
                        <button
                          onClick={generateImprovements}
                          disabled={isGenerating}
                          className="text-[10px] text-theme-primary hover:text-theme-primary-hover font-bold flex items-center gap-1 cursor-pointer hover:underline disabled:opacity-50"
                        >
                          {isGenerating ? 'Generating...' : 'Generate ENG with AI 🔄'}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeRecipe.improvements.map((imp, i) => (
                        <div key={i} className="bg-white/90 p-2.5 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                          <span className="text-theme-primary font-bold text-xs mt-0.5">✦</span>
                          <p className="text-xs text-stone-600 leading-relaxed">{imp}</p>
                        </div>
                      ))}
                    </div>
                    {generationError && <p className="text-rose-600 text-[10px] mt-1">{generationError}</p>}
                  </div>
                ) : (
                  onUpdateRecipe && (
                    <div className="bg-stone-100/80 border border-stone-200/60 p-5 rounded-2xl text-center space-y-3">
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="text-xl">✨</span>
                        <h5 className="font-display font-bold text-stone-800 text-xs uppercase tracking-wider">
                          How to further improve this recipe?
                        </h5>
                        <p className="text-stone-500 text-[11px] max-w-sm leading-relaxed">
                          You do not have any culinary tips entered for this recipe. Click the button below to have our smart nutritionist generate 3 innovative ideas and a fun fact in Serbian & English!
                        </p>
                      </div>
                      <button
                        onClick={generateImprovements}
                        disabled={isGenerating}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-theme-primary hover:bg-theme-primary-hover text-theme-accent transition shadow-xs cursor-pointer disabled:opacity-50"
                      >
                        {isGenerating ? (
                          <>
                            <span className="animate-spin text-xs">⏳</span> Analyzing recipe...
                          </>
                        ) : (
                          <>Generate tips with AI ✨</>
                        )}
                      </button>
                      {generationError && <p className="text-rose-600 text-[10px] mt-1">{generationError}</p>}
                    </div>
                  )
                )
              )}

              {/* Fun Fact Callout */}
              {cardLang === 'sr' ? (
                activeRecipe.funFact && (
                  <div className="bg-amber-50 border border-amber-200/70 p-4 rounded-2xl flex gap-3">
                    <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <h5 className="font-bold text-xs text-amber-900 uppercase tracking-wide">Zabavna činjenica</h5>
                      <p className="text-sm text-amber-800 mt-1 leading-relaxed">
                        {activeRecipe.funFact}
                      </p>
                    </div>
                  </div>
                )
              ) : (
                activeRecipe.funFactEn ? (
                  <div className="bg-amber-50 border border-amber-200/70 p-4 rounded-2xl flex gap-3">
                    <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <h5 className="font-bold text-xs text-amber-900 uppercase tracking-wide">Fun Fact</h5>
                      <p className="text-sm text-amber-800 mt-1 leading-relaxed">
                        {activeRecipe.funFactEn}
                      </p>
                    </div>
                  </div>
                ) : (
                  activeRecipe.funFact && (
                    <div className="bg-amber-50 border border-amber-200/70 p-4 rounded-2xl flex gap-3">
                      <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <h5 className="font-bold text-xs text-amber-900 uppercase tracking-wide">Fun Fact (SRB fallback)</h5>
                        <p className="text-sm text-amber-800 mt-1 leading-relaxed">
                          {activeRecipe.funFact}
                        </p>
                      </div>
                    </div>
                  )
                )
              )}

            </div>

             {/* Footer buttons */}
            <div className="p-4 bg-white border-t border-stone-200 flex gap-3">
              <button
                id="add-recipe-ingredients-modal"
                onClick={(e) => {
                  handleAddIngredients(e);
                  setIsOpen(false);
                }}
                className="flex-1 bg-theme-primary hover:bg-theme-primary-hover text-white font-medium py-3 rounded-2xl transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" /> {cardLang === 'en' ? 'Add all ingredients to shopping list' : 'Ubaci sve sastojke u šoping listu'}
              </button>
              <button
                id="close-recipe-modal-footer"
                onClick={() => setIsOpen(false)}
                className="px-5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium rounded-2xl transition text-sm"
              >
                {cardLang === 'en' ? 'Close' : 'Zatvori'}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
