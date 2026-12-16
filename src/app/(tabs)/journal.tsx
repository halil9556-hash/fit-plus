import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";
import { getTodayKey, useJournal } from "../../context/JournalContext";
import { MealType } from "../../types";

const MEAL_LABELS: Record<MealType, string> = {
  kahvalti: "Kahvaltı",
  ogle: "Öğle",
  aksam: "Akşam",
  ara_ogun: "Ara Öğün",
};

function shiftDate(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d + days);
  const ny = date.getFullYear();
  const nm = String(date.getMonth() + 1).padStart(2, "0");
  const nd = String(date.getDate()).padStart(2, "0");
  return `${ny}-${nm}-${nd}`;
}

export default function JournalScreen() {
  const [selectedDate, setSelectedDate] = useState(getTodayKey());
  const { getJournal, removeMeal, updateDailyNotes } = useJournal();

  const journal = getJournal(selectedDate);
  const [noteText, setNoteText] = useState(journal.dailyNotes);
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Tarih değiştikçe o günün notunu kutuya getir
  useEffect(() => {
    setNoteText(journal.dailyNotes);
    setSavedFeedback(false);
  }, [selectedDate, journal.dailyNotes]);

  const totals = journal.meals.reduce(
    (acc, item) => ({
      calories: acc.calories + item.food.macros.calories,
      protein: acc.protein + item.food.macros.protein,
      carbs: acc.carbs + item.food.macros.carbs,
      fat: acc.fat + item.food.macros.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  const handleSaveNote = () => {
    updateDailyNotes(selectedDate, noteText.trim());
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const confirmDelete = (mealId: string, foodName: string) => {
    Alert.alert("Öğünü Sil", `"${foodName}" kaydını silmek istiyor musun?`, [
      { text: "Vazgeç", style: "cancel" },
      {
        text: "Sil",
        style: "destructive",
        onPress: () => removeMeal(selectedDate, mealId),
      },
    ]);
  };

  const isToday = selectedDate === getTodayKey();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.header}>Besin Defteri</Text>
        <Text style={styles.subtitle}>
          Günlük öğün kayıtların ve kendine aldığın notlar
        </Text>

        {/* Tarih Seçici */}
        <View style={styles.dateBar}>
          <TouchableOpacity
            style={styles.dateBtn}
            onPress={() => setSelectedDate((d) => shiftDate(d, -1))}
          >
            <Ionicons
              name="chevron-back"
              size={20}
              color={Theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <View style={styles.dateCenter}>
            <Text style={styles.dateText}>{selectedDate}</Text>
            {isToday && <Text style={styles.todayTag}>Bugün</Text>}
          </View>

          <TouchableOpacity
            style={styles.dateBtn}
            onPress={() => setSelectedDate((d) => shiftDate(d, 1))}
          >
            <Ionicons
              name="chevron-forward"
              size={20}
              color={Theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        {/* Günlük Toplam Barı */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryVal, { color: Theme.colors.accent }]}>
              {totals.calories}
            </Text>
            <Text style={styles.summaryLbl}>kcal</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryVal}>{totals.protein}g</Text>
            <Text style={styles.summaryLbl}>Protein</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryVal}>{totals.carbs}g</Text>
            <Text style={styles.summaryLbl}>Karb</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryVal}>{totals.fat}g</Text>
            <Text style={styles.summaryLbl}>Yağ</Text>
          </View>
        </View>

        {/* Kayıtlı Öğünler */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Öğünler ({journal.meals.length})
          </Text>

          {journal.meals.length === 0 ? (
            <Text style={styles.emptyText}>
              Bu tarih için kayıtlı öğün yok. "Tara" sekmesinden besin analiz
              edip deftere ekleyebilirsin.
            </Text>
          ) : (
            journal.meals.map((meal) => (
              <View key={meal.id} style={styles.mealRow}>
                <View style={styles.mealInfo}>
                  <View style={styles.mealHeader}>
                    <View style={styles.mealBadge}>
                      <Text style={styles.mealBadgeText}>
                        {MEAL_LABELS[meal.mealType]}
                      </Text>
                    </View>
                    <Text style={styles.mealCal}>
                      {meal.food.macros.calories} kcal
                    </Text>
                  </View>
                  <Text style={styles.mealName}>{meal.food.foodName}</Text>
                  <Text style={styles.mealMacros}>
                    P: {meal.food.macros.protein}g • K: {meal.food.macros.carbs}
                    g • Y: {meal.food.macros.fat}g
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => confirmDelete(meal.id, meal.food.foodName)}
                  style={styles.deleteBtn}
                >
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color={Theme.colors.textMuted}
                  />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        {/* Günün Notu */}
        <View style={styles.card}>
          <View style={styles.noteHeader}>
            <Text style={styles.sectionTitle}>Günün Notu</Text>
            {savedFeedback && <Text style={styles.savedText}>Kaydedildi</Text>}
          </View>

          <TextInput
            style={styles.noteInput}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            placeholder="Bugün nasıl hissettin? Antrenman performansı, uyku veya beslenme notlarını yaz..."
            placeholderTextColor={Theme.colors.textMuted}
            value={noteText}
            onChangeText={setNoteText}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={handleSaveNote}>
            <Ionicons
              name="checkmark-outline"
              size={18}
              color={Theme.colors.background}
            />
            <Text style={styles.saveBtnText}>Notu Kaydet</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  scroll: {
    padding: Theme.spacing.md,
    paddingBottom: 40,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    marginTop: 4,
    marginBottom: Theme.spacing.md,
  },
  dateBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: 8,
    marginBottom: Theme.spacing.md,
  },
  dateBtn: {
    padding: 8,
  },
  dateCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dateText: {
    fontSize: 15,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
  },
  todayTag: {
    fontSize: 11,
    fontWeight: "600",
    color: Theme.colors.accent,
    backgroundColor: Theme.colors.accentSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.full,
  },
  summaryRow: {
    flexDirection: "row",
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    paddingVertical: 14,
    marginBottom: Theme.spacing.md,
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  summaryVal: {
    fontSize: 17,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
  },
  summaryLbl: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    marginTop: 2,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 14,
    color: Theme.colors.textMuted,
    lineHeight: 20,
  },
  mealRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  mealInfo: {
    flex: 1,
  },
  mealHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  mealBadge: {
    backgroundColor: Theme.colors.surfaceElevated,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Theme.radius.sm,
  },
  mealBadgeText: {
    fontSize: 11,
    color: Theme.colors.info,
    fontWeight: "600",
  },
  mealCal: {
    fontSize: 13,
    fontWeight: "600",
    color: Theme.colors.accent,
  },
  mealName: {
    fontSize: 15,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
  },
  mealMacros: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    marginTop: 2,
  },
  deleteBtn: {
    padding: 8,
  },
  noteHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  savedText: {
    fontSize: 12,
    fontWeight: "600",
    color: Theme.colors.accent,
    marginBottom: 12,
  },
  noteInput: {
    backgroundColor: Theme.colors.surfaceElevated,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.sm,
    color: Theme.colors.textPrimary,
    fontSize: 14,
    padding: 12,
    minHeight: 100,
    marginBottom: 12,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: Theme.colors.accent,
    borderRadius: Theme.radius.sm,
    paddingVertical: 12,
  },
  saveBtnText: {
    color: Theme.colors.background,
    fontSize: 14,
    fontWeight: "700",
  },
});
