import { expect, test } from "@playwright/test";

test("browse → product → add to cart → refresh keeps cart → checkout", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Shop" })).toBeVisible();

  await page.getByRole("link", { name: /Wool Blend Scarf/ }).click();
  await expect(page.getByRole("heading", { name: "Wool Blend Scarf" })).toBeVisible();

  await page.getByRole("button", { name: "Add to Cart" }).click();
  await page.getByRole("button", { name: "Add to Cart" }).click();
  await expect(page.getByTestId("cart-count")).toHaveText("2");

  await page.reload();
  await expect(page.getByTestId("cart-count")).toHaveText("2");

  await page.getByRole("link", { name: "Cart" }).click();
  await expect(page.getByText("Size M")).toBeVisible();
  await expect(page.getByTestId("cart-total")).toHaveText("$69.98");

  await page.getByRole("button", { name: "Increase Wool Blend Scarf quantity" }).click();
  await expect(page.getByTestId("cart-total")).toHaveText("$104.97");

  await page.getByRole("link", { name: "Proceed to Checkout" }).click();
  // Logged out: the middleware sends us to /login (chapter 13)
  await expect(page).toHaveURL(/\/(checkout|login)/);
});

test("categories → category page", async ({ page }) => {
  await page.goto("/categories");
  await page.getByRole("link", { name: "Accessories" }).click();
  await expect(page.getByRole("heading", { name: "Accessories" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Canvas Tote Bag/ })).toBeVisible();
});

test("empty cart shows the empty state", async ({ page }) => {
  await page.goto("/cart");
  await expect(page.getByText("Your cart is empty")).toBeVisible();
});
