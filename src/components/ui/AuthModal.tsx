import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    ActivityIndicator,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Theme } from "../../constants/theme";
import { useAuth } from "../../context/AuthContext";
import { isSupabaseConfigured } from "../../services/supabase";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function AuthModal({ visible, onClose }: Props) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setErrorMsg("");
    setSubmitting(true);
    try {
      if (mode === "login") {
        await signIn(email, password);
      } else {
        await signUp(email, password, displayName);
      }
      setEmail("");
      setPassword("");
      setDisplayName("");
      onClose();
    } catch (err: any) {
      setErrorMsg(err?.message || "İşlem başarısız oldu.");
    } finally {
      setSubmitting(false);
    }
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
            <Text style={styles.title}>
              {mode === "login" ? "Hesabına Giriş Yap" : "Yeni Hesap Oluştur"}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} color={Theme.colors.textMuted} />
            </TouchableOpacity>
          </View>

          {!isSupabaseConfigured && (
            <Text style={styles.demoInfo}>
              Yerel Mod: Supabase anahtarları henüz girilmediği için oturum
              cihazda tutulacak.
            </Text>
          )}

          {mode === "register" && (
            <TextInput
              style={styles.input}
              placeholder="Adın veya kullanıcı adın"
              placeholderTextColor={Theme.colors.textMuted}
              value={displayName}
              onChangeText={setDisplayName}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="E-posta adresin"
            placeholderTextColor={Theme.colors.textMuted}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Şifre (en az 6 karakter)"
            placeholderTextColor={Theme.colors.textMuted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          <TouchableOpacity
            style={[styles.primaryBtn, submitting && styles.disabledBtn]}
            onPress={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color={Theme.colors.background} />
            ) : (
              <Text style={styles.primaryBtnText}>
                {mode === "login" ? "Giriş Yap" : "Kayıt Ol"}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchBtn}
            onPress={() => {
              setMode(mode === "login" ? "register" : "login");
              setErrorMsg("");
            }}
          >
            <Text style={styles.switchText}>
              {mode === "login"
                ? "Hesabın yok mu? Kayıt ol"
                : "Zaten hesabın var mı? Giriş yap"}
            </Text>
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
  demoInfo: {
    fontSize: 12,
    color: Theme.colors.info,
    backgroundColor: "rgba(56, 189, 248, 0.1)",
    padding: 10,
    borderRadius: Theme.radius.sm,
    marginBottom: Theme.spacing.md,
    lineHeight: 17,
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
  errorText: {
    color: Theme.colors.danger,
    fontSize: 13,
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: Theme.colors.accent,
    borderRadius: Theme.radius.md,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  disabledBtn: {
    opacity: 0.6,
  },
  primaryBtnText: {
    color: Theme.colors.background,
    fontSize: 15,
    fontWeight: "700",
  },
  switchBtn: {
    marginTop: Theme.spacing.md,
    alignItems: "center",
  },
  switchText: {
    color: Theme.colors.textSecondary,
    fontSize: 13,
  },
});
