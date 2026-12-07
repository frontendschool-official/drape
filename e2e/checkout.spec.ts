import { expect, test } from "@playwright/test";

// Full journey against a real dev setup (Supabase + Stripe test mode + `stripe listen`).
// Run with: E2E_FULL=1 E2E_EMAIL=... E2E_PASSWORD=... npm run test:e2e
test.skip(!process.env.E2E_FULL, "needs Supabase + Stripe test mode");

test("log in → add to cart → pay with the test card → order paid", async ({ page }) => {
  await page.goto("/login?next=/");
  await page.getByLabel("Email").fill(process.env.E2E_EMAIL!);
  await page.getByLabel("Password").fill(process.env.E2E_PASSWORD!);
  await page.getByRole("button", { name: "Log in" }).click();

  await page.goto("/product/wool-blend-scarf");
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await page.goto("/checkout");
  for (const [label, value] of [
    ["Full Name", "Test User"],
    ["Address", "123 Elm Street"],
    ["City", "Springfield"],
    ["State/Province", "IL"],
    ["Zip/Postal Code", "62704"],
    ["Phone Number", "5550100"],
  ]) {
    await page.getByLabel(label).fill(value);
  }
  await page.getByRole("button", { name: "Continue to Payment" }).click();

  // Stripe-hosted page (test mode)
  await page.waitForURL(/checkout\.stripe\.com/);
  await page.getByLabel("Card number").fill("4242 4242 4242 4242");
  await page.getByLabel("Expiration").fill("12 / 34");
  await page.getByLabel("CVC").fill("123");
  await page.getByRole("button", { name: /Pay/ }).click();

  await page.waitForURL(/\/orders\//);
  await expect(
    page.getByRole("heading", { name: /Thank you for your order|Payment processing/ }),
  ).toBeVisible();
  await expect
    .poll(async () => {
      await page.reload();
      return page.getByRole("heading", { name: "Thank you for your order!" }).isVisible();
    })
    .toBe(true);
});
