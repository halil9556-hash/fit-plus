import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { Theme } from "../../constants/theme";
import { ForumCategory, ForumPost } from "../../types";

const CATEGORY_LABELS: Record<ForumCategory, string> = {
  beslenme: "Beslenme",
  spor: "Spor",
  tarif: "Tarif",
  tavsiye: "Tavsiye",
  genel: "Genel",
};

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("tr-TR", { day: "2-digit", month: "short" });
}

interface Props {
  post: ForumPost;
  isLiked: boolean;
  onToggleLike: () => void;
  onAddComment: (content: string) => void;
}

export function PostCard({ post, isLiked, onToggleLike, onAddComment }: Props) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    onAddComment(commentText);
    setCommentText("");
  };

  return (
    <View style={styles.card}>
      {/* Üst Bilgi: Kategori, Yazar, Tarih */}
      <View style={styles.metaRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{CATEGORY_LABELS[post.category]}</Text>
        </View>
        <Text style={styles.authorText}>
          {post.authorName} • {formatShortDate(post.createdAt)}
        </Text>
      </View>

      {/* Başlık ve İçerik */}
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.content}>{post.content}</Text>

      {/* Beğeni ve Yorum Butonları */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={onToggleLike}>
          <Ionicons
            name={isLiked ? "heart" : "heart-outline"}
            size={18}
            color={isLiked ? Theme.colors.danger : Theme.colors.textMuted}
          />
          <Text
            style={[
              styles.actionText,
              isLiked && { color: Theme.colors.danger },
            ]}
          >
            {post.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => setShowComments((prev) => !prev)}
        >
          <Ionicons
            name="chatbubble-outline"
            size={17}
            color={Theme.colors.textMuted}
          />
          <Text style={styles.actionText}>{post.comments.length} Yorum</Text>
        </TouchableOpacity>
      </View>

      {/* Açılır Yorum Alanı */}
      {showComments && (
        <View style={styles.commentsBox}>
          {post.comments.length === 0 ? (
            <Text style={styles.noComments}>İlk yorumu sen yaz.</Text>
          ) : (
            post.comments.map((c) => (
              <View key={c.id} style={styles.commentItem}>
                <Text style={styles.commentAuthor}>{c.authorName}</Text>
                <Text style={styles.commentBody}>{c.content}</Text>
              </View>
            ))
          )}

          <View style={styles.commentInputRow}>
            <TextInput
              style={styles.commentInput}
              placeholder="Yorum ekle..."
              placeholderTextColor={Theme.colors.textMuted}
              value={commentText}
              onChangeText={setCommentText}
            />
            <TouchableOpacity
              style={styles.sendBtn}
              onPress={handleSendComment}
            >
              <Ionicons name="send" size={16} color={Theme.colors.background} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.surface,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.md,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  badge: {
    backgroundColor: Theme.colors.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: Theme.radius.full,
  },
  badgeText: {
    color: Theme.colors.accent,
    fontSize: 11,
    fontWeight: "600",
  },
  authorText: {
    fontSize: 12,
    color: Theme.colors.textMuted,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: Theme.colors.textPrimary,
    marginBottom: 6,
  },
  content: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    lineHeight: 20,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 20,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  actionText: {
    fontSize: 13,
    color: Theme.colors.textMuted,
    fontWeight: "500",
  },
  commentsBox: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  noComments: {
    fontSize: 13,
    color: Theme.colors.textMuted,
    marginBottom: 10,
  },
  commentItem: {
    backgroundColor: Theme.colors.surfaceElevated,
    borderRadius: Theme.radius.sm,
    padding: 10,
    marginBottom: 8,
  },
  commentAuthor: {
    fontSize: 12,
    fontWeight: "700",
    color: Theme.colors.info,
    marginBottom: 3,
  },
  commentBody: {
    fontSize: 13,
    color: Theme.colors.textPrimary,
    lineHeight: 19,
  },
  commentInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  commentInput: {
    flex: 1,
    backgroundColor: Theme.colors.surfaceElevated,
    borderColor: Theme.colors.border,
    borderWidth: 1,
    borderRadius: Theme.radius.sm,
    color: Theme.colors.textPrimary,
    fontSize: 13,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  sendBtn: {
    backgroundColor: Theme.colors.accent,
    padding: 10,
    borderRadius: Theme.radius.sm,
  },
});
