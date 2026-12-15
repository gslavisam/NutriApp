import React, { useState } from 'react';
import { Sparkles, Link2, Download, ArrowRight, BookOpen, AlertCircle, Check, Loader2, ExternalLink } from 'lucide-react';
import { Recipe } from '../types';
import { getBestImageForRecipe } from '../utils/imageMatcher';
import { getSelectedAIProvider } from '../utils/aiProviderClient';

interface IntegrationsViewProps {
  onSaveScrapedRecipe: (recipe: Recipe) => void;
  currentTheme: 'svezina' | 'mediteran' | 'nordic';
  language?: 'sr' | 'en';
}

const POPULAR_SOURCES = [
  {
    name: 'Coolinarika 🍲',
    url: 'https://www.coolinarika.com',
    description: 'Najveća regionalna kulinarska mreža sa stotinama hiljada recepata i ideja korisnika.',
    descriptionEn: 'The largest regional culinary network with hundreds of thousands of recipes and user-generated ideas.',
    color: 'from-orange-500 to-amber-500',
    tag: 'Regionalno / Najpopularnije',
    tagEn: 'Regional / Most Popular'
  },
  {
    name: 'Recepti.com 🥗',
    url: 'https://www.recepti.com',
    description: 'Bogat katalog domaćih recepata, sa jednostavnim uputstvima i proverenim ukusima.',
    descriptionEn: 'A rich catalog of home-cooked recipes with simple instructions and tested flavors.',
    color: 'from-emerald-500 to-teal-500',
    tag: 'Domaća kuhinja',
    tagEn: 'Home Kitchen'
  },
  {
    name: 'Domaći Recepti 🥘',
    url: 'https://domacirecepti.net',
    description: 'Odlične video i tekstualne prezentacije tradicionalnih jela za svakodnevni porodični sto.',
    descriptionEn: 'Excellent video and text presentations of traditional meals for the everyday family table.',
    color: 'from-rose-500 to-orange-500',
    tag: 'Praktično / Video',
    tagEn: 'Practical / Video'
  },
  {
    name: 'Blic Žena Recepti 🥪',
    url: 'https://zena.blic.rs/recepti',
    description: 'Brze, moderne i lagane ideje za ručak, užine i slatkiše, prilagođene brzom ritmu života.',
    descriptionEn: 'Quick, modern, and light ideas for lunch, snacks, and desserts tailored to a fast-paced life.',
    color: 'from-purple-500 to-pink-500',
    tag: 'Brzo & Lagano',
    tagEn: 'Quick & Light'
  },
  {
    name: 'Allrecipes 🌎',
    url: 'https://www.allrecipes.com',
    description: 'Jedan od najvećih svetskih kulinarskih portala sa milionima recenziranih internacionalnih recepata.',
    descriptionEn: 'One of the world\'s largest culinary portals with millions of peer-reviewed international recipes.',
    color: 'from-blue-500 to-indigo-500',
    tag: 'Globalno / Engleski',
    tagEn: 'Global / English'
  }
];

