import { Recipe } from '../types';

export const SPREAD_RECIPES: Recipe[] = [
  {
    id: 'spread_1',
    title: 'Pašteta od graška',
    category: 'paštete-i-namazi',
    subcategory: 'Paštete i namazi od povrća i mahunarki',
    prepTime: 15,
    calories: 120,
    protein: 6,
    carbs: 18,
    fat: 3,
    ingredients: [
      '150 g graška',
      '1 manja sirova šargarepa',
      '1 kašičica maslinovog ulja',
      'Limunov sok',
      'Malo kalijumove soli',
      'Opciono: Biljni začini, malo senfa'
    ],
    instructions: [
      'Grašak skuvati u vodi, ocediti i staviti u blender, pa ga dobro izblendirati.',
      'U pasirani grašak dodati jednu manju sirovu šargarepu, malo kalijumove soli, kašičicu maslinovog ulja i sveže isceđen limunov sok.',
      'Sve zajedno još jednom dobro izblendirati dok se ne dobije glatka, kremasta tekstura.',
      'Po želji, u gotovu paštetu umešati biljne začine i malo senfa.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Grašak obiluje biljnim vlaknima i gvožđem, a ova lagana pašteta ima izuzetno nizak glikemijski indeks.'
  },
  {
    id: 'spread_2',
    title: 'Humus (Namaz od leblebija)',
    category: 'paštete-i-namazi',
    subcategory: 'Paštete i namazi od povrća i mahunarki',
    prepTime: 20,
    calories: 165,
    protein: 7,
    carbs: 20,
    fat: 7,
    ingredients: [
      '250 g leblebija',
      '1 supena kašika tahini namaza (po receptu)',
      '1 kašičica maslinovog ulja',
      'Limunov sok',
      'Vrlo malo sode bikarbone (za natapanje)',
      'Malo kalijumove soli',
      'Opciono: Svež seckani peršun'
    ],
    instructions: [
      'Leblebije preliti vodom, dodati sasvim malo sode bikarbone i ostaviti ih da se natapaju preko noći.',
      'Sutradan prosuti vodu, naliti svežu i kuvati leblebije do sat vremena, odnosno dok potpuno ne omekšaju.',
      'Skuvane leblebije ocediti i staviti u blender, pa ih dobro izblendirati.',
      'Potom dodati kašiku tahini namaza, malo kalijumove soli, kašičicu maslinovog ulja i limunov sok po ukusu.',
      'Sve još jednom zajedno izblendirati u glatki namaz.',
      'Po želji, pre služenja odgore posuti sitno seckanim svežim peršunom.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Leblebije su bogate proteinima, a prirodni tahini doprinosi finim, zdravim mastima i kalcijumu.'
  },
  {
    id: 'spread_3',
    title: 'Namaz od avokada',
    category: 'paštete-i-namazi',
    subcategory: 'Paštete i namazi od povrća i mahunarki',
    prepTime: 10,
    calories: 180,
    protein: 2,
    carbs: 9,
    fat: 16,
    ingredients: [
      '1 avokado',
      'Sok od 1/2 limuna ili limete',
      '1 supena kašika naseckanog svežeg bosiljka ili peršuna',
      '1 supena kašika susama',
      '1 supena kašika maslinovog ulja',
      'Kalijumova so'
    ],
    instructions: [
      'Avokado uzdužno raseći napola, ukloniti košticu, pa kašikom pažljivo izvaditi mesnati deo (pulpu).',
      'Pulpu staviti u činijicu, odmah preliti sokom od pola limuna ili limete (da ne promeni boju) i dobro viljuškom izgnječiti i izmešati.',
      'Inicijalnoj smesi dodati kašiku naseckanog bosiljka ili peršuna, kašiku susama, posoliti kalijumovom solju i na kraju uliti kašiku maslinovog ulja.',
      'Sve dobro sjediniti.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Sok od limuna sprečava oksidaciju avokada (tamnjenje), dok mononezasićene masti štite srce.'
  },
  {
    id: 'spread_4',
    title: 'Namaz od avokada sa sirom',
    category: 'paštete-i-namazi',
    subcategory: 'Paštete i namazi od povrća i mahunarki',
    prepTime: 10,
    calories: 195,
    protein: 8,
    carbs: 8,
    fat: 15,
    ingredients: [
      '1 avokado',
      '50 g nemasnog sira',
      'Sok od 1/2 limuna ili limete',
      '1 supena kašika naseckanog svežeg bosiljka ili peršuna',
      '1 supena kašika susama',
      '1 supena kašika maslinovog ulja',
      'Kalijumova so'
    ],
    instructions: [
      'Avokado raseći napola, odstraniti košticu i izvaditi mesnati deo.',
      'Dodati sok od pola limuna ili limete i 50 g nemasnog sira, pa sve zajedno viljuškom dobro izgnječiti i izmešati u homogenu kašu.',
      'Nakon toga dodati kašiku naseckanog bosiljka ili peršuna, kašiku susama, kalijumovu so po ukusu i kašiku maslinovog ulja.',
      'Sve još jednom dobro promešati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Dodavanjem nemasnog sira obogaćujemo namaz sa kalcijumom i dodatnim proteinima koji produžavaju sitost.'
  },
  {
    id: 'spread_5',
    title: 'Namaz od tikvica (Zeleni namaz)',
    category: 'paštete-i-namazi',
    subcategory: 'Paštete i namazi od povrća i mahunarki',
    prepTime: 15,
    calories: 85,
    protein: 3,
    carbs: 10,
    fat: 4,
    ingredients: [
      '2 tikvice',
      'Nekoliko listova kelja (ili drugog zelenog lisnatog povrća)'
    ],
    instructions: [
      'Tikvice oprati, narezati na kolutove i izgrilovati na suvom tiganju.',
      'Listove kelja (ili drugog zelenog povrća) kratko blanširati u ključaloj vodi.',
      'U blender staviti grilovane tikvice i pripremljene listove kelja, pa sve zajedno dobro izmiksati dok se ne dobije ujednačen, gladak namaz.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ovaj namaz ima izuzetno malo kalorija, a prelep zeleni kelj daje obilje hlorofila koji pomaže detoksikaciju.'
  },
  {
    id: 'spread_6',
    title: 'Namaz od nemasnog sira i crvene paprike',
    category: 'paštete-i-namazi',
    subcategory: 'Namazi od sira i orašastih plodova',
    prepTime: 10,
    calories: 130,
    protein: 12,
    carbs: 6,
    fat: 6,
    ingredients: [
      '250 g mladog nemasnog sira',
      '150 g sveže crvene paprike',
      '2 supene kašike mlevenog lana',
      '1 kafena kašičica maslinovog ulja',
      'Biljni začini po ukusu'
    ],
    instructions: [
      'Mladi nemasni sir izmrviti i staviti u blender.',
      'Svežu crvenu papriku očistiti od semenki, iseckati na manje komade i dodati siru.',
      'Ubaciti dve supene kašike mlevenog lana i jednu kafenu kašičicu maslinovog ulja.',
      'Sve zajedno blendirati dok se ne dobije ujednačena, kremasta masa.',
      'Na samom kraju dodati biljne začine po ukusu i još jednom lagano promešati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Sveža crvena paprika dodaje moćan nalet vitamina C, dok laneno seme pruža esencijalne omega-3 masne kiseline.'
  },
  {
    id: 'spread_7',
    title: 'Namaz sa cveklom ili šargarepom',
    category: 'paštete-i-namazi',
    subcategory: 'Namazi od sira i orašastih plodova',
    prepTime: 10,
    calories: 110,
    protein: 10,
    carbs: 8,
    fat: 4,
    ingredients: [
      '150 g Ella sira',
      '100 g rendane sveže cvekle (ili 100 g rendane šargarepe)',
      '1 supena kašika lanenog semena',
      'Biljni začini po želji'
    ],
    instructions: [
      'Ella sir prvo blago izgnječiti viljuškom, pa ga prebaciti u blender.',
      'Dodati 100 g sitno narendane sveže cvekle (ili šargarepe, ukoliko pravite varijantu sa šargarepom).',
      'Sve dobro izmiksati dok smesa ne postane vazdušasta, kremasta i ne dobije ujednačenu boju.',
      'Na kraju dodati kašiku lanenog semena i biljne začine po želji, pa promešati.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Sveža rendana cvekla boji namaz u predivnu pink boju i obezbeđuje nitrate koji pomažu regulaciju krvnog pritiska.'
  },
  {
    id: 'spread_8',
    title: 'Domaći kikiriki puter',
    category: 'paštete-i-namazi',
    subcategory: 'Namazi od sira i orašastih plodova',
    prepTime: 20,
    calories: 280,
    protein: 11,
    carbs: 8,
    fat: 24,
    ingredients: [
      '100 g sirovog, neslanog kikirikija',
      '1 supena kašika maslinovog ulja'
    ],
    instructions: [
      'Kikiriki rasporediti na pleh i ispeći u rerni, vodeći računa da ne zagori jer u suprotnom postaje gorak.',
      'Pečeni kikiriki ostaviti da se malo prohladi, pa ga sipati u blender.',
      'Dodati jednu supenu kašiku maslinovog ulja i miksati sve dok kikiriki potpuno ne pusti svoja ulja i ne pretvori se u gladak puter.',
      'Čuvati u čistoj staklenoj teglici u frižideru.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Ovaj kikiriki puter je bez šećera, soli i hidrogenizovanih biljnih masti koji se nalaze u kupovnim teglama.'
  },
  {
    id: 'spread_9',
    title: 'Tahini namaz (Susamov maslac)',
    category: 'paštete-i-namazi',
    subcategory: 'Namazi od sira i orašastih plodova',
    prepTime: 15,
    calories: 240,
    protein: 7,
    carbs: 5,
    fat: 22,
    ingredients: [
      'Susam (količina po želji)',
      '2 kašike maslinovog ulja',
      'Opciono za slatku varijantu: 1 kašika kakaoa, rogač, 10 komada badema ili lešnika'
    ],
    instructions: [
      'Susam sipati na suv tiganje i propeći ga na slaboj vatri uz stalno mešanje, potpuno bez dodatka ulja, dok ne zamiriše i ne dobije blago zlatnu boju.',
      'Propečeni susam staviti u mlin za kafu (ili jak blender), dodati dve kašike maslinovog ulja i mleti dok se ne pretvori u gustu, glatku pastu.',
      'Gotov namaz presuti u teglicu.',
      'Ukoliko želite slatku varijantu namaza, tokom mlevenja možete dodati kašiku kakaoa, rogača i 10 komada badema ili lešnika.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Susam je jedan od najboljih biljnih izvora kalcijuma, a tahini namaz je fantastičan dodatak za prelive ili doručak.'
  },
  {
    id: 'spread_10',
    title: 'Domaći senf sa karijem',
    category: 'paštete-i-namazi',
    subcategory: 'Domaći sosovi i umaci',
    prepTime: 10,
    calories: 75,
    protein: 3,
    carbs: 6,
    fat: 4,
    ingredients: [
      '100 g slačice (seme)',
      '1 kašičica karija',
      '70 ml jabukovog sirćeta',
      '2 kašike maslinovog ulja'
    ],
    instructions: [
      'Seme slačice fino samleti u mlinu za kafu dok se ne dobije prah.',
      'Samlevenu slačicu presuti u staklenu teglu, pa je preliti sa 70 ml jabukovog sirćeta.',
      'U smesu dodati jednu kašičicu karija i dve kašike maslinovog ulja.',
      'Sve sastojke kašikom temeljno promešati dok se ne dobije ujednačen sos.',
      'Teglu dobro zatvoriti i čuvati u frižideru.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1622484211148-716598e0404a?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Semenke slačice ubrzavaju metabolizam i imaju jaka antibakterijska svojstva, čineći ovaj senf savršenim lekom i začinom.'
  }
];
