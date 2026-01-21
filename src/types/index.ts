export interface UserProfile {
  weight: number; // kg
  height: number; // cm
  age: number;
  gender: 'male' | 'female';
  tdee: number;
  targetCalories: number;
  targetProtein: number;
  onboarded: boolean;
}

export interface DailyLog {
  date: string;
  calories: number;
  protein: number;
  entries: LogEntry[];
}

export interface LogEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  timestamp: number;
}

export interface Recipe {
  id: string;
  name: string;
  category: 'breakfast' | 'shake' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  ingredients: string[];
  instructions?: string;
  imageUrl?: string;
}

export interface ShakeOption {
  id: string;
  name: string;
  shortName: string;
  calories: number;
  protein: number;
  icon: string;
}

export interface FoodItem {
  id: string;
  name: string;
  category: 'protein' | 'carbs' | 'dairy' | 'snack' | 'meal';
  calories: number;
  protein: number;
  servingSize: string;
  emoji: string;
}

export interface WeeklyLog {
  weekStart: string; // ISO date of the Monday
  days: DayLog[];
}

export interface DayLog {
  date: string;
  calories: number;
  protein: number;
  weight?: number;
}

export interface WeightEntry {
  date: string;
  weight: number;
}
