import type { Session } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { DEMO_USER } from './seed';
import { supabase } from './supabase';

type AuthState = {
  userId: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [demoUser, setDemoUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(!!supabase);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const value: AuthState = {
    userId: supabase ? (session?.user.id ?? null) : demoUser,
    loading,
    async signIn(email, password) {
      if (!supabase) return setDemoUser(DEMO_USER.id);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw new Error(error.message);
    },
    async signUp(email, password, username) {
      if (!supabase) return setDemoUser(DEMO_USER.id);
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username: username.toLowerCase(), display_name: username },
          emailRedirectTo: Linking.createURL('/auth-callback'),
        },
      });
      if (error) throw new Error(error.message);
    },
    async signOut() {
      if (!supabase) return setDemoUser(null);
      await supabase.auth.signOut();
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
