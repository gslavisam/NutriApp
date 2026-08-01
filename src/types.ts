export type RecipeCategory =
  | 'supe-i-čorbe'
  | 'kuvana-jela'
  | 'meso'
  | 'riba'
  | 'jela-bez-mesa'
  | 'testo'
  | 'testa'
  | 'sendviči'
  | 'sendvici'
  | 'paštete-i-namazi'
  | 'namazi'
  | 'sokovi-i-smoothie'
  | 'sokovi'
  | 'kaše'
  | 'salate'
  | 'slatkiši'
  | 'jela-sa-mesom'
  | 'vegetarijanska-jela'
  | 'moji-recepti';

export interface Recipe {
  id: string;
  title: string;
  titleEn?: string;
  category: RecipeCategory;
  prepTime: number; // in minutes
  calories: number;
  protein: number; // in grams
  carbs: number; // in grams
  fat: number; // in grams
  ingredients: string[];
  ingredientsEn?: string[];
  instructions: string[];
  instructionsEn?: string[];
  imageUrl: string;
  difficulty: 'Lako' | 'Srednje' | 'Napredno';
  tags?: string[];
  funFact?: string; // a fun trivia about the ingredients or recipe (Serbian)
  funFactEn?: string; // a fun trivia about the ingredients or recipe (English)
  subcategory?: string; // subcategory of cooked meals or other recipes
  subcategoryEn?: string; // subcategory of cooked meals or other recipes (English)
  subcategorySr?: string; // subcategory of cooked meals or other recipes (Serbian)
  improvements?: string[]; // improvements for saved recipes from chatbot (Serbian)
  improvementsEn?: string[]; // improvements for saved recipes from chatbot (English)
}

export interface MealItem {
  title: string;
  description: string;
  ingredients: string[];
  calories: number;
  prepTime: string;
  protein?: number;
  carbs?: number;
  fat?: number;
}

export interface DayPlan {
  dayName: string;
  meals: {
    dorucak: MealItem;
    rucak: MealItem;
    vecera: MealItem;
    uzina: MealItem;
  };
  dailyCalories: number;
  dailyProtein?: number;
  dailyCarbs?: number;
  dailyFat?: number;
  wellnessTip?: string;
}

export interface MealPlan {
  goal: string;
  dietType: string;
  days: DayPlan[];
}

export interface WeekPlan {
  weekName: string;
  days: DayPlan[];
}

export interface CustomPlan {
  id: string;
  name: string;
  weeks: WeekPlan[];
}

export interface MealVariant {
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  ingredients: string[];
  ingredientsEn?: string[];
  prepTime: string;
  calories: number;
  nutrition: {
    protein: string;
    carbs: string;
    fat: string;
  };
  instructions?: string[];
  instructionsEn?: string[];
  improvements?: string[];
  improvementsEn?: string[];
  funFact?: string;
  funFactEn?: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  variants?: MealVariant[];
  timestamp: Date;
}

export interface UserStats {
  weightGoal: 'gubitak' | 'misici' | 'energija' | 'balans';
  dietType: 'sve' | 'vegetarijansko' | 'vegansko' | 'bez-glutena' | 'bez-laktoze';
  waterIntake: number; // in ml
  waterGoal: number; // in ml
  calorieGoal: number;
  caloriesConsumed: number;
  mood: string;
  completedTasks: string[]; // checklist of eaten meals
}
