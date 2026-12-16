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
import { CreatePostModal } from "../../components/forum/CreatePostModal";
import { PostCard } from "../../components/forum/PostCard";
import { Theme } from "../../constants/theme";
import { useAuth } from "../../context/AuthContext";
import { useForum } from "../../context/ForumContext";
import { ForumCategory } from "../../types";

const FILTERS: { key: ForumCategory | "tumu"; label: string }[] = [
  { key: "tumu", label: "Tümü" },
  { key: "beslenme", label: "Beslenme" },
  { key: "spor", label: "Spor" },
  { key: "tarif", label: "Tarif" },
  { key: "tavsiye", label: "Tavsiye" },
  { key: "genel", label: "Genel" },
];

export default function ForumScreen() {
  const { posts, likedPostIds, addPost, toggleLike, addComment } = useForum();
  const { user } = useAuth();
  const [selectedFilter, setSelectedFilter] = useState<ForumCategory | "tumu">(
    "tumu",
  );
  const [modalVisible, setModalVisible] = useState(false);

  const authorName = user?.displayName || "Misafir Sporcu";

  const filteredPosts =
    selectedFilter === "tumu"
      ? posts
      : posts.filter((post) => post.category === selectedFilter);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Başlık ve Yeni Konu Butonu */}
        <View style={styles.topRow}>
          <View style={styles.titleBox}>
            <Text style={styles.header}>Topluluk</Text>
            <Text style={styles.subtitle}>
              Sporcular ve sağlıklı beslenenlerden tavsiyeler
            </Text>
          </View>

          <TouchableOpacity
            style={styles.newBtn}
            onPress={() => setModalVisible(true)}
          >
            <Ionicons name="add" size={18} color={Theme.colors.background} />
            <Text style={styles.newBtnText}>Konu Aç</Text>
          </TouchableOpacity>
        </View>

        {/* Kategori Filtreleri */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((f) => {
            const active = selectedFilter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                style={[styles.filterChip, active && styles.filterChipActive]}
                onPress={() => setSelectedFilter(f.key)}
              >
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Gönderi Akışı */}
        {filteredPosts.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              Bu kategoride henüz gönderi yok. İlk konuyu sen başlatabilirsin.
            </Text>
          </View>
        ) : (
          filteredPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              isLiked={likedPostIds.includes(post.id)}
              onToggleLike={() => toggleLike(post.id)}
              onAddComment={(content) =>
                addComment(post.id, authorName, content)
              }
            />
          ))
        )}
      </ScrollView>

      <CreatePostModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={(category, title, content) =>
          addPost({ authorName, category, title, content })
        }
      />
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
    marginBottom: Theme.spacing.md,
  },
  titleBox: {
    flex: 1,
    paddingRight: 10,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
    marginTop: 4,
  },
  newBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Theme.colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: Theme.radius.full,
  },
  newBtnText: {
    color: Theme.colors.background,
    fontSize: 13,
    fontWeight: "700",
  },
  filterRow: {
    gap: 8,
    marginBottom: Theme.spacing.md,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Theme.radius.full,
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  filterChipActive: {
    backgroundColor: Theme.colors.accentSoft,
    borderColor: Theme.colors.accent,
  },
  filterText: {
    fontSize: 13,
    color: Theme.colors.textSecondary,
  },
  filterTextActive: {
    color: Theme.colors.accent,
    fontWeight: "600",
  },
  emptyBox: {
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.lg,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: Theme.colors.textMuted,
    textAlign: "center",
  },
});
