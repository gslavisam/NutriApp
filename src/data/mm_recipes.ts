import { Recipe } from '../types';

export const MM_RECIPES_PART1: Recipe[] = [
  {
    id: 'mm_1',
    title: 'Integralni hleb',
    category: 'testa',
    prepTime: 45,
    calories: 210,
    protein: 8,
    carbs: 36,
    fat: 4,
    ingredients: [
      '300g integralnog pšeničnog brašna',
      '3dl vode',
      '3 kašike maslinovog ulja',
      '1 kesica praška za pecivo',
      'Soda bikarbona (na vrh noža)',
      'Prstohvat soli',
      'Laneno seme i ovsene pahuljice za posipanje'
    ],
    instructions: [
      'Izmešati sve sastojke viljuškom u činiji dok testo ne postane gusto (da viljuška stoji uspravno).',
      'Ostaviti pokriveno u frižideru da prenoći.',
      'Sutradan testo istresti na papir za pečenje u plehu, blago poravnati i posuti lanom i ovsenim pahuljicama.',
      'Peći u rerni na 180°C oko 40 minuta dok ne dobije lepu rumenost.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Integralno', 'Hleb', 'Bez aditiva']
  },
  {
    id: 'mm_2',
    title: 'Integralni sendvič sa šunkom ili tunjevinom',
    category: 'sendvici',
    prepTime: 10,
    calories: 280,
    protein: 22,
    carbs: 32,
    fat: 6,
    ingredients: [
      '1-2 kriške domaćeg integralnog hleba',
      '50g tanko isečene pileće/ćureće šunke (ili nemasnog sira / tunjevine)',
      'Sitno sečen paradajz ili čeri',
      'Zelena salata / rukola',
      'Sveži biljni začini (bosiljak, peršun)'
    ],
    instructions: [
      'Na krišku integralnog hleba složiti ćureću ili pileću šunku (ili tunjevinu/nemasni sir).',
      'Dodati sveže kolutove paradajza i listove zelene salate.',
      'Posuti svežim biljnim začinima i poslužiti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Sendvič', 'Brzi doručak', 'Proteinsko']
  },
  {
    id: 'mm_3',
    title: 'Domaća pileća pašteta',
    category: 'namazi',
    prepTime: 25,
    calories: 190,
    protein: 24,
    carbs: 5,
    fat: 8,
    ingredients: [
      '150g pilećeg belog mesa',
      '1 sirova ili barena šargarepa',
      '1 kašičica maslinovog ulja',
      'Malo limunovog soka',
      'Prstohvat kalijumove/himalajske soli i bibera'
    ],
    instructions: [
      'Skuvati pileće belo meso u posoljenoj vodi.',
      'U blender staviti skuvano meso, narendanu šargarepu, maslinovo ulje i malo buljona ili limunovog soka.',
      'Izmiksati sve u finu, kremastu paštetu i ohladiti pre služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Namaz', 'Piletina', 'Domaće']
  },
  {
    id: 'mm_4',
    title: 'Namaz od nemasnog sira i semenki',
    category: 'namazi',
    prepTime: 10,
    calories: 220,
    protein: 20,
    carbs: 8,
    fat: 12,
    ingredients: [
      '150g nemasnog sira (Ella / Prezident)',
      '30g mlevenih semenki (lan, susam)',
      'Svež seckani peršun i biljni začini',
      'Opciono: Sitno seckana crvena paprika'
    ],
    instructions: [
      'Izmrviti nemasni sir viljuškom u činijici.',
      'Umešati samlevene semenke lana i susama.',
      'Dodati seckani peršun i papriku, dobro promesati i mazati na dvopek ili integralni hleb.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Namaz', 'Proteini', 'Sir']
  },
  {
    id: 'mm_5',
    title: 'Domaći Humus sa Tahinijem',
    category: 'namazi',
    prepTime: 35,
    calories: 210,
    protein: 9,
    carbs: 24,
    fat: 9,
    ingredients: [
      '150g skuvanih leblebija',
      '1 kašika domaće tahini paste (proprženi susam + maslinovo ulje)',
      '1 kašičica maslinovog ulja',
      'Limunov sok',
      'Kalijumova so i seckani peršun'
    ],
    instructions: [
      'Leblebije potopiti uveče u vodu sa prstohvatom sode bikarbone.',
      'Sutradan ih skuvati (oko 45-60 min) dok ne omekšaju.',
      'Za tahini: propržiti susam na tiganju bez ulja, pa izblendirati u mlinu sa 2 kašike maslinovog ulja.',
      'U blender staviti kuvane leblebije, tahini, maslinovo ulje, limun, so i peršun i blendirati do kremaste strukture.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Humus', 'Leblebije', 'Posno']
  },
  {
    id: 'mm_6',
    title: 'Burek od heljdinih kora sa junećim mesom',
    category: 'testa',
    prepTime: 40,
    calories: 380,
    protein: 28,
    carbs: 38,
    fat: 12,
    ingredients: [
      '250g heljdinih kora za pitu',
      '300g mlevenog junećeg mesa',
      '1 glavica crnog luka',
      'Kalijumova so, biber i biljni začini',
      'Mlaka kiselak/voda za prskanje'
    ],
    instructions: [
      'Izdinstati seckani luk na malo vode sa junećim mlevenim mesom oko 15 minuta.',
      'U podmazan ili pek-papirom obložen pleh staviti 2 heljdine kore, posuti filom od mesa i ponavljati postupak.',
      'Završiti sa 2 kore na vrhu, poprskati mlakom vodom, iseći na kockice.',
      'Peći 10 minuta na 220°C, a zatim smanjiti na 180°C i peći još 20-25 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1628191010210-a59de33e5941?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Heljda', 'Burek', 'Junetina']
  },
  {
    id: 'mm_7',
    title: 'Fit burek od heljdinih kora sa sirom',
    category: 'testa',
    prepTime: 35,
    calories: 320,
    protein: 24,
    carbs: 36,
    fat: 9,
    ingredients: [
      '250g heljdinih kora',
      '250g nemasnog sira (Ella)',
      '2 celih jaja',
      'Kalijumova so',
      'Voda za prskanje kora'
    ],
    instructions: [
      'Pomešati nemasni sir sa umućenim jajima i malo soli.',
      'Ređati u tepsiju po 2 heljdine kore, pa namazati filom od sira, sve do utroška materijala.',
      'Završiti sa 2 kore na vrhu, poprskati vodom, iseći na kocke.',
      'Peći na 220°C oko 10 minuta, smanjiti na 180°C i peći još 20 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Burek', 'Sir', 'Heljda']
  },
  {
    id: 'mm_8',
    title: 'Protein mafini sa povrćem',
    category: 'testa',
    prepTime: 30,
    calories: 210,
    protein: 11,
    carbs: 24,
    fat: 7,
    ingredients: [
      '1 jaje',
      '80ml jogurta',
      '½ šolje integralnog pšeničnog brašna',
      '½ kesice praška za pecivo',
      '1 kašičica samlevenog lana',
      '1 kašičica maslinovog ulja',
      '100g seckane paprike, spanaća, praziluka i paradajza',
      'Prstohvat soli'
    ],
    instructions: [
      'Umutiti jaje sa jogurtom i maslinovim uljem.',
      'Umešati integralno brašno, prašak za pecivo, lan i so.',
      'U smesu dodati sitno seckano povrće (paprika, spanać, praziluk, paradajz).',
      'Sipati u kalupe za mafine i peći na 180°C oko 20 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Mafini', 'Povrće', 'Doručak']
  },
  {
    id: 'mm_9',
    title: 'Mafini sa nemasnim sirom',
    category: 'testa',
    prepTime: 25,
    calories: 220,
    protein: 14,
    carbs: 22,
    fat: 8,
    ingredients: [
      '100g nemasnog sira',
      '1 jaje',
      '2 kašike jogurta',
      '3 kašike integralnog pšeničnog brašna',
      '½ kesice praška za pecivo',
      'Susam za posipanje',
      'Prstohvat kalijumove soli'
    ],
    instructions: [
      'Umutiti jaje, nemasni sir i jogurt.',
      'Umešati integralno brašno sa praškom za pecivo i prstohvatom soli.',
      'Sipati u kalupe za mafine, posuti susamom.',
      'Peći 15-20 minuta u prethodno zagrejanoj rerni na 190°C.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Mafini', 'Sir', 'Integralno']
  },
  {
    id: 'mm_10',
    title: 'Pita sa spanaćem, blitvom ili brokolijem',
    category: 'testa',
    prepTime: 45,
    calories: 260,
    protein: 14,
    carbs: 28,
    fat: 10,
    ingredients: [
      '1 jaje',
      '½ čaše jogurta',
      '70g nemasnog sira',
      '2 kašike maslinovog ulja',
      '100g barenog spanaća / blitve / brokolija',
      '1 manja šolja integralnog brašna',
      '½ praška za pecivo, so i susam'
    ],
    instructions: [
      'Umutiti jaje, jogurt, nemasni sir i maslinovo ulje.',
      'Dodati sitno iseckan bareni spanać (ili blitvu/brokoli).',
      'Umešati integralno brašno sa praškom za pecivo i solju.',
      'Izliti u manji pleh sa pek-papirom, posuti susamom i peći na 180°C oko 40 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Pita', 'Spanać', 'Zdravo']
  },
  {
    id: 'mm_11',
    title: 'Heljdina proja sa sirom',
    category: 'testa',
    prepTime: 40,
    calories: 270,
    protein: 15,
    carbs: 32,
    fat: 9,
    ingredients: [
      '2 jaja',
      '1 šolja heljdinog brašna',
      '1 šolja raženog brašna',
      '1 šolja kukuruzne palente',
      '1 šolja kisele vode',
      '1 kesica praška za pecivo',
      '300g nemasnog sira (Ella)'
    ],
    instructions: [
      'Umutiti jaja, dodati kiselu vodu i izmrvljeni sir.',
      'Umešati heljdino brašno, raženo brašno, palentu i prašak za pecivo.',
      'Dobro sjediniti, izliti u pleh za pečenje.',
      'Peći na 200°C oko 30-35 minuta dok proja ne dobije zlatnu koricu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Proja', 'Heljda', 'Sir']
  },
  {
    id: 'mm_12',
    title: 'Domaća palenta sa solju',
    category: 'kaše',
    prepTime: 15,
    calories: 180,
    protein: 4,
    carbs: 38,
    fat: 2,
    ingredients: [
      '1 šolja kukuruzne palente / brašna',
      '3 šolje vode',
      '½ kašičice himalajske ili kalijumove soli'
    ],
    instructions: [
      'U proključalu vodu sa solju postepeno dodavati kukuruzno brašno uz neprekidno mešanje žicom.',
      'Kuvati na umerenoj vatri dok se ne zgusne (oko 5-10 minuta).',
      'Poslužiti toplo uz nemasni sir ili jogurt.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Palenta', 'Kukuruz', 'Topli doručak']
  },
  {
    id: 'mm_13',
    title: 'Zapečeni brusketi sa sirom i jajima',
    category: 'testa',
    prepTime: 20,
    calories: 310,
    protein: 24,
    carbs: 30,
    fat: 10,
    ingredients: [
      '3 kriške integralnog hleba (debljine 1cm)',
      '1 celo jaje + 2 belanca',
      '100g nemasnog sira',
      '1 kašičica maslinovog ulja',
      'Prstohvat soli i biljni začini'
    ],
    instructions: [
      'Umutiti jaje, belanca, nemasni sir, maslinovo ulje i so.',
      'Kriške hleba poređati na pleh obložen pek-papirom i bogato ih namazati smesom.',
      'Peći u rerni zagrejanoj na 180°C oko 15-20 minuta dok jaja ne porumene.',
      'Poslužiti uz svežu zelenu salatu ili čeri paradajz.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Brusketi', 'Jaja', 'Sir']
  },
  {
    id: 'mm_14',
    title: 'Fit palačinke sa domaćom nutelom od lešnika',
    category: 'slatkiši',
    prepTime: 30,
    calories: 340,
    protein: 10,
    carbs: 42,
    fat: 15,
    ingredients: [
      'Za palačinke: 1 šolja integralnog brašna, 1 šolja vode, ½ tsp sode bikarbone, prstohvat soli',
      'Za nutelu: 150g pečenih lešnika/badema, 2 kašike rogača ili sirovog kakaoa, 2-3 kašike agava sirupa'
    ],
    instructions: [
      'Za nutelu: Blendirati pečene lešnike, rogač/kakao i agava sirup u moćnom blenderu dok se ne dobije svilenkasta, kremasta struktura.',
      'Za palačinke: Pomešati integralno brašno, vodu, sodu bikarbonu i so.',
      'Peći palačinke na zagrejanom tiganju bez ulja.',
      'Namazati domaći fit lešnik krem i preklopiti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Palačinke', 'Slatkiš', 'Domaća nutela']
  },
  {
    id: 'mm_15',
    title: 'Kremasta kaša sa malinama i crnom čokoladom',
    category: 'kaše',
    prepTime: 10,
    calories: 270,
    protein: 9,
    carbs: 38,
    fat: 9,
    ingredients: [
      '250ml vode',
      '3 kašike ovsenih pahuljica',
      '1 kašika mlevenog lana',
      '2 kocke crne čokolade (min 70% kakaoa)',
      '1 kašika seckanih lešnika',
      '50g malina ili bobičastog voća'
    ],
    instructions: [
      'U 250ml proključale vode ubaciti ovsene pahuljice i mleveni lan.',
      'Kuvati uz mešanje 2-3 minuta dok se ne zgusne.',
      'Skloniti sa vatre, ubaciti crnu čokoladu da se rastopi, posuti lešnicima i malinama.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517686469429-8faf88b9f7cf?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Ovsena kaša', 'Maline', 'Čokolada']
  },
  {
    id: 'mm_16',
    title: 'Bogata voćna kaša sa semenkama i urmama',
    category: 'kaše',
    prepTime: 15,
    calories: 320,
    protein: 10,
    carbs: 48,
    fat: 11,
    ingredients: [
      '5 kašika ovsenih pahuljica',
      '100g bobičastog voća',
      '100ml vode',
      '1 kašika suncokreta, lana, oraha, susama i kokosa',
      '4 seckane urme'
    ],
    instructions: [
      'U šerpi krčkati ovsene pahuljice i bobičasto voće sa 100ml vode oko 5 minuta.',
      'U multipraktiku usitniti suncokret, lan, orahe, susam, kokos i urme.',
      'Sve sjediniti sa kašom, promešati i kratko prokuvati 1 minut.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Kaša', 'Superhrana', 'Semenke']
  },
  {
    id: 'mm_17',
    title: 'Čokoladni fit puding od avokada i banane',
    category: 'slatkiši',
    prepTime: 10,
    calories: 250,
    protein: 5,
    carbs: 35,
    fat: 11,
    ingredients: [
      '2 zrele banane',
      '1 zreo avokado',
      '2 kašike sirovog kakao praha',
      '1 kašika prirodnog meda'
    ],
    instructions: [
      'Staviti sve sastojke u blender ili multipraktik.',
      'Blendirati oko 1-2 minuta dok ne dobijete baršunast, sjajan čokoladni puding.',
      'Ohladiti u frižideru 15 minuta pre posluživanja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Puding', 'Avokado', 'Poslastica']
  },
  {
    id: 'mm_18',
    title: 'Proteinski voćni smoothie sa jogurtom',
    category: 'sokovi',
    prepTime: 5,
    calories: 230,
    protein: 16,
    carbs: 28,
    fat: 5,
    ingredients: [
      '500ml nemasnog jogurta',
      '200g mešanog bobičastog voća (maline, borovnice, višnje, jagode)'
    ],
    instructions: [
      'Sipati jogurt u blender.',
      'Dodati sveže ili smrznuto bobičasto voće.',
      'Blendirati 30 sekundi dok smesa ne postane homogena i roze boje.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Smoothie', 'Jogurt', 'Osveženje']
  },
  {
    id: 'mm_19',
    title: 'Zeleni detoks smoothie sa spanaćem i ananasom',
    category: 'sokovi',
    prepTime: 5,
    calories: 140,
    protein: 3,
    carbs: 32,
    fat: 1,
    ingredients: [
      '100g svežeg spanaća',
      '1 zelena jabuka',
      '100g svežeg ananasa'
    ],
    instructions: [
      'Oprati spanać, iseći jabuku i ananas.',
      'Iscediti sastojke u sokovniku ili izblendirati u nutribulletu uz dodatak malo vode.',
      'Popiti sveže pripremljeno.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Zeleni sok', 'Detoks', 'Vitamini']
  },
  {
    id: 'mm_20',
    title: 'Smoothie od šargarepe, jabuke i ananasa',
    category: 'sokovi',
    prepTime: 5,
    calories: 160,
    protein: 2,
    carbs: 38,
    fat: 1,
    ingredients: [
      '2 šargarepe',
      '2 jabuke',
      '200g ananasa'
    ],
    instructions: [
      'Očistiti šargarepu i jabuke, iseći ananas.',
      'Proterati sve kroz sokovnik i popiti odmah.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Šargarepa', 'Sok', 'Imunitet']
  },
  {
    id: 'mm_21',
    title: 'Smoothie od nara, jabuke i pomorandže',
    category: 'sokovi',
    prepTime: 10,
    calories: 170,
    protein: 2,
    carbs: 40,
    fat: 1,
    ingredients: [
      '1 nar',
      '2 jabuke',
      '1 pomorandža'
    ],
    instructions: [
      'Očistiti nar i iscediti sok od nara, jabuka i pomorandže u sokovniku.',
      'Poslužiti ohlađeno sa ledom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Nar', 'Sok', 'Antioksidans']
  },
  {
    id: 'mm_22',
    title: 'Čorba sa posnim mesom i povrćem',
    category: 'supe-i-čorbe',
    prepTime: 35,
    calories: 220,
    protein: 22,
    carbs: 18,
    fat: 5,
    ingredients: [
      '200g posnog piletina ili junetine na kockice',
      '1 šargarepa, celer, paškanat',
      '1 manji krompir',
      'Kalijumova so, biber, peršun'
    ],
    instructions: [
      'Meso i iseckano povrće naliti hladnom vodom.',
      'Kuvati na laganoj vatri dok meso i povrće ne omekšaju (oko 30 min).',
      'Začiniti kalijumovom solju i bogato posuti svežim peršunom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Čorba', 'Meso', 'Ručak']
  },
  {
    id: 'mm_23',
    title: 'Krem potaž od bundeve ili brokolija',
    category: 'supe-i-čorbe',
    prepTime: 30,
    calories: 160,
    protein: 4,
    carbs: 22,
    fat: 6,
    ingredients: [
      '1kg bundeve ili brokolija',
      '1 praziluk i šargarepa',
      'Paškanat i koren peršuna',
      '1 kašika maslinovog ulja',
      'Muskatni oraščić i so'
    ],
    instructions: [
      'Dinstati praziluk i šargarepu 2-3 minuta na malo vode.',
      'Dodati paškanat, koren peršuna i krupno isečenu bundevu/brokoli.',
      'Naliti vodom i skuvati dok povrće ne omekša.',
      'Izvaditi korenasto povrće i izblendirati bundevu/brokoli u glatki potaž uz dodatak maslinovog ulja i muskatnog oraščića.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Potaž', 'Bundeva', 'Krem supa']
  },
  {
    id: 'mm_24',
    title: 'Grilovani pileći ražnjići sa tikvicama i paprikom',
    category: 'jela-sa-mesom',
    prepTime: 25,
    calories: 310,
    protein: 38,
    carbs: 10,
    fat: 12,
    ingredients: [
      '250g pilećeg belog mesa',
      '1 crvena paprika',
      '1 manja tikvica',
      'Sveži biljni začini (origano, majčina dušica)',
      'Štapići za ražnjiće'
    ],
    instructions: [
      'Iseći piletinu, papriku i tikvice na jednake kockice.',
      'Naizmenično ređati meso i povrće na drvene štapiće za ražnjiće.',
      'Uvaljati u biljne začine i kalijumovu so.',
      'Grilovati na tiganju sa nelepivim dnom bez dodatka ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Ražnjići', 'Piletina', 'Gril']
  },
  {
    id: 'mm_25',
    title: 'Domaća juneća pljeskavica / ćevapi bez ulja',
    category: 'jela-sa-mesom',
    prepTime: 25,
    calories: 340,
    protein: 36,
    carbs: 8,
    fat: 18,
    ingredients: [
      '250g mlevenog junećeg mesa',
      '1 seckana glavica crnog luka',
      '1 belance',
      '2 kašike ovsenih pahuljica (potopljenih u 4 kašike vode)',
      'Začini i kalijumova so'
    ],
    instructions: [
      'Potopiti ovsene pahuljice u vruću vodu da nabubre.',
      'Pomešati juneće meso, crni luk, belance, nabubrele pahuljice i začine.',
      'Dobro umesiti smesu i oblikovati pljeskavice ili ćevape.',
      'Peći bez ulja na roštilju, u rerni na pek-papiru ili u suvom tiganju.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Pljeskavica', 'Junetina', 'Proteini']
  },
  {
    id: 'mm_26',
    title: 'Juneće ćufte u paradajz sosu',
    category: 'kuvana-jela',
    prepTime: 45,
    calories: 360,
    protein: 34,
    carbs: 18,
    fat: 16,
    ingredients: [
      '250g mlevene junetine',
      '1 glavica luka i 1 belance',
      '2 kašike ovsenih pahuljica u 4 kašike vode',
      '250g rendanog prirodnog paradajza',
      '100ml vode, so i origano'
    ],
    instructions: [
      'Zamesiti smesu za ćufte od junetine, luka, belanceta i potopljenih pahuljica.',
      'Oblikovati jednake kuglice (ćufte).',
      'U šerpi pomešati rendani paradajz, vodu i začine.',
      'Spustiti ćufte u sos i kuvati poklopljeno 30-45 minuta na tihoj vatri.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Ćufte', 'Paradajz sos', 'Kuvano jelo']
  },
  {
    id: 'mm_27',
    title: 'Fit pileće ćufte sa čia semenkama',
    category: 'jela-sa-mesom',
    prepTime: 35,
    calories: 290,
    protein: 36,
    carbs: 10,
    fat: 11,
    ingredients: [
      '300g usitnjenog pilećeg belog mesa',
      '1 rendana šargarepa',
      'Malo rendanog celera',
      '1 kašika čia semenki (potopljenih u 100ml vode)',
      'Kalijumova so i majčina dušica'
    ],
    instructions: [
      'Potopiti čia semenke u vodu na 10 minuta da naprave gel.',
      'Pomešati usitnjeno piletinu, rendanu šargarepu, celer i čia gel.',
      'Oblikovati male ćufte i poređati na pleh obložen pek-papirom.',
      'Peći 30 minuta na 200°C dok ne dobiju zlatnu boju.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Piletina', 'Ćufte', 'Čia']
  },
  {
    id: 'mm_28',
    title: 'Zapečeni đuveč sa piletinom',
    category: 'kuvana-jela',
    prepTime: 45,
    calories: 380,
    protein: 34,
    carbs: 38,
    fat: 10,
    ingredients: [
      '200g piletine',
      '1 luk, paprika, celer, tikvice, boranija',
      '200g rendanog paradajza',
      '1 šoljica polukuvanog integralnog pirinča',
      'Začini i malo maslinovog ulja'
    ],
    instructions: [
      'Dinstati luk, papriku, celer i piletinu na malo vode.',
      'Dodati rendani paradajz, seckane tikvice, boraniju i integralni pirinač.',
      'Začiniti, doliti vodu i prebaciti u rernu.',
      'Zapeći na 200°C oko 30 minuta dok pirinač i povrće ne omekšaju.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Đuveč', 'Piletina', 'Pirinač']
  },
  {
    id: 'mm_29',
    title: 'Sočni paprikaš sa posnim mesom',
    category: 'kuvana-jela',
    prepTime: 40,
    calories: 330,
    protein: 30,
    carbs: 26,
    fat: 11,
    ingredients: [
      '200g posnog mesa (piletina/junetina) na kockice',
      '1 crni luk, 1 rendana šargarepa, paprika, paradajz',
      '1 krompir (izrendan pred kraj za zgušnjavanje)',
      'Aleva paprika, so i peršun'
    ],
    instructions: [
      'Izdinstati luk, meso na kockice, šargarepu i papriku.',
      'Dodati rendani paradajz, alevu papriku i naliti vodom da se krčka.',
      'Pred kraj u kuvani paprikaš izrendati 1 krompir radi prirodne gustine.',
      'Zapeći kratko u rerni i poslužiti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Paprikaš', 'Meso', 'Domaće']
  },
  {
    id: 'mm_30',
    title: 'Musaka sa pečenim paprikama i junetinom',
    category: 'kuvana-jela',
    prepTime: 50,
    calories: 360,
    protein: 32,
    carbs: 22,
    fat: 16,
    ingredients: [
      '6 pečenih crvenih paprika',
      '250g mlevene junetine',
      '1 crni luk i celer',
      '1 jaje + 2 belanca',
      '200ml jogurta pomerašanog sa vodom',
      'Začini'
    ],
    instructions: [
      'Izdinstati crni luk, mleveno meso, celer i začine.',
      'U vatrostalnu posudu ređati: sloj pečenih paprika – sloj mesa – sloj pečenih paprika.',
      'Umutiti jaje, belanca i jogurt sa malo vode i preliti musaku.',
      'Peći na 200°C oko 30-35 minuta dok ne porumeni.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Musaka', 'Paprike', 'Junetina']
  },
  {
    id: 'mm_31',
    title: 'Bolonjeze sa integralnom testeninom',
    category: 'kuvana-jela',
    prepTime: 30,
    calories: 410,
    protein: 32,
    carbs: 48,
    fat: 11,
    ingredients: [
      '250g junećeg mlevenog mesa',
      '1 crni luk',
      '250g oljuštenog rendanog paradajza',
      '1 kašičica maslinovog ulja',
      '150-200g skuvane integralne testenine',
      'Origano, bosiljak, so'
    ],
    instructions: [
      'Dinstati luk i juneće mleveno meso dok ne porumeni.',
      'Dodati rendani paradajz, origano i bosiljak i krčkati 15 minuta.',
      'Na kraju umešati kašičicu maslinovog ulja i sjediniti sa skuvanom integralnom testeninom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3def6164299?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Bolonjeze', 'Testenina', 'Junetina']
  },
  {
    id: 'mm_32',
    title: 'Domaći teleći gulaš',
    category: 'kuvana-jela',
    prepTime: 50,
    calories: 340,
    protein: 35,
    carbs: 16,
    fat: 14,
    ingredients: [
      '250g posne teletine na kockice',
      '2 crna luka',
      '1 seckana paprika',
      '200g samlevenog paradajza',
      '1 kašika maslinovog ulja',
      'Aleva paprika, so i kim'
    ],
    instructions: [
      'Dinstati crni luk i teletinu na malo vode dok luk ne omekša.',
      'Dodati seckanu papriku, samleveni paradajz i alevu papriku.',
      'Kuvati poklopljeno na tihoj vatri dok teletina ne postane potpuno meka.',
      'Na samom kraju umešati kašiku maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Gulaš', 'Teletina', 'Kuvano jelo']
  },
  {
    id: 'mm_33',
    title: 'Leskovačka fit mućkalica sa mesom',
    category: 'kuvana-jela',
    prepTime: 40,
    calories: 320,
    protein: 32,
    carbs: 18,
    fat: 13,
    ingredients: [
      '200g posnog mesa na kockice',
      'Luk, celer, paškanat, šargarepa',
      'Crvena paprika, tikvica, paradajz',
      '1 kašika maslinovog ulja',
      'Tucana paprika i so'
    ],
    instructions: [
      'Dinstati luk, celer, paškanat, šargarepu i meso na kockice.',
      'Dodati iseckanu papriku, tikvicu i oljušteni paradajz.',
      'Krčkati dok se povrće ne raspekne u gusti sos.',
      'Začiniti tucanom paprikom i dodati maslinovo ulje.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Mućkalica', 'Meso', 'Povrće']
  },
  {
    id: 'mm_34',
    title: 'Domaći sataraš sa mesom i jajima',
    category: 'kuvana-jela',
    prepTime: 25,
    calories: 290,
    protein: 28,
    carbs: 16,
    fat: 12,
    ingredients: [
      '200g posnog piletina/teletine',
      '1 crni luk, 2 paprike, 2 paradajza',
      '1 jaje + 1 belance',
      'Kalijumova so i biber'
    ],
    instructions: [
      'Izdinstati luk, iseckano meso, papriku i paradajz na malo vode.',
      'Kada se povrće skuva i tečnost delimično ispari, preliti umućenim jajima.',
      'Promešati minut-dva dok se jaja ne stegnu i poslužiti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Sataraš', 'Meso', 'Jaja']
  },
  {
    id: 'mm_35',
    title: 'Slatki kupus sa teletinom',
    category: 'kuvana-jela',
    prepTime: 45,
    calories: 310,
    protein: 30,
    carbs: 22,
    fat: 11,
    ingredients: [
      '300g posne teletine',
      '1 manja glavica kupusa',
      '1 crni luk i 1 šargarepa',
      'Paradajz sok, aleva paprika, so'
    ],
    instructions: [
      'Dinstati luk, teletinu na kockice i šargarepu.',
      'Dodati iseckan kupus, alevu papriku i paradajz sok.',
      'Doliti malo vode, poklopiti i dinstati na umerenoj vatri dok kupus ne omekša.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Kupus', 'Teletina', 'Tradicionalno']
  },
  {
    id: 'mm_36',
    title: 'Domaći pasulj sa povrćem i pršutom',
    category: 'kuvana-jela',
    prepTime: 60,
    calories: 380,
    protein: 26,
    carbs: 52,
    fat: 8,
    ingredients: [
      '200g pasulja',
      '1 luk, beli luk, šargarepa, celer, paprika',
      '1 krompir (za prirodno zgušnjavanje)',
      'Opciono: 30g goveđe pršute za aromu',
      'Aleva paprika, so i lovorov list'
    ],
    instructions: [
      'Pasulj prokuvati u dve vode i prosuti ih.',
      'U trećoj vodi kuvati sa dinstanim lukom, belim lukom, šargarepom, celerom, paprikom i goveđom pršutom.',
      'Pred kraj dodati izrendan krompir i alevu papriku.',
      'Zapeći kratko u rerni pre služenja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Pasulj', 'Pršuta', 'Kuvano']
  },
  {
    id: 'mm_37',
    title: 'Punjene paprike ili tikvice sa junećim mesom',
    category: 'kuvana-jela',
    prepTime: 50,
    calories: 350,
    protein: 30,
    carbs: 32,
    fat: 11,
    ingredients: [
      '250g mlevene junetine',
      '4 paprike ili 2 veće tikvice',
      '1 luk, šargarepa, celer, 1 jaje',
      '1 šolja polukuvanog integralnog pirinča',
      'Kolutovi paradajza za zatvaranje'
    ],
    instructions: [
      'Izdinstati mleveno meso sa lukom, šargarepom, celerom, jajetom i integralnim pirinčem.',
      'Napuniti izdubljene paprike ili tikvice, zatvoriti kolutom paradajza.',
      'Poređati u posudu, naliti vodom i sosom od paradajza i zapeći u rerni na 200°C oko 45 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Punjene paprike', 'Tikvice', 'Junetina']
  },
  {
    id: 'mm_38',
    title: 'Fit sarma u svežem kupusu',
    category: 'kuvana-jela',
    prepTime: 60,
    calories: 330,
    protein: 28,
    carbs: 28,
    fat: 12,
    ingredients: [
      '250g junećeg mlevenog mesa',
      '1 glavica svežeg kupusa (obareni listovi)',
      '1 luk, šargarepa, celer',
      '½ šolje polukuvanog integralnog pirinča',
      '1 kašika maslinovog ulja'
    ],
    instructions: [
      'Obariti listove svežeg kupusa u slanoj vodi.',
      'Dinstati fil od mesa, luka, šargarepe, celera i pirinča.',
      'Motati sarme u listove kupusa, složiti u šerpu, preliti vodom i kašikom maslinovog ulja.',
      'Kuvati na tihoj vatri dok tečnost ne ispari i kupus ne postane mek.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Sarma', 'Sveži kupus', 'Junetina']
  },
  {
    id: 'mm_39',
    title: 'Pilav (rižoto) sa piletinom i povrćem',
    category: 'kuvana-jela',
    prepTime: 35,
    calories: 390,
    protein: 34,
    carbs: 45,
    fat: 8,
    ingredients: [
      '250g piletine',
      '1 šolja integralnog pirinča',
      '1 luk, paprika, celer, šargarepa, tikvica',
      'Povrtni bujon',
      '1 kašika maslinovog ulja, so'
    ],
    instructions: [
      'Dinstati luk, piletinu i povrće podlivajući povrtnim bujonm.',
      'Dodati integralni pirinač, maslinovo ulje, naliti vodom.',
      'Krčkati na tihoj vatri ili zapeći u rerni dok pirinač ne omekša.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Pilav', 'Rižoto', 'Piletina']
  },
  {
    id: 'mm_40',
    title: 'Integralna testenina sa piletinom i brokolijem',
    category: 'kuvana-jela',
    prepTime: 25,
    calories: 380,
    protein: 32,
    carbs: 42,
    fat: 9,
    ingredients: [
      '150g pilećeg belog mesa',
      '100g integralne testenine',
      '100g barenog brokolija i tikvice',
      '50g kukuruza šećerca',
      '1 kašika maslinovog ulja, šargarepa, celer'
    ],
    instructions: [
      'Dinstati luk, rendanu šargarepu, celer i belo meso na kockice.',
      'Skuvati integralnu testeninu i bareni brokoli.',
      'Pomešati testeninu sa piletinom, brokolijem, tikvicom i kukuruzom šećercem.',
      'Začiniti i preliti kašikom maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3def6164299?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Testenina', 'Brokoli', 'Piletina']
  },
  {
    id: 'mm_41',
    title: 'Kremasti pire od povrća i tikvica',
    category: 'kuvana-jela',
    prepTime: 20,
    calories: 140,
    protein: 4,
    carbs: 20,
    fat: 5,
    ingredients: [
      '2 tikvice',
      '1 šargarepa',
      '1 krompir ili karfiol',
      '1 kašika maslinovog ulja',
      'Kalijumova so i biljni začini'
    ],
    instructions: [
      'Prokuvati tikvice, šargarepu i krompir/karfiol u posoljenoj vodi.',
      'Ocediti tečnost, pa izblendirati povrće u baršunasti pire.',
      'Umešati maslinovo ulje i začine pre posluživanja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Pire', 'Tikvice', 'Prilog']
  },
  {
    id: 'mm_42',
    title: 'Proteinska obrok salata sa šunkom',
    category: 'salate',
    prepTime: 10,
    calories: 240,
    protein: 22,
    carbs: 10,
    fat: 12,
    ingredients: [
      '100g praške ili pileće šunke',
      'Zelena salata, 1 paradajz, 1 krastavac',
      '1 kašika maslinovog ulja',
      'Jabukovo sirće, kalijumova so'
    ],
    instructions: [
      'Iseckati zelenu salatu, paradajz i krastavac.',
      'Šunku iseći na kockice i pomešati sa povrćem.',
      'Preliti maslinovim uljem, jabukovim sirćetom i solju.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Salata', 'Šunka', 'Lagana večera']
  },
  {
    id: 'mm_43',
    title: 'Fit Cezar salata sa grilovanom piletinom',
    category: 'salate',
    prepTime: 15,
    calories: 280,
    protein: 30,
    carbs: 8,
    fat: 14,
    ingredients: [
      '100g grilovane piletine',
      'Zelena salata / rukola / iceberg',
      'Čeri paradajz',
      'Dresing: 2 kašike maslinovog ulja, limunov sok, 2 kašičice senfa'
    ],
    instructions: [
      'Izgrilovati piletinu na suvom tiganju i iseći na trakice.',
      'Pomešati iseckanu salatu i čeri paradajz sa piletinom.',
      'Umutiti dresing od maslinovog ulja, limuna i senfa i preliti preko salate.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Cezar salata', 'Piletina', 'Večera']
  },
  {
    id: 'mm_44',
    title: 'Salata sa kremastim dresingom od sira i lana',
    category: 'salate',
    prepTime: 10,
    calories: 230,
    protein: 18,
    carbs: 12,
    fat: 11,
    ingredients: [
      '1 rendana šargarepa, 1 krastavac, 1 paradajz',
      '150g nemasnog sira',
      '1 kašika maslinovog ulja',
      'Peršun, 1 kašika lana'
    ],
    instructions: [
      'Iseckati krastavac, paradajz i izrendati šargarepu.',
      'U blenderu umutiti dresing od nemasnog sira, maslinovo ulja, peršuna i lana.',
      'Preliti dresing preko svežeg povrća i lagano pomešati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Salata', 'Sir', 'Lan']
  },
  {
    id: 'mm_45',
    title: 'Salata sa jajima, cveklom i susamom',
    category: 'salate',
    prepTime: 15,
    calories: 260,
    protein: 20,
    carbs: 16,
    fat: 13,
    ingredients: [
      '1 celo jaje + 3 kuvana belanca',
      'Zelena salata / kupus, 1 krastavac, 1 šargarepa',
      '1 veća rendana cvekla',
      '1 kašika maslinovog ulja, limunov sok, lan, susam'
    ],
    instructions: [
      'Skuvati jaja i iseckati na kolutove.',
      'Pomešati zelenu salatu, krastavac, rendanu šargarepu i cveklu.',
      'Dodati jaja, preliti maslinovim uljem, limunovim sokom i posuti lanom i susamom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Cvekla', 'Jaja', 'Salata']
  },
  {
    id: 'mm_46',
    title: 'Zapečene pljeskavice od povrća i ovsenih pahuljica',
    category: 'vegetarijanska-jela',
    prepTime: 40,
    calories: 220,
    protein: 12,
    carbs: 30,
    fat: 6,
    ingredients: [
      '1 luk, šargarepa, celer, spanać',
      '1 jaje + 1 belance',
      '4 kašike ovsenih pahuljica potopljenih u 5 kašika vrele vode',
      'Kalijumova so i biljni začini'
    ],
    instructions: [
      'Izdinstati luk, šargarepu, celer i spanać na malo vode.',
      'Dodati razmućeno jaje, belance i potopljene ovsene pahuljice.',
      'Oblikovati pljeskavice i peći u rerni na 160°C oko 30-40 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Pljeskavice', 'Povrće', 'Ovsene']
  },
  {
    id: 'mm_47',
    title: 'Fit pljeskavice od piletine i tikvica',
    category: 'jela-sa-mesom',
    prepTime: 35,
    calories: 290,
    protein: 38,
    carbs: 8,
    fat: 11,
    ingredients: [
      '300g usitnjenog belog mesa',
      '1 rendana tikvica (oceđena od vode)',
      '1 dinstani luk i praziluk',
      '1 belance, začini i so'
    ],
    instructions: [
      'Izrendati tikvicu, posoliti i dobro oceđiti rukama.',
      'U blenderu usitniti piletinu, pomešati sa dinstanim lukom, tikvicom i belancetom.',
      'Oblikovati pljeskavice, staviti na pek-papir i peći 30 min na 200°C.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Piletina', 'Tikvice', 'Pljeskavica']
  },
  {
    id: 'mm_48',
    title: 'Obrok salata sa sirom, jajima i lešnicima',
    category: 'salate',
    prepTime: 12,
    calories: 320,
    protein: 22,
    carbs: 14,
    fat: 18,
    ingredients: [
      'Iceberg salata, paradajz, ½ krastavca, ½ paprike',
      '1 kuvano jaje + 2 belanca',
      '50g nemasnog sira',
      '50g kukuruza šećerca',
      '2-3 masline, 1 kašika maslinovog ulja, susam, 10 seckanih lešnika/badema'
    ],
    instructions: [
      'Pomešati seckani iceberg, paradajz, krastavac i papriku.',
      'Dodati kolutove jaja, nemasni sir, kukuruz i masline.',
      'Preliti maslinovim uljem, posuti susamom i seckanim pečenim lešnicima.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Obrok salata', 'Lešnici', 'Sir']
  },
  {
    id: 'mm_49',
    title: 'Pileća salata sa senfom i limunom',
    category: 'salate',
    prepTime: 10,
    calories: 220,
    protein: 28,
    carbs: 6,
    fat: 9,
    ingredients: [
      '100g barene ili grilovane piletine',
      'Zelena salata / rukola',
      '1 kašičica senfa, limunov sok',
      '1 kašičica susama, biljno začinsko bilje'
    ],
    instructions: [
      'Iseći piletinu na kockice.',
      'Pomešati sa zelenom salatom, preliti umućenim senfom i sokom od limuna.',
      'Posuti susamom i začinskim biljem.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Pileća salata', 'Senf', 'Lagano']
  },
  {
    id: 'mm_50',
    title: 'Bećarac sa teletinom i kinoom',
    category: 'kuvana-jela',
    prepTime: 35,
    calories: 340,
    protein: 32,
    carbs: 26,
    fat: 12,
    ingredients: [
      '250g teletine na kockice',
      '500g paradajza',
      '3 paprike',
      '1 glavica crnog luka',
      '2 kašike kinoe',
      '1 jaje',
      '1 kašika maslinovog ulja, kalijumova so, peršun'
    ],
    instructions: [
      'Paprike i paradajz peći 20 min u rerni, pa poklopiti 5 minuta.',
      'Luk i teletinu dinstati na malo vode sa začinima.',
      'Dodati iseckano pečeno povrće i kinou, pa krčkati 15 minuta.',
      'Dodati umućeno jaje, isključiti ringlu i mešati da se ujednači.',
      'Na kraju umešati kašiku maslinovog ulja i posuti svežim peršunom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    tags: ['MM Program', 'Bećarac', 'Teletina', 'Kinoa']
  },
  {
    id: 'mm_51',
    title: 'Pica brusketi sa paradajzom i šunkom',
    category: 'testa',
    prepTime: 20,
    calories: 290,
    protein: 20,
    carbs: 34,
    fat: 8,
    ingredients: [
      '3 kriške integralnog hleba (debljine do 1cm)',
      '100g mlevenog svežeg paradajza',
      '50g tanko isečene šunke',
      '30g nemasnog sira',
      'Sveža crvena paprika ili kukuruz šećerac',
      '1 maslina sitno iseckana',
      'Origano, bosiljak, ruzmarin i par kapi maslinovog ulja'
    ],
    instructions: [
      'Rernu zagrejati na 180–200°C. Hleb iseći na kriške i poređati na papir za pečenje.',
      'Premazati mlevenim paradajzom, složiti šunku, sir, papriku/kukuruz i seckanu maslinu.',
      'Peći 10–15 minuta dok ne postanu hskavi.',
      'Po izvlačenju posuti bosiljkom, origanom i nakapati par kapi maslinovog ulja.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Pica brusketi', 'Integralno', 'Užina']
  },
  {
    id: 'mm_52',
    title: 'Krompir paprikaš sa povrćem',
    category: 'kuvana-jela',
    prepTime: 35,
    calories: 240,
    protein: 6,
    carbs: 45,
    fat: 4,
    ingredients: [
      '200g krompira na krupnije kocke',
      '1 crni luk i 1 šargarepa',
      '1 paprika na štapiće',
      'Povrtni bujon',
      'Kalijumova so, aleva paprika, peršun'
    ],
    instructions: [
      'Sitno iseckati luk i šargarepu, dinstati sa malo vode.',
      'Dodati papriku na štapiće i dinstati dok ne omekša.',
      'Dodati krompir na krupnije kocke i dinstati par minuta.',
      'Naliti povrtnim bujonom, kuvati 10 min, začiniti, prebaciti u vatrostalnu posudu i zapeći u rerni na 200°C oko 20 min.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Krompir', 'Paprikaš', 'Posno']
  },
  {
    id: 'mm_53',
    title: 'Piletina ili ćuretina sa mešanim povrćem',
    category: 'jela-sa-mesom',
    prepTime: 25,
    calories: 310,
    protein: 36,
    carbs: 14,
    fat: 10,
    ingredients: [
      '200g pilećeg ili ćurećeg belog mesa na kockice',
      '1 crni luk na kockice',
      'Mešano povrće (tikvice, paprika, šargarepa, celer)',
      '100ml vode',
      'Kalijumova so i biljni začini'
    ],
    instructions: [
      'Luk dinstati u 100ml vode dok ne omekša.',
      'Dodati belo meso na kockice, dinstati par minuta.',
      'Dodati mešano povrće i biljne začine.',
      'Dinstati na umerenoj vatri dok meso i povrće ne omekšaju, pa poslužiti uz svežu salatu.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    tags: ['MM Program', 'Piletina', 'Ćuretina', 'Mešano povrće']
  }
];

function getMMRecipeFunFactAndImprovements(title: string, category: string, ingredients: string[]) {
  const titleLower = title.toLowerCase();

  let funFact = 'Ishrana po dijetetskim pravilima dr Mihajla Milinkovića usmerena je na alkalizaciju organizma i prirodnu regulaciju metabolizma.';
  let improvements = [
    'Dodajte prstohvat svežeg bosiljka ili majčine dušice za bogatiji aromatični profil bez kalorija.',
    'Semenke (lan, susam) blago propržite na suvom tiganju pre upotrebe za intenzivniji i orašastiji ukus.',
    'Nakon pripreme, nakapajte par kapi svežeg limuna kako bi se poboljšala apsorpcija gvožđa i minerala.'
  ];

  if (titleLower.includes('hleb') || titleLower.includes('proja') || titleLower.includes('pogača') || titleLower.includes('burek') || titleLower.includes('mafin') || titleLower.includes('pita') || titleLower.includes('palačink') || titleLower.includes('brusket') || titleLower.includes('palent')) {
    funFact = 'Priprema pečenih obroka bez kvasca sa praškom za pecivo i sodom sprečava nadutost i podržava zdravu crevnu floru.';
    improvements = [
      'U testo umešajte kašičicu psilijum ljuspica za još bolju elastičnost i dodatna rastvorljiva vlakna.',
      'Testo ostavite u frižideru preko noći da brašno potpuno nabubri i postane lakše za varenje.',
      'Posipanje mešavinom pečenog susama i krupne morske soli daje savršeno hrskavu koricu.'
    ];
  } else if (titleLower.includes('pašteta') || titleLower.includes('piletin') || titleLower.includes('ćufte') || titleLower.includes('ćevap') || titleLower.includes('pljeskavic') || titleLower.includes('ražnjić') || titleLower.includes('sarm') || titleLower.includes('punjen') || titleLower.includes('musak')) {
    funFact = 'Čisto nemasno meso u kombinaciji sa povrćem obezbeđuje pun spektar esencijalnih aminokiselina za mišiće bez opterećenja jetre.';
    improvements = [
      'Za izuzetnu sočnost bez dodavanja ulja, u smesu sa mesom umesite izrendanu i oceđenu tikvicu.',
      'Marinirajte meso sa limunovim sokom i ruzmarinom pola sata pre pripreme radi lakšeg varenja.',
      'Čia semenke nabubrele u vodi daju prirodnu kompaktnost bez upotrebe belog brašna ili hleba.'
    ];
  } else if (titleLower.includes('smoothie') || titleLower.includes('sok') || titleLower.includes('kaša') || titleLower.includes('puding') || titleLower.includes('nutela')) {
    funFact = 'Kombinacija bobičastog voća i celih vlakana stabilizuje nivo glukoze u krvi i osigurava dugotrajnu sitost.';
    improvements = [
      'Dodajte kašičicu sirovog kakao praha za bogat prirodni izvor magnezijuma i antioksidanasa.',
      'U napitak ili kašu ubacite prstohvat cejlonskog cimeta koji poboljšava osetljivost ćelija na insulin.',
      'Preko pospite iseckane pečene lešnike ili bademe za savršen hrskavi kontrast i zdrave masti.'
    ];
  } else if (titleLower.includes('salata') || titleLower.includes('cezar')) {
    funFact = 'Sveže lisnato povrće obiluje hlorofilom i folnom kiselinom koji alkalizuju organizam i ubrzavaju izbacivanje tečnosti.';
    improvements = [
      'Napravite kremasti dresing od nemasnog sira, limuna i peršuna umesto teških majoneza.',
      'Dodajte kašiku prepečenih suncokretovih semenki za dodatnu teksturu i bogatstvo vitamina E.',
      'Pre služenja salatu blago poprskajte sa par kapi jabukovog sirćeta radi poboljšanja probave.'
    ];
  } else if (titleLower.includes('potaž') || titleLower.includes('čorba') || titleLower.includes('supa') || titleLower.includes('gulaš') || titleLower.includes('paprikaš') || titleLower.includes('pasulj') || titleLower.includes('kupus') || titleLower.includes('đuveč') || titleLower.includes('bećarac') || titleLower.includes('sataraš') || titleLower.includes('mućkalica')) {
    funFact = 'Sporo krčkanje korenastog povrća oslobađa prirodne minerale i polisaharide koji umiruju sluzokožu želuca.';
    improvements = [
      'Za prirodno zgušnjavanje umesto zaprške koristite izblendiranu kuvanu šargarepu, celer ili tikvicu.',
      'Na samom kraju kuvanja ugasite vatru i umešajte kašičicu hladno ceđenog maslinovog ulja.',
      'Sveže seckani list peršuna i celera dodajte tek pri serviranju radi očuvanja toplatno osetljivog vitamina C.'
    ];
  }

  return { funFact, improvements };
}

export const MM_RECIPES_ENRICHED: Recipe[] = MM_RECIPES_PART1.map(recipe => {
  const { funFact, improvements } = getMMRecipeFunFactAndImprovements(recipe.title, recipe.category, recipe.ingredients);
  return {
    ...recipe,
    funFact: recipe.funFact || funFact,
    improvements: recipe.improvements && recipe.improvements.length > 0 ? recipe.improvements : improvements
  };
});

export { MM_RECIPES_ENRICHED as MM_RECIPES_PART1_ENRICHED };
