import React, { useState } from 'react';
import { BookOpen, Droplets, Flame, AlertOctagon, Heart, Zap, Check, X, ShieldCheck, Plane, Compass } from 'lucide-react';

interface FoodCombination {
  foodA: string;
  foodB: string;
  allowed: boolean;
  reason: string;
}

const FOOD_COMBINATIONS: FoodCombination[] = [
  { foodA: 'Mlečni proizvodi (sir, jogurt)', foodB: 'Jaja', allowed: false, reason: 'Kompleks laktoze i proteina iz jaja se jako teško vari i opterećuje probavni sistem.' },
  { foodA: 'Mlečni proizvodi (sir, jogurt)', foodB: 'Meso (piletina, teletina)', allowed: false, reason: 'Kombinovanje različitih vrsta životinjskih proteina u jednom obroku usporava metabolizam.' },
  { foodA: 'Mlečni proizvodi (sir, jogurt)', foodB: 'Riba (orada, oslić)', allowed: false, reason: 'Ova kombinacija može stvoriti težinu u želucu i narušiti apsorpciju gvožđa i kalcijuma.' },
  { foodA: 'Pečurke', foodB: 'Meso (piletina, junetina)', allowed: false, reason: 'Pečurke se nikada ne kombinuju sa mesom, jajima niti mlečnim proizvodima na redukcionom režimu.' },
  { foodA: 'Pečurke', foodB: 'Jaja', allowed: false, reason: 'Pečurke se teže vare, a u kombinaciji sa jajima stvaraju veliku nadutost.' },
  { foodA: 'Voće', foodB: 'Glavni obrok (meso, hleb, jaja)', allowed: false, reason: 'Voće se vari izuzetno brzo. Ako se unese odmah nakon obroka, zaustaviće varenje ostale hrane i dovesti do stvaranja gasova.' },
  { foodA: 'Mlečni proizvodi (sir, jogurt)', foodB: 'Pečurke', allowed: false, reason: 'Pečurke i mlečni proizvodi se nikada ne kombinuju zbog teškog varenja.' },
  { foodA: 'Jaja', foodB: 'Sveže povrće (dinstano na vodi)', allowed: true, reason: 'Povrće se prvo izdinsta u sopstvenom soku ili vodi, a potom se dodaju jaja. Odlična kombinacija za fit doručak!' },
  { foodA: 'Integralni hleb', foodB: 'Mladi sir', allowed: true, reason: 'Klasičan zdrav doručak za stabilnu energiju i dugotrajnu sitost.' },
  { foodA: 'Nemasna riba', foodB: 'Bareni brokoli / tikvice', allowed: true, reason: 'Savršen ručak bogat omega-3 kiselinama i vlaknima, idealan za redukciju telesne mase.' },
  { foodA: 'Meso (piletina / ćuretina)', foodB: 'Sveža salata (kupus, zelena)', allowed: true, reason: 'Čisti proteini uz neograničeno sveže povrće obezbeđuju brz metabolizam i sitost.' }
];

const FOOD_COMBINATIONS_EN: FoodCombination[] = [
  { foodA: 'Dairy products (cheese, yogurt)', foodB: 'Eggs', allowed: false, reason: 'The lactose and egg protein complex is very hard to digest and strains the digestive system.' },
  { foodA: 'Dairy products (cheese, yogurt)', foodB: 'Meat (chicken, veal)', allowed: false, reason: 'Combining different types of animal protein in one meal slows down metabolism.' },
  { foodA: 'Dairy products (cheese, yogurt)', foodB: 'Fish (sea bream, hake)', allowed: false, reason: 'This combination can create heaviness in the stomach and impair iron and calcium absorption.' },
  { foodA: 'Mushrooms', foodB: 'Meat (chicken, beef)', allowed: false, reason: 'Mushrooms are never combined with meat, eggs, or dairy products on a weight reduction regimen.' },
  { foodA: 'Mushrooms', foodB: 'Eggs', allowed: false, reason: 'Mushrooms are harder to digest, and in combination with eggs, they cause significant bloating.' },
  { foodA: 'Fruit', foodB: 'Main meal (meat, bread, eggs)', allowed: false, reason: 'Fruit digests extremely fast. If eaten immediately after a meal, it stops digestion of other food, leading to bloating and gas.' },
  { foodA: 'Dairy products (cheese, yogurt)', foodB: 'Mushrooms', allowed: false, reason: 'Mushrooms and dairy products are never combined due to heavy digestion.' },
  { foodA: 'Eggs', foodB: 'Fresh vegetables (steamed in water)', allowed: true, reason: 'Vegetables are steamed first in their own juice or water, then eggs are added. Great combo for a fit breakfast!' },
  { foodA: 'Whole grain bread', foodB: 'Cottage cheese (low-fat)', allowed: true, reason: 'A classic healthy breakfast for stable energy and long-lasting satiety.' },
  { foodA: 'Lean fish', foodB: 'Boiled broccoli / zucchini', allowed: true, reason: 'Perfect lunch rich in omega-3 fatty acids and fiber, ideal for weight reduction.' },
  { foodA: 'Meat (chicken / turkey)', foodB: 'Fresh salad (cabbage, green lettuce)', allowed: true, reason: 'Pure proteins alongside unlimited fresh vegetables ensure fast metabolism and satiety.' }
];

const FOODS_LIST = [
  'Mlečni proizvodi (sir, jogurt)',
  'Jaja',
  'Meso (piletina, teletina)',
  'Riba (orada, oslić)',
  'Pečurke',
  'Voće',
  'Glavni obrok (meso, hleb, jaja)',
  'Sveže povrće (dinstano na vodi)',
  'Integralni hleb',
  'Mladi sir',
  'Nemasna riba',
  'Bareni brokoli / tikvice',
  'Meso (piletina / ćuretina)',
  'Sveža salata (kupus, zelena)'
];

const FOODS_LIST_EN = [
  'Dairy products (cheese, yogurt)',
  'Eggs',
  'Meat (chicken, veal)',
  'Fish (sea bream, hake)',
  'Mushrooms',
  'Fruit',
  'Main meal (meat, bread, eggs)',
  'Fresh vegetables (steamed in water)',
  'Whole grain bread',
  'Cottage cheese (low-fat)',
  'Lean fish',
  'Boiled broccoli / zucchini',
  'Meat (chicken / turkey)',
  'Fresh salad (cabbage, green lettuce)'
];

import { MM_FOOD_TABLE } from './MMProgramRulesModal';

interface NutritionGuideProps {
  language?: 'sr' | 'en';
}

