"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { PUBLIC_API_URL } from "./config";
import type { Customer } from "./types";

/**
 * The access token lives only in memory. A refresh token sits in an HttpOnly cookie that
 * scripts cannot read, and is exchanged for a new access token when a page loads.
 */
let accessToken: string | null = null;
let refreshing: Promise<Customer | null> | null = null;
const HINT = "kr_signed_in"; // not a secret: only avoids a pointless request for new visitors

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

interface TokenResponse {
  access_token: string;
  customer: Customer;
}

async function send(path: string, init: { method?: string; body?: unknown } = {}): Promise<Response> {
  try {
    return await fetch(`${PUBLIC_API_URL}${path}`, {
      method: init.method ?? (init.body === undefined ? "GET" : "POST"),
      credentials: "include",
      headers: {
        ...(init.body === undefined ? {} : { "Content-Type": "application/json" }),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
  } catch {
    throw new ApiError("No connection. Check your internet and try again.", 0);
  }
}

async function read<T>(res: Response): Promise<T> {
  if (res.status === 204) return undefined as T;
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(body?.detail ?? "Something went wrong. Try again.", res.status);
  return body as T;
}

function remember(data: TokenResponse): Customer {
  accessToken = data.access_token;
  localStorage.setItem(HINT, "1");
  return data.customer;
}

/** Many callers, one request: parallel refreshes would rotate the cookie against each other. */
function refresh(): Promise<Customer | null> {
  refreshing ??= send("/customer-auth/refresh", { method: "POST" })
    .then(async (res) => {
      if (res.ok) return remember(await read<TokenResponse>(res));
      if (res.status === 401) {
        accessToken = null;
        localStorage.removeItem(HINT);
      }
      return null;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

export async function api<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  let res = await send(path, init);
  if (res.status === 401 && accessToken && (await refresh())) res = await send(path, init);
  return read<T>(res);
}

type Status = "loading" | "in" | "out";

interface Session {
  status: Status;
  customer: Customer | null;
  /** Sign in, register or reset a password: all three return a new session. */
  enter: (path: "login" | "register" | "reset-password", body: object) => Promise<Customer>;
  leave: () => Promise<void>;
  setCustomer: (customer: Customer) => void;
}

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let active = true;
    const known = localStorage.getItem(HINT) ? refresh().catch(() => null) : Promise.resolve(null);
    known.then((c) => {
      if (!active) return;
      setCustomer(c);
      setStatus(c ? "in" : "out");
    });
    return () => {
      active = false;
    };
  }, []);

  const enter = useCallback<Session["enter"]>(async (path, body) => {
    const c = remember(await read<TokenResponse>(await send(`/customer-auth/${path}`, { body })));
    setCustomer(c);
    setStatus("in");
    return c;
  }, []);

  const leave = useCallback(async () => {
    await send("/customer-auth/logout", { method: "POST" }).then(read);
    accessToken = null;
    localStorage.removeItem(HINT);
    setCustomer(null);
    setStatus("out");
  }, []);

  const value = useMemo(
    () => ({ status, customer, enter, leave, setCustomer }),
    [status, customer, enter, leave],
  );
  return <SessionContext value={value}>{children}</SessionContext>;
}

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error("useSession needs SessionProvider");
  return session;
}
