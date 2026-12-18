import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, Clock, Flame, Apple, Check, Plus, AlertCircle, RefreshCw, Save, X, Lightbulb } from 'lucide-react';
import { Message, MealVariant } from '../types';
import { AIProviderSelector } from './AIProviderSelector';
import { getSelectedAIProvider, notifyAIProvidersRefresh } from '../utils/aiProviderClient';

interface SmartChatProps {
  onAddToShoppingList: (ingredients: string[], recipeTitle?: string, category?: string) => void;
  onSaveRecipe: (variant: MealVariant) => void;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  language?: 'sr' | 'en';
}

const PRESET_PROMPTS = [
  { text: 'Zašto je dinstanje na vodi zdravije od prženja na ulju? 💧', label: 'Dinstanje na vodi' },
  { text: 'Koliko proteina i ugljenih hidrata je potrebno dnevno za mršavljenje? 📊', label: 'Dnevni makro unos' },
  { text: 'Pojela bih nešto lagano sa tikvicama za večeru 🥒', label: 'Recept: Laka večera' },
  { text: 'Ideja za zdrav doručak sa jajima i povrćem 🍳', label: 'Recept: Proteinski doručak' }
];

export default function SmartChat({ onAddToShoppingList, onSaveRecipe, messages, setMessages, language = 'sr' }: SmartChatProps) {
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addedVariants, setAddedVariants] = useState<Record<string, boolean>>({});
  const [savedVariants, setSavedVariants] = useState<Record<string, boolean>>({});
  const [selectedVariantDetails, setSelectedVariantDetails] = useState<MealVariant | null>(null);
  const [recipeLang, setRecipeLang] = useState<'sr' | 'en'>(language);

  // Sync with global language changes
  useEffect(() => {
    setRecipeLang(language);
  }, [language]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Auto-resize textarea height as user types or pastes content
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [userInput]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMsgId = Math.random().toString(36).substring(2, 9);
    const userMsg: Message = {
      id: userMsgId,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setUserInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/generate-variants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: textToSend, provider: getSelectedAIProvider() })
      });

      if (!response.ok) {
        throw new Error('Došlo je do greške na serveru prilikom obrade poruke.');
      }

      if (response.headers.get('X-AI-Provider') === 'fallback') {
        notifyAIProvidersRefresh();
      }

      const data = await response.json();
      
      if (data) {
        const assistantText = data.replyText || (data.variants && data.variants.length > 0 
          ? 'Evo 3 zdrave varijante obroka koje sam pripremio na osnovu tvog opisa:' 
          : 'Evo odgovora na vaše pitanje.');

        const assistantMsg: Message = {
          id: Math.random().toString(36).substring(2, 9),
          sender: 'assistant',
          text: assistantText,
          variants: (Array.isArray(data.variants) && data.variants.length > 0) ? data.variants : undefined,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        throw new Error('Nije primljen ispravan format odgovora sa servera.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Greška pri povezivanju sa serverom.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddIngredients = (variant: MealVariant, index: number, msgId: string) => {
    onAddToShoppingList(variant.ingredients, variant.name, 'kuvana-jela');
    setAddedVariants(prev => ({
      ...prev,
      [`${msgId}-${index}`]: true
    }));
  };

  const handleSaveRecipeWrapper = (variant: MealVariant, index: number, msgId: string) => {
    onSaveRecipe(variant);
    setSavedVariants(prev => ({
      ...prev,
      [`${msgId}-${index}`]: true
    }));
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100dvh-220px)] min-h-[420px] sm:h-[calc(100dvh-240px)] sm:min-h-[500px] bg-white rounded-3xl border border-stone-200/60 shadow-xl overflow-hidden" id="smart-chat-panel">
      {/* Chat Header */}
      <div className="bg-theme-primary text-theme-accent p-4 md:p-6 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center text-xl shadow-inner">
            🤖
          </div>
          <div>
            <h2 className="font-display font-extrabold text-sm md:text-base flex items-center gap-2">
              Pametni Nutri Chat <Sparkles className="w-4 h-4 text-theme-accent animate-pulse" />
            </h2>
            <p className="text-[10px] md:text-xs text-stone-300">Vaš AI nutricionista — saveti o ishrani & 3 zdrave varijante obroka</p>
          </div>
        </div>
        <AIProviderSelector language={language} variant="dark" />
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-[#faf9f4]/40" id="chat-messages-container">
        {messages.map((msg) => {
          const isAssistant = msg.sender === 'assistant';
          return (
            <div key={msg.id} className={`flex gap-3 ${isAssistant ? '' : 'flex-row-reverse'}`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                isAssistant ? 'bg-theme-primary text-theme-accent' : 'bg-amber-100 text-amber-800 border border-amber-200'
              }`}>
                {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-[85%] space-y-4`}>
                <div className={`rounded-2xl px-4 py-3 text-xs md:text-sm shadow-xs ${
                  isAssistant 
                    ? 'bg-white text-stone-800 border border-stone-100' 
                    : 'bg-theme-primary text-theme-accent'
                }`}>
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                </div>

                {/* Optional Custom Meal Variants */}
                {isAssistant && msg.variants && msg.variants.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2" id={`variants-grid-${msg.id}`}>
                    {msg.variants.map((variant, index) => {
                      const isAdded = addedVariants[`${msg.id}-${index}`];
                      return (
                        <div 
                          key={index} 
                          className="bg-white rounded-2xl border border-stone-200/60 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
                        >
                          <div className="space-y-2">
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-theme-accent-light text-theme-primary text-[10px] font-black border border-theme-accent-border mb-1">
                              {index + 1}
                            </span>
                            <h4 className="font-display font-extrabold text-stone-900 text-xs md:text-sm leading-tight">
                              {variant.name}
                            </h4>
                            <p className="text-stone-500 text-[11px] leading-relaxed">
                              {variant.description}
                            </p>

                            {/* Info badges */}
                            <div className="flex flex-wrap gap-1.5 pt-2">
                              <span className="inline-flex items-center gap-1 text-[9px] bg-stone-100 text-stone-600 font-bold px-2 py-0.5 rounded-full">
                                <Clock className="w-2.5 h-2.5 text-stone-400" /> {variant.prepTime}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[9px] bg-amber-50 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-100">
                                <Flame className="w-2.5 h-2.5 text-amber-500" /> {variant.calories} kcal
                              </span>
                            </div>

                            {/* Ingredients list */}
                            <div className="pt-3 border-t border-stone-100 space-y-1">
                              <h5 className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Potrebno:</h5>
                              <ul className="space-y-0.5">
                                {variant.ingredients.map((ing, i) => (
                                  <li key={i} className="text-stone-600 text-[10px] flex items-start gap-1">
                                    <span className="text-theme-primary text-xs">•</span>
                                    <span>{ing}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Nutrition info */}
                            <div className="bg-stone-50/50 rounded-xl p-2.5 mt-2 border border-stone-100/60 grid grid-cols-3 gap-1 text-center">
                              <div>
                                <p className="text-[9px] font-bold text-stone-400">Proteini</p>
                                <p className="text-[11px] font-bold text-stone-800">{variant.nutrition.protein}</p>
                              </div>
                              <div>
                                <p className="text-[9px] font-bold text-stone-400">Uglj. hidr.</p>
                                <p className="text-[11px] font-bold text-stone-800">{variant.nutrition.carbs}</p>
                              </div>
                              <div>
                                <p className="text-[9px] font-bold text-stone-400">Masti</p>
                                <p className="text-[11px] font-bold text-stone-800">{variant.nutrition.fat}</p>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-col gap-2 w-full">
                            <button
                              onClick={() => setSelectedVariantDetails(variant)}
                              className="w-full py-2 px-3 rounded-xl text-[10px] font-bold bg-theme-accent-light hover:bg-theme-accent text-theme-primary border border-theme-accent-border/35 hover:border-theme-accent-border/50 cursor-pointer shadow-xs transition flex items-center justify-center gap-1.5 font-sans"
                            >
                              <span>👩‍🍳</span> Detaljan recept & saveti ✨
                            </button>
                            <button
                              onClick={() => handleAddIngredients(variant, index, msg.id)}
                              disabled={isAdded}
                              className={`w-full py-2 px-3 rounded-xl text-[10px] font-bold transition flex items-center justify-center gap-1.5 ${
                                isAdded 
                                  ? 'bg-theme-accent-light text-theme-primary border border-theme-accent-border cursor-default' 
                                  : 'bg-theme-primary hover:bg-theme-primary-hover text-theme-accent cursor-pointer shadow-xs'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" /> Dodato u šoping listu!
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" /> Dodaj u šoping listu
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => handleSaveRecipeWrapper(variant, index, msg.id)}
                              disabled={savedVariants[`${msg.id}-${index}`]}
                              className={`w-full py-2 px-3 rounded-xl text-[10px] font-bold transition flex items-center justify-center gap-1.5 ${
                                savedVariants[`${msg.id}-${index}`]
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200 cursor-default' 
                                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer shadow-xs'
                              }`}
                            >
                              {savedVariants[`${msg.id}-${index}`] ? (
                                <>
                                  <Check className="w-3.5 h-3.5" /> Recept sačuvan!
                                </>
                              ) : (
                                <>
                                  <Save className="w-3.5 h-3.5" /> Sačuvaj recept
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading / Typing indicator */}
        {isLoading && (
          <div className="flex gap-3" id="typing-loader">
            <div className="w-8 h-8 rounded-full bg-theme-primary text-theme-accent flex items-center justify-center text-xs font-bold shrink-0">
              <Bot className="w-4 h-4 animate-bounce" />
            </div>
            <div className="bg-white border border-stone-100 rounded-2xl px-4 py-3 shadow-xs space-y-1 max-w-[150px]">
              <div className="flex items-center gap-1.5 justify-center py-1">
                <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
              <p className="text-[10px] text-stone-400 text-center font-semibold">Osmišljavam recepte...</p>
            </div>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 text-rose-800 rounded-xl p-3.5 text-xs flex items-start gap-2 max-w-md mx-auto" id="chat-error-message">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Greška pri generisanju</p>
              <p className="mt-0.5 text-rose-600/90">{error}</p>
              <button 
                onClick={() => handleSendMessage(messages[messages.length - 1].text)}
                className="mt-2 text-[10px] text-rose-800 font-bold underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Pokušaj ponovo
              </button>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Preset ideas for quick start */}
      {messages.length === 1 && !isLoading && (
        <div className="p-4 bg-stone-50 border-t border-stone-200/50 space-y-2" id="preset-chat-prompts">
          <p className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Isprobaj neke od ideja:</p>
          <div className="flex flex-wrap gap-2">
            {PRESET_PROMPTS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(preset.text)}
                className="text-[11px] bg-white border border-stone-200 hover:border-theme-primary hover:text-theme-primary px-3 py-1.5 rounded-full transition font-semibold shadow-xs"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Input form */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(userInput);
        }}
        className="p-4 bg-white border-t border-stone-200/60 flex gap-3 items-end"
        id="chat-input-form"
      >
        <div className="flex-1 flex flex-col min-w-0">
          <textarea
            ref={textareaRef}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage(userInput);
              }
            }}
            disabled={isLoading}
            placeholder="Postavi bilo koje pitanje o ishrani i nutricionizmu ili opiši šta ti se jede da osmislim 3 zdrave varijante obroka..."
            rows={1}
            className="w-full bg-stone-100 border border-stone-200 rounded-2xl px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-theme-primary/20 focus:border-theme-primary transition disabled:opacity-50 resize-none min-h-[46px] max-h-[180px] overflow-y-auto leading-relaxed"
            style={{ height: 'auto' }}
          />
          <span className="text-[10px] text-stone-400 mt-1.5 px-1 font-semibold hidden sm:inline">
            Pritisni <span className="text-stone-500">Enter</span> za slanje, ili <span className="text-stone-500">Shift + Enter</span> za novi red
          </span>
        </div>
        <button
          type="submit"
          disabled={!userInput.trim() || isLoading}
          className="bg-theme-primary hover:bg-theme-primary-hover text-theme-accent disabled:bg-stone-100 disabled:text-stone-400 w-11 h-11 rounded-2xl flex items-center justify-center transition shrink-0 cursor-pointer shadow-sm mb-0 sm:mb-[22px]"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* Detailed Recipe Modal */}
      {selectedVariantDetails && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200/60 flex flex-col p-6 space-y-6 relative animate-scale-up" id="detailed-recipe-modal">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedVariantDetails(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-700 flex items-center justify-center transition cursor-pointer"
              id="close-recipe-modal-btn"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4 pr-6">
              <div className="space-y-1.5 flex-1">
                <span className="text-[10px] bg-theme-primary text-theme-accent font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {recipeLang === 'en' ? 'Nutri Suggestion' : 'Nutri Preporuka'}
                </span>
                <h3 className="font-display font-black text-stone-900 text-lg md:text-xl leading-tight">
                  {(recipeLang === 'en' && selectedVariantDetails.nameEn) ? selectedVariantDetails.nameEn : selectedVariantDetails.name}
                </h3>
                <p className="text-stone-500 text-xs leading-relaxed">
                  {(recipeLang === 'en' && selectedVariantDetails.descriptionEn) ? selectedVariantDetails.descriptionEn : selectedVariantDetails.description}
                </p>
              </div>

              {/* Language Switcher Tabs */}
              <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl shrink-0 self-start sm:self-auto border border-stone-200/50">
                <button
                  onClick={() => setRecipeLang('sr')}
                  className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                    recipeLang === 'sr'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  🇷🇸 SRB
                </button>
                <button
                  onClick={() => setRecipeLang('en')}
                  className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                    recipeLang === 'en'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  🇬🇧 ENG
                </button>
              </div>
            </div>

            {/* Quick Info & Nutrition */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-100">
              <div className="text-center p-1">
                <p className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                  {recipeLang === 'en' ? 'Calories' : 'Kalorije'}
                </p>
                <p className="text-xs font-black text-stone-800 mt-0.5">{selectedVariantDetails.calories} kcal</p>
              </div>
              <div className="text-center p-1 border-l border-stone-200/60">
                <p className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                  {recipeLang === 'en' ? 'Proteins' : 'Proteini'}
                </p>
                <p className="text-xs font-black text-emerald-700 mt-0.5">{selectedVariantDetails.nutrition.protein}</p>
              </div>
              <div className="text-center p-1 border-l border-stone-200/60">
                <p className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                  {recipeLang === 'en' ? 'Carbs' : 'Uglj. hidrati'}
                </p>
                <p className="text-xs font-black text-amber-700 mt-0.5">{selectedVariantDetails.nutrition.carbs}</p>
              </div>
              <div className="text-center p-1 border-l border-stone-200/60">
                <p className="text-[9px] font-bold text-stone-400 uppercase tracking-wider">
                  {recipeLang === 'en' ? 'Fats' : 'Masti'}
                </p>
                <p className="text-xs font-black text-rose-700 mt-0.5">{selectedVariantDetails.nutrition.fat}</p>
              </div>
            </div>

            {/* Two Column Layout for Sastojci and Uputstvo */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Sastojci */}
              <div className="md:col-span-5 space-y-3">
                <h4 className="font-display font-extrabold text-stone-900 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-100 pb-2">
                  <span>🛒</span> {recipeLang === 'en' ? 'Ingredients needed' : 'Potrebni sastojci'}
                </h4>
                <ul className="space-y-2">
                  {((recipeLang === 'en' && selectedVariantDetails.ingredientsEn && selectedVariantDetails.ingredientsEn.length > 0) ? selectedVariantDetails.ingredientsEn : selectedVariantDetails.ingredients).map((ing, i) => (
                    <li key={i} className="text-stone-600 text-xs flex items-start gap-2">
                      <span className="w-4 h-4 rounded-md bg-theme-accent-light text-theme-primary flex items-center justify-center text-[10px] font-bold mt-0.5 border border-theme-accent-border">✓</span>
                      <span className="leading-tight">{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Uputstvo */}
              <div className="md:col-span-7 space-y-3">
                <h4 className="font-display font-extrabold text-stone-900 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-stone-100 pb-2">
                  <span>🍳</span> {recipeLang === 'en' ? 'Preparation Technique' : 'Tehnika & Koraci Pripreme'}
                </h4>
                {((recipeLang === 'en' && selectedVariantDetails.instructionsEn && selectedVariantDetails.instructionsEn.length > 0) ? selectedVariantDetails.instructionsEn : selectedVariantDetails.instructions) && ((recipeLang === 'en' && selectedVariantDetails.instructionsEn && selectedVariantDetails.instructionsEn.length > 0) ? selectedVariantDetails.instructionsEn : selectedVariantDetails.instructions).length > 0 ? (
                  <ol className="space-y-3 pl-1">
                    {((recipeLang === 'en' && selectedVariantDetails.instructionsEn && selectedVariantDetails.instructionsEn.length > 0) ? selectedVariantDetails.instructionsEn : selectedVariantDetails.instructions).map((step, i) => (
                      <li key={i} className="text-xs text-stone-600 flex gap-2.5 items-start">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-stone-100 text-stone-700 font-extrabold text-[10px] flex items-center justify-center border border-stone-200/60 shadow-xs">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-xs text-stone-400 italic">
                    {recipeLang === 'en' ? 'Classic light preparation without wheat flour, sugar, and excess fat.' : 'Klasična laka priprema bez pšeničnog brašna, šećera i suvišnih masti.'}
                  </p>
                )}
              </div>
            </div>

            {/* Smart Improvements (Kulinarska poboljšanja) */}
            {recipeLang === 'sr' ? (
              selectedVariantDetails.improvements && selectedVariantDetails.improvements.length > 0 && (
                <div className="bg-theme-primary/5 p-4 rounded-2xl border border-theme-primary/10 space-y-3">
                  <h4 className="font-display font-extrabold text-theme-primary text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-theme-primary" /> Kako dodatno unaprediti recept?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedVariantDetails.improvements.map((imp, i) => (
                      <div key={i} className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                        <span className="text-theme-accent font-bold text-xs mt-0.5">✦</span>
                        <p className="text-[11px] text-stone-600 leading-relaxed">{imp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ) : (
              (selectedVariantDetails.improvementsEn && selectedVariantDetails.improvementsEn.length > 0) ? (
                <div className="bg-theme-primary/5 p-4 rounded-2xl border border-theme-primary/10 space-y-3">
                  <h4 className="font-display font-extrabold text-theme-primary text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-theme-primary" /> How to further improve the recipe?
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedVariantDetails.improvementsEn.map((imp, i) => (
                      <div key={i} className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                        <span className="text-theme-accent font-bold text-xs mt-0.5">✦</span>
                        <p className="text-[11px] text-stone-600 leading-relaxed">{imp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                selectedVariantDetails.improvements && selectedVariantDetails.improvements.length > 0 && (
                  <div className="bg-theme-primary/5 p-4 rounded-2xl border border-theme-primary/10 space-y-3">
                    <h4 className="font-display font-extrabold text-theme-primary text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-theme-primary" /> How to further improve the recipe? (SRB fallback)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedVariantDetails.improvements.map((imp, i) => (
                        <div key={i} className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-stone-100 flex items-start gap-2 shadow-2xs">
                          <span className="text-theme-accent font-bold text-xs mt-0.5">✦</span>
                          <p className="text-[11px] text-stone-600 leading-relaxed">{imp}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )
            )}

            {/* Fun / Science Fact block */}
            {recipeLang === 'sr' ? (
              selectedVariantDetails.funFact && (
                <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-100/60 space-y-2">
                  <h4 className="font-display font-extrabold text-amber-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <span>🧠</span> Nutritivna & naučna činjenica
                  </h4>
                  <p className="text-[11px] text-amber-800/95 leading-relaxed font-semibold">
                    {selectedVariantDetails.funFact}
                  </p>
                </div>
              )
            ) : (
              selectedVariantDetails.funFactEn ? (
                <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-100/60 space-y-2">
                  <h4 className="font-display font-extrabold text-amber-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <span>🧠</span> Nutritional & Scientific Fact
                  </h4>
                  <p className="text-[11px] text-amber-800/95 leading-relaxed font-semibold">
                    {selectedVariantDetails.funFactEn}
                  </p>
                </div>
              ) : (
                selectedVariantDetails.funFact && (
                  <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-100/60 space-y-2">
                    <h4 className="font-display font-extrabold text-amber-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <span>🧠</span> Nutritional & Scientific Fact (SRB fallback)
                    </h4>
                    <p className="text-[11px] text-amber-800/95 leading-relaxed font-semibold">
                      {selectedVariantDetails.funFact}
                    </p>
                  </div>
                )
              )
            )}

            {/* Footer Actions */}
            <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  const finalIngredients = (recipeLang === 'en' && selectedVariantDetails.ingredientsEn && selectedVariantDetails.ingredientsEn.length > 0)
                    ? selectedVariantDetails.ingredientsEn
                    : selectedVariantDetails.ingredients;
                  const finalName = (recipeLang === 'en' && selectedVariantDetails.nameEn) ? selectedVariantDetails.nameEn : selectedVariantDetails.name;
                  onAddToShoppingList(finalIngredients, finalName, 'kuvana-jela');
                  setSelectedVariantDetails(null);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-theme-primary hover:bg-theme-primary-hover text-theme-accent transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" /> {recipeLang === 'en' ? 'Add to shopping list' : 'Dodaj u šoping listu'}
              </button>
              <button
                onClick={() => {
                  onSaveRecipe(selectedVariantDetails);
                  setSelectedVariantDetails(null);
                }}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-700 transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs border border-stone-200"
              >
                <Save className="w-4 h-4" /> {recipeLang === 'en' ? 'Save to my recipes' : 'Sačuvaj u mojim receptima'}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
