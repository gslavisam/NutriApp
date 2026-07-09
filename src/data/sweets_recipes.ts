import { Recipe } from '../types';

export const SWEETS_RECIPES: Recipe[] = [
  // ==========================================
  // Originalne Zdrave Slastice - 6 Recepta
  // ==========================================
  {
    id: 's1',
    title: 'Čoko-Avokado Kremasti Mus',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 10,
    calories: 245,
    protein: 4,
    carbs: 18,
    fat: 19,
    ingredients: [
      '2 zrela avokada',
      '4 kašike kakao praha',
      '4 kašike javorovog sirupa ili meda',
      '4 kašike biljnog mleka',
      '1 kašičica vanile',
      'Sveže maline za dekoraciju'
    ],
    instructions: [
      'Presecite avokado na pola, uklonite košticu i izdubite kašikom u blender.',
      'Dodajte kakao, javorov sirup, biljno mleko, vanilu i prstohvat soli.',
      'Blendajte do svilenkaste teksture. Ohladite pre služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541795795328-f073b763494e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Avokado sadrži zdrave nezasićene masti koje čuvaju srce i daju neverovatnu kremastost musu bez dodavanja putera!'
  },
  {
    id: 's2',
    title: 'Domaći Zdravi Krem sa Lešnikom',
    category: 'slatkiši',
    subcategory: 'Zdravi sladoledi i voćne poslastice',
    prepTime: 15,
    calories: 160,
    protein: 4,
    carbs: 14,
    fat: 11,
    ingredients: [
      '150g pečenog lešnika (oljuštenog)',
      '2 kašike sirovog kakao praha',
      '2 kašike agava sirupa',
      'Sok od 1/2 ceđene pomorandže',
      '2-3 kašike tople vode'
    ],
    instructions: [
      'Blendajte lešnike u jakom blenderu dok ne puste ulje i formiraju tečni puter.',
      'Dodajte kakao prah, agava sirup i sok od pomorandže, pa ponovo blendajte.',
      'Dodajte toplu vodu kašiku po kašiku dok ne dobijete željenu gustinu namaza.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Inspirisano preporukama moderne nutricionistike. Savršena zdrava zamena za industrijske kremove!'
  },
  {
    id: 's3',
    title: 'Zobeni Kolač sa Malinama i Bademom',
    category: 'slatkiši',
    subcategory: 'Domaći keksi, kolači i džemovi',
    prepTime: 35,
    calories: 195,
    protein: 5,
    carbs: 26,
    fat: 8,
    ingredients: [
      '150g ovsenih pahuljica',
      '100g mlevenog badema',
      '2 zrele banane (ispasirane)',
      '3 kašike domaćeg meda',
      '150g svežih malina',
      '50ml bademovog mleka'
    ],
    instructions: [
      'Pomešajte ovsene pahuljice, badem, ispasirane banane, med i mleko.',
      'Polovinu smese sipajte u pleh sa papirom za pečenje, rasporedite maline, pa pokrijte ostatkom smese.',
      'Pecite na 180°C oko 25-30 minuta dok ne porumeni.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Maline obiluju elaginskom kiselinom i imaju nizak glikemijski indeks, što ovaj kolač čini bezbednim za nivo šećera.'
  },
  {
    id: 's4',
    title: 'Protein Palačinke sa Borovnicama',
    category: 'slatkiši',
    subcategory: 'Palačinke i pudinzi',
    prepTime: 15,
    calories: 220,
    protein: 9,
    carbs: 32,
    fat: 5,
    ingredients: [
      '1 zrela banana',
      '2 domaća jaja',
      '40g ovsenog brašna',
      '1/2 kašičice cimeta',
      'Šaka svežih borovnica'
    ],
    instructions: [
      'Ispasirajte bananu, umutite sa jajima, pa umešajte ovseno brašno i cimet.',
      'Pecite male palačinke na teflonskom tiganju blago premazanom kokosovim uljem.',
      'Dodajte borovnice na gornju stranu pre okretanja palačinki.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Slatkoća dolazi isključivo iz banana, tako da nije potreban nikakav dodati šećer!'
  },
  {
    id: 's5',
    title: 'Knedle sa Šljivama od Speltinog Griza',
    category: 'slatkiši',
    subcategory: 'Domaće pite i knedle',
    prepTime: 35,
    calories: 170,
    protein: 5,
    carbs: 32,
    fat: 4,
    ingredients: [
      '500g kuvanog krompira',
      '50g speltinog griza',
      '100g speltinog brašna',
      '10-12 svežih šljiva',
      'Cimet, prstohvat soli',
      '50g mlevenog pečenog lešnika'
    ],
    instructions: [
      'Ispasirajte topao kuvani krompir, dodajte so, griz i brašno pa zamesite glatko testo.',
      'Razvijte loptice, stavite u sredinu šljivu posutu cimetom i oblikujte knedlu.',
      'Kuvajte u ključaloj vodi dok ne isplivaju, pa uvaljajte u mlevene lešnike.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Tradicionalne knedle bez belog brašna i bez prženja na prezlama. Zdravije i lakše za stomak!'
  },
  {
    id: 's6',
    title: 'Sirovi Brauni od Oraha i Kakaoa',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 15,
    calories: 185,
    protein: 4,
    carbs: 20,
    fat: 11,
    ingredients: [
      '200g mekih urmi',
      '150g sirovih oraha',
      '50g sirovog kakao praha',
      'Prstohvat morske soli',
      '20g naseckane tamne čokolade (min 75% kakaoa)'
    ],
    instructions: [
      'Sameljite orahe u seckalici, dodajte kakao prah i so pa sjedinite.',
      'Dodajte urme jednu po jednu dok ne dobijete lepljivo, homogeno testo.',
      'Utisnite smesu u kalup, pospite tamnom čokoladom i ostavite u frižideru 1 sat.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Pošto se ne peče, svi enzimi i antioksidansi iz sirovog kakaoa ostaju potpuno očuvani!'
  },

  // ==========================================
  // ZDRAVI SLADOLEDI I VOĆNE POSLASTICE - 5 Recepta
  // ==========================================
  {
    id: 's7',
    title: 'Voćni sladoled od pomorandže (na štapiću)',
    category: 'slatkiši',
    subcategory: 'Zdravi sladoledi i voćne poslastice',
    prepTime: 10,
    calories: 85,
    protein: 1.5,
    carbs: 20,
    fat: 0.2,
    ingredients: [
      '1–2 pomorandže'
    ],
    instructions: [
      'Iscediti čist sok od pomorandže i sipati ga u plastičnu čašu.',
      'Čašu staviti u zamrzivač.',
      'Pre nego što se sok sasvim zamrzne, u sredinu ubosti drveni štapić za sladoled, pa vratiti u zamrzivač da se potpuno zaledi.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Čist voćni sok bez dodatih šećera i konzervansa, bogat vitaminom C, savršen za vrele letnje dane!'
  },
  {
    id: 's8',
    title: 'Kremasti sladoled od maline',
    category: 'slatkiši',
    subcategory: 'Zdravi sladoledi i voćne poslastice',
    prepTime: 10,
    calories: 140,
    protein: 5,
    carbs: 18,
    fat: 3.5,
    ingredients: [
      '500g malina',
      '500ml jogurta'
    ],
    instructions: [
      'U blender staviti maline i jogurt, pa sve dobro izmiksati dok se ne dobije ujednačena, glatka smesa.',
      'Smesu preručiti u plastičnu posudu sa poklopcem i odložiti u zamrzivač da se potpuno zaledi.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Maline su izuzetan izvor antioksidanasa, a u kombinaciji sa jogurtom daju kremast ukus i osveženje bez suvišnih kalorija!'
  },
  {
    id: 's9',
    title: 'Sladoled od ella sira i voća',
    category: 'slatkiši',
    subcategory: 'Zdravi sladoledi i voćne poslastice',
    prepTime: 10,
    calories: 160,
    protein: 12,
    carbs: 16,
    fat: 1,
    ingredients: [
      '200g Ella sira',
      '1 voćka po izboru (kajsija, pomorandža, jagoda ili drugo sezonsko voće)',
      'Sveže voće za posluživanje',
      '1 kockica crne čokolade (min 75% kakaoa)'
    ],
    instructions: [
      'Izabrano voće dobro očistiti i pomešati u blenderu sa 200 g Ella sira.',
      'Smesu izliti u kalupe za sladoled i staviti u zamrzivač da se dobro zaledi.',
      'Služiti uz prilog od svežeg voća i kockicu narendane ili naseckane crne čokolade.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ella sir daje visok sadržaj proteina kazeina koji se sporo razgrađuje i drži te sitim, dok sveže voće obezbeđuje prirodnu slatkoću.'
  },
  {
    id: 's10',
    title: 'Banana sa čokoladom i jezgrastim voćem',
    category: 'slatkiši',
    subcategory: 'Zdravi sladoledi i voćne poslastice',
    prepTime: 15,
    calories: 210,
    protein: 4,
    carbs: 28,
    fat: 9,
    ingredients: [
      '1 banana',
      'Crna čokolada (za topljenje)',
      'Mešavina jezgrastog i suvog voća (badem, lešnik, suvo grožđe, suve šljive)'
    ],
    instructions: [
      'Bananu oljuštiti i uzdužno preseći napola.',
      'U jednom tanjiru sitno iseckati i pomešati bademe, lešnike, suvo grožđe i suve šljive.',
      'U drugom tanjiru istopiti crnu čokoladu na pari.',
      'Polovine banane prvo bogato uvaljati u seckano jezgrasto i suvo voće, a zatim preliti ili uvaljati u otopljenu crnu čokoladu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1566454419290-57a64afe30ac?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Spoj kalijuma iz banane, zdravih masti iz koštunjavog voća i antioksidanasa iz tamne čokolade pruža eksploziju energije!'
  },
  {
    id: 's11',
    title: 'Domaća „Nutella“ sa sezonskim voćem',
    category: 'slatkiši',
    subcategory: 'Zdravi sladoledi i voćne poslastice',
    prepTime: 20,
    calories: 220,
    protein: 5,
    carbs: 22,
    fat: 13,
    ingredients: [
      '150g lešnika ili badema',
      '2 pune kašike rogača ili kakao praha',
      '2–3 kašike agava sirupu',
      '1/2 ceđene pomorandže (sok)',
      '100g sezonskog voća po izboru (jagode, trešnje, maline)',
      '1 kašika pripremljene domaće Nutelle',
      'Obavezno uz obrok: 0.5 l vode'
    ],
    instructions: [
      'Lešnike ili bademe ispeći u rerni pazeći da ne izgore, pa ih oljuštiti.',
      'Staviti ih u jak blender i mleti dok ne počnu da puštaju ulje i formiraju tečnu pastu.',
      'Dodati agava sirup, kakao ili rogač i sok od pola pomorandže, pa blendirati dok se ne dobije fina, kremasta masa. Smesu čuvati u frižideru.',
      'Način konzumiranja: uzeti jednu kašiku pripremljene domaće „Nutelle“ i 100 g izabranog sezonskog voća, pa ih sjediniti mikserom ili u blenderu.',
      'Jesti polako, naizmenično pijući vodu iz flašice od 0.5 l koja je obavezna uz ovaj obrok.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Rogač je odlična prirodno slatka zamena za kakao koja ne sadrži kofein i teobromin, a obiluje kalcijumom i vlaknima!'
  },

  // ==========================================
  // PALAČINKE I PUDINZI - 4 Recepta
  // ==========================================
  {
    id: 's12',
    title: 'Palačinke bez jaja (Integralni pšenični)',
    category: 'slatkiši',
    subcategory: 'Palačinke i pudinzi',
    prepTime: 15,
    calories: 175,
    protein: 5,
    carbs: 34,
    fat: 1.5,
    ingredients: [
      '1 puna šolja integralnog pšeničnog brašna',
      '1 supena kašika praška za pecivo',
      '1 mala kašika sode bikarbone',
      'Prstohvat soli',
      '200ml vode'
    ],
    instructions: [
      'U posudi pomešati integralno brašno, prašak za pecivo, sodu bikarbonu i prstohvat soli.',
      'Uliti 200 ml vode i sve dobro izmešati žicom da nema grudvica.',
      'Dobro zagrejati teflonski tiganj i peći palačinke potpuno bez ulja na tihoj vatri sa obe strane.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Jednostavne integralne palačinke bez ijedne kapi ulja i bez jaja – neverovatno lagane i bogate složenim ugljenim hidratima!'
  },
  {
    id: 's13',
    title: 'Palačinke sa ovsenim pahuljicama',
    category: 'slatkiši',
    subcategory: 'Palačinke i pudinzi',
    prepTime: 15,
    calories: 210,
    protein: 11,
    carbs: 24,
    fat: 6,
    ingredients: [
      '4–8 kašika ovsenih pahuljica',
      '30–60ml vrele vode',
      'Cela jaja i belanca (količina po preporuci)',
      'Prstohvat soli'
    ],
    instructions: [
      'Ovsene pahuljice preliti sa 30–60 ml vrele vode i ostaviti par minuta da omekšaju.',
      'U natopljene pahuljice dodati prethodno umućena jaja i dodatna belanca, pa blago posoliti.',
      'Smesu izliti na blago zagrejan teflonski tiganj bez ulja da ne zagori.',
      'Kada se ispeče sa jedne strane, drvenom varjačom pažljivo okrenuti na drugu stranu. Ukoliko u receptu imate predviđen dodatak, ubaciti ga tokom pečenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ove fitness palačinke kombinuju složena vlakna iz ovsa sa visoko-biološkim proteinima iz jaja, pružajući stabilan izvor energije.'
  },
  {
    id: 's14',
    title: 'Palačinke sa lanom ( proteinske / fitnes)',
    category: 'slatkiši',
    subcategory: 'Palačinke i pudinzi',
    prepTime: 20,
    calories: 190,
    protein: 8,
    carbs: 26,
    fat: 5,
    ingredients: [
      'Seme lana (za 3–4 kašike vode)',
      'Integralno brašno po izboru (pšenično, heljdino ili speltino)',
      'Prašak za pecivo',
      'Kalijumova so',
      'Voda',
      'Ideje za punjenje: tunjevina, sveža salata, nemasni sir, džem sa fruktozom, crna čokolada ili domaća nutela'
    ],
    instructions: [
      'Seme lana samleti u blenderu u fino brašno, preliti sa 3–4 kašike obične vode i ostaviti 5 minuta da pusti sluz.',
      'U drugoj posudi pomešati integralno brašno, prašak za pecivo i kalijumovu so.',
      'Naliti sa pola čaše vode i žicom mutiti da se razbiju grudvice, pa dodati ostatak vode i pripremljeni lan.',
      'Smesu ostaviti desetak minuta da brašno upije tečnost – masa treba da bude žitka, kao za klasične palačinke (po potrebi dodati još vode).',
      'Teflonski tiganj dobro zagrejati i peći palačinke na suvo. Ako se prva palačinka lepi, tiganj prebrisati sa par kapi ulja, a tu prvu palačinku baciti.',
      'Puniti po želji slanim ili slatkim nadevom sa spiska.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Mleveni lan u dodiru sa vodom stvara sluz koja savršeno menja jaja u receptu, istovremeno doprinoseći bogatstvom omega-3 masnih kiselina!'
  },
  {
    id: 's15',
    title: 'Puding sa čija (chia) semenkama i urmama',
    category: 'slatkiši',
    subcategory: 'Palačinke i pudinzi',
    prepTime: 20,
    calories: 165,
    protein: 4,
    carbs: 24,
    fat: 6,
    ingredients: [
      '3 supene kašike čija (chia) semenki',
      '1 banana (ili drugo voće)',
      '2 urme ili suve šljive',
      'Voda za natapanje',
      'Opciono: Sirovi organski kakao prah ili mleveni rogač'
    ],
    instructions: [
      'Čija semenke preliti vodom tek da ih prekrije i ostaviti 15 minuta da potpuno nabubre i puste gel.',
      'Urme ili suve šljive kratko staviti pod mlaz tople vode kako bi se kožica lako skinula, pa ih očistiti od koštica.',
      'Bananu i očišćeno suvo voće staviti u činiju i temeljno izgnječiti viljuškom u gladak pire (po želji umešati kakao ili rogač).',
      'Kada čija semenke nabubre, pomešati ih sa voćnim pireom i sve dobro sjediniti. Hladiti pre služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Čija semenke apsorbuju veliku količinu vode od svoje težine, hidrirajući organizam i obezbeđujući obilje omega-3 masnih kiselina!'
  },

  // ==========================================
  // DOMAĆI KEKSI, KOLAČI I DŽEMOVI - 5 Recepta
  // ==========================================
  {
    id: 's16',
    title: 'Domaći ovseni keks sa lešnicima',
    category: 'slatkiši',
    subcategory: 'Domaći keksi, kolači i džemovi',
    prepTime: 25,
    calories: 180,
    protein: 4,
    carbs: 28,
    fat: 6,
    ingredients: [
      '1 šolja ovsenih pahuljica',
      '1 banana',
      '3 jabuke srednje veličine',
      '10 lešnika'
    ],
    instructions: [
      'Rernu zagrejati na 180 °C.',
      'Jabuke očistiti, iseći, prokuvati u malo vode i ispasirati u gladak pire.',
      'Zrelu bananu dobro izgnječiti viljuškom i pomešati je sa toplim pireom od jabuke.',
      'U voćnu smesu dodati šolju ovsenih pahuljica. Ako je smesa suviše retka, dodati još malo pahuljica.',
      'Kašikom uzimati smesu, ređati na pleh obložen papirom za pečenje i blago pritiskajući formirati oblik okruglog keksa.',
      'Odgore posuti grubo seckanim lešnicima i peći u rerni oko 15 minuta dok keks ne porumeni.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1558961309-db04ba44e8f6?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Slatkoća jabuke i banane u kombinaciji sa ovsenim vlaknima stvara mekan i dugotrajan izvor energije bez ikakvog dodatog šećera!'
  },
  {
    id: 's17',
    title: 'Domaći džem od suvih šljiva i smokvi (Bez šećera)',
    category: 'slatkiši',
    subcategory: 'Domaći keksi, kolači i džemovi',
    prepTime: 30,
    calories: 75,
    protein: 1,
    carbs: 18,
    fat: 0.2,
    ingredients: [
      '150 g suvih smokvi (ili urmi) bez koštica',
      '150 g suvih šljiva bez koštica',
      '1.5 šolja ključale vode'
    ],
    instructions: [
      'Suve smokve/urme i suve šljive iseći na sitne komadiće.',
      'Spustiti ih u posudu sa ključalom vodom, smanjiti temperaturu i kuvati uz mešanje na laganoj vatri dok voće potpuno ne omekša i masa se ne zgusne u teksturu džema.',
      'Od ove količine dobija se oko 20 kašika džema. Čuvati u staklenoj teglici i koristiti kao zdrav namaz za integralni hleb.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Savršeno slatki prirodni džem bez belog šećera, konzervansa i želatina! Suve šljive stimulišu varenje, dok smokve daju divnu teksturu.'
  },
  {
    id: 's18',
    title: 'Zdrav kolač od jagoda ili banana',
    category: 'slatkiši',
    subcategory: 'Domaći keksi, kolači i džemovi',
    prepTime: 50,
    calories: 165,
    protein: 4,
    carbs: 26,
    fat: 4,
    ingredients: [
      '200 g integralnog pšeničnog brašna',
      '100 g heljdinog brašna',
      '350 g pirea od jagoda ili banana (ispasirano voće)',
      '1 jaje (može i bez njega)',
      '2–3 kašike agava sirupa',
      '1 kašika čija semena',
      '1 kašika mlevenog lana',
      '1 kesica praška za pecivo',
      '1/2 kašičice sode bikarbone',
      'Oko 100 ml vode (po potrebi)',
      '10 svežih jagoda (ili 1 banana) za nadevanje odozgo',
      'Agava sirup za premaz'
    ],
    instructions: [
      'Rernu zagrejati na 180 °C.',
      'U velikoj posudi pomešati integralno i heljdino brašno, čija seme, mleveni lan, prašak za pecivo i sodu bikarbonu.',
      'U suve sastojke dodati pripremljeni voćni pire (od jagoda ili banana), jaje i agava sirup.',
      'Sve dobro mešati uz postepeno dodavanje vode (oko 100 ml) dok ne dobijete gušću, ujednačenu smesu za biskvit.',
      'Smesu izliti u kalup za pečenje obložen pek-papirom.',
      'Odgore dekorisati celim jagodama ili kolutovima banane.',
      'Peći u zagrejanoj rerni oko 40 minuta. Pečen, još topao kolač premazati sa malo agava sirupa radi sjaja i slatkoće.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Zahvaljujući heljdinom brašu i lanu, ovaj biskvit ima prelep rustični ukus i izuzetnu sočnost bez ijedne kapi dodatog ulja!'
  },
  {
    id: 's19',
    title: 'Pečena jabuka sa lešnicima',
    category: 'slatkiši',
    subcategory: 'Domaći keksi, kolači i džemovi',
    prepTime: 25,
    calories: 120,
    protein: 2,
    carbs: 18,
    fat: 5,
    ingredients: [
      '1 veća jabuka',
      '5 komada mlevenih badema ili lešnika'
    ],
    instructions: [
      'Jabuku temeljno oprati i celu (sa korom) staviti u rernu da se peče dok potpuno ne omekša i kožica blago ne ispuca.',
      'Pečenu, toplu jabuku izvaditi, prebaciti na tanjirić i posuti sa pet mlevenih badema ili lešnika.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1582294138191-c24ed65efb7a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Pečenjem jabuka oslobađa više pektina, rastvorljivog vlakna koje je izuzetno blagotvorno za digestivni trakt i regulisanje nivoa holesterola.'
  },
  {
    id: 's20',
    title: 'Domaći kompot sa cimetom',
    category: 'slatkiši',
    subcategory: 'Domaći keksi, kolači i džemovi',
    prepTime: 20,
    calories: 95,
    protein: 1,
    carbs: 22,
    fat: 0.2,
    ingredients: [
      'Sveže voće po izboru',
      'Ključala voda',
      '1 kašičica cimeta (bez dodavanja šećera)'
    ],
    instructions: [
      'Izabrano sezonsko voće dobro oprati, oljuštiti i iseći na kockice ili kriške.',
      'Spustiti voće u posudu sa ključalom vodom i kuvati na umerenoj vatri dok potpuno ne omekša.',
      'Kada je kompot skuvan, skinuti sa šporeta i u tečnost umešati jednu kašičicu cimeta. Služiti toplo ili hladno.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Cimet dokazano pomaže u regulisanju nivoa šećera u krvi jer imitira delovanje insulina, zbog čega je idealan začin za zdrave kompote!'
  },

  // ==========================================
  // DOMAĆE PITE I KNEDLE - 3 Recepta
  // ==========================================
  {
    id: 's21',
    title: 'Pita sa jabukama i bundevom (sočna varijanta sa agavom)',
    category: 'slatkiši',
    subcategory: 'Domaće pite i knedle',
    prepTime: 45,
    calories: 170,
    protein: 3,
    carbs: 32,
    fat: 3,
    ingredients: [
      '250 g heljdinih kora',
      'Izrendane jabuke i bundeva (količina po želji za bogat fil)',
      'Agava sirup',
      'Cimet po ukusu',
      'Malo mlake vode za prskanje'
    ],
    instructions: [
      'Jabuke i bundevu očistiti i izrendati na krupno rende, pa ih pomešati sa agava sirupom i cimetom po sopstvenom ukusu.',
      'Pleh obložiti papirom za pečenje.',
      'Slagati pitu tako što ćete na dno staviti dve heljdine kore, preko njih rasporediti deo voćnog nadeva, pa ponavljati postupak (dve kore – fil) do kraja.',
      'Na vrhu pitu zatvoriti sa dve prazne kore i ravnomerno ih poprskati sa malo mlake vode.',
      'Iseći pitu na kockice željene veličine pre pečenja.',
      'Peći u prethodno zagrejanoj rerni 10 minuta na 220 °C, a zatim smanjiti temperaturu na 180 °C i peći dok kore ne postanu hrskave i rumene.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1507226983735-a838615193b0?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Heljdine kore daju prelepu orašastu notu, dok bundeva pruža visoku sočnost, beta-karoten i obilje minerala bez dodavanja ulja!'
  },
  {
    id: 's22',
    title: 'Pita od heljdinih kora sa višnjama',
    category: 'slatkiši',
    subcategory: 'Domaće pite i knedle',
    prepTime: 45,
    calories: 165,
    protein: 3,
    carbs: 30,
    fat: 3,
    ingredients: [
      '250 g heljdinih kora',
      'Višnje (količina po želji)',
      'Agava sirup',
      'Cimet po ukusu',
      'Mlaka voda'
    ],
    instructions: [
      'Višnje detaljno očistiti od koštica, pomešati sa agava sirupom i dodati malo cimeta po ukusu.',
      'Slagati u pleh: dve kore na dno, sloj višanja sa sokom, pa ponavljati slojeve do vrha.',
      'Završiti sa dve prazne kore, poprskati ih mlakom vodom i iseći na kocke pre pečenja.',
      'Peći 10 minuta na 220 °C, pa dovršiti pečenje na 180 °C.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Kiselkaste višnje i blago gorkasta heljda se savršeno dopunjuju, dok agava sirup pruža blag glikemijski profil i sjajnu sočnost!'
  },
  {
    id: 's23',
    title: 'Knedle sa šljivama ili višnjama (Fitnes knedle)',
    category: 'slatkiši',
    subcategory: 'Domaće pite i knedle',
    prepTime: 40,
    calories: 165,
    protein: 4,
    carbs: 31,
    fat: 3,
    ingredients: [
      '500 g krompira',
      '50 g speltinog griza',
      '100 g speltinog brašna (ili integralnog pšeničnog)',
      '1 kašika maslinovog ulja',
      'Prstohvat soli',
      'Malo blago posoljene vode',
      'Sveže voće po izboru (šljive, višnje, kajsije ili maline)',
      'Agava sirup (ili šećer), cimet',
      'Integralne prezle, par kapi maslinovog ulja, agava (ili šećer), cimet (alternativa: mleveni badem, lešnik ili kokos)'
    ],
    instructions: [
      'Krompir oguliti i skuvati u blago posoljenoj vodi. Kada je kuvan, ocediti vodu i napraviti gladak pire.',
      'U topao pire dodati prstohvat soli, kašiku maslinovog ulja, griz i brašno, pa zamesiti kompaktno testo.',
      'Od testa otkidati komade i dlanovima praviti kuglice, pa svaku kuglicu rastanjiti na dlanu.',
      'In sredinu staviti voćku po izboru, malo agava sirupa i cimet. Rukama ponovo pažljivo oblikovati lopticu (knedlu).',
      'Knedle spuštati u ključalu, blago posoljenu vodu i kuvati dok same ne isplivaju na površinu.',
      'U međuvremenu, u plitkom tanjiru pomešati par kapi maslinovog ulja sa integralnim prezlama i agavom (ili pomešati mlevene bademe, lešnik i kokos sa cimetom).',
      'Kuvane knedle rešetkastom kašikom vaditi iz vode i odmah ih bogato uvaljati u pripremljenu smesu sa prezlama ili orašastim plodovima.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Tradicionalne knedle bez belog brašna i bez prženja u dubokom ulju! Speltino brašno i griz doprinose boljem varenju.'
  },

  // ==========================================
  // SIROVE (RAW) TORTE I KUGLICE - 7 Recepta
  // ==========================================
  {
    id: 's24',
    title: 'Sirova (Raw) torta od lešnika i čokolade (20 cm)',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 30,
    calories: 295,
    protein: 7,
    carbs: 24,
    fat: 21,
    ingredients: [
      '250 g pečenog i oljuštenog lešnika (za podlogu)',
      '10–15 urmi (bez koštica) (za podlogu)',
      '3–4 kašike kakao praha (za podlogu)',
      '300 g indijskog oraha, potopljenog u vodi 6–8 sati (za fil)',
      'Urme ili agava sirup po ukusu (za fil)',
      'Kakao u prahu (za fil)',
      'Malo vanile ili narendane pomorandžine kore za aromu (za fil)',
      'Malo domaćeg bademovog mleka za kremastiju teksturu (opciono)',
      'Kakao puter, kakao prah, urme bez kožice (ili agava sirup), voda po potrebi (za glazuru)'
    ],
    instructions: [
      'Podloga: U jak blender ili Nutribullet ubaciti pečene lešnike, urme i kakao prah. Samleti sve zajedno dok se ne dobije lepljiva, gusta pasta. Mali kalup za tortu (prečnika oko 20 cm) obložiti papirom za pečenje, pa utisnuti smesu na dno i ostaviti u zamrzivaču.',
      'Fil: Indijske orahe ocediti od vode, staviti u blender i miksati dok ne postanu potpuno glatki. Dodati urme ili agavu, kakao i aromu vanile/pomorandže. Dobijeni čokoladni krem izliti preko podloge i vratiti u zamrzivač.',
      'Glazura: Na pari otopiti kakao puter, umešati kakao prah i agavu ili urme. Glazurom preliti dobro ohlađenu tortu, ukrasiti koštunjavim plodovima ili voćem, pa čuvati u frižideru do služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Napredno',
    funFact: 'Potpuno sirova torta bez pečenja, mlečnih proizvoda i rafinisanog šećera! Bogata je zdravim mastima i antioksidansima.'
  },
  {
    id: 's25',
    title: 'Sirovi Cheesecake (Čizkejk)',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 30,
    calories: 220,
    protein: 10,
    carbs: 25,
    fat: 9,
    ingredients: [
      '250 g badema (za podlogu)',
      '15 urmi (prethodno potopljenih u toplu vodu) (za podlogu)',
      '1/2 pomorandže (sok) (za podlogu)',
      '450 g nemasnog sira (za beli krem)',
      'Stevija u prahu ili agava šećer po ukusu (za beli krem)',
      '300 g voća (miks bobičastog voća, maline, borovnice, kupine ili jagode) (za voćnu glazuru)',
      'Voda, agava sirup (za voćnu glazuru)',
      '1 kesica želatina (za voćnu glazuru)'
    ],
    instructions: [
      'Za podlogu u blenderu zajedno izblendirati bademe, natopljene i oceđene urme i sok od pola pomorandže. Masu utisnuti na dno kalupa za tortu.',
      'Za beli krem mikserom dobro umutiti nemasni sir sa stevijom ili agavom po ukusu, pa dobijeni krem ravnomerno premazati preko podloge.',
      'Za glazuru: 300 g izabranog voća kuvati na laganoj vatri sa malo vode i agava sirupa oko 10 minuta.',
      'Istovremeno, kesicu želatina ostaviti da nabubri u malo hladne vode 10 minuta, pa ga lagano zagrejati na tihoj vatri da se otopi (ne sme da provri).',
      'Otopljeni želatin uliti u voće koje ste skinuli sa vatre i ostaviti da se prohladi. Mlaku voćnu glazuru preliti preko belog krema od sira i tortu odložiti u frižider da se potpuno stegne.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Klasik među zdravim poslasticama! Bogat proteinima iz nemasnog sira i bezglutenskom podlogom od badema i urmi.'
  },
  {
    id: 's26',
    title: 'Kuglice od smokvi i meda',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 15,
    calories: 135,
    protein: 3,
    carbs: 24,
    fat: 4,
    ingredients: [
      '300 g suvih smokvi',
      '100 g oraha',
      '100 g susama',
      '1/2 pomorandže (sok)',
      '1 supena kašika meda ili agava sirupa',
      'Mleveni orasi ili bademi za valjanje'
    ],
    instructions: [
      'Suve smokve samleti u mašini ili blenderu i pomešati ih sa sveže isceđenim sokom od pola pomorandže.',
      'Susam kratko propeći na suvom tiganju, pa ga samleti.',
      'Posebno pomešati med (ili agavu) sa mlevenim susamom i dodati mlevene ili sitno seckane orahe.',
      'Na kraju obe mase (smokve i med sa susamom) dobro rukama spojiti u jednolično testo. Oblikovati male kuglice i svaku bogato uvaljati u mlevene orahe ili bademe.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Susam obiluje kalcijumom i gvožđem, dok suve smokve daju finu teksturu i obilje vlakana za idealno varenje.'
  },
  {
    id: 's27',
    title: 'Kuglice od koštunjavog i suvog voća sa vanilom',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 15,
    calories: 125,
    protein: 3,
    carbs: 19,
    fat: 5,
    ingredients: [
      '1 šolja sirovih badema',
      '1/3 šolje ovsenih pahuljica',
      '1/2 šolje urmi bez koštica',
      '3 kašike suvog grožđa',
      '1 kašika čistog ekstrakta vanile',
      '1/2 kašike mlevenog cimeta',
      'Prstohvat morske soli',
      'Opciono: Glazura od crne čokolade'
    ],
    instructions: [
      'U blender ili secko ubaciti sirove bademe i ravnomerno ih samleti.',
      'Zatim dodati ovsene pahuljice, urme, suvo grožđe, ekstrakt vanile, cimet i prstohvat morske soli.',
      'Sve zajedno blendirati dok smesa ne postane lepljiva i kompaktna.',
      'Od gotove smese dlanovima oblikovati kuglice. Poređati ih na tanjir i ostaviti u frižideru 30 minuta da se stegnu. Po želji preliti glazurom od čokolade.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ove kuglice imaju divnu aromu vanile i cimeta, predstavljaju sjajan energetski zalogaj pun vlakana i zdravih kiselina.'
  },
  {
    id: 's28',
    title: 'Fitness kuglice sa kokosom i malinama/kakaom',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 15,
    calories: 110,
    protein: 4,
    carbs: 12,
    fat: 6,
    ingredients: [
      '100 g niskomasnog Ella sira',
      '100 g kokosovog brašna',
      '50 g mlevenog badema',
      '3–4 kašike agava sirupa',
      '1–2 kašike hladne vode (po potrebi)',
      '50 g smrznutih malina/jagoda (za voćne) ili 2 kašike kakao praha (za čokoladne)',
      'Kokos, kakao, mleveni badem ili mlevene suve maline za valjanje'
    ],
    instructions: [
      'U posudu staviti Ella sir, dodati sitno mleveno kokosovo brašno, mleveni badem i agava sirup. Sve dobro kašikom promešati.',
      'Ako je smesa previše gusta i suva, dodati kašiku do dve hladne vode.',
      'Podeliti smesu na dva dela ako želite dve vrste: u jedan deo umešati kakao u prahu (za čokoladne kuglice), a u drugi deo dodati odmrznute i ispasirane maline ili jagode (za voćne kuglice).',
      'Sve dobro promešati, oblikovati kuglice i uvaljati ih po želji u kokos, kakao, bademe ili sušene maline. Držati u frižideru pre služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Odlična zdrava zamena za slatkiše uz užinu! Ella sir im pruža mekoću i dopunjuje udeo proteina.'
  },
  {
    id: 's29',
    title: 'Torta sa čokoladom i malinama (Bez brašna)',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 40,
    calories: 280,
    protein: 6,
    carbs: 22,
    fat: 19,
    ingredients: [
      '100 g crne čokolade (55–75% kakao delova) (za koru)',
      '4 jaja (za koru)',
      '400 g blanširanog badema (za fil 1)',
      '200 g indijskog oraha, prethodno potopljenog u vodi 8 sati (za fil 1)',
      '200 ml kokosovog ulja (za fil 1)',
      '150 ml limunovog soka (za fil 1)',
      '30 ml ekstrakta vanile (za fil 1)',
      '150 g stevije ili agava sirupa po ukusu (za fil 1)',
      '400 g svežih jagoda ili malina + 250 g odvojenog Fila 1 (za fil 2)',
      '150 g istopljenog kokosovog ulja, 150 g kakao praha (za glazuru)'
    ],
    instructions: [
      'Kora: Crnu čokoladu polako istopiti na pari. Istopljenoj čokoladi dodati 4 žumanca i dobro izmešati. Od 4 belanca mikserom umutiti čvrst sneg, pa ga špatulom lagano pomešati sa čokoladom. Izliti u kalup i ispeći u rerni. Ostaviti da se potpuno ohladi.',
      'Fil 1: U jak blender staviti oceđene indijske orahe i blanširani badem, pa ih dobro usitniti. Dodati limunov sok, steviju ili agavu, ekstrakt vanile i tečno kokosovo ulje. Blendirati dok ne dobijete glatki krem. Malo više od polovine premazati preko kore, a ostatak sačuvati.',
      'Fil 2: U sačuvani deo Fila 1 (250 g) dodati 400 g malina ili jagoda, pa sve zajedno još jednom izblendirati u fini voćno-roze krem. Ovaj fil naneti kao sledeći sloj na tortu. Odložiti u frižider na 2 sata.',
      'Glazura: Dobro pomešati otopljeno kokosovo ulje i kakao prah, pa mutiti žicom dok se ne dobije gladak sos. Preliti preko torte i vratiti u frižider do posluživanja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Napredno',
    funFact: 'Ekskluzivna torta bez grama pšeničnog brašna! Sočna čokoladna kora sa jajima i krema od badema i voća savršeno se tope u ustima.'
  },
  {
    id: 's30',
    title: 'Domaća čokolada za najmlađe',
    category: 'slatkiši',
    subcategory: 'Sirove torte i kuglice',
    prepTime: 15,
    calories: 180,
    protein: 3,
    carbs: 20,
    fat: 11,
    ingredients: [
      '250 g bele čokolade',
      '250 g čokolade sa stevijom',
      'Zaleđeno ili sveže voće po izboru (borovnice, maline, kupine)',
      'Orašasti plodovi po želji (badem, orah, pistaći)'
    ],
    instructions: [
      'Pleh, tepsiju ili silikonske kalupe zanimljivih oblika (u obliku jaja, zeca i sl.) pažljivo obložiti papirom za pečenje.',
      'Izlomljenu belu čokoladu i čokoladu sa stevijom odvojeno ili zajedno istopiti na pari.',
      'Istopljenu čokoladu ravnomerno izliti u pripremljene kalupe.',
      'Dok je čokolada još tečna, odozgo dekorativno utisnuti bobičasto voće i orašaste plodove po želji.',
      'Kalupe odložiti u frižider dok se čokolada potpuno ne stvrdne. Nakon toga pažljivo odlepiti papir za pečenje i servirati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4d42b52125bf?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ukusna domaća čokolada u kojoj deca mogu aktivno učestvovati birajući svoje omiljeno voće i zdrave orašaste plodove!'
  },

  // ==========================================
  // POSEBAN DODATAK: BEZ GLUTENA I LAKTOZE - 2 Recepta
  // ==========================================
  {
    id: 's31',
    title: 'Lazanje sa integralnom bezglutenskom ili heljdinom pastom',
    category: 'slatkiši',
    subcategory: 'Bez glutena i laktoze',
    prepTime: 40,
    calories: 390,
    protein: 22,
    carbs: 45,
    fat: 12,
    ingredients: [
      '100 g bezglutenskih ili heljdinih makarona',
      '100 g mlevenog nemasnog junećeg mesa',
      '1/2 glavice crnog luka',
      '1 rendana šargarepa',
      '1 kašičica suvog biljnog začina',
      'Voda za dinstanje',
      'Bezglutenski sos po receptu (bešamel alternativa)'
    ],
    instructions: [
      'Bezglutenske ili heljdine makarone obariti u ključaloj vodi prema uputstvu sa pakovanja, pa ih dobro procediti.',
      'Crni luk sitno naseckati i izdinstati na vodi, dodati mlevenu junetinu i rendanu šargarepu, pa sve dinstati dok meso ne bude kuvano.',
      'Pred kraj u meso dodati kašičicu suvog biljnog začina.',
      'U vatrostalnu činiju ređati: red barenih makarona, red dinstanog mesa, pa red pripremljenog bezglutenskog sosa (kao zamena za bešamel).',
      'Ponavljati postupak do kraja, pa na samom vrhu preliti preostalim bezglutenskim sosom.',
      'Zapeći u prethodno zagrejanoj rerni na 200 °C oko 20–30 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Revolucionarna verzija omiljenog jela potpuno prilagođena osobama osetljivim na gluten i mlečne proteine, izuzetnog ukusa!'
  },
  {
    id: 's32',
    title: 'Domaći bezglutenski sos (Bešamel bez laktoze i glutena)',
    category: 'slatkiši',
    subcategory: 'Bez glutena i laktoze',
    prepTime: 15,
    calories: 90,
    protein: 1.5,
    carbs: 10,
    fat: 4.5,
    ingredients: [
      '1 supena kašika GHI (prečišćenog) putera ili kvalitetnog maslinovog ulja',
      '2 supene kašike bezglutenskog brašna (pirinčano brašno, kukuruzno brašno ili brašno od amaranta)',
      '1 čaša vode ili čistog bademovog mleka',
      'Malo soli',
      'Muskatni oraščić na vrh noža',
      'Dozvoljeni začini'
    ],
    instructions: [
      'U šerpici na laganoj vatri zagrejati GHI puter ili maslinovo ulje.',
      'Dodati dve kašike izabranog bezglutenskog brašna i neprekidno mešati varjačom minut do dva na tihoj vatri da brašno blago zamiriše (ali da ne promeni boju).',
      'Pomeriti šerpicu sa ringle i, uz stalno i brzo mešanje žicom, postepeno dolivati bademovo mleko ili vodu kako se ne bi stvorile grudvice.',
      'Kada smesa postane potpuno glatka, vratiti šerpicu na laganu vatru. Posoliti, dodati malo muskatnog oraščića i druge začine po želji.',
      'Kuvati sos na pojačanoj vatri uz neprestano mešanje žicom dok se ne zgusne u fin krem, pazeći da sos ne proključa. Odmah koristiti za prelivanje jela.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'GHI (prečišćeni) puter ne sadrži laktozu ni kazein jer se oni uklanjaju tokom topljenja, dajući sosu prepoznatljiv bogat ukus!'
  }
];
