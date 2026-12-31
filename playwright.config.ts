import { defineConfig, devices } from "@playwright/test";

/** Runs against a site that is already up (docker compose, or CI's stack). */
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 3,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  expect: { timeout: 10_000 },
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    channel: process.env.E2E_CHANNEL, // e.g. "msedge" to use an installed browser
    ignoreHTTPSErrors: !!process.env.E2E_LOCAL_TLS, // only for a rehearsal with Caddy's local certificate
    trace: "retain-on-failure",
  },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] }, testMatch: /pages/ },
  ],
});
