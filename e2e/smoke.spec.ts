import { expect, test } from "@playwright/test";

// Daily smoke test against the live site (BASE_URL), run by .github/workflows/health.yml
test("home page loads with products", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Shop" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Wool Blend Scarf/ })).toBeVisible();
});

test("product page loads", async ({ page }) => {
  await page.goto("/product/wool-blend-scarf");
  await expect(page.getByRole("button", { name: "Add to Cart" })).toBeVisible();
});
