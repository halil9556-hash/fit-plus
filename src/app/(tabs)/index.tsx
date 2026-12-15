import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Günlük Özet</Text>
      <Text style={styles.subtitle}>Bugünkü beslenme ve denge durumun</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Alınan Kalori</Text>
        <Text style={styles.calorieValue}>
          0 <Text style={styles.calorieUnit}>/ 2200 kcal</Text>
        </Text>

        <View style={styles.macroRow}>
          <View style={styles.macroBox}>
            <Text style={styles.macroLabel}>Protein</Text>
            <Text style={styles.macroValue}>0g</Text>
          </View>
          <View style={styles.macroBox}>
            <Text style={styles.macroLabel}>Karb</Text>
            <Text style={styles.macroValue}>0g</Text>
          </View>
          <View style={styles.macroBox}>
            <Text style={styles.macroLabel}>Yağ</Text>
            <Text style={styles.macroValue}>0g</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Günün Vücut Notu</Text>
        <Text style={styles.placeholderText}>
          Henüz bir besin taratmadın. Yediklerini ekledikçe vücuduna etkileri
          burada özetlenecek.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    padding: Theme.spacing.md,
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
    marginBottom: Theme.spacing.lg,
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
});
