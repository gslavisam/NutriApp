import { Recipe } from '../types';

export const SALAD_RECIPES: Recipe[] = [
  {
    id: 'salad_1',
    title: 'Voćna salata sa bananom',
    category: 'salate',
    subcategory: 'Voćne i osvežavajuće salate',
    prepTime: 10,
    calories: 145,
    protein: 2,
    carbs: 36,
    fat: 1,
    ingredients: [
      '2 pomorandže',
      '1 banana',
      '2 kivija',
      'suvo grožđe',
      'Opciono: Drugo sezonsko ili suvo voće, 1 kašika cimeta'
    ],
    instructions: [
      'Voće dobro oprati i očistiti.',
      'Iseckati ga na pravilne kolutove ili kockice i staviti u činiju.',
      'Po želji dodati suvo grožđe ili drugo voće, a pre posluživanja salatu posuti jednom kašikom cimeta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Cimet ne samo da daje savršenu toplu aromu voću, već pomaže u stabilizaciji nivoa šećera u krvi.'
  },
  {
    id: 'salad_2',
    title: 'Vitaminska salata',
    category: 'salate',
    subcategory: 'Voćne i osvežavajuće salate',
    prepTime: 10,
    calories: 95,
    protein: 2,
    carbs: 22,
    fat: 1,
    ingredients: [
      '1 jabuka',
      '1 šargarepa',
      '1/2 glavice crvenog kupusa (ili 200 g sveže cvekle)',
      'sok od limuna'
    ],
    instructions: [
      'Jabuku i šargarepu oljuštiti i izrendati.',
      'Crveni kupus (ili cveklu) sitno narezati ili narendati.',
      'Sve sastojke sjediniti u dubokoj činiji, preliti sveže isceđenim sokom od limuna i dobro promešati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Limunov sok sprečava oksidaciju i tamnjenje jabuke, dok vitamin C iz limuna dramatično poboljšava apsorpciju gvožđa iz povrća.'
  },
  {
    id: 'salad_3',
    title: 'Salata sa cveklom',
    category: 'salate',
    subcategory: 'Voćne i osvežavajuće salate',
    prepTime: 10,
    calories: 110,
    protein: 2,
    carbs: 25,
    fat: 1,
    ingredients: [
      '1 cvekla',
      '2 šargarepe',
      '1 jabuka',
      'sok od limuna'
    ],
    instructions: [
      'Svežu cveklu, šargarepe i jabuku dobro oprati, oljuštiti i izrendati u zajedničku posudu.',
      'Preliti limunovim sokom po ukusu i dobro promešati da povrće pusti svoje sokove.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Presna cvekla je izuzetno bogata nitratima koji poboljšavaju protok krvi i snižavaju krvni pritisak.'
  },
  {
    id: 'salad_4',
    title: 'Salata ili sok od cvekle i suvog voća (Kod anemije)',
    category: 'salate',
    subcategory: 'Voćne i osvežavajuće salate',
    prepTime: 15,
    calories: 185,
    protein: 4,
    carbs: 38,
    fat: 4,
    ingredients: [
      '1 cvekla',
      '2 šargarepe',
      '1 jabuka',
      '5 mlevenih oraha',
      'šaka suvog grožđa (ili 3–5 suvih šljiva/urmi)',
      'sok od limuna',
      'voda'
    ],
    instructions: [
      'Cveklu, šargarepe i jabuku izrendati u činiju.',
      'Dodati pet mlevenih oraha i suvo voće (suvo grožđe, seckane suve šljive ili urme).',
      'Sve preliti limunovim sokom i promešati.',
      'Ukoliko smesu želite da konzumirate kao sok/kašasti napitak, preliti vodom do željene gustine i kratko izblendirati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Tradicionalni prirodni eliksir koji se u narodnoj medicini vekovima koristi za poboljšanje krvne slike i podizanje nivoa gvožđa.'
  },
  {
    id: 'salad_5',
    title: 'Salata sa limetom i pasuljem',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 20,
    calories: 195,
    protein: 9,
    carbs: 30,
    fat: 2,
    ingredients: [
      '200 g skuvane cvekle ili pasulja',
      '100 g crvenog kupusa',
      '100 g karfiola',
      '1 sveža paprika',
      '1 limeta (kora i sok)',
      'svež peršun i drugi biljni začini'
    ],
    instructions: [
      'Karfiol prethodno obariti u vodi da omekša, pa ga ohladiti i iskidati na sitne cvetove.',
      'Crveni kupus sitno narezati, a papriku iseći na tanke trake.',
      'Limetu dobro oprati, narendati koru i iscediti sok.',
      'U velikoj posudi za salatu pomešati kuvani pasulj (ili cveklu), kupus, pripremljeni karfiol i trake paprike.',
      'Sve dobro promešati, preliti sokom i korom limete, pa dodati sitno seckan peršun i biljne začine.',
      'Dobro ohladiti u frižideru pre serviranja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Pasulj je izuzetan izvor sporovarećih ugljenih hidrata i vlakana, dok citrusna nota limete savršeno osvežava zemljane tonove.'
  },
  {
    id: 'salad_6',
    title: 'Salata od crvenog kupusa i šargarepe',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 12,
    calories: 120,
    protein: 3,
    carbs: 15,
    fat: 6,
    ingredients: [
      '150 g crvenog kupusa',
      '1 šargarepa',
      '1 šaka susama',
      '1 kašika maslinovog ulja',
      '2–3 kašike jabukovog sirćeta',
      'Opciono: 2 kašike nemasnog sira'
    ],
    instructions: [
      'Crveni kupus sitno narezati ili izrendati, a šargarepu oljuštiti i takođe izrendati.',
      'Povrće staviti u činiju, dodati šaku susama, kašiku maslinovog ulja i jabukovo sirće.',
      'Sve dobro promešati, a po želji salatu obogatiti sa dve kašike nemasnog sira.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Susam je izvanredan biljni izvor kalcijuma, koji se u kombinaciji sa zdravim mastima iz maslinovog ulja lakše apsorbuje.'
  },
  {
    id: 'salad_7',
    title: 'Salata od karfiola',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 15,
    calories: 90,
    protein: 3,
    carbs: 10,
    fat: 5,
    ingredients: [
      '1/2 glavice karfiola',
      'paradajz (i drugo povrće po želji)',
      'prstohvat soli',
      '1 kašika maslinovog ulja',
      'jabukovo sirće'
    ],
    instructions: [
      'Pola glavice karfiola staviti u blago posoljenu vodu i bariti vrlo kratko (samo 5–10 minuta da malo omekša, ali da ostane krckav).',
      'Karfiol dobro ocediti i ostaviti da se ohladi, pa ga iseći na sitnije kockice ili kolutiće.',
      'Dodati naseckan paradajz i ostalo presno povrće po izboru, pa začiniti jabukovim sirćetom i jednom kašikom maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kratko barenje čuva glukozinolate u karfiolu, jedinjenja koja imaju snažno detoksikaciono i zaštitno dejstvo u organizmu.'
  },
  {
    id: 'salad_8',
    title: 'Salata sa tikvicama',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 15,
    calories: 75,
    protein: 2,
    carbs: 9,
    fat: 4,
    ingredients: [
      '250 g tikvica',
      '2 sveže paprike',
      'kalijumova ili himalajska so',
      'sok od 1/2 limuna',
      'voda za dinstanje'
    ],
    instructions: [
      'Tikvicu oljuštiti i iseći na kolutove debljine do pola centimetra.',
      'Izdinstati ih u šerpi na vrlo malo vode dok ne omekšaju, pa ih prebaciti u činiju da se ohlade.',
      'Za to vreme paprike očistiti i iseći na kockice ili trakice, pa ih dodati prohlađenim tikvicama.',
      'Malo posoliti kalijumovom ili himalajskom solju i preliti sokom od pola limuna.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Tikvice se sastoje od preko 90% vode, što ih čini idealnom niskokaloričnom namirnicom za letnje dane i hidrataciju.'
  },
  {
    id: 'salad_9',
    title: 'Salata sa tikvicama i rotkvicama',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 15,
    calories: 80,
    protein: 2,
    carbs: 10,
    fat: 4,
    ingredients: [
      '2 tikvice',
      '2 sveže paprike',
      '2 rotkvice',
      'kalijumova ili himalajska so',
      'sok od 1/2 limuna',
      'voda za dinstanje'
    ],
    instructions: [
      'Tikvice oljuštiti, narezati na kolutove do 0.5 cm i kratko izdinstati na malo vode, pa ostaviti da se ohlade.',
      'Paprike iseći na kolutove ili kockice, a rotkvice na tanke listiće.',
      'U činiji sjediniti ohlađene dinstane tikvice sa presnom paprikom i rotkvicama.',
      'Posoliti kalijumovom ili himalajskom solju i preliti svežim sokom od pola limuna.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Rotkvice donose prijatnu ljutinu zahvaljujući sumpornim jedinjenjima koja podstiču lučenje sokova za varenje.'
  },
  {
    id: 'salad_10',
    title: 'Salata sa paprikama i kupusom',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 15,
    calories: 70,
    protein: 2,
    carbs: 11,
    fat: 3,
    ingredients: [
      '2 sveže paprike',
      '1 šargarepa',
      '1/2 glavice svežeg kupusa',
      'kalijumova ili himalajska so',
      'sok od 1/2 limuna',
      'voda za dinstanje'
    ],
    instructions: [
      'Paprike oprati, očistiti i iseći na kolutove, pa ih kratko izdinstati u šerpi na malo vode.',
      'Šargarepu iseći na tanke kolutove, a kupus sitno narezati ili narendati.',
      'Izdinstane paprike prohladiti, pa ih pomešati sa presnom šargarepom i kupusom.',
      'Začiniti kalijumovom ili himalajskom solju i sokom od pola limuna.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Svež kupus i šargarepa su prepuni nerastvorljivih vlakana koja deluju kao "metla" za naša creva.'
  },
  {
    id: 'salad_11',
    title: 'Salata sa avokadom',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 10,
    calories: 190,
    protein: 3,
    carbs: 12,
    fat: 16,
    ingredients: [
      '100 g avokada',
      '100 g zelene ili ajzberg (iceberg) salate',
      '1 paradajz',
      '1 kašičica maslinovog ulja',
      'jabukovo sirće (ili sok od 1/2 limete)',
      'kalijumova so',
      'Opciono: 1 kašičica senfa, biljni začini'
    ],
    instructions: [
      'Avokado raseći napola, ukloniti košticu i 100 g mesnatog dela iseći na kockice.',
      'Listove zelene ili ajzberg salate dobro oprati, prosušiti i iskidati na manje komade.',
      'Paradajz iseći na kriške.',
      'U činiji pomešati salatu, paradajz i avokado.',
      'Preliti kašičicom maslinovog ulja, jabukovim sirćetom ili sokom od limete, posoliti kalijumovom solju, a po želji umešati kašičicu senfa i suve biljne začine.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Zdrave oleinske masti iz avokada pomažu telu da čak i do 15 puta efikasnije apsorbuje karotenoide iz paradajza i zelenog lisnatog povrća!'
  },
  {
    id: 'salad_12',
    title: 'Peršun salata (Namaz / Prilog)',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 10,
    calories: 160,
    protein: 12,
    carbs: 8,
    fat: 9,
    ingredients: [
      '1 vezica svežeg peršuna',
      '200 g Ella sira (ili 2 kisela mleka)',
      '10–15 badema'
    ],
    instructions: [
      'Vezicu svežeg peršuna dobro oprati i što sitnije naseckati.',
      'Bademe samleti ili sitno naseckati nožem.',
      'U činiji pomešati seckani peršun, pripremljene bademe i 200 g Ella sira (ili kiselog mleka).',
      'Sve dobro izmešati da se dobije ujednačena masa i pre serviranja obavezno držati u frižideru da se dobro rashladi.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Peršun je jedan od najbogatijih prirodnih izvora vitamina K i C, i izuzetno je efikasan u izbacivanju viška tečnosti iz organizma.'
  },
  {
    id: 'salad_13',
    title: 'Salata od šampinjona i praziluka',
    category: 'salate',
    subcategory: 'Vegetarijanske i povrtne salate',
    prepTime: 25,
    calories: 150,
    protein: 6,
    carbs: 14,
    fat: 8,
    ingredients: [
      '500 g šampinjona',
      '1 praziluk',
      '1 kašika senfa',
      '100 ml vode',
      'himalajska so',
      'biljni začini (mirođija i dr.)',
      'miks zelenih salata (ajzberg, rukola, zelena salata)',
      '1 kašika maslinovog ulja',
      'limunov sok'
    ],
    instructions: [
      'Praziluk iseći na kolutove i izdinstati na malo vode.',
      'Nakon par minuta dodati sitno seckane šampinjone.',
      'U odvojenoj posudi razmutiti kašiku senfa sa 100 ml tople vode, pa preliti preko pečuraka i praziluka.',
      'Dinstati sve zajedno oko 15 minuta.',
      'Pred kraj dodati himalajsku so i mirođiju, pa skloniti sa vatre da se potpuno ohladi.',
      'U velikoj činiji pripremiti miks presnih zelenih salata, začiniti ih kašikom maslinovog ulja i limunovim sokom, pa u to lagano umešati ohlađene šampinjone sa prazilukom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Šampinjoni su odličan niskokaloričan izvor proteina i vitamina D, dok dinstani praziluk deluje kao odličan prebiotik.'
  },
  {
    id: 'salad_14',
    title: 'Cezar salata',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa mesom',
    prepTime: 20,
    calories: 340,
    protein: 32,
    carbs: 8,
    fat: 19,
    ingredients: [
      '150 g pilećeg belog mesa',
      '50 g zelene salate',
      '50 g lolo rosa salate',
      '50 g ajzberg (iceberg) salate',
      '20 g rukole',
      '1 paradajz',
      'prstohvat soli',
      'Za salatu: 2 supene kašike maslinovog ulja',
      'Za dresing: 1 isceđena limeta (sok), 2 kašike maslinovog ulja, 1–2 kašike senfa'
    ],
    instructions: [
      'Piletinu malo posoliti i izgrilovati na suvom tiganju, pa je iseći na pravilne kockice.',
      'U velikoj posudi pomešati sve četiri vrste oprane i narezane salate, preliti ih sa dve supene kašike maslinovog ulja i dobro promešati.',
      'Salati dodati kockice tople piletine i paradajz isečen na tanke kriške.',
      'Posebno umutiti dresing od soka limete, dve kašike maslinovog ulja i senfa dok se ne dobije homogena smesa, pa ravnomerno preliti preko salate neposredno pre služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Dijetalna i nutritivno bogatija verzija čuvene svetske salate – bez krutona i masnih majoneza, a sa puno antioksidanasa.'
  },
  {
    id: 'salad_15',
    title: 'Pileća salata (Brza varijanta)',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa mesom',
    prepTime: 10,
    calories: 220,
    protein: 28,
    carbs: 6,
    fat: 8,
    ingredients: [
      '150 g barene piletine',
      'zelena salata (ili druga salata po želji)',
      '1 kašičica senfa',
      'Opciono: Biljni začini (peršun, mirođija), limunov sok, 1 kašičica susama'
    ],
    instructions: [
      'Prethodno bareno pileće belo meso sitno iseckati na rezance ili kockice.',
      'Pomešati u činiji sa opranom zelenom salatom, dodati kašičicu senfa i sve dobro izmešati.',
      'Po sopstvenom ukusu salatu osvežiti limunovim sokom, posuti svežim začinskim biljem i jednom kašičicom susama.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Izvrstan obrok nakon treninga za brzi oporavak i izgradnju mišićnih vlakana bez suvišnih masnoća.'
  },
  {
    id: 'salad_16',
    title: 'Biftek salata',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa mesom',
    prepTime: 20,
    calories: 290,
    protein: 31,
    carbs: 7,
    fat: 15,
    ingredients: [
      '150 g bifteka',
      'zelene salate po izboru u neograničenoj količini (zelena salata, rukola, ajzberg i dr.)',
      '1 paradajz',
      'prstohvat soli',
      '2 kašike maslinovog ulja',
      'limunov sok',
      '2 kašike senfa',
      'voda za dinstanje'
    ],
    instructions: [
      'Biftek pripremiti na žaru/grilu bez ulja ili ga sitno narezati i izdinstati na malo vode dok ne omekša.',
      'Sveže zelene salate temeljno oprati i iseći na tanje rezance, pa ih pomešati sa gotovim mesom.',
      'Paradajz oljuštiti, iseći na kriške, dodati u salatu i lagano posoliti.',
      'Na kraju salatu preliti sa dve kašike maslinovog ulja, limunovim sokom i dve kašike senfa, pa sve dobro promešati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Biftek je jedan od najkvalitetnijih izvora gvožđa i cinka, a u kombinaciji sa lisnatim povrćem gvožđe se apsorbuje maksimalno efikasno.'
  },
  {
    id: 'salad_17',
    title: 'Salata sa šunkom / pilećim ili ćurećim prsima',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa mesom',
    prepTime: 10,
    calories: 210,
    protein: 24,
    carbs: 7,
    fat: 9,
    ingredients: [
      '150 g praške šunke (ili 150 g pilećih/ćurećih prsa)',
      'zelena salata',
      '1 srednji paradajz',
      '1 krastavac',
      'malo maslinovog ulja',
      'jabukovo sirće',
      'Opciono: Kalijumova so'
    ],
    instructions: [
      'Zelenu salatu oprati i iskidati, paradajz i krastavac sitno iseći na kockice ili kolutove.',
      'Krišku praške šunke (ili pilećih/ćurećih prsa) iseckati na pravilne kockice.',
      'Sve sastojke sjediniti u činiji, dodati malo maslinovog ulja, jabukovo sirće i kalijumovu so po želji, pa lagano izmešati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Lagana, brza i osvežavajuća večera koja vas neće opteretiti pre spavanja, a pruža kvalitetne aminokiseline.'
  },
  {
    id: 'salad_18',
    title: 'Salata sa tunjevinom',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa ribom i sirom',
    prepTime: 10,
    calories: 240,
    protein: 22,
    carbs: 8,
    fat: 12,
    ingredients: [
      '100 g tunjevine (oceđene od ulja/soka)',
      '100 g ajzberg (iceberg) salate',
      '1 paradajz',
      'maslinovo ulje',
      'jabukovo sirće (ili sok od 1/2 limete)',
      'Opciono: 1 kašičica senfa'
    ],
    instructions: [
      'Listove ajzberg salate dobro oprati, prosušiti i usitniti.',
      'Paradajz narezati na komade.',
      'U činiju staviti pripremljenu salatu, paradajz i 100 g komadića tunjevine.',
      'Sve preliti sa malo maslinovog ulja i jabukovim sirćetom ili sokom od pola limete.',
      'Po želji, u salatu umešati jednu kašičicu senfa za puniji ukus.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Tunjevina je bogat izvor selena i omega-3 masnih kiselina koje štite kardiovaskularni sistem i poboljšavaju raspoloženje.'
  },
  {
    id: 'salad_19',
    title: 'Salata sa sardinom',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa ribom i sirom',
    prepTime: 12,
    calories: 255,
    protein: 18,
    carbs: 9,
    fat: 16,
    ingredients: [
      '100 g sardine',
      '100 g mešavine salata (zelena salata, rukola i bebi spanać)',
      '1 crvena paprika',
      '1 kašika maslinovog ulja',
      'jabukovo sirće (ili sok od 1/2 limuna)',
      'Opciono: 1 kašika senfa'
    ],
    instructions: [
      'Crvenu papriku posebno izgrilovati na suvom tiganju i iseći na trakice.',
      'Listove zelene salate, rukole i bebi spanaća dobro oprati i pomešati u dubokoj činiji.',
      'Dodati trakice grilovane paprike i 100 g komada sardine.',
      'Salatu preliti jednom kašikom maslinovog ulja, jabukovim sirćetom ili sokom od pola limuna, a po želji dodati i kašiku senfa.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Sardine su među najčistijim ribama u okeanima jer su na dnu lanca ishrane, a njihove sitne koščice su fantastičan izvor bioraspoloživog kalcijuma.'
  },
  {
    id: 'salad_20',
    title: 'Orada salata',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa ribom i sirom',
    prepTime: 15,
    calories: 210,
    protein: 26,
    carbs: 7,
    fat: 8,
    ingredients: [
      '150 g očišćene i pečene orade (ili druge nemasne ribe)',
      '100 g ajzberg (iceberg) salate',
      '100 g paradajza',
      'maslinovo ulje',
      'jabukovo sirće (ili sok od limete)',
      'Opciono: 1 kašičica senfa'
    ],
    instructions: [
      'Prethodno ispečenu oradu pažljivo očistiti od kože i kostiju, pa meso iskidati na komadiće.',
      'Listove ajzberg salate oprati i narezati, a paradajz iseći na manje kriške.',
      'U posudi sjediniti salatu, paradajz i komadiće ribe.',
      'Sve preliti maslinovim uljem i jabukovim sirćetom (ili sokom od limete), uz dodatak kašičice senfa po želji.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Orada je bela riba izuzetnog kvaliteta sa niskim sadržajem masti, a izuzetno visoka u esencijalnim proteinima i fosforu.'
  },
  {
    id: 'salad_21',
    title: 'Salata sa sirom (Sa bogatim dresingom)',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa ribom i sirom',
    prepTime: 15,
    calories: 230,
    protein: 22,
    carbs: 9,
    fat: 11,
    ingredients: [
      '200 g nemasnog sira',
      '1 šargarepa',
      '1 krastavac',
      '1 paradajz',
      '1 kašika maslinovog ulja',
      'svež peršun',
      '1 kašika lana'
    ],
    instructions: [
      'Šargarepu oljuštiti i izrendati, a paradajz i krastavac sitno iseći i pomešati u činiji za salatu.',
      'Za dresing: u blender staviti 200 g nemasnog sira, kašiku maslinovog ulja, svež peršun i kašiku lana, pa sve kratko usitniti dok se ne dobije gladak, kremasti sos.',
      'Pripremljeni dresing preliti preko seckanog povrća i lagano sjediniti pre služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Spajanje lana (bogatog omega-3 mastima) i nemasnog sira (bogati kalcijumom i proteinom) u blenderu stvara emulziju koja olakšava varenje i apsorpciju nutrijenata.'
  },
  {
    id: 'salad_22',
    title: 'Salata sa tikvicama i jajima',
    category: 'salate',
    subcategory: 'Proteinske obrok-salate sa ribom i sirom',
    prepTime: 15,
    calories: 240,
    protein: 18,
    carbs: 8,
    fat: 14,
    ingredients: [
      '1 celo kuvano jaje',
      '3 kuvana belanca',
      '1 manja tikvica',
      'zelena salata',
      '1 paradajz',
      '1 krastavac',
      'Za dresing: 1 kašika maslinovog ulja, malo limunovog soka, čia (chia) semenke, prstohvat himalajske soli',
      'Opciono: Senf, dozvoljeni sveži začini'
    ],
    instructions: [
      'Jaje i tri belanca skuvati, ohladiti, oljuštiti i iseći na pravilne kolutove.',
      'Zelenu salatu, paradajz i krastavac oprati i sitno iseći.',
      'Manju tikvicu narezati na kolutove i kratko izgrilovati na suvom tiganju bez ulja.',
      'Sastojke pažljivo pomešati u posudi.',
      'Posebno pripremiti dresing tako što ćete dobro izmešati maslinovo ulje, limunom sok, čia semenke, malo himalajske soli, senf po želji i sveže začinsko bilje po ukusu.',
      'Preliti dresing preko salate i jaja neposredno pre serviranja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Belanca pružaju čist protein bez masti, dok žumance sadrži dragoceni holin, ključan za memoriju i optimalan rad nervnog sistema.'
  }
];
