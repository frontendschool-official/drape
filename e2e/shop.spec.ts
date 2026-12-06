import { expect, test } from "@playwright/test";

test("browse → product → add to cart → refresh keeps cart → checkout", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "DRAPE" })).toBeVisible();

  await page.getByRole("link", { name: /Linen Shirt/ }).click();
  await expect(page.getByRole("heading", { name: "Linen Shirt" })).toBeVisible();

  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByTestId("cart-count")).toHaveText("2");

  await page.reload();
  await expect(page.getByTestId("cart-count")).toHaveText("2");

  await page.goto("/cart");
  await page.getByRole("link", { name: "Checkout" }).click();
  // Logged out: the middleware sends us to /login (chapter 13)
  await expect(page).toHaveURL(/\/(checkout|login)/);
});

test("empty cart shows the empty state", async ({ page }) => {
  await page.goto("/cart");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});
