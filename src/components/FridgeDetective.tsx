import React, { useState } from 'react';
import { BASE_RECIPES } from '../data/recipes';
import { Recipe } from '../types';
import { 
  Plus, X, Search, Clock, Award, Flame, Lightbulb, Coffee, 
  Check, HelpCircle, Archive, ChevronDown, ChevronUp, CheckCircle2,
  Calculator, Sparkles
} from 'lucide-react';
import { AIProviderSelector } from './AIProviderSelector';
import { getSelectedAIProvider, notifyAIProvidersRefresh } from '../utils/aiProviderClient';

interface FridgeDetectiveProps {
  onAddToShoppingList: (ingredients: string[], recipeTitle?: string, category?: string) => void;
}

const PRESET_STOCKS = [
  // ==========================================
  // POVRTNE NAMIRNICE (Povrće)
  // ==========================================
  { name: 'Šargarepa 🥕', id: 'šargarep', category: 'Povrće' },
  { name: 'Paškanat 🥕', id: 'paškanat', category: 'Povrće' },
  { name: 'Celer (koren) 🥔', id: 'celer', category: 'Povrće' },
  { name: 'Celer (stablika/list) 🌿', id: 'celer stablika', category: 'Povrće' },
  { name: 'Krompir 🥔', id: 'krompir', category: 'Povrće' },
  { name: 'Cvekla 🔴', id: 'cvekl', category: 'Povrće' },
  { name: 'Rotkvice 🔴', id: 'rotkvic', category: 'Povrće' },
  { name: 'Ren 🪵', id: 'ren', category: 'Povrće' },
  
  { name: 'Spanać 🥬', id: 'spanać', category: 'Povrće' },
  { name: 'Blitva 🥬', id: 'blitv', category: 'Povrće' },
  { name: 'Zelje 🥬', id: 'zelj', category: 'Povrće' },
  { name: 'Kupus 🥬', id: 'kupus', category: 'Povrće' },
  { name: 'Kelj 🥬', id: 'kelj', category: 'Povrće' },
  { name: 'Prokelj 🥬', id: 'prokelj', category: 'Povrće' },
  { name: 'Zelena salata 🥬', id: 'zelena salata', category: 'Povrće' },
  { name: 'Ajzberg salata 🥬', id: 'ajzberg', category: 'Povrće' },
  { name: 'Lolo rosa salata 🥬', id: 'lolo rosa', category: 'Povrće' },
  { name: 'Rukola 🥬', id: 'rukol', category: 'Povrće' },
  
  { name: 'Crni luk 🧅', id: 'crni luk', category: 'Povrće' },
  { name: 'Beli luk 🧄', id: 'beli luk', category: 'Povrće' },
  { name: 'Praziluk 🧅', id: 'praziluk', category: 'Povrće' },
  { name: 'Mladi luk 🧅', id: 'mladi luk', category: 'Povrće' },
  { name: 'Tikvice 🥒', id: 'tikvic', category: 'Povrće' },
  { name: 'Paprika 🫑', id: 'paprik', category: 'Povrće' },
  { name: 'Karfiol 🥦', id: 'karfiol', category: 'Povrće' },
  { name: 'Brokoli 🥦', id: 'brokoli', category: 'Povrće' },
  { name: 'Plavi patlidžan 🍆', id: 'patlidžan', category: 'Povrće' },
  { name: 'Paradajz 🍅', id: 'paradajz', category: 'Povrće' },
  { name: 'Boranija 🫘', id: 'boranij', category: 'Povrće' },
  { name: 'Grašak 🫛', id: 'grašak', category: 'Povrće' },
  { name: 'Krastavac 🥒', id: 'krastavac', category: 'Povrće' },

  // ==========================================
  // VOĆNE NAMIRNICE (Voće)
  // ==========================================
  { name: 'Jabuka 🍎', id: 'jabuk', category: 'Voće' },
  { name: 'Banana 🍌', id: 'banan', category: 'Voće' },
  { name: 'Kivi 🥝', id: 'kivi', category: 'Voće' },
  { name: 'Pomorandža 🍊', id: 'pomorandž', category: 'Voće' },
  { name: 'Limun 🍋', id: 'limun', category: 'Voće' },
  { name: 'Limeta 🍋', id: 'limet', category: 'Voće' },
  { name: 'Ananas 🍍', id: 'ananas', category: 'Voće' },
  { name: 'Nar 🔴', id: 'nar', category: 'Voće' },
  { name: 'Breskva 🍑', id: 'breskv', category: 'Voće' },
  { name: 'Kajsija 🍑', id: 'kajsij', category: 'Voće' },
  { name: 'Nektarina 🍑', id: 'nektarin', category: 'Voće' },
  { name: 'Jagode 🍓', id: 'jagod', category: 'Voće' },
  { name: 'Maline 🍓', id: 'malin', category: 'Voće' },
  { name: 'Borovnice 🫐', id: 'borovnic', category: 'Voće' },
  { name: 'Kupine 🫐', id: 'kupin', category: 'Voće' },
  { name: 'Trešnje / Višnje 🍒', id: 'višnj', category: 'Voće' },
  { name: 'Grožđe 🍇', id: 'grožđ', category: 'Voće' },
  
  { name: 'Suve šljive 🫐', id: 'suve šljive', category: 'Voće' },
  { name: 'Suvo grožđe 🍇', id: 'suvo grožđe', category: 'Voće' },
  { name: 'Suve smokve 🫓', id: 'suve smokve', category: 'Voće' },
  { name: 'Urme 🫓', id: 'urm', category: 'Voće' },

  // ==========================================
  // MESO, RIBA I PLODOVI MORA
  // ==========================================
  { name: 'Pileće belo meso 🍗', id: 'pileć', category: 'Meso i riba' },
  { name: 'Ćureće belo meso 🥩', id: 'ćureć', category: 'Meso i riba' },
  { name: 'Pileća prsa (naresci) 🥓', id: 'pileća prsa', category: 'Meso i riba' },
  { name: 'Juneće meso 🥩', id: 'juneć', category: 'Meso i riba' },
  { name: 'Teleće meso 🥩', id: 'teleć', category: 'Meso i riba' },
  { name: 'Biftek 🥩', id: 'biftek', category: 'Meso i riba' },
  { name: 'Konjsko meso 🥩', id: 'konjsk', category: 'Meso i riba' },
  { name: 'Goveđa pršuta 🥓', id: 'pršut', category: 'Meso i riba' },
  { name: 'Praška šunka 🥓', id: 'šunk', category: 'Meso i riba' },
  { name: 'Oslić 🐟', id: 'oslić', category: 'Meso i riba' },
  { name: 'Pastrmka 🐟', id: 'pastrmk', category: 'Meso i riba' },
  { name: 'Brancin 🐟', id: 'brancin', category: 'Meso i riba' },
  { name: 'Orada 🐟', id: 'orada', category: 'Meso i riba' },
  { name: 'Sardine 🐟', id: 'sardin', category: 'Meso i riba' },
  { name: 'Tunjevina 🐟', id: 'tunj', category: 'Meso i riba' },

  // ==========================================
  // MLEČNI PROIZVODI, JAJA I ZAMENE
  // ==========================================
  { name: 'Ella sir 🧀', id: 'ella sir', category: 'Mlečni proizvodi i jaja' },
  { name: 'Mladi sir 🧀', id: 'mladi sir', category: 'Mlečni proizvodi i jaja' },
  { name: 'President sir 🧀', id: 'president', category: 'Mlečni proizvodi i jaja' },
  { name: 'Kačkavalj 🧀', id: 'kačkavalj', category: 'Mlečni proizvodi i jaja' },
  { name: 'Jogurt 🥛', id: 'jogurt', category: 'Mlečni proizvodi i jaja' },
  { name: 'Mleko 🥛', id: 'mleko', category: 'Mlečni proizvodi i jaja' },
  { name: 'Kiselo mleko 🥛', id: 'kiselo mleko', category: 'Mlečni proizvodi i jaja' },
  { name: 'Jaja 🍳', id: 'jaj', category: 'Mlečni proizvodi i jaja' },
  { name: 'Belanca 🥚', id: 'belanc', category: 'Mlečni proizvodi i jaja' },
  { name: 'Bademovo mleko 🥛', id: 'bademovo mleko', category: 'Mlečni proizvodi i jaja' },

  // ==========================================
  // ŽITARICE, PSEUDOŽITARICE I BRAŠNA
  // ==========================================
  { name: 'Integralni pirinač 🌾', id: 'pirinač', category: 'Žitarice i brašna' },
  { name: 'Proso 🥣', id: 'proso', category: 'Žitarice i brašna' },
  { name: 'Kinoa 🥣', id: 'kinoa', category: 'Žitarice i brašna' },
  { name: 'Heljda u zrnu 🥣', id: 'heljda u zrnu', category: 'Žitarice i brašna' },
  { name: 'Palenta 🥣', id: 'palent', category: 'Žitarice i brašna' },
  { name: 'Speltin griz 🥣', id: 'speltin griz', category: 'Žitarice i brašna' },
  { name: 'Ovsene pahuljice 🌾', id: 'ovsen', category: 'Žitarice i brašna' },
  { name: 'Integralna testenina 🍝', id: 'integralna testenina', category: 'Žitarice i brašna' },
  { name: 'Bezglutenska testenina 🍝', id: 'bezglutenska testenina', category: 'Žitarice i brašna' },
  { name: 'Integralno pšenično brašno 🌾', id: 'integralno pšenično brašno', category: 'Žitarice i brašna' },
  { name: 'Speltino brašno 🌾', id: 'speltin', category: 'Žitarice i brašna' },
  { name: 'Heljdino brašno 🌾', id: 'heljdin', category: 'Žitarice i brašna' },
  { name: 'Kukuruzno brašno 🌾', id: 'kukuruzn', category: 'Žitarice i brašna' },
  { name: 'Ražano brašno 🌾', id: 'ražan', category: 'Žitarice i brašna' },
  { name: 'Laneno brašno 🌾', id: 'lanen', category: 'Žitarice i brašna' },
  { name: 'Belo bezglutensko brašno 🌾', id: 'bezglutensko brašno', category: 'Žitarice i brašna' },
  { name: 'Heljdine kore 🥞', id: 'heljdine kore', category: 'Žitarice i brašna' },
  { name: 'Integralna prezla 🍞', id: 'prezl', category: 'Žitarice i brašna' },

  // ==========================================
  // MAHUNARKE, PEČURKE, SEMENKE I KOŠTUNJAVI PLODOVI
  // ==========================================
  { name: 'Pasulj 🫘', id: 'pasulj', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Sočivo 🫘', id: 'sočiv', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Leblebije 🫘', id: 'leblebij', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Šampinjoni 🍄', id: 'šampinjon', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Badem 🥜', id: 'badem', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Lešnik 🥜', id: 'lešnik', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Orah 🥜', id: 'orah', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Indijski orah 🥜', id: 'indijski orah', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Pistaći 🥜', id: 'pistać', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Laneno seme 🌾', id: 'lan', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Susam 🌾', id: 'susam', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Čia semenke 🌾', id: 'chia', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Semenke golice 🌾', id: 'golic', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Seme suncokreta 🌾', id: 'suncokret', category: 'Semenke, koštunjavo i mahunarke' },
  { name: 'Kikiriki 🥜', id: 'kikiriki', category: 'Semenke, koštunjavo i mahunarke' },

  // ==========================================
  // ULJA, MASNOĆE I NAMAZI
  // ==========================================
  { name: 'Maslinovo ulje 🫒', id: 'maslinov', category: 'Ulja i namazi' },
  { name: 'Kokosovo ulje 🥥', id: 'kokosov', category: 'Ulja i namazi' },
  { name: 'GHI puter 🧈', id: 'ghi', category: 'Ulja i namazi' },
  { name: 'Kakao puter 🍫', id: 'kakao puter', category: 'Ulja i namazi' },
  { name: 'Senf 🥣', id: 'senf', category: 'Ulja i namazi' },
  { name: 'Tahini 🥣', id: 'tahini', category: 'Ulja i namazi' },

  // ==========================================
  // ZAČINI, BILJE I DODACI ZA KUVANJE
  // ==========================================
  { name: 'Kalijumova so 🧂', id: 'kalijumova so', category: 'Začini i dodaci' },
  { name: 'Himalajska so 🧂', id: 'himalajska so', category: 'Začini i dodaci' },
  { name: 'Morska so 🧂', id: 'morska so', category: 'Začini i dodaci' },
  { name: 'Biber 🧂', id: 'biber', category: 'Začini i dodaci' },
  { name: 'Mleveno sušeno povrće (suvi začin) 🌿', id: 'sušeno povrće', category: 'Začini i dodaci' },
  { name: 'Lovorov list 🍃', id: 'lovor', category: 'Začini i dodaci' },
  { name: 'Mirođija 🌿', id: 'mirođij', category: 'Začini i dodaci' },
  { name: 'Peršun 🌿', id: 'peršun', category: 'Začini i dodaci' },
  { name: 'Bosiljak 🌿', id: 'bosiljak', category: 'Začini i dodaci' },
  { name: 'Majčina dušica 🌿', id: 'majčina dušica', category: 'Začini i dodaci' },
  { name: 'Origano 🌿', id: 'origan', category: 'Začini i dodaci' },
  { name: 'Ruzmarin 🌿', id: 'ruzmarin', category: 'Začini i dodaci' },
  { name: 'Majoran 🌿', id: 'majoran', category: 'Začini i dodaci' },
  { name: 'Nana (menta) 🌿', id: 'nan', category: 'Začini i dodaci' },
  { name: 'Kari prah 🍛', id: 'kari', category: 'Začini i dodaci' },
  { name: 'Muskatni oraščić 🪵', id: 'muskatn', category: 'Začini i dodaci' },
  { name: 'Kim 🌾', id: 'kim', category: 'Začini i dodaci' },
  { name: 'Slatka tucana paprika 🌶️', id: 'tucana paprika', category: 'Začini i dodaci' },
  { name: 'Šafran 🪻', id: 'šafran', category: 'Začini i dodaci' },
  
  { name: 'Agava sirup / šećer 🍯', id: 'agav', category: 'Začini i dodaci' },
  { name: 'Stevija 🍯', id: 'stevij', category: 'Začini i dodaci' },
  { name: 'Med 🍯', id: 'med', category: 'Začini i dodaci' },
  { name: 'Cimet 🍂', id: 'cimet', category: 'Začini i dodaci' },
  { name: 'Sirov organski kakao prah 🍫', id: 'kakao', category: 'Začini i dodaci' },
  { name: 'Organski mleveni rogač 🫛', id: 'rogač', category: 'Začini i dodaci' },
  { name: 'Ekstrakt vanile 🧪', id: 'vanil', category: 'Začini i dodaci' },
  
  { name: 'Jabukovo sirće 🍾', id: 'sirće', category: 'Začini i dodaci' },
  { name: 'Prašak za pecivo 🧁', id: 'prašak za pecivo', category: 'Začini i dodaci' },
  { name: 'Soda bikarbona 🧪', id: 'soda bikarbona', category: 'Začini i dodaci' },
  { name: 'Kvasac 🍞', id: 'kvasac', category: 'Začini i dodaci' },
  { name: 'Želatin 🧪', id: 'želatin', category: 'Začini i dodaci' },
  
  { name: 'Slačica (seme) 🌾', id: 'slačic', category: 'Začini i dodaci' },
  { name: 'Mlevene alge 🌿', id: 'alge', category: 'Začini i dodaci' },

  // ==========================================
  // BAZA
  // ==========================================
  { name: 'Voda 💧', id: 'voda', category: 'Baza' },
  { name: 'Povrtni bujon 🍲', id: 'bujon', category: 'Baza' }
];

export const PRESET_TRANSLATIONS: Record<string, { nameEn: string; categoryEn: string }> = {
  // Povrće
  'šargarep': { nameEn: 'Carrot 🥕', categoryEn: 'Vegetables' },
  'paškanat': { nameEn: 'Parsnip 🥕', categoryEn: 'Vegetables' },
  'celer': { nameEn: 'Celery (root) 🥔', categoryEn: 'Vegetables' },
  'celer stablika': { nameEn: 'Celery (stalk/leaves) 🌿', categoryEn: 'Vegetables' },
  'krompir': { nameEn: 'Potato 🥔', categoryEn: 'Vegetables' },
  'cvekl': { nameEn: 'Beetroot 🔴', categoryEn: 'Vegetables' },
  'rotkvic': { nameEn: 'Radish 🔴', categoryEn: 'Vegetables' },
  'ren': { nameEn: 'Horseradish 🪵', categoryEn: 'Vegetables' },
  'spanać': { nameEn: 'Spinach 🥬', categoryEn: 'Vegetables' },
  'blitv': { nameEn: 'Swiss Chard 🥬', categoryEn: 'Vegetables' },
  'zelj': { nameEn: 'Sorrel 🥬', categoryEn: 'Vegetables' },
  'kupus': { nameEn: 'Cabbage 🥬', categoryEn: 'Vegetables' },
  'kelj': { nameEn: 'Kale 🥬', categoryEn: 'Vegetables' },
  'prokelj': { nameEn: 'Brussels Sprouts 🥬', categoryEn: 'Vegetables' },
  'zelena salata': { nameEn: 'Lettuce 🥬', categoryEn: 'Vegetables' },
  'ajzberg': { nameEn: 'Iceberg Lettuce 🥬', categoryEn: 'Vegetables' },
  'lolo rosa': { nameEn: 'Lollo Rossa Lettuce 🥬', categoryEn: 'Vegetables' },
  'rukol': { nameEn: 'Arugula / Rocket 🥬', categoryEn: 'Vegetables' },
  'crni luk': { nameEn: 'Onion 🧅', categoryEn: 'Vegetables' },
  'beli luk': { nameEn: 'Garlic 🧄', categoryEn: 'Vegetables' },
  'praziluk': { nameEn: 'Leek 🧅', categoryEn: 'Vegetables' },
  'mladi luk': { nameEn: 'Spring Onion / Scallion 🧅', categoryEn: 'Vegetables' },
  'tikvic': { nameEn: 'Zucchini / Courgette 🥒', categoryEn: 'Vegetables' },
  'paprik': { nameEn: 'Bell Pepper 🫑', categoryEn: 'Vegetables' },
  'karfiol': { nameEn: 'Cauliflower 🥦', categoryEn: 'Vegetables' },
  'brokoli': { nameEn: 'Broccoli 🥦', categoryEn: 'Vegetables' },
  'patlidžan': { nameEn: 'Eggplant / Aubergine 🍆', categoryEn: 'Vegetables' },
  'paradajz': { nameEn: 'Tomato 🍅', categoryEn: 'Vegetables' },
  'boranij': { nameEn: 'Green Beans 🫘', categoryEn: 'Vegetables' },
  'grašak': { nameEn: 'Peas 🫛', categoryEn: 'Vegetables' },
  'krastavac': { nameEn: 'Cucumber 🥒', categoryEn: 'Vegetables' },

  // Voće
  'jabuk': { nameEn: 'Apple 🍎', categoryEn: 'Fruit' },
  'banan': { nameEn: 'Banana 🍌', categoryEn: 'Fruit' },
  'kivi': { nameEn: 'Kiwi 🥝', categoryEn: 'Fruit' },
  'pomorandž': { nameEn: 'Orange 🍊', categoryEn: 'Fruit' },
  'limun': { nameEn: 'Lemon 🍋', categoryEn: 'Fruit' },
  'limet': { nameEn: 'Lime 🍋', categoryEn: 'Fruit' },
  'ananas': { nameEn: 'Pineapple 🍍', categoryEn: 'Fruit' },
  'nar': { nameEn: 'Pomegranate 🔴', categoryEn: 'Fruit' },
  'breskv': { nameEn: 'Peach 🍑', categoryEn: 'Fruit' },
  'kajsij': { nameEn: 'Apricot 🍑', categoryEn: 'Fruit' },
  'nektarin': { nameEn: 'Nectarine 🍑', categoryEn: 'Fruit' },
  'jagod': { nameEn: 'Strawberries 🍓', categoryEn: 'Fruit' },
  'malin': { nameEn: 'Raspberries 🍓', categoryEn: 'Fruit' },
  'borovnic': { nameEn: 'Blueberries 🫐', categoryEn: 'Fruit' },
  'kupin': { nameEn: 'Blackberries 🫐', categoryEn: 'Fruit' },
  'višnj': { nameEn: 'Cherries / Sour Cherries 🍒', categoryEn: 'Fruit' },
  'grožđ': { nameEn: 'Grapes 🍇', categoryEn: 'Fruit' },
  'suve šljive': { nameEn: 'Prunes 🫐', categoryEn: 'Fruit' },
  'suvo grožđe': { nameEn: 'Raisins 🍇', categoryEn: 'Fruit' },
  'suve smokve': { nameEn: 'Dried Figs 🫓', categoryEn: 'Fruit' },
  'urm': { nameEn: 'Dates 🫓', categoryEn: 'Fruit' },

  // Meso i riba
  'pileć': { nameEn: 'Chicken Breast 🍗', categoryEn: 'Meat and Fish' },
  'ćureć': { nameEn: 'Turkey Breast 🥩', categoryEn: 'Meat and Fish' },
  'pileća prsa': { nameEn: 'Chicken Breast Slices 🥓', categoryEn: 'Meat and Fish' },
  'juneć': { nameEn: 'Beef 🥩', categoryEn: 'Meat and Fish' },
  'teleć': { nameEn: 'Veal 🥩', categoryEn: 'Meat and Fish' },
  'biftek': { nameEn: 'Beef Steak 🥩', categoryEn: 'Meat and Fish' },
  'konjsk': { nameEn: 'Horse Meat 🥩', categoryEn: 'Meat and Fish' },
  'pršut': { nameEn: 'Beef Prosciutto 🥓', categoryEn: 'Meat and Fish' },
  'šunk': { nameEn: 'Prague Ham 🥓', categoryEn: 'Meat and Fish' },
  'oslić': { nameEn: 'Hake 🐟', categoryEn: 'Meat and Fish' },
  'pastrmk': { nameEn: 'Trout 🐟', categoryEn: 'Meat and Fish' },
  'brancin': { nameEn: 'Sea Bass 🐟', categoryEn: 'Meat and Fish' },
  'orada': { nameEn: 'Gilt-Head Bream 🐟', categoryEn: 'Meat and Fish' },
  'sardin': { nameEn: 'Sardines 🐟', categoryEn: 'Meat and Fish' },
  'tunj': { nameEn: 'Tuna 🐟', categoryEn: 'Meat and Fish' },

  // Mlečni proizvodi i jaja
  'ella sir': { nameEn: 'Ella Cottage Cheese 🧀', categoryEn: 'Dairy and Eggs' },
  'mladi sir': { nameEn: 'Young Cheese / Feta 🧀', categoryEn: 'Dairy and Eggs' },
  'president': { nameEn: 'President Cheese 🧀', categoryEn: 'Dairy and Eggs' },
  'kačkavalj': { nameEn: 'Yellow Cheese (Kashkaval) 🧀', categoryEn: 'Dairy and Eggs' },
  'jogurt': { nameEn: 'Yogurt 🥛', categoryEn: 'Dairy and Eggs' },
  'mleko': { nameEn: 'Milk 🥛', categoryEn: 'Dairy and Eggs' },
  'kiselo mleko': { nameEn: 'Sour Milk 🥛', categoryEn: 'Dairy and Eggs' },
  'jaj': { nameEn: 'Eggs 🍳', categoryEn: 'Dairy and Eggs' },
  'belanc': { nameEn: 'Egg Whites 🥚', categoryEn: 'Dairy and Eggs' },
  'bademovo mleko': { nameEn: 'Almond Milk 🥛', categoryEn: 'Dairy and Eggs' },

  // Žitarice i brašna
  'pirinač': { nameEn: 'Brown Rice 🌾', categoryEn: 'Grains and Flours' },
  'proso': { nameEn: 'Millet 🥣', categoryEn: 'Grains and Flours' },
  'kinoa': { nameEn: 'Quinoa 🥣', categoryEn: 'Grains and Flours' },
  'heljda u zrnu': { nameEn: 'Buckwheat Groats 🥣', categoryEn: 'Grains and Flours' },
  'palent': { nameEn: 'Polenta 🥣', categoryEn: 'Grains and Flours' },
  'speltin griz': { nameEn: 'Spelt Semolina 🥣', categoryEn: 'Grains and Flours' },
  'ovsen': { nameEn: 'Oat Flakes 🌾', categoryEn: 'Grains and Flours' },
  'integralna testenina': { nameEn: 'Whole Grain Pasta 🍝', categoryEn: 'Grains and Flours' },
  'bezglutenska testenina': { nameEn: 'Gluten-Free Pasta 🍝', categoryEn: 'Grains and Flours' },
  'integralno pšenično brašno': { nameEn: 'Whole Wheat Flour 🌾', categoryEn: 'Grains and Flours' },
  'speltin': { nameEn: 'Spelt Flour 🌾', categoryEn: 'Grains and Flours' },
  'heljdin': { nameEn: 'Buckwheat Flour 🌾', categoryEn: 'Grains and Flours' },
  'kukuruzn': { nameEn: 'Corn Flour 🌾', categoryEn: 'Grains and Flours' },
  'ražan': { nameEn: 'Rye Flour 🌾', categoryEn: 'Grains and Flours' },
  'lanen': { nameEn: 'Flaxseed Flour 🌾', categoryEn: 'Grains and Flours' },
  'bezglutensko brašno': { nameEn: 'White Gluten-Free Flour 🌾', categoryEn: 'Grains and Flours' },
  'heljdine kore': { nameEn: 'Buckwheat Filo Sheets 🥞', categoryEn: 'Grains and Flours' },
  'prezl': { nameEn: 'Whole Grain Breadcrumbs 🍞', categoryEn: 'Grains and Flours' },

  // Semenke, koštunjavo i mahunarke
  'pasulj': { nameEn: 'Beans 🫘', categoryEn: 'Seeds, Nuts and Legumes' },
  'sočiv': { nameEn: 'Lentils 🫘', categoryEn: 'Seeds, Nuts and Legumes' },
  'leblebij': { nameEn: 'Chickpeas 🫘', categoryEn: 'Seeds, Nuts and Legumes' },
  'šampinjon': { nameEn: 'Button Mushrooms 🍄', categoryEn: 'Seeds, Nuts and Legumes' },
  'badem': { nameEn: 'Almonds 🥜', categoryEn: 'Seeds, Nuts and Legumes' },
  'lešnik': { nameEn: 'Hazelnuts 🥜', categoryEn: 'Seeds, Nuts and Legumes' },
  'orah': { nameEn: 'Walnuts 🥜', categoryEn: 'Seeds, Nuts and Legumes' },
  'indijski orah': { nameEn: 'Cashews 🥜', categoryEn: 'Seeds, Nuts and Legumes' },
  'pistać': { nameEn: 'Pistachios 🥜', categoryEn: 'Seeds, Nuts and Legumes' },
  'lan': { nameEn: 'Flaxseed 🌾', categoryEn: 'Seeds, Nuts and Legumes' },
  'susam': { nameEn: 'Sesame Seeds 🌾', categoryEn: 'Seeds, Nuts and Legumes' },
  'chia': { nameEn: 'Chia Seeds 🌾', categoryEn: 'Seeds, Nuts and Legumes' },
  'golic': { nameEn: 'Pumpkin Seeds (Golica) 🌾', categoryEn: 'Seeds, Nuts and Legumes' },
  'suncokret': { nameEn: 'Sunflower Seeds 🌾', categoryEn: 'Seeds, Nuts and Legumes' },
  'kikiriki': { nameEn: 'Peanuts 🥜', categoryEn: 'Seeds, Nuts and Legumes' },

  // Ulja i namazi
  'maslinov': { nameEn: 'Olive Oil 🫒', categoryEn: 'Oils and Spreads' },
  'kokosov': { nameEn: 'Coconut Oil 🥥', categoryEn: 'Oils and Spreads' },
  'ghi': { nameEn: 'Ghee Butter 🧈', categoryEn: 'Oils and Spreads' },
  'kakao puter': { nameEn: 'Cocoa Butter 🍫', categoryEn: 'Oils and Spreads' },
  'senf': { nameEn: 'Mustard 🥣', categoryEn: 'Oils and Spreads' },
  'tahini': { nameEn: 'Tahini 🥣', categoryEn: 'Oils and Spreads' },

  // Začini i dodaci
  'kalijumova so': { nameEn: 'Potassium Salt 🧂', categoryEn: 'Spices and Condiments' },
  'himalajska so': { nameEn: 'Himalayan Salt 🧂', categoryEn: 'Spices and Condiments' },
  'morska so': { nameEn: 'Sea Salt 🧂', categoryEn: 'Spices and Condiments' },
  'biber': { nameEn: 'Black Pepper 🧂', categoryEn: 'Spices and Condiments' },
  'sušeno povrće': { nameEn: 'Dried Vegetable Seasoning 🌿', categoryEn: 'Spices and Condiments' },
  'lovor': { nameEn: 'Bay Leaf 🍃', categoryEn: 'Spices and Condiments' },
  'mirođij': { nameEn: 'Dill 🌿', categoryEn: 'Spices and Condiments' },
  'peršun': { nameEn: 'Parsley 🌿', categoryEn: 'Spices and Condiments' },
  'bosiljak': { nameEn: 'Basil 🌿', categoryEn: 'Spices and Condiments' },
  'majčina dušica': { nameEn: 'Thyme 🌿', categoryEn: 'Spices and Condiments' },
  'origan': { nameEn: 'Oregano 🌿', categoryEn: 'Spices and Condiments' },
  'ruzmarin': { nameEn: 'Rosemary 🌿', categoryEn: 'Spices and Condiments' },
  'majoran': { nameEn: 'Marjoram 🌿', categoryEn: 'Spices and Condiments' },
  'nan': { nameEn: 'Mint 🌿', categoryEn: 'Spices and Condiments' },
  'kari': { nameEn: 'Curry Powder 🍛', categoryEn: 'Spices and Condiments' },
  'muskatn': { nameEn: 'Nutmeg 🪵', categoryEn: 'Spices and Condiments' },
  'kim': { nameEn: 'Cumin 🌾', categoryEn: 'Spices and Condiments' },
  'tucana paprika': { nameEn: 'Sweet Crushed Pepper 🌶️', categoryEn: 'Spices and Condiments' },
  'šafran': { nameEn: 'Saffron 🪻', categoryEn: 'Spices and Condiments' },
  'agav': { nameEn: 'Agave Syrup / Sugar 🍯', categoryEn: 'Spices and Condiments' },
  'stevij': { nameEn: 'Stevia 🍯', categoryEn: 'Spices and Condiments' },
  'med': { nameEn: 'Honey 🍯', categoryEn: 'Spices and Condiments' },
  'cimet': { nameEn: 'Cinnamon 🍂', categoryEn: 'Spices and Condiments' },
  'kakao': { nameEn: 'Raw Organic Cocoa Powder 🍫', categoryEn: 'Spices and Condiments' },
  'rogač': { nameEn: 'Organic Ground Carob 🫛', categoryEn: 'Spices and Condiments' },
  'vanil': { nameEn: 'Vanilla Extract 🧪', categoryEn: 'Spices and Condiments' },
  'sirće': { nameEn: 'Apple Cider Vinegar 🍾', categoryEn: 'Spices and Condiments' },
  'prašak za pecivo': { nameEn: 'Baking Powder 🧁', categoryEn: 'Spices and Condiments' },
  'soda bikarbona': { nameEn: 'Baking Soda 🧪', categoryEn: 'Spices and Condiments' },
  'kvasac': { nameEn: 'Yeast 🍞', categoryEn: 'Spices and Condiments' },
  'želatin': { nameEn: 'Gelatin 🧪', categoryEn: 'Spices and Condiments' },
  'slačic': { nameEn: 'Mustard Seeds 🌾', categoryEn: 'Spices and Condiments' },
  'alge': { nameEn: 'Ground Seaweed 🌿', categoryEn: 'Spices and Condiments' },

  // Baza
  'voda': { nameEn: 'Water 💧', categoryEn: 'Base' },
  'bujon': { nameEn: 'Vegetable Broth 🍲', categoryEn: 'Base' }
};

export const getPresetStockDisplayName = (id: string, name: string, isEn: boolean) => {
  if (isEn && PRESET_TRANSLATIONS[id]) {
    return PRESET_TRANSLATIONS[id].nameEn;
  }
  return name;
};

export const getCategoryDisplayName = (category: string, isEn: boolean) => {
  if (!isEn) return category;
  const map: Record<string, string> = {
    'Povrće': 'Vegetables',
    'Voće': 'Fruit',
    'Meso i riba': 'Meat & Fish',
    'Mlečni proizvodi i jaja': 'Dairy & Eggs',
    'Žitarice i brašna': 'Grains & Flours',
    'Semenke, koštunjavo i mahunarke': 'Seeds, Nuts & Legumes',
    'Ulja i namazi': 'Oils & Spreads',
    'Začini i dodaci': 'Spices & Condiments',
    'Baza': 'Base'
  };
  return map[category] || category;
};

interface GeneratedRecipe {
  title: string;
  prepTime: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
  instructions: string[];
  difficulty: 'Lako' | 'Srednje' | 'Napredno';
  funFact: string;
  chefRemark: string;
}

const isTrivialIngredient = (ing: string): boolean => {
  const lower = ing.toLowerCase().trim();
  
  // Clean special characters
  const clean = lower.replace(/[,\-\(\)]/g, ' ');

  // Water
  if (
    clean.includes('voda') || 
    clean.includes('vode') || 
    clean.includes('vodu') ||
    clean.includes('vodi')
  ) {
    return true;
  }
  
  // Salt & pepper
  if (
    clean.includes('so ') || 
    clean.endsWith('so') || 
    clean.includes('soli') || 
    clean.includes('biber') || 
    clean.includes('himalajska so') || 
    clean.includes('morska so') || 
    clean.includes('kalijumova so')
  ) {
    return true;
  }

  // Basic herbs (origano, bosiljak, peršun) - default kitchen items
  if (
    clean.includes('origan') || 
    clean.includes('bosiljak') || 
    clean.includes('bosiljka') || 
    clean.includes('peršun') || 
    clean.includes('persun') || 
    clean.includes('peršuna') || 
    clean.includes('persuna')
  ) {
    return true;
  }

  return false;
};

const isIngredientAvailable = (recipeIng: string, selectedStocks: string[]): boolean => {
  if (isTrivialIngredient(recipeIng)) return true;
  const recipeIngLower = recipeIng.toLowerCase();

  return selectedStocks.some(stockItem => {
    const stockLower = stockItem.toLowerCase().trim();
    if (!stockLower) return false;

    // Check direct substring
    if (recipeIngLower.includes(stockLower)) return true;
    if (stockLower.includes(recipeIngLower)) return true;

    // Synonym stems check
    const synonymMatches: Record<string, string[]> = {
      // Povrće
      'šargarep': ['šargarep', 'mrkv', 'paškanat', 'paštrnak', 'celer'],
      'paškanat': ['paškanat', 'paštrnak', 'šargarep', 'mrkv'],
      'celer': ['celer'],
      'celer stablika': ['celer', 'stablika', 'stabljik'],
      'krompir': ['krompir'],
      'cvekl': ['cvekl'],
      'rotkvic': ['rotkvic'],
      'ren': ['ren'],
      'spanać': ['spana', 'blitv', 'zelj', 'bebi spanać'],
      'blitv': ['blitv', 'spana', 'zelj'],
      'zelj': ['zelj', 'spana', 'blitv'],
      'kupus': ['kupus', 'kelj', 'prokelj'],
      'kelj': ['kelj', 'kupus', 'prokelj'],
      'prokelj': ['prokelj', 'prokulic', 'kupus', 'kelj'],
      'zelena salata': ['salat', 'ajzberg', 'iceberg', 'lolo', 'rukola'],
      'ajzberg': ['ajzberg', 'iceberg', 'salat'],
      'lolo rosa': ['lolo', 'salat'],
      'rukol': ['rukol', 'salat'],
      'crni luk': ['crni luk', 'crnog luka', 'crvenog luka', 'crveni luk', 'praziluk', 'mladi luk'],
      'beli luk': ['beli luk', 'belog luka', 'češnj'],
      'praziluk': ['praziluk', 'crni luk', 'mladi luk'],
      'mladi luk': ['mladi luk', 'crni luk', 'praziluk'],
      'tikvic': ['tikvic'],
      'paprik': ['paprik', 'babur', 'tucan'],
      'karfiol': ['karfiol', 'brokoli'],
      'brokoli': ['brokoli', 'karfiol'],
      'patlidžan': ['patlidžan', 'plavi patlidžan'],
      'paradajz': ['paradajz', 'pelat', 'čeri', 'ceri', 'pasirani', 'sok od paradajza'],
      'boranij': ['boranij'],
      'grašak': ['grašak', 'grasak'],
      'krastavac': ['krastavac', 'krastavc'],

      // Voće
      'jabuk': ['jabuk'],
      'banan': ['banan'],
      'kivi': ['kivi'],
      'pomorandž': ['pomorandž', 'narandž', 'narandz', 'pomorandz'],
      'limun': ['limun', 'limet', 'citrus'],
      'limet': ['limet', 'limun'],
      'ananas': ['ananas'],
      'nar': ['nar'],
      'breskv': ['breskv', 'kajsij', 'nektarin'],
      'kajsij': ['kajsij', 'breskv', 'nektarin'],
      'nektarin': ['nektarin', 'breskv', 'kajsij'],
      'jagod': ['jagod', 'malin', 'borovnic', 'kupin', 'šumsk'],
      'malin': ['malin', 'jagod', 'borovnic', 'kupin', 'šumsk'],
      'borovnic': ['borovnic', 'jagod', 'malin', 'kupin', 'šumsk'],
      'kupin': ['kupin', 'jagod', 'malin', 'borovnic', 'šumsk'],
      'višnj': ['višnj', 'visnj', 'trešnj', 'tresnj'],
      'grožđ': ['grožđ', 'grozd', 'suvo grožđe', 'suvo grozde'],
      'suve šljive': ['šljiv', 'sljiv', 'suve šljive'],
      'suvo grožđe': ['grožđ', 'grozd', 'suvo grožđe', 'suvo grozde', 'suvo grozđe'],
      'suve smokve': ['smokv', 'suve smokve'],
      'urm': ['urm', 'datulj'],

      // Meso i riba
      'pileć': ['pile', 'piletin', 'batak', 'karabatak', 'ćure', 'cure'],
      'ćureć': ['ćure', 'cure', 'ćuretina', 'curetina', 'pile', 'piletin'],
      'pileća prsa': ['prsa', 'šunk', 'sunk', 'naresci'],
      'juneć': ['june', 'gove', 'mleven', 'biftek'],
      'teleć': ['tele', 'june', 'gove', 'mleven'],
      'biftek': ['biftek', 'june', 'gove', 'tele'],
      'konjsk': ['konjsk'],
      'pršut': ['pršut', 'prsut', 'suhomesnato'],
      'šunk': ['šunk', 'sunk', 'praška', 'prsa'],
      'oslić': ['oslić', 'oslic', 'riba', 'filet', 'pastrmk', 'brancin', 'orada'],
      'pastrmk': ['pastrmk', 'riba', 'filet', 'oslić', 'brancin', 'orada'],
      'brancin': ['brancin', 'riba', 'filet', 'pastrmk', 'orada'],
      'orada': ['orada', 'riba', 'filet', 'pastrmk', 'brancin'],
      'sardin': ['sardin', 'konzerv', 'riba'],
      'tunj': ['tunj', 'konzerv', 'riba'],

      // Mlečni proizvodi i jaja
      'ella sir': ['ella', 'sir', 'skut', 'nemasni sir'],
      'mladi sir': ['mladi sir', 'skut', 'sir', 'feta', 'izmrvljeni mladi sir'],
      'president': ['president', 'sir', 'somborsk'],
      'kačkavalj': ['kačkavalj', 'kackavalj', 'rendani', 'sir', 'mocarel', 'mozzarel'],
      'jogurt': ['jogurt', 'kiselo mleko', 'kefir', 'pavlaka'],
      'mleko': ['mleko', 'mlijeko', 'biljno mleko', 'bademovo mleko'],
      'kiselo mleko': ['kiselo mleko', 'jogurt', 'kefir'],
      'jaj': ['jaj', 'belanc', 'žumanc'],
      'belanc': ['belanc', 'jaj'],
      'bademovo mleko': ['bademovo mleko', 'biljno mleko', 'mleko', 'mlijeko'],

      // Žitarice i brašna
      'pirinač': ['pirinač', 'pirinac', 'riža', 'riza'],
      'proso': ['proso', 'prosa'],
      'kinoa': ['kinoa', 'quinoa'],
      'heljda u zrnu': ['heljd'],
      'palent': ['palent', 'griz', 'kukuruzni griz'],
      'speltin griz': ['speltin griz', 'speltin', 'griz'],
      'ovsen': ['ovsen', 'zoben', 'pahuljic'],
      'integralna testenina': ['testen', 'tjesten', 'makaron', 'rezanc', 'pasta'],
      'bezglutenska testenina': ['testen', 'tjesten', 'makaron', 'bezglutens', 'pasta'],
      'integralno pšenično brašno': ['brašn', 'brasn', 'pšenič', 'psenic'],
      'speltin': ['speltin', 'spelt', 'brašn', 'brasn'],
      'heljdin': ['heljdin', 'heljd', 'brašn', 'brasn'],
      'kukuruzn': ['kukuruzn', 'brašn', 'brasn', 'palent'],
      'ražan': ['ražan', 'razan', 'brašn', 'brasn'],
      'lanen': ['lanen', 'lan', 'brašn', 'brasn'],
      'bezglutensko brašno': ['brašn', 'brasn', 'bezglutens', 'pirinčan', 'kukuruzn'],
      'heljdine kore': ['kore', 'heljdin'],
      'prezl': ['prezl', 'hleb', 'hljeb'],

      // Semenke, koštunjavo i mahunarke
      'pasulj': ['pasulj', 'grah'],
      'sočiv': ['sočiv', 'sociv', 'leblebij'],
      'leblebij': ['leblebij', 'slanutak', 'naut'],
      'šampinjon': ['šampinjon', 'sampinjon', 'pečurk', 'pecurk', 'gljiv'],
      'badem': ['badem', 'bademovo'],
      'lešnik': ['lešnik', 'lesnik'],
      'orah': ['orah', 'orasa'],
      'indijski orah': ['indijski orah', 'indijskog'],
      'pistać': ['pistać', 'pistac'],
      'lan': ['lan', 'lanen'],
      'susam': ['susam', 'tahini'],
      'chia': ['chia', 'čia', 'cia'],
      'golic': ['golic', 'bundev', 'seme golice'],
      'suncokret': ['suncokret'],
      'kikiriki': ['kikiriki'],

      // Ulja i namazi
      'maslinov': ['maslinov', 'ulje'],
      'kokosov': ['kokosov', 'ulje'],
      'ghi': ['ghi', 'puter', 'maslac'],
      'kakao puter': ['kakao puter', 'kakao maslac'],
      'senf': ['senf', 'slačic', 'slacic'],
      'tahini': ['tahini', 'susam'],

      // Začini i dodaci
      'kalijumova so': ['so', 'soli', 'kalijum'],
      'himalajska so': ['so', 'soli', 'himalajsk'],
      'morska so': ['so', 'soli', 'morsk'],
      'biber': ['biber'],
      'sušeno povrće': ['začin', 'zacin', 'sušeno povrće', 'suseno povrce'],
      'lovor': ['lovor'],
      'mirođij': ['mirođij', 'mirodj'],
      'peršun': ['peršun', 'persun'],
      'bosiljak': ['bosiljak'],
      'majčina dušica': ['majčina dušica', 'majcine dusice', 'timijan'],
      'origan': ['origan'],
      'ruzmarin': ['ruzmarin'],
      'majoran': ['majoran'],
      'nan': ['nan', 'ment'],
      'kari': ['kari', 'curry'],
      'muskatn': ['muskatn', 'oraščić'],
      'kim': ['kim'],
      'tucana paprika': ['paprik', 'tucan'],
      'šafran': ['šafran', 'safran'],
      'agav': ['agav', 'sirup', 'zaslađivač'],
      'stevij': ['stevij', 'zaslađivač'],
      'med': ['med'],
      'cimet': ['cimet'],
      'kakao': ['kakao', 'čokolad', 'cokolad'],
      'rogač': ['rogač', 'rogac'],
      'vanil': ['vanil', 'ekstrakt'],
      'sirće': ['sirće', 'sirce', 'kiselina'],
      'prašak za pecivo': ['prašak', 'prasak', 'peciv'],
      'soda bikarbona': ['soda'],
      'kvasac': ['kvasac'],
      'želatin': ['želatin', 'zelatin'],
      'slačic': ['slačic', 'slacic', 'senf'],
      'alge': ['alge', 'spirulin', 'hlorol'],
      'voda': ['vod'],
      'bujon': ['bujon', 'supa']
    };

    for (const [key, stems] of Object.entries(synonymMatches)) {
      if (stockLower === key || stockLower.includes(key) || key.includes(stockLower)) {
        if (stems.some(stem => recipeIngLower.includes(stem))) {
          return true;
        }
      }
    }

    if (stockLower.length >= 3) {
      const cleanStock = stockLower.replace(/[().,]/g, '');
      if (recipeIngLower.includes(cleanStock)) return true;
    }

    return false;
  });
};

interface RecipeAnalysisCardProps {
  key?: string;
  recipe: Recipe;
  percent: number;
  missing: string[];
  totalCount: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onAddAll?: () => void;
  onAddMissing?: () => void;
  selectedStocks: string[];
  language?: 'sr' | 'en';
}

function RecipeAnalysisCard({
  recipe,
  percent,
  missing,
  totalCount,
  isExpanded,
  onToggleExpand,
  onAddAll,
  onAddMissing,
  selectedStocks,
  language = 'sr'
}: RecipeAnalysisCardProps) {
  const isEn = language === 'en';
  return (
    <div className="bg-white border border-stone-100 rounded-2xl shadow-xs overflow-hidden hover:border-stone-200/80 transition duration-200">
      <div className="p-4 sm:p-5 flex justify-between items-start gap-4 flex-col sm:flex-row">
        {/* Recipe info */}
        <div className="space-y-1.5 flex-grow">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[9px] font-bold text-theme-primary bg-theme-accent-light px-2 py-0.5 rounded-full uppercase tracking-wider">
              {recipe.category === 'moji-recepti' ? (isEn ? 'My Recipes 📝' : 'Moji Recepti 📝') : (isEn ? getCategoryDisplayName(recipe.category, true) : recipe.category)}
            </span>
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
              percent === 100 
                ? 'bg-theme-accent-light text-theme-primary border border-theme-accent-border/30' 
                : percent >= 60 
                  ? 'bg-amber-50 text-amber-800' 
                  : 'bg-stone-50 text-stone-600'
            }`}>
              {percent === 100 ? (isEn ? 'Ready immediately 🍳' : 'Spremno odmah 🍳') : (isEn ? `Match: ${percent}%` : `Poklapanje: ${percent}%`)}
            </span>
          </div>
          <h4 className="font-display font-extrabold text-sm text-stone-900 leading-snug">
            {isEn && recipe.titleEn ? recipe.titleEn : recipe.title}
          </h4>
          <div className="flex gap-3 text-[11px] text-stone-500 font-medium font-mono">
            <span>⏰ {recipe.prepTime} min</span>
            <span>🔥 {recipe.calories} kcal</span>
            <span>⭐ {isEn ? (recipe.difficulty === 'Lako' ? 'Easy' : recipe.difficulty === 'Srednje' ? 'Medium' : 'Advanced') : recipe.difficulty}</span>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex sm:flex-col items-start sm:items-end gap-2 w-full sm:w-auto shrink-0 justify-between sm:justify-start border-t sm:border-t-0 pt-3 sm:pt-0 border-stone-100">
          <button
            onClick={onToggleExpand}
            className="text-xs font-semibold text-theme-primary bg-theme-accent-light/40 hover:bg-theme-accent-light/80 py-1.5 px-3 rounded-xl transition flex items-center gap-1"
          >
            {isExpanded ? (isEn ? 'Hide' : 'Sakrij') : (isEn ? 'View recipe' : 'Vidi recept')}
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          
          {percent < 100 && onAddMissing && (
            <button
              onClick={onAddMissing}
              className="text-[10px] font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200/30 py-1.5 px-2.5 rounded-xl transition flex items-center gap-1"
            >
              {isEn ? `To shopping list (${missing.length} missing) 🛒` : `U šoping listu (${missing.length} fali) 🛒`}
            </button>
          )}

          {percent === 100 && onAddAll && (
            <button
              onClick={onAddAll}
              className="text-[10px] font-bold text-theme-primary bg-theme-accent-light hover:bg-theme-accent border border-theme-accent-border/30 py-1.5 px-2.5 rounded-xl transition flex items-center gap-1"
            >
              {isEn ? 'To shopping list (All) 🛒' : 'U šoping listu (Sve) 🛒'}
            </button>
          )}
        </div>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="border-t border-stone-100 bg-stone-50/40 p-5 space-y-4 animate-slide-down">
          {/* Ingredients list */}
          <div className="space-y-2">
            <h5 className="text-[10px] font-extrabold text-stone-400 uppercase tracking-wider">
              {isEn ? 'Required ingredients:' : 'Potrebni sastojci:'}
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {recipe.ingredients.map((ing, idx) => {
                const matched = isIngredientAvailable(ing, selectedStocks);
                const isTrivial = isTrivialIngredient(ing);
                const displayedIng = isEn && recipe.ingredientsEn && recipe.ingredientsEn[idx] ? recipe.ingredientsEn[idx] : ing;
                return (
                  <div key={idx} className="flex gap-2.5 items-start text-xs text-stone-700">
                    {matched || isTrivial ? (
                      <span className="text-theme-primary shrink-0 font-bold">✓</span>
                    ) : (
                      <span className="text-amber-500 shrink-0 font-bold font-mono">○</span>
                    )}
                    <span className={matched || isTrivial ? 'text-stone-400 line-through' : 'font-medium'}>
                      {displayedIng} {isTrivial && <span className="text-[10px] text-stone-400 italic">({isEn ? 'pantry staple' : 'u kuhinji'})</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cooking Instructions */}
          <div className="space-y-2">
            <h5 className="text-[10px] font-extrabold text-stone-400 uppercase tracking-wider">
              {isEn ? 'Preparation steps:' : 'Koraci pripreme:'}
            </h5>
            <ol className="space-y-2.5 text-xs text-stone-600 leading-relaxed">
              {recipe.instructions.map((step, idx) => {
                const displayedStep = isEn && recipe.instructionsEn && recipe.instructionsEn[idx] ? recipe.instructionsEn[idx] : step;
                return (
                  <li key={idx} className="flex gap-2.5">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-theme-accent-light text-theme-primary text-[10px] font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="flex-grow">{displayedStep}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          {((isEn && recipe.funFactEn) || recipe.funFact) && (
            <div className="bg-amber-50/50 border border-amber-200/20 p-3.5 rounded-xl text-xs text-amber-800 leading-relaxed">
              <strong>{isEn ? '💡 Fun Fact:' : '💡 Zanimljivost:'}</strong> {isEn && recipe.funFactEn ? recipe.funFactEn : recipe.funFact}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface FridgeDetectiveProps {
  onAddToShoppingList: (ingredients: string[], recipeTitle?: string, category?: string) => void;
  language?: 'sr' | 'en';
}

export default function FridgeDetective({ onAddToShoppingList, language = 'sr' }: FridgeDetectiveProps) {
  // Unified stocks state containing simple IDs/Names (combining presets and custom ones)
  const [selectedStocks, setSelectedStocks] = useState<string[]>(() => {
    const saved = localStorage.getItem('zdrava_ishrana_stocks_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    // Fallback to initial defaults
    return ['jaj', 'pileć', 'jogurt', 'ovsen', 'banan', 'med'];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState<GeneratedRecipe | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [expandedRecipeId, setExpandedRecipeId] = useState<string | null>(null);
  const [analysisFilter, setAnalysisFilter] = useState<'ready' | 'almost' | 'all'>('ready');

  const saveSelectedStocks = (newStocks: string[]) => {
    setSelectedStocks(newStocks);
    localStorage.setItem('zdrava_ishrana_stocks_v2', JSON.stringify(newStocks));
  };

  const togglePresetStock = (id: string) => {
    const next = selectedStocks.includes(id)
      ? selectedStocks.filter(item => item !== id)
      : [...selectedStocks, id];
    saveSelectedStocks(next);
  };

  const handleAddCustom = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    
    if (!selectedStocks.some(item => item.toLowerCase() === clean.toLowerCase())) {
      saveSelectedStocks([...selectedStocks, clean]);
    }
    setSearchQuery('');
  };

  const removeStock = (itemToRemove: string) => {
    saveSelectedStocks(selectedStocks.filter(item => item !== itemToRemove));
  };

  const clearAllStocks = () => {
    saveSelectedStocks([]);
    setGeneratedRecipe(null);
    setErrorMsg('');
  };

  // AI custom recipe generation from stocks
  const handleSearchAI = async () => {
    if (selectedStocks.length === 0) {
      setErrorMsg('Molimo obeležite bar jedan sastojak na zalihama pre pokretanja AI-ja!');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setGeneratedRecipe(null);

    try {
      const response = await fetch('/api/fridge-detective', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients: selectedStocks, language, provider: getSelectedAIProvider() }),
      });

      if (!response.ok) {
        throw new Error(language === 'en' ? 'Server failed to generate a recipe.' : 'Server nije uspeo da smisli recept.');
      }

      if (response.headers.get('X-AI-Provider') === 'fallback') {
        notifyAIProvidersRefresh();
      }

      const data = (await response.json()) as GeneratedRecipe;
      setGeneratedRecipe(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(language === 'en' ? 'Culinary AI got confused. Please try again or add more ingredients.' : 'Kulinarski AI se zbunio. Pokušajte ponovo ili dodajte više sastojaka.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddRecipeIngredients = () => {
    if (!generatedRecipe) return;
    onAddToShoppingList(generatedRecipe.ingredients, generatedRecipe.title, 'obrok');
    showToast(language === 'en' ? 'Ingredients added to shopping list! 🛒' : 'Sastojci su dodati u šoping listu! 🛒');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleAddMissingToShopping = (missingIngs: string[], recipeTitle: string, category: string) => {
    onAddToShoppingList(missingIngs, recipeTitle, category);
    showToast(language === 'en' ? `Missing items for "${recipeTitle}" added to list! 🛒` : `Fali sastojci za "${recipeTitle}" dodati u listu! 🛒`);
  };

  const handleAddAllToShopping = (allIngs: string[], recipeTitle: string, category: string) => {
    onAddToShoppingList(allIngs, recipeTitle, category);
    showToast(language === 'en' ? `All ingredients for "${recipeTitle}" added to list! 🛒` : `Svi sastojci za "${recipeTitle}" dodati u listu! 🛒`);
  };

  // Filter the presets to match search query
  const filteredPresets = PRESET_STOCKS.filter(preset => {
    const isEn = language === 'en';
    const presetNameTranslated = getPresetStockDisplayName(preset.id, preset.name, isEn);
    return presetNameTranslated.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      preset.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Group presets by categories to present beautifully
  const categoriesMap: Record<string, typeof PRESET_STOCKS> = {};
  filteredPresets.forEach(preset => {
    if (!categoriesMap[preset.category]) {
      categoriesMap[preset.category] = [];
    }
    categoriesMap[preset.category].push(preset);
  });

  // Calculate matching recipes dynamically
  const analyzedRecipes = BASE_RECIPES.map(recipe => {
    const nonTrivialIngredients = recipe.ingredients.filter(ing => !isTrivialIngredient(ing));
    const matched = nonTrivialIngredients.filter(ing => isIngredientAvailable(ing, selectedStocks));
    const missing = nonTrivialIngredients.filter(ing => !isIngredientAvailable(ing, selectedStocks));
    
    const totalCount = nonTrivialIngredients.length;
    const matchedCount = matched.length;
    const percent = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 100;
    
    return {
      recipe,
      totalCount,
      matchedCount,
      percent,
      missing
    };
  });

  const sortedRecipes = [...analyzedRecipes].sort((a, b) => b.percent - a.percent);

  const fullyReady = sortedRecipes.filter(item => item.percent === 100);
  const almostReady = sortedRecipes.filter(item => item.percent < 100 && item.missing.length <= 2);
  const others = sortedRecipes.filter(item => item.percent < 100 && item.missing.length > 2);

  const isEn = language === 'en';

  return (
    <div className="space-y-6" id="reverse-calculator-view">
      
      {/* Page Header */}
      <div className="bg-theme-primary text-theme-accent p-6 md:p-8 rounded-[2rem] shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 relative z-10">
          <div className="max-w-3xl space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-wider bg-white/20 text-theme-accent py-1 px-3 rounded-full backdrop-blur-md flex items-center gap-1.5 w-fit">
              <Calculator className="w-3 h-3" /> {isEn ? 'Reverse Nutrition Calculator' : 'Reverzni kalkulator ishrane'}
            </span>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl">
              {isEn ? 'Calculate Meals from What You Have at Home 🧮' : 'Izračunajte obroke iz onoga što imate kod kuće 🧮'}
            </h2>
            <p className="text-theme-accent/85 text-xs md:text-sm leading-relaxed">
              {isEn 
                ? 'Select all the ingredients you have in your kitchen pantry. The reverse calculator will instantly search the recipe database and show you what you can cook right away, or what you can make by buying just a few extra items!'
                : 'Izaberite sve namirnice koje imate na zalihama u kuhinji. Reverzni kalkulator će odmah pretražiti bazu recepata i pokazati šta možete spremiti odmah, a šta uz kupovinu samo par sitnica!'}
            </p>
          </div>
          <div className="shrink-0">
            <AIProviderSelector language={language} variant="dark" />
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Single Unified stocks Selector (Pantry & Fridge merged!) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white border border-stone-100 rounded-2xl p-5 md:p-6 shadow-xs space-y-4">
            
            {/* Question Section Header */}
            <div className="flex justify-between items-start gap-2 border-b border-stone-100 pb-3">
              <div>
                <span className="text-[9px] font-bold text-theme-primary bg-theme-accent-light px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {isEn ? 'Your Stock 🎒' : 'Vaše zalihe 🎒'}
                </span>
                <h3 className="font-display font-extrabold text-stone-900 text-sm mt-1 flex items-center gap-1.5">
                  {isEn ? 'What is in your kitchen?' : 'Šta imate na zalihama?'}
                </h3>
              </div>
              {selectedStocks.length > 0 && (
                <button
                  onClick={clearAllStocks}
                  className="text-[10px] text-stone-400 hover:text-red-500 font-bold transition"
                >
                  {isEn ? 'Clear all ✕' : 'Isprazni sve ✕'}
                </button>
              )}
            </div>

            {/* Info o podrazumevanim sastojcima */}
            <div className="bg-amber-50/50 border border-amber-200/50 rounded-xl p-3 text-[11px] text-amber-800 leading-relaxed flex items-start gap-2">
              <span className="text-sm shrink-0 mt-0.5">💡</span>
              <p>
                <strong>{isEn ? 'Default ingredients' : 'Podrazumevane namirnice'}</strong>{' '}
                {isEn 
                  ? '(water, salt, pepper, oregano, basil, parsley) are marked as always available and do not need to be checked manually!'
                  : '(voda, so, biber, origano, bosiljak, peršun) su označene kao uvek dostupne i nije potrebno da ih ručno štiklirate!'}
              </p>
            </div>

            {/* Live Search Inputs */}
            <div className="space-y-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={isEn ? "Search ingredient list or add your own..." : "Pretraži listu sastojaka ili dodaj svoj..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200/85 rounded-xl pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-theme-primary focus:ring-1 focus:ring-theme-primary/10 font-medium"
                />
              </div>

              {/* Quick Add Custom Button (when user typed something that can be added) */}
              {searchQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => handleAddCustom(searchQuery)}
                  className="w-full bg-theme-accent-light hover:bg-theme-accent text-theme-primary border border-theme-accent-border/30 font-bold text-[11px] py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 transition duration-150 animate-fade-in"
                >
                  <Plus className="w-3.5 h-3.5" /> {isEn ? 'Add ' : 'Dodaj '} "<strong>{searchQuery}</strong>" {isEn ? 'to stock' : 'na zalihe'}
                </button>
              )}
            </div>

            {/* Scrollable preset checklist grouped by category */}
            <div className="border border-stone-100 rounded-xl max-h-[350px] overflow-y-auto bg-stone-50/30 p-2.5 space-y-3.5">
              {Object.entries(categoriesMap).map(([categoryName, presets]) => (
                <div key={categoryName} className="space-y-1.5">
                  <h4 className="text-[9px] font-extrabold text-stone-400 uppercase tracking-wider px-1">
                    {getCategoryDisplayName(categoryName, isEn)}
                  </h4>
                  <div className="grid grid-cols-1 gap-1">
                    {presets.map(preset => {
                      const isSelected = selectedStocks.includes(preset.id);
                      return (
                        <button
                          key={preset.id}
                          onClick={() => togglePresetStock(preset.id)}
                          className={`w-full text-left p-2 rounded-lg border text-[11px] font-semibold flex items-center justify-between transition-all ${
                            isSelected 
                              ? 'bg-theme-accent-light/50 border-theme-primary/20 text-stone-900 shadow-2xs' 
                              : 'bg-white border-stone-100 text-stone-600 hover:border-stone-200'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${
                              isSelected ? 'bg-theme-primary border-theme-primary text-white' : 'border-stone-300 bg-white'
                            }`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </span>
                            {getPresetStockDisplayName(preset.id, preset.name, isEn)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {filteredPresets.length === 0 && (
                <div className="py-6 text-center text-stone-400 text-xs">
                  {isEn ? 'No ingredients found.' : 'Nema pronađenih gotovih sastojaka.'} <br />
                  <span className="text-[10px] text-stone-400 mt-1 block">
                    {isEn ? 'You can type the name above and click add!' : 'Možete upisati naziv gore i kliknuti na dugme za dodavanje!'}
                  </span>
                </div>
              )}
            </div>

            {/* Display active/selected basket (combines presets + custom stocks!) */}
            {selectedStocks.length > 0 && (
              <div className="p-3 bg-theme-accent-light/30 rounded-xl border border-theme-accent-border/50 space-y-2 animate-fade-in">
                <div className="text-[9px] font-bold text-theme-primary uppercase tracking-wider flex justify-between">
                  <span>{isEn ? `Active Stock (${selectedStocks.length}):` : `Aktivne zalihe (${selectedStocks.length}):`}</span>
                </div>
                <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto pr-1">
                  {selectedStocks.map((item) => {
                    // Try to find if there is a preset stock label, otherwise display raw name
                    const presetMatch = PRESET_STOCKS.find(p => p.id === item);
                    const displayName = presetMatch ? getPresetStockDisplayName(presetMatch.id, presetMatch.name, isEn) : `📝 ${item}`;
                    return (
                      <span 
                        key={item} 
                        className="bg-white border border-stone-200 px-2 py-0.5 rounded-md text-[10px] font-semibold text-stone-700 flex items-center gap-1 shrink-0"
                      >
                        {displayName}
                        <button 
                          onClick={() => removeStock(item)} 
                          className="text-stone-400 hover:text-red-500 font-bold ml-0.5"
                        >
                          ✕
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* AI Recipe Generator Prompt Button */}
          <div className="bg-gradient-to-br from-theme-primary/10 to-theme-accent-light/60 border border-theme-primary/10 rounded-2xl p-4 space-y-3">
            <div className="flex gap-2.5">
              <Sparkles className="w-5 h-5 text-theme-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-theme-primary font-display">
                  {isEn ? 'Create a completely unique AI Recipe' : 'Sastavite potpuno unikatan AI Recept'}
                </h4>
                <p className="text-stone-600 text-[11px] leading-relaxed mt-0.5">
                  {isEn 
                    ? 'Our smart AI assistant can create a completely creative recipe using only the ingredients you marked above!'
                    : 'Naš pametni AI asistent može napraviti potpuno kreativan recept koristeći isključivo namirnice koje ste obeležili gore!'}
                </p>
              </div>
            </div>
            <button
              onClick={handleSearchAI}
              disabled={loading || selectedStocks.length === 0}
              className={`w-full font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-2xs transition ${
                selectedStocks.length === 0
                  ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                  : 'bg-theme-primary hover:bg-theme-primary-hover text-white'
              }`}
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  {isEn ? 'Creating...' : 'Smišljamo...'}
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  {isEn ? 'Create AI Recipe from this stock ✨' : 'Sastavi AI Recept od ovih zaliha ✨'}
                </>
              )}
            </button>
          </div>

          {/* Error Output */}
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-900 p-4 rounded-xl flex items-start gap-2.5 animate-fade-in">
              <span className="text-lg">⚠️</span>
              <div className="text-left">
                <h4 className="font-bold text-[11px] uppercase">{isEn ? 'An error occurred' : 'Došlo je do greške'}</h4>
                <p className="text-xs text-red-700 mt-0.5">{errorMsg}</p>
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Real-time Grouped Recipe Calculations */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Tab Filter Pills */}
          <div className="bg-white border border-stone-100 p-1.5 rounded-xl flex gap-1 shadow-2xs">
            {[
              { id: 'ready', label: isEn ? 'Ready now 🍳' : 'Može odmah 🍳', count: fullyReady.length },
              { id: 'almost', label: isEn ? 'Missing 1-2 items 🛒' : 'Fali 1-2 sastojka 🛒', count: almostReady.length },
              { id: 'all', label: isEn ? 'Other suggestions 🍽️' : 'Ostali predlozi 🍽️', count: others.length }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => {
                  setAnalysisFilter(filter.id as any);
                  setExpandedRecipeId(null);
                }}
                className={`flex-1 py-2 px-1.5 rounded-lg text-center text-[11px] sm:text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  analysisFilter === filter.id
                    ? 'bg-theme-primary text-theme-accent shadow-xs'
                    : 'text-stone-500 hover:text-stone-950 hover:bg-stone-50'
                }`}
              >
                <span>{filter.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                  analysisFilter === filter.id ? 'bg-theme-accent text-theme-primary' : 'bg-stone-100 text-stone-600'
                }`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* Matches List */}
          <div className="space-y-3">
            {analysisFilter === 'ready' && (
              <div className="space-y-3">
                {fullyReady.length > 0 ? (
                  fullyReady.map(({ recipe, totalCount, missing }) => (
                    <RecipeAnalysisCard
                      key={recipe.id}
                      recipe={recipe}
                      percent={100}
                      missing={missing}
                      totalCount={totalCount}
                      isExpanded={expandedRecipeId === recipe.id}
                      onToggleExpand={() => setExpandedRecipeId(expandedRecipeId === recipe.id ? null : recipe.id)}
                      onAddAll={() => handleAddAllToShopping(recipe.ingredients, recipe.title, recipe.category)}
                      selectedStocks={selectedStocks}
                      language={language}
                    />
                  ))
                ) : (
                  <div className="bg-white border border-stone-100 rounded-2xl p-10 text-center space-y-3">
                    <div className="text-4xl">🥘</div>
                    <h5 className="font-bold text-stone-900 text-sm">{isEn ? 'No fully ready meals' : 'Nema potpuno spremnih obroka'}</h5>
                    <p className="text-stone-500 text-xs max-w-sm mx-auto leading-relaxed">
                      {isEn 
                        ? 'Select the ingredients you have at home on the left (e.g. Eggs, Oats, Greek yogurt, Honey) to see recipes you can make right away without shopping!'
                        : 'Izaberite namirnice koje imate kod kuće na zalihama sa leve strane (npr. Jaja, Ovsene pahuljice, Grčki jogurt, Med) da se pojave recepti koje možete spremiti odmah bez kupovine!'}
                    </p>
                  </div>
                )}
              </div>
            )}

            {analysisFilter === 'almost' && (
              <div className="space-y-3">
                {almostReady.length > 0 ? (
                  almostReady.map(({ recipe, percent, missing, totalCount }) => (
                    <RecipeAnalysisCard
                      key={recipe.id}
                      recipe={recipe}
                      percent={percent}
                      missing={missing}
                      totalCount={totalCount}
                      isExpanded={expandedRecipeId === recipe.id}
                      onToggleExpand={() => setExpandedRecipeId(expandedRecipeId === recipe.id ? null : recipe.id)}
                      onAddMissing={() => handleAddMissingToShopping(missing, recipe.title, recipe.category)}
                      selectedStocks={selectedStocks}
                      language={language}
                    />
                  ))
                ) : (
                  <div className="bg-white border border-stone-100 rounded-2xl p-10 text-center space-y-3">
                    <div className="text-4xl">🛒</div>
                    <h5 className="font-bold text-stone-900 text-sm">{isEn ? 'No meals missing only 1-2 ingredients' : 'Nema obroka kojima fali samo 1-2 sastojka'}</h5>
                    <p className="text-stone-500 text-xs max-w-sm mx-auto leading-relaxed">
                      {isEn 
                        ? 'Select more stocks on the left to discover great meal ideas right at your fingertips!'
                        : 'Označite više zaliha koje imate u kuhinji da biste otkrili odlične predloge obroka koji su vam nadohvat ruke!'}
                    </p>
                  </div>
                )}
              </div>
            )}

            {analysisFilter === 'all' && (
              <div className="space-y-3">
                {others.length > 0 ? (
                  others.map(({ recipe, percent, missing, totalCount }) => (
                    <RecipeAnalysisCard
                      key={recipe.id}
                      recipe={recipe}
                      percent={percent}
                      missing={missing}
                      totalCount={totalCount}
                      isExpanded={expandedRecipeId === recipe.id}
                      onToggleExpand={() => setExpandedRecipeId(expandedRecipeId === recipe.id ? null : recipe.id)}
                      onAddMissing={() => handleAddMissingToShopping(missing, recipe.title, recipe.category)}
                      selectedStocks={selectedStocks}
                      language={language}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-stone-400 text-xs bg-white rounded-2xl border border-stone-50">
                    {isEn ? 'All recipes are already in the ready or almost-ready lists!' : 'Svi recepti su već u listama spremnih ili skoro spremnih!'}
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* AI Generated Recipe Overlay Modal */}
      {generatedRecipe && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-stone-100 animate-slide-up">
            {/* Header */}
            <div className="bg-theme-primary p-5 md:p-6 text-theme-accent relative flex-shrink-0">
              <button 
                onClick={() => setGeneratedRecipe(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-1.5 transition"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="text-[9px] font-extrabold uppercase bg-white/20 px-2 py-0.5 rounded-full">
                {isEn ? 'Culinary AI Suggestion 🕵️‍♂️✨' : 'Predlog kulinarskog AI-ja 🕵️‍♂️✨'}
              </span>
              <h3 className="font-display font-extrabold text-xl md:text-2xl mt-2 pr-8">{generatedRecipe.title}</h3>
              <div className="flex gap-4 mt-4 text-[11px] text-theme-accent/90 font-mono">
                <span>⏰ {generatedRecipe.prepTime} min</span>
                <span>🔥 {generatedRecipe.calories} kcal</span>
                <span>⭐ {isEn ? (generatedRecipe.difficulty === 'Lako' ? 'Easy' : generatedRecipe.difficulty === 'Srednje' ? 'Medium' : 'Advanced') : generatedRecipe.difficulty}</span>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-5 md:p-6 space-y-5 overflow-y-auto flex-grow">
              {/* Macros */}
              <div className="grid grid-cols-4 gap-2 text-center bg-stone-50 p-3 rounded-xl border border-stone-100 font-mono">
                <div>
                  <div className="text-[8px] text-stone-500 uppercase font-bold font-sans">{isEn ? 'Calories' : 'Kalorije'}</div>
                  <div className="text-xs font-bold text-amber-600">{generatedRecipe.calories} kcal</div>
                </div>
                <div>
                  <div className="text-[8px] text-stone-500 uppercase font-bold font-sans">{isEn ? 'Protein' : 'Proteini'}</div>
                  <div className="text-xs font-bold text-stone-800">{generatedRecipe.protein}g</div>
                </div>
                <div>
                  <div className="text-[8px] text-stone-500 uppercase font-bold font-sans">{isEn ? 'Carbs' : 'Ugljeni H.'}</div>
                  <div className="text-xs font-bold text-stone-800">{generatedRecipe.carbs}g</div>
                </div>
                <div>
                  <div className="text-[8px] text-stone-500 uppercase font-bold font-sans">{isEn ? 'Fat' : 'Masti'}</div>
                  <div className="text-xs font-bold text-stone-800">{generatedRecipe.fat}g</div>
                </div>
              </div>

              {/* Sastojci i Koraci */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <h4 className="font-bold text-stone-900 text-xs border-b border-stone-100 pb-1">
                    {isEn ? '🥗 Required Ingredients' : '🥗 Potrebni Sastojci'}
                  </h4>
                  <ul className="space-y-1">
                    {generatedRecipe.ingredients.map((ing, idx) => (
                      <li key={idx} className="text-xs text-stone-600 flex items-start gap-1.5">
                        <span className="text-theme-primary font-bold">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-stone-900 text-xs border-b border-stone-100 pb-1">
                    {isEn ? '🧑‍🍳 Preparation' : '🧑‍🍳 Priprema'}
                  </h4>
                  <ol className="space-y-2">
                    {generatedRecipe.instructions.map((step, idx) => (
                      <li key={idx} className="text-xs text-stone-600 flex gap-2">
                        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-theme-accent-light text-theme-primary text-[9px] font-extrabold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {generatedRecipe.chefRemark && (
                <div className="bg-stone-50 border border-stone-200/50 p-4 rounded-xl flex gap-3 text-xs text-stone-600">
                  <Coffee className="w-5 h-5 text-theme-primary shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-stone-900 text-[10px] uppercase">
                      {isEn ? "Chef's Remark 👨‍🍳" : 'Komentar Šefa Kuhinje 👨‍🍳'}
                    </h5>
                    <p className="mt-0.5 italic">"{generatedRecipe.chefRemark}"</p>
                  </div>
                </div>
              )}

              {generatedRecipe.funFact && (
                <div className="bg-amber-50/60 border border-amber-200/40 p-4 rounded-xl flex gap-3 text-xs text-amber-800">
                  <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-amber-900 text-[10px] uppercase">
                      {isEn ? 'Fun Fact About Ingredients' : 'Zanimljivost o sastojcima'}
                    </h5>
                    <p className="mt-0.5">{generatedRecipe.funFact}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-stone-50 border-t border-stone-100 flex gap-2 justify-end flex-shrink-0">
              <button 
                onClick={() => setGeneratedRecipe(null)}
                className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-700 font-bold rounded-xl text-xs transition"
              >
                {isEn ? 'Close' : 'Zatvori'}
              </button>
              <button 
                onClick={() => {
                  handleAddRecipeIngredients();
                  setGeneratedRecipe(null);
                }}
                className="px-4 py-2 bg-theme-primary hover:bg-theme-primary-hover text-white font-bold rounded-xl text-xs transition flex items-center gap-1 shadow-2xs"
              >
                {isEn ? 'Add to shopping list 🛒' : 'Dodaj u šoping listu 🛒'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading state indicator overlay */}
      {loading && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-stone-100 flex flex-col items-center justify-center max-w-sm text-center">
            <div className="relative w-12 h-12 mb-4">
              <div className="w-12 h-12 border-4 border-theme-primary/20 border-t-theme-primary rounded-full animate-spin absolute inset-0"></div>
              <div className="absolute inset-0 flex items-center justify-center text-lg">🧠</div>
            </div>
            <h4 className="font-bold text-stone-900 text-sm">
              {isEn ? 'Calculator combining ingredients...' : 'Kalkulator kombinuje sastojke...'}
            </h4>
            <p className="text-stone-500 text-[11px] mt-1">
              {isEn ? 'Compiling the healthiest and most delicious suggestions for you!' : 'Sastavljamo najzdravije i najukusnije predloge za vas!'}
            </p>
          </div>
        </div>
      )}

      {/* Toast notifications */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-stone-950 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 z-50 animate-fade-in border border-stone-800">
          <CheckCircle2 className="w-4 h-4 text-theme-primary font-bold" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
