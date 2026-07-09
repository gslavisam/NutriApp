import { Recipe } from '../types';

export const SANDWICH_RECIPES: Recipe[] = [
  {
    id: 'sandwich_1',
    title: 'Integralni sendvič (Hladna varijanta)',
    category: 'sendviči',
    prepTime: 10,
    calories: 180,
    protein: 12,
    carbs: 24,
    fat: 4,
    ingredients: [
      '1 kriška domaćeg integralnog hleba (ili hleba po recepturi)',
      'Proteinski dodatak po izboru: pileća prsa, ćureća prsa, goveđa pršuta, tunjevina ili nemasni sir (50 g za žene, 70 g za muškarce)',
      'Rendani ili narezani paradajz (pomešan sa sokom od paradajza, svežim peršunom, bosiljkom i mirođijom)',
      'Sitno seckani paradajz ili čeri paradajz',
      'Bosiljak (ili druga sveža salata i biljni začin po želji)'
    ],
    instructions: [
      'Uzeti jednu krišku integralnog hleba (jedna kriška predstavlja jedan sendvič).',
      'Premazati je ili obložiti prethodno pripremljenim rendanim ili narezanim paradajom sa začinskim biljem.',
      'Preko paradajza složiti tanko isečene kolutove izabranog mesa, tunjevine ili sira.',
      'Sendvič završiti slojem sitno seckanog paradajza ili čeri paradajza, svežim bosiljkom ili nekom drugom salatom po izboru.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Korišćenje samo jedne kriške hleba (otvoreni sendvič) prepolovljuje unos ugljenih hidrata, dok preliv od rendanog paradajza daje neverovatnu sočnost bez potrebe za majonezom.'
  },
  {
    id: 'sandwich_2',
    title: 'Sendvič sa povrćem i sirom',
    category: 'sendviči',
    prepTime: 5,
    calories: 160,
    protein: 9,
    carbs: 22,
    fat: 4,
    ingredients: [
      '1 kriška integralnog hleba (ili hleba po recepturi)',
      '50 g nemasnog sira',
      '1 paradajz (sveže izrendan)',
      'Svež bosiljak',
      'Dodaci po želji: Zelena salata, čeri paradajz ili sveža paprika'
    ],
    instructions: [
      'Na krišku integralnog hleba ravnomerno namazati sveže izrendani paradajz i bogato posuti bosiljkom.',
      'Preko namaza rasporediti 50 g nemasnog sira.',
      'Po želji, sendvič obogatiti listovima zelene salate, polovinama čeri paradajza ili kolutovima sveže paprike.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Bosiljak u kombinaciji sa rendanim paradajzom i nemasnim sirom pruža autentičan mediteranski ukus i obezbeđuje moćne antioksidanse poput likopena.'
  },
  {
    id: 'sandwich_3',
    title: 'Integralni sendvič sa povrćem',
    category: 'sendviči',
    prepTime: 15,
    calories: 140,
    protein: 5,
    carbs: 26,
    fat: 2,
    ingredients: [
      '1 kriška integralnog hleba (ili hleba po recepturi)',
      '1 sveža paprika (za varijantu sa paprikom) ili 100 g drugog povrća po izboru (brokoli, tikvice, šampinjoni)',
      '1 paradajz (narezan na kolutove)',
      'Sveža salata za posluživanje (kupus, paradajz, rukola, zelena salata)',
      'Voda za dinstanje'
    ],
    instructions: [
      'Varijanta sa paprikom: Jednu celu papriku izgrilovati na suvom tiganju, uzdužno je preseći na dve polovine, pa jednu polovinu staviti na krišku hleba. Preko paprike poređati kolutove svežeg paradajza.',
      'Varijanta sa drugim povrćem: 100 g izabranog povrća (brokoli, tikvice ili šampinjoni) iseckati na kockice i kratko izdinstati na vodi u šerpicu dok ne omekša, pa rasporediti preko hleba.',
      'Posluživanje: Uz ovaj sendvič obavezno servirati obilnu svežu salatu po izboru (narendan kupus, paradajz, rukolu ili zelenu salatu).'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1521302200748-a22c67b353d8?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Dinstanje povrća na vodi čuva sve vitamine osetljive na visoku toplotu, čineći ovaj posni sendvič pravom vitaminskom bombom.'
  },
  {
    id: 'sandwich_4',
    title: 'Topli integralni sendvič (Zapečeni sendvič)',
    category: 'sendviči',
    prepTime: 15,
    calories: 190,
    protein: 13,
    carbs: 23,
    fat: 5,
    ingredients: [
      '1 kriška domaćeg integralnog hleba',
      'Proteinski dodatak po izboru: pileća prsa, ćureća prsa, goveđa pršuta, tunjevina ili nemasni sir (50 g za žene, 70 g za muškarce)',
      'Rendani ili narezani paradajz (sa dodatkom soka od paradajza, peršuna, bosiljka i mirođije)',
      'Sitno seckani paradajz ili čeri paradajz',
      'Bosiljak (ili drugi biljni začin i salata)'
    ],
    instructions: [
      'Na jednu krišku integralnog hleba naneti rendani ili narezani paradajz sa začinskim biljem.',
      'Složiti tanke kolutove izabranog mesa, tune ili sira.',
      'Odozgo rasporediti kockice paradajza ili čerija i posuti bosiljkom.',
      'Tako pripremljene sendviče poređati u tepsiju obloženu papirom za pečenje i zapeći u rerni zagrejanoj na 220 °C dok hleb ne postane hrskav, a nadev ne zamiriše.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Pečenje paradajza oslobađa znatno veću količinu likopena, izuzetno moćnog antioksidansa koji je lakše iskoristiv u toploj formi.'
  },
  {
    id: 'sandwich_5',
    title: 'Sendvič sa kiselim mlekom i maslinama',
    category: 'sendviči',
    prepTime: 10,
    calories: 210,
    protein: 7,
    carbs: 25,
    fat: 8,
    ingredients: [
      '2 kriške integralnog hleba',
      '50 g crnih ili zelenih maslina',
      '2 supene kašike kiselog mleka (ili 50 g President sira)',
      'Biljni začini po ukusu',
      'Zelena salata (za posluživanje)'
    ],
    instructions: [
      'Dve kriške integralnog hleba staviti u toster i lepo istostirati da postanu hrskave.',
      'Masline očistiti od koštica i sitno ih iseckati.',
      'U činijici dobro izmešati dve supene kašike kiselog mleka (ili 50 g President sira) sa seckanim maslinama i dodati biljne začine po ukusu.',
      'Dobijenim aromatičnim namazom bogato premazati tostirani hleb.',
      'Sendviče jesti tople uz prilog od sveže zelene salate.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Masline daju izuzetne zdrave mononezasićene masti (oleinsku kiselinu), koje podržavaju zdravlje srca i daju bogatu teksturu namazu.'
  }
];
