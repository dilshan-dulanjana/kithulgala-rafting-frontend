"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api, type CustomerProfile } from "./api";

interface CustomerAuthCtx {
  customer: CustomerProfile | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    country?: string;
    is_local?: boolean;
  }) => Promise<void>;
  logout: () => void;
}

const Ctx = createContext<CustomerAuthCtx | null>(null);
const TOKEN_KEY = "kr_customer_token";

export function CustomerAuthProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (!saved) {
      setLoading(false);
      return;
    }
    setToken(saved);
    api.customerAuth
      .me(saved)
      .then(setCustomer)
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.customerAuth.login(email, password);
    localStorage.setItem(TOKEN_KEY, res.access_token);
    setToken(res.access_token);
    setCustomer(res.customer);
  }, []);

  const register = useCallback(
    async (data: {
      name: string;
      email: string;
      phone: string;
      password: string;
      country?: string;
      is_local?: boolean;
    }) => {
      const res = await api.customerAuth.register(data);
      localStorage.setItem(TOKEN_KEY, res.access_token);
      setToken(res.access_token);
      setCustomer(res.customer);
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setCustomer(null);
  }, []);

  return (
    <Ctx.Provider value={{ customer, token, loading, login, register, logout }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCustomerAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCustomerAuth must be used inside CustomerAuthProvider");
  return ctx;
}
