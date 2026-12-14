// 1. Derin Besin Analizi Modeli
export interface MacroNutrients {
  calories: number;
  protein: number; // gram
  carbs: number; // gram
  fat: number; // gram
  fiber?: number; // gram
}

export interface FoodAnalysis {
  id: string;
  foodName: string;
  servingSize: string;
  macros: MacroNutrients;
  bodyEffects: string[]; // Yedikten sonra vücutta oluşabilecek değişiklikler
  healthBenefits: string[]; // Nelere iyi gelir
  idealTiming: string; // Ne zaman ve hangi durumda tüketilmeli (örn: antrenman sonrası)
  warnings?: string[]; // Varsa dikkat edilmesi gerekenler (şeker/alerjen vb.)
  analyzedAt: string;
}

// 2. Kişisel Besin Defteri Modeli
export type MealType = "kahvalti" | "ogle" | "aksam" | "ara_ogun";

export interface MealLog {
  id: string;
  mealType: MealType;
  food: FoodAnalysis;
  loggedAt: string;
}

export interface DailyJournal {
  date: string; // YYYY-MM-DD formatında
  meals: MealLog[];
  dailyNotes: string; // Kullanıcının o gün hakkında aldığı özel notlar
  waterIntakeMl?: number;
}

// 3. Topluluk & Forum Modeli
export type ForumCategory = "beslenme" | "spor" | "tarif" | "tavsiye" | "genel";

export interface ForumComment {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface ForumPost {
  id: string;
  authorName: string;
  category: ForumCategory;
  title: string;
  content: string;
  likes: number;
  comments: ForumComment[];
  createdAt: string;
}
