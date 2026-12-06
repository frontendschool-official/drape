import { expect, test } from "@playwright/test";

// Daily smoke test against the live site (BASE_URL), run by .github/workflows/health.yml
test("home page loads with products", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "DRAPE" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Linen Shirt/ })).toBeVisible();
});

test("product page loads", async ({ page }) => {
  await page.goto("/product/linen-shirt");
  await expect(page.getByRole("button", { name: "Add to cart" })).toBeVisible();
});
