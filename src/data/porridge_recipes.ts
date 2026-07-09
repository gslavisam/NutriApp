import { Recipe } from '../types';

export const PORRIDGE_RECIPES: Recipe[] = [
  {
    id: 'porridge_1',
    title: 'Kaša od prosa sa jabukom',
    category: 'kaše',
    subcategory: 'Recepti: Kaše i sutlijaš',
    prepTime: 20,
    calories: 195,
    protein: 5,
    carbs: 42,
    fat: 2,
    ingredients: [
      '125 g prosa',
      '2 jabuke',
      '450 ml vode'
    ],
    instructions: [
      'Jabuke oljuštiti i iseckati na kockice.',
      'Naliti sa 450 ml vode i staviti na šporet da se kuva dok ne provri.',
      'Čim voda proključa, dodati 125 g prethodno opranog prosa, smanjiti temperaturu i kuvati sve zajedno još tačno 5 minuta.',
      'Nakon toga skinuti sa ringle i ostaviti poklopljeno 10 minuta da odstoji i proso upije tečnost.',
      'Sve prebaciti u blender ili izmiksati štapnim mikserom u glatku kašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Proso je drevna alkalizujuća žitarica bez glutena, izuzetno blaga za želudac, a u kombinaciji sa jabukom pruža stabilnu energiju i laku probavljivost.'
  },
  {
    id: 'porridge_2',
    title: 'Kaša od voća i žitarica (Kinoa i heljda)',
    category: 'kaše',
    subcategory: 'Recepti: Kaše i sutlijaš',
    prepTime: 25,
    calories: 220,
    protein: 7,
    carbs: 45,
    fat: 3,
    ingredients: [
      '1/2 šolje kinoe',
      '1/2 šolje oljuštenog zrna heljde',
      '2 šolje jabuka (iseckanih na kockice)',
      'Voda za kuvanje'
    ],
    instructions: [
      'U odvojenim posudama skuvati kinou i heljdu prema standardnom uputstvu.',
      'Kada su skuvane, dobro ih ocediti od eventualnog viška vode.',
      'U posudu sa kuvanim žitaricama dodati dve šolje iseckanih jabuka.',
      'Sve zajedno dobro izmiksati u blenderu dok se ne dobije ujednačena kaša.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Heljda obezbeđuje rutin za zdravlje krvnih sudova, dok kinoa donosi svih 9 esencijalnih aminokiselina.'
  },
  {
    id: 'porridge_3',
    title: 'Kaša sa pirinčem i jabukama',
    category: 'kaše',
    subcategory: 'Recepti: Kaše i sutlijaš',
    prepTime: 20,
    calories: 180,
    protein: 4,
    carbs: 39,
    fat: 1,
    ingredients: [
      '50 g prethodno skuvanog integralnog pirinča',
      '2 šolje jabuka (iseckanih na kockice)'
    ],
    instructions: [
      'Skuvani integralni pirinač i kockice svežih jabuka staviti u blender ili odgovarajuću posudu.',
      'Temeljno ih izmiksati štapnim mikserom dok se sve komponente ne sjedine u gustu voćnu kašu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Jednostavan i lako svarljiv doručak ili užina, idealan za osetljiv digestivni trakt.'
  },
  {
    id: 'porridge_4',
    title: 'Ovsena kaša sa šljivama i jogurtom',
    category: 'kaše',
    subcategory: 'Recepti: Kaše i sutlijaš',
    prepTime: 10,
    calories: 230,
    protein: 8,
    carbs: 42,
    fat: 4,
    ingredients: [
      '5 kašika ovsenih pahuljica',
      '2 kašike lana (mlevenog ili u zrnu)',
      '4 suve ili sveže šljive',
      '400 ml jogurta'
    ],
    instructions: [
      'U činiju sipati ovsene pahuljice i lan.',
      'Suve ili sveže šljive očistiti od koštica, sitno ih naseckati i dodati u žitarice.',
      'Sve preliti sa 400 ml jogurta.',
      'Dobro promešati i ostaviti malo da odstoji kako bi pahuljice omekšale pre konzumiranja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kombinacija ovsa, lana i šljiva nudi neverovatno bogatstvo dijetalnih vlakana koja značajno poboljšavaju varenje i metabolizam.'
  },
  {
    id: 'porridge_5',
    title: 'Dijetalni sutlijaš',
    category: 'kaše',
    subcategory: 'Recepti: Kaše i sutlijaš',
    prepTime: 25,
    calories: 210,
    protein: 4,
    carbs: 45,
    fat: 1,
    ingredients: [
      'Integralni pirinač (količina po želji/potrebi)',
      '2 kašike suvog grožđa',
      '100 ml vode',
      'Agava sirup (za zaslađivanje)'
    ],
    instructions: [
      'Integralni pirinač staviti da se kuva u vodi.',
      'Pred sam kraj kuvanja, kada je pirinač skoro potpuno mekan, u šerpu uliti još 100 ml vode i dodati dve kašike suvog grožđa.',
      'Kuvati sve zajedno na laganoj vatri još tačno 5 minuta.',
      'Skloniti sa šporeta i po ukusu zasladiti sa malo agava sirupa.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Integralni pirinač zadržava svoju spoljašnju opnu bogatu vitaminima B grupe, dok suvo grožđe daje prirodnu slatkoću bez potrebe za belim šećerom.'
  },
  {
    id: 'porridge_6',
    title: 'Bogati voćni miks sa ovsenim pahuljicama',
    category: 'kaše',
    subcategory: 'Bogati voćno-žitarni miksevi',
    prepTime: 15,
    calories: 290,
    protein: 8,
    carbs: 52,
    fat: 7,
    ingredients: [
      '4–5 supenih kašika ovsenih pahuljica',
      '2 supene kašike čija (chia) semenki',
      '2 supene kašike mlevenog lana',
      '150 ml vrele vode',
      '1/2 ceđene pomorandže (sok)',
      '1 jabuka',
      '1 kivi',
      '100 g malina',
      '1 supena kašika suvog grožđa',
      '5 iseckanih suvih šljiva',
      '5–10 badema (mlevenih ili u komadu)',
      'Napomena: Voće možete menjati i birati drugo sezonsko voće po želji.'
    ],
    instructions: [
      'U dublju činiju sipati ovsene pahuljice, čija semenke i mleveni lan.',
      'Preliti ih sa 150 ml vrele vode i ostaviti par minuta da nabubre.',
      'Jabuku i kivi očistiti i iseći na kockice.',
      'Preko nabubrelih pahuljica sipati sveže isceđen sok od pola pomorandže.',
      'Dodati pripremljenu jabuku, kivi, 100 g malina, suvo grožđe i iseckane suve šljive.',
      'Na kraju sve posuti bademima.',
      'Može se jesti odmah, a možete ostaviti i u frižideru da se malo ohladi.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Prava vitaminska i energetska bomba za početak dana, prepuna antioksidanasa, minerala i kvalitetnih nezasićenih masnih kiselina.'
  },
  {
    id: 'porridge_7',
    title: 'Voćni miks sa integralnim pirinčem',
    category: 'kaše',
    subcategory: 'Bogati voćno-žitarni miksevi',
    prepTime: 15,
    calories: 260,
    protein: 5,
    carbs: 54,
    fat: 5,
    ingredients: [
      'Prethodno skuvani integralni pirinač (količina za obrok)',
      '1/2 ceđene pomorandže (sok)',
      'Najviše 3 vrste dozvoljenog voća (npr. 1 jabuka, ili 150 g malina/trešanja/jagoda/višanja, ili 1 breskva, ili 2 mandarine, ili 2 kivija)',
      '5 suvih šljiva ili suvog grožđa',
      '10 komada badema',
      'Opciono: 1 kašika čija (chia) semenki'
    ],
    instructions: [
      'Preko prethodno skuvanog i prohlađenog integralnog pirinča preliti sveže isceđen sok od pola pomorandže.',
      'Izabrano voće (najviše tri vrste sa spiska) dobro oprati, očistiti i iseckati na sitnije komade, pa dodati pirinču.',
      'Umešati suve šljive (ili suvo grožđe) i cele ili iseckane bademe.',
      'Po želji, u ovaj hranljivi miks možete dodati i jednu kašiku čija semenki, sve dobro promešati i poslužiti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Integrisanje kuvanog pirinča sa voćem stvara izuzetno blagu, visokoenergetsku i zdravu kombinaciju, savršenu za oporavak mišića.'
  }
];
