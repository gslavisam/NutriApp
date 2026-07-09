import React, { useState, useEffect } from 'react';
import { Recipe } from '../types';
import { Clock, Flame, Award, Lightbulb, Check, Plus, AlertCircle } from 'lucide-react';
import { getLocalRecipeImagePath, getBestImageForRecipe } from '../utils/imageMatcher';
import { translateRecipeToEnglish } from '../utils/recipeTranslator';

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

  // Sync cardLang with global language when it changes
  useEffect(() => {
    setCardLang(language);
  }, [language]);

  // Synchronously compute active translated recipe to avoid any network delay or async state flickering
  const activeRecipe = cardLang === 'en' ? translateRecipeToEnglish(recipe) : recipe;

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
          instructions: recipe.instructions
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
          
          <div className="flex items-center gap-3 text-xs text-stone-600 mb-4 mt-auto">
            <span className="flex items-center gap-1 bg-white/60 border border-white/40 px-2.5 py-1 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              {activeRecipe.prepTime} min
            </span>
            <span className="flex items-center gap-1 bg-white/60 border border-white/40 px-2.5 py-1 rounded-xl">
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              {activeRecipe.calories} kcal
            </span>
            <span className="flex items-center gap-1 bg-white/60 border border-white/40 px-2.5 py-1 rounded-xl">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              {cardLang === 'en' ? (activeRecipe.difficulty === 'Lako' ? 'Easy' : activeRecipe.difficulty === 'Srednje' ? 'Medium' : 'Advanced') : activeRecipe.difficulty}
            </span>
          </div>

          <div className="flex gap-2 mt-2 pt-4 border-t border-black/5">
            <button
              id={`add-ingredients-${activeRecipe.id}`}
              onClick={handleAddIngredients}
              className="flex-1 text-xs font-bold text-theme-primary hover:text-white bg-white hover:bg-theme-primary border border-theme-primary/10 py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" /> {cardLang === 'en' ? 'Add ingredients to cart' : 'Sastojci u korpu'}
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
                  <Award className="w-5 h-5 text-emerald-500 shrink-0" />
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
                  <div className="bg-emerald-50/60 border border-emerald-100 p-4 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between border-b border-emerald-100/60 pb-2">
                      <h5 className="font-display font-extrabold text-emerald-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                        <span>💡</span> Kako dodatno unaprediti recept?
                      </h5>
                      {onUpdateRecipe && (
                        <button
                          onClick={generateImprovements}
                          disabled={isGenerating}
                          className="text-[10px] text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer hover:underline disabled:opacity-50"
                        >
                          {isGenerating ? 'Generisanje...' : 'Osveži uz AI 🔄'}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeRecipe.improvements.map((imp, i) => (
                        <div key={i} className="bg-white/90 p-2.5 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                          <span className="text-emerald-600 font-bold text-xs mt-0.5">✦</span>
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
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1E3932] hover:bg-[#2D5047] text-[#C9E265] transition shadow-xs cursor-pointer disabled:opacity-50"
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
                  <div className="bg-emerald-50/60 border border-emerald-100 p-4 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between border-b border-emerald-100/60 pb-2">
                      <h5 className="font-display font-extrabold text-emerald-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                        <span>💡</span> How to further improve the recipe?
                      </h5>
                      {onUpdateRecipe && (
                        <button
                          onClick={generateImprovements}
                          disabled={isGenerating}
                          className="text-[10px] text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer hover:underline disabled:opacity-50"
                        >
                          {isGenerating ? 'Generating...' : 'Refresh with AI 🔄'}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeRecipe.improvementsEn.map((imp, i) => (
                        <div key={i} className="bg-white/90 p-2.5 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                          <span className="text-emerald-600 font-bold text-xs mt-0.5">✦</span>
                          <p className="text-xs text-stone-600 leading-relaxed">{imp}</p>
                        </div>
                      ))}
                    </div>
                    {generationError && <p className="text-rose-600 text-[10px] mt-1">{generationError}</p>}
                  </div>
                ) : activeRecipe.improvements && activeRecipe.improvements.length > 0 ? (
                  <div className="bg-emerald-50/60 border border-emerald-100 p-4 rounded-2xl space-y-2.5">
                    <div className="flex items-center justify-between border-b border-emerald-100/60 pb-2">
                      <h5 className="font-display font-extrabold text-emerald-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                        <span>💡</span> How to further improve the recipe? (SRB fallback)
                      </h5>
                      {onUpdateRecipe && (
                        <button
                          onClick={generateImprovements}
                          disabled={isGenerating}
                          className="text-[10px] text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1 cursor-pointer hover:underline disabled:opacity-50"
                        >
                          {isGenerating ? 'Generating...' : 'Generate ENG with AI 🔄'}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeRecipe.improvements.map((imp, i) => (
                        <div key={i} className="bg-white/90 p-2.5 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                          <span className="text-emerald-600 font-bold text-xs mt-0.5">✦</span>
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
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1E3932] hover:bg-[#2D5047] text-[#C9E265] transition shadow-xs cursor-pointer disabled:opacity-50"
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
