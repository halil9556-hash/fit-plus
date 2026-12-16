import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Theme } from "../../constants/theme";
import { ForumCategory } from "../../types";

const CATEGORIES: { key: ForumCategory; label: string }[] = [
  { key: "beslenme", label: "Beslenme" },
  { key: "spor", label: "Spor" },
  { key: "tarif", label: "Tarif" },
  { key: "tavsiye", label: "Tavsiye" },
  { key: "genel", label: "Genel" },
];

interface Props {
  visible: boolean;
  onClose: () => void;
  onSubmit: (category: ForumCategory, title: string, content: string) => void;
}

export function CreatePostModal({ visible, onClose, onSubmit }: Props) {
  const [category, setCategory] = useState<ForumCategory>("beslenme");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePublish = () => {
    if (title.trim().length < 4) {
      setErrorMsg("Başlık en az 4 karakter olmalı.");
      return;
    }
    if (content.trim().length < 10) {
      setErrorMsg("Konu içeriği en az 10 karakter olmalı.");
      return;
    }

    onSubmit(category, title, content);
    setTitle("");
    setContent("");
    setErrorMsg("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Yeni Konu Aç</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} color={Theme.colors.textMuted} />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Kategori</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.key;
              return (
                <TouchableOpacity
                  key={cat.key}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setCategory(cat.key)}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.label}>Başlık</Text>
          <TextInput
            style={styles.input}
            placeholder="Örn: Sabah aç karnına kardiyo önerir misiniz?"
            placeholderTextColor={Theme.colors.textMuted}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>İçerik</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            placeholder="Deneyimini, sorunun detaylarını veya tavsiyeni yaz..."
            placeholderTextColor={Theme.colors.textMuted}
            value={content}
            onChangeText={setContent}
          />

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          <TouchableOpacity style={styles.publishBtn} onPress={handlePublish}>
            <Ionicons
              name="paper-plane-outline"
              size={17}
              color={Theme.colors.background}
            />
            <Text style={styles.publishBtnText}>Paylaş</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.72)",
    justifyContent: "center",
    padding: Theme.spacing.md,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.lg,
    padding: Theme.spacing.lg,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Theme.spacing.md,
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: Theme.colors.textSecondary,
    marginBottom: 6,
  },
  chipRow: {
    gap: 8,
    marginBottom: Theme.spacing.md,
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
  input: {
    backgroundColor: Theme.colors.surfaceElevated,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    color: Theme.colors.textPrimary,
    fontSize: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  textArea: {
    minHeight: 100,
  },
  errorText: {
    color: Theme.colors.danger,
    fontSize: 13,
    marginBottom: 12,
  },
  publishBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Theme.colors.accent,
    borderRadius: Theme.radius.md,
    paddingVertical: 14,
  },
  publishBtnText: {
    color: Theme.colors.background,
    fontSize: 15,
    fontWeight: "700",
  },
});
