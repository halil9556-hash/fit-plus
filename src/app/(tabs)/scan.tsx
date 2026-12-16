import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AnalysisResultCard } from "../../components/nutrition/AnalysisResultCard";
import { Theme } from "../../constants/theme";
import { getTodayKey, useJournal } from "../../context/JournalContext";
import { analyzeFood } from "../../services/aiService";
import { FoodAnalysis, MealType } from "../../types";

const MEAL_OPTIONS: { key: MealType; label: string }[] = [
  { key: "kahvalti", label: "Kahvaltı" },
  { key: "ogle", label: "Öğle" },
  { key: "aksam", label: "Akşam" },
  { key: "ara_ogun", label: "Ara Öğün" },
];

export default function ScanScreen() {
  const { addMeal } = useJournal();
  const [foodQuery, setFoodQuery] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FoodAnalysis | null>(null);
  const [selectedMeal, setSelectedMeal] = useState<MealType>("ogle");
  const [addedToJournal, setAddedToJournal] = useState(false);

  const pickImage = async (useCamera: boolean) => {
    try {
      const permission = useCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "İzin Gerekli",
          "Devam etmek için kamera veya galeri izni vermelisin.",
        );
        return;
      }

      const pickerResult = useCamera
        ? await ImagePicker.launchCameraAsync({
            mediaTypes: ["images"],
            quality: 0.6,
            base64: true,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            quality: 0.6,
            base64: true,
          });

      if (!pickerResult.canceled && pickerResult.assets[0]) {
        const asset = pickerResult.assets[0];
        setImageUri(asset.uri);
        setImageBase64(asset.base64 ?? undefined);
      }
    } catch {
      Alert.alert("Hata", "Fotoğraf alınırken bir sorun oluştu.");
    }
  };

  const handleAnalyze = async () => {
    if (!foodQuery.trim() && !imageBase64) {
      Alert.alert("Bilgi Eksik", "Lütfen bir besin adı yaz veya fotoğraf seç.");
      return;
    }

    setLoading(true);
    setResult(null);
    setAddedToJournal(false);
    try {
      const analysis = await analyzeFood({
        text: foodQuery.trim() || undefined,
        imageBase64,
      });
      setResult(analysis);
    } catch (error: any) {
      Alert.alert("Analiz Hatası", error?.message || "Besin analiz edilemedi.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToJournal = () => {
    if (!result) return;
    addMeal(getTodayKey(), selectedMeal, result);
    setAddedToJournal(true);
  };

  const clearSelection = () => {
    setFoodQuery("");
    setImageUri(null);
    setImageBase64(undefined);
    setResult(null);
    setAddedToJournal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.header}>Besin Analizi</Text>
        <Text style={styles.subtitle}>
          Kaloriden fazlası: vücuttaki etkileri, faydaları ve ideal zamanlama
        </Text>

        <View style={styles.inputBox}>
          <TextInput
            style={styles.input}
            placeholder="Örn: 1 kase yulaf ezmesi ve muz..."
            placeholderTextColor={Theme.colors.textMuted}
            value={foodQuery}
            onChangeText={setFoodQuery}
          />
          {(foodQuery.length > 0 || imageUri) && (
            <TouchableOpacity onPress={clearSelection} style={styles.clearBtn}>
              <Ionicons
                name="close-circle"
                size={20}
                color={Theme.colors.textMuted}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.photoActions}>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => pickImage(true)}
          >
            <Ionicons
              name="camera-outline"
              size={18}
              color={Theme.colors.textPrimary}
            />
            <Text style={styles.secondaryBtnText}>Fotoğraf Çek</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => pickImage(false)}
          >
            <Ionicons
              name="image-outline"
              size={18}
              color={Theme.colors.textPrimary}
            />
            <Text style={styles.secondaryBtnText}>Galeriden Seç</Text>
          </TouchableOpacity>
        </View>

        {imageUri && (
          <Image
            source={{ uri: imageUri }}
            style={styles.previewImage}
            resizeMode="cover"
          />
        )}

        <TouchableOpacity
          style={[styles.primaryBtn, loading && styles.disabledBtn]}
          onPress={handleAnalyze}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={Theme.colors.background} />
          ) : (
            <>
              <Ionicons
                name="sparkles-outline"
                size={18}
                color={Theme.colors.background}
              />
              <Text style={styles.primaryBtnText}>Derin Analiz Yap</Text>
            </>
          )}
        </TouchableOpacity>

        {result && (
          <>
            <AnalysisResultCard analysis={result} />

            {/* Deftere Ekleme Alanı */}
            <View style={styles.logCard}>
              <Text style={styles.logTitle}>Bugünün Defterine Ekle</Text>
              <View style={styles.mealChips}>
                {MEAL_OPTIONS.map((opt) => {
                  const active = selectedMeal === opt.key;
                  return (
                    <TouchableOpacity
                      key={opt.key}
                      style={[styles.chip, active && styles.chipActive]}
                      onPress={() => setSelectedMeal(opt.key)}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          active && styles.chipTextActive,
                        ]}
                      >
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <TouchableOpacity
                style={[styles.addBtn, addedToJournal && styles.addedBtn]}
                onPress={handleAddToJournal}
                disabled={addedToJournal}
              >
                <Ionicons
                  name={
                    addedToJournal ? "checkmark-circle" : "add-circle-outline"
                  }
                  size={18}
                  color={
                    addedToJournal
                      ? Theme.colors.accent
                      : Theme.colors.background
                  }
                />
                <Text
                  style={[
                    styles.addBtnText,
                    addedToJournal && styles.addedBtnText,
                  ]}
                >
                  {addedToJournal ? "Deftere Eklendi" : "Deftere Kaydet"}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  scrollContent: {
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
    marginBottom: Theme.spacing.lg,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    paddingHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
  },
  input: {
    flex: 1,
    color: Theme.colors.textPrimary,
    fontSize: 15,
    paddingVertical: 14,
  },
  clearBtn: {
    paddingLeft: 8,
  },
  photoActions: {
    flexDirection: "row",
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.md,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Theme.colors.surfaceElevated,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    paddingVertical: 12,
  },
  secondaryBtnText: {
    color: Theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: "500",
  },
  previewImage: {
    width: "100%",
    height: 190,
    borderRadius: Theme.radius.md,
    marginBottom: Theme.spacing.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Theme.colors.accent,
    borderRadius: Theme.radius.md,
    paddingVertical: 15,
  },
  disabledBtn: {
    opacity: 0.6,
  },
  primaryBtnText: {
    color: Theme.colors.background,
    fontSize: 15,
    fontWeight: "700",
  },
  logCard: {
    marginTop: Theme.spacing.md,
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.md,
  },
  logTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Theme.colors.textPrimary,
    marginBottom: 12,
  },
  mealChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Theme.radius.full,
    backgroundColor: Theme.colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  chipActive: {
    backgroundColor: Theme.colors.accentSoft,
    borderColor: Theme.colors.accent,
  },
  chipText: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
  },
  chipTextActive: {
    color: Theme.colors.accent,
    fontWeight: "600",
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Theme.colors.info,
    borderRadius: Theme.radius.md,
    paddingVertical: 13,
  },
  addedBtn: {
    backgroundColor: Theme.colors.accentSoft,
    borderWidth: 1,
    borderColor: Theme.colors.accent,
  },
  addBtnText: {
    color: Theme.colors.background,
    fontSize: 14,
    fontWeight: "700",
  },
  addedBtnText: {
    color: Theme.colors.accent,
  },
});
