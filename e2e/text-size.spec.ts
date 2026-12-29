import { expect, test, type Page } from "@playwright/test";

// Real phone settings that found faults on 29 Dec 2026, checked on the page's own credits and controls.
const URL = "/sg-time-machine/";
const STYLE = JSON.stringify({ version: 8, sources: {}, layers: [{ id: "background", type: "background", paint: { "background-color": "#1b2218" } }] });

async function open(page: Page) {
  await page.route("https://tiles.openfreemap.org/**", (route) =>
    route.request().url().includes("/styles/") ? route.fulfill({ contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: STYLE }) : route.abort(),
  );
  await page.goto(URL);
  await expect(page.locator("#time-label")).not.toHaveText("--:--");
}

/** Visible elements past the screen's right edge, or cut off inside a box that hides overflow. */
const problems = (page: Page) =>
  page.evaluate(() => {
    const edge = document.documentElement.clientWidth + 1;
    const out: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest("#map")) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 1 && r.right > edge) {
        let clipped = false;
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== "visible") clipped = true;
        if (!clipped) out.push(`off screen: ${el.tagName}.${el.className}`);
      }
      const cs = getComputedStyle(el);
      if (cs.overflowX === "hidden" && r.width > 2 && el.scrollWidth > el.clientWidth + 2 && el.matches(".creator *, .creator")) out.push(`cut off: ${el.tagName}.${el.className}`);
    }
    return out;
  });

test.describe("reading-help spacing on a 320px phone", () => {
  test.use({ viewport: { width: 320, height: 700 }, bypassCSP: true }); // the test adds one style rule
  test("the credits card keeps every word inside it", async ({ page }) => {
    await open(page);
    await page.addStyleTag({ content: "*:not(svg *){line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" });
    await page.locator(".creator").scrollIntoViewIfNeeded();
    expect(await problems(page)).toEqual([]);
  });
});
