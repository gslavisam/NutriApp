import { Recipe } from '../types';
import { COOKED_RECIPES_PART1 } from './cooked_recipes_part1';
import { COOKED_RECIPES_PART2 } from './cooked_recipes_part2';
import { COOKED_RECIPES_PART3 } from './cooked_recipes_part3';
import { MEAT_RECIPES } from './meat_recipes';
import { FISH_RECIPES } from './fish_recipes';
import { VEG_RECIPES } from './veg_recipes';
import { DOUGH_RECIPES } from './dough_recipes';
import { SANDWICH_RECIPES } from './sandwich_recipes';
import { SPREAD_RECIPES } from './spread_recipes';
import { JUICE_RECIPES } from './juice_recipes';
import { PORRIDGE_RECIPES } from './porridge_recipes';
import { SALAD_RECIPES } from './salad_recipes';
import { SWEETS_RECIPES } from './sweets_recipes';
import { MM_RECIPES_ENRICHED } from './mm_recipes';
import { getBestImageForRecipe } from '../utils/imageMatcher';

const KASE_IMAGES = [
  'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80', // Za Kašu od Prosa sa Jabukom i Cimetom
  'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80', // Za Ovsenu kašu sa borovnicama i čia semenkama
  'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80', // Za Heljdinu kašu sa kakaom
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80', // Za Kinoinu slatku kašu sa kokosom
  'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80'  // Za Čia puding sa džemom od malina
];

