import { expect, test } from "@playwright/test";

// A browser with WebGL off (or too old for WebGL2) can't draw the map. The page must still load the archive.
test.use({ launchOptions: { args: ["--disable-webgl", "--disable-webgl2"] } });

test("without WebGL the page says so and the readings and timeline still work", async ({ page }) => {
  const errs: string[] = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.route("https://tiles.openfreemap.org/**", (r) => r.abort());
  await page.goto("/sg-time-machine/#d=2026-11-15&t=09:00:30&l=psi,carpark");
  await expect(page.getByRole("status").filter({ hasText: "can't draw the map" })).toBeVisible();
  await expect(page.locator("#since")).toContainText("Archive since");
  await expect(page.locator("#time-label")).toContainText("09:00");
  await expect(page.locator("#panel-body tbody tr", { hasText: "central" }).locator(".val").first()).not.toBeEmpty();
  await expect(page.locator("#panel-body")).toContainText("Carparks reporting");
  await page.getByRole("button", { name: "Previous snapshot" }).click();
  await expect(page.locator("#time-label")).toContainText("08:30");
  expect(errs).toEqual([]);
});
