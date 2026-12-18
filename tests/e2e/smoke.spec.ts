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

  test("intelligence portal lists sample articles", async ({ page }) => {
    await page.goto("/intelligence");
    await expect(page.getByText(/Signals from a changing world/i)).toBeVisible();
  });
});
