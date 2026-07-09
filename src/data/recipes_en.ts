import { BASE_RECIPES } from './recipes';
import { translateRecipeToEnglish } from '../utils/recipeTranslator';
import { Recipe } from '../types';

// Physically compiled database of recipes translated to English
export const BASE_RECIPES_EN: Recipe[] = BASE_RECIPES.map(recipe => translateRecipeToEnglish(recipe));
