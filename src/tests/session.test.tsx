import { act, render, renderHook, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const person = { id: "1", name: "Nimal", email: "n@test.lk", phone: "077", country: "", is_local: true };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

async function load() {
  vi.resetModules(); // the token is module state: every test starts signed out
  return import("@/lib/session");
}

beforeEach(() => localStorage.clear());

describe("session", () => {
  it("does not call the API for a first-time visitor", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    const { SessionProvider, useSession } = await load();
    const Show = () => <p>{useSession().status}</p>;
    render(<SessionProvider><Show /></SessionProvider>);
    await screen.findByText("out");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("restores a session from the cookie and never stores the token", async () => {
    localStorage.setItem("kr_signed_in", "1");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ access_token: "secret-token", customer: person }));
    const { SessionProvider, useSession } = await load();
    const Show = () => <p>{useSession().customer?.name}</p>;
    render(<SessionProvider><Show /></SessionProvider>);
    await screen.findByText("Nimal");
    expect(JSON.stringify({ ...localStorage })).not.toContain("secret-token");
  });

  it("refreshes once when several requests find the token expired", async () => {
    let refreshes = 0;
    let valid = "old";
    vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
      const path = String(url);
      if (path.endsWith("/login")) return json({ access_token: "old", customer: person });
      if (path.endsWith("/refresh")) {
        refreshes++;
        return json({ access_token: valid, customer: person });
      }
      const auth = (init?.headers as Record<string, string>).Authorization;
      return auth === `Bearer ${valid}` ? json({ ok: true }) : json({ detail: "expired" }, 401);
    });
    const { SessionProvider, useSession, api } = await load();
    const { result } = renderHook(() => useSession(), { wrapper: SessionProvider });
    await waitFor(() => expect(result.current.status).toBe("out"));
    await act(async () => {
      await result.current.enter("login", {});
    });
    valid = "new";
    const results = await Promise.all([api("/a"), api("/b"), api("/c")]);
    expect(results).toEqual([{ ok: true }, { ok: true }, { ok: true }]);
    expect(refreshes).toBe(1);
  });

  it("explains a lost connection in plain words", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));
    const { api } = await load();
    await waitFor(() => expect(api("/x")).rejects.toThrow("No connection"));
  });
});
