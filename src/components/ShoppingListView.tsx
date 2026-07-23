import React, { useState } from 'react';
import { ShoppingCart, Plus, Trash2, CheckCircle, Copy, Check, ShoppingBag } from 'lucide-react';

interface ShoppingItem {
  id: string;
  name: string;
  checked: boolean;
}

interface ShoppingListViewProps {
  items: ShoppingItem[];
  onToggleItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onAddItem: (name: string) => void;
  onClearAll: () => void;
  onClearChecked: () => void;
  language?: 'sr' | 'en';
}

export default function ShoppingListView({ 
  items, 
  onToggleItem, 
  onRemoveItem, 
  onAddItem, 
  onClearAll,
  onClearChecked,
  language = 'sr'
}: ShoppingListViewProps) {
  const [inputValue, setInputValue] = useState('');
  const [copied, setCopied] = useState(false);

  const isEn = language === 'en';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onAddItem(inputValue.trim());
    setInputValue('');
  };

  const copyToClipboard = () => {
    if (items.length === 0) return;
    const text = items
      .map(item => `${item.checked ? '✓' : '•'} ${item.name}`)
      .join('\n');
    
    const titleText = isEn ? '🛒 My healthy diet shopping list' : '🛒 Moja šoping lista za zdravu ishranu';
    navigator.clipboard.writeText(`${titleText}:\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const checkedCount = items.filter(i => i.checked).length;
  const progressPercent = items.length > 0 ? Math.round((checkedCount / items.length) * 100) : 0;

  return (
    <div className="space-y-6 max-w-2xl mx-auto" id="shopping-list-view">
      
      {/* Header Panel */}
      <div className="bg-white border border-stone-100 rounded-[2.5rem] p-6 md:p-8 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-theme-primary bg-theme-accent-light px-3 py-1 rounded-full uppercase tracking-wider">
            {isEn ? 'Stock & Planning' : 'Zalihe & Planiranje'}
          </span>
          <h2 className="font-display font-bold text-2xl text-stone-950 mt-1 flex items-center gap-2">
            🛒 {isEn ? 'Shopping List' : 'Šoping Lista'}
          </h2>
          <p className="text-stone-500 text-xs mt-0.5">
            {isEn ? 'Write down all healthy ingredients for your recipes and meal plan.' : 'Zabeležite sve zdrave sastojke za vaše recepte i plan ishrane.'}
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex gap-2 flex-wrap w-full md:w-auto">
            {checkedCount > 0 && (
              <button
                id="clear-checked-shopping-items"
                onClick={onClearChecked}
                className="text-xs font-semibold text-amber-700 hover:text-amber-800 hover:bg-amber-50 border border-amber-200 py-2 px-3.5 rounded-xl transition flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle className="w-3.5 h-3.5" /> {isEn ? 'Clear checked' : 'Obriši kupljeno'}
              </button>
            )}
            <button
              id="clear-all-shopping-items"
              onClick={onClearAll}
              className="text-xs font-semibold text-rose-500 hover:text-rose-600 hover:bg-rose-50 border border-rose-100 py-2 px-3.5 rounded-xl transition flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> {isEn ? 'Clear all' : 'Obriši sve'}
            </button>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {items.length > 0 && (
        <div className="bg-white rounded-2xl border border-stone-100 p-4 shadow-xs space-y-2">
          <div className="flex justify-between text-xs text-stone-600 font-medium">
            <span>{isEn ? `Bought: ${checkedCount} of ${items.length} items` : `Kupljeno: ${checkedCount} od ${items.length} stavki`}</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-theme-primary h-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Adding Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          id="add-shopping-item-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={isEn ? "Add a new ingredient to the list (e.g. 500g raspberries)..." : "Dodaj novu namirnicu u listu (npr. 500g malina)..."}
          className="flex-grow bg-white border border-stone-200 rounded-2xl px-4 py-3 text-xs focus:outline-none focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/10"
        />
        <button
          type="submit"
          id="add-shopping-item-btn"
          className="bg-theme-primary hover:bg-theme-primary-hover text-white font-bold text-xs px-5 rounded-2xl transition flex items-center gap-1 shrink-0"
        >
          <Plus className="w-4 h-4" /> {isEn ? 'Add' : 'Dodaj'}
        </button>
      </form>

      {/* Shopping Notepad list */}
      <div className="bg-white rounded-[2rem] border border-stone-100 shadow-xs overflow-hidden">
        {items.length > 0 ? (
          <div className="divide-y divide-stone-100">
            {items.map((item) => (
              <div 
                key={item.id}
                className={`p-4 flex items-center justify-between gap-3 group transition-colors ${
                  item.checked ? 'bg-stone-50/50' : 'hover:bg-stone-50/30'
                }`}
              >
                <div className="flex items-center gap-3 flex-grow cursor-pointer" onClick={() => onToggleItem(item.id)}>
                  <button
                    id={`toggle-item-checkbox-${item.id}`}
                    className={`w-5.5 h-5.5 rounded-md border-2 flex items-center justify-center transition ${
                      item.checked 
                        ? 'bg-theme-primary border-theme-primary text-theme-accent' 
                        : 'border-stone-300 group-hover:border-theme-primary'
                    }`}
                  >
                    {item.checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </button>
                  <span className={`text-sm font-medium transition-all ${
                    item.checked ? 'line-through text-stone-400' : 'text-stone-800'
                  }`}>
                    {item.name}
                  </span>
                </div>

                <button
                  id={`remove-item-btn-${item.id}`}
                  onClick={() => onRemoveItem(item.id)}
                  className="text-stone-300 hover:text-rose-500 p-1.5 rounded-lg transition opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center space-y-3">
            <div className="text-4xl">🛒</div>
            <h4 className="font-display font-bold text-stone-900 text-base">
              {isEn ? 'Your shopping list is empty' : 'Vaša šoping lista je prazna'}
            </h4>
            <p className="text-stone-500 text-xs max-w-sm mx-auto leading-relaxed">
              {isEn 
                ? 'Add items manually or explore our recipe database and personalized plans to automatically add required ingredients!'
                : 'Dodajte stavke ručno ili istražite našu bazu recepata i personalizovane planove da automatski ubacite potrebne sastojke!'}
            </p>
          </div>
        )}
      </div>

      {/* Clipboard Copy Actions */}
      {items.length > 0 && (
        <div className="flex justify-center">
          <button
            id="copy-shopping-list-btn"
            onClick={copyToClipboard}
            className="bg-theme-accent-light hover:bg-theme-accent text-theme-primary border border-theme-primary/10 font-bold text-xs py-3.5 px-6 rounded-2xl transition flex items-center gap-2 shadow-xs"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-theme-primary" /> {isEn ? 'Copied!' : 'Kopirano!'}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> {isEn ? 'Copy list for WhatsApp / SMS' : 'Kopiraj listu za Viber / SMS'}
              </>
            )}
          </button>
        </div>
      )}

    </div>
  );
}
