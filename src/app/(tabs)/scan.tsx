import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "../../constants/theme";

export default function ScanScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Besin Analizi</Text>
      <Text style={styles.subtitle}>
        Sadece kalori değil; vücuttaki etkisi, faydaları ve ideal tüketim zamanı
      </Text>

      <View style={styles.scanBox}>
        <Ionicons name="camera-outline" size={44} color={Theme.colors.accent} />
        <Text style={styles.scanTitle}>Fotoğraf Çek veya Besin Yaz</Text>
        <Text style={styles.scanHint}>
          3. günde buraya kamera tarama ve yapay zeka derin analiz modülü
          bağlanacak.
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
  scanBox: {
    flex: 1,
    maxHeight: 280,
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: Theme.radius.lg,
    justifyContent: "center",
    alignItems: "center",
    padding: Theme.spacing.lg,
  },
  scanTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
    marginTop: Theme.spacing.md,
  },
  scanHint: {
    fontSize: 13,
    color: Theme.colors.textMuted,
    textAlign: "center",
    marginTop: Theme.spacing.sm,
    lineHeight: 19,
  },
});
