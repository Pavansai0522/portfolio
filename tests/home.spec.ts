import { test, expect } from "@playwright/test";
import { trackErrors } from "./helpers";

test.describe("homepage", () => {
  test("renders without console errors or hydration problems", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "Pavansai Dasari" })).toBeVisible();
    await expect(page).toHaveTitle(/Pavansai Dasari/);
    await page.waitForLoadState("networkidle");
    // Scroll the whole page so lazy and in-view behaviour runs.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
    });
    expect(errors).toEqual([]);
  });

  test("every chapter exists with a heading", async ({ page }) => {
    await page.goto("/");
    for (const id of ["origin", "engineering", "intelligence", "data", "toolkit", "path", "exploration", "creativity", "contact"]) {
      const section = page.locator(`section#${id}`);
      await expect(section).toHaveCount(1);
      await expect(section.getByRole("heading", { level: 2 })).toHaveCount(1);
    }
  });

  test("has no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("terrain canvas draws contours", async ({ page }) => {
    await page.goto("/");
    const painted = await page.locator("header canvas").evaluate((c: HTMLCanvasElement) => {
      const ctx = c.getContext("2d")!;
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      let n = 0;
      for (let i = 3; i < data.length; i += 4 * 50) if (data[i] > 0) n++;
      return n;
    });
    expect(painted).toBeGreaterThan(100);
  });

  test("summit links jump to their chapter", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Five dimensions" }).filter({ visible: true }).getByRole("link", { name: /Exploration/ }).first().click();
    await expect(page).toHaveURL(/#exploration$/);
    await expect(page.locator("#exploration-title")).toBeInViewport();
  });
});

test.describe("interactions", () => {
  test("pipeline steps respond to clicks and arrow keys", async ({ page }) => {
    await page.goto("/#intelligence");
    const tabs = page.getByRole("tablist", { name: "Pipeline steps" }).getByRole("tab");
    await expect(tabs).toHaveCount(7);
    await tabs.nth(2).click();
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("capability map");
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
    await expect(tabs.nth(3)).toBeFocused();
    await page.keyboard.press("End");
    await expect(page.getByRole("tabpanel")).toContainText("Nothing merges");
  });

  test("toolkit shows where a tool was used", async ({ page }) => {
    await page.goto("/#toolkit");
    await page.getByRole("button", { name: "Angular", exact: true }).click();
    const panel = page.locator("#stack-evidence");
    await expect(panel.getByRole("heading", { name: "Angular" })).toBeVisible();
    await expect(panel.getByRole("link", { name: "Court access platform" })).toBeVisible();
    await panel.getByRole("link", { name: "Court access platform" }).click();
    await expect(page).toHaveURL(/\/work\/sf-courts$/);
  });

  test("contact form validates, then falls back to email when delivery is off", async ({ page }) => {
    let calls = 0;
    await page.route("**/api/contact", (route) => { calls++; return route.fulfill({ status: 503, json: { error: "off" } }); });
    await page.goto("/#contact");
    await page.getByRole("button", { name: "Send message" }).click();
    expect(calls).toBe(0);
    await page.getByLabel("Your name").fill("Test Recruiter");
    await page.getByLabel("Email to reply to").fill("recruiter@example.com");
    await page.getByLabel("Message").fill("We would like to talk about a role.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status").filter({ hasText: "email app" })).toBeVisible();
    expect(calls).toBe(1);
  });

  test("contact form reports success", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.fulfill({ status: 200, json: { ok: true } }));
    await page.goto("/#contact");
    await page.getByLabel("Your name").fill("Test Recruiter");
    await page.getByLabel("Email to reply to").fill("recruiter@example.com");
    await page.getByLabel("Message").fill("We would like to talk about a role.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Message sent.")).toBeVisible();
  });
});

test.describe("legend navigation", () => {
  test("desktop legend tracks the current chapter", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "Desktop legend only");
    await page.goto("/");
    const legend = page.getByRole("navigation", { name: "Sections" });
    await page.locator("#data").scrollIntoViewIfNeeded();
    await page.evaluate(() => document.getElementById("toolkit")!.scrollIntoView());
    await expect(legend).toBeVisible();
    await expect(legend.getByRole("link", { name: "Skills" })).toHaveAttribute("aria-current", "location");
    await legend.getByRole("link", { name: "Experience" }).click();
    await expect(page).toHaveURL(/#path$/);
  });

  test("small-screen legend opens, navigates and closes with Escape", async ({ page }, info) => {
    test.skip(info.project.name === "desktop", "Sheet legend is for smaller screens");
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.5));
    const toggle = page.getByRole("button", { name: /Open section legend/ });
    await expect(toggle).toBeVisible();
    await toggle.click();
    const sheet = page.getByRole("dialog", { name: "Sections" });
    await expect(sheet).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.click();
    await sheet.getByRole("link", { name: "Contact" }).click();
    await expect(sheet).toBeHidden();
    await expect(page).toHaveURL(/#contact$/);
  });
});
