import { WeekPlan, MealItem } from '../types';

function createMeal(title: string, description: string, ingredients: string[], calories: number = 300): MealItem {
  return {
    title,
    description,
    ingredients,
    calories,
    prepTime: '15 min'
  };
}

export const MM_WEEKS_1_8: WeekPlan[] = [
  // ==================== NEDELJA 1 (20.10.2024 - 26.10.2024) ====================
  {
    weekName: 'Nedelja 1',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 1, Dan 1)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 1. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("Omlet sa paprikom", "Omlet sa paprikom – 2 cela jajeta + 2 belanca + 50g paprike + sir 50g + 2 kriške int. hleba", ["2 cela jajeta", "2 belanca", "50g paprike", "sir 50g", "2 kriške int. hleba"]),
          uzina: createMeal("1 kruška", "1 kruška + 1 kisela jabuka + 1 kivi + 10 badema", ["1 kruška", "1 kisela jabuka", "1 kivi", "10 badema"]),
          rucak: createMeal("Pileći ražnjići 300g", "Pileći ražnjići 300g + salata + 1 kriška int. hleba", ["Pileći ražnjići 300g", "salata", "1 kriška int. hleba"]),
          vecera: createMeal("Tunjevina 100g", "Tunjevina 100g + salata", ["Tunjevina 100g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 1, Dan 2)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 1. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2-3 integralna sendviča", "2-3 integralna sendviča + jogurt 250ml", ["2-3 integralna sendviča", "jogurt 250ml"]),
          uzina: createMeal("2 pomorandže", "2 pomorandže + 10 badema", ["2 pomorandže", "10 badema"]),
          rucak: createMeal("Supa po rec. 200ml", "Supa po rec. 200ml + ćufte 300g + pire od karfiola 80g + salata + dresing + 1 kriška int. hleba", ["Supa po rec. 200ml", "ćufte 300g", "pire od karfiola 80g", "salata", "dresing", "1 kriška int. hleba"]),
          vecera: createMeal("Grilovani šampinjoni 250g", "Grilovani šampinjoni 250g + salata", ["Grilovani šampinjoni 250g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 1, Dan 3)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 1. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2-3 kriške int. hleba", "2-3 kriške int. hleba + pileća pašteta po rec. + kiselo mleko 180g + salata", ["2-3 kriške int. hleba", "pileća pašteta po rec.", "kiselo mleko 180g", "salata"]),
          uzina: createMeal("1 pomorandža", "1 pomorandža + 1 kisela jabuka", ["1 pomorandža", "1 kisela jabuka"]),
          rucak: createMeal("Supa po rec. 200ml", "Supa po rec. 200ml + ćufte 300g + pire od karfiola 80g + salata + dresing + 1 kriška int. hleba", ["Supa po rec. 200ml", "ćufte 300g", "pire od karfiola 80g", "salata", "dresing", "1 kriška int. hleba"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 1, Dan 4)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 1. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2-3 kriške int. hleba", "2-3 kriške int. hleba + namaz od nem. sira po rec. + 1 kuvano jaje + salata", ["2-3 kriške int. hleba", "namaz od nem. sira po rec.", "1 kuvano jaje", "salata"]),
          uzina: createMeal("3-4 mandarine", "3-4 mandarine + 10 badema ili lešnika", ["3-4 mandarine", "10 badema ili lešnika"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + barena blitva ili spanać 80g + salata + dresing + 1 kriška int. hleba", ["Pastrmka 250g", "barena blitva ili spanać 80g", "salata", "dresing", "1 kriška int. hleba"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 1, Dan 5)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 1. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("Mafini sa povrćem po rec. 2-3 komada", "Mafini sa povrćem po rec. 2-3 komada + jogurt 200ml", ["Mafini sa povrćem po rec. 2-3 komada", "jogurt 200ml"]),
          uzina: createMeal("3-4 kivija", "3-4 kivija + 10 badema ili lešnika", ["3-4 kivija", "10 badema ili lešnika"]),
          rucak: createMeal("Paprikaš sa mesom 350g", "Paprikaš sa mesom 350g + salata + dresing + 1 kriška int. hleba", ["Paprikaš sa mesom 350g", "salata", "dresing", "1 kriška int. hleba"]),
          vecera: createMeal("Pljeskavice od povrća 150g", "Pljeskavice od povrća 150g + salata", ["Pljeskavice od povrća 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 1, Dan 6)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 1. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + sir 50g + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "sir 50g", "salata"]),
          uzina: createMeal("1 kruška", "1 kruška + 2 mandarine", ["1 kruška", "2 mandarine"]),
          rucak: createMeal("Paprikaš sa mesom 350g", "Paprikaš sa mesom 350g + salata + dresing + 1 kriška int. hleba", ["Paprikaš sa mesom 350g", "salata", "dresing", "1 kriška int. hleba"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 1, Dan 7)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 1. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("Burek sa sirom ili mesom po rec. 200g", "Burek sa sirom ili mesom po rec. 200g + jogurt 200ml", ["Burek sa sirom ili mesom po rec. 200g", "jogurt 200ml"]),
          uzina: createMeal("1 kisela jabuka", "1 kisela jabuka + 2-3 kivija", ["1 kisela jabuka", "2-3 kivija"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + đuveč sa piletinom 300g + salata + dresing + 1 kriška int. hleba", ["Supa 200ml", "đuveč sa piletinom 300g", "salata", "dresing", "1 kriška int. hleba"]),
          vecera: createMeal("Pljeskavice od piletine 150g", "Pljeskavice od piletine 150g + salata", ["Pljeskavice od piletine 150g", "salata"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 2 (27.10.2024 - 02.11.2024) ====================
  {
    weekName: 'Nedelja 2',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 2, Dan 1)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 2. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("Kaša sa malinama po rec.", "Kaša sa malinama po rec.", ["Kaša sa malinama po rec."]),
          uzina: createMeal("Kiselo mleko 300g", "Kiselo mleko 300g + kašika samlevenog lana", ["Kiselo mleko 300g", "kašika samlevenog lana"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + đuveč sa piletinom 300g + salata + dresing", ["Supa 200ml", "đuveč sa piletinom 300g", "salata", "dresing"]),
          vecera: createMeal("Tunjevina 80g", "Tunjevina 80g + salata", ["Tunjevina 80g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 2, Dan 2)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 2. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + humus po rec. + sir 50g + salata", ["2 kriške int. hleba", "humus po rec.", "sir 50g", "salata"]),
          uzina: createMeal("1 kruška", "1 kruška + 2-3 mandarine + 10 badema", ["1 kruška", "2-3 mandarine", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + juneća pljeskavica 200g + grilovana paprika 80g + salata + dresing", ["Supa 200ml", "juneća pljeskavica 200g", "grilovana paprika 80g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 2, Dan 3)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 2. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2-3 integralna sendviča", "2-3 integralna sendviča + jogurt 200ml", ["2-3 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("1 kisela jabuka", "1 kisela jabuka + 1 kruška + 100g borovnica ili višanja (mogu smrznute)", ["1 kisela jabuka", "1 kruška", "100g borovnica ili višanja (mogu smrznute)"]),
          rucak: createMeal("Bolonjeze sos sa integralnom testeninom po rec. 300g", "Bolonjeze sos sa integralnom testeninom po rec. 300g + salata + dresing", ["Bolonjeze sos sa integralnom testeninom po rec. 300g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od povrća 150g", "Pljeskavice od povrća 150g + salata", ["Pljeskavice od povrća 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 2, Dan 4)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 2. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + namaz od nemasnog sira po rec. + salata", ["2 kriške int. hleba", "namaz od nemasnog sira po rec.", "salata"]),
          uzina: createMeal("1 kisela jabuka", "1 kisela jabuka + 1 pomorandža", ["1 kisela jabuka", "1 pomorandža"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + barena blitva ili brokoli 80g + salata + dresing", ["Pastrmka 250g", "barena blitva ili brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od piletine 150g", "Pljeskavice od piletine 150g + salata", ["Pljeskavice od piletine 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 2, Dan 5)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 2. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i voćem po rec.", "Smoothie sa jogurtom i voćem po rec.", ["Smoothie sa jogurtom i voćem po rec."]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + musaka sa paprikama 300g + salata + dresing", ["Supa 200ml", "musaka sa paprikama 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 2, Dan 6)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 2. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("Proja ili palenta 200g", "Proja ili palenta 200g + jogurt 200ml", ["Proja ili palenta 200g", "jogurt 200ml"]),
          uzina: createMeal("1 kruška", "1 kruška + 3 kivija + 10 badema", ["1 kruška", "3 kivija", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + musaka sa paprikama 300g + salata + dresing", ["Supa 200ml", "musaka sa paprikama 300g", "salata", "dresing"]),
          vecera: createMeal("Oslić 150g", "Oslić 150g + salata", ["Oslić 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 2, Dan 7)",
        wellnessTip: "Pratite pravila MM programa za Nedelju 2. Hidratacija i obroci po ritmu.",
        meals: {
          dorucak: createMeal("Pita sa spanaćem po rec. 200g", "Pita sa spanaćem po rec. 200g + jogurt 250ml", ["Pita sa spanaćem po rec. 200g", "jogurt 250ml"]),
          uzina: createMeal("Čokoladni puding po rec.", "Čokoladni puding po rec.", ["Čokoladni puding po rec."]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + paprike punjene sirom 300g + salata + dresing", ["Supa 200ml", "paprike punjene sirom 300g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 3 (03.11.2024 - 09.11.2024) ====================
  {
    weekName: 'Nedelja 3',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 3, Dan 1)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Pita sa spanaćem 200g", "Pita sa spanaćem 200g + jogurt 200ml", ["Pita sa spanaćem 200g", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i voćem po rec.", "Smoothie sa jogurtom i voćem po rec.", ["Smoothie sa jogurtom i voćem po rec."]),
          rucak: createMeal("Pasulj 300g", "Pasulj 300g + salata + dresing", ["Pasulj 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 3, Dan 2)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2-3 integralna sendviča", "2-3 integralna sendviča + jogurt 200ml", ["2-3 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("2 pomorandže", "2 pomorandže", ["2 pomorandže"]),
          rucak: createMeal("Pasulj 300g", "Pasulj 300g + salata + dresing", ["Pasulj 300g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 3, Dan 3)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("Zeleni smoothie po rec.", "Zeleni smoothie po rec.", ["Zeleni smoothie po rec."]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + juneća pljeskavica 200g + grilovana paprika 80g + salata + dresing", ["Supa 200ml", "juneća pljeskavica 200g", "grilovana paprika 80g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od povrća 150g", "Pljeskavice od povrća 150g + salata", ["Pljeskavice od povrća 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 3, Dan 4)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet", "Omlet – 2 cela jajeta + 2-3 belanca + salata + 1 kriška int. hleba", ["2 cela jajeta", "2-3 belanca", "salata", "1 kriška int. hleba"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + pileće belo meso 200g + salata + dresing", ["Supa 200ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 3, Dan 5)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + namaz od nemasnog sira po rec. + salata", ["2 kriške int. hleba", "namaz od nemasnog sira po rec.", "salata"]),
          uzina: createMeal("3-4 mandarine", "3-4 mandarine", ["3-4 mandarine"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + baren brokoli 80g + salata + dresing", ["Pastrmka 250g", "baren brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 3, Dan 6)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + humus po rec. + sir 50g + salata", ["2 kriške int. hleba", "humus po rec.", "sir 50g", "salata"]),
          uzina: createMeal("Smoothie od nara i jabuke po rec.", "Smoothie od nara i jabuke po rec.", ["Smoothie od nara i jabuke po rec."]),
          rucak: createMeal("Gulaš 280g", "Gulaš 280g + pire od povrća 60g + salata + dresing", ["Gulaš 280g", "pire od povrća 60g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 3, Dan 7)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 palačinke po rec.", "2 palačinke po rec. + domaća nutela po rec. + šaka malina ili višanja", ["2 palačinke po rec.", "domaća nutela po rec.", "šaka malina ili višanja"]),
          uzina: createMeal("3-4 kuvana belanca", "3-4 kuvana belanca + salata + 10 badema", ["3-4 kuvana belanca", "salata", "10 badema"]),
          rucak: createMeal("Gulaš 280g", "Gulaš 280g + pire od povrća 60g + salata + dresing", ["Gulaš 280g", "pire od povrća 60g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od povrća 150g", "Pljeskavice od povrća 150g + salata", ["Pljeskavice od povrća 150g", "salata"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 4 (10.11.2024 - 16.11.2024) ====================
  {
    weekName: 'Nedelja 4',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 4, Dan 1)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Brusketi sa sirom i jajima po rec. 2 kom.", "Brusketi sa sirom i jajima po rec. 2 kom. + jogurt 200ml", ["Brusketi sa sirom i jajima po rec. 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("3-4 kivija", "3-4 kivija", ["3-4 kivija"]),
          rucak: createMeal("Mućkalica sa mesom 300g", "Mućkalica sa mesom 300g + salata + dresing", ["Mućkalica sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 4, Dan 2)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("2 pomorandže", "2 pomorandže", ["2 pomorandže"]),
          rucak: createMeal("Mućkalica sa mesom 300g", "Mućkalica sa mesom 300g + salata + dresing", ["Mućkalica sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 4, Dan 3)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet", "Omlet – 2 cela jajeta + 2-3 belanca + salata + 1 kriška int. hleba", ["2 cela jajeta", "2-3 belanca", "salata", "1 kriška int. hleba"]),
          uzina: createMeal("Kiselo mleko 360g", "Kiselo mleko 360g + kašika saml. lana + 10 badema", ["Kiselo mleko 360g", "kašika saml. lana", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + pileće belo meso 200g + salata + dresing", ["Supa 200ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 4, Dan 4)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + namaz od nemasnog sira po rec. + salata", ["2 kriške int. hleba", "namaz od nemasnog sira po rec.", "salata"]),
          uzina: createMeal("Smoothie od šargarepe po rec.", "Smoothie od šargarepe po rec.", ["Smoothie od šargarepe po rec."]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + baren brokoli 80g + salata + dresing", ["Pastrmka 250g", "baren brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 4, Dan 5)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + humus po rec. + sir 50g + salata", ["2 kriške int. hleba", "humus po rec.", "sir 50g", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i voćem po rec.", "Smoothie sa jogurtom i voćem po rec.", ["Smoothie sa jogurtom i voćem po rec."]),
          rucak: createMeal("Sataraš 300g", "Sataraš 300g + salata + dresing", ["Sataraš 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 4, Dan 6)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Palenta ili proja 200g", "Palenta ili proja 200g + jogurt 200ml", ["Palenta ili proja 200g", "jogurt 200ml"]),
          uzina: createMeal("2 pomorandže", "2 pomorandže", ["2 pomorandže"]),
          rucak: createMeal("Sataraš 300g", "Sataraš 300g + salata + dresing", ["Sataraš 300g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od povrća 150g", "Pljeskavice od povrća 150g + salata", ["Pljeskavice od povrća 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 4, Dan 7)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa povrćem po rec. 2 komada", "Mafini sa povrćem po rec. 2 komada + jogurt 200ml", ["Mafini sa povrćem po rec. 2 komada", "jogurt 200ml"]),
          uzina: createMeal("1 kisela jabuka", "1 kisela jabuka + 2 mandarine ili 2 kivija", ["1 kisela jabuka", "2 mandarine ili 2 kivija"]),
          rucak: createMeal("Slatki kupus 300g", "Slatki kupus 300g + salata + dresing", ["Slatki kupus 300g", "salata", "dresing"]),
          vecera: createMeal("Potaž od bundeve 350ml", "Potaž od bundeve 350ml", ["Potaž od bundeve 350ml"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 5 (17.11.2024 - 23.11.2024) ====================
  {
    weekName: 'Nedelja 5',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 5, Dan 1)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Kaša sa malinama po rec.", "Kaša sa malinama po rec.", ["Kaša sa malinama po rec."]),
          uzina: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"]),
          rucak: createMeal("Slatki kupus 300g", "Slatki kupus 300g + salata + dresing", ["Slatki kupus 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 5, Dan 2)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + jogurt 200ml", ["2 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("3-4 kivija", "3-4 kivija", ["3-4 kivija"]),
          rucak: createMeal("Punjene paprike 300g", "Punjene paprike 300g + salata + dresing", ["Punjene paprike 300g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od povrća 150g", "Pljeskavice od povrća 150g + salata", ["Pljeskavice od povrća 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 5, Dan 3)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("3-4 mandarine", "3-4 mandarine", ["3-4 mandarine"]),
          rucak: createMeal("Punjene paprike 300g", "Punjene paprike 300g + salata + dresing", ["Punjene paprike 300g", "salata", "dresing"]),
          vecera: createMeal("Potaž od bundeve 350ml", "Potaž od bundeve 350ml", ["Potaž od bundeve 350ml"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 5, Dan 4)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet", "Omlet – 2 cela jajeta + 2-3 belanca + salata + 1 kriška int. hleba", ["2 cela jajeta", "2-3 belanca", "salata", "1 kriška int. hleba"]),
          uzina: createMeal("Kiselo mleko 360g", "Kiselo mleko 360g + kašika saml. lana + 10 badema", ["Kiselo mleko 360g", "kašika saml. lana", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + pileće belo meso 200g + salata + dresing", ["Supa 200ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 5, Dan 5)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Palenta ili proja 200g", "Palenta ili proja 200g + jogurt 200ml", ["Palenta ili proja 200g", "jogurt 200ml"]),
          uzina: createMeal("2 pomorandže", "2 pomorandže", ["2 pomorandže"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + baren brokoli 80g + salata + dresing", ["Pastrmka 250g", "baren brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 5, Dan 6)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + namaz od nemasnog sira po rec. + salata", ["2 kriške int. hleba", "namaz od nemasnog sira po rec.", "salata"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Pileće ćufte 280g", "Pileće ćufte 280g + pire od povrća 60g + salata + dresing", ["Pileće ćufte 280g", "pire od povrća 60g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 5, Dan 7)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + humus po rec. + sir 50g + salata", ["2 kriške int. hleba", "humus po rec.", "sir 50g", "salata"]),
          uzina: createMeal("Smoothie od šargarepe po rec.", "Smoothie od šargarepe po rec.", ["Smoothie od šargarepe po rec."]),
          rucak: createMeal("Pileće ćufte 280g", "Pileće ćufte 280g + pire od povrća 60g + salata + dresing", ["Pileće ćufte 280g", "pire od povrća 60g", "salata", "dresing"]),
          vecera: createMeal("Potaž od bundeve 350ml", "Potaž od bundeve 350ml", ["Potaž od bundeve 350ml"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 6 (24.11.2024 - 30.11.2024) ====================
  {
    weekName: 'Nedelja 6',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 6, Dan 1)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa povrćem ili sa sirom po rec. 2 komada", "Mafini sa povrćem ili sa sirom po rec. 2 komada + jogurt 200ml", ["Mafini sa povrćem ili sa sirom po rec. 2 komada", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i voćem po rec.", "Smoothie sa jogurtom i voćem po rec.", ["Smoothie sa jogurtom i voćem po rec."]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + juneća pljeskavica 200g + grilovana paprika 80g + salata + dresing", ["Supa 200ml", "juneća pljeskavica 200g", "grilovana paprika 80g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 6, Dan 2)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet sa paprikom", "Omlet sa paprikom – 2 cela jajeta + 1-2 belanca + 80g paprike + 2 kriške int. hleba + salata", ["2 cela jajeta", "1-2 belanca", "80g paprike", "2 kriške int. hleba", "salata"]),
          uzina: createMeal("2 pomorandže", "2 pomorandže", ["2 pomorandže"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + baren brokoli 80g + salata + dresing", ["Pastrmka 250g", "baren brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 6, Dan 3)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + jogurt 200ml", ["2 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Sarma 300g", "Sarma 300g + salata + dresing", ["Sarma 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 6, Dan 4)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("3-4 mandarine", "3-4 mandarine", ["3-4 mandarine"]),
          rucak: createMeal("Sarma 300g", "Sarma 300g + salata + dresing", ["Sarma 300g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od povrća 150g", "Pljeskavice od povrća 150g + salata", ["Pljeskavice od povrća 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 6, Dan 5)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet", "Omlet – 2 cela jajeta + 2-3 belanca + salata + 1 kriška int. hleba", ["2 cela jajeta", "2-3 belanca", "salata", "1 kriška int. hleba"]),
          uzina: createMeal("Kiselo mleko 360g", "Kiselo mleko 360g + kašika saml. lana + 10 badema", ["Kiselo mleko 360g", "kašika saml. lana", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + pileće belo meso 200g + salata + dresing", ["Supa 200ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Oslić 150g", "Oslić 150g + salata", ["Oslić 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 6, Dan 6)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + jogurt 200ml", ["2 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("3-4 kivija", "3-4 kivija", ["3-4 kivija"]),
          rucak: createMeal("Paprikaš sa mesom 300g", "Paprikaš sa mesom 300g + salata + dresing", ["Paprikaš sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Potaž od bundeve 350ml", "Potaž od bundeve 350ml", ["Potaž od bundeve 350ml"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 6, Dan 7)",
        wellnessTip: "Čaj od šipka 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Voćna ovsena kaša po rec.", "Voćna ovsena kaša po rec.", ["Voćna ovsena kaša po rec."]),
          uzina: createMeal("1 kuvano jaje", "1 kuvano jaje + 2-3 belanca + salata + 10 badema", ["1 kuvano jaje", "2-3 belanca", "salata", "10 badema"]),
          rucak: createMeal("Paprikaš sa mesom 300g", "Paprikaš sa mesom 300g + salata + dresing", ["Paprikaš sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 7 (01.12.2024 - 07.12.2024) ====================
  {
    weekName: 'Nedelja 7',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 7, Dan 1)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa sirom po rec. 2 komada", "Mafini sa sirom po rec. 2 komada + jogurt 200ml", ["Mafini sa sirom po rec. 2 komada", "jogurt 200ml"]),
          uzina: createMeal("Potaž od brokolija 300ml", "Potaž od brokolija 300ml + 10 badema", ["Potaž od brokolija 300ml", "10 badema"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dresing", ["Čorba sa mesom i povrćem 350g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od piletine 150g", "Pljeskavice od piletine 150g + salata", ["Pljeskavice od piletine 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 7, Dan 2)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po rec.", "Smoothie sa jogurtom i borovnicama po rec.", ["Smoothie sa jogurtom i borovnicama po rec."]),
          rucak: createMeal("Musaka sa paprikama 300g", "Musaka sa paprikama 300g + salata + dresing", ["Musaka sa paprikama 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom i jajima", "Salata sa sirom i jajima", ["Salata sa sirom i jajima"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 7, Dan 3)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + jogurt 200ml", ["2 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i malinama po rec.", "Smoothie sa jogurtom i malinama po rec.", ["Smoothie sa jogurtom i malinama po rec."]),
          rucak: createMeal("Musaka sa paprikama 300g", "Musaka sa paprikama 300g + salata + dresing", ["Musaka sa paprikama 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 7, Dan 4)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + namaz od nemasnog sira po rec. + salata", ["2 kriške int. hleba", "namaz od nemasnog sira po rec.", "salata"]),
          uzina: createMeal("Potaž od brokolija 300ml", "Potaž od brokolija 300ml + 10 badema", ["Potaž od brokolija 300ml", "10 badema"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + baren brokoli 80g + salata + dresing", ["Pastrmka 250g", "baren brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 7, Dan 5)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet", "Omlet – 2 cela jajeta + 2-3 belanca + salata + 1 kriška int. hleba", ["2 cela jajeta", "2-3 belanca", "salata", "1 kriška int. hleba"]),
          uzina: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + pileće belo meso 200g + salata + dresing", ["Supa 200ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 7, Dan 6)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po rec.", "Smoothie sa jogurtom i borovnicama po rec.", ["Smoothie sa jogurtom i borovnicama po rec."]),
          rucak: createMeal("Pilav sa mesom 300g", "Pilav sa mesom 300g + salata + dresing", ["Pilav sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 7, Dan 7)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + jogurt 200ml", ["2 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("Potaž od brokolija 300ml", "Potaž od brokolija 300ml + 10 badema", ["Potaž od brokolija 300ml", "10 badema"]),
          rucak: createMeal("Pilav sa mesom 300g", "Pilav sa mesom 300g + salata + dresing", ["Pilav sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Pileća salata", "Pileća salata", ["Pileća salata"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 8 (08.12.2024 - 14.12.2024) ====================
  {
    weekName: 'Nedelja 8',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 8, Dan 1)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Burek sa mesom ili sa sirom po rec. 180g", "Burek sa mesom ili sa sirom po rec. 180g + jogurt 200ml", ["Burek sa mesom ili sa sirom po rec. 180g", "jogurt 200ml"]),
          uzina: createMeal("Potaž od brokolija 300ml", "Potaž od brokolija 300ml + 10 badema", ["Potaž od brokolija 300ml", "10 badema"]),
          rucak: createMeal("Pasulj sa goveđom pršutom 300g", "Pasulj sa goveđom pršutom 300g + salata + dresing", ["Pasulj sa goveđom pršutom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 8, Dan 2)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + pileća pašteta po rec. + salata", ["2 kriške int. hleba", "pileća pašteta po rec.", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po rec.", "Smoothie sa jogurtom i borovnicama po rec.", ["Smoothie sa jogurtom i borovnicama po rec."]),
          rucak: createMeal("Pasulj sa goveđom pršutom 300g", "Pasulj sa goveđom pršutom 300g + salata + dresing", ["Pasulj sa goveđom pršutom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 8, Dan 3)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet", "Omlet – 2 cela jajeta + 2-3 belanca + salata + 1 kriška int. hleba", ["2 cela jajeta", "2-3 belanca", "salata", "1 kriška int. hleba"]),
          uzina: createMeal("Kiselo mleko 360g", "Kiselo mleko 360g + kašika saml. lana + 10 badema", ["Kiselo mleko 360g", "kašika saml. lana", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + pileće belo meso 200g + salata + dresing", ["Supa 200ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Oslić 150g", "Oslić 150g + salata", ["Oslić 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 8, Dan 4)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Palenta ili proja 200g", "Palenta ili proja 200g + jogurt 200ml", ["Palenta ili proja 200g", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i višnjama po rec.", "Smoothie sa jogurtom i višnjama po rec.", ["Smoothie sa jogurtom i višnjama po rec."]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + juneća pljeskavica 180g + grilovana paprika 80g + salata + dresing", ["Supa 200ml", "juneća pljeskavica 180g", "grilovana paprika 80g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 8, Dan 5)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + jogurt 200ml", ["2 integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po rec.", "Smoothie sa jogurtom i borovnicama po rec.", ["Smoothie sa jogurtom i borovnicama po rec."]),
          rucak: createMeal("Mućkalica sa mesom 300g", "Mućkalica sa mesom 300g + salata + dresing", ["Mućkalica sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("1 kuvano jaje", "1 kuvano jaje + 2-3 belanca + salata", ["1 kuvano jaje", "2-3 belanca", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 8, Dan 6)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa sirom po rec. 2 komada", "Mafini sa sirom po rec. 2 komada + jogurt 200ml", ["Mafini sa sirom po rec. 2 komada", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i malinama po rec.", "Smoothie sa jogurtom i malinama po rec.", ["Smoothie sa jogurtom i malinama po rec."]),
          rucak: createMeal("Mućkalica sa mesom 300g", "Mućkalica sa mesom 300g + salata + dresing", ["Mućkalica sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 8, Dan 7)",
        wellnessTip: "Čaj od kamilice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške int. hleba", "2 kriške int. hleba + humus po rec. + sir 50g + salata", ["2 kriške int. hleba", "humus po rec.", "sir 50g", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i jagodama po rec.", "Smoothie sa jogurtom i jagodama po rec.", ["Smoothie sa jogurtom i jagodama po rec."]),
          rucak: createMeal("Integralna testenina sa piletinom i povrćem 300g", "Integralna testenina sa piletinom i povrćem 300g + salata + dresing", ["Integralna testenina sa piletinom i povrćem 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      }
    ]
  }
];

export const MM_WEEKS_9_14: WeekPlan[] = [
  // ==================== NEDELJA 9 (15.12.2024. - 21.12.2024.) ====================
  {
    weekName: 'Nedelja 9',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 9, Dan 1)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dvopek", ["Čorba sa mesom i povrćem 350g", "salata", "dvopek"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 9, Dan 2)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Integralna sendviča", "Integralna sendviča + jogurt 200ml", ["Integralna sendviča", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i malinama po receptu", "Smoothie sa jogurtom i malinama po receptu", ["Smoothie sa jogurtom i malinama po receptu"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dvopek", ["Čorba sa mesom i povrćem 350g", "salata", "dvopek"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 9, Dan 3)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Kuvana 2 cela jajeta", "Kuvana 2 cela jajeta + 2 belanca + salata + 2 kriške integralnog hleba", ["Kuvana 2 cela jajeta", "2 belanca", "salata", "2 kriške integralnog hleba"]),
          uzina: createMeal("Potaž od brokolija 300ml", "Potaž od brokolija 300ml + 10 badema", ["Potaž od brokolija 300ml", "10 badema"]),
          rucak: createMeal("Bećarac sa teletinom 300g", "Bećarac sa teletinom 300g + salata + dresing", ["Bećarac sa teletinom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 9, Dan 4)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Bećarac sa teletinom 300g", "Bećarac sa teletinom 300g + salata + dresing", ["Bećarac sa teletinom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 9, Dan 5)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet ili kuvana 2 cela jajeta", "Omlet ili kuvana 2 cela jajeta + 2 belanca + salata + 1 kriška integralnog hleba", ["Omlet ili kuvana 2 cela jajeta", "2 belanca", "salata", "1 kriška integralnog hleba"]),
          uzina: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"]),
          rucak: createMeal("Supa 250ml", "Supa 250ml + pileće belo meso 200g + salata + dresing", ["Supa 250ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 9, Dan 6)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa sirom po receptu 2 kom.", "Mafini sa sirom po receptu 2 kom. + jogurt 200ml", ["Mafini sa sirom po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("Voće ili lagana užina po izboru", "Voće ili lagana užina po izboru", ["Voće ili lagana užina po izboru"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + bareni brokoli 80g + salata + dresing", ["Pastrmka 250g", "bareni brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od piletine 150g", "Pljeskavice od piletine 150g + salata", ["Pljeskavice od piletine 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 9, Dan 7)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + salata", ["2 integralna sendviča", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Paprikaš sa mesom 300g", "Paprikaš sa mesom 300g + salata + dresing", ["Paprikaš sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 10 (22.12.2024. - 28.12.2024.) ====================
  {
    weekName: 'Nedelja 10',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 10, Dan 1)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 palačinke po receptu", "2 palačinke po receptu + domaća nutela po receptu + šaka borovnica", ["2 palačinke po receptu", "domaća nutela po receptu", "šaka borovnica"]),
          uzina: createMeal("Smoothie od šargarepe po receptu", "Smoothie od šargarepe po receptu", ["Smoothie od šargarepe po receptu"]),
          rucak: createMeal("Paprikaš sa mesom 300g", "Paprikaš sa mesom 300g + salata + dresing", ["Paprikaš sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 10, Dan 2)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Brusketi sa sirom i jajima po receptu 2 kom.", "Brusketi sa sirom i jajima po receptu 2 kom. + jogurt 200ml", ["Brusketi sa sirom i jajima po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("Smoothie od nara i jabuke", "Smoothie od nara i jabuke + 10 badema", ["Smoothie od nara i jabuke", "10 badema"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dresing", ["Čorba sa mesom i povrćem 350g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 10, Dan 3)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet ili kuvana 2 cela jajeta", "Omlet ili kuvana 2 cela jajeta + 2 belanca + salata + 1 kriška integralnog hleba", ["Omlet ili kuvana 2 cela jajeta", "2 belanca", "salata", "1 kriška integralnog hleba"]),
          uzina: createMeal("Smoothie sa jogurtom i malinama po receptu", "Smoothie sa jogurtom i malinama po receptu", ["Smoothie sa jogurtom i malinama po receptu"]),
          rucak: createMeal("Supa 250ml", "Supa 250ml + pileće belo meso 200g + salata + dresing", ["Supa 250ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 10, Dan 4)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Oslić 250g", "Oslić 250g + salata + dresing", ["Oslić 250g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od piletine 150g", "Pljeskavice od piletine 150g + salata", ["Pljeskavice od piletine 150g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 10, Dan 5)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + salata", ["2 integralna sendviča", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i malinama po receptu", "Smoothie sa jogurtom i malinama po receptu", ["Smoothie sa jogurtom i malinama po receptu"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dresing", ["Čorba sa mesom i povrćem 350g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 10, Dan 6)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa sirom po receptu 2 kom.", "Mafini sa sirom po receptu 2 kom. + jogurt 200ml", ["Mafini sa sirom po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + piletina sa mešanim povrćem 280g + salata + dresing", ["Supa 200ml", "piletina sa mešanim povrćem 280g", "salata", "dresing"]),
          vecera: createMeal("1 kuvano jaje", "1 kuvano jaje + 2–3 belanca + salata", ["1 kuvano jaje", "2–3 belanca", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 10, Dan 7)",
        wellnessTip: "Čaj od nane 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("Potaž od brokolija 300ml", "Potaž od brokolija 300ml + 10 badema", ["Potaž od brokolija 300ml", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + piletina sa mešanim povrćem 280g + salata + dresing", ["Supa 200ml", "piletina sa mešanim povrćem 280g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 11 (29.12.2024. - 04.01.2025.) ====================
  {
    weekName: 'Nedelja 11',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 11, Dan 1)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + salata", ["2 integralna sendviča", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + punjene paprike 300g + salata + dresing", ["Supa 200ml", "punjene paprike 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 11, Dan 2)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa sirom po receptu 2 kom.", "Mafini sa sirom po receptu 2 kom. + jogurt 200ml", ["Mafini sa sirom po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Supa 200ml", "Supa 200ml + punjene paprike 300g + salata + dresing", ["Supa 200ml", "punjene paprike 300g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 11, Dan 3)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak — Obroci po izboru — redovni obroci na svaka 3.5–4h, uravnoteženi, bez prejedanja, dosta tečnosti. Ako se jede slatkiš, neka bude za užinu uz 0.5l vode.",
        meals: {
          dorucak: createMeal("Obroci po izboru", "Obroci po izboru", ["Obroci po izboru"]),
          uzina: createMeal("Slobodan izbor uz hidriranje i vodu", "Slobodan izbor uz hidriranje i vodu", ["Slobodan izbor uz hidriranje i vodu"]),
          rucak: createMeal("Uravnotežen ručak po izboru (bez prejedanja)", "Uravnotežen ručak po izboru (bez prejedanja)", ["Uravnotežen ručak po izboru (bez prejedanja)"]),
          vecera: createMeal("Lagana večera kao iz dosadašnjih jelovnika", "Lagana večera kao iz dosadašnjih jelovnika", ["Lagana večera kao iz dosadašnjih jelovnika"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 11, Dan 4)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet ili kuvana 2 cela jajeta", "Omlet ili kuvana 2 cela jajeta + 2 belanca + salata + 1 kriška integralnog hleba", ["Omlet ili kuvana 2 cela jajeta", "2 belanca", "salata", "1 kriška integralnog hleba"]),
          uzina: createMeal("Kiselo mleko 300g", "Kiselo mleko 300g + kašika samlevenog lana + 10 badema", ["Kiselo mleko 300g", "kašika samlevenog lana", "10 badema"]),
          rucak: createMeal("Supa 250ml", "Supa 250ml + pileće belo meso 200g + salata + dresing", ["Supa 250ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 11, Dan 5)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + namaz od nemasnog sira po receptu + salata", ["2 kriške integralnog hleba", "namaz od nemasnog sira po receptu", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Krompir paprikaš 300g", "Krompir paprikaš 300g + salata + dresing", ["Krompir paprikaš 300g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 11, Dan 6)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Krompir paprikaš 300g", "Krompir paprikaš 300g + salata + dresing", ["Krompir paprikaš 300g", "salata", "dresing"]),
          vecera: createMeal("1 kuvano jaje", "1 kuvano jaje + 2–3 belanca + salata", ["1 kuvano jaje", "2–3 belanca", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 11, Dan 7)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Pica brusketi po receptu 2 kom.", "Pica brusketi po receptu 2 kom. + jogurt 200ml", ["Pica brusketi po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("Smoothie sa jogurtom i malinama po receptu", "Smoothie sa jogurtom i malinama po receptu", ["Smoothie sa jogurtom i malinama po receptu"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dresing", ["Čorba sa mesom i povrćem 350g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od piletine 150g", "Pljeskavice od piletine 150g + salata", ["Pljeskavice od piletine 150g", "salata"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 12 (05.01.2025. - 11.01.2025.) ====================
  {
    weekName: 'Nedelja 12',
    days: [
      {
        dayName: "Nedelja (MM Nedelja 12, Dan 1)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + namaz od nemasnog sira po receptu + salata", ["2 kriške integralnog hleba", "namaz od nemasnog sira po receptu", "salata"]),
          uzina: createMeal("3–4 kivija", "3–4 kivija", ["3–4 kivija"]),
          rucak: createMeal("Pasulj 300g", "Pasulj 300g + salata + dresing", ["Pasulj 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 12, Dan 2)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 palačinke po receptu", "2 palačinke po receptu + domaća nutela po receptu + šaka malina/borovnica/jagoda", ["2 palačinke po receptu", "domaća nutela po receptu", "šaka malina/borovnica/jagoda"]),
          uzina: createMeal("Smoothie od nara i jabuke", "Smoothie od nara i jabuke + 10 badema", ["Smoothie od nara i jabuke", "10 badema"]),
          rucak: createMeal("Pasulj 300g", "Pasulj 300g + salata + dresing", ["Pasulj 300g", "salata", "dresing"]),
          vecera: createMeal("Oslić 120g", "Oslić 120g + salata", ["Oslić 120g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Utorak (MM Nedelja 12, Dan 3)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak — Obroci po izboru — redovni obroci na svaka 3.5–4h, uravnoteženi, bez prejedanja, dosta tečnosti.",
        meals: {
          dorucak: createMeal("Obroci po izboru", "Obroci po izboru", ["Obroci po izboru"]),
          uzina: createMeal("Slobodan izbor uz hidriranje i vodu", "Slobodan izbor uz hidriranje i vodu", ["Slobodan izbor uz hidriranje i vodu"]),
          rucak: createMeal("Uravnotežen ručak po izboru (bez prejedanja)", "Uravnotežen ručak po izboru (bez prejedanja)", ["Uravnotežen ručak po izboru (bez prejedanja)"]),
          vecera: createMeal("Lagana večera kao iz dosadašnjih jelovnika", "Lagana večera kao iz dosadašnjih jelovnika", ["Lagana večera kao iz dosadašnjih jelovnika"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 12, Dan 4)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet ili kuvana 2 cela jajeta", "Omlet ili kuvana 2 cela jajeta + 2 belanca + salata + 1 kriška integralnog hleba", ["Omlet ili kuvana 2 cela jajeta", "2 belanca", "salata", "1 kriška integralnog hleba"]),
          uzina: createMeal("Kiselo mleko 300g", "Kiselo mleko 300g + kašika samlevenog lana + 10 badema", ["Kiselo mleko 300g", "kašika samlevenog lana", "10 badema"]),
          rucak: createMeal("Supa 250ml", "Supa 250ml + pileće belo meso 200g + salata + dresing", ["Supa 250ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 12, Dan 5)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + salata", ["2 integralna sendviča", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i malinama po receptu", "Smoothie sa jogurtom i malinama po receptu", ["Smoothie sa jogurtom i malinama po receptu"]),
          rucak: createMeal("Ćufte 250g", "Ćufte 250g + pire od tikvica 60g + salata + dresing", ["Ćufte 250g", "pire od tikvica 60g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od piletine 120g", "Pljeskavice od piletine 120g + salata", ["Pljeskavice od piletine 120g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 12, Dan 6)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + salata", ["2 integralna sendviča", "salata"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Ćufte 250g", "Ćufte 250g + pire od tikvica 60g + salata + dresing", ["Ćufte 250g", "pire od tikvica 60g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 12, Dan 7)",
        wellnessTip: "Čaj od majčine dušice 200ml ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dresing", ["Čorba sa mesom i povrćem 350g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 13 (25.02.2025. - 03.03.2025.) ====================
  {
    weekName: 'Nedelja 13',
    days: [
      {
        dayName: "Utorak (MM Nedelja 13, Dan 1)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("1–2 pomorandže", "1–2 pomorandže + 10 badema", ["1–2 pomorandže", "10 badema"]),
          rucak: createMeal("Musaka sa paprikama 300g", "Musaka sa paprikama 300g + salata + dresing", ["Musaka sa paprikama 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 13, Dan 2)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + namaz od nemasnog sira po receptu + salata", ["2 kriške integralnog hleba", "namaz od nemasnog sira po receptu", "salata"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Musaka sa paprikama 300g", "Musaka sa paprikama 300g + salata + dresing", ["Musaka sa paprikama 300g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 13, Dan 3)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Pica brusketi po receptu 2 kom.", "Pica brusketi po receptu 2 kom. + jogurt 200ml", ["Pica brusketi po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("3–4 kivija", "3–4 kivija", ["3–4 kivija"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dresing", ["Čorba sa mesom i povrćem 350g", "salata", "dresing"]),
          vecera: createMeal("Pljeskavice od piletine 130g", "Pljeskavice od piletine 130g + salata", ["Pljeskavice od piletine 130g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 13, Dan 4)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Mafini sa sirom po receptu 2 kom.", "Mafini sa sirom po receptu 2 kom. + jogurt 200ml", ["Mafini sa sirom po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("1 nar", "1 nar + 10 badema", ["1 nar", "10 badema"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + bareni brokoli 80g + salata + dresing", ["Pastrmka 250g", "bareni brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 13, Dan 5)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet ili kuvana 2 cela jajeta", "Omlet ili kuvana 2 cela jajeta + 2 belanca + salata + 1 kriška integralnog hleba", ["Omlet ili kuvana 2 cela jajeta", "2 belanca", "salata", "1 kriška integralnog hleba"]),
          uzina: createMeal("Kiselo mleko 300g", "Kiselo mleko 300g + kašika samlevenog lana + 10 badema", ["Kiselo mleko 300g", "kašika samlevenog lana", "10 badema"]),
          rucak: createMeal("Supa 250ml", "Supa 250ml + pileće belo meso 200g + salata + dresing", ["Supa 250ml", "pileće belo meso 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Nedelja (MM Nedelja 13, Dan 6)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Kaša sa malinama po receptu", "Kaša sa malinama po receptu", ["Kaša sa malinama po receptu"]),
          uzina: createMeal("3–4 kivija", "3–4 kivija", ["3–4 kivija"]),
          rucak: createMeal("Slatki kupus 300g", "Slatki kupus 300g + salata + dresing", ["Slatki kupus 300g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 13, Dan 7)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + namaz od nemasnog sira po receptu + salata", ["2 kriške integralnog hleba", "namaz od nemasnog sira po receptu", "salata"]),
          uzina: createMeal("3–4 mandarine", "3–4 mandarine", ["3–4 mandarine"]),
          rucak: createMeal("Slatki kupus 300g", "Slatki kupus 300g + salata + dresing", ["Slatki kupus 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      }
    ]
  },
  // ==================== NEDELJA 14 (04.03.2025. - 10.03.2025.) ====================
  {
    weekName: 'Nedelja 14',
    days: [
      {
        dayName: "Utorak (MM Nedelja 14, Dan 1)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 integralna sendviča", "2 integralna sendviča + salata", ["2 integralna sendviča", "salata"]),
          uzina: createMeal("2 kisele jabuke", "2 kisele jabuke + 10 badema", ["2 kisele jabuke", "10 badema"]),
          rucak: createMeal("Čorba sa mesom i povrćem 350g", "Čorba sa mesom i povrćem 350g + salata + dvopek", ["Čorba sa mesom i povrćem 350g", "salata", "dvopek"]),
          vecera: createMeal("Pljeskavice od piletine 130g", "Pljeskavice od piletine 130g + salata", ["Pljeskavice od piletine 130g", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Sreda (MM Nedelja 14, Dan 2)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("1–2 pomorandže", "1–2 pomorandže + 10 badema", ["1–2 pomorandže", "10 badema"]),
          rucak: createMeal("Mućkalica sa mesom 300g", "Mućkalica sa mesom 300g + salata + dresing", ["Mućkalica sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa sirom", "Salata sa sirom", ["Salata sa sirom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Četvrtak (MM Nedelja 14, Dan 3)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + džem sa fruktozom + čaj", ["2 kriške integralnog hleba", "džem sa fruktozom", "čaj"]),
          uzina: createMeal("1–2 pomorandže", "1–2 pomorandže + 10 badema", ["1–2 pomorandže", "10 badema"]),
          rucak: createMeal("Mućkalica sa mesom 300g", "Mućkalica sa mesom 300g + salata + dresing", ["Mućkalica sa mesom 300g", "salata", "dresing"]),
          vecera: createMeal("1 kuvano jaje", "1 kuvano jaje + 2–3 belanca + salata", ["1 kuvano jaje", "2–3 belanca", "salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Petak (MM Nedelja 14, Dan 4)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + namaz od nemasnog sira po receptu + salata", ["2 kriške integralnog hleba", "namaz od nemasnog sira po receptu", "salata"]),
          uzina: createMeal("3–4 mandarine", "3–4 mandarine", ["3–4 mandarine"]),
          rucak: createMeal("Pastrmka 250g", "Pastrmka 250g + bareni brokoli 80g + salata + dresing", ["Pastrmka 250g", "bareni brokoli 80g", "salata", "dresing"]),
          vecera: createMeal("Cezar salata", "Cezar salata", ["Cezar salata"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Subota (MM Nedelja 14, Dan 5)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Omlet ili kuvana 2 cela jajeta", "Omlet ili kuvana 2 cela jajeta + 2 belanca + salata + 1 kriška integralnog hleba", ["Omlet ili kuvana 2 cela jajeta", "2 belanca", "salata", "1 kriška integralnog hleba"]),
          uzina: createMeal("Kiselo mleko 300g", "Kiselo mleko 300g + kašika samlevenog lana + 10 badema", ["Kiselo mleko 300g", "kašika samlevenog lana", "10 badema"]),
          rucak: createMeal("Supa 250ml", "Supa 250ml + juneća pljeskavica/ćevap 200g + salata + dresing", ["Supa 250ml", "juneća pljeskavica/ćevap 200g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Nedelja (MM Nedelja 14, Dan 6)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("Brusketi sa sirom i jajima po receptu 2 kom.", "Brusketi sa sirom i jajima po receptu 2 kom. + jogurt 200ml", ["Brusketi sa sirom i jajima po receptu 2 kom.", "jogurt 200ml"]),
          uzina: createMeal("3–4 kivija", "3–4 kivija", ["3–4 kivija"]),
          rucak: createMeal("Đuveč sa piletinom 300g", "Đuveč sa piletinom 300g + salata + dresing", ["Đuveč sa piletinom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa jajima i cveklom", "Salata sa jajima i cveklom", ["Salata sa jajima i cveklom"])
        },
        dailyCalories: 1300
      },
      {
        dayName: "Ponedeljak (MM Nedelja 14, Dan 7)",
        wellnessTip: "Sok od pola pomorandže isceđene u 200ml mlake vode ujutru na prazan stomak",
        meals: {
          dorucak: createMeal("2 kriške integralnog hleba", "2 kriške integralnog hleba + pileća pašteta po receptu + salata", ["2 kriške integralnog hleba", "pileća pašteta po receptu", "salata"]),
          uzina: createMeal("Smoothie sa jogurtom i borovnicama po receptu", "Smoothie sa jogurtom i borovnicama po receptu", ["Smoothie sa jogurtom i borovnicama po receptu"]),
          rucak: createMeal("Đuveč sa piletinom 300g", "Đuveč sa piletinom 300g + salata + dresing", ["Đuveč sa piletinom 300g", "salata", "dresing"]),
          vecera: createMeal("Salata sa šunkom", "Salata sa šunkom", ["Salata sa šunkom"])
        },
        dailyCalories: 1300
      }
    ]
  }
];

function computeMealMacros(meal?: MealItem, mealKey?: 'dorucak' | 'uzina' | 'rucak' | 'vecera') {
  if (!meal) return { protein: 0, carbs: 0, fat: 0, calories: 0 };
  let cal = meal.calories;
  if (!cal || cal === 300) {
    if (mealKey === 'dorucak') cal = 350;
    else if (mealKey === 'uzina') cal = 200;
    else if (mealKey === 'rucak') cal = 450;
    else if (mealKey === 'vecera') cal = 300;
    else cal = 300;
  }

  let pRatio = 0.35, cRatio = 0.40, fRatio = 0.25;
  if (mealKey === 'dorucak') { pRatio = 0.30; cRatio = 0.45; fRatio = 0.25; }
  else if (mealKey === 'uzina') { pRatio = 0.15; cRatio = 0.60; fRatio = 0.25; }
  else if (mealKey === 'rucak') { pRatio = 0.40; cRatio = 0.35; fRatio = 0.25; }
  else if (mealKey === 'vecera') { pRatio = 0.45; cRatio = 0.20; fRatio = 0.35; }

  const p = typeof meal.protein === 'number' ? meal.protein : Math.round((cal * pRatio) / 4);
  const c = typeof meal.carbs === 'number' ? meal.carbs : Math.round((cal * cRatio) / 4);
  const f = typeof meal.fat === 'number' ? meal.fat : Math.round((cal * fRatio) / 9);
  return { protein: p, carbs: c, fat: f, calories: cal };
}

function enrichWeekWithMacros(week: WeekPlan): WeekPlan {
  return {
    ...week,
    days: week.days.map(day => {
      const mDor = computeMealMacros(day.meals?.dorucak, 'dorucak');
      const mUzi = computeMealMacros(day.meals?.uzina, 'uzina');
      const mRuc = computeMealMacros(day.meals?.rucak, 'rucak');
      const mVec = computeMealMacros(day.meals?.vecera, 'vecera');

      const dorucak = day.meals?.dorucak ? { ...day.meals.dorucak, calories: mDor.calories, protein: mDor.protein, carbs: mDor.carbs, fat: mDor.fat } : undefined;
      const uzina = day.meals?.uzina ? { ...day.meals.uzina, calories: mUzi.calories, protein: mUzi.protein, carbs: mUzi.carbs, fat: mUzi.fat } : undefined;
      const rucak = day.meals?.rucak ? { ...day.meals.rucak, calories: mRuc.calories, protein: mRuc.protein, carbs: mRuc.carbs, fat: mRuc.fat } : undefined;
      const vecera = day.meals?.vecera ? { ...day.meals.vecera, calories: mVec.calories, protein: mVec.protein, carbs: mVec.carbs, fat: mVec.fat } : undefined;

      const dailyProtein = mDor.protein + mUzi.protein + mRuc.protein + mVec.protein;
      const dailyCarbs = mDor.carbs + mUzi.carbs + mRuc.carbs + mVec.carbs;
      const dailyFat = mDor.fat + mUzi.fat + mRuc.fat + mVec.fat;
      const dailyCalories = mDor.calories + mUzi.calories + mRuc.calories + mVec.calories || day.dailyCalories || 1300;

      return {
        ...day,
        dailyCalories,
        dailyProtein,
        dailyCarbs,
        dailyFat,
        meals: {
          dorucak: dorucak as MealItem,
          uzina: uzina as MealItem,
          rucak: rucak as MealItem,
          vecera: vecera as MealItem
        }
      };
    })
  };
}

export const MM_WEEKS_ALL: WeekPlan[] = [...MM_WEEKS_1_8, ...MM_WEEKS_9_14].map(enrichWeekWithMacros);