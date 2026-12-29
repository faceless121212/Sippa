import { expect, test } from "@playwright/test";

test.beforeEach(async ({ context }) => {
  // Pre-accept essential cookies so the banner doesn't cover content.
  await context.addCookies([{ name: "sippa_consent", value: "essential", url: "http://localhost:3100" }]);
});

test("renders all landing sections without horizontal scroll", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("greatest minds");
  for (const id of ["subjects", "why", "hot", "pricing", "faq", "join"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("subject tabs switch tutors and link to that subject", async ({ page }) => {
  await page.goto("/");
  const panel = page.getByRole("tabpanel");
  await expect(page.getByRole("tab", { name: /Math/ })).toHaveAttribute("aria-selected", "true");
  await expect(panel).toContainText("Leonhard Euler");

  await page.getByRole("tab", { name: /Chemistry/ }).click();
  await expect(panel).toContainText("Marie Curie");
  await expect(panel.getByRole("link", { name: /Learn Chemistry/ })).toHaveAttribute(
    "href",
    "/app/explore?tag=Chemistry",
  );

  // Arrow-key navigation (WAI-ARIA tabs pattern).
  await page.getByRole("tab", { name: /Chemistry/ }).press("ArrowLeft");
  await expect(page.getByRole("tab", { name: /Physics/ })).toBeFocused();
  await expect(panel).toContainText("Isaac Newton");
});

test("the hero's sample lesson renders real math", async ({ page }) => {
  await page.goto("/");
  const lesson = page.getByRole("figure", { name: /Sample lesson/ });
  await expect(lesson).toContainText("Isaac Newton");
  await expect(lesson.locator(".katex").first()).toBeVisible();
});

test("pricing toggle shows yearly price", async ({ page }) => {
  await page.goto("/");
  const pricing = page.locator("#pricing");
  // Deck prices (owner decision 2026-10-14): Plus $13.99 / $79.99, Ultra $29.99 / $199.99.
  await expect(pricing).toContainText("$13.99");
  await expect(pricing).toContainText("$29.99");
  await expect(pricing.getByRole("heading", { name: "Sippa Ultra" })).toBeVisible();
  await pricing.getByText(/Yearly/).click();
  await expect(pricing).toContainText("$79.99");
  await expect(pricing).toContainText("$199.99");
  await expect(pricing).toContainText("save up to 52%");
});

test("FAQ answers expand", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Who can use Sippa?").click();
  await expect(page.getByText(/Adults 18\+/)).toBeVisible();
});

test("every call-to-action on the landing page leads to sign-up or into the app", async ({ page }) => {
  await page.goto("/");
  const ctas = page.locator(
    "main a[class*='rounded'], header a[class*='bg-primary'], main a:has-text('View all')",
  );
  const count = await ctas.count();
  expect(count).toBeGreaterThan(8);
  for (let i = 0; i < count; i++) {
    const href = await ctas.nth(i).getAttribute("href");
    if (href?.startsWith("#")) continue; // in-page anchors (nav, "Pick a subject") aren't CTAs
    // Sign-up, straight to the public tutors (Explore and tutor pages need no account), or a free guide.
    expect(href, await ctas.nth(i).innerText()).toMatch(/^(\/signup\?next=|\/app\/(explore|c\/)|\/guides\/)/);
  }
  await page.getByRole("link", { name: "Start learning free" }).first().click();
  await expect(page).toHaveURL(/\/signup\?next=%2Fapp%2Fexplore/);
  await expect(page.getByRole("heading", { name: "Create your account" })).toBeVisible();
});

test("retired audience pages redirect home", async ({ page }) => {
  for (const path of ["/love", "/friends", "/history", "/quiz/love"]) {
    await page.goto(path);
    await expect(page, path).toHaveURL(/\/$/);
  }
});

test("waitlist API rejects bad input", async ({ request }) => {
  const res = await request.post("/api/waitlist", { data: { email: "nope", consent: true } });
  expect(res.status()).toBe(400);
  const noConsent = await request.post("/api/waitlist", { data: { email: "a@example.com", consent: false } });
  expect(noConsent.status()).toBe(400);
});

test("skip link is the first keyboard stop", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});

test("cookie banner appears for new visitors and remembers the choice", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("/");
  const banner = page.getByRole("region", { name: "Cookie consent" });
  await expect(banner).toBeVisible();
  await banner.getByRole("button", { name: "Essential only" }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(banner).toBeHidden();
  await context.close();
});

test("SEO and PWA endpoints respond", async ({ request }) => {
  for (const path of [
    "/sitemap.xml",
    "/robots.txt",
    "/manifest.webmanifest",
    "/opengraph-image",
    "/pwa-icon/512",
    "/pwa-icon/512-maskable",
    "/favicon.ico",
    "/icon.svg",
    "/icon1.png",
    "/apple-icon",
    "/legal/privacy",
  ]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
});

test("search engines find a favicon: /favicon.ico plus a 48px+ PNG icon", async ({ page, request }) => {
  await page.goto("/");
  const icons = await page
    .locator('link[rel="icon"]')
    .evaluateAll((ls) =>
      ls.map((l) => `${l.getAttribute("href")} ${l.getAttribute("sizes")} ${l.getAttribute("type")}`),
    );
  expect(icons.some((i) => i.startsWith("/favicon.ico"))).toBe(true);
  expect(icons.some((i) => i.includes("192x192") && i.includes("image/png"))).toBe(true);
  const ico = await request.get("/favicon.ico");
  expect(ico.status()).toBe(200);
});
