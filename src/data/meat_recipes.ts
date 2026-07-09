import { Recipe } from '../types';

export const MEAT_RECIPES: Recipe[] = [
  {
    id: 'meso_1',
    title: 'Ćuretina sa mešanim povrćem',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 30,
    calories: 310,
    protein: 32,
    carbs: 18,
    fat: 3,
    ingredients: [
      '250 g ćurećeg belog mesa',
      '500 g mešanog povrća po želji (paprika, tikvica, brokoli)',
      '1 glavica crnog luka',
      '100 ml vode',
      'Biljni začini po želji'
    ],
    instructions: [
      'Crni luk iseckati na kockice i staviti da se dinsta u 100 ml vode.',
      'Za to vreme povrće i ćureće meso iseći na kockice.',
      'Kada luk omekša, dodati mu ćuretinu i ostaviti par minuta da se dinsta.',
      'Potom dodati mešano povrće i biljne začine.',
      'Dinstati na umerenoj vatri dok meso potpuno ne omekša i ne bude sasvim kuvano. Služiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ćuretina je bogata triptofanom, aminokiselinom koja pomaže u stvaranju serotonina, hormona sreće.'
  },
  {
    id: 'meso_2',
    title: 'Ćuretina sa tikvicama',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 25,
    calories: 290,
    protein: 32,
    carbs: 15,
    fat: 3,
    ingredients: [
      '250 g ćurećeg belog mesa',
      '500 g tikvica',
      '1 glavica crnog luka',
      '100 ml vode',
      'Biljni začini po želji'
    ],
    instructions: [
      'Crni luk iseckati na kockice i staviti da se dinsta u 100 ml vode.',
      'Tikvice i ćureće meso iseći na kocke.',
      'Kada je luk spreman, dodati mu kockice ćuretine i dinstati nekoliko minuta.',
      'Zatim dodati tikvice i začiniti biljnim začinima po želji.',
      'Dinstati dok meso ne omekša i ne bude skroz kuvano. Služiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Tikvice dinstanjem otpuštaju blagu slatkoću koja savršeno ublažava i omekšava ćureći file.'
  },
  {
    id: 'meso_3',
    title: 'Piletina ili ćuretina sa senfom i susamom (iz tiganja)',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 30,
    calories: 320,
    protein: 31,
    carbs: 12,
    fat: 8,
    ingredients: [
      '250 g pilećeg (ili ćurećeg) belog mesa',
      '1 glavica crnog luka',
      '1 sveža paprika',
      '2 kašičice senfa',
      '100 ml vode',
      '1 kašika susama',
      'Biljni začini'
    ],
    instructions: [
      'Piletinu oprati i iseći na kockice.',
      'U 100 ml vode razmutiti dve kašičice senfa i dodati biljne začine.',
      'Crni luk sitno naseckati i izdinstati na vodi, pa mu dodati sitno seckanu svežu papriku.',
      'Dodati meso i dinstati, postepeno dolivajući pripremljenu vodu sa senfom i začinima.',
      'Na samom kraju dodati kašiku susama i izdinstati dok susam blago ne promeni boju. Služiti uz povrće i salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Susam pečenjem otpušta zdrave masti i stvara finu krckavu teksturu bez prženja u dubokom ulju.'
  },
  {
    id: 'meso_4',
    title: 'Piletina sa spanaćem',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 35,
    calories: 340,
    protein: 28,
    carbs: 14,
    fat: 14,
    ingredients: [
      '200 g piletine',
      '600 g spanaća',
      '1 praziluk',
      '2 sveže paprike (1 za marinadu, 1 za spanać)',
      '1.5 limeta (sok)',
      'Kalijumova so',
      'Biljni začini',
      '1 kašika maslinovog ulja (dodati na kraju)'
    ],
    instructions: [
      'Sitno naseckati praziluk i jednu crvenu papriku, posoliti kalijumovom solju i preliti sokom od jedne limete.',
      'U ovu marinadu staviti piletinu i ostaviti da odstoji u frižideru 15–20 minuta.',
      'Nakon toga, meso peći na teflonskom tiganju potpuno bez dodavanja ulja.',
      'U međuvremenu skuvati spanać, dobro ga iscediti i narezati.',
      'Kuvani spanać preliti sokom od pola limete i pomešati sa drugom svežom paprikom (naseckanom).',
      'Pečenu piletinu servirati preko posteljice od spanaća, sve začiniti biljnim začinima i preliti jednom kašikom maslinovog ulja nakon što se skloni sa vatre.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Sok od limete pomaže u boljoj apsorpciji gvožđa iz spanaća, a istovremeno daje predivnu svežinu mesu.'
  },
  {
    id: 'meso_5',
    title: 'Piletina ili ćuretina sa povrćem (iz rerne)',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 40,
    calories: 310,
    protein: 32,
    carbs: 18,
    fat: 3,
    ingredients: [
      '250 g pilećeg ili ćurećeg mesa',
      '500 g svežeg povrća po želji (tikvice, paprika, karfiol, brokoli, 1 šargarepa...)',
      'So',
      'Biljni začini',
      'Voda'
    ],
    instructions: [
      'Meso izlupati, malo posoliti i začiniti biljnim začinima.',
      'Sveže povrće očistiti i iseći na kockice.',
      'U vatrostalnu posudu naizmenično ređati red mesa, pa red pripremljenog povrća.',
      'Sve još jednom posuti biljnim začinima, preliti vodom preko mesa i povrća, pa staviti u rernu na 25 minuta da se ispeče.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Pečenje pod parom u rerni omogućava da povrće i meso ostanu sočni i upiju sve začinske arome bez kapi ulja.'
  },
  {
    id: 'meso_6',
    title: 'Piletina sa paprikom i paradajzom (jednostavna)',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 35,
    calories: 300,
    protein: 34,
    carbs: 10,
    fat: 4,
    ingredients: [
      '300 g piletine (šnicle ili kockice)',
      '1 sveža paprika',
      '1 paradajz',
      '150 ml vode',
      'So',
      'Biljni začini'
    ],
    instructions: [
      'U vatrostalnu posudu ili tepsiju poslagati piletinu (šnicle prethodno izlupati ili meso iseći na kockice).',
      'Dodati papriku i paradajz takođe narezane na kockice.',
      'Posoliti po ukusu, dodati biljne začine i preliti sa 150 ml vode.',
      'Staviti u rernu i peći dok meso ne omekša i tečnost potpuno ne ispari.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Paradajz pečenjem stvara bogati prirodni umak koji prožima vlakna piletine aromom leta.'
  },
  {
    id: 'meso_7',
    title: 'Piletina sa avokadom',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 30,
    calories: 480,
    protein: 32,
    carbs: 16,
    fat: 24,
    ingredients: [
      '250 g pilećeg belog mesa',
      '1 zreo avokado',
      '1 praziluk',
      'Sok od 1 limuna',
      'Voda',
      'Biljni začini'
    ],
    instructions: [
      'Pileće belo meso iseći na kockice.',
      'Praziluk očistiti i sitno naseckati, pa ga kratko izdinstati na vodi.',
      'Dodati piletinu i dinstati zajedno još nekoliko minuta.',
      'Sipati sveže isceđen limunov sok, dodati biljne začine i kuvati poklopljeno na tihoj vatri oko 15 minuta.',
      'Kada je jelo gotovo i sklonjeno sa vatre, avokado očistiti, njegovu pulpu iseći na kockice i nežno umešati u toplo meso. Služiti odmah uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Avokado se dodaje isključivo na kraju kako bi njegova kremasta struktura i nezasićene masti ostale stabilne.'
  },
  {
    id: 'meso_8',
    title: 'Piletina sa senfom i susamom (bogatija varijanta)',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 40,
    calories: 290,
    protein: 22,
    carbs: 16,
    fat: 11,
    ingredients: [
      '150 g pilećeg mesa',
      '2 sveže paprike',
      '1 manja glavica crnog luka',
      '1 šargarepa',
      '1 kašika senfa',
      '2 kašike susama',
      'Mirođija, peršun',
      'So, biljni začini',
      'Voda'
    ],
    instructions: [
      'Paprike i šargarepu očistiti i iseći na kockice.',
      'U posudu sa malo vode staviti sitno seckan crni luk, šargarepu i papriku.',
      'Povrće kratko dinstati, pa mu dodati piletinu narezanu na komade.',
      'Sve zajedno dinstati uz dolivanje vode dok meso ne omekša.',
      'Pred kraj umešati kašiku senfa, dve kašike susama, mirođiju, peršun, so i biljne začine.',
      'Dobro promešati da se ukusi sjedine i servirati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Bogatstvo vlakana iz povrća i zdrave nezasićene masti iz susama daju duži osećaj sitosti.'
  },
  {
    id: 'meso_9',
    title: 'Pileći ražnjići',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 30,
    calories: 280,
    protein: 34,
    carbs: 12,
    fat: 4,
    ingredients: [
      '300 g pilećeg belog mesa',
      '2 sveže paprike',
      '1 tikvica',
      'Biljni začini'
    ],
    instructions: [
      'Pileće belo meso iseći na pravilne kockice.',
      'Paprike i tikvicu takođe narezati na komade pogodne za nizanje.',
      'Na štapiće za ražnjiće naizmenično ređati red piletine, red paprike, red piletine, pa red tikvica.',
      'Gotove ražnjiće bogato uvaljati u biljne začine i izgrilovati na suvom gril tiganju ili roštilju bez ulja. Služiti toplo uz bogatu svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Tradicionalni ražnjići bez dodatih masnoća zadržavaju maksimalno lagan profil pogodan za večeru.'
  },
  {
    id: 'meso_10',
    title: 'Pileće belo meso u sosu od paradajza i patlidžana',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 35,
    calories: 310,
    protein: 31,
    carbs: 18,
    fat: 4,
    ingredients: [
      '250 g pilećeg belog mesa (u šniclama)',
      '1 plavi patlidžan',
      '1 veći paradajz',
      '1 glavica crnog luka',
      'Voda',
      'Biljni začini'
    ],
    instructions: [
      'Pileće šnicle posebno kratko izdinstati na vodi da omekšaju (ili ih izgrilovati na suvo).',
      'Patlidžan prethodno izgrilovati i sitno iseći na kockice, a paradajz oljuštiti i takođe sitno naseckati.',
      'U drugoj posudi na vodi izdinstati sitno seckan crni luk.',
      'Kada luk omekša, dodati mu pripremljen patlidžan i paradajz.',
      'U omekšalo povrće spustiti dinstane pileće šnicle, sve začiniti biljnim začinima i prokrčkati par minuta zajedno da se sos poveže. Služiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Sjedinjavanje pečenog patlidžana i svežeg paradajza stvara prirodno svilenkast sos koji se prožima sa piletinom.'
  },
  {
    id: 'meso_11',
    title: 'Pileće rolnice sa tikvicama i Ella sirom',
    category: 'meso',
    subcategory: 'Jela od živinskog mesa',
    prepTime: 40,
    calories: 450,
    protein: 36,
    carbs: 12,
    fat: 24,
    ingredients: [
      '250 g pilećeg belog mesa (u šniclama)',
      '300 g tikvica',
      '1–2 čena belog luka',
      '3–4 kašike Ella sira (ili drugog nemasnog sira)',
      '2 kašike maslinovog ulja (za marinadu i preliv)',
      'Svež limunov sok',
      'Biljni začini po ukusu',
      'Voda'
    ],
    instructions: [
      'Pileće meso oprati, iseći na šnicle, svaku tanko izlupati i začiniti biljnim začinima.',
      'Tikvice oprati i iseći na sitne kockice.',
      'U šerpici na malo vode izdinstati sitno seckan beli luk, dodati tikvice i dinstati ih dok ne puste svoj prirodni sok.',
      'Sok koji su tikvice pustile pažljivo ocediti i sačuvati sa strane (u taj sok dodati 2 kašike maslinovog ulja i malo limunovog soka).',
      'Tikvice prohladiti, pa ih pomešati sa 3–4 kašike Ella sira.',
      'Na svaku pileću šniclu staviti kašiku ovog nadeva, urolati je i po potrebi učvrstiti čačkalicom.',
      'Svaku rolnicu kratko provući kroz sačuvani sok sa maslinovim uljem, pa ih poređati u vatrostalnu posudu. Preostali sok preliti preko rolnica.',
      'Peći u rerni dok meso ne porumeni. Služiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Napredno',
    funFact: 'Nemasni Ella sir daje sočnost piletini dok se tikvica peče iznutra, stvarajući divnu kremastu celinu.'
  },
  {
    id: 'meso_12',
    title: 'Dinstana teletina sa prelivom od mirođije',
    category: 'meso',
    subcategory: 'Teletina i junetina',
    prepTime: 50,
    calories: 460,
    protein: 30,
    carbs: 6,
    fat: 32,
    ingredients: [
      '250 g teletine',
      'Biljni začini',
      'Voda',
      '1 velika kašika senfa (za preliv)',
      '2 kašike maslinovog ulja (za preliv, nakon kuvanja)',
      '2–3 kašike limunovog soka (za preliv)',
      'Sveža seckana mirođija (za preliv)'
    ],
    instructions: [
      'Teletinu narezati na komade i dinstati na malo vode na laganoj vatri dok potpuno ne omekša.',
      'U posebnoj činijici dobro izmešati senf, maslinovo ulje, limunov sok i sitno naseckanu svežu mirođiju dok se ne dobije homogeni sos.',
      'Toplo, dinstano meso preliti ovim hladnim sosom neposredno pre posluživanja nakon sklanjanja sa šporeta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Mirođija obiluje fitonutrijentima koji imaju antioksidativna i digestivna svojstva.'
  },
  {
    id: 'meso_13',
    title: 'Rolovana juneća šnicla',
    category: 'meso',
    subcategory: 'Teletina i junetina',
    prepTime: 55,
    calories: 390,
    protein: 32,
    carbs: 16,
    fat: 15,
    ingredients: [
      '300 g junećeg mesa (u šniclama)',
      '1 glavica crnog luka',
      '1 šargarepa',
      '1 sveža paprika (ili 1 manji patlidžan)',
      'Malo senfa za premazivanje',
      '100 g rendanog korena celera (za posteljicu)',
      '100 g rendane šargarepe (za posteljicu)',
      'Voda'
    ],
    instructions: [
      'Povrće za punjenje (luk, šargarepu, papriku/patlidžan) iseći na sitne kockice ili tanke trake.',
      'Juneće meso iseći na šnicle, dobro izlupati, tanko premazati sa malo senfa i posuti pripremljenim povrćem.',
      'Šnicle pažljivo urolati i učvrstiti čačkalicama kako se ne bi odmotale tokom pečenja.',
      'Dno pekača, tepsije ili vatrostalne posude prekriti sa malo vode, pa unutra izrendati 100 g celera i 100 g šargarepe.',
      'Na tu posteljicu spustiti pripremljene rolovane šnicle.',
      'Poklopiti pekač (ili čvrsto zatvoriti aluminijumskom folijom) i peći u rerni na 220 °C oko 40 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Napredno',
    funFact: 'Posteljica od narendanog celera i šargarepe stvara sočnu i mirisnu prirodnu aromu tokom pečenja junetine.'
  },
  {
    id: 'meso_14',
    title: 'Hamburger od konjskog mesa',
    category: 'meso',
    subcategory: 'Pljeskavice, burgeri i ćevapi',
    prepTime: 30,
    calories: 410,
    protein: 44,
    carbs: 12,
    fat: 13,
    ingredients: [
      '300 g konjskog mesa',
      '1 glavica crnog luka (opciono)',
      '1 belance',
      '1–2 kašike ovsenih pahuljica (prelivenih sa 4 kašike vode)',
      'Kalijumova ili himalajska so',
      'Biljni začini (majčina dušica, mirođija, šafran, bosiljak, peršun)'
    ],
    instructions: [
      'Ovsene pahuljice preliti sa 4 kašike vode i ostaviti da omekšaju kako bi poslužile kao vezivno tkivo za masu.',
      'U mleveno konjsko meso dodati sitno seckan crni luk, jedno belance, pripremljene pahuljice, posoliti kalijumovom ili himalajskom solju i dodati biljne začine.',
      'Masu rukama temeljno sjediniti.',
      'Oblikovati hamburger i peći ga na foliji za pečenje u rerni, na grilu ili na roštilju potpuno bez ulja.',
      'Služiti u listovima zelene salate uz dodatak senfa po ukusu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Konjsko meso je izuzetno bogato gvožđem i čistim proteinima sa niskim udelom zasićenih masti.'
  },
  {
    id: 'meso_15',
    title: 'Juneći burger',
    category: 'meso',
    subcategory: 'Pljeskavice, burgeri i ćevapi',
    prepTime: 35,
    calories: 440,
    protein: 42,
    carbs: 18,
    fat: 16,
    ingredients: [
      '250 g junećeg mlevenog mesa',
      '2–3 kašike ovsenih pahuljica (prelivenih sa 3–4 kašike vrele vode)',
      '1 kašika samlevenih ovsenih pahuljica (ovseno brašno)',
      '1 belance',
      'Kalijumova ili himalajska so (prstohvat)',
      'Biljni začini po ukusu (bosiljak, mirođija...)'
    ],
    instructions: [
      'U jednoj posudi preliti cele ovsene pahuljice vrelom vodom i ostaviti da nabubre.',
      'U drugu posudu staviti mlevenu junetinu, dodati prstohvat soli, belance i začine (bosiljak, suvi začin, mirođiju), pa sve dobro sjediniti kašikom.',
      'Mesnu masu pomešati sa natopljenim ovsenim pahuljicama, a zatim dodati i jednu kašiku samlevenih ovsenih pahuljica radi bolje čvrstine.',
      'Masu dobro umesiti, pa uz pomoć kalupa oblikovati burgere.',
      'Peći na suvom gril tiganju bez ulja ili u rerni na papiru/foliji za pečenje.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Ovseno brašno i pahuljice se koriste umesto hlebnih mrvica kako bi se obezbedila stabilna, zdrava vlakna bez skrobnih šiljaka.'
  },
  {
    id: 'meso_16',
    title: 'Juneća pljeskavica ili ćevapi',
    category: 'meso',
    subcategory: 'Pljeskavice, burgeri i ćevapi',
    prepTime: 30,
    calories: 380,
    protein: 40,
    carbs: 10,
    fat: 15,
    ingredients: [
      '250 g junećeg mlevenog mesa',
      '1 glavica crnog luka',
      '1 belance',
      '1–2 kašike ovsenih pahuljica (prelivenih sa 4 kašike vode)',
      'Kalijumova ili himalajska so',
      'Biljni začini (majčina dušica, mirođija, šafran, bosiljak, peršun)'
    ],
    instructions: [
      'Pahuljice preliti vodom da omekšaju.',
      'U juneće mleveno meso dodati sitno seckan crni luk, belance, natopljene pahuljice, so i odabrano začinsko bilje.',
      'Dobro zamesiti rukama da se dobije kompaktna smesa.',
      'Od pripremljene mase oblikovati pljeskavice ili ćevape.',
      'Peći na foliji za pečenje u rerni, na grilu ili tradicionalnom roštilju bez trunke ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Luk u pljeskavici pečenjem otpušta prepoznatljiv sladak miris i održava sočnost unutrašnjeg dela pljeskavice.'
  }
];