const RAW_BASE_RECIPES: Recipe[] = [
  // ==========================================
  // MM Program Recepti (Za sina)
  // ==========================================
  ...MM_RECIPES_ENRICHED,

  // ==========================================
  // Slatkiši (Healthy Sweets) - 32 Recipes
  // ==========================================
  ...SWEETS_RECIPES,

  // ==========================================
  // Supe i Čorbe (Soups) - 5 Recipes
  // ==============================================
  // Supe i Čorbe (Soups) - 5 Recipes
  // ==========================================
  {
    id: 'soup1',
    title: 'Čorba od Koprive (zelja ili spanaća)',
    category: 'supe-i-čorbe',
    prepTime: 20,
    calories: 130,
    protein: 5,
    carbs: 16,
    fat: 3,
    ingredients: [
      '2–3 šolje naseckane koprive (ili zelja / spanaća)',
      '1 krompir',
      '1–2 čena belog luka (po ukusu)',
      'Prstohvat bosiljka i mirođije',
      'Opciono za bogatiji ukus: 5–6 mlevenih badema i 1 kašika kiselog mleka'
    ],
    instructions: [
      'U šerpu sa hladnom vodom stavite iseckan krompir.',
      'Kada je krompir do pola kuvan, dodajte bosiljak i naseckanu koprivu (ili zelje/spanać).',
      'Čim voda provri, sklonite šerpu sa ringle.',
      'Dodajte sitno naseckan beli luk i mirođiju po ukusu, pa prelijte preko pripremljene koprive.',
      'Po želji, pre služenja umešajte mlevene bademe i kiselo mleko.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kopriva je izuzetan prirodni izvor gvožđa i minerala koji uspešno detoksikuju celo telo!'
  },
  {
    id: 'soup2',
    title: 'Čorba od Karfiola',
    category: 'supe-i-čorbe',
    prepTime: 20,
    calories: 95,
    protein: 3,
    carbs: 12,
    fat: 1,
    ingredients: [
      '1 veći krompir',
      '150 g karfiola (iskidanog na cvetove)',
      '1 manja tikvica',
      'Prstohvat biljnih začina, lovorov list i mleveno sušeno povrće'
    ],
    instructions: [
      'U vrelu vodu stavite krompir isečen na kockice i skuvajte ga dopola.',
      'Dodajte prstohvat biljnih začina, lovorov list i mleveno sušeno povrće.',
      'Ubacite cvetove karfiola i tikvicu isečenu na kockice. Kuvajte dok sve povrće ne omekša.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Karfiol sadrži glukozinolate koji pomažu prirodne detoksikacione procese u jetri.'
  },
  {
    id: 'soup3',
    title: 'Čorba od Mesa',
    category: 'supe-i-čorbe',
    prepTime: 35,
    calories: 190,
    protein: 18,
    carbs: 11,
    fat: 5,
    ingredients: [
      '200 g posnog mesa po izboru (isečenog na kockice)',
      '1 šargarepa',
      '1/2 drške celera',
      '50 g paškanata',
      '1 manji krompir',
      'Kalijumova so i biljni začini po želji (peršun, origano ili bosiljak)'
    ],
    instructions: [
      'Meso iseckano na kockice stavite u šerpu i nalijte hladnom vodom.',
      'Dodajte sitno seckano povrće: šargarepu, celer, paškanat i krompir.',
      'Kuvajte na jačoj temperaturi dok ne provri, a zatim smanjite vatru i kuvajte na umerenoj temperaturi dok meso i povrće potpuno ne omekšaju.',
      'Na kraju pripreme dodajte kalijumovu so i prstohvat odabranih biljnih začina.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Izbalansirana čorba bogata visoko-kvalitetnim proteinima za očuvanje mišićne mase.'
  },
  {
    id: 'soup4',
    title: 'Juneća ili Teleća Čorba',
    category: 'supe-i-čorbe',
    prepTime: 40,
    calories: 210,
    protein: 22,
    carbs: 10,
    fat: 6,
    ingredients: [
      '250 g posnog junećeg ili telećeg mesa',
      '1 šargarepa',
      '1/2 korena celera',
      '1 paškanat',
      '1 manji krompir',
      'Kalijumova so i biljni začini (peršun, origano ili bosiljak)'
    ],
    instructions: [
      'Meso isecite na kockice, stavite u šerpu i nalijte hladnom vodom.',
      'Dodajte sitno seckanu šargarepu, celer, paškanat i krompir.',
      'Kuvajte na jakoj temperaturi dok ne proključa, a onda smanjite vatru i kuvajte dok meso i povrće ne postanu mekani.',
      'Pred kraj dodajte kalijumovu so i biljne začine po želji.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547592165-e1d17f576555?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Teletina i junetina obiluju cinkom i gvožđem, neophodnim za snažan imunitet.'
  },
  {
    id: 'soup5',
    title: 'Riblja Čorba',
    category: 'supe-i-čorbe',
    prepTime: 35,
    calories: 175,
    protein: 16,
    carbs: 12,
    fat: 4,
    ingredients: [
      '200 g nemasne ribe (pastrmka, oslić, brancin ili orada)',
      '1 glavica crnog luka',
      '1 šargarepa',
      '1 paškanat',
      '1/2 korena celera',
      '1 veći paradajz (po želji)',
      '1 manji krompir',
      '1 supena kašika maslinovog ulja',
      'Kalijumova so i biljni začini (peršun, origano ili bosiljak)'
    ],
    instructions: [
      'Ribu stavite u šerpu, nalijte vodom i kuvajte dok ne omekša. Izvadite je, prohladite i pažljivo očistite od kostiju.',
      'U drugu šerpu stavite na kockice isečen luk, šargarepu, paškanat i celer, nalijte vodom i kuvajte dok ne provri.',
      'U proključalu vodu sa povrćem dodajte očišćene komadiće kuvane ribe i nastavite kuvanje na srednjoj temperaturi.',
      'Pred kraj kuvanja dodajte izrendan krompir (za gustinu) i rendani paradajz ukoliko želite.',
      'Kada je čorba skuvana, začinite je kalijumovom solju i biljnim začinima.',
      'Nakon sklanjanja sa ringle, umešajte kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Savršena kombinacija omega-3 kiselina iz ribe i minerala iz korenastog povrća.'
  },
  {
    id: 'soup6',
    title: 'Paradajz Čorba',
    category: 'supe-i-čorbe',
    prepTime: 30,
    calories: 145,
    protein: 4,
    carbs: 22,
    fat: 3,
    ingredients: [
      '1 veći paradajz (izblendiran ili izrendan)',
      '1 manja glavica crnog luka (cela)',
      '1 drška celera',
      '1 svežanj svežeg peršuna',
      '1 manja šargarepa',
      '1 paštrnak',
      '2–3 supene kašike integralnog pirinča',
      '1 mala kašičica maslinovog ulja',
      'So i biljni začini po ukusu'
    ],
    instructions: [
      'U posudu stavite celu glavicu luka, seckanu dršku celera, peršun, šargarepu i paštrnak da se kuvaju. Kada omekšaju, izvadite povrće i propasirajte ga.',
      'U odvojenoj posudi skuvajte integralni pirinač, pa ga ostavite da stoji u vreloj vodi još 15–20 minuta da potpuno omekša.',
      'U vodu u kojoj se kuvalo povrće dodajte pripremljen paradajz i vraćeno pasirano povrće, pa pustite da se kuva.',
      'Dodati mekani integralni pirinač, posoliti i začiniti po ukusu.',
      'Nakon sklanjanja sa grejnog tela, umešajte kašičicu maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-5ec6a2a9a539?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Paradajz je riznica likopena, snažnog antioksidansa koji štiti srce i ćelije od starenja.'
  },
  {
    id: 'soup7',
    title: 'Minestrone Supa',
    category: 'supe-i-čorbe',
    prepTime: 25,
    calories: 120,
    protein: 4,
    carbs: 18,
    fat: 1,
    ingredients: [
      '1/2 glavice crnog luka',
      '1 šargarepa',
      '25 g zelene boranije',
      '1 paškanat',
      '50 g tikvice',
      '1 manji praziluk',
      '50 g brokolija',
      '50 g karfiola',
      '25 g graška',
      '50 g paradajza',
      '10 g peršunovog lista',
      'Kalijumova ili himalajska so',
      'Začinsko bilje po želji (bosiljak, majčina dušica...)'
    ],
    instructions: [
      'Povrće operite, oljuštite i isecite na polovine, četvrtine ili kockice.',
      'Polovinu glavice crnog luka izdinstajte na malo vode.',
      'U posudu sipajte hladnu vodu, uključite grejno telo na maksimum, pa dodajte pripremljeno povrće.',
      'Kada voda proključa, dodajte naseckan paradajz.',
      'Smanjite temperaturu na umerenu i ostavite da se kuva dok povrće ne omekša. Na kraju dodajte biljne začine i so.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kraljica italijanskih supa u zdravoj verziji bez ulja i rezanaca, prepuna vitamina i minerala.'
  },
  {
    id: 'soup8',
    title: 'Potaž od Povrća',
    category: 'supe-i-čorbe',
    prepTime: 20,
    calories: 110,
    protein: 4,
    carbs: 16,
    fat: 2,
    ingredients: [
      '200 g miksa povrća po izboru (spanać, blitva, brokoli, karfiol, tikvice)',
      '1 manja šargarepa',
      '40 g krompira',
      'Prstohvat soli i biljni začini',
      'Opciono: 3–5 kašika kiselog mleka'
    ],
    instructions: [
      'Očistite, operite i narežite svo povrće (miks zelenog povrća, šargarepu i krompir).',
      'Stavite u posudu, nalijte vodom i sve zajedno skuvajte.',
      'Na kraju kuvanja dodajte biljne začine i prstohvat soli.',
      'Sve sastojke prebacite u blender i izblendirajte dok ne dobijete glatku teksturu. Po želji, pre služenja umešajte kiselo mleko.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Idealan način da unesete veliku količinu lisnatog povrća u samo jednom krepkom obroku.'
  },
  {
    id: 'soup9',
    title: 'Potaž od Bundeve',
    category: 'supe-i-čorbe',
    prepTime: 25,
    calories: 180,
    protein: 4,
    carbs: 28,
    fat: 6,
    ingredients: [
      '1 kg bundeve (isečene na kocke)',
      '2/3 praziluka (krupno sečenog)',
      '1 veća šargarepa (isečena na krupne kolutove)',
      '1 manji paškanat (isečen na 2-3 dela)',
      '1 manji koren peršuna (isečen na 2-3 dela)',
      '1 grana svežeg peršuna',
      '1 lovorov list',
      '1 supena kašika maslinovog ulja',
      'So, biljni začini i muskatni oraščić'
    ],
    instructions: [
      'Na malo vode izdinstajte praziluk (maksimalno 2–3 minuta).',
      'Dodajte šargarepu i dinstajte još 2–3 minuta.',
      'U lonac dodajte krupnije sečeni paškanat i koren peršuna, kockice bundeve, lovorov list i granu peršuna.',
      'Nalijte vodom toliko da povrće ogrezne (da bude tek pokriveno) i kuvajte dok bundeva potpuno ne omekša.',
      'Iz skuvanog povrća izvadite i bacite: lovorov list, granu peršuna, paškanat i koren peršuna.',
      'Ostatak povrća i tečnosti dobro izblendirajte.',
      'U gotov potaž dodajte maslinovo ulje, so, biljne začine i narendajte malo muskatnog oraščića.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Muskatni oraščić i bundeva su savršen par koji zagreva telo, poboljšava probavu i umiruje stomak.'
  },
  {
    id: 'soup10',
    title: 'Potaž od Graška',
    category: 'supe-i-čorbe',
    prepTime: 25,
    calories: 165,
    protein: 6,
    carbs: 22,
    fat: 5,
    ingredients: [
      '1 praziluk',
      '100 g celera (koren isečen na krupne kocke)',
      '200 g zamrznutog graška',
      '1 manji krompir (isečen na kocke)',
      '2 lovorova lista',
      '1 supena kašika maslinovog ulja',
      'So i biljni začini po ukusu'
    ],
    instructions: [
      'Na malo vode izdinstajte praziluk. Dodajte krupne kocke celera i lovorov list, pa sve zajedno dinstajte oko 5 minuta.',
      'Dodajte zamrznuti grašak i krompir.',
      'Nalijte vodom da povrće ogrezne i kuvajte dok sve ne omekša.',
      'Pred kraj kuvanja dodajte so i biljne začine po ukusu.',
      'Izvadite lovorov list, a sve ostale sastojke prebacite u blender i izmiksajte u potaž.',
      'Na samom kraju umešajte kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Grašak daje prirodnu slatkoću i obiluje biljnim vlaknima koja podržavaju zdravu crevnu floru.'
  },
  {
    id: 'soup11',
    title: 'Potaž od Blitve sa kiselim mlekom i lešnikom',
    category: 'supe-i-čorbe',
    prepTime: 25,
    calories: 195,
    protein: 5,
    carbs: 14,
    fat: 11,
    ingredients: [
      '1 kg mešavine blitve i tikvica (isečenih na kocke)',
      '2/3 krupno sečenog praziluka',
      '1 veća šargarepa (na krupne kolutove)',
      '1 manji paškanat (isečen na 2-3 dela)',
      '1 manji koren peršuna (isečen na 2-3 dela)',
      '1 grana peršuna i 1 lovorov list',
      '1 supena kašika maslinovog ulja',
      'Na vrh kašičice muskatnog oraščića',
      'So i biljni začini',
      'Za serviranje: kiselo mleko i 10 komada seckanih ili samlevenih lešnika'
    ],
    instructions: [
      'Praziluk dinstajte na malo vode maksimalno 2–3 minuta. Dodajte šargarepu i dinstajte još 2–3 minuta.',
      'Dodajte krupnije sečeni paškanat i koren peršuna, pripremljenu blitvu i tikvice, lovorov list i granu peršuna.',
      'Nalijte vodom da ogrezne i kuvajte dok povrće ne omekša.',
      'Sklonite sa ringle, pa izvadite i odstranite lovorov list, granu peršuna, koren peršuna i paškanat.',
      'Ostatak povrća izblendirajte u kremastu smesu.',
      'Dodajte maslinovo ulje, so, biljne začine i muskatni oraščić na vrh kašičice.',
      'Pre samog služenja u tanjir dodajte kiselo mleko i pospite mlevenim ili seckanim lešnicima.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kombinacija vlakana iz blitve, zdravih masti iz lešnika i kiselog mleka daje izuzetan kremast ukus i dugotrajnu sitost.'
  },
  {
    id: 'soup12',
    title: 'Supa od Kostiju',
    category: 'supe-i-čorbe',
    prepTime: 90,
    calories: 95,
    protein: 8,
    carbs: 5,
    fat: 3,
    ingredients: [
      'Goveđe ili teleće kosti',
      '300 g povrća po želji (miks: brokoli, karfiol, tikvica, šargarepa, paškanat)',
      '1 manji krompir',
      'Oko 1 l vode',
      '1 supena kašika maslinovog ulja',
      'So i biljni začini po želji'
    ],
    instructions: [
      'Povrće (miks and krompir) očistite i iseckajte na sitne komade.',
      'U šerpu stavite kosti, dodajte seckano povrće i biljne začine po želji.',
      'Nalijte sa oko 1 l vode i posolite.',
      'Kuvajte na laganoj vatri dok supa ne razvije pun ukus.',
      'Kada je gotova, supu procedite i odstranite kosti.',
      'Kuvano povrće propasirajte nazad u proceđenu tečnost.',
      'Nakon sklanjanja sa grejnog tela, dodajte kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Supa od krupnih goveđih i telećih kostiju je prepuna kolagena, koji obnavlja sluzokožu creva i jača zglobove!'
  },

  // ==========================================
  // Kuvana Jela (Cooked Meals) - 69 Recipes
  // ==========================================
  ...COOKED_RECIPES_PART1,
  ...COOKED_RECIPES_PART2,
  ...COOKED_RECIPES_PART3,

  // ==========================================
  // Meso (Meat) - 21 Recipes
  // ==========================================
  ...MEAT_RECIPES,
  {
    id: 'o5',
    title: 'Ćufte od Ćuretine i Tikvica',
    category: 'meso',
    subcategory: 'Pljeskavice, burgeri i ćevapi',
    prepTime: 35,
    calories: 280,
    protein: 29,
    carbs: 10,
    fat: 12,
    ingredients: [
      '400g mlevenog ćurećeg mesa (grudi)',
      '1 srednja tikvica (rendana i oceđena)',
      '1 jaje',
      '3 kašike ovsenog brašna',
      '2 čena belog luka',
      '1 šolja domaćeg paradajz sosa, so, bosiljak'
    ],
    instructions: [
      'Narendajte tikvicu, posolite, ostavite 10 minuta pa maksimalno iscedite rukama kroz krpu.',
      'Pomešajte ćuretinu, isceđenu tikvicu, jaje, ovseno brašno i seckani beli luk, pa oblikujte ćufte.',
      'Pecite u rerni na 200°C oko 20 minuta, pa ubacite u topao paradajz sos sa bosiljkom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Zahvaljujući rendanoj tikvici, nemasno ćureće meso ostaje neverovatno sočno i mekano bez ikakvih dodatih masnoća!'
  },
  {
    id: 'meso2',
    title: 'Grilovana Ćureća Prsa u Biljnoj Marinadi',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 20,
    calories: 240,
    protein: 32,
    carbs: 2,
    fat: 8,
    ingredients: [
      '350g svežih ćurećih grudi (šnicle)',
      '2 kašike hladno ceđenog maslinovog ulja',
      'Svež ruzmarin, timijan, sok od 1/2 limuna',
      '1 čen belog luka, prstohvat kalijumove soli'
    ],
    instructions: [
      'Napravite marinadu od maslinovog ulja, limunovog soka, ruzmarina, timijana i zgnječenog belog luka.',
      'Umočite ćureće šnicle u marinadu i ostavite ih u frižideru najmanje 15 minuta.',
      'Pecite na dobro zagrejanom teflonskom ili gril tiganju po 4-5 minuta sa svake strane.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ćureće belo meso sadrži izuzetno visoku koncentraciju čistog proteina, a marinada sa limunom pomaže lakše varenje.'
  },
  {
    id: 'meso3',
    title: 'Piletina u Aromatičnom Sosu od Limuna',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 25,
    calories: 260,
    protein: 30,
    carbs: 4,
    fat: 9,
    ingredients: [
      '350g pilećeg belog mesa (file)',
      'Sok i narendana kora 1 limuna',
      '1 kašika maslinovog ulja, 1 čen belog luka',
      'Prstohvat origana, so, svež peršun'
    ],
    instructions: [
      'Nasecite pileći file na tanje šnicle.',
      'Ispecite ih na tiganju na maslinovom ulju. Pred kraj pečenja dodajte beli luk i origano.',
      'Prelijte sokom i korom od limuna, kuvajte još 2 minuta da se sos zgusne, pa pospite peršunom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Limun ne samo da daje osvežavajući mediteranski ukus, već obiluje vitaminom C koji poboljšava apsorpciju gvožđa iz mesa.'
  },
  {
    id: 'meso4',
    title: 'Juneće Šnicle u Sosu od Paradajza',
    category: 'meso',
    subcategory: 'Teletina i junetina',
    prepTime: 40,
    calories: 295,
    protein: 28,
    carbs: 8,
    fat: 12,
    ingredients: [
      '300g posne junetine (od buta)',
      '1 šolja domaćeg pasiranog paradajza',
      '1 glavica crnog luka',
      '1 čen belog luka, lovorov list, so, ruzmarin'
    ],
    instructions: [
      'Istanji juneće šnicle tučkom i blago posoli.',
      'U dubokom tiganju na malo vode izdinstaj crni luk, pa položi šnicle da se kratko zapeku.',
      'Prelij pasiranim paradajzom, dodaj beli luk, lovorov list i ruzmarin, pa dinstaj na laganoj vatri dok meso potpuno ne omekša.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Lagano krčkanje u paradajz sosu čini junetinu mekom i sočnom bez potrebe za teškim uljima i prženjem u dubokoj masti.'
  },
  {
    id: 'meso5',
    title: 'Dinstani Ćureći File sa Ruzmarinom',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 25,
    calories: 250,
    protein: 31,
    carbs: 3,
    fat: 8,
    ingredients: [
      '350g ćurećeg belog mesa na kockice',
      '1 kašika maslinovog ulja',
      'Grančica svežeg ruzmarina',
      '1/2 šolje bistre supe od povrća za dolivanje, so, biber'
    ],
    instructions: [
      'Propržite kockice ćuretine na maslinovom ulju sa grančicom ruzmarina oko 5 minuta.',
      'Smanjite temperaturu, posolite i poklopite, pa dinstajte uz postepeno dolivanje tople supe od povrća.',
      'Dinstajte 15 minuta dok meso ne postane meko i sočno, pa poslužite uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ruzmarin sadrži ruzmaricinsku kiselinu, moćan antioksidans koji sprečava stvaranje štetnih materija tokom termičke obrade mesa.'
  },

  // ==========================================
  // Riba (Fish) - 8 Recipes
  // ==========================================
  ...FISH_RECIPES,
  {
    id: 'o1',
    title: 'Zapečeni Losos sa Limunom',
    category: 'riba',
    subcategory: 'Plava riba',
    prepTime: 25,
    calories: 420,
    protein: 34,
    carbs: 8,
    fat: 26,
    ingredients: [
      '2 fileta svežeg lososa',
      '1 glavica brokolija (iscepkana)',
      '1 limun na kolutove',
      '2 čena belog luka',
      '2 kašike maslinovog ulja, so, biber, peršun'
    ],
    instructions: [
      'Zagrejte rernu na 200°C. U pleh stavite cvetiće brokolija začinjene kašikom maslinovog ulja i belim lukom.',
      'U sredinu položite filete lososa, premažite ih ostatkom ulja, začinite i pokrijte kolutovima limuna.',
      'Pecite u rerni 15-18 minuta dok losos ne postane sočan i neproziran.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Losos je kralj omega-3 masnih kiselina koje štite krvne sudove, smanjuju upale i čuvaju zdravlje mozga.'
  },
  {
    id: 'riba2',
    title: 'Pečena Pastrmka sa Belim Lukom',
    category: 'riba',
    subcategory: 'Bela riba',
    prepTime: 30,
    calories: 290,
    protein: 28,
    carbs: 3,
    fat: 14,
    ingredients: [
      '1 očišćena pastrmka (oko 300g)',
      '3 čena belog luka (sitno naseckana)',
      'Svež peršun, 1 kašika maslinovog ulja',
      'Sok od pola limuna, morska so'
    ],
    instructions: [
      'Operite i prosušite pastrmku, pa je blago posolite sa spoljne i unutrašnje strane.',
      'Unutrašnjost ribe napunite seckanim belim lukom i peršunom, pa je prelijte kašikom maslinovog ulja.',
      'Uvijte labavo u papir za pečenje i pecite u rerni na 190°C oko 20-25 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Pastrmka iz naših planinskih reka je lagana za varenje, niskokalorična i obiluje gvožđem i kalijumom.'
  },
  {
    id: 'riba3',
    title: 'Grilovana Skuša sa Ruzmarinom',
    category: 'riba',
    subcategory: 'Plava riba',
    prepTime: 20,
    calories: 340,
    protein: 26,
    carbs: 2,
    fat: 22,
    ingredients: [
      '2 fileta skuše',
      '1 kašika maslinovog ulja',
      'Grančica ruzmarina, 1 limun, so'
    ],
    instructions: [
      'Premažite filete skuše maslinovim uljem, posolite i začinite listićima ruzmarina.',
      'Pecite na dobro zagrejanom gril tiganju sa kožom nadole oko 6 minuta, pa okrenite i pecite još 3 minuta.',
      'Poslužite toplo, bogato preliveno svežim limunovim sokom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Skuša je jedna od najhranljivijih plavih riba, izuzetno bogata vitaminom D koji je ključan za imunitet i kosti.'
  },
  {
    id: 'riba4',
    title: 'Salata sa Crvenim Pasuljem i Tunjevinom',
    category: 'riba',
    subcategory: 'Pljeskavice i salate',
    prepTime: 12,
    calories: 295,
    protein: 22,
    carbs: 18,
    fat: 11,
    ingredients: [
      '1 konzerva tunjevine u sopstvenom soku',
      '150g kuvanog crvenog pasulja',
      '1/2 crvenog luka',
      '1 kašika maslinovog ulja, limun, so'
    ],
    instructions: [
      'Ocedite tunjevinu i lagano je usitnite viljuškom u činiji.',
      'Dodajte crveni pasulj i sitno naseckani crveni luk.',
      'Začinite maslinovim uljem, svežim sokom od limuna i prstohvatom morske soli.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Brz i kompletan obrok koji spaja biljne i životinjske proteine, idealan za poneti na posao.'
  },
  {
    id: 'riba5',
    title: 'Filet Oslića u Rerni sa Povrćem',
    category: 'riba',
    subcategory: 'Bela riba',
    prepTime: 25,
    calories: 210,
    protein: 24,
    carbs: 14,
    fat: 6,
    ingredients: [
      '300g fileta oslića (hek)',
      '1 šargarepa, 1 tikvica',
      '1/2 crvene paprike',
      '1 kašika maslinovog ulja, začini, so'
    ],
    instructions: [
      'Povrće narežite na tanje trake (žilijen), pa ga pomešajte sa kašikom ulja i solju u plehu.',
      'Preko povrća poređajte filete oslića, začinite ih sušenim biljem po ukusu.',
      'Pecite u zagrejanoj rerni na 180°C oko 20 minuta dok riba i povrće ne budu pečeni.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Oslić je najnemasnija riba sa minimalnim udelom kalorija, što je čini idealnom za lagani večernji režim.'
  },

  // ==========================================
  // Jela bez Mesa (Vegetarian) - 26 Recipes
  // ==========================================
  ...VEG_RECIPES,
  {
    id: 'o3',
    title: 'Tikvice Punjene Crvenim Sočivom',
    category: 'jela-bez-mesa',
    subcategory: 'Punjena jela',
    prepTime: 30,
    calories: 260,
    protein: 12,
    carbs: 34,
    fat: 6,
    ingredients: [
      '2 veće tikvice',
      '100g crvenog sočiva',
      '1 glavica crnog luka',
      '1 šolja paradajz pelata',
      '1 kašika maslinovog ulja, slatka paprika, so, peršun'
    ],
    instructions: [
      'Presecite tikvice uzdužno i kašičicom izdubite sredinu (sredinu sitno naseckajte).',
      'Izdinstajte luk, dodajte sredinu tikvica, oprano sočivo, papriku, pelat i malo vode. Dinstajte 10 minuta.',
      'Napunite polovine tikvica nadevom, poređajte u pleh sa malo vode i pecite na 190°C oko 20 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Crveno sočivo se kuva ekstremno brzo bez potapanja i predstavlja izvrstan izvor biljnih vlakana.'
  },
  {
    id: 'o8',
    title: 'Zeleni Fit Omlet sa Kozjim Sirom',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 12,
    calories: 230,
    protein: 16,
    carbs: 4,
    fat: 17,
    ingredients: [
      '3 jaja',
      'Šaka bebi spanaća',
      '30g mekog kozjeg sira',
      '1/2 kašičice kokosovog ulja, so, biber'
    ],
    instructions: [
      'Umutite jaja sa solju i biberom, pa ubacite opran spanać.',
      'Sipajte smesu na tiganj sa malo otopljenog ulja i pecite poklopljeno 3 minuta.',
      'Namrvite kozji sir preko polovine omleta, preklopite ga i pecite još minut.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kozji sir sadrži znatno manje laktoze od kravljeg sira i mnogo je lakši za varenje i probavu.'
  },
  {
    id: 'o11',
    title: 'Paprike Punjene Integralnim Pirinčem',
    category: 'jela-bez-mesa',
    subcategory: 'Punjena jela',
    prepTime: 45,
    calories: 270,
    protein: 8,
    carbs: 45,
    fat: 6,
    ingredients: [
      '4 babure paprike',
      '120g integralnog pirinča',
      '150g naseckanih šampinjona',
      '1 glavica crnog luka, 1 šargarepa',
      '250ml kuvanog paradajza, so, peršun, 1 kašika ulja'
    ],
    instructions: [
      'Odsecite vrhove paprika i očistite ih od semenki.',
      'Izdinstajte luk, šampinjone, šargarepu i pirinač oko 7 minuta uz malo vode i so.',
      'Napunite paprike nadevom, poređajte ih uspravno, prelijte kuvanim paradajzom i pecite na 190°C 40 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Slatke babure obiluju vitaminom C koji se delimično čuva i tokom termičke obrade.'
  },
  {
    id: 'bezmesa4',
    title: 'Grilovano Povrće sa Tofu Sirom',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 15,
    calories: 195,
    protein: 11,
    carbs: 12,
    fat: 10,
    ingredients: [
      '150g tofu sira (dimljenog)',
      '1 tikvica, 1 crvena paprika',
      '100g šampinjona na listiće',
      '1 kašika maslinovog ulja, soja sos, origano'
    ],
    instructions: [
      'Nasecite tofu sir na kockice i blago poprskajte sa nekoliko kapi soja sosa.',
      'Ispecite tikvice, papriku i šampinjone na gril tiganju sa maslinovim uljem.',
      'Pred kraj pečenja ubacite kockice tofu sira i pecite još 3 minuta uz posipanje origanom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Tofu sir je kompletan biljni protein sa niskim udelom zasićenih masti i ne sadrži holesterol.'
  },
  {
    id: 'bezmesa5',
    title: 'Plavi Patlidžan Zapečen sa Paradajzom',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 30,
    calories: 165,
    protein: 5,
    carbs: 16,
    fat: 8,
    ingredients: [
      '1 krupniji plavi patlidžan',
      '2 zrela paradajza na kolutove',
      '50g rendanog biljnog sira',
      '1 kašika maslinovog ulja, 2 čena belog luka, bosiljak, so'
    ],
    instructions: [
      'Nasecite patlidžan na deblje kolutove, posolite i ostavite 15 minuta da pusti gorčinu, pa isperite.',
      'Poređajte kolutove patlidžana u pleh, na svaki stavite kolut paradajza, beli luk i bosiljak.',
      'Poprskajte maslinovim uljem, pospite sirom i pecite na 190°C oko 20-25 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1624462966581-bc6d768cbce5?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Patlidžan sadrži snažan antioksidans nasunin, koji štiti ćelijske membrane od slobodnih radikala.'
  },

  // ==========================================
  // Testo (Dough / Breads) - 29 Recipes
  // ==========================================
  ...DOUGH_RECIPES,
  {
    id: 't1',
    title: 'Integralni Hleb od Heljde i Spelte',
    category: 'testo',
    subcategory: 'Hlebovi i peciva',
    prepTime: 40,
    calories: 165,
    protein: 6,
    carbs: 28,
    fat: 5,
    ingredients: [
      '250g heljdinog brašna',
      '250g speltinog brašna',
      '1 prašak za pecivo, 1 kašičica sode',
      '2 kašike lanenog semena',
      '3 kašike maslinovog ulja, 400ml gazirane vode, so'
    ],
    instructions: [
      'Pomešajte suve sastojke: heljdino i speltino brašno, lan, so, sodu i prašak za pecivo.',
      'Umešajte maslinovo ulje i gaziranu vodu drvenom varjačom oko 5 minuta.',
      'Dobijeno gusto i lepljivo testo pecite u kalupu sa papirom na 180°C oko 40-45 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Savršen beskvasni hleb koji se izuzetno lako vari i sprečava nadutost.'
  },
  {
    id: 'testo2',
    title: 'Integralni Mafini sa Tikvicama',
    category: 'testo',
    subcategory: 'Hlebovi i peciva',
    prepTime: 25,
    calories: 140,
    protein: 5,
    carbs: 18,
    fat: 4,
    ingredients: [
      '1 srednja tikvica (rendana)',
      '150g ražanog brašna',
      '2 domaća jaja',
      '2 kašike maslinovog ulja, prstohvat soli, prašak za pecivo'
    ],
    instructions: [
      'Umutite jaja sa uljem i solju, pa dodajte rendanu tikvicu (necediti je radi sočnosti).',
      'Umešajte ražano brašno pomešano sa praškom za pecivo.',
      'Sipajte u kalupe za mafine i pecite na 180°C oko 20 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ražano brašno obezbeđuje visoku dozu vlakana rastvorljivih u vodi koja blagotvorno utiču na nivo holesterola.'
  },
  {
    id: 'testo3',
    title: 'Pogačice od Speltinog Brašna',
    category: 'testo',
    subcategory: 'Hlebovi i peciva',
    prepTime: 20,
    calories: 155,
    protein: 6,
    carbs: 22,
    fat: 5,
    ingredients: [
      '200g speltinog integralnog brašna',
      '100g nemasnog sitnog sira',
      '1 jaje',
      '2 kašike maslinovog ulja, so, prašak za pecivo, susam'
    ],
    instructions: [
      'Zamesite glatko testo od speltinog brašna, sira, jaja, ulja, soli i praška za pecivo.',
      'Oblikujte male pogačice dlanovima i poređajte ih u pleh sa papirom.',
      'Pospite sa malo susama i pecite na 190°C oko 15 minuta dok ne dobiju finu koricu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Spelta je drevna žitarica koja sadrži slabiji gluten od moderne pšenice, pa je lakša za probavni sistem.'
  },
  {
    id: 'testo4',
    title: 'Domaća Beskvasna Proja sa Heljdom',
    category: 'testo',
    subcategory: 'Hlebovi i peciva',
    prepTime: 25,
    calories: 160,
    protein: 5,
    carbs: 24,
    fat: 5,
    ingredients: [
      '150g heljdinog brašna',
      '100g kukuruznog griza',
      '200ml mineralne vode',
      '50g nemasnog sira, 1 jaje, 2 kašike ulja, prašak za pecivo'
    ],
    instructions: [
      'Umutite jaje sa mineralnom vodom i uljem, pa dodajte izmrvljeni nemasni sir.',
      'Umešajte heljdino brašno, kukuruzni griz, so i prašak za pecivo.',
      'Sipajte u manji pleh i pecite na 200°C oko 20 minuta dok ne porumeni.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Savršena beskvasna proja sa heljdom koja se uklapa u zdrav doručak uz kiselo mleko po zvaničnim preporukama.'
  },
  {
    id: 'testo5',
    title: 'Slani Krekeri sa Semenkama',
    category: 'testo',
    subcategory: 'Hlebovi i peciva',
    prepTime: 20,
    calories: 125,
    protein: 4,
    carbs: 14,
    fat: 6,
    ingredients: [
      '100g speltinog brašna, 50g ovsenog brašna',
      '2 kašike lanenog semena',
      '2 kašike susama i suncokreta',
      '3 kašike maslinovog ulja, 50ml tople vode, so'
    ],
    instructions: [
      'Pomešajte oba brašna, semenke i so, pa umešajte ulje i postepeno toplu vodu.',
      'Razvijte oklagijom tanko testo direktno na papiru za pečenje i isecite ga na kocke.',
      'Pecite u rerni na 180°C oko 12 minuta dok ne postanu hrskavi.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Zdravi domaći krekeri puni vlakana i minerala, idealna hrskava grickalica tokom radnog dana.'
  },

  // ==========================================
  // Sendviči (Sandwiches) - 5 Recipes
  // ==========================================
  ...SANDWICH_RECIPES,

  // ==========================================
  // Paštete i Namazi (Spreads) - 10 Recipes
  // ==========================================
  ...SPREAD_RECIPES,

  // ==========================================
  // Sokovi i Smoothie (Juices) - 22 Recipes
  // ==========================================
  ...JUICE_RECIPES,

  // ==========================================
  // Kaše (Porridges / Bowls) - 7 Recipes
  // ==========================================
  ...PORRIDGE_RECIPES,

  // ==========================================
  // Salate (Salads) - 22 Recipes
  // ==========================================
  ...SALAD_RECIPES
];

export const BASE_RECIPES: Recipe[] = RAW_BASE_RECIPES.map(recipe => ({
  ...recipe,
  imageUrl: recipe.imageUrl || getBestImageForRecipe(recipe.title, recipe.category, recipe.ingredients)
}));
