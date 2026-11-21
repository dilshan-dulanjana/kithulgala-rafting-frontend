"use client";
import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { adminApi } from "./api";

interface AuthUser {
  id: string;
  email: string;
  role: string;
}

interface AuthCtx {
  user: AuthUser | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("raft_token");
    if (stored) {
      setToken(stored);
      adminApi.auth
        .me(stored)
        .then((u) => setUser(u))
        .catch(() => {
          localStorage.removeItem("raft_token");
          setToken(null);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { access_token } = await adminApi.auth.login(email, password);
    setToken(access_token);
    localStorage.setItem("raft_token", access_token);
    const me = await adminApi.auth.me(access_token);
    setUser(me);
  }, []);

  const logout = useCallback(() => {
    if (token) adminApi.auth.logout(token).catch(() => {});
    setUser(null);
    setToken(null);
    localStorage.removeItem("raft_token");
  }, [token]);

  return (
    <Ctx.Provider value={{ user, token, login, logout, isLoading }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
