import { Recipe } from '../types';

export const FISH_RECIPES: Recipe[] = [
  {
    id: 'fish_1',
    title: 'Oslić sa povrćem',
    category: 'riba',
    subcategory: 'Bela riba',
    prepTime: 35,
    calories: 230,
    protein: 26,
    carbs: 15,
    fat: 2,
    ingredients: [
      '350 g oslića',
      '400 g svežeg povrća po želji (tikvice, paprika, karfiol, brokoli, 1 šargarepa i dr.)',
      'So',
      'Biljni začini',
      'Voda'
    ],
    instructions: [
      'Oslić malo posoliti i dodati biljne začine po ukusu.',
      'Sveže povrće očistiti i iseckati na kockice.',
      'U vatrostalnu posudu ređati red ribe, pa red pripremljenog povrća.',
      'Sve još jednom začiniti biljnim začinima, preliti vodom preko ribe i povrća, pa staviti u rernu da se peče oko 25 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Oslić je izuzetno lagana bela riba sa minimalnim procentom masti, idealna za sve koji prate redukcionu dijetu.'
  },
  {
    id: 'fish_2',
    title: 'Riblje pljeskavice sa spanaćem',
    category: 'riba',
    subcategory: 'Pljeskavice i salate',
    prepTime: 40,
    calories: 280,
    protein: 28,
    carbs: 16,
    fat: 6,
    ingredients: [
      '400 g bele ribe',
      'Spanać (količina po želji za prilog)',
      '1 glavica crnog luka (opciono)',
      '1 belance',
      '1–2 kašike ovsenih pahuljica (prelivenih sa 4 kašike vode)',
      'Kalijumova ili himalajska so',
      'Biljni začini (majčina dušica, mirođija, šafran, bosiljak, peršun)'
    ],
    instructions: [
      'Ovsene pahuljice preliti sa 4 kašike vode i ostaviti da omekšaju kako bi povezale masu.',
      'Belu ribu očistiti od kostiju i iseckati na sitne kockice.',
      'U posudu sa ribom dodati sitno seckan crni luk, belance, natopljene ovsene pahuljice, posoliti kalijumovom ili himalajskom solju i dodati biljne začine.',
      'Masu dobro sjediniti rukama i oblikovati pljeskavice.',
      'Peći na foliji za pečenje u rerni, na grilu ili na roštilju potpuno bez ulja.',
      'Za to vreme u blago posoljenoj vodi skuvati spanać, dobro ga iscediti i poslužiti kao prilog uz tople riblje pljeskavice.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Srednje',
    funFact: 'Ovsene pahuljice drže riblju masu kompaktnom bez glutena i bez potrebe za klasičnim hlebom ili brašnom.'
  },
  {
    id: 'fish_3',
    title: 'Brancin u marinadi od mirođije, peršuna i limuna',
    category: 'riba',
    subcategory: 'Bela riba',
    prepTime: 40,
    calories: 310,
    protein: 34,
    carbs: 4,
    fat: 11,
    ingredients: [
      'Brancin (količina po želji, oko 350 g)',
      '1 veza svežeg peršuna',
      '1 veza sveže mirođije',
      '1 limun (kora i sok)',
      'Kalijumova so'
    ],
    instructions: [
      'Svež peršun i mirođiju sitno iseckati.',
      'Limun dobro oprati, pa izrendati koru i iscediti malo soka.',
      'Pomešati seckano bilje, limunovu koru i sok sa kalijumovom solju.',
      'Brancina očistiti, oprati i plitko zaseći oštrim nožem na nekoliko mesta sa obe strane, a zatim ga bogato preliti i natrljati pripremljenom marinadom.',
      'Ribu poslagati u pleh i peći u rerni zagrejanoj na 200 °C oko 30 minuta.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    difficulty: 'Lako',
    funFact: 'Zasecanje ribe pre mariniranja omogućava da citrusne i biljne arome uđu duboko u riblje meso.'
  }
];
