import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const path of ["/", "/work/aadr", "/work/sf-courts"]) {
  test(`no serious accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    // Reveal everything that animates in, so axe sees the final state.
    await page.evaluate(() => document.querySelectorAll<HTMLElement>(".hero-in,.summit").forEach((el) => (el.style.opacity = "1")));
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    const report = serious.map((v) => `${v.id}: ${v.help}\n  ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join("\n  ")}`).join("\n");
    expect(serious, report).toEqual([]);
  });
}

test("keyboard users can skip to content and see focus", async ({ page }, info) => {
  test.skip(info.project.name === "mobile", "Keyboard test");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  const outline = await skip.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe("none");
});

test("reduced motion stops terrain drift", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  const snap = () => page.locator("header canvas").evaluate((c: HTMLCanvasElement) => c.toDataURL().length + ":" + c.toDataURL().slice(-200));
  await page.waitForTimeout(500);
  const a = await snap();
  await page.waitForTimeout(800);
  expect(await snap()).toBe(a);
  await ctx.close();
});
