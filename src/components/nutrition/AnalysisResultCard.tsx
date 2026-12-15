import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Theme } from "../../constants/theme";
import { FoodAnalysis } from "../../types";

interface Props {
  analysis: FoodAnalysis;
}

export function AnalysisResultCard({ analysis }: Props) {
  return (
    <View style={styles.wrapper}>
      {/* Başlık ve Kalori Özeti */}
      <View style={styles.card}>
        <Text style={styles.foodName}>{analysis.foodName}</Text>
        <Text style={styles.serving}>{analysis.servingSize}</Text>

        <View style={styles.macroGrid}>
          <View style={styles.macroItem}>
            <Text style={[styles.macroValue, { color: Theme.colors.accent }]}>
              {analysis.macros.calories}
            </Text>
            <Text style={styles.macroLabel}>kcal</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{analysis.macros.protein}g</Text>
            <Text style={styles.macroLabel}>Protein</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{analysis.macros.carbs}g</Text>
            <Text style={styles.macroLabel}>Karb</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{analysis.macros.fat}g</Text>
            <Text style={styles.macroLabel}>Yağ</Text>
          </View>
        </View>
      </View>

      {/* Vücutta Ne Değişiklik Olur? */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Ionicons
            name="pulse-outline"
            size={18}
            color={Theme.colors.accent}
          />
          <Text style={styles.sectionTitle}>Vücuttaki Etkileri</Text>
        </View>
        {analysis.bodyEffects.map((effect, index) => (
          <Text key={index} style={styles.bulletText}>
            • {effect}
          </Text>
        ))}
      </View>

      {/* Nelere İyi Gelir? */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Ionicons
            name="shield-checkmark-outline"
            size={18}
            color={Theme.colors.info}
          />
          <Text style={styles.sectionTitle}>Nelere İyi Gelir?</Text>
        </View>
        {analysis.healthBenefits.map((benefit, index) => (
          <Text key={index} style={styles.bulletText}>
            • {benefit}
          </Text>
        ))}
      </View>

      {/* Ne Zaman ve Nasıl Tüketilmeli? */}
      <View style={styles.card}>
        <View style={styles.sectionHeader}>
          <Ionicons
            name="time-outline"
            size={18}
            color={Theme.colors.warning}
          />
          <Text style={styles.sectionTitle}>İdeal Tüketim Zamanı</Text>
        </View>
        <Text style={styles.bodyText}>{analysis.idealTiming}</Text>
      </View>

      {/* Varsa Uyarılar */}
      {analysis.warnings && analysis.warnings.length > 0 && (
        <View style={[styles.card, styles.warningCard]}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="alert-circle-outline"
              size={18}
              color={Theme.colors.danger}
            />
            <Text style={[styles.sectionTitle, { color: Theme.colors.danger }]}>
              Dikkat Edilmesi Gerekenler
            </Text>
          </View>
          {analysis.warnings.map((warning, index) => (
            <Text key={index} style={styles.bulletText}>
              • {warning}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: Theme.spacing.md,
    gap: Theme.spacing.md,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.md,
  },
  warningCard: {
    borderColor: "rgba(248, 113, 113, 0.35)",
  },
  foodName: {
    fontSize: 20,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
  },
  serving: {
    fontSize: 13,
    color: Theme.colors.textMuted,
    marginTop: 2,
    marginBottom: Theme.spacing.md,
  },
  macroGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: Theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  macroItem: {
    alignItems: "center",
    flex: 1,
  },
  macroValue: {
    fontSize: 18,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
  },
  macroLabel: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
  },
  bulletText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 21,
    marginBottom: 6,
  },
  bodyText: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 21,
  },
});
