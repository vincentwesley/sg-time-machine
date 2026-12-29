import { expect, test } from "@playwright/test";

// Android's largest text (200%: 32px instead of 16) on a 360px phone. Found 29 Dec 2026: the credits' logo-size
// picker ran past the edge.
test.use({
  viewport: { width: 360, height: 780 },
  launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--blink-settings=defaultFontSize=32"] },
});

test("200% text: the logo size choices stay on screen", async ({ page }) => {
  await page.route("https://tiles.openfreemap.org/**", (route) => route.abort());
  await page.goto("/sg-time-machine/");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe("32px");
  const pick = page.locator(".studio-signoff .logo-pick");
  await pick.scrollIntoViewIfNeeded();
  const right = await pick.evaluate((el) => Math.max(...[el, ...el.querySelectorAll("label")].map((x) => x.getBoundingClientRect().right)));
  expect(right).toBeLessThanOrEqual(await page.evaluate(() => document.documentElement.clientWidth) + 1);
});
