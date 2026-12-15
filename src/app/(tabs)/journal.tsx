import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";

export default function JournalScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Besin Defteri</Text>
      <Text style={styles.subtitle}>
        Günlük öğün kayıtların ve kişisel notların
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Bugünün Öğünleri</Text>
        <Text style={styles.emptyText}>Henüz kayıtlı bir öğün yok.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Günün Notu</Text>
        <Text style={styles.emptyText}>
          Enerji seviyen, antrenman durumun veya beslenme notların 4. günde
          buraya eklenecek.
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Theme.colors.textMuted,
    lineHeight: 20,
  },
});