export default function NutritionGuideView({ language = 'sr' }: NutritionGuideProps) {
  const isEn = language === 'en';
  const [activeSubTab, setActiveSubTab] = useState<'opste' | 'mm-pravila' | 'makronutrijenti' | 'hidratacija' | 'ritam' | 'kombinacije' | 'put' | 'detektiv'>('opste');
  const [selectedTravelMeal, setSelectedTravelMeal] = useState<'dorucak' | 'uzina' | 'rucak' | 'vecera' | 'nocna'>('dorucak');
  const [selectedFoodA, setSelectedFoodA] = useState(FOODS_LIST[0]);
  const [selectedFoodB, setSelectedFoodB] = useState(FOODS_LIST[1]);
  const [combResult, setCombResult] = useState<FoodCombination | null>(null);

  // Macro Intake Calculator State
  const [calcWeight, setCalcWeight] = useState<number>(70);
  const [calcGoal, setCalcGoal] = useState<'mrsavljenje' | 'odrzavanje' | 'misici'>('mrsavljenje');

  const translateGeneralReason = (reason: string) => {
    if (reason.includes('generalno dozvoljena')) return 'This combination is generally allowed and safe in the program if prepared without oil and roux!';
    if (reason.includes('sama sa sobom')) return 'The food is, of course, perfectly matched with itself!';
    if (reason.includes('nikada ne kombinujte sa mesom')) return 'Never combine dairy products with meat or fish.';
    if (reason.includes('ne kombinujte sa jajima')) return 'Do not combine dairy products with eggs.';
    if (reason.includes('Pečurke se nikada ne kombinuju')) return 'Mushrooms are never combined with meat, eggs, or dairy products.';
    if (reason.includes('Voće uvek konzumirajte')) return 'Always consume fruit exclusively as a separate snack, never alongside other main foods in the same meal.';
    return reason;
  };

  const checkCombination = () => {
    // Find matching combo
    const match = FOOD_COMBINATIONS.find(c => 
      (c.foodA === selectedFoodA && c.foodB === selectedFoodB) ||
      (c.foodA === selectedFoodB && c.foodB === selectedFoodA)
    );

    if (match) {
      if (isEn) {
        // Find corresponding EN match
        const index = FOOD_COMBINATIONS.indexOf(match);
        setCombResult(FOOD_COMBINATIONS_EN[index]);
      } else {
        setCombResult(match);
      }
    } else {
      // General safety check rule
      let allowed = true;
      let reason = 'Ova kombinacija je generalno dozvoljena i bezbedna u programu ako se priprema bez ulja i zaprške!';
      
      if (selectedFoodA === selectedFoodB) {
        allowed = true;
        reason = 'Namirnica je naravno potpuno usklađena sama sa sobom!';
      } else if (
        (selectedFoodA.includes('Mlečni') && selectedFoodB.includes('Meso')) ||
        (selectedFoodB.includes('Mlečni') && selectedFoodA.includes('Meso'))
      ) {
        allowed = false;
        reason = 'Mlečne proizvode nikada ne kombinujte sa mesom ili ribom.';
      } else if (
        (selectedFoodA.includes('Mlečni') && selectedFoodB.includes('Jaja')) ||
        (selectedFoodB.includes('Mlečni') && selectedFoodA.includes('Jaja'))
      ) {
        allowed = false;
        reason = 'Mlečne proizvode ne kombinujte sa jajima.';
      } else if (
        (selectedFoodA.includes('Pečurke') && (selectedFoodB.includes('Meso') || selectedFoodB.includes('Jaja') || selectedFoodB.includes('Mlečni'))) ||
        (selectedFoodB.includes('Pečurke') && (selectedFoodA.includes('Meso') || selectedFoodA.includes('Jaja') || selectedFoodA.includes('Mlečni')))
      ) {
        allowed = false;
        reason = 'Pečurke se nikada ne kombinuju sa mesom, jajima niti mlečnim proizvodima.';
      } else if (
        (selectedFoodA.includes('Voće') && !selectedFoodB.includes('Voće')) ||
        (selectedFoodB.includes('Voće') && !selectedFoodA.includes('Voće'))
      ) {
        allowed = false;
        reason = 'Voće uvek konzumirajte isključivo kao zasebnu užinu, nikako uz druge glavne namirnice u istom obroku.';
      }

      const foodAIndex = FOODS_LIST.indexOf(selectedFoodA);
      const foodBIndex = FOODS_LIST.indexOf(selectedFoodB);

      if (isEn) {
        setCombResult({
          foodA: FOODS_LIST_EN[foodAIndex],
          foodB: FOODS_LIST_EN[foodBIndex],
          allowed,
          reason: translateGeneralReason(reason)
        });
      } else {
        setCombResult({ foodA: selectedFoodA, foodB: selectedFoodB, allowed, reason });
      }
    }
  };

  return (
    <div className="space-y-8" id="nutrition-guide-view">
      
      {/* Hero Welcome Box */}
      <div className="bg-theme-primary text-white rounded-[2.5rem] p-6 md:p-10 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-64 h-64 bg-theme-accent/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="text-xs font-bold text-theme-accent bg-theme-accent/10 px-3 py-1 rounded-full uppercase tracking-wider">
            {isEn ? 'Official guidelines & rules' : 'Zvanične smernice i pravila'}
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-tight">
            {isEn ? '"Diet is not the solution, a permanent habit change is!"' : '"Dijeta nije rešenje, rešenje je trajna promena navika!"'}
          </h2>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed">
            {isEn 
              ? 'Welcome to the official guide on healthy nutrition rules and guidelines. Here you will learn all the secrets of proper hydration, detoxification, meal rhythm, macronutrient distribution, and chemical food combining to unlock energy and reach perfect body balance.'
              : 'Dobrodošli u zvanični vodič kroz pravila i preporuke za zdravu i pravilnu ishranu. Ovde ćete saznati sve tajne o pravilnoj hidrataciji, detoksikaciji, ritmu obroka, dnevnom unosu makronutrijenata i pravilnom kombinovanju hrane kako biste oslobodili energiju i postigli idealan balans tela.'}
          </p>
        </div>
      </div>

      {/* Guide Tabs Selector */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-2">
        {[
          { id: 'opste', label: isEn ? 'General guidelines 📜' : 'Opšte preporuke 📜', icon: BookOpen },
          { id: 'mm-pravila', label: isEn ? 'MM Program Rules 📋' : 'MM Pravila & Tabela 📋', icon: ShieldCheck },
          { id: 'makronutrijenti', label: isEn ? 'Macro Intake 📊' : 'Preporuka za Makroe 📊', icon: Zap },
          { id: 'hidratacija', label: isEn ? 'Hydration & Detox 💧' : 'Hidratacija & Detoks 💧', icon: Droplets },
          { id: 'ritam', label: isEn ? 'Meal rhythm ⏰' : 'Ritam obroka ⏰', icon: Flame },
          { id: 'kombinacije', label: isEn ? 'Food combining ⚖️' : 'Kombinovanje hrane ⚖️', icon: ShieldCheck },
          { id: 'put', label: isEn ? 'Travel guidelines ✈️' : 'Preporuke za put ✈️', icon: Plane },
          { id: 'detektiv', label: isEn ? 'Combinator (Check) 🔍' : 'Kombinator (Provera) 🔍', icon: Zap }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              id={`guide-subtab-${tab.id}`}
              onClick={() => {
                setActiveSubTab(tab.id as any);
                setCombResult(null);
              }}
              className={`py-3 px-4 rounded-xl font-bold text-xs flex items-center gap-2 transition ${
                activeSubTab === tab.id 
                  ? 'bg-theme-primary text-theme-accent shadow-xs' 
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB CONTENT */}
      
      {/* 1. OPSTE PREPORUKE */}
      {activeSubTab === 'opste' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in" id="guide-opste-content">
          <div className="bg-white border border-stone-100 p-6 rounded-3xl space-y-4">
            <h3 className="font-display font-bold text-lg text-stone-950 flex items-center gap-2">
              <span className="text-theme-primary">✔</span> {isEn ? 'What to definitely use and do' : 'Šta obavezno koristiti i raditi'}
            </h3>
            <ul className="space-y-3 text-xs text-stone-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Whole grains:</strong> Whole grain wheat bread (slice up to 40g, breakfast only), rolled oats, brown rice, whole grain pasta, polenta, and cornbread according to the recipe.</span>
                ) : (
                  <span><strong>Žitarice punog zrna:</strong> Integralni pšenični hleb (kriška do 40g, samo za doručak), ovsene pahuljice, integralni pirinač, integralna testenina, palenta i proja po receptu.</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Lean proteins:</strong> Chicken breast, turkey breast, egg whites, and lean white fish (sea bass, sea bream, hake, trout, perch).</span>
                ) : (
                  <span><strong>Nemasni proteini:</strong> Pileće belo meso, ćureće belo meso, belance od jajeta, i nemasna bela riba (brancin, orada, oslić, pastrmka, smuđ).</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Low-fat dairy products:</strong> Yogurt 0-1% fat, kefir 0.5% fat, sour milk 2.8% fat, and low-fat cottage cheese (0-1% fat, like Ella cheese).</span>
                ) : (
                  <span><strong>Nemasni mlečni proizvodi:</strong> Jogurt 0-1% m.m., kefir 0.5% m.m., kiselo mleko 2.8% m.m., i niskomasni mladi sir (0-1% m.m., poput Ella sira).</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Fresh salad in large quantities:</strong> Minimum 300g per meal with every lunch and dinner. Cabbage, lettuce, celery, cucumber, arugula, radishes are unlimited.</span>
                ) : (
                  <span><strong>Sveža salata u velikim količinama:</strong> Minimum 300g po obroku uz svaki ručak i večeru. Kupus, zelena salata, celer, krastavac, rukola, rotkvice su neograničeni.</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-theme-primary shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Cold-pressed oils:</strong> Olive or flaxseed oil strictly used cold, drizzled over prepared salads and meals (never fry or bake anything in oil!).</span>
                ) : (
                  <span><strong>Hladno ceđena ulja:</strong> Maslinovo ili laneno ulje koristiti isključivo hladno, za prelivanje gotovih salata i jela (ništa ne pržiti na ulju!).</span>
                )}
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-100 p-6 rounded-3xl space-y-4">
            <h3 className="font-display font-bold text-lg text-stone-950 flex items-center gap-2">
              <span className="text-rose-600">✘</span> {isEn ? 'What to strictly eliminate' : 'Šta strogo izbaciti iz ishrane'}
            </h3>
            <ul className="space-y-3 text-xs text-stone-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Dry and fatty foods:</strong> Pork, lamb, chicken drumsticks/thighs, salami/sausages, pates, bacon, pork rinds, and skin on meat/fish.</span>
                ) : (
                  <span><strong>Suva i masna hrana:</strong> Svinjsko meso, jagnjetinu, batak/karabatak, čajne kobasice, paštete, slaninu, čvarke i kožicu sa mesa/ribe.</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>White flour and yeast:</strong> White bread, pastries, pies, burek, pizzas, puff pastry, donuts, and French toast.</span>
                ) : (
                  <span><strong>Belo brašno i kvasac:</strong> Beli hleb, peciva, pite, bureke, pice, lisnata testa, krofne i prženice.</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Heavy dairy products:</strong> Feta, yellow cheeses, old fatty cheeses, clotted cream (kajmak), parmesan, and industrial fruit yogurt. Milk is excluded from the reduction program.</span>
                ) : (
                  <span><strong>Teške mlečne proizvode:</strong> Fetu, kačkavalj, stare masne sireve, kajmak, parmezan i industrijski voćni jogurt. Mleko je isključeno iz redukcionog programa.</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Industrial sugar and salt:</strong> White and brown sugar, refined sweets, table salt (replace with potassium or Himalayan salt), and regular vinegar (use apple cider vinegar).</span>
                ) : (
                  <span><strong>Industrijski šećer i so:</strong> Beli i žuti šećer, rafinisane slatkiše, kuhinjsku so (zameniti kalijumovom ili himalajskom), i obično sirće (koristiti jabukovo).</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                {isEn ? (
                  <span><strong>Roux and frying:</strong> Prepare all cooked meals strictly without roux (flour and oil). Nothing is fried or baked in oil!</span>
                ) : (
                  <span><strong>Zaprške i prženje:</strong> Sva kuvana jela pripremati isključivo bez zaprške (brašna i ulja). Na ulju se ništa ne prži i ne peče!</span>
                )}
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2 bg-theme-primary/5 border border-theme-primary/10 rounded-3xl p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-theme-primary flex items-center gap-2">
              <span className="text-xl">🍚</span> {isEn ? 'IMPORTANT NOTES ON PREPARING BASE INGREDIENTS' : 'VAŽNE NAPOMENE ZA PRIPREMU BAZNIH NAMIRNICA'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-600 leading-relaxed">
              <div className="space-y-2 bg-white/60 p-4 rounded-2xl border border-stone-100">
                <h4 className="font-bold text-theme-primary flex items-center gap-1.5 text-sm">
                  <span>🍚</span> {isEn ? 'Brown Rice Preparation' : 'Objašnjenje za pripremu integralnog pirinča'}
                </h4>
                {isEn ? (
                  <p>
                    Rice is cooked for 15-20 minutes in three times the volume of water. After cooking, remove the pot from heat, cover, and let stand for 15 minutes to fully soften. If still not soft enough, cover again and let stand for another 5-10 minutes.
                  </p>
                ) : (
                  <p>
                    Pirinač se kuva 15–20 minuta u tri puta većoj količini vode od količine pirinča. Nakon kuvanja, šerpu skloniti sa grejnog tela, poklopiti i ostaviti 15 minuta da pirinač potpuno omekša. Ukoliko i nakon toga ne bude dovoljno mekan, sud ponovo poklopiti i ostaviti pirinač da stoji još 5–10 minuta.
                  </p>
                )}
              </div>
              <div className="space-y-2 bg-white/60 p-4 rounded-2xl border border-stone-100">
                <h4 className="font-bold text-theme-primary flex items-center gap-1.5 text-sm">
                  <span>💧</span> {isEn ? 'Steaming and Oil Rules' : 'Pravilo dinstanja i korišćenja ulja'}
                </h4>
                {isEn ? (
                  <p>
                    All meatless meals (vegan dishes, mushrooms, and vegetables) are prepared by steaming <strong>strictly with water</strong>. Olive oil is added <strong>at the very end</strong>, only after removing the pot from the stove, to fully preserve its nutritional and healing properties.
                  </p>
                ) : (
                  <p>
                    Sva jela bez mesa (posna jela, jela sa pečurkama i povrćem) su pripremljena tako da se dinstanje obavlja <strong>isključivo uz dodatak vode</strong>. Maslinovo ulje se dodaje <strong>na samom kraju</strong>, isključivo nakon sklanjanja posude sa šporeta, kako bi se u potpunosti sačuvala njegova hranljiva i lekovita svojstva.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MM PROGRAM PRAVILA & TABELA NAMIRNICA */}
      {activeSubTab === 'mm-pravila' && (
        <div className="space-y-6 animate-fade-in" id="guide-mm-pravila-content">
          <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-6 md:p-8 rounded-[2rem] shadow-sm relative overflow-hidden">
            <div className="relative z-10 space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/30">
                MM 14-Nedeljni Program Ishrane
              </span>
              <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white">
                Opšta Pravila Ishrane, Ritam Obroka, Hidratacija & Tabela Namirnica
              </h3>
              <p className="text-emerald-100 text-xs md:text-sm leading-relaxed">
                Zvanični skup pravila i preporuka za MM program ishrane: tajming obroka, hidratacija, detoksikacija, kontrola želje za slatkim i kompletne tabele dozvoljenih/zabranjenih namirnica.
              </p>
            </div>
          </div>

          {/* Section 1: Ritam i Tajming Obroka */}
          <div className="bg-white border border-stone-100 p-6 rounded-3xl space-y-4 shadow-xs">
            <h4 className="font-display font-extrabold text-lg text-stone-950 flex items-center gap-2">
              <span className="text-emerald-600">⏰</span> 1. Ritam i Tajming Obroka
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-stone-50 p-4 rounded-2xl space-y-1">
                <span className="font-extrabold text-stone-900 text-sm">🌅 Doručak</span>
                <p className="text-stone-600 leading-relaxed">Najkasnije 1 hour nakon buđenja.</p>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl space-y-1">
                <span className="font-extrabold text-stone-900 text-sm">⏱️ Razmak između obroka</span>
                <p className="text-stone-600 leading-relaxed">Svaki sledeći obrok konzumirati na 3.5 do 4 sata od završenog prethodnog obroka.</p>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl space-y-1">
                <span className="font-extrabold text-stone-900 text-sm">🌙 Pre spavanja</span>
                <p className="text-stone-600 leading-relaxed">Nije dozvoljeno jelo najmanje 2 sata pre spavanja.</p>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl space-y-1">
                <span className="font-extrabold text-stone-900 text-sm">🔄 Druga smena</span>
                <p className="text-stone-600 leading-relaxed">Dozvoljeno rotirati užinu i ručak (Ritam: Doručak – Ručak – Užina – Večera).</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200/80 p-4 rounded-2xl space-y-1.5 text-xs text-amber-950">
              <span className="font-bold flex items-center gap-1.5 text-sm"><span>🌌</span> Noćna užina (opciono):</span>
              <p className="leading-relaxed">
                Ako ostajete duže budni ili osetite glad (na 3.5–4h od večere), možete pojesti: pola porcije ručka (ako je bilo nemasno meso/riba), 3 kuvana belanca, 200–300ml jogurta ili 200–250g kiselog mleka (uz obaveznu svežu salatu).
              </p>
            </div>

            <p className="text-xs text-stone-500 italic">
              * Veličina porcije: Ako je porcija obimna, jedite koliko možete – niste u obavezi da pojedete sve napisane količine.
            </p>
          </div>

          {/* Section 2: Hidratacija i Dnevni Detoks */}
          <div className="bg-white border border-stone-100 p-6 rounded-3xl space-y-4 shadow-xs">
            <h4 className="font-display font-extrabold text-lg text-stone-950 flex items-center gap-2">
              <span className="text-blue-600">💧</span> 2. Hidratacija i Dnevni Detoks (Ukupno 2.5l tečnosti dnevno)
            </h4>
            <p className="text-xs text-stone-600">Tečnost se uvek pije gutljaj po gutljaj (bez naglog nalivanja):</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl space-y-1">
                <span className="font-bold text-blue-950 text-sm">🍵 Jutarnji detoks</span>
                <p className="text-stone-600 leading-relaxed">Svako jutro započeti sa 200ml čaja od nane/majčine dušice ili vode sa sokom od pomorandže + Vitamin C u prahu (Ivančić i sinovi, za decu).</p>
              </div>
              <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl space-y-1">
                <span className="font-bold text-blue-950 text-sm">💧 Obična voda (0.8l)</span>
                <p className="text-stone-600 leading-relaxed">Isključivo negazirana. Gazirana voda i gazirani sokovi su strogo zabranjeni.</p>
              </div>
              <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl space-y-1">
                <span className="font-bold text-blue-950 text-sm">🌿 Biljni čajevi (0.8l)</span>
                <p className="text-stone-600 leading-relaxed">Tokom celog dana, bez zaslađivanja (nana, kamilica, kopriva, majčina dušica, neven, šipak, malina, svež koren đumbira).</p>
              </div>
              <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl space-y-1">
                <span className="font-bold text-blue-950 text-sm">🍊 Sveže ceđeni sokovi (0.8l)</span>
                <p className="text-stone-600 leading-relaxed">Limun ili pomorandža (jedna voćka razblažena sa 0.8–1l vode, bez mešanja više vrsta voća/povrća). Piti najkasnije do 20:00h. Industrijski sokovi zabranjeni.</p>
              </div>
            </div>
          </div>

          {/* Section 3: Kontrola želje za slatkišima */}
          <div className="bg-white border border-stone-100 p-6 rounded-3xl space-y-4 shadow-xs">
            <h4 className="font-display font-extrabold text-lg text-stone-950 flex items-center gap-2">
              <span className="text-rose-600">🍫</span> 3. Kontrola Želje za Slatkišima i Pad Energije
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-rose-50/40 border border-rose-100 p-4 rounded-2xl space-y-1">
                <span className="font-bold text-rose-950 text-sm">☕ Prva opcija</span>
                <p className="text-stone-600 leading-relaxed">Čaj sa cimetom ili ceđena pomorandža sa cimetom (do 20:00h).</p>
              </div>
              <div className="bg-rose-50/40 border border-rose-100 p-4 rounded-2xl space-y-1">
                <span className="font-bold text-rose-950 text-sm">🥤 Druga opcija</span>
                <p className="text-stone-600 leading-relaxed">Biofar kids šumeća tableta.</p>
              </div>
            </div>
            <div className="bg-stone-50 border border-stone-200/80 p-4 rounded-2xl space-y-1.5 text-xs text-stone-700">
              <span className="font-bold text-stone-900 text-sm">🍫 Dozvoljeni slatkiši & Pravilo konzumacije:</span>
              <p className="leading-relaxed">
                Džem za dijabetičare (1 kašika) ili crna čokolada (75–99% kakaoa). Maksimalno 3–5 kockica, najviše 3 puta nedeljno (nikada dva dana za redom). Uvek uzimati naizmenično sa flašicom vode od 0.5l (kockica čokolade, pa gutljaji vode).
              </p>
            </div>
          </div>

          {/* Section 4: Tabela Namirnica */}
          <div className="bg-white border border-stone-100 p-6 rounded-3xl space-y-4 shadow-xs">
            <h4 className="font-display font-extrabold text-lg text-stone-950 flex items-center gap-2">
              <span className="text-amber-600">🥗</span> 4. Preporuke za Izbor i Pripremu Namirnica (Tabela)
            </h4>
            <div className="space-y-4 text-xs">
              {MM_FOOD_TABLE.map((row, idx) => (
                <div key={idx} className="border border-stone-200 rounded-2xl p-4 space-y-2 hover:border-emerald-300 transition">
                  <h5 className="font-extrabold text-stone-900 text-sm bg-stone-100 px-3 py-1 rounded-lg inline-block">
                    {row.category}
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                    <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-200/60">
                      <span className="font-bold text-emerald-900 block mb-1">✅ Preporučeno i dozvoljeno</span>
                      <p className="text-stone-700 leading-relaxed">{row.allowed}</p>
                    </div>
                    <div className="bg-rose-50/70 p-3 rounded-xl border border-rose-200/60">
                      <span className="font-bold text-rose-900 block mb-1">❌ Zabranjeno / Izbegavati</span>
                      <p className="text-stone-700 leading-relaxed">{row.forbidden}</p>
                    </div>
                    <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200/60">
                      <span className="font-bold text-amber-950 block mb-1">💡 Smernice za pripremu</span>
                      <p className="text-stone-700 leading-relaxed">{row.guidelines}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-xs text-emerald-950 space-y-1">
              <span className="font-bold text-sm">📌 Dodatni organizacioni savet:</span>
              <p className="leading-relaxed">
                Radi lakše realizacije i doslednosti, sve obroke i dresinge pripremite dan unapred. Izmene, samoinicijativna rotiranja obroka ili dodavanje nepredviđenih sastojaka nisu dozvoljeni.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* PREPORUKA ZA DNEVNI UNOS MAKRONUTRIJENATA */}
      {activeSubTab === 'makronutrijenti' && (
        <div className="space-y-8 animate-fade-in" id="guide-makronutrijenti-content">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 md:p-8 rounded-[2rem] shadow-sm relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-500/20 rounded-full blur-2xl"></div>
            <div className="relative z-10 space-y-3 max-w-3xl">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 bg-emerald-900/60 px-3 py-1 rounded-full border border-emerald-500/30">
                {isEn ? 'Macronutrient Guidelines' : 'Vodič kroz Dnevni Unos Makronutrijenata'}
              </span>
              <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white">
                {isEn ? 'Optimal Macro Balance for Health & Vitality' : 'Optimalni Balans Makronutrijenata za Zdravlje i Vitalnost'}
              </h3>
              <p className="text-emerald-100 text-xs md:text-sm leading-relaxed">
                {isEn 
                  ? 'Macronutrients (protein, carbohydrates, and healthy fats) provide energy and structural building blocks. Follow these evidence-based daily recommendations to maintain muscle, optimize digestion, and achieve healthy weight reduction.'
                  : 'Makronutrijenti (proteini, ugljeni hidrati i zdrave masti) predstavljaju gorivo i gradivne blokiće vašeg organizma. Pratite ove zvanične preporuke za očuvanje mišića, pravilan rad hormona i efikasno zdravo mršavljenje.'}
              </p>
            </div>
          </div>

          {/* 3 Core Macro Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Protein Card */}
            <div className="bg-white border border-emerald-200/80 p-6 rounded-3xl space-y-4 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg border border-emerald-100">
                  🥩
                </div>
                <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                  1.2g - 2.0g / kg
                </span>
              </div>
              <div>
                <h4 className="font-display font-bold text-stone-900 text-base">
                  {isEn ? 'Proteins' : 'Proteini'}
                </h4>
                <p className="text-stone-500 text-xs mt-1">
                  {isEn ? '4 kcal per gram • 25-35% of daily calories' : '4 kcal po gramu • 25-35% dnevnog unosa'}
                </p>
              </div>
              <ul className="space-y-2 text-xs text-stone-600 leading-relaxed pt-2 border-t border-stone-100">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Role:' : 'Uloga:'}</strong> {isEn ? 'Muscle retention, satiety hormone stimulation (GLP-1), tissue repair.' : 'Očuvanje mišićne mase, lučenje hormona sitosti, obnova tkiva.'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Target:' : 'Cilj:'}</strong> {isEn ? '70-120g daily for average weight reduction.' : '70-120g dnevno u redukcionom režimu.'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Sources:' : 'Izvori:'}</strong> {isEn ? 'Chicken/turkey breast, fish, egg whites, low-fat cottage cheese, tofu.' : 'Pileće/ćureće belo meso, orada, oslić, belanca, mladi sir, tofu.'}</span>
                </li>
              </ul>
            </div>

            {/* Carbs Card */}
            <div className="bg-white border border-blue-200/80 p-6 rounded-3xl space-y-4 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-lg border border-blue-100">
                  🌾
                </div>
                <span className="text-[10px] font-extrabold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full">
                  2.0g - 4.0g / kg
                </span>
              </div>
              <div>
                <h4 className="font-display font-bold text-stone-900 text-base">
                  {isEn ? 'Carbohydrates' : 'Ugljeni Hidrati'}
                </h4>
                <p className="text-stone-500 text-xs mt-1">
                  {isEn ? '4 kcal per gram • 40-50% of daily calories' : '4 kcal po gramu • 40-50% dnevnog unosa'}
                </p>
              </div>
              <ul className="space-y-2 text-xs text-stone-600 leading-relaxed pt-2 border-t border-stone-100">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Role:' : 'Uloga:'}</strong> {isEn ? 'Primary energy for brain, nervous system, and physical performance.' : 'Glavni izvor energije za mozak, mišiće i centralni nervni sistem.'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Target:' : 'Cilj:'}</strong> {isEn ? '130-180g daily (focus on complex low-GI carbs).' : '130-180g dnevno (isključivo složeni nisko-GI ugljeni hidrati).'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Sources:' : 'Izvori:'}</strong> {isEn ? 'Rolled oats, brown rice, whole wheat bread, quinoa, fresh veggies.' : 'Ovsene pahuljice, integralni pirinač, integralni hleb, kinoa, povrće.'}</span>
                </li>
              </ul>
            </div>

            {/* Fats Card */}
            <div className="bg-white border border-rose-200/80 p-6 rounded-3xl space-y-4 shadow-xs relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold text-lg border border-rose-100">
                  🥑
                </div>
                <span className="text-[10px] font-extrabold bg-rose-100 text-rose-800 px-2.5 py-1 rounded-full">
                  0.8g - 1.2g / kg
                </span>
              </div>
              <div>
                <h4 className="font-display font-bold text-stone-900 text-base">
                  {isEn ? 'Healthy Fats' : 'Zdrave Masti'}
                </h4>
                <p className="text-stone-500 text-xs mt-1">
                  {isEn ? '9 kcal per gram • 20-25% of daily calories' : '9 kcal po gramu • 20-25% dnevnog unosa'}
                </p>
              </div>
              <ul className="space-y-2 text-xs text-stone-600 leading-relaxed pt-2 border-t border-stone-100">
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Role:' : 'Uloga:'}</strong> {isEn ? 'Hormone synthesis, absorption of vitamins A, D, E, K, cellular health.' : 'Sinteza hormona, apsorpcija vitamina A, D, E, K, zdravlje ćelija.'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Target:' : 'Cilj:'}</strong> {isEn ? '35-50g daily from cold-pressed and natural sources.' : '35-50g dnevno iz hladno ceđenih i prirodnih izvora.'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span><strong>{isEn ? 'Sources:' : 'Izvori:'}</strong> {isEn ? 'Cold-pressed olive oil, roasted almonds, chia/flax seeds, avocado.' : 'Hladno ceđeno maslinovo ulje, pečeni bademi, čia/lanene semenke.'}</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Interactive Calculator Section */}
          <div className="bg-white border border-stone-200/80 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-4">
              <div>
                <h4 className="font-display font-extrabold text-stone-900 text-lg flex items-center gap-2">
                  <span>🧮</span> {isEn ? 'Personalized Macro Calculator' : 'Kalkulator Preporučenog Dnevnog Unosa'}
                </h4>
                <p className="text-stone-500 text-xs mt-1">
                  {isEn ? 'Enter your body weight and choose your goal to calculate target daily macronutrient grams and calorie ratios.' : 'Unesite vašu telesnu težinu i izaberite cilj da biste dobili tačne dnevne grame i procente makronutrijenata.'}
                </p>
              </div>

              {/* Goal Selectors */}
              <div className="flex bg-stone-100 p-1 rounded-2xl shrink-0">
                <button
                  onClick={() => setCalcGoal('mrsavljenje')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    calcGoal === 'mrsavljenje' 
                      ? 'bg-theme-primary text-theme-accent shadow-xs' 
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {isEn ? 'Weight Loss' : 'Mršavljenje'}
                </button>
                <button
                  onClick={() => setCalcGoal('odrzavanje')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    calcGoal === 'odrzavanje' 
                      ? 'bg-theme-primary text-theme-accent shadow-xs' 
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {isEn ? 'Maintenance' : 'Održavanje'}
                </button>
                <button
                  onClick={() => setCalcGoal('misici')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    calcGoal === 'misici' 
                      ? 'bg-theme-primary text-theme-accent shadow-xs' 
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {isEn ? 'Muscle Gain' : 'Mišićna masa'}
                </button>
              </div>
            </div>

            {/* Input Slider / Field */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="space-y-2 bg-stone-50 p-4 rounded-2xl border border-stone-200/60">
                <label className="text-xs font-bold text-stone-700 flex justify-between">
                  <span>{isEn ? 'Body Weight (kg):' : 'Telesna težina (kg):'}</span>
                  <span className="text-theme-primary font-extrabold text-sm">{calcWeight} kg</span>
                </label>
                <input 
                  type="range"
                  min="45"
                  max="140"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(Number(e.target.value))}
                  className="w-full accent-theme-primary cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-400 font-bold">
                  <span>45 kg</span>
                  <span>90 kg</span>
                  <span>140 kg</span>
                </div>
              </div>

              {/* Live Calculation Results */}
              {(() => {
                // Calculation multipliers
                let targetCalPerKg = 22; // Weight loss default kcal/kg
                let pRatio = 0.35; // 35% protein
                let cRatio = 0.40; // 40% carbs
                let fRatio = 0.25; // 25% fats

                if (calcGoal === 'odrzavanje') {
                  targetCalPerKg = 28;
                  pRatio = 0.28;
                  cRatio = 0.47;
                  fRatio = 0.25;
                } else if (calcGoal === 'misici') {
                  targetCalPerKg = 34;
                  pRatio = 0.32;
                  cRatio = 0.48;
                  fRatio = 0.20;
                }

                const estCal = Math.round(calcWeight * targetCalPerKg);
                const pCal = estCal * pRatio;
                const cCal = estCal * cRatio;
                const fCal = estCal * fRatio;

                const pGrams = Math.round(pCal / 4);
                const cGrams = Math.round(cCal / 4);
                const fGrams = Math.round(fCal / 9);

                const pPct = Math.round(pRatio * 100);
                const cPct = Math.round(cRatio * 100);
                const fPct = Math.round(fRatio * 100);

                return (
                  <div className="col-span-1 md:col-span-2 bg-stone-50 border border-stone-200/70 p-5 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between border-b border-stone-200/60 pb-3">
                      <div>
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                          {isEn ? 'Recommended Daily Target' : 'Preporučeni Dnevni Cilj'}
                        </span>
                        <div className="text-xl font-extrabold font-display text-theme-primary">
                          {estCal} <span className="text-sm font-normal text-stone-600">kcal / dnevno</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                          {isEn ? 'Goal Mode' : 'Izabrani Režim'}
                        </span>
                        <div className="text-xs font-bold text-stone-800">
                          {calcGoal === 'mrsavljenje' ? (isEn ? 'Fat Loss & Reduction' : 'Zdravo Mršavljenje') : calcGoal === 'odrzavanje' ? (isEn ? 'Maintenance & Balance' : 'Balans & Održavanje') : (isEn ? 'Muscle Hypertrophy' : 'Izgradnja Mišića')}
                        </div>
                      </div>
                    </div>

                    {/* Donut Chart & Progress Bar Layout */}
                    <div className="flex items-center gap-4">
                      {/* CSS Donut Ring */}
                      <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                        <div 
                          className="w-16 h-16 rounded-full shadow-inner"
                          style={{
                            background: `conic-gradient(#10b981 0% ${pPct}%, #3b82f6 ${pPct}% ${pPct + cPct}%, #f43f5e ${pPct + cPct}% 100%)`
                          }}
                        />
                        <div className="absolute w-10 h-10 bg-white rounded-full flex flex-col items-center justify-center text-center shadow-xs">
                          <span className="text-[10px] font-extrabold text-stone-800 leading-none">{pGrams + cGrams + fGrams}g</span>
                          <span className="text-[7px] text-stone-400 font-bold uppercase">{isEn ? 'Target' : 'Cilj'}</span>
                        </div>
                      </div>

                      {/* Stacked Progress Bar & Legend */}
                      <div className="flex-1 space-y-2">
                        <div className="w-full h-3.5 bg-stone-200 rounded-full overflow-hidden flex shadow-inner p-0.5">
                          <div style={{ width: `${pPct}%` }} className="bg-emerald-500 h-full rounded-l-full" title={`Proteini: ${pGrams}g (${pPct}%)`} />
                          <div style={{ width: `${cPct}%` }} className="bg-blue-500 h-full" title={`Ugljeni hidrati: ${cGrams}g (${cPct}%)`} />
                          <div style={{ width: `${fPct}%` }} className="bg-rose-500 h-full rounded-r-full" title={`Masti: ${fGrams}g (${fPct}%)`} />
                        </div>

                        {/* Breakdown boxes */}
                        <div className="grid grid-cols-3 gap-2 text-[10px]">
                          <div className="bg-white border border-stone-200/60 p-2 rounded-xl text-center">
                            <span className="text-emerald-700 font-bold block">🥩 {isEn ? 'Protein' : 'Proteini'}</span>
                            <span className="text-xs font-black text-stone-900 block mt-0.5">{pGrams}g</span>
                            <span className="text-[9px] text-stone-400">({pPct}%)</span>
                          </div>
                          <div className="bg-white border border-stone-200/60 p-2 rounded-xl text-center">
                            <span className="text-blue-700 font-bold block">🌾 {isEn ? 'Carbs' : 'Uglj. H.'}</span>
                            <span className="text-xs font-black text-stone-900 block mt-0.5">{cGrams}g</span>
                            <span className="text-[9px] text-stone-400">({cPct}%)</span>
                          </div>
                          <div className="bg-white border border-stone-200/60 p-2 rounded-xl text-center">
                            <span className="text-rose-700 font-bold block">🥑 {isEn ? 'Fats' : 'Masti'}</span>
                            <span className="text-xs font-black text-stone-900 block mt-0.5">{fGrams}g</span>
                            <span className="text-[9px] text-stone-400">({fPct}%)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })()}
            </div>

          </div>

          {/* Practical Tips Box */}
          <div className="bg-theme-accent-light border border-theme-accent-border/30 rounded-3xl p-6 space-y-3">
            <h4 className="font-display font-extrabold text-theme-primary text-sm flex items-center gap-2">
              <span>💡</span> {isEn ? 'Practical Tips for Meeting Macro Targets' : 'Praktični Saveti za Lako Postizanje Dnevnog Unosa'}
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-stone-700 leading-relaxed">
              <li className="flex items-start gap-2 bg-white/70 p-3 rounded-2xl border border-theme-accent-border/20">
                <span className="text-theme-primary font-bold">1.</span>
                <span>{isEn ? 'Distribute protein evenly across 3 main meals (approx. 25-30g per meal).' : 'Rasporedite proteine ravnomerno na 3 glavna obroka (oko 25-30g po obroku).'}</span>
              </li>
              <li className="flex items-start gap-2 bg-white/70 p-3 rounded-2xl border border-theme-accent-border/20">
                <span className="text-theme-primary font-bold">2.</span>
                <span>{isEn ? 'Eat carbohydrates during breakfast and lunch when energy needs are highest.' : 'Ugljene hidrate konzumirajte za doručak i ručak kada su energetske potrebe najveće.'}</span>
              </li>
              <li className="flex items-start gap-2 bg-white/70 p-3 rounded-2xl border border-theme-accent-border/20">
                <span className="text-theme-primary font-bold">3.</span>
                <span>{isEn ? 'Add healthy fats cold at the end of meal prep (e.g. 1 tsp cold-pressed olive oil).' : 'Masti dodajte hladne na samom kraju pripreme (npr. 1 kašičica maslinovog ulja).'}</span>
              </li>
              <li className="flex items-start gap-2 bg-white/70 p-3 rounded-2xl border border-theme-accent-border/20">
                <span className="text-theme-primary font-bold">4.</span>
                <span>{isEn ? 'Always pair proteins with fresh green salads for maximal satiety and digestion.' : 'Proteine uvek kombinujte sa velikom svežom zelenom salatom za bolju probavu.'}</span>
              </li>
            </ul>
          </div>

        </div>
      )}

      {/* 3. HIDRATACIJA I DETOKS */}
      {activeSubTab === 'hidratacija' && (
        <div className="bg-white border border-stone-100 p-6 md:p-8 rounded-[2rem] space-y-6 animate-fade-in" id="guide-hidratacija-content">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl text-center space-y-2">
              <span className="text-3xl">🥤</span>
              <h4 className="font-bold text-sm text-blue-950">{isEn ? 'Water and Teas' : 'Voda i Čajevi'}</h4>
              {isEn ? (
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  Drink <strong>0.8l of still water</strong> and <strong>0.7l of diuretic teas</strong> (nettle, fresh ginger, birch leaf, horsetail, or cherry stems) in sips. <em>Horsetail is highly effective in preventing and treating urinary tract inflammation</em>. Never sweeten teas!
                </p>
              ) : (
                <p className="text-[11px] text-blue-800 leading-relaxed">
                  Pijte <strong>0.8l negazirane vode</strong> i <strong>0.7l diuretskih čajeva</strong> (kopriva, svež đumbir, list breze, rastavić ili peteljke trešnje) u gutljajima. <em>Rastavić je posebno efikasan u prevenciji i lečenju upala mokraćnih kanala</em>. Čajeve nikada ne šećerite!
                </p>
              )}
            </div>

            <div className="bg-amber-50 border border-amber-100 p-5 rounded-2xl text-center space-y-2">
              <span className="text-3xl">🍋</span>
              <h4 className="font-bold text-sm text-amber-950">{isEn ? 'Freshly Squeezed Juices' : 'Sokovi od ceđenog voća'}</h4>
              {isEn ? (
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  Drink up to <strong>1l of squeezed lemon or orange</strong> daily (until 8 PM). Make the juice by squeezing 1 fruit into 1l of water. Never mix different fruits; you can add half a teaspoon of cinnamon.
                </p>
              ) : (
                <p className="text-[11px] text-amber-800 leading-relaxed">
                  Pijte do <strong>1l ceđenog limuna ili pomorandže</strong> svakodnevno (do 20h). Sok pravite tako što 1 voćku iscedite na 1l vode. Nikada ne mešajte voće, a možete dodati pola kašičice cimeta.
                </p>
              )}
            </div>

            <div className="bg-rose-50 border border-rose-100 p-5 rounded-2xl text-center space-y-2">
              <span className="text-3xl">☕</span>
              <h4 className="font-bold text-sm text-rose-950">{isEn ? 'Coffee Rules' : 'Pravila za kafu'}</h4>
              {isEn ? (
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  Maximum <strong>2-3 cups of coffee daily</strong> with a mandatory glass of water. Drink coffee without sugar and <strong>STRICTLY WITHOUT MILK!</strong> Milk in coffee builds dangerous visceral fat and cholesterol.
                </p>
              ) : (
                <p className="text-[11px] text-rose-800 leading-relaxed">
                  Maksimalno <strong>2-3 šoljice kafe dnevno</strong> uz obaveznu čašu vode. Kafu pijte bez šećera i <strong>OBAVEZNO bez mleka!</strong> Mleko u kafi stvara teške visceralne masti i holesterol.
                </p>
              )}
            </div>
          </div>

          <div className="bg-theme-accent-light/60 border border-theme-accent-border/30 p-6 rounded-2xl space-y-3">
            <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
              🌱 {isEn ? 'Morning Detox & Supplements' : 'Jutarnji detoks i suplementi'}
            </h4>
            {isEn ? (
              <p className="text-xs text-stone-600 leading-relaxed">
                Always start your day with a morning detox: alternately <strong>for two days drink cherry stem tea or horsetail tea (horsetail is an outstanding natural remedy for urinary tract inflammation and expelling excess fluid)</strong> with vitamin C after waking up, and for the next <strong>two days drink Aloe Vera syrup</strong> (2 tablespoons dissolved in 150ml of lukewarm water).
              </p>
            ) : (
              <p className="text-xs text-stone-600 leading-relaxed">
                Dan obavezno započnite jutarnjim detoksom: naizmenično <strong>dva dana pijte čaj od peteljki trešnje ili čaj od rastavića (rastavić je izvanredan prirodni lek kod upale mokraćnih kanala i za izbacivanje viška tečnosti)</strong> sa vitaminom C nakon buđenja, a naredna <strong>dva dana pijte sirup od Aloja Vere</strong> (2 supene kašike rastvorene u 150ml mlake vode).
              </p>
            )}
            <div className="flex flex-wrap gap-4 pt-2">
              <span className="bg-white px-3 py-1.5 rounded-xl border border-stone-200 text-[10px] font-bold text-stone-700">
                {isEn ? '💊 Vitamin C in tablets (500mg daily)' : '💊 Vitamin C u tabletama (500mg dnevno)'}
              </span>
              <span className="bg-white px-3 py-1.5 rounded-xl border border-stone-200 text-[10px] font-bold text-stone-700">
                {isEn ? '💊 Magnesium Citrate Direct (1-2 sachets, 400mg)' : '💊 Magnezijum Citrat Direkt (1-2 kesice, 400mg)'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 3. RITAM OBROKA */}
      {activeSubTab === 'ritam' && (
        <div className="bg-white border border-stone-100 p-6 md:p-8 rounded-[2rem] space-y-6 animate-fade-in" id="guide-ritam-content">
          <div className="max-w-2xl">
            <h3 className="font-display font-bold text-xl text-stone-950">
              {isEn ? 'Precise Timing and Rhythm for Maximum Metabolism' : 'Precizna satnica i ritam za maksimalan metabolizam'}
            </h3>
            <p className="text-stone-500 text-xs mt-1">
              {isEn ? 'The rhythm of meals is just as important as the choice of healthy foods themselves!' : 'Ritam obroka je podjednako važan kao i sam izbor zdravih namirnica!'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-stone-50 p-4 rounded-2xl">
                <div className="w-10 h-10 bg-theme-primary text-theme-accent rounded-xl flex items-center justify-center font-bold text-sm shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Breakfast after waking up' : 'Doručak nakon buđenja'}</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {isEn 
                      ? 'Eat breakfast at the latest within the first or second hour of waking up to activate metabolic processes.'
                      : 'Doručak pojedite najkasnije u prvom ili drugom satu nakon buđenja kako biste aktivirali metaboličke procese.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-stone-50 p-4 rounded-2xl">
                <div className="w-10 h-10 bg-theme-primary text-theme-accent rounded-xl flex items-center justify-center font-bold text-sm shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">{isEn ? 'The Magic of 3.45 to 4 Hours Spacing' : 'Magija od 3.45 do 4 sata razmaka'}</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {isEn 
                      ? 'The most important rule is not to eat anything before at least 3.45h to 4h have passed since finishing your previous meal!'
                      : 'Najvažnije pravilo je da ne jedete ništa pre nego što prođe minimalno 3.45h do 4h od završetka prethodnog obroka!'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-stone-50 p-4 rounded-2xl">
                <div className="w-10 h-10 bg-theme-primary text-theme-accent rounded-xl flex items-center justify-center font-bold text-sm shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Lunch by 6:00 PM' : 'Ručak do 18:00h'}</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {isEn 
                      ? 'Eat lunch no later than 6 PM. If your lunch falls later, take a light dinner instead of lunch to protect your digestion.'
                      : 'Ručak pojedite najkasnije do 18h. Ukoliko vaš ručak pada kasnije, uzmite laganu večeru umesto ručka kako biste sačuvali stomak.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-stone-50 p-4 rounded-2xl">
                <div className="w-10 h-10 bg-theme-primary text-theme-accent rounded-xl flex items-center justify-center font-bold text-sm shrink-0">4</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Dinner by 9:00 PM' : 'Večera do 21:00h'}</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {isEn 
                      ? 'Dinner is eaten no later than 9 PM. If you stay awake long and dinner passes, eat a night snack instead of a heavy dinner.'
                      : 'Večera se jede najkasnije do 21h. Ako ostanete budni dugo i večera prođe, pojesti noćnu užinu umesto teške večere.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-stone-50 p-4 rounded-2xl">
                <div className="w-10 h-10 bg-theme-primary text-theme-accent rounded-xl flex items-center justify-center font-bold text-sm shrink-0">5</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Nothing 2 Hours Before Sleep' : 'Ništa 2 sata pre spavanja'}</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {isEn 
                      ? 'At least 2 hours before going to sleep, do not ingest any food or caloric drinks. Only pure water in sips is allowed.'
                      : 'Minimum 2 sata pre odlaska na spavanje ne unosite nikakvu hranu niti kalorične napitke. Dozvoljena je samo čista voda u gutljajima.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-stone-50 p-4 rounded-2xl">
                <div className="w-10 h-10 bg-theme-primary text-theme-accent rounded-xl flex items-center justify-center font-bold text-sm shrink-0">6</div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Weight Measurement' : 'Merenje težine'}</h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    {isEn 
                      ? 'Perform control weight measurements strictly every 7 days, in the morning immediately after waking up and on an empty stomach for 100% accuracy.'
                      : 'Kontrolno merenje obavljajte striktno na svakih 7 dana, ujutru odmah nakon buđenja i to na prazan želudac radi stopostotne preciznosti.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. DOZVOLJENO I ZABRANJENO KOMBINOVANJE */}
      {activeSubTab === 'kombinacije' && (
        <div className="bg-white border border-stone-100 p-6 md:p-8 rounded-[2rem] space-y-6 animate-fade-in" id="guide-kombinacije-content">
          <div className="max-w-2xl">
            <h3 className="font-display font-bold text-xl text-stone-950">
              {isEn ? 'Basic Rules of Chemical Food Pairing' : 'Osnovna pravila hemijskog slaganja namirnica'}
            </h3>
            <p className="text-stone-500 text-xs mt-1">
              {isEn ? 'Metabolism processes food best when chemical reactions are balanced.' : 'Metabolizam najbolje prerađuje hranu kada su hemijske reakcije uravnotežene.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-rose-100 bg-rose-50/20 p-6 rounded-3xl space-y-4">
              <h4 className="font-bold text-rose-900 text-xs uppercase tracking-wider flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-rose-600" /> {isEn ? 'Strictly forbidden combinations:' : 'Strogo zabranjene kombinacije:'}
              </h4>
              <ul className="space-y-3.5 text-xs text-stone-700 leading-relaxed">
                <li className="flex gap-2 items-start">
                  <span className="text-rose-500 shrink-0 font-bold">🚨</span>
                  {isEn ? (
                    <span><strong>Dairy products + Eggs:</strong> Never eat them in the same meal (e.g., cottage cheese with scrambled eggs is forbidden).</span>
                  ) : (
                    <span><strong>Mlečni proizvodi + Jaja:</strong> Nikada ih ne jedite u istom obroku (npr. sir sa kajganom je zabranjen).</span>
                  )}
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-rose-500 shrink-0 font-bold">🚨</span>
                  {isEn ? (
                    <span><strong>Dairy products + Meat or Fish:</strong> Proteins from milk and meat/fish strain and drastically slow down digestion.</span>
                  ) : (
                    <span><strong>Mlečni proizvodi + Meso ili Riba:</strong> Belančevine iz mleka i mesa/ribe opterećuju i drastično usporavaju probavu.</span>
                  )}
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-rose-500 shrink-0 font-bold">🚨</span>
                  {isEn ? (
                    <span><strong>Mushrooms + Any protein:</strong> Mushrooms are never combined with meat, eggs, or dairy products.</span>
                  ) : (
                    <span><strong>Pečurke + Bilo koji protein:</strong> Pečurke se nikada ne kombinuju sa mesom, jajima niti mlečnim proizvodima.</span>
                  )}
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-rose-500 shrink-0 font-bold">🚨</span>
                  {isEn ? (
                    <span><strong>Fruit + Anything else:</strong> Eat fruit exclusively on its own as a separate snack, never immediately before or after a main meal.</span>
                  ) : (
                    <span><strong>Voće + Bilo šta drugo:</strong> Voće jedite isključivo samostalno kao užinu, nikako neposredno pre ili nakon glavnog jela.</span>
                  )}
                </li>
              </ul>
            </div>

            <div className="border border-theme-accent-border/30 bg-theme-accent-light/20 p-6 rounded-3xl space-y-4">
              <h4 className="font-bold text-theme-primary text-xs uppercase tracking-wider flex items-center gap-2">
                <Check className="w-4 h-4 text-theme-primary" /> {isEn ? 'Recommended and beneficial combinations:' : 'Preporučene i blagotvorne kombinacije:'}
              </h4>
              <ul className="space-y-3.5 text-xs text-stone-700 leading-relaxed">
                <li className="flex gap-2 items-start">
                  <span className="text-theme-primary shrink-0 font-bold">✔</span>
                  {isEn ? (
                    <span><strong>Lean meat / fish + Green vegetables:</strong> The best and lightest combination for fast weight reduction results.</span>
                  ) : (
                    <span><strong>Nemasno meso / riba + Zeleno povrće:</strong> Najbolja i najlakša kombinacija za brze rezultate mršavljenja.</span>
                  )}
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-theme-primary shrink-0 font-bold">✔</span>
                  {isEn ? (
                    <span><strong>Oats + Water + Fruit:</strong> A powerful, nutritious, and extremely light breakfast for stable energy without bloating.</span>
                  ) : (
                    <span><strong>Ovsene pahuljice + Voda + Voće:</strong> Moćan, hranljiv i izuzetno lagan doručak za energiju bez nadutosti.</span>
                  )}
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-theme-primary shrink-0 font-bold">✔</span>
                  {isEn ? (
                    <span><strong>Eggs + Steamed vegetables:</strong> Steam vegetables first in a splash of water, then add eggs over gentle heat.</span>
                  ) : (
                    <span><strong>Jaja + Izdinstano povrće:</strong> Prvo izdinstajte povrće na kapi vode, a potom dodajte jaja na tihoju vatri.</span>
                  )}
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-theme-primary shrink-0 font-bold">✔</span>
                  {isEn ? (
                    <span><strong>Cooked polenta + Sour milk:</strong> A homemade light breakfast that protects and restores the stomach lining.</span>
                  ) : (
                    <span><strong>Kuvana palenta + Kiselo mleko:</strong> Domaći lagani doručak koji štiti i obnavlja sluzokožu želuca.</span>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 5. PREPORUKE ZA PUT */}
      {activeSubTab === 'put' && (
        <div className="space-y-8 animate-fade-in" id="guide-put-content">
          
          {/* Top Banner */}
          <div className="bg-amber-50/50 border border-amber-200/60 p-6 rounded-[2rem] flex flex-col md:flex-row gap-5 items-start">
            <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center shrink-0 text-2xl text-amber-600">
              ✈️
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-stone-900 text-lg">
                {isEn ? 'Travel and Restaurant Guidelines' : 'Preporuke za put i restorane'}
              </h3>
              <p className="text-stone-600 text-xs leading-relaxed">
                {isEn 
                  ? 'When you are unable to strictly follow your planned menu due to travel or staying at a hotel/restaurant, adhere to these golden rules and choose one of the allowed food combinations below.'
                  : 'Kada niste u mogućnosti da se striktno pridržavate planiranog jelovnika zbog puta ili boravka u hotelu/restoranu, pridržavajte se ovih zlatnih pravila i odaberite neku od dozvoljenih kombinacija namirnica u nastavku.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left side: Zlatna Pravila */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display font-extrabold text-stone-900 text-base flex items-center gap-2">
                <span className="text-theme-primary">🧭</span> {isEn ? '7 Golden Rules on the Road' : '7 zlatnih pravila na putu'}
              </h3>
              
              <div className="grid grid-cols-1 gap-3">
                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex gap-3.5 items-start shadow-xs hover:border-stone-200/80 transition-all duration-200">
                  <div className="w-8 h-8 rounded-xl bg-theme-accent-light text-theme-primary font-extrabold text-xs flex items-center justify-center shrink-0">1</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Morning detox is mandatory' : 'Jutarnji detoks je obavezan'}</h4>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {isEn 
                        ? 'Always start your day with a detox - drink freshly squeezed juice or tea immediately after waking up.'
                        : 'Dan uvek započnite detoksom — popijte sveže ceđeni sok ili čaj odmah nakon buđenja.'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex gap-3.5 items-start shadow-xs hover:border-stone-200/80 transition-all duration-200">
                  <div className="w-8 h-8 rounded-xl bg-theme-accent-light text-theme-primary font-extrabold text-xs flex items-center justify-center shrink-0">2</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Breakfast is always the first meal' : 'Doručak je uvek prvi obrok'}</h4>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {isEn 
                        ? 'Regardless of when you wake up (earlier or later), eat breakfast in the first hour or two after waking up.'
                        : 'Bez obzira kada ustanete (ranije ili kasnije), doručak pojedite u prvih sat do dva nakon buđenja.'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex gap-3.5 items-start shadow-xs hover:border-stone-200/80 transition-all duration-200">
                  <div className="w-8 h-8 rounded-xl bg-theme-accent-light text-theme-primary font-extrabold text-xs flex items-center justify-center shrink-0">3</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Rhythm of 3.5h to 4h spacing' : 'Ritam na 3.5h do 4h razmaka'}</h4>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {isEn 
                        ? 'Eat each subsequent meal strictly 3.5h to 4h from the previous one. Time is measured from the moment you finish your meal, not from the start!'
                        : 'Svaki sledeći obrok jedite striktno 3.5h do 4h od prethodnog. Vreme se meri od trenutka kada završite obrok, a ne od početka!'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex gap-3.5 items-start shadow-xs hover:border-stone-200/80 transition-all duration-200">
                  <div className="w-8 h-8 rounded-xl bg-theme-accent-light text-theme-primary font-extrabold text-xs flex items-center justify-center shrink-0">4</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Never shorten the time between meals' : 'Nikada ne skraćujte vreme između obroka'}</h4>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {isEn 
                        ? 'Most importantly, do not eat less than 3.5h since the previous meal. It is better to let more than 4-4.5h pass than to shorten the time!'
                        : 'Najvažnije je da ne jedete na manje od 3.5h od prethodnog obroka. Bolje je da prođe više od 4-4.5h nego da se vreme skrati!'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex gap-3.5 items-start shadow-xs hover:border-stone-200/80 transition-all duration-200">
                  <div className="w-8 h-8 rounded-xl bg-theme-accent-light text-theme-primary font-extrabold text-xs flex items-center justify-center shrink-0">5</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Restaurant Rules: No Oil and Frying' : 'Restoranska pravila: Bez ulja i prženja'}</h4>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {isEn 
                        ? 'Always request that your meal be prepared without oil. Soy sauce, balsamic, or regular vinegar must not be used! Never eat fried or battered food!'
                        : 'Obavezno napomenite da jelo bude pripremljeno bez ulja. Soja sos, balzamiko ili obično sirće nikako ne koristite! Nikako ne jedite prženo i pohovano!'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex gap-3.5 items-start shadow-xs hover:border-stone-200/80 transition-all duration-200">
                  <div className="w-8 h-8 rounded-xl bg-theme-accent-light text-theme-primary font-extrabold text-xs flex items-center justify-center shrink-0">6</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Skipping Snacks and Dinner' : 'Preskakanje užine i večere'}</h4>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {isEn 
                        ? 'You can always skip the snack and have a night snack. If you are not hungry, feel free to skip dinner! Eat lunch by 6 PM at the latest!'
                        : 'Užinu možete uvek preskočiti pa pojesti noćnu užinu. Ako niste gladni, slobodno nemojte večerati! Ručak pojedite najkasnije do 18h!'}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-100 p-4 rounded-2xl flex gap-3.5 items-start shadow-xs hover:border-stone-200/80 transition-all duration-200">
                  <div className="w-8 h-8 rounded-xl bg-theme-accent-light text-theme-primary font-extrabold text-xs flex items-center justify-center shrink-0">7</div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">{isEn ? 'Daily Fluid Intake of 3l' : 'Dnevni unos tečnosti od 3l'}</h4>
                    <p className="text-[11px] text-stone-500 leading-relaxed">
                      {isEn 
                        ? 'Consume at least 3 liters of fluids: 1l of tea, 1l of freshly squeezed juices, and 1l of still water. Always drink slowly, in sips.'
                        : 'Unosite minimalno 3 litra tečnosti: 1l čaja, 1l ceđenih sokova i 1l negazirane vode. Tečnost uvek pijte polako, u gutljajima.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Izbor i kombinacija namirnica po obrocima */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-display font-extrabold text-stone-900 text-base flex items-center gap-2">
                <span className="text-theme-accent bg-theme-primary p-1.5 rounded-lg text-sm">🍽️</span> {isEn ? 'Meal Food Selection' : 'Izbor namirnica po obrocima'}
              </h3>

              {/* Meal Selector Tabs inside Travel */}
              <div className="bg-stone-100/80 p-1.5 rounded-2xl grid grid-cols-5 gap-1">
                {[
                  { id: 'dorucak', label: isEn ? 'Breakfast' : 'Doručak', icon: '🍳' },
                  { id: 'uzina', label: isEn ? 'Snack' : 'Užina', icon: '🍎' },
                  { id: 'rucak', label: isEn ? 'Lunch' : 'Ručak', icon: '🥩' },
                  { id: 'vecera', label: isEn ? 'Dinner' : 'Večera', icon: '🥗' },
                  { id: 'nocna', label: isEn ? 'Night' : 'Noćna', icon: '🌙' }
                ].map(meal => (
                  <button
                    key={meal.id}
                    id={`travel-meal-tab-${meal.id}`}
                    onClick={() => setSelectedTravelMeal(meal.id as any)}
                    className={`py-2 px-1 rounded-xl text-center flex flex-col items-center justify-center gap-0.5 transition ${
                      selectedTravelMeal === meal.id 
                        ? 'bg-white text-theme-primary font-extrabold shadow-xs border border-stone-200/50' 
                        : 'text-stone-500 hover:text-stone-900 font-bold text-[10px]'
                    }`}
                  >
                    <span className="text-sm">{meal.icon}</span>
                    <span className="text-[9px] uppercase tracking-wider hidden sm:inline">{meal.label}</span>
                  </button>
                ))}
              </div>

              {/* Meal choices render block */}
              <div className="bg-white border border-stone-100 rounded-3xl p-5 space-y-4 shadow-sm min-h-[300px] flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center border-b border-stone-100 pb-3 mb-3">
                    <span className="text-[10px] font-extrabold text-theme-primary bg-theme-accent-light px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {selectedTravelMeal === 'dorucak' && (isEn ? 'Breakfast (First hour after waking up)' : 'Doručak (U prvom satu nakon buđenja)')}
                      {selectedTravelMeal === 'uzina' && (isEn ? 'Snack (3.5 - 4h after breakfast)' : 'Užina (Na 3.5 - 4h od doručka)')}
                      {selectedTravelMeal === 'rucak' && (isEn ? 'Lunch (3.5 - 4h after snack, by 6:00 PM)' : 'Ručak (Na 3.5 - 4h od užine, do 18h)')}
                      {selectedTravelMeal === 'vecera' && (isEn ? 'Dinner (3.5 - 4h after lunch)' : 'Večera (Na 3.5 - 4h od ručka)')}
                      {selectedTravelMeal === 'nocna' && (isEn ? 'Night Snack (As needed)' : 'Noćna užina (Po potrebi)')}
                    </span>
                  </div>

                  {selectedTravelMeal === 'dorucak' && (
                    <ul className="space-y-2.5 text-xs text-stone-700">
                      {(isEn ? [
                        'Whole grain sandwich 🥪',
                        'Low-fat cheese or yogurt + whole grain bread + salad 🧀',
                        'Chicken or turkey breast + whole grain bread + salad 🍗',
                        'Omlet or 1-2 soft boiled eggs + 2-4 egg whites + whole grain bread + salad 🍳',
                        'Oatmeal + fruit mix 🥣',
                        'Cornbread or polenta + low-fat cheese / sour milk / yogurt 🥧',
                        'Tuna + whole grain bread + salad 🐟',
                        'Sardines + bread + salad 🐟',
                        'Jam with fructose + whole grain bread + tea 🍯'
                      ] : [
                        'Integralni sendvič 🥪',
                        'Nemasni sir ili jogurt + integralni hleb + salata 🧀',
                        'Pileća ili ćureća prsa + integralni hleb + salata 🍗',
                        'Omlet ili meko kuvana 1-2 jajeta + 2-4 belanaca + int. hleb + salata 🍳',
                        'Ovsene pahuljice + voćni mix 🥣',
                        'Proja ili palenta + nemasni sir / kiselo mleko / jogurt 🥧',
                        'Tunjevina + integralni hleb + salata 🐟',
                        'Sardina + hleb + salata 🐟',
                        'Džem sa fruktozom + integralni hleb + čaj 🍯'
                      ]).map((item, i) => (
                        <li key={i} className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {selectedTravelMeal === 'uzina' && (
                    <div className="space-y-3 text-xs text-stone-700 leading-relaxed">
                      <p className="font-semibold text-stone-900">{isEn ? 'Fruit choice or light soup:' : 'Voćni izbor ili lagana supa:'}</p>
                      <ul className="space-y-2">
                        <li className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">🍎</span>
                          {isEn ? (
                            <span><strong>Fresh fruit of choice:</strong> Apple, pear, orange, mandarin, kiwi, raspberries, blackberries, blueberries, strawberries.</span>
                          ) : (
                            <span><strong>Sveže voće po izboru:</strong> Jabuka, kruška, pomorandža, mandarina, kivi, maline, kupine, borovnice, jagode.</span>
                          )}
                        </li>
                        <li className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">🥤</span>
                          <span>{isEn ? 'You can also make a fruit yogurt, shake, or smoothie according to your usual menu recipe.' : 'Možete napraviti i voćni jogurt, šejk ili smuti prema vašem uobičajenom receptu iz jelovnika.'}</span>
                        </li>
                        <li className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">🥣</span>
                          <span>{isEn ? 'For the first snack, you can also have a warm clear soup or a light vegetable potage if it suits you better.' : 'Za prvu užinu možete uzeti i toplu bistru supu ili lagani potaž od povrća ukoliko vam više odgovara.'}</span>
                        </li>
                      </ul>
                    </div>
                  )}

                  {selectedTravelMeal === 'rucak' && (
                    <div className="space-y-3 text-xs text-stone-700 leading-relaxed">
                      <p className="font-semibold text-stone-900">{isEn ? 'Select one of the following options at the restaurant:' : 'Odaberite jednu od sledećih opcija u restoranu:'}</p>
                      <ul className="space-y-2">
                        <li className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">🥩</span>
                          {isEn ? (
                            <span><strong>Lean meat of choice:</strong> Chicken/turkey breast, beef, or veal + steamed or grilled vegetables (zucchini, pepper, eggplant, broccoli, cauliflower, Swiss chard, spinach) + fresh salad.</span>
                          ) : (
                            <span><strong>Nemasno meso po želji:</strong> Pileće/ćureće belo meso, junetina ili teletina + bareno ili grilovano povrće (tikvice, paprika, patlidžan, brokoli, karfiol, blitva, spanać) + sveža salata.</span>
                          )}
                        </li>
                        <li className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">🐟</span>
                          {isEn ? (
                            <span><strong>Lean fish of choice:</strong> Trout, hake, sea bass, sea bream, or redfish + grilled vegetables + salad.</span>
                          ) : (
                            <span><strong>Nemasna riba po želji:</strong> Pastrmka, oslić, brancin, orada ili škarpina + grilovano povrće + salata.</span>
                          )}
                        </li>
                        <li className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">🥗</span>
                          <span>{isEn ? 'Caesar salad, beef steak salad, or tuna salad (prepared without mayonnaise dressings and oil).' : 'Cezar salata, biftek salata ili tuna salata (pripremljene bez dresinga od majoneza i ulja).'}</span>
                        </li>
                        <li className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">🥦</span>
                          <span>{isEn ? 'Grilled mixed vegetables (500g) + abundant fresh salad.' : 'Grilovano mešano povrće (500g) + obilna sveža salata.'}</span>
                        </li>
                      </ul>
                      <div className="bg-amber-50 border border-amber-100 p-3 rounded-xl mt-3 text-[11px] text-amber-900 flex gap-2">
                        <span className="text-base">⚠️</span>
                        <span>{isEn ? 'With lunch you can choose any vegetables you want, just' : 'Uz ručak možete birati povrće koje želite, samo'} <strong className="font-bold">{isEn ? 'do not eat potatoes or processed carrots' : 'nemojte jesti krompir i obrađenu šargarepu'}</strong>.</span>
                      </div>
                    </div>
                  )}

                  {selectedTravelMeal === 'vecera' && (
                    <ul className="space-y-2.5 text-xs text-stone-700">
                      {(isEn ? [
                        'Lean meat + abundant fresh salad 🥩',
                        'Lean fish + salad 🐟',
                        'Yogurt or low-fat cheese + salad 🥛',
                        'Egg whites (boiled or steamed) + salad 🍳',
                        'Rich meal salad (chicken/tuna without oily dressings) 🥗',
                        'Grilled vegetables + salad 🥦',
                        'Warm vegetable potage + 10 almonds + salad 🥣🥜'
                      ] : [
                        'Nemasno meso + obilna sveža salata 🥩',
                        'Nemasna riba + salata 🐟',
                        'Jogurt ili nemasni sir + salata 🥛',
                        'Belanca (barena ili na pari) + salata 🍳',
                        'Bogata obrok salata (piletina/tuna bez masnih dresinga) 🥗',
                        'Grilovano povrće + salata 🥦',
                        'Topli potaž od povrća + 10 badema + salata 🥣🥜'
                      ]).map((item, i) => (
                        <li key={i} className="flex gap-2.5 items-start">
                          <span className="text-theme-primary shrink-0 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {selectedTravelMeal === 'nocna' && (
                    <div className="space-y-3">
                      <p className="text-xs text-stone-500 italic leading-relaxed">
                        {isEn 
                          ? 'Night snack is taken as needed (3.5-4h after finished dinner or instead of dinner if you go to bed late):'
                          : 'Noćna užina se uzima po potrebi (na 3.5-4h od završene večere ili umesto večere ukoliko ležete kasno):'}
                      </p>
                      <ul className="space-y-2.5 text-xs text-stone-700">
                        {(isEn ? [
                          'Yogurt + fresh salad 🥛',
                          'Sour milk + salad 🥛',
                          'Lean meat + salad 🥩',
                          'Lean fish + salad 🐟',
                          'Tuna / sardine + salad 🐟',
                          'Beef prosciutto / chicken breast + salad 🍖'
                        ] : [
                          'Jogurt + sveža salata 🥛',
                          'Kiselo mleko + salata 🥛',
                          'Nemasno meso + salata 🥩',
                          'Nemasna riba + salata 🐟',
                          'Tunjevina / sardina + salata 🐟',
                          'Goveđa pršuta / pileća prsa + salata 🍖'
                        ]).map((item, i) => (
                          <li key={i} className="flex gap-2.5 items-start">
                            <span className="text-theme-primary shrink-0 font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Banner inside Card */}
                <div className="border-t border-stone-100 pt-4 mt-4 space-y-2">
                  <div className="bg-rose-50 border border-rose-100 p-3 rounded-2xl text-[10px] text-rose-900 font-semibold leading-relaxed flex gap-2 items-center">
                    <span className="text-lg">⏰</span>
                    <span>
                      {isEn 
                        ? 'It is only crucial that at least 2 hours pass from your last meal (dinner or night snack if you had one) until sleep!'
                        : 'Bitno je samo da od poslednjeg obroka (večere ili noćne užine ako ste je imali) do spavanja prođe minimum 2 sata!'}
                    </span>
                  </div>
                  <div className="text-center text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                    {isEn ? 'Keep portion sizes same as in your regular menu.' : 'Količine porcija neka vam budu kao u redovnom jelovniku.'}
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      )}

      {/* 6. INTERAKTIVNI PROVERIVAČ (KOMBINATOR) */}
      {activeSubTab === 'detektiv' && (
        <div className="bg-white border border-stone-100 p-6 md:p-8 rounded-[2rem] space-y-6 animate-fade-in" id="guide-detektiv-content">
          <div className="max-w-2xl">
            <h3 className="font-display font-bold text-xl text-stone-950">
              {isEn ? 'Food Combinator — Check Your Meal Correctness' : 'Kombinator Hrane — Proveri ispravnost obroka'}
            </h3>
            <p className="text-stone-500 text-xs mt-1">
              {isEn 
                ? 'Select two ingredients you plan to eat together in the same meal and find out if it is allowed according to the recommended nutritional combining rules.'
                : 'Izaberite dve namirnice koje planirate da pojedete zajedno u istom obroku i saznajte da li je to dozvoljeno prema preporučenim nutricionističkim pravilima kombinovanja.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
            
            {/* Input Selection */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-700">
                  {isEn ? 'Choose the first food (A):' : 'Izaberi prvu namirnicu (A):'}
                </label>
                <select
                  id="select-food-a"
                  value={selectedFoodA}
                  onChange={(e) => {
                    setSelectedFoodA(e.target.value);
                    setCombResult(null);
                  }}
                  className="w-full bg-stone-50 hover:bg-stone-100/50 border border-stone-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-theme-primary"
                >
                  {FOODS_LIST.map((food, i) => (
                    <option key={i} value={food}>{isEn ? FOODS_LIST_EN[i] : food}</option>
                  ))}
                </select>
              </div>

              <div className="text-center text-stone-400 font-bold text-xs">
                {isEn ? '➕ WITH ➕' : '➕ SA ➕'}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-700">
                  {isEn ? 'Choose the second food (B):' : 'Izaberi drugu namirnicu (B):'}
                </label>
                <select
                  id="select-food-b"
                  value={selectedFoodB}
                  onChange={(e) => {
                    setSelectedFoodB(e.target.value);
                    setCombResult(null);
                  }}
                  className="w-full bg-stone-50 hover:bg-stone-100/50 border border-stone-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-theme-primary"
                >
                  {FOODS_LIST.map((food, i) => (
                    <option key={i} value={food}>{isEn ? FOODS_LIST_EN[i] : food}</option>
                  ))}
                </select>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  id="check-combination-btn"
                  onClick={checkCombination}
                  className="bg-theme-primary hover:bg-theme-primary-hover active:scale-95 text-white font-bold px-6 py-3 rounded-xl text-xs transition shadow-sm"
                >
                  {isEn ? '⚡ Check Chemical Compatibility of the Meal' : '⚡ Proveri hemijsku usklađenost obroka'}
                </button>
              </div>
            </div>

            {/* Verification Result Display */}
            <div className="flex items-center justify-center min-h-[180px]">
              {combResult ? (
                <div className={`w-full p-6 rounded-3xl border text-center space-y-3 animate-fade-in ${
                  combResult.allowed 
                    ? 'bg-theme-accent-light border-theme-accent-border/30 text-theme-primary' 
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}>
                  <div className="flex justify-center">
                    <span className="text-4xl">{combResult.allowed ? '✅' : '❌'}</span>
                  </div>
                  <h4 className="font-display font-extrabold text-base">
                    {combResult.allowed 
                      ? (isEn ? 'ALLOWED COMBINATION!' : 'DOZVOLJENA KOMBINACIJA!') 
                      : (isEn ? 'FORBIDDEN COMBINATION!' : 'ZABRANJENA KOMBINACIJA!')}
                  </h4>
                  <p className="text-[11px] font-semibold">
                    {combResult.foodA} + {combResult.foodB}
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed border-t border-stone-200/50 pt-2 font-medium">
                    {combResult.reason}
                  </p>
                </div>
              ) : (
                <div className="bg-stone-50 border border-stone-200/60 p-6 rounded-3xl text-center text-stone-400 space-y-2 w-full">
                  <p className="text-3xl">⚖️</p>
                  <p className="text-xs font-medium">
                    {isEn 
                      ? 'Select foods and click the button to find out if they can be chemically combined in one meal according to the diet program.'
                      : 'Izaberite namirnice i kliknite na dugme da saznate da li se one hemijski smeju kombinovati u jednom obroku prema programu ishrane.'}
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
