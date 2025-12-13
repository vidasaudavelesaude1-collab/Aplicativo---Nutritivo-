

export enum UserGoal {
  LOSE_WEIGHT = 'Emagrecer',
  GAIN_MUSCLE = 'Ganhar Massa',
  GAIN_WEIGHT = 'Ganhar Peso',
  MAINTAIN = 'Manter Peso'
}

export enum ActivityLevel {
  SEDENTARY = 'Sedentário',
  LIGHT = 'Leve (1-2 dias/sem)',
  MODERATE = 'Moderado (3-5 dias/sem)',
  INTENSE = 'Intenso (6-7 dias/sem)',
  ATHLETE = 'Atleta (2x por dia)'
}

export interface MealNotification {
  id: string;
  label: string;
  time: string;
  days: number[];
  enabled: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  avatar?: string;
  goal: UserGoal;
  isAdmin?: boolean; 
  isVerified?: boolean;
  targetWeight?: string;
  lastWeightUpdate?: number;
  mealNotifications?: MealNotification[];
}

export interface UserStats {
  weight: string;
  height: string;
  age: string;
  gender: 'Masculino' | 'Feminino';
  activityLevel?: ActivityLevel;
}

export interface MacroNutrients {
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

export interface MicroNutrients {
  fiber: string;
  vitamins: string[];
  minerals: string[];
}

export interface FoodAnalysis {
  id?: string;
  timestamp?: number;
  foodName: string;
  macros: MacroNutrients;
  micros?: MicroNutrients;
  healthScore: number;
  shortDescription: string;
  proTips?: string[];
  dietFit?: string;
  isFallback?: boolean;
}

export interface RecipeSearchResult {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
  calories: string;
  timeToCook: string;
  imageKeyword: string;
  isFallback?: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  category: 'ebook' | 'clothing' | 'accessories';
  image: string;
}

// Added missing interfaces for nutritional planning
export interface MealPlan {
  name: string;
  calories: string;
  items: string[];
}

export interface DayPlan {
  day: number;
  meals: {
    breakfast?: MealPlan;
    lunch?: MealPlan;
    dinner?: MealPlan;
    snack?: MealPlan;
  };
}

export interface DietPlan {
  title: string;
  estimatedResult: string;
  days: DayPlan[];
}
