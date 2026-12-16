import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { isSupabaseConfigured, supabase } from "../services/supabase";

const LOCAL_USER_KEY = "@fitplus_local_user_v1";

export interface AppUser {
  id: string;
  email: string;
  displayName: string;
  isDemo: boolean;
}

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (isSupabaseConfigured && supabase) {
          const { data } = await supabase.auth.getSession();
          const sessionUser = data.session?.user;
          if (sessionUser) {
            setUser({
              id: sessionUser.id,
              email: sessionUser.email || "",
              displayName:
                (sessionUser.user_metadata?.display_name as string) ||
                sessionUser.email?.split("@")[0] ||
                "Kullanıcı",
              isDemo: false,
            });
          }
        } else {
          const saved = await AsyncStorage.getItem(LOCAL_USER_KEY);
          if (saved) {
            setUser(JSON.parse(saved));
          }
        }
      } catch (e) {
        console.warn("Oturum yüklenemedi:", e);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      throw new Error("E-posta ve şifre alanlarını doldur.");
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (error) throw new Error(error.message);
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email || cleanEmail,
          displayName:
            (data.user.user_metadata?.display_name as string) ||
            cleanEmail.split("@")[0],
          isDemo: false,
        });
      }
      return;
    }

    // Yerel Demo Modu
    const demoUser: AppUser = {
      id: "local-" + Date.now(),
      email: cleanEmail,
      displayName: cleanEmail.split("@")[0],
      isDemo: true,
    };
    await AsyncStorage.setItem(LOCAL_USER_KEY, JSON.stringify(demoUser));
    setUser(demoUser);
  };

  const signUp = async (
    email: string,
    password: string,
    displayName: string,
  ) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = displayName.trim() || cleanEmail.split("@")[0];

    if (!cleanEmail || password.length < 6) {
      throw new Error("Geçerli bir e-posta ve en az 6 karakterli şifre gir.");
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { display_name: cleanName },
        },
      });
      if (error) throw new Error(error.message);
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email || cleanEmail,
          displayName: cleanName,
          isDemo: false,
        });
      }
      return;
    }

    // Yerel Demo Modu
    const demoUser: AppUser = {
      id: "local-" + Date.now(),
      email: cleanEmail,
      displayName: cleanName,
      isDemo: true,
    };
    await AsyncStorage.setItem(LOCAL_USER_KEY, JSON.stringify(demoUser));
    setUser(demoUser);
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else {
      await AsyncStorage.removeItem(LOCAL_USER_KEY);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth sadece AuthProvider içinde kullanılabilir.");
  }
  return ctx;
}
