import { test, expect } from "@playwright/test";
import { projects } from "../src/content/projects";
import { trackErrors } from "./helpers";

test.describe("case studies", () => {
  for (const p of projects) {
    test(`${p.slug} renders its story`, async ({ page }) => {
      const errors = trackErrors(page);
      const res = await page.goto(`/work/${p.slug}`);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1, name: p.title })).toBeVisible();
      await expect(page.getByRole("heading", { name: "The problem" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "My role" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Technologies" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Next case study" }).getByRole("link")).toBeVisible();
      await expect(page.getByText(/^(Client|Company) code is private\.$/)).toHaveCount(p.privateCode ? 1 : 0);
      expect(errors).toEqual([]);
    });
  }

  test("unknown project returns 404 with a way home", async ({ page }) => {
    const res = await page.goto("/work/does-not-exist");
    expect(res?.status()).toBe(404);
    await page.getByRole("link", { name: "Go to the homepage" }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("links and SEO", () => {
  test("no broken internal links or anchors", async ({ page, request }, info) => {
    test.skip(info.project.name !== "desktop", "Run once");
    const pages = ["/", ...projects.map((p) => `/work/${p.slug}`)];
    const checked = new Set<string>();
    for (const path of pages) {
      await page.goto(path);
      const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
      for (const href of hrefs) {
        if (/^(mailto:|https?:)/.test(href)) continue;
        const url = new URL(href, `http://x${path}`);
        if (url.hash) {
          const target = url.pathname === path ? page : null;
          if (target) expect(await page.locator(`[id="${url.hash.slice(1)}"]`).count(), `anchor ${href} on ${path}`).toBeGreaterThan(0);
        }
        if (checked.has(url.pathname)) continue;
        checked.add(url.pathname);
        const res = await request.get(url.pathname);
        expect(res.status(), `link ${href} on ${path}`).toBe(200);
      }
    }
  });

  test("external profile links are well-formed", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "Run once");
    await page.goto("/");
    const hrefs = await page.$$eval("a[href^='http']", (as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const h of hrefs) expect(() => new URL(h)).not.toThrow();
    expect(hrefs.every((h) => h.startsWith("https://"))).toBe(true);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: /Source on GitHub/ })).toHaveAttribute("href", /github\.com\/.+\/portfolio/);
  });

  test("sitemap, robots, Open Graph and structured data", async ({ page, request }, info) => {
    test.skip(info.project.name !== "desktop", "Run once");
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBe(true);
    const xml = await sitemap.text();
    for (const p of projects) expect(xml).toContain(`/work/${p.slug}`);
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap:");
    const og = await request.get("/opengraph-image");
    expect(og.headers()["content-type"]).toContain("image/png");

    await page.goto("/");
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /software engineer/);
    const ld = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => JSON.parse(x.textContent!)));
    expect(ld.flat().some((x: { "@type": string }) => x["@type"] === "Person")).toBe(true);
  });

  test("contact API refuses gracefully without configuration", async ({ request }, info) => {
    test.skip(info.project.name !== "desktop", "Run once");
    test.skip(!!process.env.RESEND_API_KEY, "Configured environment");
    const res = await request.post("/api/contact", { data: { name: "a", email: "a@b.co", message: "hello there" } });
    expect(res.status()).toBe(503);
  });
});
