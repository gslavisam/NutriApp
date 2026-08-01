import React, { useState } from 'react';
import { X, Clock, Droplets, Heart, Sparkles, CheckCircle2, AlertTriangle, HelpCircle, Utensils, Apple, Coffee } from 'lucide-react';

interface MMProgramRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: 'sr' | 'en';
}

export const MM_FOOD_TABLE = [
  {
    category: 'Žitarice i hleb',
    allowed: 'Integralni pšenični hleb (T-1100 do T-1600), domaći hleb po receptu, Tonus, Premia integralni, dvopek, ovsene pahuljice, pirinač, kinoa, proso.',
    forbidden: 'Belo brašno (Tip 500) i svi pekarski proizvodi od belog brašna.',
    guidelines: 'Pahuljice za doručak: 4 kašike preliti sa 100-120ml vrele vode, ostaviti 3-5 min da omekšaju.'
  },
  {
    category: 'Meso i suhomesnato',
    allowed: 'Pileće belo meso, ćuretina (prsa), teletina i junetina od boot-a. Pileća/ćureća prsa, goveđa pršuta, praška šunka, pršuta.',
    forbidden: 'Svinjetina, jagnjetina, pileći/ćureći batak i karabatak. Masna suhomesnata roba.',
    guidelines: 'Priprema bez ulja: na pari, na roštilju, u vodi, u foliji, na teflonu/grilu ili zapečeno u rerni. Čitati etikete (izbegavati E-aditive).'
  },
  {
    category: 'Riba',
    allowed: 'Nemasna morska i rečna riba: brancin, škarpina, orada, smuđ, pastrmka, oslić. Tunjevina u sopstvenom soku (npr. Rio Mare bela konzerva, Eva, Premia).',
    forbidden: 'Masne ribe, tunjevina u biljnom/suncokretovom ulju.',
    guidelines: 'Obavezno skinuti i odstraniti kožicu (zbog visokog holesterola). Tunjevninu uvek dobro ocediti.'
  },
  {
    category: 'Jaja',
    allowed: 'Belanca (neograničeno/preporučljivo), cela jaja (ograničeno žumance zbog holesterola).',
    forbidden: 'Prženje na suncokretovom ulju ili svinjskoj masti.',
    guidelines: 'Omlet spremati bez ulja (na teflonu ili sa malo vode) ili jesti meko kuvana jaja. Ako spremate sa povrćem, prvo izdinstati povrće na vodi pa dodati jaja.'
  },
  {
    category: 'Mlečni proizvodi',
    allowed: 'Jogurt do 1% mm (Balans, Balans Protein), kefir 0.5% mm, kiselo mleko 2.8% mm, mladi posni sir (President 5.5% mm, Ella sir).',
    forbidden: 'Tvrdi i masni sirevi, kačkavalj, punomasni proizvodi, pavlaka, kajmak, industrijski voćni jogurti, životinjsko i biljno mleko (kokos, soja).',
    guidelines: 'Koristiti isključivo navedene nemasne i fermentisane mlečne proizvode sa probioticima.'
  },
  {
    category: 'Voće',
    allowed: 'Jabuke, kruške, breskve, kajsije, maline, višnje, trešnje, borovnice, jagode, pomorandže, mandarine (sveže ili smrznuto).',
    forbidden: 'Voćne salate sa šlagom. Banane, grožđe, lubenica i dinja (dozvoljene samo kada su navedene u jelovniku).',
    guidelines: 'Voće konzumirati najkasnije do 18:00h. Voće se ne jede kao dezert, već kao zaseban obrok/užina po planu.'
  },
  {
    category: 'Povrće i salate',
    allowed: 'Prilozi: Paprika, plavi patlidžan, brokoli, karfiol, blitva, spanać, prokelj, kelj. Neograničene salate: Krastavac, zelena salata, radić, kupus, iceberg, rukola, celer, rotkvice, paprika. Ograničene salate (300-500g/dan): Cvekla, šargarepa, paradajz.',
    forbidden: 'Krompir (skrob) – osim ako nije navedeno u recepturi. Turšija, kiseli krastavčići i industrijska zimnica.',
    guidelines: 'Povrće kratko bariti na pari ili blanširati (3-5 min) radi očuvanja C vitamina. Dresing za salatu: Obavezno kašika lana/čia semenki + maslinovo ulje + jabukovo sirće (ili limun) + kalijumova so.'
  },
  {
    category: 'Masti, ulja i začini',
    allowed: 'Maslinovo i laneno ulje (termički neobrađeno). Sveži začini (peršun, celer, mirođija, origano, kurkuma, majčina dušica), Začin IN, Kulinat natur, senf, kalijumova so, jabukovo sirće, limun, agave sirup.',
    forbidden: 'Suncokretovo ulje, svinjska mast, beli i žuti šećer, med, obična so, obično sirće, biber, aleva paprika, industrijska vegeta.',
    guidelines: 'Začine dodavati na samom kraju pripreme. Klasična zaprška (brašno/ulje/mast) je strogo zabranjena. Jela zgušnjavati pečenjem/krčkanjem u rerni.'
  }
];

