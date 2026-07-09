import { DayPlan } from '../types';

// ==========================================
// TAČAN PROGRAM ISHRANE - NEDELJA 1 I 2 (Iz dokumenta nutricioniste)
// ==========================================
export const WEEK_1_PLAN: DayPlan[] = [
  {
    dayName: 'Ponedeljak (Dan 1)',
    meals: {
      dorucak: {
        title: 'Proteinski doručak sa jajima',
        description: '2 kuvana jajeta i 7 belanaca uz salatu i hleb',
        ingredients: ['2 kuvana jajeta', '7 kuvanih belanaca', '4 kriške integralnog hleba (40g po kriški)', 'Sezonska sveža salata (kupus, krastavac ili zelena salata)'],
        calories: 380,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Bogata voćna salata',
        description: 'Izuzetan vitaminski koktel za energiju i sitost',
        ingredients: ['Jabuka', 'Pomorandža', 'Kruška (ukupno voća 800g)'],
        calories: 220,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Pileće belo meso sa tikvicama',
        description: 'Grilovano belo meso bez ulja sa salatom',
        ingredients: ['400g pilećeg belog mesa (grilovano bez ulja)', '250g grilovanih tikvica', 'Sveža salata (min 300g, npr. zelena lisnata salata)'],
        calories: 450,
        prepTime: '20 min'
      },
      vecera: {
        title: 'Lagana salata sa sirom',
        description: 'Kremasti niskomasni sir uz sveže povrće',
        ingredients: ['400g niskomasnog mladog sira (0-1% m.m.)', 'Sezonska sveža salata (krastavac, rotkvice, celer)'],
        calories: 240,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1290,
    dailyProtein: 125,
    dailyCarbs: 110,
    dailyFat: 24,
    wellnessTip: 'Dan započnite čajem od peteljki trešnje ili čajem od rastavića (koji je odličan za upale mokraćnih kanala i detoks) sa vitaminom C nakon buđenja!'
  },
  {
    dayName: 'Utorak (Dan 2)',
    meals: {
      dorucak: {
        title: 'Integralni sendviči sa pilećim prsima',
        description: 'Hrskavi i zasitni sendviči po recepturi',
        ingredients: ['4 integralna sendviča', 'Nemasna pileća prsa (tanke šnite)', 'Mladi sir namaz', 'Salata'],
        calories: 420,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Pomorandže i bademi',
        description: 'Slatko-kiseli balans vitamina C i zdravih masti',
        ingredients: ['3 pomorandže', '10 sirovih badema'],
        calories: 210,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Riba sa barenim brokolijem',
        description: 'Ukusna orada ili pastrmka pripremljena bez ulja',
        ingredients: ['650g očišćene orade ili pastrmke (pečeno bez kože)', '250g barenog brokolija', 'Sveža salata (min 300g)'],
        calories: 540,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Cezar salata sa piletinom',
        description: 'Lagana verzija popularne salate po recepturi',
        ingredients: ['300g grilovanog pilećeg belog mesa', 'Zelena salata, rukola', 'Preliv od jogurta 0-1% i senfa'],
        calories: 320,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1490,
    dailyProtein: 142,
    dailyCarbs: 115,
    dailyFat: 38,
    wellnessTip: 'Riba obiluje omega-3 masnim kiselinama koje čuvaju vaše krvne sudove i jačaju imunitet.'
  },
  {
    dayName: 'Sreda (Dan 3)',
    meals: {
      dorucak: {
        title: 'Domaća palenta sa kiselim mlekom',
        description: 'Tradicionalan i lagan doručak bogat vlaknima',
        ingredients: ['400g kuvane palente', '700ml kiselog mleka (2.8% m.m.)', '1 kašika čia semenki'],
        calories: 460,
        prepTime: '12 min'
      },
      uzina: {
        title: 'Jabuke i bademi',
        description: 'Vlakna iz jabuke i minerali iz badema',
        ingredients: ['3 jabuke', '10 sirovih badema'],
        calories: 220,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Ćureće belo meso sa paprikama',
        description: 'Nemasni proteini uz aromatičnu grilovanu papriku',
        ingredients: ['400g ćurećeg belog mesa (grilovano bez ulja)', '250g grilovane paprike', 'Sveža salata (zelena salata ili kupus)'],
        calories: 460,
        prepTime: '20 min'
      },
      vecera: {
        title: 'Mladi sir sa paradajzom',
        description: 'Jednostavna i proteinska večera',
        ingredients: ['500g nemasnog mladog sira (0-1% m.m.)', 'Paradajz salata (do 300g, jednom u toku dana)'],
        calories: 290,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1430,
    dailyProtein: 112,
    dailyCarbs: 155,
    dailyFat: 32,
    wellnessTip: 'Razmak između obroka neka uvek bude između 3.45 i 4 sata od završetka prethodnog obroka!'
  },
  {
    dayName: 'Četvrtak (Dan 4)',
    meals: {
      dorucak: {
        title: 'Voćni mix sa ovsenim pahuljicama',
        description: 'Energetska kaša za savršen početak radne nedelje',
        ingredients: ['7-8 kašika ovsenih pahuljica', 'Topla voda 100ml', 'Pomešano sezonsko voće (jabuka, šumsko voće)'],
        calories: 360,
        prepTime: '5 min'
      },
      uzina: {
        title: 'Sveže pomorandže',
        description: 'Vitaminska bomba za imunitet',
        ingredients: ['3 sveže pomorandže'],
        calories: 160,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Paprike punjene mesom i povrćem',
        description: 'Slasne punjene paprike bez zaprške sa salatom',
        ingredients: ['600g punjenih paprika (mleveno ćureće/juneće meso i povrće)', 'Sveža kupus salata'],
        calories: 480,
        prepTime: '40 min'
      },
      vecera: {
        title: 'Salata sa jajima i gril tikvicama',
        description: 'Ukusna i topla salata sa barenim jajima',
        ingredients: ['1 celo jaje i 2 kuvana belanca', 'Grilovani kolutovi tikvica', 'Zelena salata, rukola', 'Hladno ceđeno maslinovo ulje (1 kašika)'],
        calories: 230,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1230,
    dailyProtein: 78,
    dailyCarbs: 145,
    dailyFat: 28,
    wellnessTip: 'Vodu pijte isključivo u gutljajima, nemojte je piti na eks, a dnevni unos ograničite na oko 2.5l.'
  },
  {
    dayName: 'Petak (Dan 5)',
    meals: {
      dorucak: {
        title: 'Hleb sa sirnim namazom i šargarepom',
        description: 'Hrskavi integralni zalogaji sa domaćim namazom',
        ingredients: ['4 kriške integralnog hleba (40g po kriški)', '400g domaćeg sirnog namaza sa narendanom šargarepom', 'Sveža salata (krastavac)'],
        calories: 410,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Svež crveni nar',
        description: 'Bogatstvo antioksidanasa za cirkulaciju',
        ingredients: ['3 sveža nara (zrna)'],
        calories: 240,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Paprike punjene mesom i povrćem',
        description: 'Nastavak ukusnog i krepkog kuvanog jela od juče',
        ingredients: ['600g punjenih paprika', 'Sveža salata (zeleni kupus, krastavac)'],
        calories: 480,
        prepTime: '5 min'
      },
      vecera: {
        title: 'Potaž od bundeve sa kiselim mlekom',
        description: 'Topli, kremasti potaž koji greje stomak',
        ingredients: ['500ml domaćeg potaža od bundeve (bez ulja i zaprške)', '200g kiselog mleka (2.8% m.m.)'],
        calories: 260,
        prepTime: '20 min'
      }
    },
    dailyCalories: 1390,
    dailyProtein: 58,
    dailyCarbs: 185,
    dailyFat: 22,
    wellnessTip: 'Izbegavajte beli hleb i proizvode od belog brašna, oni imaju visok glikemijski indeks i slabu nutritivnu vrednost.'
  },
  {
    dayName: 'Subota (Dan 6)',
    meals: {
      dorucak: {
        title: 'Zeleni proteinski omlet',
        description: 'Omlet od belanaca bogat čistim proteinima bez hleba',
        ingredients: ['2 cela jaja', '7 belanaca', 'Svež spanać ili blitva', 'Sezonska salata'],
        calories: 310,
        prepTime: '8 min'
      },
      uzina: {
        title: 'Jogurt sa čia semenkama',
        description: 'Zdrav napitak za bolju probavu',
        ingredients: ['700ml nemasnog jogurta (0-1% m.m.)', '2 kašika čia semenki'],
        calories: 320,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Pileće belo meso sa kupus salatom',
        description: 'Jednostavno, čisto i izuzetno proteinsko jelo',
        ingredients: ['400g pilećeg belog mesa (pečenog na grilu)', 'Velika porcija salate od svežeg kupusa (min 300g)'],
        calories: 420,
        prepTime: '15 min'
      },
      vecera: {
        title: 'Mladi sir sa paradajzom',
        description: 'Lagani proteini koji se sporo vare tokom noći',
        ingredients: ['500g nemasnog mladog sira (0-1% m.m.)', 'Svež paradajz (sa malo kalijumove soli)'],
        calories: 290,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1340,
    dailyProtein: 148,
    dailyCarbs: 65,
    dailyFat: 32,
    wellnessTip: 'Nikada nemojte kombinovati mlečne proizvode sa jajima, mesom ili ribom u istom obroku!'
  },
  {
    dayName: 'Nedelja (Dan 7)',
    meals: {
      dorucak: {
        title: 'Palenta sa kefirom',
        description: 'Kremasta topla palenta sa osvežavajućim kefirom',
        ingredients: ['400g kuvane palente', '700ml kefira (0.5% m.m. ili nemasnog jogurta)'],
        calories: 440,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Jabuke i kivi',
        description: 'Osvežavajući voćni par bogat vitaminom C',
        ingredients: ['3 jabuke', '1 svež kivi'],
        calories: 195,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Zdrava musaka od piletine i tikvica',
        description: 'Modifikovana niska-kalorijska verzija omiljenog jela',
        ingredients: ['550g musake (seckano pileće belo meso, kolutovi tikvica, jaje, bez ulja)', 'Sveža salata (zelena ili kupus)'],
        calories: 490,
        prepTime: '45 min'
      },
      vecera: {
        title: 'Lagana orada salata',
        description: 'Fina morska orada sa obiljem svežeg zelenila',
        ingredients: ['300g pečene orade (očišćene od kostiju i kožice)', 'Mešana zelena salata, rukola', 'Limunov sok, 1 kašičica hladno ceđenog maslinovog ulja'],
        calories: 280,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1405,
    dailyProtein: 115,
    dailyCarbs: 140,
    dailyFat: 26,
    wellnessTip: 'Večera se jede najkasnije do 21h! Ako vam je večera kasno, radije pojedite neku od opcija za noćnu užinu.'
  }
];

export const WEEK_2_PLAN: DayPlan[] = [
  {
    dayName: 'Ponedeljak (Dan 1)',
    meals: {
      dorucak: {
        title: 'Ovsene pahuljice sa voćnim miksom',
        description: 'Topla ovsena kaša bogata biljnim vlaknima',
        ingredients: ['7 kašika ovsenih pahuljica', 'Vrela voda 100ml', 'Sveže pasirano voće (jabuka ili kruška)'],
        calories: 330,
        prepTime: '5 min'
      },
      uzina: {
        title: 'Sveže crvene jabuke',
        description: 'Vlakna i pektin za odličnu probavu',
        ingredients: ['3 sveže jabuke'],
        calories: 160,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Šumski rižoto od integralnog pirinča',
        description: 'Rižoto sa pečurkama pripremljen po zdravoj recepturi',
        ingredients: ['500g rižota (integralni pirinač, šampinjoni, vrganji, začini)', 'Sveža kupus salata'],
        calories: 440,
        prepTime: '35 min'
      },
      vecera: {
        title: 'Grilovana piletina sa zelenom salatom',
        description: 'Jednostavni, nemasni i čisti proteini',
        ingredients: ['300g pilećeg belog mesa (gril)', 'Velika mešana zelena salata (krastavac, rukola, zelena salata)'],
        calories: 310,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1240,
    dailyProtein: 86,
    dailyCarbs: 165,
    dailyFat: 18,
    wellnessTip: 'Pečurke nemojte nikada kombinovati sa mesom, jajima niti mlečnim proizvodima!'
  },
  {
    dayName: 'Utorak (Dan 5)',
    meals: {
      dorucak: {
        title: 'Palenta sa mladim sirom',
        description: 'Složen doručak koji daje energiju tokom celog dana',
        ingredients: ['400g kuvane palente', '400g nemasnog mladog sira (0-1% m.m.)'],
        calories: 430,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Mandarine i bademi',
        description: 'Mandarine bogate vitaminom C i hrskavi bademi',
        ingredients: ['5 svežih mandarina', '10 sirovih badema'],
        calories: 220,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Slatki kupus sa ćuretinom',
        description: 'Bogato kuvano jelo bez zaprške sa nemasnim mesom',
        ingredients: ['600g kuvanog slatkog kupusa sa ćurećim belim mesom', 'Sveža salata (krastavac ili rotkvice)'],
        calories: 470,
        prepTime: '45 min'
      },
      vecera: {
        title: 'Grilovane pečurke sa senfom',
        description: 'Zasitan i niskokaloričan večernji obrok',
        ingredients: ['500g grilovanih šampinjona/bukovača', 'Domaći preliv od 1 kašičice senfa i limuna', 'Zelena salata'],
        calories: 180,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1300,
    dailyProtein: 88,
    dailyCarbs: 150,
    dailyFat: 26,
    wellnessTip: 'Sveža salata uz ručak i večeru treba da bude u porciji od minimum 300g za optimalan unos vlakana i mikronutrijenata.'
  },
  {
    dayName: 'Sreda (Dan 6)',
    meals: {
      dorucak: {
        title: 'Omlet sa spanaćem i hlebom',
        description: 'Ukusni omlet sa mladim spanaćem i integralnim hlebom',
        ingredients: ['2 cela jaja', '6 belanaca', '150g svežeg spanaća', '2 kriške integralnog hleba', 'Sveža salata'],
        calories: 410,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Zeleno voće sa bademima i cimetom',
        description: 'Savršen antioksidativni miks za stabilan šećer',
        ingredients: ['1 sveža pomorandža', '1 jabuka', '10 sirovih badema', 'Pola kašičice cimeta za posipanje'],
        calories: 230,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Slatki kupus sa ćuretinom',
        description: 'Ukusni i krepki ručak od juče za stabilnu energiju',
        ingredients: ['600g kuvanog slatkog kupusa sa ćuretinom', 'Sveža kupus salata'],
        calories: 470,
        prepTime: '5 min'
      },
      vecera: {
        title: 'Zapečena orada sa zelenilom',
        description: 'Riblji proteini i sveže prolećno zelenilo',
        ingredients: ['Pečeni filet orade (očišćena)', 'Mešavina rukole, spanaća i zelene salate', 'Sok od pola limuna'],
        calories: 260,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1370,
    dailyProtein: 122,
    dailyCarbs: 115,
    dailyFat: 32,
    wellnessTip: 'Voće nikada ne jedite neposredno pre ili nakon glavnog obroka, već isključivo kao zasebnu užinu.'
  },
  {
    dayName: 'Četvrtak (Dan 7)',
    meals: {
      dorucak: {
        title: 'Mladi sir sa salatom bez hleba',
        description: 'Izuzetno lagan doručak bogat kalcijumom i proteinima',
        ingredients: ['500g nemasnog mladog sira (0-1% m.m.)', 'Velika porcija sveže salate (krastavac, celer, zelena salata)'],
        calories: 310,
        prepTime: '5 min'
      },
      uzina: {
        title: 'Proteinska užina sa iceberg salatom',
        description: 'Jednostavna užina sa kuvanim jajima i senfom',
        ingredients: ['2 cela jaja', '3 kuvana belanca', 'Iceberg salata', '1 kašičica senfa'],
        calories: 240,
        prepTime: '10 min'
      },
      rucak: {
        title: 'Grilovana piletina sa salatom',
        description: 'Klasičan zdrav ručak pun čistih proteina',
        ingredients: ['380g pilećeg belog mesa na grilu', 'Sveža mešana salata (min 300g)'],
        calories: 410,
        prepTime: '15 min'
      },
      vecera: {
        title: 'Domaća minestrone supa',
        description: 'Topla supa od obilja povrća i začinskog bilja',
        ingredients: ['500ml domaće minestrone supe (bez testenine i zaprške)'],
        calories: 180,
        prepTime: '25 min'
      }
    },
    dailyCalories: 1140,
    dailyProtein: 118,
    dailyCarbs: 65,
    dailyFat: 28,
    wellnessTip: 'Ništa nemojte jesti minimum 2 sata pre spavanja kako bi se vaš probavni sistem odmorio.'
  },
  {
    dayName: 'Petak (Dan 1)',
    meals: {
      dorucak: {
        title: 'Hleb sa domaćom pilećom paštetom',
        description: 'Domaći zdravi namaz na integralnom hlebu',
        ingredients: ['3 kriške integralnog hleba', '350g domaće pileće paštete (pileće belo, mladi sir, začini)', 'Sveža salata (krastavac)'],
        calories: 420,
        prepTime: '12 min'
      },
      uzina: {
        title: 'Osvežavajuća voćna salata',
        description: 'Miks jabuke, kruške i agruma',
        ingredients: ['Sezonsko voće (ukupno 600g)'],
        calories: 180,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Musaka od piletine i tikvica',
        description: 'Zapečena zdrava musaka bez kapi ulja',
        ingredients: ['550g domaće musake sa piletinom i tikvicama', 'Sveža salata od krastavca i rotkvica'],
        calories: 490,
        prepTime: '45 min'
      },
      vecera: {
        title: 'Pljeskavice od povrća sa salatom',
        description: 'Zapečene lagane pljeskavice bogate vlaknima',
        ingredients: ['300g pljeskavica od povrća (tikvica, šargarepa, belance)', 'Sveža zelena salata (zelena salata, radić)'],
        calories: 220,
        prepTime: '25 min'
      }
    },
    dailyCalories: 1310,
    dailyProtein: 85,
    dailyCarbs: 165,
    dailyFat: 24,
    wellnessTip: 'Dan započnite toplom vodom ili blagim čajem. Aloja vera sirup (2 kašike na 150ml vode) je odličan za jutarnji detoks.'
  },
  {
    dayName: 'Subota (Dan 2)',
    meals: {
      dorucak: {
        title: 'Omlet sa paprikom i hlebom',
        description: 'Proteinski omlet sa slatkom crvenom paprikom',
        ingredients: ['2 cela jaja', '6 belanaca', '150g sitno seckane paprike', '3 kriške integralnog hleba', 'Sveža salata'],
        calories: 430,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Sveži zeleni kivi',
        description: 'Raskoš vitamina C i enzima za lakše varenje',
        ingredients: ['6 svežih kivija'],
        calories: 190,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Juneći ćevapi sa grilovanim povrćem',
        description: 'Čisti juneći ćevapi od buta pečeni na grilu',
        ingredients: ['350g junećih ćevapa (čisto meso bez masti)', '100g grilovanog patlidžana', '150g grilovane paprike', 'Sveža salata (kupus ili zelena)'],
        calories: 520,
        prepTime: '20 min'
      },
      vecera: {
        title: 'Mlečni obrok sa salatom',
        description: 'Kiselo mleko sa obiljem hrskave salate',
        ingredients: ['500g kiselog mleka (2.8% m.m.)', 'Mešana sveža salata (minimum 300g)'],
        calories: 230,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1370,
    dailyProtein: 125,
    dailyCarbs: 125,
    dailyFat: 32,
    wellnessTip: 'Svinjsko meso i jagnjetinu izbegavajte u potpunosti zbog visoke koncentracije zasićenih masti i purina.'
  },
  {
    dayName: 'Nedelja (Dan 3)',
    meals: {
      dorucak: {
        title: 'Zapečeni mafini sa tikvicama',
        description: 'Domaći mafini od ražanog brašna i svežih tikvica',
        ingredients: ['350g mafina sa tikvicama po recepturi', '400ml nemasnog jogurta (0-1% m.m.)'],
        calories: 390,
        prepTime: '25 min'
      },
      uzina: {
        title: 'Sveže voće',
        description: 'Miks jabuke i sočne kruške',
        ingredients: ['2 jabuke', '2 kruške'],
        calories: 195,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Brancin sa pireom od karfiola',
        description: 'Prefinjena bela riba i svilenkasti zdravi pire',
        ingredients: ['550g pečenog fileta brancina (bez kožice)', '250g pirea od karfiola (bez putera i mleka)', 'Sveža zelena salata'],
        calories: 480,
        prepTime: '30 min'
      },
      vecera: {
        title: 'Ukusna salata sa jajima i povrćem',
        description: 'Kombinacija kuvanih belanaca i grilovanog patlidžana',
        ingredients: ['1 celo jaje', '2 kuvana belanca', 'Grilovani patlidžan ili špargle', 'Sveža salata, limun i maslinovo ulje'],
        calories: 220,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1285,
    dailyProtein: 108,
    dailyCarbs: 120,
    dailyFat: 28,
    wellnessTip: 'Karfiol je odlična zamena za krompir jer ima znatno manje ugljenih hidrata i kalorija, a daje sjajnu kremastu teksturu pirea.'
  }
];

export const WEEK_3_PLAN: DayPlan[] = [
  {
    dayName: 'Ponedeljak (Dan 1)',
    meals: {
      dorucak: {
        title: 'Hleb sa domaćom pilećom paštetom',
        description: 'Domaći zdravi proteinski namaz sa svežom salatom na integralnom hlebu',
        ingredients: ['350g domaće pileće paštete (grilovano pileće belo meso, nemasni sir, začini)', '4 kriške integralnog hleba (40g po šniti)', 'Sezonska sveža salata (krastavac, zelena salata)'],
        calories: 460,
        prepTime: '12 min'
      },
      uzina: {
        title: 'Sveže kruške',
        description: 'Vlaknima bogata osvežavajuća užina',
        ingredients: ['4 sveže kruške (oko 600g ukupno)'],
        calories: 240,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Pečeni brancin sa barenim brokolijem',
        description: 'Ukusni komad bele morske ribe bez kožice sa barenim povrćem',
        ingredients: ['500g očišćenog pečenog brancina', '200g barenog brokolija', 'Sveža sezonska salata'],
        calories: 510,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Salata sa jajima i tikvicama',
        description: 'Proteinska topla večernja salata po recepturi',
        ingredients: ['1 celo kuvano jaje', '5 kuvanih belanaca', 'Grilovana tikvica (isečena na kolutove)', 'Sveža salata, 1 kašičica maslinovog ulja'],
        calories: 220,
        prepTime: '12 min'
      }
    },
    dailyCalories: 1430,
    dailyProtein: 132,
    dailyCarbs: 168,
    dailyFat: 26,
    wellnessTip: 'Naredne dve nedelje (Nedelja 3 i 4) nakon buđenja popijte 250ml čaja od rastavića sa jednom tabletom vitamina C od 500mg za snažan detoks i izbacivanje suvišne tečnosti!'
  },
  {
    dayName: 'Utorak (Dan 2)',
    meals: {
      dorucak: {
        title: 'Domaća palenta sa kiselim mlekom',
        description: 'Energetski balansiran i lagan tradicionalni doručak',
        ingredients: ['350g kuvane palente', '500g kiselog mleka (2.8% m.m.)'],
        calories: 450,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Sveže pomorandže',
        description: 'Vitaminska užina bogata prirodnim sokovima',
        ingredients: ['4 sveže pomorandže'],
        calories: 200,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Pileći gulaš sa pireom od povrća',
        description: 'Gulaš kuvan bez ulja, sa dinstanim crnim lukom i zdravim pireom',
        ingredients: ['400g pilećeg gulaša', '150g pirea od povrća (karfiol/šargarepa)', 'Sveža sezonska salata'],
        calories: 480,
        prepTime: '35 min'
      },
      vecera: {
        title: 'Cezar salata sa piletinom',
        description: 'Lagani proteini piletine uz mešavinu zelenih salata i dresing od jogurta i senfa',
        ingredients: ['250g pilećeg belog mesa na grilu', 'Mešana zelena salata, rukola', 'Nemasni jogurt (1% m.m.) i kašičica senfa za preliv'],
        calories: 290,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1420,
    dailyProtein: 115,
    dailyCarbs: 175,
    dailyFat: 28,
    wellnessTip: 'Čaj od rastavića je poznat po tome što pomaže u ublažavanju i prevenciji upala mokraćnih kanala, a takođe je odličan prirodni diuretik.'
  },
  {
    dayName: 'Sreda (Dan 3)',
    meals: {
      dorucak: {
        title: 'Hleb sa pilećim prsima i salatom',
        description: 'Hrskavi integralni sendviči sa nemasnim pilećim prsima',
        ingredients: ['250g nemasnih pilećih prsa (šnite)', '3 kriške integralnog hleba', 'Sezonska sveža salata (paradajz, krastavac)'],
        calories: 410,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Voćna salata od jabuke i pomorandže',
        description: 'Svež i aromatičan voćni kup za vitaminski podsticaj',
        ingredients: ['Voćna salata (jabuke i pomorandže - ukupno 600g)'],
        calories: 210,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Pileći gulaš sa pireom od povrća',
        description: 'Ukusan domaći gulaš dinstan u sopstvenom soku bez dodatih masnoća',
        ingredients: ['400g pilećeg gulaša', '150g pirea od mešanog povrća', 'Sveža salata sa kapima jabukovog sirćeta'],
        calories: 480,
        prepTime: '35 min'
      },
      vecera: {
        title: 'Mladi nemasni sir sa svežom salatom',
        description: 'Kremasti niskomasni sir bogat kazeinom za dugu sitost tokom noći',
        ingredients: ['350g mladog nemasnog sira', 'Sveža mešana sezonska salata'],
        calories: 230,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1330,
    dailyProtein: 124,
    dailyCarbs: 154,
    dailyFat: 22,
    wellnessTip: 'Gulaš spremajte tako što ćete meso i luk dinstati na malo vode uz dodatak slatke paprike i začina, bez kapi ulja.'
  },
  {
    dayName: 'Četvrtak (Dan 4)',
    meals: {
      dorucak: {
        title: 'Proteinski obrok sa barenim jajima',
        description: 'Najčistiji oblik proteina za mišićni tonus bez suvišnih ugljenih hidrata',
        ingredients: ['1 celo kuvano jaje', '7 kuvanih belanaca', 'Velika sveža salata (bez hleba)'],
        calories: 320,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Kiselo mleko sa salatom',
        description: 'Osvežavajući probiotski napitak uz svežu salatu',
        ingredients: ['400g kiselog mleka (2.8% m.m.)', 'Sezonska sveža salata'],
        calories: 260,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Grilovana juneća pljeskavica',
        description: 'Pljeskavica od čistog junećeg buta pripremljena na suvo',
        ingredients: ['350g grilovane juneće pljeskavice', 'Sveža salata (zeleni kupus, krastavac)'],
        calories: 460,
        prepTime: '20 min'
      },
      vecera: {
        title: 'Grilovani šampinjoni sa senfom',
        description: 'Ukusne i tople grilovane pečurke sa laganim senfom i salatom',
        ingredients: ['500g grilovanih šampinjona', '1 kašika senfa', 'Sveža sezonska salata'],
        calories: 210,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1250,
    dailyProtein: 128,
    dailyCarbs: 85,
    dailyFat: 41,
    wellnessTip: 'Pečurke su izuzetan izvor proteina i selena, a ne opterećuju varenje pred spavanje.'
  },
  {
    dayName: 'Petak (Dan 5)',
    meals: {
      dorucak: {
        title: 'Ovsene pahuljice sa voćnim miksom',
        description: 'Zasitna topla kaša prebogata vlaknima za energiju',
        ingredients: ['7 kašika ovsenih pahuljica prelivenih vrelom vodom', 'Sezonski voćni miks (jabuka, kivi)'],
        calories: 340,
        prepTime: '5 min'
      },
      uzina: {
        title: 'Salata sa tunjevinom',
        description: 'Ukusna, lagana salata sa tunom u sopstvenom soku',
        ingredients: ['1 konzerva tune u sopstvenom soku (oko 150-180g)', 'Iceberg salata, rotkvice, celer', 'Sok od limuna'],
        calories: 230,
        prepTime: '8 min'
      },
      rucak: {
        title: 'Pečena orada sa barenim spanaćem',
        description: 'Fini komad morske ribe pečen na papiru sa gvožđem bogatim spanaćem',
        ingredients: ['550g očišćene pečene orade', '200g barenog spanaća', 'Sveža salata'],
        calories: 520,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Grilovano miks povrće',
        description: 'Topli tanjir barenog i grilovanog povrća sa salatom',
        ingredients: ['Grilovani patlidžan, tikvice, paprike (ukupno 500g)', 'Sveža sezonska salata'],
        calories: 210,
        prepTime: '20 min'
      }
    },
    dailyCalories: 1300,
    dailyProtein: 110,
    dailyCarbs: 140,
    dailyFat: 32,
    wellnessTip: 'Spanać obiluje gvožđem i magnezijumom, a pečenje ribe na papiru za pečenje eliminiše potrebu za dodavanjem masti.'
  },
  {
    dayName: 'Subota (Dan 6)',
    meals: {
      dorucak: {
        title: 'Domaća proja sa jogurtom',
        description: 'Topla domaća proja bez kvasca i ulja uz hladan jogurt',
        ingredients: ['400g domaće proje (kukuruzno brašno, mineralna voda, prstohvat soli)', '700ml nemasnog jogurta'],
        calories: 510,
        prepTime: '15 min'
      },
      uzina: {
        title: 'Sveže jabuke sa bademima',
        description: 'Slatko-kiseli vitaminski zalogaji i zdrave masti iz sirovih badema',
        ingredients: ['4 sveže jabuke', '10 sirovih badema'],
        calories: 250,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Ćureće belo meso sa gril paprikama',
        description: 'Lagani grilovani ćureći fileti sa aromatičnom paprikom',
        ingredients: ['380g ćurećeg belog mesa na grilu', '250g grilovane paprike', 'Sveža salata (kupus)'],
        calories: 490,
        prepTime: '20 min'
      },
      vecera: {
        title: 'Potaž od povrća sa kiselim mlekom',
        description: 'Topli kremasti potaž bez krompira i ulja uz kašiku kiselog mleka',
        ingredients: ['400ml potaža od povrća (karfiol, tikvica, šargarepa)', '200g kiselog mleka (2.8% m.m.)'],
        calories: 250,
        prepTime: '20 min'
      }
    },
    dailyCalories: 1500,
    dailyProtein: 126,
    dailyCarbs: 182,
    dailyFat: 34,
    wellnessTip: 'Proja pripremljena isključivo od kukuruznog brašna bez masnoće obezbeđuje energiju i lakše se vari.'
  },
  {
    dayName: 'Nedelja (Dan 7)',
    meals: {
      dorucak: {
        title: 'Proteinski doručak sa jajima i hlebom',
        description: 'Zasitan doručak bogat belancima i finim integralnim hlebom',
        ingredients: ['1 celo kuvano jaje', '7 kuvanih belanaca', '3 kriške integralnog hleba', 'Sveža sezonska salata'],
        calories: 390,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Sveže pomorandže',
        description: 'Vitaminski eliksir bogat voćnim vlaknima',
        ingredients: ['4 sveže pomorandže'],
        calories: 200,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Piletina sa povrćem, senfom i susamom',
        description: 'Bogato izbalansiran ručak po recepturi sa pečenim susamom',
        ingredients: ['550g piletine dinstane sa povrćem', '1 kašika senfa', 'Prstohvat prepečenog susama', 'Sveža salata'],
        calories: 540,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Salata sa nemasnim sirom',
        description: 'Mladi sir sa osvežavajućom svežom salatom',
        ingredients: ['400g nemasnog mladog sira', 'Sveža mešana salata (krastavac, paradajz)'],
        calories: 240,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1370,
    dailyProtein: 145,
    dailyCarbs: 138,
    dailyFat: 26,
    wellnessTip: 'Susam obiluje kalcijumom, gvožđem i magnezijumom, ali ga uvek koristite umereno jer je energetski veoma bogat.'
  }
];

export const WEEK_4_PLAN: DayPlan[] = [
  {
    dayName: 'Ponedeljak (Dan 1) - Dan po želji',
    meals: {
      dorucak: {
        title: 'Slobodan doručak po želji',
        description: 'Pojedite svoj omiljeni doručak bez prejedanja, poštujući redovnost obroka',
        ingredients: ['Slobodan izbor omiljenog doručka', 'Obavezan čaj od rastavića sa vitaminom C nakon buđenja'],
        calories: 520,
        prepTime: '15 min'
      },
      uzina: {
        title: 'Slatkiš po želji uz vodu',
        description: 'Ukoliko jedete slatkiše, pojedite ih u ovoj prvoj užini uz obaveznih 0.5l vode',
        ingredients: ['Slobodan izbor slatkiša ili svežeg voća', '0.5l obične negazirane vode'],
        calories: 310,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Slobodan ručak po želji',
        description: 'Uživajte u omiljenom ručku u razmaku od 3.5 do 4 sata od doručka',
        ingredients: ['Slobodan izbor omiljenog ručka', 'Sveža salata po izboru', 'Voda'],
        calories: 640,
        prepTime: '30 min'
      },
      vecera: {
        title: 'Lagana večera iz jelovnika',
        description: 'Vratite se umerenom režimu ishrane uz lagane proteine i salatu',
        ingredients: ['300g nemasnog mladog sira ili 4 kuvana belanca', 'Sezonska sveža salata'],
        calories: 220,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1690,
    dailyProtein: 92,
    dailyCarbs: 188,
    dailyFat: 48,
    wellnessTip: 'Slobodan dan je tu da stimuliše vaš metabolizam i opusti vas psihički. Pravilo je da nema prejedanja i da održavate razmak među obrocima od 3.5h do 4h.'
  },
  {
    dayName: 'Utorak (Dan 2)',
    meals: {
      dorucak: {
        title: 'Domaća proja sa jogurtom',
        description: 'Energetska proja bez kvasca uz lagan niskomasni jogurt',
        ingredients: ['400g domaće kukuruzne proje', '700ml nemasnog jogurta'],
        calories: 510,
        prepTime: '15 min'
      },
      uzina: {
        title: 'Sveže kruške sa bademima',
        description: 'Osvežavajući spoj vitamina i zdravih kiselina sa bademima',
        ingredients: ['4 sveže kruške', '10 sirovih badema'],
        calories: 270,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Sarmice od zelja sa salatom',
        description: 'Toplo i tradicionalno jelo od mladog zelja i nemasnog mlevenog mesa kuvanih bez ulja',
        ingredients: ['550g domaćih sarmica od zelja po receptu', 'Sveža sezonska salata'],
        calories: 470,
        prepTime: '45 min'
      },
      vecera: {
        title: 'Kuvana jaja sa salatom',
        description: 'Lagana večera sa barenim jajima i mešanom zelenom salatom',
        ingredients: ['1 celo kuvano jaje', '5 kuvanih belanaca', 'Sveža mešana salata'],
        calories: 210,
        prepTime: '10 min'
      }
    },
    dailyCalories: 1460,
    dailyProtein: 104,
    dailyCarbs: 192,
    dailyFat: 31,
    wellnessTip: 'Mlado zelje obiluje vlaknima i gvožđem, a u kombinaciji sa junećim mesom daje savršen obrok.'
  },
  {
    dayName: 'Sreda (Dan 3)',
    meals: {
      dorucak: {
        title: 'Integralni sendviči sa pilećim prsima',
        description: 'Ukusni i hrskavi sendviči sa finim namazom i prstohvatom salate',
        ingredients: ['4 integralna sendviča', 'Pileća prsa u tankim šnitama', 'Namaz od nemasnog sira', 'Sveža salata'],
        calories: 420,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Jogurt sa mlevenim lanom',
        description: 'Probiotska podrška varenju i izvor zdravih omega kiselina',
        ingredients: ['500ml nemasnog jogurta', '2 kašike sveže mlevenog lanenog semena', 'Salata po želji'],
        calories: 260,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Sarmice od zelja sa salatom',
        description: 'Ukusne i tople domaće sarmice pripremljene na zdrav način bez zaprške',
        ingredients: ['550g sarmica od zelja', 'Sezonska sveža salata (zeleni kupus)'],
        calories: 470,
        prepTime: '45 min'
      },
      vecera: {
        title: 'Pečena orada sa ribljom salatom',
        description: 'Lagani komad morske ribe pripremljen na električnom grilu ili u foliji',
        ingredients: ['350g pečenog fileta orade', 'Sveža salata sa sokom od limuna i svežim celerom'],
        calories: 290,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1440,
    dailyProtein: 122,
    dailyCarbs: 142,
    dailyFat: 38,
    wellnessTip: 'Mleveni lan pruža optimalnu količinu sluzi koja štiti zidove želuca i reguliše probavu.'
  },
  {
    dayName: 'Četvrtak (Dan 4)',
    meals: {
      dorucak: {
        title: 'Domaća palenta sa kiselim mlekom',
        description: 'Energetski topla palenta uz domaće kiselo mleko',
        ingredients: ['350g kuvane palente', '500g kiselog mleka (2.8% m.m.)'],
        calories: 450,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Svež kivi sa bademima',
        description: 'Kisela voćna energija bogata antioksidansima i bademima za sitost',
        ingredients: ['5 svežih kivija', '15 sirovih badema'],
        calories: 240,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Paprikaš sa graškom i piletinom',
        description: 'Tradicionalan topao paprikaš sa piletinom dinstan na vodi bez ulja',
        ingredients: ['600g paprikaša sa graškom i pilećim belim mesom po receptu', 'Sveža sezonska salata'],
        calories: 480,
        prepTime: '35 min'
      },
      vecera: {
        title: 'Salata sa nemasnim sirom',
        description: 'Jednostavna večera od mladog sira sa svežim sezonskim povrćem',
        ingredients: ['350g mladog nemasnog sira', 'Sveža sezonska salata (krastavac, rotkvice)'],
        calories: 230,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1400,
    dailyProtein: 112,
    dailyCarbs: 168,
    dailyFat: 31,
    wellnessTip: 'Paprikaš sa graškom pripremajte isključivo kuvanjem na vodi, koristeći dosta crnog luka i šargarepe da dobijete prirodnu gustinu.'
  },
  {
    dayName: 'Petak (Dan 5)',
    meals: {
      dorucak: {
        title: 'Proteinski obrok sa jajima',
        description: 'Najbolji proteinski doručak od belanaca bez pšeničnog hleba uz salatu',
        ingredients: ['2 cela kuvana jaja', '5 kuvanih belanaca', 'Sveža mešana sezonska salata'],
        calories: 290,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Nemasni sir sa salatom',
        description: 'Lagani proteini mladog sira sa svežim povrćem',
        ingredients: ['350g nemasnog mladog sira', 'Sveža salata po izboru'],
        calories: 230,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Pečena orada sa salatom',
        description: 'Bogato izbalansiran komad pečenog fileta morske ribe uz salatu bez ulja',
        ingredients: ['600g očišćene pečene orade', 'Sveža sezonska salata'],
        calories: 540,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Cezar salata sa piletinom',
        description: 'Proteinski obrok sa piletinom na grilu, zelenom salatom i dresingom od jogurta i senfa',
        ingredients: ['250g grilovanog pilećeg belog mesa', 'Mešana zelena salata, rukola', 'Kašika senfa i 50ml nemasnog jogurta'],
        calories: 290,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1350,
    dailyProtein: 154,
    dailyCarbs: 58,
    dailyFat: 43,
    wellnessTip: 'Ovakav dan, bogat belančevinama iz ribe, piletine i jaja, ubrzava topljenje masnih naslaga dok čuva mišićno tkivo.'
  },
  {
    dayName: 'Subota (Dan 6)',
    meals: {
      dorucak: {
        title: 'Domaća palenta sa nemasnim sirom',
        description: 'Ukusna kuvana palenta pomešana sa mladim nemasnim sirom',
        ingredients: ['350g kuvane palente', '400g nemasnog mladog sira'],
        calories: 430,
        prepTime: '12 min'
      },
      uzina: {
        title: 'Voćna salata od pomorandže i kruške',
        description: 'Sveži voćni kup prepun vitamina C i dijetetskih vlakana',
        ingredients: ['Voćna salata (kruške i pomorandže - ukupno 600g)'],
        calories: 210,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Piletina sa povrćem i salatom',
        description: 'Nemasni pileći fileti dinstani sa mešanim povrćem',
        ingredients: ['550g piletine dinstane sa šargarepom i tikvicama', 'Sveža sezonska salata'],
        calories: 490,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Kiselo mleko sa salatom',
        description: 'Jednostavan, umirujući večernji obrok za bolji san',
        ingredients: ['400g kiselog mleka (2.8% m.m.)', 'Sezonska sveža salata'],
        calories: 260,
        prepTime: '3 min'
      }
    },
    dailyCalories: 1390,
    dailyProtein: 122,
    dailyCarbs: 162,
    dailyFat: 21,
    wellnessTip: 'Kiselomlečni proizvodi su odlični za večeru jer obiluju kalcijumom i aminokiselinom triptofanom koja poboljšava kvalitet sna.'
  },
  {
    dayName: 'Nedelja (Dan 7)',
    meals: {
      dorucak: {
        title: 'Ovsene pahuljice sa voćnim miksom',
        description: 'Zasitna topla kaša bogata složenim ugljenim hidratima',
        ingredients: ['7 kašika ovsenih pahuljica prelivenih vrelom vodom', 'Sveže voće po izboru (jabuka, kivi)'],
        calories: 340,
        prepTime: '5 min'
      },
      uzina: {
        title: 'Voćni smoothie sa jogurtom',
        description: 'Svež i kremast smoothie sa jogurtom i malinama',
        ingredients: ['700ml jogurta (1% m.m.)', 'Sveže maline (kupine ili jagode - oko 150g)', 'Par kapi limunovog soka'],
        calories: 290,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Domaći sataraš sa piletinom',
        description: 'Tradicionalni sataraš od paprika i paradajza dinstan sa seckanim pilećim belim mesom',
        ingredients: ['600g sataraša sa piletinom po receptu', 'Sveža sezonska salata'],
        calories: 480,
        prepTime: '30 min'
      },
      vecera: {
        title: 'Salata sa pilećim prsima',
        description: 'Lagana večera sa barenim pilećim prsima i puno svežeg povrća',
        ingredients: ['200g barenih pilećih prsa', 'Sveže mešano lisnato povrće', 'Jedna kašičica hladno ceđenog maslinovog ulja'],
        calories: 240,
        prepTime: '10 min'
      }
    },
    dailyCalories: 1350,
    dailyProtein: 112,
    dailyCarbs: 165,
    dailyFat: 25,
    wellnessTip: 'Sataraš je prebogat likopenom iz kuvanog paradajza koji je izuzetno moćan antioksidans za zdravlje srca.'
  }
];

export const WEEK_5_PLAN: DayPlan[] = [
  {
    dayName: 'Ponedeljak (Dan 1)',
    meals: {
      dorucak: {
        title: 'Proteinski omlet sa tikvicama i hlebom',
        description: 'Sočan omlet od belanaca sa kolutovima tikvica uz svežu salatu',
        ingredients: ['2 cela jaja', '5 belanaca', '200g tikvica (grilovanih ili naseckanih u omlet)', '3 kriške integralnog hleba', 'Sveža salata'],
        calories: 420,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Svež kivi',
        description: 'Vitaminsko osveženje prepuno dijetetskih vlakana i enzima',
        ingredients: ['5 svežih kivija'],
        calories: 180,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Juneće ćufte u paradajz sosu sa spanaćem',
        description: 'Juneće ćufte od čistog buta pečene na papiru, u domaćem paradajz sosu uz lagani pire od spanaća',
        ingredients: ['450g junećih ćufti u paradajz sosu', '100g pirea od spanaća (pripremljen na vodi bez zaprške)', 'Sveža sezonska salata'],
        calories: 520,
        prepTime: '40 min'
      },
      vecera: {
        title: 'Salata sa mladim sirom',
        description: 'Mladi nemasni sir sa obiljem sveže salate',
        ingredients: ['350g mladog nemasnog sira', 'Sezonska sveža salata (krastavac, celer)'],
        calories: 230,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1350,
    dailyProtein: 132,
    dailyCarbs: 125,
    dailyFat: 32,
    wellnessTip: 'Naredne dve nedelje (Nedelja 5 i 6) nakon buđenja popijte 200ml čaja od lista breze sa jednom tabletom vitamina C za podršku bubrezima, izbacivanje toksina i viška tečnosti!'
  },
  {
    dayName: 'Utorak (Dan 2)',
    meals: {
      dorucak: {
        title: 'Mafini sa tikvicama',
        description: 'Domaći ukusni mafini bez pšeničnog brašna i kvasca sa tikvicama',
        ingredients: ['5 pečenih mafina sa tikvicama', 'Sveža sezonska salata'],
        calories: 390,
        prepTime: '20 min'
      },
      uzina: {
        title: 'Sveže jabuke',
        description: 'Lagana užina bogata pektinom i dijetetskim vlaknima',
        ingredients: ['3 sveže jabuke'],
        calories: 180,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Juneće ćufte u paradajz sosu sa spanaćem',
        description: 'Domaće juneće ćufte bez ulja u gustom paradajz sosu i svežim spanaćem',
        ingredients: ['450g junećih ćufti u paradajz sosu', '100g pirea od spanaća', 'Sveža sezonska salata'],
        calories: 520,
        prepTime: '40 min'
      },
      vecera: {
        title: 'Potaž od povrća sa kiselim mlekom',
        description: 'Topao, lagan i hranljiv potaž sa kiselim mlekom',
        ingredients: ['400ml potaža od povrća (tikvice, karfiol, šargarepa)', '3 kašike kiselog mleka (2.8% m.m.)'],
        calories: 210,
        prepTime: '20 min'
      }
    },
    dailyCalories: 1300,
    dailyProtein: 104,
    dailyCarbs: 146,
    dailyFat: 32,
    wellnessTip: 'Čaj od lista breze je izvanredan prirodni diuretik koji pomaže u eliminaciji nakupljenog peska u bubrezima i ublažavanju celulita.'
  },
  {
    dayName: 'Sreda (Dan 3)',
    meals: {
      dorucak: {
        title: 'Ovsene pahuljice sa kiselim mlekom',
        description: 'Zasitna topla mešavina ovsenih pahuljica sa svežim kiselim mlekom',
        ingredients: ['7 kašika ovsenih pahuljica', '500g kiselog mleka (2.8% m.m.)'],
        calories: 430,
        prepTime: '5 min'
      },
      uzina: {
        title: 'Sveže pomorandže sa bademima',
        description: 'Sveži agrumi sa zdravim, sitim sirovim bademima',
        ingredients: ['3 sveže pomorandže', '10 sirovih badema'],
        calories: 210,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Kuvani pasulj sa prazilukom',
        description: 'Tradicionalan gusti pasulj sa svežim prazilukom kuvan bez zaprške i mesa',
        ingredients: ['550g kuvanog pasulja sa prazilukom i paprikama', 'Sveža mešana salata (kupus, šargarepa)'],
        calories: 510,
        prepTime: '40 min'
      },
      vecera: {
        title: 'Salata sa pilećim prsima',
        description: 'Ukusna hladna večernja salata bogata piletinom i vlaknima',
        ingredients: ['200g grilovanih pilećih prsa (nasečenih na kockice)', 'Velika činija mešane sezonske salate', 'Sok od limuna, par kapi maslinovog ulja'],
        calories: 230,
        prepTime: '10 min'
      }
    },
    dailyCalories: 1380,
    dailyProtein: 114,
    dailyCarbs: 172,
    dailyFat: 23,
    wellnessTip: 'Pasulj kuvan bez mesa i masnoća pruža pregršt složenih ugljenih hidrata, biljnih proteina i vlakana koji odlično regulišu šećer u krvi.'
  },
  {
    dayName: 'Četvrtak (Dan 4)',
    meals: {
      dorucak: {
        title: 'Hleb sa namazom od šargarepe',
        description: 'Domaći kremasti namaz sa barenom šargarepom i integralnim hlebom',
        ingredients: ['300g domaćeg namaza od šargarepe (šargarepa, mladi sir, začini, prstohvat soli)', '3 kriške integralnog hleba', 'Sveža sezonska salata'],
        calories: 390,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Smoothie od jagoda i jogurta',
        description: 'Kremasti i predivan voćni smuti sa svežim jagodama i laganim jogurtom',
        ingredients: ['600ml nemasnog jogurta', 'Sveže domaće jagode (oko 150g)', 'Svež cimet po želji'],
        calories: 240,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Kuvani pasulj sa prazilukom',
        description: 'Drugi dan kuvanog pasulja na vodi sa bogatom kupus salatom',
        ingredients: ['550g kuvanog pasulja sa prazilukom i paprikama', 'Sveža sezonska kupus salata'],
        calories: 510,
        prepTime: '40 min'
      },
      vecera: {
        title: 'Cezar salata sa piletinom',
        description: 'Proteinska salata sa grilovanom piletinom i laganim prelivom',
        ingredients: ['250g pilećeg belog mesa na grilu', 'Mešana zelena salata, radić', 'Preliv od 50ml jogurta i prstohvata senfa'],
        calories: 250,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1390,
    dailyProtein: 108,
    dailyCarbs: 181,
    dailyFat: 22,
    wellnessTip: 'Namaz od šargarepe i mladog sira je izuzetan jer sadrži puno vitamina A koji štiti vid i regeneriše sluzokožu.'
  },
  {
    dayName: 'Petak (Dan 5)',
    meals: {
      dorucak: {
        title: 'Domaća proja sa jogurtom',
        description: 'Topla proja pripremljena na zdrav način bez kvasca sa jogurtom',
        ingredients: ['350g domaće proje', '700ml nemasnog jogurta'],
        calories: 460,
        prepTime: '15 min'
      },
      uzina: {
        title: 'Rendane jabuke sa šargarepom',
        description: 'Izuzetan vitaminski kup bogat beta-karotenom i vlaknima',
        ingredients: ['3 rendane jabuke', '1 rendana sveža šargarepa'],
        calories: 200,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Piletina u paradajz sosu sa barenim brokolijem',
        description: 'Ukusna i mekana piletina u gustom crvenom sosu sa zelenim brokolijem pripremljenim bez ulja',
        ingredients: ['450g grilovanog pilećeg belog mesa u gustom paradajz sosu', '100g barenog brokolija', 'Sveža salata od krastavca'],
        calories: 480,
        prepTime: '30 min'
      },
      vecera: {
        title: 'Salata sa sirom',
        description: 'Jednostavan obrok sa niskomasnim mladim sirom i mešanim povrćem',
        ingredients: ['350g nemasnog mladog sira', 'Sveža sezonska salata'],
        calories: 230,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1370,
    dailyProtein: 118,
    dailyCarbs: 172,
    dailyFat: 25,
    wellnessTip: 'Kombinacija rendane jabuke i sirove šargarepe je fantastična za čišćenje creva i regulisanje nivoa lošeg holesterola.'
  },
  {
    dayName: 'Subota (Dan 6)',
    meals: {
      dorucak: {
        title: 'Hleb sa domaćom pilećom paštetom',
        description: 'Ukusni zalogaji sa zdravim, nemasnim namazom po receptu',
        ingredients: ['250g domaće pileće paštete', '3 kriške integralnog hleba', 'Sveža sezonska salata'],
        calories: 390,
        prepTime: '12 min'
      },
      uzina: {
        title: 'Sveže jagode',
        description: 'Mirisna i osvežavajuća prolećna voćna užina',
        ingredients: ['500g svežih jagoda'],
        calories: 160,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Pečena orada sa barenim spanaćem',
        description: 'Sočna morska orada u kombinaciji sa barenim spanaćem bogatim vlaknima',
        ingredients: ['450g pečene orade', '150g barenog spanaća bez zaprške', 'Sveža sezonska salata'],
        calories: 490,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Salata sa jajima i tikvicama',
        description: 'Večernja proteinska salata sa jajima i grilovanim kolutovima tikvica',
        ingredients: ['1 celo jaje', '5 belanaca', 'Grilovana tikvica', 'Sezonska salata, 1 kašičica hladno ceđenog maslinovog ulja'],
        calories: 220,
        prepTime: '12 min'
      }
    },
    dailyCalories: 1260,
    dailyProtein: 130,
    dailyCarbs: 120,
    dailyFat: 28,
    wellnessTip: 'Pečenje orade na papiru u rerni čuva sve hranljive sastojke i sočnost ribe bez potrebe za dodavanjem masnoće.'
  },
  {
    dayName: 'Nedelja (Dan 7)',
    meals: {
      dorucak: {
        title: 'Proteinski obrok sa jajima',
        description: 'Najbolji proteinski doručak od belanaca bez pšeničnog hleba uz salatu',
        ingredients: ['2 cela kuvana jaja', '5 kuvanih belanaca', 'Sveža mešana sezonska salata (bez hleba)'],
        calories: 290,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Jogurt sa salatom',
        description: 'Ukusna, lagana i probiotička užina za bolju probavu',
        ingredients: ['600ml nemasnog jogurta (1% m.m.)', 'Sveža mešana sezonska salata'],
        calories: 240,
        prepTime: '3 min'
      },
      rucak: {
        title: 'Grilovano pileće belo meso sa salatom',
        description: 'Zasitni nemasni pileći fileti pečeni na suvom električnom grilu',
        ingredients: ['370g pilećeg belog mesa na grilu', 'Sveža sezonska salata (kupus, krastavac)'],
        calories: 440,
        prepTime: '20 min'
      },
      vecera: {
        title: 'Pečena orada sa ribljom salatom',
        description: 'Komadi pečenog fileta morske ribe uz veliku činiju osvežavajuće salate',
        ingredients: ['350g pečenog fileta orade', 'Mešana zelena salata, sok od limuna'],
        calories: 290,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1260,
    dailyProtein: 164,
    dailyCarbs: 60,
    dailyFat: 38,
    wellnessTip: 'Ovaj proteinski dan pruža maksimalan osećaj sitosti, održava tonus mišića i efikasno ubrzava metabolizam.'
  }
];

export const WEEK_6_PLAN: DayPlan[] = [
  {
    dayName: 'Ponedeljak (Dan 1)',
    meals: {
      dorucak: {
        title: 'Domaća proja sa jogurtom',
        description: 'Ukusna proja napravljena od kukuruznog brašna bez kvasca sa jogurtom',
        ingredients: ['350g domaće kukuruzne proje', '700ml nemasnog jogurta'],
        calories: 460,
        prepTime: '15 min'
      },
      uzina: {
        title: 'Voćna salata sa kivijem',
        description: 'Kup od svežih jabuka, pomorandži i kivija bogat antioksidansima',
        ingredients: ['Voćna salata (jabuka, pomorandža, kivi - ukupno 600g)'],
        calories: 210,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Musaka sa seckanom piletinom i paprikama',
        description: 'Domaća lagana musaka sa sitno seckanom piletinom, paprikama i belancem bez kapi ulja',
        ingredients: ['530g musake sa piletinom i crvenim paprikama po receptu', 'Sveža sezonska salata'],
        calories: 480,
        prepTime: '45 min'
      },
      vecera: {
        title: 'Salata sa pilećim prsima',
        description: 'Fino kuvana ili grilovana pileća prsa pomešana sa puno hrskave salate',
        ingredients: ['200g pilećih prsa', 'Sveža sezonska salata', '1 kašičica maslinovog ulja'],
        calories: 230,
        prepTime: '10 min'
      }
    },
    dailyCalories: 1380,
    dailyProtein: 112,
    dailyCarbs: 178,
    dailyFat: 24,
    wellnessTip: 'Detoks napitak za ovu nedelju ostaje čaj od lista breze 200ml sa vitaminom C koji uspešno filtrira bubrege i eliminiše nakupljenu so.'
  },
  {
    dayName: 'Utorak (Dan 2)',
    meals: {
      dorucak: {
        title: 'Heljdina pita sa sirom',
        description: 'Domaća pita od heljdinih kora sa nemasnim sirom i mineralnom vodom',
        ingredients: ['350g domaće pite od heljdinog brašna sa sirom', 'Sveža sezonska salata'],
        calories: 430,
        prepTime: '20 min'
      },
      uzina: {
        title: 'Sveže jagode sa bademima',
        description: 'Slatki vitaminski zalogaji i zdravi, nemasni sirovi bademi',
        ingredients: ['600g svežih jagoda', '10 sirovih badema'],
        calories: 230,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Musaka sa seckanom piletinom i paprikama',
        description: 'Ukusna, lagana i pretopla musaka sa piletinom i paprikama dinstana bez ulja',
        ingredients: ['530g musake sa piletinom i paprikama', 'Sveža mešana salata'],
        calories: 480,
        prepTime: '45 min'
      },
      vecera: {
        title: 'Kuvana jaja sa salatom',
        description: 'Lagani večernji proteini sa barenim jajima i mešanom salatom',
        ingredients: ['1 celo jaje', '5 belanaca', 'Sveža mešana sezonska salata'],
        calories: 210,
        prepTime: '10 min'
      }
    },
    dailyCalories: 1350,
    dailyProtein: 114,
    dailyCarbs: 175,
    dailyFat: 32,
    wellnessTip: 'Heljdino brašno ima nizak glikemijski indeks i obezbeđuje dugotrajnu sitost, bez opterećenja probavnog sistema.'
  },
  {
    dayName: 'Sreda (Dan 3)',
    meals: {
      dorucak: {
        title: 'Ovsena kaša sa voćnim miksom',
        description: 'Topla kaša od ovsenih pahuljica pomešana sa svežim prolećnim bobicama',
        ingredients: ['6 kašika ovsenih pahuljica', 'Topla voda', 'Sveže sezonsko voće po izboru'],
        calories: 320,
        prepTime: '5 min'
      },
      uzina: {
        title: 'Smoothie od jagoda i jogurta',
        description: 'Predivan kremasti smoothie bogat vitaminom C i probiotičkim kulturama',
        ingredients: ['500ml nemasnog jogurta', 'Sveže prolećne jagode (oko 150g)', 'Malo cimeta'],
        calories: 210,
        prepTime: '5 min'
      },
      rucak: {
        title: 'Posne punjene paprike',
        description: 'Punjene paprike sa mešanim povrćem i integralnim pirinčem dinstane na vodi',
        ingredients: ['550g posnih punjenih paprika po receptu', 'Sveža sezonska kupus salata'],
        calories: 450,
        prepTime: '40 min'
      },
      vecera: {
        title: 'Cezar salata sa piletinom',
        description: 'Bogata proteinska večera sa grilovanom piletinom i dresingom od jogurta i senfa',
        ingredients: ['300g pilećeg belog mesa na grilu', 'Sveža mešana salata, rukola', 'Preliv od jogurta i kašičice senfa'],
        calories: 310,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1290,
    dailyProtein: 108,
    dailyCarbs: 168,
    dailyFat: 22,
    wellnessTip: 'Posne punjene paprike su odličan niskokalorični izvor energije i vlakana koji uspešno regulišu rad organa za varenje.'
  },
  {
    dayName: 'Četvrtak (Dan 4)',
    meals: {
      dorucak: {
        title: 'Palenta sa kiselim mlekom i lanom',
        description: 'Topla kuvana palenta pomešana sa mlevenim lanom i hladnim kiselim mlekom',
        ingredients: ['370g kuvane palente', '500g kiselog mleka (2.8% m.m.)', '2 kašike sveže mlevenog lana'],
        calories: 490,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Sveže jabuke sa bademima',
        description: 'Vitaminsko osveženje i sitost uz sirove, neslane bademe',
        ingredients: ['4 sveže jabuke', '10 sirovih badema'],
        calories: 250,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Posne punjene paprike',
        description: 'Drugi dan laganih posnih punjenih paprika bez masnoće uz kupus salatu',
        ingredients: ['550g posnih punjenih paprika sa povrćem', 'Sveža kupus salata'],
        calories: 450,
        prepTime: '40 min'
      },
      vecera: {
        title: 'Mladi sir sa salatom',
        description: 'Lagani mladi nemasni sir uz sveže iseckano povrće',
        ingredients: ['350g mladog nemasnog sira', 'Sveža sezonska salata (krastavac, rotkvice)'],
        calories: 230,
        prepTime: '5 min'
      }
    },
    dailyCalories: 1420,
    dailyProtein: 102,
    dailyCarbs: 198,
    dailyFat: 28,
    wellnessTip: 'Laneno seme je bogato vlaknima i omega-3 mastima, a pomešano sa kiselim mlekom obezbeđuje besprekorno varenje.'
  },
  {
    dayName: 'Petak (Dan 5)',
    meals: {
      dorucak: {
        title: 'Omlet sa salatom',
        description: 'Čisti, visokokvalitetni proteini belanaca pripremljeni na suvom tiganju sa salatom',
        ingredients: ['2 cela jaja', '5 belanaca', 'Sveža sezonska salata (bez hleba)'],
        calories: 290,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Tuna salata',
        description: 'Ukusna tunjevina iz konzerve pomešana sa osvežavajućom salatom',
        ingredients: ['180g tune u sopstvenom soku', 'Sveža lisnata zelena salata, rotkvice', 'Sok od sveže ceđenog limuna'],
        calories: 240,
        prepTime: '8 min'
      },
      rucak: {
        title: 'Grilovani juneći ćevapi',
        description: 'Domaći ćevapi od čistog junećeg mesa pripremljeni na električnom grilu bez ulja',
        ingredients: ['360g junećih ćevapa na grilu', 'Sveža sezonska salata'],
        calories: 470,
        prepTime: '20 min'
      },
      vecera: {
        title: 'Zelena salata sa goveđom pršutom',
        description: 'Lagana večera sa narezanim tankim listovima sušene goveđe pršute i salatom',
        ingredients: ['100g nemasne goveđe pršute', 'Velika činija mešane zelene salate, rukole', 'Jedna kašičica maslinovog ulja'],
        calories: 220,
        prepTime: '8 min'
      }
    },
    dailyCalories: 1220,
    dailyProtein: 154,
    dailyCarbs: 45,
    dailyFat: 48,
    wellnessTip: 'Goveđa pršuta je bogat izvor proteina i gvožđa, ali birajte komade bez vidljive masti i konzumirajte je umereno zbog sadržaja soli.'
  },
  {
    dayName: 'Subota (Dan 6)',
    meals: {
      dorucak: {
        title: 'Ovsene pahuljice sa jogurtom i čia semenkama',
        description: 'Kremasta ovsena kaša potopljena u laganom jogurtu sa čia semenkama',
        ingredients: ['6 kašika ovsenih pahuljica', '700ml nemasnog jogurta', '1 kašika čia semenki'],
        calories: 430,
        prepTime: '8 min'
      },
      uzina: {
        title: 'Sveže jagode sa bademima',
        description: 'Osvežavajući voćni tanjir sa suvim neslanim bademima',
        ingredients: ['600g svežih jagoda', '10 sirovih badema'],
        calories: 230,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Pečeni brancin sa barenim spanaćem',
        description: 'Sočan filet pečenog brancina bez kože sa barenim spanaćem pripremljenim bez ulja',
        ingredients: ['450g barenog ili pečenog brancina', '150g barenog spanaća sa kapima limuna', 'Sveža sezonska salata'],
        calories: 470,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Grilovano pileće belo meso',
        description: 'Nemasni, lagani pileći fileti pečeni na grilu sa svežom zelenom salatom',
        ingredients: ['280g pilećeg belog mesa na grilu', 'Sveža mešana zelena salata'],
        calories: 320,
        prepTime: '15 min'
      }
    },
    dailyCalories: 1450,
    dailyProtein: 122,
    dailyCarbs: 165,
    dailyFat: 26,
    wellnessTip: 'Čia semenke su izvor vlakana i zdravih masti koje u kombinaciji sa jogurtom daju fantastičan podsticaj probavi.'
  },
  {
    dayName: 'Nedelja (Dan 7)',
    meals: {
      dorucak: {
        title: 'Integralni sendviči sa pilećim prsima',
        description: 'Ukusni integralni sendviči sa laganim sirom i šnitom pilećih prsa',
        ingredients: ['4 integralna sendviča', 'Nemasna pileća prsa (tanke šnite)', 'Mladi sir namaz', 'Sveža sezonska salata'],
        calories: 420,
        prepTime: '10 min'
      },
      uzina: {
        title: 'Sveže pomorandže',
        description: 'Voćna citrusna užina prepuna vitamina C i minerala',
        ingredients: ['3 sveže pomorandže'],
        calories: 150,
        prepTime: '2 min'
      },
      rucak: {
        title: 'Piletina dinstana sa povrćem',
        description: 'Ukusni pileći fileti dinstani sa mešanim prolećnim povrćem bez ulja',
        ingredients: ['530g pilećeg belog mesa dinstanog sa tikvicama i prazilukom', 'Sveža sezonska salata'],
        calories: 490,
        prepTime: '25 min'
      },
      vecera: {
        title: 'Potaž od povrća sa kiselim mlekom',
        description: 'Lagana večernja čorba od barenog povrća sa tri kašike kiselog mleka',
        ingredients: ['400ml potaža od povrća (tikvice, karfiol, šargarepa)', '3 kašike kiselog mleka (2.8% m.m.)'],
        calories: 210,
        prepTime: '20 min'
      }
    },
    dailyCalories: 1270,
    dailyProtein: 114,
    dailyCarbs: 162,
    dailyFat: 22,
    wellnessTip: 'Potaž od povrća je idealan za završetak nedelje jer nežno umiruje želudac i omogućava telu lak prelazak u fazu noćnog odmora.'
  }
];

// ==========================================
// GENERATOR ZA NEDELJE 7-12 (Sve u skladu sa pravilima zdrave ishrane)
// ==========================================

export function generateWeekPlan(weekNum: number): DayPlan[] {
  // We use a pseudo-random rotation based on the week number to ensure varied but structured content
  const daysOfWeek = ['Ponedeljak', 'Utorak', 'Sreda', 'Četvrtak', 'Petak', 'Subota', 'Nedelja'];
  
  const breakfasts = [
    {
      title: 'Proteinski omlet sa povrćem i hlebom',
      description: 'Omlet od belanaca, spanaća i integralnog hleba',
      ingredients: ['2 cela jaja', '6 belanaca', '100g spanaća/paprike', '3 kriške integralnog hleba (40g po kriški)', 'Sveža salata'],
      calories: 420,
      prepTime: '10 min'
    },
    {
      title: 'Domaća palenta sa niskomasnim kefirom',
      description: 'Tradicionalan, vlaknima bogat i lagan doručak',
      ingredients: ['400g kuvane palente', '700ml kefira sa 0.5% m.m.', '1 kašika čia semenki'],
      calories: 450,
      prepTime: '12 min'
    },
    {
      title: 'Ovsene pahuljice sa svežim bobicama',
      description: 'Zasitna topla kaša bogata vlaknima',
      ingredients: ['8 kašika ovsenih pahuljica prelivenih vrelom vodom', 'Šaka svežih borovnica ili malina', 'Cimet'],
      calories: 350,
      prepTime: '5 min'
    },
    {
      title: 'Integralni hleb sa sirnim namazom i povrćem',
      description: 'Ukusni hrskavi zalogaji sa domaćim namazom',
      ingredients: ['4 kriške integralnog hleba', '350g nemasnog mladog sira', 'Rendana šargarepa i rotkvice u namazu'],
      calories: 400,
      prepTime: '8 min'
    }
  ];

  const snacks = [
    {
      title: 'Sveže voće sa bademima',
      description: 'Izuzetan balans vitamina i zdravih nezasićenih masti',
      ingredients: ['3 sveže jabuke ili pomorandže', '10 sirovih badema'],
      calories: 210,
      prepTime: '2 min'
    },
    {
      title: 'Sezonska voćna salata',
      description: 'Osvežavajući vitaminski miks bez šećera',
      ingredients: ['Mešano sveže voće (kivi, pomorandža, jabuka - ukupno 600g)'],
      calories: 190,
      prepTime: '5 min'
    },
    {
      title: 'Jogurt sa čia semenkama',
      description: 'Osvežavajuća užina koja podstiče probavu',
      ingredients: ['700ml nemasnog jogurta (0-1% m.m.)', '2 kašike čia semenki'],
      calories: 310,
      prepTime: '3 min'
    }
  ];

  const lunches = [
    {
      title: 'Grilovana ćuretina sa tikvicama',
      description: 'Sočni, nemasni proteini sa grilovanim povrćem',
      ingredients: ['400g ćurećeg belog mesa (pečeno bez ulja)', '250g grilovanih tikvica', 'Sveža sezonska salata (min 300g)'],
      calories: 460,
      prepTime: '20 min'
    },
    {
      title: 'Pečena orada sa barenim brokolijem',
      description: 'Vrhunski komad bele nemasne ribe i zeleno povrće',
      ingredients: ['600g pečene orade ili pastrmke (bez kožice)', '250g barenog brokolija', 'Sveža salata uz kašičicu maslinovog ulja'],
      calories: 520,
      prepTime: '25 min'
    },
    {
      title: 'Sarmice od zelja sa mlevenom junetinom',
      description: 'Zasitno, toplo tradicionalno jelo bez zaprške',
      ingredients: ['550g sarmica od zelja sa nemasnim mlevenim junećim butom i integralnim pirinčem', 'Sveža salata'],
      calories: 490,
      prepTime: '40 min'
    },
    {
      title: 'Dinstana teletina sa pireom od karfiola',
      description: 'Nežno meso kuvano u sopstvenom soku sa zdravim pireom',
      ingredients: ['350g teletine od buta (dinstano na vodi)', '250g pirea od karfiola', 'Velika sveža mešana salata'],
      calories: 510,
      prepTime: '35 min'
    }
  ];

  const dinners = [
    {
      title: 'Mladi sir sa paradajz salatom',
      description: 'Nemasni mlečni proteini i svež paradajz',
      ingredients: ['500g mladog nemasnog sira (0-1% m.m.)', 'Svež paradajz sa bosiljkom i malo kalijumove soli'],
      calories: 290,
      prepTime: '5 min'
    },
    {
      title: 'Zelena salata sa barenim jajima',
      description: 'Lagani večernji proteini uz puno lisnatog povrća',
      ingredients: ['1 celo kuvano jaje', '3 kuvana belanca', 'Velika činija mešane zelene salate i rukole', '1 kašika lanenog ulja'],
      calories: 210,
      prepTime: '10 min'
    },
    {
      title: 'Topli potaž od bundeve i brokolija',
      description: 'Umirujući i topli večernji obrok prepun vitamina',
      ingredients: ['500ml potaža od povrća bez krompira i ulja', '200g kiselog mleka (2.8% m.m.)'],
      calories: 240,
      prepTime: '20 min'
    },
    {
      title: 'Riblja salata sa povrćem',
      description: 'Lagana morska večera bogata omega-3 mastima',
      ingredients: ['250g barenog fileta oslića', 'Naseckana iceberg salata, rotkvice i celer', 'Sok od limuna'],
      calories: 220,
      prepTime: '15 min'
    }
  ];

  const wellnessTips = [
    'Uvek jedite u opuštenoj atmosferi i dobro sažvaćite svaki zalogaj kako biste olakšali varenje.',
    'Čaj od koprive je izuzetan prirodni čuvar vašeg gvožđa i pomaže detoksikaciju krvi.',
    'Svežu salatu nemojte začinjavati kupovnim dresinzima i majonezom, koristite samo malo maslinovog ulja i jabukovog sirćeta.',
    'Ukoliko osetite pad energije ili glad između obroka, popijte toplu vodu sa cimetom, čaj od peteljki trešnje ili blagotvorni čaj od rastavića (izvrstan kod upale mokraćnih kanala i za izbacivanje viška tečnosti).',
    'Fizička aktivnost tokom prve faze treba da bude umerena - lagana šetnja je sasvim dovoljna za održavanje vitalnosti.',
    'Trudite se da spavate barem 7-8 sati tokom noći. Dobar san je ključan za regulisanje hormona sitosti i gladi.',
    'Kafa bez mleka i bez šećera je dozvoljena u količini od 2 do 3 šoljice dnevno, uz obaveznu čašu obične vode.'
  ];

  return daysOfWeek.map((day, idx) => {
    // Seeded rotation logic based on week number and day index
    const bId = (weekNum + idx) % breakfasts.length;
    const sId = (weekNum + idx) % snacks.length;
    const lId = (weekNum + idx) % lunches.length;
    const dId = (weekNum + idx) % dinners.length;
    const wId = (weekNum + idx) % wellnessTips.length;

    const b = breakfasts[bId];
    const s = snacks[sId];
    const l = lunches[lId];
    const d = dinners[dId];

    const dailyCalories = b.calories + s.calories + l.calories + d.calories;

    return {
      dayName: `${day} (Nedelja ${weekNum}, Dan ${idx + 1})`,
      meals: {
        dorucak: b,
        uzina: s,
        rucak: l,
        vecera: d
      },
      dailyCalories,
      dailyProtein: Math.round(dailyCalories * 0.3 / 4),
      dailyCarbs: Math.round(dailyCalories * 0.45 / 4),
      dailyFat: Math.round(dailyCalories * 0.25 / 9),
      wellnessTip: wellnessTips[wId]
    };
  });
}
