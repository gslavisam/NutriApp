import { Recipe } from '../types';

export const JUICE_RECIPES: Recipe[] = [
  {
    id: 'juice_1',
    title: 'Sok od šargarepe i ananasa',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 140,
    protein: 2,
    carbs: 34,
    fat: 0,
    ingredients: [
      '2 šargarepe',
      '2 jabuke',
      '200 g ananasa'
    ],
    instructions: [
      'Sve sastojke temeljno oprati i očistiti.',
      'Iscediti u sokovniku ili dobro izmiksati u Nutribullet-u.',
      'Sipati u čašu i piti sveže.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Sinergija šargarepe i ananasa pruža izuzetno visoku količinu beta-karotena i bromelaina za bolji oporavak mišića.'
  },
  {
    id: 'juice_2',
    title: 'Zeleni smuti (Zeleni smoothie)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 155,
    protein: 3,
    carbs: 36,
    fat: 1,
    ingredients: [
      '100 g svežeg spanaća',
      '1 jabuka',
      '200 g ananasa'
    ],
    instructions: [
      'Sastojke oprati i očistiti.',
      'Staviti u sokovnik ili Nutribullet, dobro iscediti/izblendirati.',
      'Sipati u čašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Hlorofil iz spanaća deluje obnavljajuće na krvnu sliku, dok ananas prikriva zemljani ukus.'
  },
  {
    id: 'juice_3',
    title: 'Sok od nara i jabuke',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 15,
    calories: 160,
    protein: 2,
    carbs: 38,
    fat: 1,
    ingredients: [
      '1 nar',
      '2 jabuke',
      '1 pomorandža'
    ],
    instructions: [
      'Nar očistiti i odvojiti zrna.',
      'Pomorandžu oljuštiti, a jabuke oprati.',
      'Sve sastojke iscediti u sokovniku ili Nutribullet-u i sipati u čašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Nar sadrži punikalagine, neverovatno snažne antioksidanse koji štite krvne sudove.'
  },
  {
    id: 'juice_4',
    title: 'Sok od kivija i jabuke',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 130,
    protein: 2,
    carbs: 31,
    fat: 1,
    ingredients: [
      '2 kivija',
      '1 jabuka',
      '2 pomorandže'
    ],
    instructions: [
      'Oljuštiti kivi i pomorandže, jabuku oprati.',
      'Sve sastojke preraditi u sokovniku ili Nutribullet-u.',
      'Sipati u čašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1589733901241-5e514f27304e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kivi obiluje vitaminom C, koji drastično pojačava apsorpciju gvožđa iz drugih namirnica u toku dana.'
  },
  {
    id: 'juice_5',
    title: 'Sok od šargarepe i breskve',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 145,
    protein: 2,
    carbs: 35,
    fat: 0,
    ingredients: [
      '2 šargarepe',
      '2 jabuke',
      '3 breskve'
    ],
    instructions: [
      'Voće i šargarepu oprati, očistiti od koštica.',
      'Iscediti u sokovniku.',
      'Sipati u čašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1622484211148-716598e0404a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Breskve doprinose finim biljnim vlaknima koja pomažu crevnu peristaltiku i pružaju prirodnu slatkoću.'
  },
  {
    id: 'juice_6',
    title: 'Sok od borovnice i kupine',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 135,
    protein: 2,
    carbs: 32,
    fat: 1,
    ingredients: [
      '1 šolja borovnica',
      '1 šolja kupina',
      '1/2 šolje grožđa'
    ],
    instructions: [
      'Bobičasto voće i grožđe dobro oprati.',
      'Iscediti u sokovniku.',
      'Sipati u čašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Bobice su kraljice antioksidanasa, a flavonoid antocijanin čuva kognitivne funkcije i zdravlje očiju.'
  },
  {
    id: 'juice_7',
    title: 'Sok od maline i šargarepe',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 125,
    protein: 2,
    carbs: 29,
    fat: 1,
    ingredients: [
      '2 šolje malina',
      '2 šargarepe',
      '1 pomorandža'
    ],
    instructions: [
      'Šargarepu i pomorandžu očistiti, maline oprati.',
      'Iscediti sve sastojke u sokovniku.',
      'Sipati u čašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ketoni maline stimulišu metabolizam masti, dok šargarepa smanjuje kiselost soka.'
  },
  {
    id: 'juice_8',
    title: 'Sok od maline i jabuke',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 130,
    protein: 2,
    carbs: 31,
    fat: 1,
    ingredients: [
      '1 šolja malina',
      '1 jabuka',
      '2 pomorandže'
    ],
    instructions: [
      'Sve sastojke dobro oprati, pomorandže oljuštiti.',
      'Iscediti u sokovniku.',
      'Sipati u čašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600718374662-0483d2b9da44?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Savršen osvežavajući balans slatkog i kiselog koji ima visoku koncentraciju kvercetina i elaginske kiseline.'
  },
  {
    id: 'juice_9',
    title: 'Sok od jabuke (Klasičan)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Ceđeni sokovi i smuti (Sokovnik / Nutribullet)',
    prepTime: 10,
    calories: 120,
    protein: 1,
    carbs: 29,
    fat: 0,
    ingredients: [
      '2 jabuke',
      '2 šargarepe',
      '1 pomorandža'
    ],
    instructions: [
      'Iscediti čist sok od jabuke i šargarepe pomoću sokovnika.',
      'Nakon toga, preliti dobijeni sok sveže isceđenim sokom od jedne pomorandže.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Klasična kombinacija koja pruža brz nalet pektina i lako svarljivih ugljenih hidrata nakon treninga.'
  },
  {
    id: 'juice_10',
    title: 'Sok od cvekle br. 1 (Bogati povrtni)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Specijalni sokovi od cvekle (Sa pasterizacijom/odstajanjem)',
    prepTime: 25,
    calories: 160,
    protein: 4,
    carbs: 35,
    fat: 1,
    ingredients: [
      '300 g cvekle',
      '100 g šargarepe',
      '100 g celera',
      '30 g rotkvica',
      '1 limun',
      'Voda za razblaživanje'
    ],
    instructions: [
      'Cveklu, šargarepu, celer i rotkvice dobro oprati i očistiti.',
      'Sve zajedno izrendati ili usitniti u blenderu sa celim limunom (oljuštenim).',
      'Dobijenu smesu ostaviti da odstoji 15–30 minuta.',
      'Nakon toga sve dobro procediti kroz gazu ili cediljku.',
      'Piti po 200 ml soka kada je navedeno u jelovniku, uz obavezno dodavanje još 100 ml čiste vode u čašu neposredno pre konzumiranja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Odstajanje omogućava oslobađanje aktivnih azotnih oksida iz cvekle koji deluju blagotvorno na pritisak.'
  },
  {
    id: 'juice_11',
    title: 'Sok od cvekle br. 2 (Voćno-osvežavajući)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Specijalni sokovi od cvekle (Sa pasterizacijom/odstajanjem)',
    prepTime: 25,
    calories: 180,
    protein: 3,
    carbs: 42,
    fat: 1,
    ingredients: [
      '400 g cvekle',
      '150 g jabuka',
      '2–3 limuna',
      'Voda za razblaživanje'
    ],
    instructions: [
      'Cveklu i jabuke oprati i očistiti.',
      'Sve izrendati ili izblendirati zajedno sa limunom.',
      'Ostaviti smesu da odstoji 15–30 minuta.',
      'Temeljno procediti.',
      'Konzumirati po 200 ml proceđenog soka (kada je predviđeno jelovnikom) u koji se neposredno pre pijenja doda 100 ml vode.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Visoka doza vitamina C iz limuna stabilizuje gvožđe iz cvekle i omogućava njegovu laku apsorpciju u crevima.'
  },
  {
    id: 'juice_12',
    title: 'Mešani sok od jabuke i cvekle',
    category: 'sokovi-i-smoothie',
    subcategory: 'Specijalni sokovi od cvekle (Sa pasterizacijom/odstajanjem)',
    prepTime: 10,
    calories: 150,
    protein: 2,
    carbs: 35,
    fat: 1,
    ingredients: [
      '1/2 l čistog soka od jabuke',
      '1/2 l čistog soka od cvekle'
    ],
    instructions: [
      'Preporučuje se mešanje sokova u razmeri 1 : 5 (jedan deo soka od jabuke na pet delova soka od cvekle).',
      'Sokove dobro pomešati i promućkati pre pijenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600718374662-0483d2b9da44?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Razmera 1:5 je idealna za neutralizaciju teškog, zemljanog ukusa cvekle bez preteranog opterećenja šećerima iz jabuke.'
  },
  {
    id: 'juice_13',
    title: 'Nutribullet Detox',
    category: 'sokovi-i-smoothie',
    subcategory: 'Nutribullet detox i energy smutiji',
    prepTime: 10,
    calories: 190,
    protein: 4,
    carbs: 42,
    fat: 1,
    ingredients: [
      '1–2 šake blanširanog spanaća',
      '1 očišćena kruška',
      '1 očišćena jabuka',
      '1 banana',
      '1 šolja ananasa',
      'Voda'
    ],
    instructions: [
      'Spanać kratko blanširati i ohladiti.',
      'Krušku i jabuku očistiti od semenki, a bananu oljuštiti.',
      'Sve sastojke staviti u Nutribullet posudu.',
      'Dodati čistu vodu do željene gustine i izblendirati u finu, glatku teksturu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Vlakna iz kruške i jabuke čiste creva poput sunđera, dok kalijum iz banane pomaže izbacivanje suvišne tečnosti.'
  },
  {
    id: 'juice_14',
    title: 'Nutribullet Energy',
    category: 'sokovi-i-smoothie',
    subcategory: 'Nutribullet detox i energy smutiji',
    prepTime: 10,
    calories: 220,
    protein: 5,
    carbs: 48,
    fat: 2,
    ingredients: [
      '2 šake sveže blitve',
      '1 šolja borovnica',
      '1/2 šolje godži (goji) bobica',
      '1 banana',
      '1 nektarina',
      'Voda'
    ],
    instructions: [
      'Blitvu dobro oprati pod tekućom vodom.',
      'Nektarinu očistiti od koštice.',
      'Sve sastojke staviti u Nutribullet posudu.',
      'Preliti vodom po želji i blendirati dok se sve ne sjedini u glatku, energičnu masu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Godži bobice i borovnice daju izuzetnu količinu energije za naporan radni dan ili zahtevan trening.'
  },
  {
    id: 'juice_15',
    title: 'Nutribullet Sweety',
    category: 'sokovi-i-smoothie',
    subcategory: 'Nutribullet detox i energy smutiji',
    prepTime: 10,
    calories: 210,
    protein: 4,
    carbs: 46,
    fat: 1,
    ingredients: [
      '2 šolje zelene salate',
      '1 šolja borovnica',
      '1 očišćena kruška',
      '1 očišćena jabuka',
      '1 banana',
      'Voda'
    ],
    instructions: [
      'Zelenu salatu dobro oprati pod mlazom vode.',
      'Voće očistiti i iseći na manje komade.',
      'Sve preručiti u Nutribullet, doliti vodu do željene gustine i izmiksati u homogeni smuti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Zelena salata daje finu količinu magnezijuma i folata, a da pritom uopšte ne narušava divan, sladak ukus voća.'
  },
  {
    id: 'juice_16',
    title: 'Koktel sokova (Osnovni povrtni)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Slani i pikantni sokovi od povrća',
    prepTime: 10,
    calories: 110,
    protein: 3,
    carbs: 24,
    fat: 0,
    ingredients: [
      '4 velike šargarepe',
      '1 koren celera',
      '1/2 manje cvekle',
      'Opcioni dodaci: 1 paradajz, 1 sveža paprika, 1 šaka svežeg peršuna'
    ],
    instructions: [
      'Šargarepu, koren celera i cveklu temeljno oprati i očistiti.',
      'Po želji dodati paradajz, papriku i peršun.',
      'Sve sastojke iscediti pomoću sokovnika i popiti odmah nakon pripreme.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Mineralni koktel koji stimuliše lučenje digestivnih sokova i podstiče eliminaciju teških metala.'
  },
  {
    id: 'juice_17',
    title: 'Sok od kupusa (Detox za digestivni trakt)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Slani i pikantni sokovi od povrća',
    prepTime: 15,
    calories: 90,
    protein: 3,
    carbs: 18,
    fat: 0,
    ingredients: [
      '1/2 glavice svežeg kupusa',
      '1–2 krastavca',
      '1–2 sveže paprike',
      'Prstohvat bibera',
      'Kari na vrh noža'
    ],
    instructions: [
      'Povrće dobro oprati i očistiti.',
      'Iscediti sve komponente kroz sokovnik.',
      'U dobijeni sok dodati malo bibera i karija po ukusu, promešati i popiti odmah.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1622484211148-716598e0404a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kupus sadrži vitamin U, koji je poznat kao izuzetan lek za regeneraciju sluzokože želuca i creva.'
  },
  {
    id: 'juice_18',
    title: 'Pikantni sok od paradajza',
    category: 'sokovi-i-smoothie',
    subcategory: 'Slani i pikantni sokovi od povrća',
    prepTime: 10,
    calories: 85,
    protein: 2,
    carbs: 16,
    fat: 0,
    ingredients: [
      'Nekoliko zrelih paradajza',
      '1 ljuta paprika',
      'Jabukovo sirće',
      'Mlevene alge',
      'Začini po želji'
    ],
    instructions: [
      'Paradajz i ljutu papriku oprati.',
      'Iscediti ih u sokovniku.',
      'U dobijeni čisti sok dodati malo jabukovog sirćeta, mlevene alge i druge začine po sopstvenom ukusu.',
      'Dobro promešati i služiti prohlađeno.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1622484211148-716598e0404a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kapsaicin iz ljute paprike u kombinaciji sa likopenom iz paradajza daje neverovatan podsticaj metabolizmu.'
  },
  {
    id: 'juice_19',
    title: 'Sok od mešanog povrća i peršuna',
    category: 'sokovi-i-smoothie',
    subcategory: 'Slani i pikantni sokovi od povrća',
    prepTime: 10,
    calories: 95,
    protein: 3,
    carbs: 19,
    fat: 0,
    ingredients: [
      '1 paradajz',
      '2 šargarepe',
      '1/2 korena celera',
      '1/2 cvekle',
      '1 šaka svežeg peršuna'
    ],
    instructions: [
      'Sve sastojke temeljno oprati pod mlazom hladne vode i očistiti.',
      'Iseći na komade pogodne za sokovnik.',
      'Iscediti sok i konzumirati odmah.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1515023115689-589c33041d3c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Peršun deluje kao blagi prirodni diuretik, pomažući izbacivanje suvišnog natrijuma i vode iz organizma.'
  },
  {
    id: 'juice_20',
    title: 'Koktel od jagodičastog i sezonskog voća (4 kombinacije)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Mešani voćni kokteli (Nutribullet / Blender)',
    prepTime: 15,
    calories: 170,
    protein: 3,
    carbs: 38,
    fat: 1,
    ingredients: [
      'Kombinacija 1: 1 pomorandža, 1 čaša jagoda (ili malina), 1 jabuka',
      'Kombinacija 2: 2 breskve, 1 jabuka, 1 čaša borovnica',
      'Kombinacija 3: 2 čaše trešanja (ili višanja), 1 kajsija, 1/2 čaše malina',
      'Kombinacija 4: 1 čaša kupina, 1 čaša malina, 1 kajsija'
    ],
    instructions: [
      'Sve sastojke odabrane kombinacije dobro oprati i očistiti.',
      'Ukloniti koštice iz voća i oljuštiti pomorandžu.',
      'Staviti u blender ili Nutribullet i miksati dok smesa ne postane potpuno tečna i glatka.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600718374662-0483d2b9da44?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Izbor bilo koje kombinacije bobičastog voća obezbeđuje visoku dozu resveratrola i biljnih polifenola.'
  },
  {
    id: 'juice_21',
    title: 'Čaj od đumbira (Nezaslađen)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Lekoviti napici od đumbira',
    prepTime: 25,
    calories: 5,
    protein: 0,
    carbs: 1,
    fat: 0,
    ingredients: [
      '4 šolje vode',
      'Svež koren đumbira dužine oko 5 cm'
    ],
    instructions: [
      'Svež koren đumbira temeljno oljuštiti i narezati na tanje kolutove.',
      'U šerpu sipati 4 šolje vode i ostaviti da proključa.',
      'Čim voda provri, ubaciti đumbir, smanjiti temperaturu i kuvati tačno 10 minuta.',
      'Skinuti šerpu sa ringle i ostaviti da odstoji poklopljeno 15 minuta.',
      'Procediti i piti čist, nezaslađen čaj tokom celog dana.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Đumbir sadrži gingerol koji smanjuje upalne procese u telu i eliminiše jutarnju mučninu ili tegobe.'
  },
  {
    id: 'juice_22',
    title: 'Sirup od đumbira sa limunom (Za bolju probavu)',
    category: 'sokovi-i-smoothie',
    subcategory: 'Lekoviti napici od đumbira',
    prepTime: 15,
    calories: 45,
    protein: 1,
    carbs: 11,
    fat: 0,
    ingredients: [
      '400 g svežeg korena đumbira',
      '500 g limuna (sok)',
      '1 l vode'
    ],
    instructions: [
      'Svež koren đumbira oljuštiti i izrendati na sitno rende.',
      'Limun iscediti tako da dobijete čist sok od 500 g limuna.',
      'U većoj staklenoj posudi sjediniti rendani đumbir, limunov sok i 1 l čiste vode.',
      'Sve dobro promešati, sipati u staklenu flašu i čuvati u frižideru.',
      'Pre svakog glavnog obroka, uzeti jednu čašu ovog sirupa, razblažiti vodom po želji i popiti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Uzimanje ovog blago pikantnog sirupa pre jela podstiče lučenje stomačne kiseline i žuči, čime se olakšava varenje masti i proteina.'
  }
];
