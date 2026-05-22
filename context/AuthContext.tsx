import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = '@pasta_auth_user';

type User = {
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  onboarded: boolean;
  login: (email: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [onboarded, setOnboarded] = useState(false);

  // Restore persisted auth session on app launch
  // onboarded is session-only (resets each launch) so Onboarding always shows first
  useEffect(() => {
    AsyncStorage.getItem(AUTH_KEY)
      .then((userData) => {
        if (userData) setUser(JSON.parse(userData));
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, name: string) => {
    const u: User = { email, name };
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(u));
    setUser(u);
  };

  const logout = async () => {
    await AsyncStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  const completeOnboarding = async () => {
    // session-only: no AsyncStorage write — resets on every app launch
    setOnboarded(true);
  };

  return (
    <AuthContext.Provider value={{ user, loading, onboarded, login, logout, completeOnboarding }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
