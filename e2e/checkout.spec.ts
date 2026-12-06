import { expect, test } from "@playwright/test";

// Full journey against a real dev setup (Supabase + Stripe test mode + `stripe listen`).
// Run with: E2E_FULL=1 E2E_EMAIL=... E2E_PASSWORD=... npm run test:e2e
test.skip(!process.env.E2E_FULL, "needs Supabase + Stripe test mode");

test("log in → add to cart → pay with the test card → order paid", async ({ page }) => {
  await page.goto("/login?next=/");
  await page.getByLabel("Email").fill(process.env.E2E_EMAIL!);
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Log in" }).click();

  await page.goto("/product/linen-shirt");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.goto("/checkout");
  for (const [label, value] of [
    ["Full name", "Test User"],
    ["Address", "1 MG Road"],
    ["City", "Bengaluru"],
    ["PIN code", "560001"],
  ]) {
    await page.getByLabel(label).fill(value);
  }
  await page.getByRole("button", { name: /^Pay/ }).click();

  // Stripe-hosted page (test mode)
  await page.waitForURL(/checkout\.stripe\.com/);
  await page.getByLabel("Card number").fill("4242 4242 4242 4242");
  await page.getByLabel("Expiration").fill("12 / 34");
  await page.getByLabel("CVC").fill("123");
  await page.getByRole("button", { name: /Pay/ }).click();

  await page.waitForURL(/\/orders\//);
  await expect(page.getByRole("heading", { name: /Order paid|Payment processing/ })).toBeVisible();
  await expect
    .poll(async () => {
      await page.reload();
      return page.getByRole("heading", { name: "Order paid" }).isVisible();
    })
    .toBe(true);
});
