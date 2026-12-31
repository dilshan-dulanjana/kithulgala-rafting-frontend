import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/", "/packages/classic-rafting", "/login", "/register", "/forgot-password", "/reset-password", "/privacy"];

for (const path of PAGES) {
  test(`${path} is accessible, fits the screen and logs no errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(path, { waitUntil: "load" });
    await expect(page.locator("h1")).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" ")}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("the smallest phones do not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of PAGES) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
  }
});

test("security headers are present", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toMatch(/script-src 'self' 'nonce-/);
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("content cannot be refreshed without the secret", async ({ request }) => {
  expect((await request.post("/api/revalidate")).status()).toBe(401);
});

test("unknown pages and files are 404", async ({ request }) => {
  for (const path of ["/packages/nope", "/blog/nope", "/uploads/..%2f..%2fetc", "/nope"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test("the moving water can be paused, and stays paused", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pause the water" }).click();
  await expect(page.locator("html[data-still]")).toHaveCount(1);
  await page.reload();
  await expect(page.getByRole("button", { name: "Let the water run" })).toBeVisible();
});

test("chosen activities add up in the raft", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Waterfall Canyoning/ }).click();
  await page.getByRole("button", { name: /White Water Rafting/ }).click();
  await expect(page.getByText("USD 63")).toBeInViewport();
  await page.getByRole("button", { name: /Waterfall Canyoning/ }).click();
  await expect(page.getByText("USD 35", { exact: true }).last()).toBeVisible();
});

test("package links stay reachable while their photo is covered", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Book Adventure Day" }).focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("link", { name: "Family River Trip", exact: true })).toBeFocused();
  const onTop = () =>
    page.evaluate(() => {
    const focused = document.activeElement as HTMLElement;
    const box = focused.getBoundingClientRect();
    const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    return focused.contains(top);
  });
  await expect.poll(onTop).toBe(true); // the page scrolls smoothly to it
});

test("every gallery photo has room and opens", async ({ page }) => {
  await page.goto("/");
  const photos = page.getByRole("button", { name: /^Open photo/ });
  for (const box of await photos.evaluateAll((all) => all.map((b) => b.getBoundingClientRect().width))) {
    expect(box).toBeGreaterThan(150);
  }
  await photos.first().click();
  await expect(page.getByRole("dialog", { name: "Photo viewer" })).toBeVisible();
});
