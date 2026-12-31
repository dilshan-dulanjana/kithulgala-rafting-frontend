import { expect, test, type Page } from "@playwright/test";

const PASSWORD = "river-test-password";
const newEmail = () => `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.com`;

async function register(page: Page, email: string) {
  await page.getByRole("link", { name: "Create an account" }).click();
  await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
  await page.getByLabel("Your name").fill("E2E Guest");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Phone or WhatsApp").fill("+94 77 123 4567");
  await page.getByText("Another country").click();
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Create account" }).click();
}

/** Picks a random free departure in the next months, so parallel and repeated runs do not collide. */
async function pickDeparture(page: Page) {
  const hops = 1 + Math.floor(Math.random() * 8);
  for (let i = 0; i < hops; i++) await page.getByRole("button", { name: "Next month" }).click();
  const days = page.getByRole("button", { name: /times open$/ });
  await expect(days.first()).toBeVisible();
  await days.nth(Math.floor(Math.random() * (await days.count()))).click();
  await page.locator('input[name="slot"]:enabled + *, label:has(input[name="slot"]:enabled)').first().click();
}

test("booking a package goes through sign-up and back to the same package", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Book Classic Rafting" }).click();

  await expect(page).toHaveURL(/\/login\?next=/);
  await expect(page.getByText("Then you can finish booking")).toContainText("Classic Rafting");
  const email = newEmail();
  await register(page, email);

  await expect(page).toHaveURL(/\/book\?package=classic-rafting/);
  await expect(page.getByRole("radio", { name: /Classic Rafting/ })).toBeChecked();
  await expect(page.getByTestId("total")).toHaveText("USD 70"); // 2 adults at USD 35

  await page.getByRole("button", { name: "More children" }).click();
  await expect(page.getByTestId("total")).toHaveText("USD 95");
  await page.getByText("Sri Lanka", { exact: true }).first().click();
  await expect(page.getByTestId("total")).toHaveText("Rs 12,500");

  await page.getByRole("button", { name: "Send booking request" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Choose a date" })).toBeVisible();

  await pickDeparture(page);
  await page.getByRole("button", { name: "Send booking request" }).click();
  await expect(page.getByRole("heading", { name: "Request sent" })).toBeVisible();
  await expect(page.getByText("Waiting for us to confirm")).toBeVisible();

  // The session survives a reload, and signing out ends it.
  await page.reload();
  await expect(page.getByRole("heading", { name: "Classic Rafting" })).toBeVisible();
  await page.getByRole("button", { name: "Cancel booking" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Cancel booking" }).click();
  await expect(page.getByText("Cancelled", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/account");
  await expect(page).toHaveURL(/\/login\?next=%2Faccount/);

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("heading", { name: "My bookings" })).toBeVisible();
});

test("several activities are kept through sign-in", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Waterfall Canyoning/ }).click();
  await page.getByRole("button", { name: /White Water Rafting/ }).click();
  await page.getByRole("link", { name: "Book these 2 activities" }).click();
  await register(page, newEmail());
  await expect(page).toHaveURL(/\/book\?activity=/);
  await expect(page.getByRole("checkbox", { name: /Waterfall Canyoning/ })).toBeChecked();
  await expect(page.getByRole("checkbox", { name: /White Water Rafting/ })).toBeChecked();
  await expect(page.getByTestId("total")).toHaveText("USD 126");
});

test("a login link cannot send people to another site", async ({ page }) => {
  await page.goto("/login?next=https://evil.example/");
  await register(page, newEmail());
  await expect(page).toHaveURL(/\/account$/);
});

test("a wrong password explains itself", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("nobody@example.com");
  await page.getByLabel("Password", { exact: true }).fill("wrong-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Wrong email or password" })).toBeVisible();
});
