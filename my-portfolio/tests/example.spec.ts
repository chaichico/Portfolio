import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

test("homepage renders core sections", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Your Name/);
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  await expect(page.getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "#about"
  );

  // Hero headline
  const hero = page.locator("h1.hero-title");
  await expect(hero).toBeVisible();
  await expect(hero).toContainText("Name");

  // Contact band
  await expect(page.locator("#contact .big-statement")).toContainText(/Open to/i);
  await expect(
    page.getByRole("link", { name: /you@example\.com/i })
  ).toHaveAttribute("href", "mailto:you@example.com");
});

const scrollToSection = async (page: Page, selector: string, progress: number) => {
  await page.evaluate(async ({ selector, p }) => {
    const el = document.querySelector<HTMLElement>(selector);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const y = top + Math.max(0, el.offsetHeight - window.innerHeight) * p;
    for (let i = 0; i < 12; i++) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(r));
    }
  }, { selector, p: progress });
};

test("projects index lists both projects and shows a case panel", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("link", { name: "Projects" })).toHaveAttribute(
    "href",
    "#cases"
  );

  await scrollToSection(page, ".pj", 0.2);
  await expect(page.locator(".pj-row-title", { hasText: "Project One" })).toBeVisible();
  await expect(page.locator(".pj-row-title", { hasText: "Project Two" })).toBeVisible();
  await expect(page.locator(".pj-panel-title").first()).toBeVisible();
});

test("focus gallery pins and shows its frames", async ({ page }) => {
  await page.goto("/");

  await scrollToSection(page, ".fg", 0.3);
  await expect(page.locator(".fg-card").first()).toBeVisible();
  await expect(page.locator(".fg-card .fg-name").first()).toHaveText("Discovery");
});