export default function MMProgramRulesModal({ isOpen, onClose, language = 'sr' }: MMProgramRulesModalProps) {
  const [activeTab, setActiveTab] = useState<'ritam' | 'hidratacija' | 'slatkis' | 'tabela' | 'saveti'>('ritam');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-md p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-stone-200 my-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white p-6 relative shrink-0">
          <button 
            onClick={onClose}
            className="absolute top-5 right-5 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition"
            title="Zatvori"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-400/20 text-emerald-300 text-[10px] uppercase font-extrabold px-3 py-1 rounded-full border border-emerald-400/30 tracking-wider">
              Zvanični Priručnik & Vodič
            </span>
            <span className="bg-amber-400/20 text-amber-300 text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full border border-amber-400/30">
              MM Program Ishrane
            </span>
          </div>

          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white">
            Opšta Pravila Ishrane, Ritam & Preporuke 📋
          </h2>
          <p className="text-emerald-100/90 text-xs mt-1 max-w-2xl">
            Sve smernice o tajmingu obroka, hidrataciji, detoksikaciji, kontroli apetita i dozvoljenim namirnicama na jednom mestu.
          </p>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-stone-200 bg-stone-50 overflow-x-auto px-4 pt-3 gap-2 scrollbar-thin shrink-0">
          <button
            onClick={() => setActiveTab('ritam')}
            className={`pb-3 px-3.5 text-xs font-extrabold flex items-center gap-1.5 border-b-2 whitespace-nowrap transition ${
              activeTab === 'ritam'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Clock className="w-4 h-4" /> 1. Ritam Obroka
          </button>

          <button
            onClick={() => setActiveTab('hidratacija')}
            className={`pb-3 px-3.5 text-xs font-extrabold flex items-center gap-1.5 border-b-2 whitespace-nowrap transition ${
              activeTab === 'hidratacija'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Droplets className="w-4 h-4 text-blue-500" /> 2. Hidratacija & Detoks
          </button>

          <button
            onClick={() => setActiveTab('slatkis')}
            className={`pb-3 px-3.5 text-xs font-extrabold flex items-center gap-1.5 border-b-2 whitespace-nowrap transition ${
              activeTab === 'slatkis'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Heart className="w-4 h-4 text-rose-500" /> 3. Želja za Slatkišima
          </button>

          <button
            onClick={() => setActiveTab('tabela')}
            className={`pb-3 px-3.5 text-xs font-extrabold flex items-center gap-1.5 border-b-2 whitespace-nowrap transition ${
              activeTab === 'tabela'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Utensils className="w-4 h-4 text-amber-600" /> 4. Tabela Namirnica
          </button>

          <button
            onClick={() => setActiveTab('saveti')}
            className={`pb-3 px-3.5 text-xs font-extrabold flex items-center gap-1.5 border-b-2 whitespace-nowrap transition ${
              activeTab === 'saveti'
                ? 'border-emerald-600 text-emerald-800'
                : 'border-transparent text-stone-500 hover:text-stone-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-600" /> 5. Organizacija
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-stone-800">

          {/* TAB 1: RITAM I TAJMING OBROKA */}
          {activeTab === 'ritam' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-5 space-y-3">
                <h3 className="font-display font-extrabold text-emerald-950 text-base flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-700" /> Ritam i Tajming Obroka
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Pravilan raspored obroka održava metabolizam aktivnim, sprečava nagle padove šećera u krvi i doprinosi potpunoj razgradnji hranljivih materija.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white border border-stone-200 p-4 rounded-2xl space-y-1.5 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    🌅 Doručak
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Konzumirati <strong>najkasnije 1 sat nakon buđenja</strong>. Pokreće jutarnji metabolizam.
                  </p>
                </div>

                <div className="bg-white border border-stone-200 p-4 rounded-2xl space-y-1.5 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    ⏱️ Razmak između obroka
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Svaki sledeći obrok jesti na <strong>3.5 do 4 sata</strong> od završenog prethodnog obroka.
                  </p>
                </div>

                <div className="bg-white border border-stone-200 p-4 rounded-2xl space-y-1.5 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    🌙 Zabrana jela pre spavanja
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Nije dozvoljeno jelo <strong>najmanje 2 sata pre spavanja</strong> radi nemotanog noćnog odmora.
                  </p>
                </div>

                <div className="bg-white border border-stone-200 p-4 rounded-2xl space-y-1.5 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    🔄 Druga smena (Rotacija)
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Dozvoljena rotacija užine i ručka (Ritam: <strong>Doručak → Ručak → Užina → Večera</strong>).
                  </p>
                </div>
              </div>

              {/* Noćna užina box */}
              <div className="bg-amber-50/80 border border-amber-200/80 p-5 rounded-2xl space-y-2">
                <h4 className="font-extrabold text-amber-950 text-sm flex items-center gap-2">
                  <span>🌌</span> Noćna Užina (Opciono)
                </h4>
                <p className="text-xs text-amber-900/90 leading-relaxed">
                  Ako ostajete duže budni ili osetite glad (na 3.5–4h od večere), možete pojesti:
                </p>
                <ul className="text-xs text-stone-700 space-y-1 pl-4 list-disc font-medium">
                  <li>Pola porcije ručka (ako je bilo nemasno meso ili riba)</li>
                  <li>3 kuvana belanca</li>
                  <li>200–300ml jogurta ili 200–250g kiselog mleka (uz obaveznu svežu salatu)</li>
                </ul>
              </div>

              {/* Veličina porcije */}
              <div className="bg-blue-50/80 border border-blue-200/80 p-4 rounded-2xl flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-xl text-blue-700 font-bold shrink-0">
                  🍽️
                </div>
                <div>
                  <h5 className="font-extrabold text-blue-950 text-xs uppercase tracking-wider">Veličina porcije</h5>
                  <p className="text-xs text-blue-900 leading-relaxed mt-0.5">
                    Ako je porcija obimna, jedite koliko možete – <strong>niste u obavezi da pojedete sve</strong> navedene količine!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HIDRATACIJA I DETOKS */}
          {activeTab === 'hidratacija' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-blue-50/70 border border-blue-200 p-5 rounded-2xl space-y-3">
                <h3 className="font-display font-extrabold text-blue-950 text-base flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-blue-600" /> Dnevni Unos Tečnosti (Ukupno 2.5 Litara)
                </h3>
                <p className="text-xs text-blue-900/80 leading-relaxed">
                  Tečnost se uvek pije <strong>gutljaj po gutljaj</strong> (bez naglog nalivanja) za optimalnu hidrataciju ćelija.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white border border-emerald-200 p-4 rounded-2xl space-y-2 shadow-xs bg-emerald-50/30">
                  <span className="font-extrabold text-emerald-900 text-sm flex items-center gap-2">
                    🍵 Jutarnji Detoks Napitak
                  </span>
                  <p className="text-stone-700 leading-relaxed">
                    Svako jutro na prazan stomak: <strong>200ml toplog čaja od nane / majčine dušice ili vode sa sokom od pola pomorandže</strong> + Vitamin C u prahu (Ivančić i sinovi, za decu).
                  </p>
                </div>

                <div className="bg-white border border-blue-200 p-4 rounded-2xl space-y-2 shadow-xs bg-blue-50/20">
                  <span className="font-extrabold text-blue-900 text-sm flex items-center gap-2">
                    💧 Obična Voda (0.8 Litara)
                  </span>
                  <p className="text-stone-700 leading-relaxed">
                    Isključivo <strong>negazirana voda</strong>. Gazirana voda i gazirani sokovi su strogo zabranjeni.
                  </p>
                </div>

                <div className="bg-white border border-amber-200 p-4 rounded-2xl space-y-2 shadow-xs bg-amber-50/20">
                  <span className="font-extrabold text-amber-900 text-sm flex items-center gap-2">
                    ☕ Biljni Čajevi (0.8 Litara)
                  </span>
                  <p className="text-stone-700 leading-relaxed">
                    Tokom celog dana, <strong>bez zaslađivanja</strong> (nana, kamilica, kopriva, majčina dušica, neven, šipak, malina, svež koren đumbira).
                  </p>
                </div>

                <div className="bg-white border border-orange-200 p-4 rounded-2xl space-y-2 shadow-xs bg-orange-50/20">
                  <span className="font-extrabold text-orange-900 text-sm flex items-center gap-2">
                    🍊 Sveže Ceđeni Sokovi (0.8 Litara)
                  </span>
                  <p className="text-stone-700 leading-relaxed">
                    Limun ili pomorandža (jedna voćka razblažena sa 0.8–1l vode, bez mešanja više vrsta voća/povrća). <strong>Piti najkasnije do 20:00h</strong>. Industrijski sokovi su zabranjeni.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SLATKIŠI I ENERGIJA */}
          {activeTab === 'slatkis' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-rose-50/70 border border-rose-200 p-5 rounded-2xl space-y-3">
                <h3 className="font-display font-extrabold text-rose-950 text-base flex items-center gap-2">
                  <Heart className="w-5 h-5 text-rose-600" /> Kontrola Želje za Slatkišima i Pad Energije
                </h3>
                <p className="text-xs text-rose-900/80 leading-relaxed">
                  Strategije za suzbijanje iznenadne želje za šećerom bez narušavanja procesa mršavljenja.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white border border-stone-200 p-4 rounded-2xl space-y-2 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    ☕ Prva opcija (Prirodni napitak)
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Čaj sa cimetom ili ceđena pomorandža posuta sa malo cimeta (konzumirati najkasnije do 20:00h).
                  </p>
                </div>

                <div className="bg-white border border-stone-200 p-4 rounded-2xl space-y-2 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    🥤 Druga opcija (Šumeće tablete)
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Biofar kids šumeća tableta razmućena u čaši vode.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-rose-200 p-5 rounded-2xl space-y-3 shadow-xs">
                <h4 className="font-extrabold text-rose-950 text-sm flex items-center gap-2">
                  🍫 Dozvoljeni Slatkiši & Pravila
                </h4>
                <ul className="text-xs text-stone-700 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span><strong>Šta je dozvoljeno:</strong> Džem za dijabetičare (1 kašika) ili crna čokolada sa <strong>75–99% kakaoa</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span><strong>Ograničenje:</strong> Maksimalno <strong>3–5 kockica</strong>, najviše 3 puta nedeljno (nikada dva dana za redom).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span><strong>Pravilo konzumacije:</strong> Uvek uzimati naizmenično sa flašicom vode od 0.5l (kockica čokolade, pa gutljaji vode).</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 4: TABELA NAMIRNICA */}
          {activeTab === 'tabela' && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-2xl flex justify-between items-center flex-wrap gap-2">
                <div>
                  <h3 className="font-display font-extrabold text-amber-950 text-base flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-amber-700" /> Tabela za Izbor i Pripremu Namirnica
                  </h3>
                  <p className="text-xs text-amber-900/80 mt-0.5">
                    Preporučeni sastojci, zabranjene namirnice i jasne smernice za kuvanje bez ulja.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {MM_FOOD_TABLE.map((row, idx) => (
                  <div key={idx} className="bg-white border border-stone-200 rounded-2xl p-4 space-y-3 shadow-xs hover:border-emerald-300 transition">
                    <h4 className="font-display font-extrabold text-stone-950 text-sm bg-stone-100 px-3 py-1.5 rounded-xl inline-block">
                      {row.category}
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="bg-emerald-50/60 border border-emerald-200/60 p-3 rounded-xl space-y-1">
                        <span className="font-extrabold text-emerald-800 text-[11px] uppercase tracking-wider flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Dozvoljeno
                        </span>
                        <p className="text-stone-700 leading-relaxed font-medium">
                          {row.allowed}
                        </p>
                      </div>

                      <div className="bg-rose-50/60 border border-rose-200/60 p-3 rounded-xl space-y-1">
                        <span className="font-extrabold text-rose-800 text-[11px] uppercase tracking-wider flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" /> Zabranjeno
                        </span>
                        <p className="text-stone-700 leading-relaxed">
                          {row.forbidden}
                        </p>
                      </div>

                      <div className="bg-amber-50/60 border border-amber-200/60 p-3 rounded-xl space-y-1">
                        <span className="font-extrabold text-amber-900 text-[11px] uppercase tracking-wider flex items-center gap-1">
                          💡 Smernice & Priprema
                        </span>
                        <p className="text-stone-700 leading-relaxed">
                          {row.guidelines}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ORGANIZACIJA I SAVETI */}
          {activeTab === 'saveti' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-purple-50/70 border border-purple-200 p-5 rounded-2xl space-y-3">
                <h3 className="font-display font-extrabold text-purple-950 text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" /> Dodatni Organizacioni Saveti
                </h3>
                <p className="text-xs text-purple-900/80 leading-relaxed">
                  Radi lakše realizacije i doslednosti, sve obroke i dresinge pripremite dan unapred.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-white border border-stone-200 p-5 rounded-2xl space-y-2 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    🥗 Obavezni Dresing za Salate
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    U svaku salatu obavezno staviti dresing: <strong>1 kašika lana/čia semenki + maslinovo ulje + jabukovo sirće (ili limun) + kalijumova so</strong>.
                  </p>
                </div>

                <div className="bg-white border border-stone-200 p-5 rounded-2xl space-y-2 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    🚫 Bez Samoinicijativnih Izmena
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Samoinicijativna rotiranja obroka ili dodavanje nepredviđenih sastojaka nisu dozvoljeni. Sastojke koji ne prijaju izbaciti; ne dodavati ono što nije navedeno.
                  </p>
                </div>

                <div className="bg-white border border-stone-200 p-5 rounded-2xl space-y-2 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    🍳 Dodavanje Začina
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Začine dodavati na samom kraju pripreme. Klasična zaprška (brašno/ulje/mast) je strogo zabranjena. Jela zgušnjavati pečenjem ili krčkanjem u rerni.
                  </p>
                </div>

                <div className="bg-white border border-stone-200 p-5 rounded-2xl space-y-2 shadow-xs">
                  <span className="font-extrabold text-stone-900 text-sm flex items-center gap-2">
                    💊 Nastavak Suplementacije
                  </span>
                  <p className="text-stone-600 leading-relaxed">
                    Preporučene suplemente nastaviti redovno prema savetu nutricioniste.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-100 border-t border-stone-200 flex justify-between items-center shrink-0">
          <span className="text-[11px] text-stone-500 font-medium">
            Program Ishrane & Detoks Pravila
          </span>
          <button
            onClick={onClose}
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs transition shadow-sm"
          >
            Razumem i Prihvatam Pravila
          </button>
        </div>

      </div>
    </div>
  );
}
