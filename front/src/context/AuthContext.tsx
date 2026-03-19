"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { api } from "@/lib/api";
import { clearToken, getToken, getUserIdFromToken, saveToken } from "@/lib/auth";
import type { User } from "@/lib/types";

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
  });

  const hydrateUser = useCallback(async (token: string) => {
    const userId = getUserIdFromToken(token);
    if (!userId) return;
    try {
      const user = await api.users.getById(userId);
      setState({ user, token, isLoading: false });
    } catch {
      clearToken();
      setState({ user: null, token: null, isLoading: false });
    }
  }, []);

  useEffect(() => {
    const stored = getToken();
    if (stored) {
      hydrateUser(stored);
    } else {
      setState((s) => ({ ...s, isLoading: false }));
    }
  }, [hydrateUser]);

  const login = useCallback(
    async (email: string, password: string) => {
      const { access_token } = await api.auth.login({ email, password });
      saveToken(access_token);
      await hydrateUser(access_token);
    },
    [hydrateUser],
  );

  const logout = useCallback(() => {
    clearToken();
    setState({ user: null, token: null, isLoading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
