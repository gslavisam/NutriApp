import { Recipe } from '../types';

export const VEG_RECIPES: Recipe[] = [
  {
    id: 'veg_1',
    title: 'Punjene paprike ili tikvice sa šampinjonima',
    category: 'jela-bez-mesa',
    subcategory: 'Punjena jela',
    prepTime: 50,
    calories: 290,
    protein: 14,
    carbs: 36,
    fat: 8,
    ingredients: [
      '500 g šampinjona',
      '4 paprike srednje veličine (ili tikvice)',
      '1 glavica crnog luka',
      '1 šargarepa',
      '1 drška celera',
      '3 velike kašike polukuvanog integralnog pirinča',
      '1 jaje',
      'Biljni začini',
      'Kolutovi paradajza (za zatvaranje)',
      'Topla voda (opciono 1 rendani paradajz za preliv)'
    ],
    instructions: [
      'Šampinjone samleti u blenderu ili sitno naseckati.',
      'Crni luk i dršku celera sitno iseckati, a šargarepu izrendati.',
      'Sve zajedno staviti u šerpu i dinstati na umerenoj temperaturi uz dodatak vode i biljnih začina.',
      'Kada se povrće prodinsta i prohladi, umešati jedno jaje i tri kašike polukuvanog integralnog pirinča.',
      'Pripremljene paprike ili tikvice očistiti i napuniti ovom smesom.',
      'Odozgo svaku zatvoriti kolutom paradajza.',
      'Poređati ih u visoku šerpu ili vatrostalnu posudu, preliti što toplijom vodom (u koju se po ukusu može dodati jedan rendani paradajz) i staviti u rernu da se ukrčkaju i zapeku. Služiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Dinstanje na vodi i dodavanje kuvanog integralnog pirinča daje lagan nadev bogat vlaknima koji se lakše vari.'
  },
  {
    id: 'veg_2',
    title: 'Šampinjoni punjeni povrćem',
    category: 'jela-bez-mesa',
    subcategory: 'Jela sa pečurkama',
    prepTime: 25,
    calories: 150,
    protein: 8,
    carbs: 18,
    fat: 3,
    ingredients: [
      '500 g svežih belih šampinjona srednje veličine',
      '1 šargarepa',
      '1 drška celera',
      '1 tikvica',
      'Dozvoljeni biljni začini'
    ],
    instructions: [
      'Pečurke oprati i prosušiti krpom, pa im pažljivo odstraniti drške i izdubiti ih.',
      'Drške šampinjona, šargarepu, celer i tikvicu iseći na sitne kockice, pa sve zajedno prodinstati na vodi nekoliko minuta.',
      'Na kraju u povrće dodati začine, pa pripremljenom smesom napuniti kapice pečuraka.',
      'Poređati ih u pleh i peći u rerni zagrejanoj na 200 °C desetak minuta da se zapeku.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Punjenje kapica pečuraka njihovim sopstvenim drškama i povrćem stvara sočan i niskokaloričan zalogaj.'
  },
  {
    id: 'veg_3',
    title: 'Šampinjoni sa spanaćem',
    category: 'jela-bez-mesa',
    subcategory: 'Jela sa pečurkama',
    prepTime: 20,
    calories: 180,
    protein: 9,
    carbs: 12,
    fat: 11,
    ingredients: [
      '400 g šampinjona',
      '160 g spanaća',
      '1 manja glavica crnog luka (ili 1 čen belog luka)',
      'Celer (drška)',
      'Biljni začini po ukusu',
      'Voda',
      '1 kašika maslinovog ulja'
    ],
    instructions: [
      'Pečurke očistiti i oprati.',
      'Spanać prethodno kratko prokuvati, iscediti i iseckati.',
      'Crni (ili beli) luk narezati na kockice i izdinstati na vodi.',
      'Dodati naseckan celer i šampinjone, pa dinstati dok pečurke skoro potpuno ne omekšaju.',
      'Pred sam kraj dodati pripremljeni spanać. Tokom pripreme postepeno dodavati vodu po potrebi.',
      'Kada je jelo gotovo, skloniti sa ringle, dodati začine po ukusu i umešati kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Hladno ceđeno maslinovo ulje se dodaje isključivo na kraju kako bi se sačuvale sve njegove termolabilne hranljive materije.'
  },
  {
    id: 'veg_4',
    title: 'Mućkalica (posna sa pečurkama)',
    category: 'jela-bez-mesa',
    subcategory: 'Jela sa pečurkama',
    prepTime: 35,
    calories: 210,
    protein: 8,
    carbs: 22,
    fat: 9,
    ingredients: [
      'Pečurke (količina po želji, oko 400 g)',
      '1 glavica crnog luka',
      '1 drška celera',
      '1 paškanat',
      '1 šargarepa',
      '1 sveža paprika',
      '1 tikvica',
      '1 paradajz (isečen na kockice ili samleven)',
      'So, biljni začini',
      '1 kašika maslinovog ulja'
    ],
    instructions: [
      'Crni luk sitno naseckati i dinstati na vodi na laganoj vatri pazeći da ne zagori.',
      'Dodati naseckan celer, paškanat i šargarepu, pa dinstati još malo.',
      'Pečurke iseći na kockice, ubaciti u povrće i nastaviti sa zajedničkim dinstanjem.',
      'Kada se pečurke izdinstaju, dodati svežu papriku, tikvicu i paradajz.',
      'Dinstati dok povrće potpuno ne omekša.',
      'Na kraju začiniti biljnim začinima, posoliti i umešati kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Spoj paprike, tikvice i paradajza sa pečurkama pruža bogat ukus tradicionalne mućkalice u lakšoj, beskvasnoj verziji.'
  },
  {
    id: 'veg_5',
    title: 'Paprike ili tikvice sa šampinjonima (za 2 obroka)',
    category: 'jela-bez-mesa',
    subcategory: 'Punjena jela',
    prepTime: 45,
    calories: 240,
    protein: 11,
    carbs: 32,
    fat: 6,
    ingredients: [
      '500 g šampinjona',
      'Očišćene paprike ili tikvice (količina po potrebi)',
      '1 glavica crnog luka',
      '1 drška celera',
      '2 paradajza (1 za smesu + 1 izrendan za sok)',
      'Biljni začini po ukusu',
      'Topla voda',
      'Kolutovi tikvice ili paradajza (za zatvaranje)'
    ],
    instructions: [
      'Crni luk sitno iseckati i izdinstati na vodi.',
      'Dodati izrendanu dršku celera i dinstati zajedno.',
      'Šampinjone očistiti, iseći na kockice, dodati u luk i nastaviti dinstanje.',
      'Kada je smesa skoro gotova, u nju izrendati jedan paradajz i sve sjediniti. Na kraju dodati biljne začine.',
      'Pripremljenim nadevom napuniti očišćene paprike ili tikvice i zatvoriti ih kolutom tikvice ili paradajza.',
      'Poređati ih u vatrostalnu posudu, preliti vrelom vodom do polovine visine povrća, a preko svega izrendati drugi paradajz (za sok).',
      'Peći u rerni dok povrće ne omekša, pa poslužiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Ovo jelo je idealno za pripremu unapred, jer sutradan postaje još ukusnije kada se sokovi sjedine.'
  },
  {
    id: 'veg_6',
    title: 'Špagete od tikvica',
    category: 'jela-bez-mesa',
    subcategory: 'Testenine i pirea',
    prepTime: 15,
    calories: 75,
    protein: 3,
    carbs: 12,
    fat: 1,
    ingredients: [
      '500 g tikvica',
      'Voda'
    ],
    instructions: [
      'Tikvice oljuštiti i iseći na tanke šnite, a zatim te šnite narezati na uzdužne trake (špagete) širine do 2 cm.',
      'U šerpu sipati vodu i pustiti da provri.',
      'U ključalu vodu dodati pripremljene trake od tikvica.',
      'Lagano mešati drvenom varjačom i čim tikvice omekšaju, odmah ih skloniti sa ringle i ocediti.',
      'Mogu se služiti uz ćufte od oraha u paradajz sosu, ćufte od mesa ili drugi prilog po izboru.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580959375944-abd7e990f983?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Špagete od tikvica su savršena niskokalorična alternativa klasičnoj testenini, bogata vodom i kalijumom.'
  },
  {
    id: 'veg_7',
    title: 'Paprika ili tikvica punjena mešanim povrćem i susamom',
    category: 'jela-bez-mesa',
    subcategory: 'Punjena jela',
    prepTime: 45,
    calories: 220,
    protein: 7,
    carbs: 26,
    fat: 9,
    ingredients: [
      'Paprike ili tikvice za punjenje',
      '500 g šampinjona',
      '1 glavica crnog luka',
      '1 plavi patlidžan',
      '1 sveža paprika',
      '1 tikvica',
      '1 drška celera',
      '50 ml mlevenog paradajza',
      '1 kašika susama',
      'Biljni začini',
      'Prokuvana voda',
      '1 kašika maslinovog ulja',
      'Kolutovi paradajza (za zatvaranje)'
    ],
    instructions: [
      'Crni luk iseckati i izdinstati na vodi.',
      'Dodati sitno iseckane šampinjone, plavi patlidžan, papriku, tikvicu i narendanu dršku celera.',
      'Uliti 50 ml mlevenog paradajza i dinstati dok povrće ne omekša.',
      'Skloniti sa grejnog tela i umešati kašiku maslinovog ulja.',
      'Ovom smesom napuniti izdubljene tikvice ili paprike, zatvoriti ih kolutom paradajza i posuti jednom kašikom susama.',
      'Napunjeno povrće prvo prokuvati u šerpi sa malo vode oko 10 minuta, a zatim prebaciti u rernu da se zapeče.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Susam posut odozgo ne samo da doprinosi hrskavosti, već je i izuzetan izvor biljnog kalcijuma.'
  },
  {
    id: 'veg_8',
    title: 'Spanać sa kiselim mlekom',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 15,
    calories: 130,
    protein: 8,
    carbs: 9,
    fat: 7,
    ingredients: [
      '250 g spanaća',
      '1 kiselo mleko',
      'Malo soli',
      'Biljni začini'
    ],
    instructions: [
      'Spanać temeljno oprati, očistiti i sitno iseckati.',
      'Malo posoliti i dinstati u šerpici sa minimalno vode dok potpuno ne omekša.',
      'U odvojenoj posudi dobro izmešati kiselo mleko sa biljnim začinima.',
      'Gotov, topao spanać preliti pripremljenim kiselim mlekom i poslužiti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Kombinacija kuvanog spanaća sa kiselim mlekom predstavlja osvežavajući tradicionalni prilog.'
  },
  {
    id: 'veg_9',
    title: 'Povrće iz rerne sa prelivom od jogurta',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 50,
    calories: 190,
    protein: 9,
    carbs: 24,
    fat: 6,
    ingredients: [
      '250 g šampinjona',
      '1 praziluk',
      '2 šargarepe',
      '2 tikvice',
      'Biljni začini',
      '250 ml jogurta (za preliv)',
      'Dve grančice svežeg peršuna (za preliv)'
    ],
    instructions: [
      'Rernu zagrejati na 200 °C.',
      'Praziluk, šargarepu i tikvice očistiti i narezati na kolutove ili kockice.',
      'Šampinjone oprati, očistiti i iseći na četvrtine.',
      'Svo povrće i pečurke sjediniti u činiji, začiniti po ukusu i preručiti u vatrostalnu posudu za pečenje.',
      'Peći u rerni oko 45 minuta (ili duže, zavisno od jačine rerne) dok povrće potpuno ne omekša, uz povremeno protresanje posude.',
      'Posebno pomešati jogurt sa sitno seckanim peršunom, preliti preko pečenog toplog povrća i poslužiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Sporim pečenjem povrća u sopstvenim sokovima pojačava se njegova prirodna slatkoća bez kapi ulja.'
  },
  {
    id: 'veg_10',
    title: 'Integralna testenina u paradajz sosu',
    category: 'jela-bez-mesa',
    subcategory: 'Testenine i pirea',
    prepTime: 25,
    calories: 310,
    protein: 11,
    carbs: 58,
    fat: 5,
    ingredients: [
      '150 g skuvane integralne testenine',
      '1 veći paradajz',
      '1 crni luk',
      'Kalijumova so',
      'Sveži začini',
      '1 mala kašičica maslinovog ulja',
      'Opciono: 100 g isceđene tunjevine ili komadića sveže kuvane ribe'
    ],
    instructions: [
      'Na vodi izdinstati sitno seckan crni luk pazeći da ne zagori.',
      'Dodati kalijumovu so i prethodno oljušten i izrendan veći paradajz.',
      'Dinstati sos dok višak tečnosti ne ispari.',
      'Pred sam kraj kuvanja dodati sveže začine i jednu malu kašičicu maslinovog ulja (po želji u sos umešati i komadiće tune ili ribe).',
      'Toplim sosom preliti prethodno skuvenu integralnu testeninu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Integralna testenina ima znatno niži glikemijski indeks od bele testenine, što obezbeđuje duži osećce sitosti.'
  },
  {
    id: 'veg_11',
    title: 'Domaći gusti pire od paradajza (Pasterizacija)',
    category: 'jela-bez-mesa',
    subcategory: 'Sosevi i zimnica',
    prepTime: 120,
    calories: 95,
    protein: 4,
    carbs: 19,
    fat: 1,
    ingredients: [
      '3 krupna paradajza',
      '1 glavica crnog luka',
      '1–2 čena belog luka',
      '1 koren celera',
      '50 g lista celera',
      '50 g struganog rena',
      'Seckani peršunov list',
      'So po ukusu',
      'Vrela posoljena voda'
    ],
    instructions: [
      'Krupne i zdrave plodove paradajza oprati i skuvati u vreloj posoljenoj vodi.',
      'Skuvani paradajz propasirati kroz cediljku i ostaviti da stoji oko 12 časova kako bi se odvojila suvišna tečnost.',
      'Vodu koja se izdvojila odliti (i sačuvati za pripremu nekog drugog jela).',
      'Gusti, mesnati deo paradajza pomešati sa sitno seckanim peršunom, belim lukom, crnim lukom, korenom i listom celera, kao i sa struganim renom.',
      'Sve dobro izmešati i posoliti po ukusu.',
      'Smesom puniti čiste staklene teglice i čvrsto ih povezati duplim celofanom.',
      'Rernu uključiti na 75 °C, poređati tegle i ostaviti ih unutra 65 minuta.',
      'Nakon toga tegle izvaditi, ostaviti na prohladnom mestu, pa posle četiri dana ponoviti identičan postupak pasterizacije u rerni na 75 °C u trajanju od 35 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Napredno',
    funFact: 'Dvostruka pasterizacija omogućava čuvanje paradajz sosa bez konzervansa, čuvajući likopen u njegovom najiskoristivijem obliku.'
  },
  {
    id: 'veg_12',
    title: 'Jednostavan sos od paradajza',
    category: 'jela-bez-mesa',
    subcategory: 'Sosevi i zimnica',
    prepTime: 20,
    calories: 80,
    protein: 2,
    carbs: 14,
    fat: 3,
    ingredients: [
      '1–2 paradajza',
      '1 crni luk',
      'Kalijumova so',
      'Sveži začini po želji',
      'Voda',
      '1 mala kašika maslinovog ulja'
    ],
    instructions: [
      'Crni luk sitno iseckati i dinstati na vodi pazeći da ne zagori.',
      'Dodati kalijumovu so i oljušten i izrendan paradajz.',
      'Dinstati na umerenoj vatri dok sos ne dobije željenu gustinu.',
      'Pred kraj kuvanja dodati sveže začine i umešati jednu malu kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ukuvavanjem paradajza oslobađa se likopen, moćan antioksidans čija se bioraspoloživost povećava termičkom obradom.'
  },
  {
    id: 'veg_13',
    title: 'Paradajz, tikvica ili paprika punjeni spanaćem i sirom',
    category: 'jela-bez-mesa',
    subcategory: 'Punjena jela',
    prepTime: 30,
    calories: 220,
    protein: 19,
    carbs: 12,
    fat: 10,
    ingredients: [
      '4 paradajza (ili tikvice/paprike)',
      '500 g spanaća',
      '500 g izmrvljenog nemasnog sira',
      'Začini po ukusu (npr. muskatni oraščić)',
      'Voda'
    ],
    instructions: [
      'Rernu zagrejati na 220 °C.',
      'Paradajz oprati, odseći mu gornje kapice, pažljivo izdubiti sredinu i okrenuti ih naopako na papirni ubrus da se ocede.',
      'Spanać očistiti, oprati i bez dodavanja tečnosti dinstati u manjoj šerpi na jakoj vatri oko 3 minuta, uz povremeno mešanje. Zatim ga izvaditi, sitno iseckati i ostaviti sa strane.',
      'U vodu koju je spanać pustio dodati izmrvljen nemasni sir i dinstati na laganoj vatri dok tečnost potpuno ne ispari.',
      'Nakon toga pomešati sir sa seckanim spanaćem i dodati začine po ukusu (preporučuje se muskatni oraščić).',
      'Pripremljenom smesom napuniti izdubljene paradajze, poređati ih u posudu za pečenje i peći u rerni 5–7 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Nemasni sir i spanać stvaraju proteinski bogat, a lagan nadev koji se savršeno slaže sa pečenim paradajzom ili tikvicama.'
  },
  {
    id: 'veg_14',
    title: 'Pečurke sa senfom i lanom',
    category: 'jela-bez-mesa',
    subcategory: 'Jela sa pečurkama',
    prepTime: 20,
    calories: 140,
    protein: 8,
    carbs: 9,
    fat: 8,
    ingredients: [
      '500 g pečuraka (šampinjoni ili druge po izboru)',
      'Senf za premazivanje',
      'Biljni začini',
      'Laneno seme ili mleveni lan',
      '1 kašika maslinovog ulja'
    ],
    instructions: [
      'Pečurke oprati i skinuti im drške.',
      'Cele kapice tanko premazati senfom sa svih strana, začiniti biljnim začinima i poprskati jednom kašikom maslinovog ulja.',
      'Poslagati ih u pleh i zapeći u rerni (ili pripremiti na roštilju).',
      'Pre samog služenja, pečurke obilno posuti lanenim semenom ili mlevenim lanom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Laneno seme je izuzetan izvor omega-3 masnih kiselina koje blagotvorno deluju na kardiovaskularni sistem.'
  },
  {
    id: 'veg_15',
    title: 'Pire od tikvica',
    category: 'jela-bez-mesa',
    subcategory: 'Testenine i pirea',
    prepTime: 20,
    calories: 120,
    protein: 3,
    carbs: 18,
    fat: 5,
    ingredients: [
      '2 tikvice',
      '1 manji krompir',
      'Prstohvat himalajske soli',
      'Prokuvana voda',
      '1 supena kašika maslinovog ulja'
    ],
    instructions: [
      'U dublji sud sipati vodu i pustiti da prokuva.',
      'Za to vreme krompir oguliti i iseći na sitnije komade, a tikvice oprati i narezati na kocke.',
      'U ključalu vodu prvo staviti krompir, a zatim i tikvice, pa kuvati dok povrće potpuno ne omekša.',
      'Kuvano povrće dobro ocediti od viška vode, prebaciti u odgovarajuću posudu, dodati prstohvat himalajske soli i temeljno ispasirati dok se ne dobije gladak, kremast pire.',
      'Na kraju umešati jednu supenu kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580959375944-abd7e990f983?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Krompir se dodaje u minimalnoj količini kako bi pireu dao baršunastu teksturu bez prevelike količine skroba.'
  },
  {
    id: 'veg_16',
    title: 'Dinstani spanać (klasičan prilog)',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 15,
    calories: 65,
    protein: 4,
    carbs: 5,
    fat: 3,
    ingredients: [
      '500 g spanaća',
      'Malo soli',
      'Minimalno vode za dinstanje'
    ],
    instructions: [
      'Spanać prvo dobro oprati, očistiti od grubih peteljki i sitno iseckati.',
      'Prebaciti ga u šerpu, blago posoliti i dinstati poklopljeno sa vrlo malo vode u sopstvenom soku dok potpuno ne splasne i omekša.',
      'Služiti toplo kao prilog uz glavno jelo.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Dinstanjem spanaća u sopstvenom soku sa malo soli čuva se njegova prepoznatljiva tamnozelena boja i mineralni sastav.'
  },
  {
    id: 'veg_17',
    title: 'Šampinjoni sa prazilukom',
    category: 'jela-bez-mesa',
    subcategory: 'Jela sa pečurkama',
    prepTime: 25,
    calories: 130,
    protein: 7,
    carbs: 14,
    fat: 4,
    ingredients: [
      '500 g šampinjona',
      '1 praziluk',
      'Svež peršun',
      'Origano',
      'Limunov sok',
      'Voda'
    ],
    instructions: [
      'Praziluk očistiti, iseći na tanke kolutove i izdinstati na malo vode.',
      'Šampinjone očistiti i narezati na tanke listiće, pa ih dodati u omekšali praziluk.',
      'Dinstati na umerenoj vatri u sopstvenom soku dok pečurke potpuno ne omekšaju.',
      'Pred kraj kuvanja dodati sitno seckan svež peršun i origano.',
      'Pri posluživanju, jelo se po ukusu može preliti sveže isceđenim limunovim sokom. Servirati uz bareno povrće ili pirinač i svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Praziluk daje blagu, slatkastu aromu koja savršeno dopunjuje zemljane tonove šampinjona.'
  },
  {
    id: 'veg_18',
    title: 'Brokoli sa tikvicama',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 20,
    calories: 95,
    protein: 5,
    carbs: 14,
    fat: 2,
    ingredients: [
      '250 g tikvica',
      '150 g brokolija',
      '1 glavica crnog luka',
      'Dozvoljeni začini po želji (origano, peršun, bosiljak...)',
      'Voda'
    ],
    instructions: [
      'Crni luk sitno iseckati i staviti da se dinsta na vodi.',
      'Kada postane staklast, dodati tikvice narezane na kockice ili kolutiće.',
      'Brokoli iskidati na sitne cvetove, ubaciti u posudu sa tikvicama i doliti još sasvim malo vode.',
      'Poklopiti i dinstati još nekoliko minuta dok povrće ne omekša, ali da zadrži lepu boju.',
      'Na kraju začiniti odabranim biljem.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ova kombinacija je ekstremno bogata hlorofilom i vitaminom C, podržavajući prirodnu detoksikaciju organizma.'
  },
  {
    id: 'veg_19',
    title: 'Zapečen prokelj (prokulice)',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 30,
    calories: 240,
    protein: 18,
    carbs: 15,
    fat: 12,
    ingredients: [
      '1/2 kg prokelja',
      '1 jaje',
      '2 belanca',
      '360 g kiselog mleka',
      'Malo soli',
      'Voda za kuvanje'
    ],
    instructions: [
      'Glavice prokelja dobro oprati, staviti u šerpu i naliti vodom.',
      'Od trenutka kada voda provri, kuvati prokelj tačno 5 minuta.',
      'Nakon toga ocediti vodu i kuvane prokulice preručiti u vatrostalnu posudu.',
      'U posebnoj činiji žicom umutiti jedno celo jaje, dva belanca, 360 g kiselog mleka i malo soli. Ovom smesom ravnomerno preliti prokelj.',
      'Rernu zagrejati na 200 °C, ubaciti posudu i peći dok jelo na površini ne dobije lepu, rumenu boju.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Prelivanjem kiselim mlekom i belancima dobijamo hrskavu i bogatu koricu sa visokim sadržajem proteina.'
  },
  {
    id: 'veg_20',
    title: 'Sarmice od zelja ili spanaća sa kinoom i orasima',
    category: 'jela-bez-mesa',
    subcategory: 'Punjena jela',
    prepTime: 50,
    calories: 290,
    protein: 9,
    carbs: 28,
    fat: 15,
    ingredients: [
      '500 g celih listova zelja ili spanaća',
      '50 g kinoe',
      '1 glavica crnog luka',
      '2 rendane šargarepe',
      '20 g sitno seckanih ili samlevenih oraha (za 6 sarmica)',
      'Biljni začini po ukusu',
      'Voda',
      'Voda (opciono i rendani paradajz za preliv)'
    ],
    instructions: [
      'Listove zelja ili spanaća očistiti (pažljivo odstraniti tvrdi deo sa zadnje strane lista) i popariti ih vrućom vodom da omekšaju.',
      'Kinou dobro oprati u nekoliko voda, skuvati je i začiniti biljnim začinima po ukusu.',
      'Posebno na vodi izdinstati sitno seckan crni luk.',
      'Kada postane staklast, dodati mu rendanu šargarepu i kuvanu kinou, pa sve zajedno kratko prodinstati da se ukusi prožmu.',
      'Pred sam kraj u smesu umešati seckane ili samlevene orahe.',
      'Na svaki pripremljeni list zelja staviti po jednu kašiku ove smese i pažljivo uviti u sarmicu.',
      'Sarmice složiti u šerpu ili pekač, preliti vodom (i rendanim paradajzom po želji) i peći u pećnici zagrejanoj na 150 °C oko trideset minuta, odnosno dok voda skoro potpuno ne uvri. Služiti toplo.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Kinoa obezbeđuje sve esencijalne aminokiseline, čineći ove sarmice nutritivno kompletnim i lakim za varenje.'
  },
  {
    id: 'veg_21',
    title: 'Posne ćufte od oraha u paradajz sosu',
    category: 'jela-bez-mesa',
    subcategory: 'Glavna jela i prilozi',
    prepTime: 35,
    calories: 340,
    protein: 10,
    carbs: 29,
    fat: 21,
    ingredients: [
      '150 g oraha',
      '60 g ovsenih pahuljica',
      '20 g samlevenih ovsenih pahuljica (ovseno brašno)',
      '30 g crnog luka',
      '10 g lana (ili mlevenog lana)',
      'Prstohvat soli',
      'Biljni začini po želji (suvi bosiljak, majčina dušica, origano)',
      'Voda'
    ],
    instructions: [
      'U blenderu izblendirati 150 g oraha, pa ih sipati u činiju i pomešati sa 60 g celih ovsenih pahuljica, 20 g samlevenih pahuljica i 10 g lana.',
      'Dodati sitno, sitno naseckan crni luk (30 g), prstohvat soli i željene biljne začine (bosiljak, majčinu dušicu, origano).',
      'U smesu postepeno dodavati malo po malo vode i sve rukama dobro izmesiti dok se ne dobije kompaktna masa pogodna za oblikovanje.',
      'Oblikovati ćufte, poređati ih na papir za pečenje i ubaciti u rernu zagrejanu na 180 °C da se zapeku oko 15 minuta.',
      'Nakon toga se mogu ubaciti u pripremljen paradajz sos.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Kombinacija oraha, ovsenih pahuljica i lana stvara stabilnu teksturu ćufti bez jaja, bogatu zdravim mastima.'
  }
];
