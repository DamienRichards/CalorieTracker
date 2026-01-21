import { useState, useEffect, useCallback } from 'react';
import { UserProfile, DailyLog, LogEntry, Recipe, DayLog, WeightEntry } from '@/types';
import { defaultRecipes } from '@/data/recipes';

const STORAGE_KEYS = {
  PROFILE: 'musclegain_profile',
  DAILY_LOG: 'musclegain_daily_log',
  RECIPES: 'musclegain_recipes',
  WEEKLY_HISTORY: 'musclegain_weekly_history',
  WEIGHT_LOG: 'musclegain_weight_log',
  LAST_WEIGHT_CHECK: 'musclegain_last_weight_check',
};

const getTodayKey = () => new Date().toISOString().split('T')[0];
const getDayOfWeek = () => new Date().getDay(); // 0 = Sunday, 1 = Monday

const calculateTDEE = (weight: number, height: number, age: number, gender: 'male' | 'female'): number => {
  const bmr = gender === 'male'
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;
  return Math.round(bmr * 1.55);
};

const calculateProteinTarget = (weight: number): number => {
  return Math.round(weight * 2);
};

const getWeekStart = (date: Date): string => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d.toISOString().split('T')[0];
};

export function useAppStore() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [dailyLog, setDailyLog] = useState<DailyLog | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [weeklyHistory, setWeeklyHistory] = useState<DayLog[]>([]);
  const [weightLog, setWeightLog] = useState<WeightEntry[]>([]);
  const [showWeightCheckIn, setShowWeightCheckIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load data from localStorage
  useEffect(() => {
    const loadData = () => {
      try {
        const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
        const savedRecipes = localStorage.getItem(STORAGE_KEYS.RECIPES);
        const savedLog = localStorage.getItem(STORAGE_KEYS.DAILY_LOG);
        const savedWeeklyHistory = localStorage.getItem(STORAGE_KEYS.WEEKLY_HISTORY);
        const savedWeightLog = localStorage.getItem(STORAGE_KEYS.WEIGHT_LOG);
        const lastWeightCheck = localStorage.getItem(STORAGE_KEYS.LAST_WEIGHT_CHECK);
        const todayKey = getTodayKey();

        if (savedProfile) {
          setProfile(JSON.parse(savedProfile));
        }

        if (savedRecipes) {
          setRecipes(JSON.parse(savedRecipes));
        } else {
          setRecipes(defaultRecipes);
          localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(defaultRecipes));
        }

        if (savedWeeklyHistory) {
          setWeeklyHistory(JSON.parse(savedWeeklyHistory));
        }

        if (savedWeightLog) {
          setWeightLog(JSON.parse(savedWeightLog));
        }

        if (savedLog) {
          const log = JSON.parse(savedLog) as DailyLog;
          if (log.date === todayKey) {
            setDailyLog(log);
          } else {
            // Save yesterday's log to history before resetting
            saveToWeeklyHistory(log);
            const newLog: DailyLog = { date: todayKey, calories: 0, protein: 0, entries: [] };
            setDailyLog(newLog);
            localStorage.setItem(STORAGE_KEYS.DAILY_LOG, JSON.stringify(newLog));
          }
        } else {
          const newLog: DailyLog = { date: todayKey, calories: 0, protein: 0, entries: [] };
          setDailyLog(newLog);
          localStorage.setItem(STORAGE_KEYS.DAILY_LOG, JSON.stringify(newLog));
        }

        // Check if it's Monday and we haven't prompted for weight today
        const isMonday = getDayOfWeek() === 1;
        const checkedToday = lastWeightCheck === todayKey;
        if (isMonday && !checkedToday && savedProfile) {
          setShowWeightCheckIn(true);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const saveToWeeklyHistory = (log: DailyLog) => {
    const savedHistory = localStorage.getItem(STORAGE_KEYS.WEEKLY_HISTORY);
    let history: DayLog[] = savedHistory ? JSON.parse(savedHistory) : [];
    
    // Keep only last 7 days
    history = history.filter(d => {
      const dayDate = new Date(d.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return dayDate >= weekAgo;
    });

    history.push({
      date: log.date,
      calories: log.calories,
      protein: log.protein,
    });

    localStorage.setItem(STORAGE_KEYS.WEEKLY_HISTORY, JSON.stringify(history));
    setWeeklyHistory(history);
  };

  const getWeekData = useCallback((): DayLog[] => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    
    const weekDays: DayLog[] = [];
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + mondayOffset + i);
      const dateKey = date.toISOString().split('T')[0];
      
      // Check if it's today
      if (dateKey === getTodayKey() && dailyLog) {
        weekDays.push({
          date: dateKey,
          calories: dailyLog.calories,
          protein: dailyLog.protein,
        });
      } else {
        // Check history
        const historyDay = weeklyHistory.find(d => d.date === dateKey);
        weekDays.push(historyDay || { date: dateKey, calories: 0, protein: 0 });
      }
    }
    
    return weekDays;
  }, [weeklyHistory, dailyLog]);

  const saveProfile = useCallback((data: Omit<UserProfile, 'tdee' | 'targetCalories' | 'targetProtein' | 'onboarded'>) => {
    const tdee = calculateTDEE(data.weight, data.height, data.age, data.gender);
    const newProfile: UserProfile = {
      ...data,
      tdee,
      targetCalories: tdee + 500,
      targetProtein: calculateProteinTarget(data.weight),
      onboarded: true,
    };
    setProfile(newProfile);
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(newProfile));
  }, []);

  const logFood = useCallback((name: string, calories: number, protein: number) => {
    const entry: LogEntry = {
      id: Date.now().toString(),
      name,
      calories,
      protein,
      timestamp: Date.now(),
    };

    setDailyLog(prev => {
      if (!prev) return null;
      const updated: DailyLog = {
        ...prev,
        calories: prev.calories + calories,
        protein: prev.protein + protein,
        entries: [...prev.entries, entry],
      };
      localStorage.setItem(STORAGE_KEYS.DAILY_LOG, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addRecipe = useCallback((recipe: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: Date.now().toString(),
    };
    setRecipes(prev => {
      const updated = [...prev, newRecipe];
      localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const resetDailyLog = useCallback(() => {
    const newLog: DailyLog = { date: getTodayKey(), calories: 0, protein: 0, entries: [] };
    setDailyLog(newLog);
    localStorage.setItem(STORAGE_KEYS.DAILY_LOG, JSON.stringify(newLog));
  }, []);

  const logWeight = useCallback((weight: number) => {
    const entry: WeightEntry = {
      date: getTodayKey(),
      weight,
    };
    
    setWeightLog(prev => {
      const updated = [...prev.filter(e => e.date !== entry.date), entry];
      localStorage.setItem(STORAGE_KEYS.WEIGHT_LOG, JSON.stringify(updated));
      return updated;
    });

    // Update profile weight
    if (profile) {
      const updatedProfile = {
        ...profile,
        weight,
        targetProtein: calculateProteinTarget(weight),
      };
      setProfile(updatedProfile);
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updatedProfile));
    }

    localStorage.setItem(STORAGE_KEYS.LAST_WEIGHT_CHECK, getTodayKey());
    setShowWeightCheckIn(false);
  }, [profile]);

  const dismissWeightCheckIn = useCallback(() => {
    localStorage.setItem(STORAGE_KEYS.LAST_WEIGHT_CHECK, getTodayKey());
    setShowWeightCheckIn(false);
  }, []);

  const getLastWeight = useCallback((): number | undefined => {
    if (weightLog.length === 0) return profile?.weight;
    const sorted = [...weightLog].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return sorted[0]?.weight;
  }, [weightLog, profile]);

  return {
    profile,
    dailyLog,
    recipes,
    weeklyHistory,
    weightLog,
    showWeightCheckIn,
    isLoading,
    saveProfile,
    logFood,
    addRecipe,
    resetDailyLog,
    logWeight,
    dismissWeightCheckIn,
    getLastWeight,
    getWeekData,
  };
}
