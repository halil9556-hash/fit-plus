import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { DailyJournal, FoodAnalysis, MealLog, MealType } from "../types";

const STORAGE_KEY = "@fitplus_journals_v1";

// Bugünün tarihini YYYY-MM-DD formatında döndürür
export function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface JournalContextValue {
  journals: Record<string, DailyJournal>;
  getJournal: (date: string) => DailyJournal;
  addMeal: (date: string, mealType: MealType, food: FoodAnalysis) => void;
  removeMeal: (date: string, mealId: string) => void;
  updateDailyNotes: (date: string, notes: string) => void;
}

const JournalContext = createContext<JournalContextValue | undefined>(
  undefined,
);

export function JournalProvider({ children }: { children: React.ReactNode }) {
  const [journals, setJournals] = useState<Record<string, DailyJournal>>({});
  const [loaded, setLoaded] = useState(false);

  // Uygulama açıldığında kayıtlı defterleri yükle
  useEffect(() => {
    const loadData = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setJournals(JSON.parse(raw));
        }
      } catch (e) {
        console.warn("Defter verileri yüklenemedi:", e);
      } finally {
        setLoaded(true);
      }
    };
    loadData();
  }, []);

  // Defter her değiştiğinde telefon hafızasına kaydet
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(journals)).catch((e) =>
      console.warn("Defter kaydedilemedi:", e),
    );
  }, [journals, loaded]);

  const getJournal = (date: string): DailyJournal => {
    return (
      journals[date] || {
        date,
        meals: [],
        dailyNotes: "",
      }
    );
  };

  const addMeal = (date: string, mealType: MealType, food: FoodAnalysis) => {
    const newMeal: MealLog = {
      id: Date.now().toString(),
      mealType,
      food,
      loggedAt: new Date().toISOString(),
    };

    setJournals((prev) => {
      const current = prev[date] || { date, meals: [], dailyNotes: "" };
      return {
        ...prev,
        [date]: {
          ...current,
          meals: [newMeal, ...current.meals],
        },
      };
    });
  };

  const removeMeal = (date: string, mealId: string) => {
    setJournals((prev) => {
      const current = prev[date];
      if (!current) return prev;
      return {
        ...prev,
        [date]: {
          ...current,
          meals: current.meals.filter((m) => m.id !== mealId),
        },
      };
    });
  };

  const updateDailyNotes = (date: string, notes: string) => {
    setJournals((prev) => {
      const current = prev[date] || { date, meals: [], dailyNotes: "" };
      return {
        ...prev,
        [date]: {
          ...current,
          dailyNotes: notes,
        },
      };
    });
  };

  return (
    <JournalContext.Provider
      value={{ journals, getJournal, addMeal, removeMeal, updateDailyNotes }}
    >
      {children}
    </JournalContext.Provider>
  );
}

export function useJournal() {
  const ctx = useContext(JournalContext);
  if (!ctx) {
    throw new Error("useJournal sadece JournalProvider içinde kullanılabilir.");
  }
  return ctx;
}
