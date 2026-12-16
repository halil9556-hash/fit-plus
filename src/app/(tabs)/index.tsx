import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthModal } from "../../components/ui/AuthModal";
import { Theme } from "../../constants/theme";
import { useAuth } from "../../context/AuthContext";
import { getTodayKey, useJournal } from "../../context/JournalContext";

const DAILY_CALORIE_GOAL = 2200;

export default function HomeScreen() {
  const { getJournal } = useJournal();
  const { user, signOut } = useAuth();
  const [authVisible, setAuthVisible] = useState(false);

  const todayJournal = getJournal(getTodayKey());

  const totals = todayJournal.meals.reduce(
    (acc, item) => ({
      calories: acc.calories + item.food.macros.calories,
      protein: acc.protein + item.food.macros.protein,
      carbs: acc.carbs + item.food.macros.carbs,
      fat: acc.fat + item.food.macros.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  const progressPercent = Math.min(
    100,
    Math.round((totals.calories / DAILY_CALORIE_GOAL) * 100),
  );
  const recentEffects = todayJournal.meals
    .flatMap((m) => m.food.bodyEffects)
    .slice(0, 3);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Üst Başlık ve Hesap Butonu */}
        <View style={styles.topRow}>
          <View>
            <Text style={styles.header}>
              {user ? `Merhaba, ${user.displayName}` : "Günlük Özet"}
            </Text>
            <Text style={styles.subtitle}>
              Bugünkü beslenme ve denge durumun
            </Text>
          </View>

          {user ? (
            <TouchableOpacity style={styles.accountBtn} onPress={signOut}>
              <Ionicons
                name="log-out-outline"
                size={18}
                color={Theme.colors.textSecondary}
              />
              <Text style={styles.accountBtnText}>Çıkış</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.accountBtn, styles.loginBtn]}
              onPress={() => setAuthVisible(true)}
            >
              <Ionicons
                name="person-outline"
                size={16}
                color={Theme.colors.accent}
              />
              <Text
                style={[styles.accountBtnText, { color: Theme.colors.accent }]}
              >
                Giriş
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Kalori ve Makro Kartı */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Alınan Kalori</Text>
          <Text style={styles.calorieValue}>
            {totals.calories}{" "}
            <Text style={styles.calorieUnit}>/ {DAILY_CALORIE_GOAL} kcal</Text>
          </Text>

          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${progressPercent}%` }]}
            />
          </View>

          <View style={styles.macroRow}>
            <View style={styles.macroBox}>
              <Text style={styles.macroLabel}>Protein</Text>
              <Text style={styles.macroValue}>{totals.protein}g</Text>
            </View>
            <View style={styles.macroBox}>
              <Text style={styles.macroLabel}>Karb</Text>
              <Text style={styles.macroValue}>{totals.carbs}g</Text>
            </View>
            <View style={styles.macroBox}>
              <Text style={styles.macroLabel}>Yağ</Text>
              <Text style={styles.macroValue}>{totals.fat}g</Text>
            </View>
          </View>
        </View>

        {/* Günün Vücut Özeti */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bugünkü Vücut Etkileri</Text>
          {recentEffects.length === 0 ? (
            <Text style={styles.placeholderText}>
              Henüz bir besin kaydetmedin. Yediklerini deftere ekledikçe
              vücuduna etkileri burada özetlenecek.
            </Text>
          ) : (
            recentEffects.map((effect, idx) => (
              <Text key={idx} style={styles.bulletText}>
                • {effect}
              </Text>
            ))
          )}
        </View>

        {/* Günün Notu Önizleme */}
        {todayJournal.dailyNotes.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Bugünün Notu</Text>
            <Text style={styles.placeholderText}>
              {todayJournal.dailyNotes}
            </Text>
          </View>
        )}
      </ScrollView>

      <AuthModal visible={authVisible} onClose={() => setAuthVisible(false)} />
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
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Theme.spacing.lg,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginTop: 4,
  },
  accountBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.full,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  loginBtn: {
    borderColor: Theme.colors.accent,
    backgroundColor: Theme.colors.accentSoft,
  },
  accountBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: Theme.colors.textSecondary,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  cardLabel: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
    marginBottom: 8,
  },
  calorieValue: {
    fontSize: 32,
    fontWeight: "700",
    color: Theme.colors.accent,
    marginVertical: 8,
  },
  calorieUnit: {
    fontSize: 15,
    fontWeight: "400",
    color: Theme.colors.textMuted,
  },
  progressTrack: {
    height: 8,
    backgroundColor: Theme.colors.surfaceElevated,
    borderRadius: Theme.radius.full,
    overflow: "hidden",
    marginBottom: Theme.spacing.sm,
  },
  progressFill: {
    height: "100%",
    backgroundColor: Theme.colors.accent,
    borderRadius: Theme.radius.full,
  },
  macroRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Theme.spacing.sm,
    paddingTop: Theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  macroBox: {
    alignItems: "center",
    flex: 1,
  },
  macroLabel: {
    fontSize: 12,
    color: Theme.colors.textMuted,
  },
  macroValue: {
    fontSize: 16,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
    marginTop: 2,
  },
  placeholderText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
  },
  bulletText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 21,
    marginBottom: 6,
  },
});