export default function IntegrationsView({ onSaveScrapedRecipe, currentTheme, language = 'sr' }: IntegrationsViewProps) {
  const [urlInput, setUrlInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scrapedRecipe, setScrapedRecipe] = useState<any | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);

  const isEn = language === 'en';

  const handleScrape = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    // Basic URL validation
    if (!urlInput.startsWith('http://') && !urlInput.startsWith('https://')) {
      setError(isEn ? 'Please enter a valid and complete link starting with http:// or https://' : 'Molimo unesite ispravan i kompletan link koji počinje sa http:// ili https://');
      return;
    }

    setIsLoading(true);
    setError(null);
    setScrapedRecipe(null);
    setImportSuccess(false);

    try {
      const response = await fetch('/api/scrape-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: urlInput, provider: getSelectedAIProvider() }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || (isEn ? 'An error occurred while fetching the recipe.' : 'Došlo je do greške prilikom preuzimanja recepta.'));
      }

      const data = await response.json();
      if (!data || !data.title) {
        throw new Error(isEn ? 'Failed to recognize the recipe structure from this URL.' : 'Nismo uspeli da prepoznamo strukturu recepta sa ove adrese.');
      }

      setScrapedRecipe(data);
    } catch (err: any) {
      console.error('Greška pri uvozu:', err);
      setError(err.message || (isEn ? 'Import failed. Check your link or try again later.' : 'Neuspešan uvoz. Proverite link ili pokušajte ponovo kasnije.'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToBook = () => {
    if (!scrapedRecipe) return;

    const newRecipe: Recipe = {
      id: 'scraped-' + Math.random().toString(36).substring(2, 9),
      title: scrapedRecipe.title,
      category: 'moji-recepti', // Saved under personal recipes
      prepTime: Number(scrapedRecipe.prepTime) || 20,
      calories: Number(scrapedRecipe.calories) || 300,
      protein: Number(scrapedRecipe.protein) || 10,
      carbs: Number(scrapedRecipe.carbs) || 30,
      fat: Number(scrapedRecipe.fat) || 10,
      ingredients: scrapedRecipe.ingredients || [],
      instructions: scrapedRecipe.instructions || [],
      imageUrl: getBestImageForRecipe(scrapedRecipe.title, 'moji-recepti', scrapedRecipe.ingredients),
      difficulty: scrapedRecipe.difficulty || 'Lako',
      funFact: scrapedRecipe.funFact || (isEn ? 'Recipe imported from the web and adapted to healthy eating rules.' : 'Recept uvezen sa interneta i prilagođen pravilima zdrave ishrane.')
    };

    onSaveScrapedRecipe(newRecipe);
    setImportSuccess(true);
    setUrlInput('');
    // Auto clear success message after 4s
    setTimeout(() => {
      setScrapedRecipe(null);
      setImportSuccess(false);
    }, 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="integracije-view-container">
      {/* Hero Header */}
      <div className="border border-stone-200/50 rounded-[2.5rem] p-6 md:p-8 bg-gradient-to-br from-stone-50 via-white to-stone-50/50 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-48 h-48 bg-theme-accent/10 rounded-full blur-3xl"></div>
        <div className="space-y-3 max-w-xl relative z-10">
          <span className="text-[10px] uppercase font-extrabold px-3 py-1 bg-amber-100 text-amber-900 rounded-full tracking-wider">
            {isEn ? 'Web Integrations 🌐' : 'Web Integracije 🌐'}
          </span>
          <h2 className="font-display font-black text-2xl md:text-3xl text-stone-900 tracking-tight">
            {isEn ? 'Import & Adapt Any Recipe From The Web' : 'Uvezi i Prilagodi Bilo Koji Recept sa Interneta'}
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            {isEn 
              ? 'Found an amazing recipe on some website but want to make it healthier? Paste the link here! Our smart assistant will fetch the details, swap unhealthy ingredients with nutritious alternatives, and compute nutrient stats.'
              : 'Pronašao si sjajan recept na nekom sajtu, ali želiš da ga učiniš zdravijim? Nalepi link ovde! Naš pametni asistent će preuzeti podatke, zameniti nezdrave sastojke zdravim alternativama i izračunati nutritivne vrednosti.'}
          </p>
        </div>
        <div className="w-24 h-24 rounded-[2rem] bg-theme-primary text-white flex items-center justify-center text-4xl shrink-0 shadow-lg rotate-3 hover:rotate-6 transition-all">
          🔌
        </div>
      </div>

      {/* Grid: Main Scraping Console & Sources list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Scraping Console */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-stone-100/85 p-6 md:p-8 rounded-[2rem] shadow-xs space-y-6">
            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-stone-900 text-lg flex items-center gap-2">
                <Link2 className="w-5 h-5 text-theme-primary" />
                {isEn ? 'Enter URL for Scraping & Analysis' : 'Unos Linka za Scraping i Analizu'}
              </h3>
              <p className="text-stone-500 text-xs">
                {isEn ? 'Paste the full recipe URL from any culinary website into the field below.' : 'Nalepi punu URL adresu recepta sa bilo kog kulinarskog sajta u polje ispod.'}
              </p>
            </div>

            <form onSubmit={handleScrape} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder={isEn ? "E.g. https://www.allrecipes.com/recipe/..." : "Npr. https://www.coolinarika.com/recept/corba-od-povrca..."}
                    disabled={isLoading}
                    className="w-full bg-stone-50 hover:bg-stone-100/50 border border-stone-200 rounded-2xl pl-4 pr-4 py-3.5 text-xs focus:outline-none focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/10 disabled:opacity-50"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading || !urlInput.trim()}
                  className="px-6 py-3.5 bg-theme-primary hover:bg-theme-primary-hover text-white disabled:bg-stone-300 disabled:text-stone-500 font-bold rounded-2xl text-xs transition flex items-center justify-center gap-2 shrink-0 shadow-sm"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {isEn ? 'Analyzing...' : 'Analiziram...'}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      {isEn ? 'Process & adapt' : 'Obradi i prilagodi'}
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 text-rose-800 text-xs animate-fade-in">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
                <div>
                  <h4 className="font-bold">{isEn ? 'Error during link analysis' : 'Greška pri analizi linka'}</h4>
                  <p className="mt-1 leading-relaxed">{error}</p>
                  <p className="mt-2 text-stone-500 font-medium text-[10px]">
                    {isEn 
                      ? 'Tip: Even if scraping fails due to website restrictions, our assistant will use its culinary knowledge to reconstruct and adapt the recipe based on the link URL.'
                      : 'Savet: Čak i ako scraping ne uspe zbog restrikcija sajta, naš asistent će iskoristiti svoje kulinarsko znanje da rekonstruiše i prilagodi recept na osnovu same adrese linka.'}
                  </p>
                </div>
              </div>
            )}

            {/* Import Success Message */}
            {importSuccess && (
              <div className="p-4 bg-theme-accent-light border border-theme-accent-border/30 rounded-2xl flex items-center gap-3 text-theme-primary text-xs animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-theme-accent flex items-center justify-center text-theme-primary shrink-0">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold">{isEn ? 'Recipe successfully saved! 💾' : 'Recept uspešno sačuvan! 💾'}</h4>
                  <p className="mt-0.5 text-theme-primary text-[11px]">
                    {isEn 
                      ? 'The recipe is added to the My Recipes 💾 category. You can now see it in the culinary database, add it to your planner, or your shopping list!'
                      : 'Recept je ubačen u kategoriju Moji Recepti 💾. Sada ga možeš videti u kulinarskoj bazi, dodati u planer ili u šoping listu!'}
                  </p>
                </div>
              </div>
            )}

            {/* Loading Indicator Subtext */}
            {isLoading && (
              <div className="space-y-3 bg-amber-50/50 border border-amber-100/40 p-4 rounded-2xl animate-pulse">
                <p className="text-amber-800 text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600 animate-spin" />
                  {isEn ? 'Gemini culinary detective is working on your recipe:' : 'Gemini kulinarski detektiv radi na vašem receptu:'}
                </p>
                <ul className="text-stone-500 text-[10px] space-y-1 pl-1 list-disc list-inside">
                  {isEn ? (
                    <>
                      <li>Fetching and cleaning raw data from the website\'s HTML code...</li>
                      <li>Extracting ingredients and preparation steps...</li>
                      <li><strong>Applying healthy swaps:</strong> replacing refined sugar and white flour with healthy alternatives...</li>
                      <li>Estimating nutritional and energy values (calories, protein, carbs, fat)...</li>
                      <li>Generating a unique fun fact!</li>
                    </>
                  ) : (
                    <>
                      <li>Preuzimamo i čistimo sirove podatke iz HTML koda stranice...</li>
                      <li>Ekstrahujemo sastojke i postupak pripreme...</li>
                      <li><strong>Primenjujemo zdrave zamene:</strong> menjamo rafinisani šećer i belo brašno zdravim alternativama...</li>
                      <li>Procenjujemo nutritivnu i energetsku vrednost (kalorije, proteini, UH, masti)...</li>
                      <li>Generišemo unikatnu zabavnu činjenicu!</li>
                    </>
                  )}
                </ul>
              </div>
            )}

            {/* Simple Instructions Placeholder */}
            {!scrapedRecipe && !isLoading && !importSuccess && (
              <div className="border border-dashed border-stone-200 p-6 rounded-2xl text-center space-y-2">
                <p className="text-3xl">📥</p>
                <h4 className="font-bold text-stone-700 text-xs">{isEn ? 'Your imported recipe will appear here' : 'Vaš uvezeni recept će se pojaviti ovde'}</h4>
                <p className="text-stone-400 text-[11px] max-w-sm mx-auto">
                  {isEn 
                    ? 'Copy and paste any recipe link from the right (or any other food blog) and click the process button.'
                    : 'Kopirajte i nalepite link bilo kog recepta sa desne strane (ili bilo kog drugog kulinarskog sajta) i kliknite na dugme za obradu.'}
                </p>
              </div>
            )}

            {/* Visualizer of Scraped Recipe */}
            {scrapedRecipe && !isLoading && (
              <div className="border border-stone-100 bg-stone-50/70 rounded-[2rem] p-6 space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-3 border-b border-stone-100 pb-4">
                  <div>
                    <span className="text-[9px] font-extrabold uppercase bg-theme-accent-light text-theme-primary px-2 py-0.5 rounded-full tracking-wider">
                      {isEn ? 'Imported & Adapted 🌿' : 'Uvezeno i Prilagođeno 🌿'}
                    </span>
                    <h4 className="font-display font-extrabold text-stone-900 text-lg mt-1">
                      {scrapedRecipe.title}
                    </h4>
                  </div>
                  <button
                    onClick={handleSaveToBook}
                    className="w-full sm:w-auto px-4 py-2 bg-theme-primary hover:bg-theme-primary-hover text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {isEn ? 'Import to my database' : 'Uvezi u moju bazu'}
                  </button>
                </div>

                {/* Grid: Recipe Quick Info */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white border border-stone-100 p-3 rounded-2xl text-center">
                    <p className="text-stone-400 text-[9px] font-bold uppercase">{isEn ? 'Prep' : 'Priprema'}</p>
                    <p className="font-display font-extrabold text-stone-800 text-xs mt-0.5">{scrapedRecipe.prepTime} min</p>
                  </div>
                  <div className="bg-white border border-stone-100 p-3 rounded-2xl text-center">
                    <p className="text-stone-400 text-[9px] font-bold uppercase">{isEn ? 'Calories' : 'Kalorije'}</p>
                    <p className="font-display font-extrabold text-stone-800 text-xs mt-0.5">{scrapedRecipe.calories} kcal</p>
                  </div>
                  <div className="bg-white border border-stone-100 p-3 rounded-2xl text-center">
                    <p className="text-stone-400 text-[9px] font-bold uppercase">{isEn ? 'Difficulty' : 'Težina'}</p>
                    <p className="font-display font-extrabold text-stone-800 text-xs mt-0.5">{scrapedRecipe.difficulty || (isEn ? 'Easy' : 'Lako')}</p>
                  </div>
                  <div className="bg-white border border-stone-100 p-3 rounded-2xl text-center">
                    <p className="text-stone-400 text-[9px] font-bold uppercase">{isEn ? 'Healthy Swaps' : 'Zdrave alternative'}</p>
                    <p className="font-display font-extrabold text-theme-primary text-[10px] mt-0.5">{isEn ? 'Automatic' : 'Automatske'}</p>
                  </div>
                </div>

                {/* Nutrition Row */}
                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex justify-around text-center">
                  <div>
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block mr-1"></span>
                    <span className="text-stone-400 text-[10px] font-semibold">{isEn ? 'Protein' : 'Proteini'}</span>
                    <p className="text-stone-800 font-bold text-xs mt-0.5">{scrapedRecipe.protein || 0}g</p>
                  </div>
                  <div className="border-r border-stone-100"></div>
                  <div>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block mr-1"></span>
                    <span className="text-stone-400 text-[10px] font-semibold">{isEn ? 'Carbs' : 'Ugljeni hidrati'}</span>
                    <p className="text-stone-800 font-bold text-xs mt-0.5">{scrapedRecipe.carbs || 0}g</p>
                  </div>
                  <div className="border-r border-stone-100"></div>
                  <div>
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400 inline-block mr-1"></span>
                    <span className="text-stone-400 text-[10px] font-semibold">{isEn ? 'Fat' : 'Masti'}</span>
                    <p className="text-stone-800 font-bold text-xs mt-0.5">{scrapedRecipe.fat || 0}g</p>
                  </div>
                </div>

                {/* Ingredients and Instructions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Ingredients */}
                  <div className="space-y-2">
                    <h5 className="font-display font-extrabold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <span>🥦</span> {isEn ? 'Ingredients with healthy swaps:' : 'Sastojci sa zdravim izmenama:'}
                    </h5>
                    <ul className="bg-white border border-stone-100 rounded-2xl p-4 space-y-2 text-stone-600 text-xs">
                      {scrapedRecipe.ingredients && scrapedRecipe.ingredients.map((ing: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-1.5 border-b border-stone-50 pb-1.5 last:border-0 last:pb-0">
                          <span className="text-theme-primary font-bold">•</span>
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Instructions */}
                  <div className="space-y-2">
                    <h5 className="font-display font-extrabold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <span>🍳</span> {isEn ? 'Preparation steps:' : 'Koraci pripreme:'}
                    </h5>
                    <ol className="bg-white border border-stone-100 rounded-2xl p-4 space-y-3 text-stone-600 text-xs">
                      {scrapedRecipe.instructions && scrapedRecipe.instructions.map((step: string, idx: number) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-display font-black text-theme-primary bg-theme-accent-light w-5 h-5 rounded-md flex items-center justify-center text-[10px] shrink-0">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Fun Fact / Trivia */}
                {scrapedRecipe.funFact && (
                  <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 space-y-1.5">
                    <p className="text-amber-800 font-extrabold text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                      <span>💡</span> {isEn ? 'Nutritional Fun Fact:' : 'Nutritivna Zanimljivost:'}
                    </p>
                    <p className="text-stone-700 text-xs leading-relaxed italic">
                      "{scrapedRecipe.funFact}"
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Suggested Platforms & Web Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-stone-100/85 p-6 rounded-[2rem] shadow-xs space-y-6">
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-stone-900 text-sm md:text-base uppercase tracking-wider flex items-center gap-2">
                <span>📚</span> {isEn ? 'Recommended Recipe Websites' : 'Preporučeni Sajtovi sa Receptima'}
              </h3>
              <p className="text-stone-500 text-xs">
                {isEn 
                  ? 'Visit one of these portals, find a meal you like, copy the link, and paste it into the scraping box on the left.'
                  : 'Posetite neki od ovih portala, pronađite jelo koje vam se sviđa, kopirajte link i nalepite ga u polje za scraping levo.'}
              </p>
            </div>

            <div className="space-y-3.5">
              {POPULAR_SOURCES.map((src, idx) => (
                <div
                  key={idx}
                  className="group bg-stone-50/50 hover:bg-white border border-stone-100 hover:border-stone-200 rounded-2xl p-4 transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-3"
                >
                  <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${src.color}`}></div>
                  
                  <div className="space-y-1 pl-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-stone-800 text-sm group-hover:text-theme-primary transition">
                        {src.name}
                      </h4>
                      <span className="text-[9px] font-bold text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full">
                        {isEn ? src.tagEn || src.tag : src.tag}
                      </span>
                    </div>
                    <p className="text-stone-500 text-[11px] leading-relaxed">
                      {isEn ? src.descriptionEn || src.description : src.description}
                    </p>
                  </div>

                  <div className="pl-2 flex justify-end">
                    <a
                      href={src.url}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-stone-500 hover:text-theme-primary bg-white group-hover:bg-stone-50 border border-stone-200 px-2.5 py-1.5 rounded-xl transition"
                    >
                      {isEn ? 'Visit website' : 'Poseti sajt'}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Helper Tip */}
            <div className="bg-stone-50 border border-stone-100 rounded-2xl p-4 text-[11px] text-stone-500 space-y-1">
              <p className="font-bold text-stone-700 flex items-center gap-1">
                <span>🤔</span> {isEn ? 'How does scraping work?' : 'Kako se vrši "scraping"?'}
              </p>
              <p className="leading-relaxed">
                {isEn 
                  ? 'Our system fetches text elements from the target web page, removes redundant ads, navigation, and images, and then uses the Gemini 3.5-flash model to reconstruct the ingredients, steps, and estimate calories and macronutrients according to healthy cooking principles.'
                  : 'Naš sistem preuzima tekstualne elemente sa ciljane web stranice, uklanja suvišne oglase, navigaciju i slike, a zatim pomoću Gemini 3.5-flash modela rekonstruiše sastojke, korake i izračunava kalorije i makronutrijente prema zdravim kulinarskim principima.'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
