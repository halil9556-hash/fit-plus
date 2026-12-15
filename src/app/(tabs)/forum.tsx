import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";

export default function ForumScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Topluluk</Text>
      <Text style={styles.subtitle}>
        Sporcular ve sağlıklı beslenenlerden tavsiyeler
      </Text>

      <View style={styles.postCard}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Beslenme</Text>
        </View>
        <Text style={styles.postTitle}>
          Antrenman sonrası en verimli öğün öneriniz?
        </Text>
        <Text style={styles.postPreview}>
          6. günde burası gerçek kullanıcı gönderileri, kategoriler ve yorum
          akışıyla dolacak.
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
  postCard: {
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.md,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: Theme.colors.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Theme.radius.full,
    marginBottom: 10,
  },
  badgeText: {
    color: Theme.colors.accent,
    fontSize: 12,
    fontWeight: "600",
  },
  postTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
    marginBottom: 6,
  },
  postPreview: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
  },
});
