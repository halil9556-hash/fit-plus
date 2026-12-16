import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ForumCategory, ForumPost } from "../types";

const FORUM_STORAGE_KEY = "@fitplus_forum_posts_v1";
const LIKES_STORAGE_KEY = "@fitplus_forum_likes_v1";

// Forum ilk açıldığında boş görünmemesi için örnek gönderiler
const INITIAL_POSTS: ForumPost[] = [
  {
    id: "seed-1",
    authorName: "Mert K.",
    category: "spor",
    title: "Akşam antrenmanı sonrası geç saatte karbonhidrat alınır mı?",
    content:
      "Genelde 21:00 gibi antrenmandan çıkıyorum. Yatmadan önce pilav veya yulaf yemek uyku kalitesini bozar mı yoksa toparlanma için şart mı?",
    likes: 12,
    comments: [
      {
        id: "c-1",
        authorName: "Selin A.",
        content:
          "Porsiyonu abartmadan sindirimi kolay bir karbonhidrat (örneğin küçük bir porsiyon pirinç + protein) glikojen depoları için çok faydalı oluyor.",
        createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    id: "seed-2",
    authorName: "Ece D.",
    category: "tarif",
    title: "5 dakikada hazırlanan yüksek proteinli soğuk yulaf",
    content:
      "50g yulaf, 150ml süt, 1 yemek kaşığı süzme yoğurt, yarım muz ve tarçını geceden karıştırıp dolaba atıyorum. Sabah hem mideyi yormuyor hem 4 saat tok tutuyor.",
    likes: 19,
    comments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: "seed-3",
    authorName: "Kerem Y.",
    category: "beslenme",
    title: "Kahveyi antrenmandan tam kaç dakika önce içiyorsunuz?",
    content:
      "Ben 30-40 dakika önce sade filtre kahve içtiğimde odaklanma zirve yapıyor ama 18:00 sonrası içersem gece uykum bölünüyor. Sizin rutininiz nasıl?",
    likes: 8,
    comments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];

interface ForumContextValue {
  posts: ForumPost[];
  likedPostIds: string[];
  addPost: (params: {
    authorName: string;
    category: ForumCategory;
    title: string;
    content: string;
  }) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, authorName: string, content: string) => void;
}

const ForumContext = createContext<ForumContextValue | undefined>(undefined);

export function ForumProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<ForumPost[]>(INITIAL_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadForum = async () => {
      try {
        const [savedPosts, savedLikes] = await Promise.all([
          AsyncStorage.getItem(FORUM_STORAGE_KEY),
          AsyncStorage.getItem(LIKES_STORAGE_KEY),
        ]);
        if (savedPosts) setPosts(JSON.parse(savedPosts));
        if (savedLikes) setLikedPostIds(JSON.parse(savedLikes));
      } catch (e) {
        console.warn("Forum verileri yüklenemedi:", e);
      } finally {
        setLoaded(true);
      }
    };
    loadForum();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(FORUM_STORAGE_KEY, JSON.stringify(posts)).catch(
      () => {},
    );
  }, [posts, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likedPostIds)).catch(
      () => {},
    );
  }, [likedPostIds, loaded]);

  const addPost = ({
    authorName,
    category,
    title,
    content,
  }: {
    authorName: string;
    category: ForumCategory;
    title: string;
    content: string;
  }) => {
    const newPost: ForumPost = {
      id: Date.now().toString(),
      authorName,
      category,
      title: title.trim(),
      content: content.trim(),
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const toggleLike = (postId: string) => {
    const alreadyLiked = likedPostIds.includes(postId);

    setLikedPostIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== postId) : [...prev, postId],
    );

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: Math.max(0, post.likes + (alreadyLiked ? -1 : 1)),
            }
          : post,
      ),
    );
  };

  const addComment = (postId: string, authorName: string, content: string) => {
    const clean = content.trim();
    if (!clean) return;

    const newComment = {
      id: Date.now().toString(),
      authorName,
      content: clean,
      createdAt: new Date().toISOString(),
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post,
      ),
    );
  };

  return (
    <ForumContext.Provider
      value={{ posts, likedPostIds, addPost, toggleLike, addComment }}
    >
      {children}
    </ForumContext.Provider>
  );
}

export function useForum() {
  const ctx = useContext(ForumContext);
  if (!ctx) {
    throw new Error("useForum sadece ForumProvider içinde kullanılabilir.");
  }
  return ctx;
}
