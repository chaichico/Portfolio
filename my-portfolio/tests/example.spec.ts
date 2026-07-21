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

const scrollToDeckProgress = async (page: Page, progress: number) => {
  await page.evaluate(async (p) => {
    const deck = document.querySelector<HTMLElement>(".case-deck");
    if (!deck) return;
    const top = deck.getBoundingClientRect().top + window.scrollY;
    const y = top + (deck.offsetHeight - window.innerHeight) * p;
    // Repeat across frames so smooth-scroll libs can't drift the position
    for (let i = 0; i < 12; i++) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(r));
    }
  }, progress);
};

test("projects deck reveals both case studies on scroll", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("link", { name: "Projects" })).toHaveAttribute(
    "href",
    "#cases"
  );

  await scrollToDeckProgress(page, 0.25);
  await expect(page.getByRole("heading", { name: "Project One" })).toBeVisible();

  await scrollToDeckProgress(page, 0.8);
  await expect(
    page.getByRole("heading", { name: "Project Two" })
  ).toBeVisible();

  // Project Two uses the architecture wireframe
  const architecture = page.locator(".wire-arch");
  await expect(architecture.getByText("api", { exact: true })).toBeVisible();
  await expect(architecture.getByText("worker", { exact: true })).toBeVisible();
});

test("mobile project card keeps its summary visible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await scrollToDeckProgress(page, 0.25);
  await expect(page.locator(".cd-panel").first().locator(".cf-mobile-summary"))
    .toHaveText("One-line summary of the project for small screens.");
});
