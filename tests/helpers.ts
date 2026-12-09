import type { Page } from "@playwright/test";

/** Collects console errors and uncaught exceptions for a page. */
export function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const text = m.text();
    // Third-party thumbnails can be blocked in sandboxed CI networks; they aren't app errors.
    if (/ytimg|youtube|pexels/.test(text)) return;
    errors.push(text);
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}
