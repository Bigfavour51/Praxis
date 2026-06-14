"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearSession, fetchMe, getDashboardPath, loginUser, logoutUser, persistSession, registerUser } from "../lib/api";
import type { AuthResponse, User } from "../types/auth";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      if (typeof window === "undefined") {
        return;
      }

      const savedToken = window.localStorage.getItem("praxis_token");
      const savedUser = window.localStorage.getItem("praxis_user");

      if (!savedToken) {
        setLoading(false);
        return;
      }

      try {
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }

        const response = await fetchMe();
        setUser(response.data);
        persistSession(savedToken, response.data);
        setToken(savedToken);
      } catch {
        clearSession();
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    void initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await loginUser(email, password);
    persistSession(response.token, response.user);
    setToken(response.token);
    setUser(response.user);
  };

  const register = async (name: string, email: string, password: string, passwordConfirmation: string) => {
    const response = await registerUser(name, email, password, passwordConfirmation);
    persistSession(response.token, response.user);
    setToken(response.token);
    setUser(response.user);
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // Ignore logout failures and clear the local session anyway.
    }

    clearSession();
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
    }),
    [loading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

export function getDefaultDashboardPath(role: string) {
  return getDashboardPath(role);
}
