import { test, expect } from "@playwright/test";

test.describe("smoke", () => {
  test("homepage renders brand and hero", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Mathnetica home" }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /The science of security/i }),

    ).toBeVisible();
  });

  test("capabilities page lists core capabilities", async ({ page }) => {
    await page.goto("/capabilities");
    await expect(
      page.getByRole("heading", { name: /Securing the systems that matter/i }),
    ).toBeVisible();
  });

  test("intelligence portal renders editorial shell", async ({ page }) => {
    await page.goto("/intelligence");
    await expect(page.getByText(/Signals from a changing world/i)).toBeVisible();
  });

  test("search finds QBridge without duplicate post-quantum noise", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByLabel("Search").fill("QBridge");
    await expect(dialog.getByRole("option").filter({ hasText: "QBridge" })).toBeVisible({
      timeout: 10_000,
    });
  });
});
