import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
  ["/", "Kurcy Tua"],
  ["/about", "About Kurcy Tua"],
  ["/education", "Education"],
  ["/research", "Research & Projects"],
  ["/skills", "Technical Skills"],
  ["/publications", "Conference Posters"],
  ["/certifications", "Certifications & Training"],
  ["/leadership", "Leadership"],
  ["/contact", "Contact"],
  ["/research/hilsa-shad-kiss1ra", "Molecular Characterization"],
  ["/research/cyanobacteria-daphnia-poster", "Detection of Saxitoxin"],
];

test("all portfolio pages and the custom 404 load", async ({ page }) => {
  for (const [path, heading] of pages) {
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      heading,
    );
    await expect(page.getByRole("link", { name: "Download CV" })).toHaveCount(
      0,
    );
  }
  const response = await page.goto("/research/missing");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});

test("research filter, links, browser history, and poster disclosure work", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/research");
  const filter = page.getByLabel("Filter by project type");
  await filter.selectOption("Academic research project");
  await expect(page.locator(".research-article")).toHaveCount(1);
  await page
    .getByRole("link", { name: /View research details for Cyanobacteria/ })
    .click();
  await expect(page).toHaveURL(/cyanobacteria-daphnia-poster$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/research$/);
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByText("Publications")
    .click();
  await page.getByRole("button", { name: "View citation" }).click();
  await expect(page.locator(".citation")).toContainText("AFL-PP112");
  await page.getByRole("button", { name: "Copy reference" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain("AFL-PP112");
  await expect(page.getByText("Download poster")).toHaveCount(0);
});

test("mobile menu, skip link, theme, and device motion preference work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Skills" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Technical Skills" }),
  ).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await expect(
    page.getByRole("button", { name: "Motion settings" }),
  ).toHaveCount(0);
});

test("contact validates fields and prepares an email draft without reporting a send", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Prepare email draft" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await page.getByLabel("Full name").fill("Example Researcher");
  await page.getByLabel("Email address").fill("person@example.com");
  await page.getByLabel("Subject").fill("Research collaboration");
  await page
    .getByLabel("Message")
    .fill("I would like to discuss a collaboration.");
  await page.getByRole("button", { name: "Prepare email draft" }).click();
  await expect(
    page.getByRole("link", { name: "Open email draft" }),
  ).toHaveAttribute(
    "href",
    /^mailto:kurcy52@student\.sust\.edu\?subject=Research%20collaboration/,
  );
  await expect(page.getByText("Your message was sent.")).toHaveCount(0);
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: "Prepare email draft" }),
  ).toBeVisible();
});

test("education cards alternate around the timeline and slide in on each scroll pass", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.waitForFunction(
    () =>
      document.querySelector<HTMLElement>(".scroll-progress")?.style.transform,
  );

  const timeline = page.locator(".education-timeline");
  const masters = timeline.locator(".education-entry").first();
  const degrees = await timeline.evaluate((element) => {
    const { left, right } = element.getBoundingClientRect();
    const [masters, bachelors] = element.querySelectorAll(".education-entry");
    return {
      center: (left + right) / 2,
      masters: masters.getBoundingClientRect().toJSON(),
      bachelors: bachelors.getBoundingClientRect().toJSON(),
    };
  });
  expect(degrees.masters.right).toBeLessThan(degrees.center);
  expect(degrees.bachelors.left).toBeGreaterThan(degrees.center);
  expect(degrees.bachelors.top - degrees.masters.bottom).toBeLessThan(20);

  const stop = degrees.masters.top - 100;
  for (const exit of [0, degrees.bachelors.bottom + 100, 0]) {
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      exit,
    );
    await page.waitForFunction(
      (top) => Math.abs(window.scrollY - top) < 2,
      exit,
    );
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      stop,
    );
    await page.waitForFunction(() => {
      const card = document.querySelector(".education-entry");
      return card && new DOMMatrix(getComputedStyle(card).transform).m41 < 0;
    });
    await expect(masters).toHaveCSS("transform", "none");
  }

  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/education");
  const mobile = await page
    .locator(".education-timeline")
    .evaluate((element) =>
      Array.from(element.querySelectorAll(".education-entry"), (card) =>
        card.getBoundingClientRect().toJSON(),
      ),
    );
  expect(mobile[0].left).toBe(mobile[1].left);
  expect(mobile[1].right).toBeLessThan(375);
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`the homepage and research index fit at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/", "/research"]) {
      await page.goto(path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  });
}

test("decorative assets load and route changes produce no page errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await expect(page.locator(".hero-dna")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".hero-dna")
        .evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.locator("#interests").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator(".scroll-progress")
        .evaluate(
          (element) => new DOMMatrix(getComputedStyle(element).transform).a,
        ),
    )
    .toBeGreaterThan(0);
  await expect(page.locator("#interests canvas")).toBeVisible();
  await expect
    .poll(() =>
      page.locator("#interests .lottie-fallback").getAttribute("class"),
    )
    .toContain("is-covered");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Research" })
    .click();
  await page.goBack();
  expect(errors).toEqual([]);
});

test("portfolio content and contact links are available before scripts run", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Kurcy Tua" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "View Research", exact: true }),
    ).toHaveAttribute("href", "/research");
    await expect(
      page.getByRole("link", { name: "kurcy52@student.sust.edu" }),
    ).toHaveAttribute("href", "mailto:kurcy52@student.sust.edu");
    await expect(page.locator("#interests .lottie-fallback")).toBeVisible();
  } finally {
    await context.close();
  }
});

test("homepage and contact have no detected WCAG A or AA violations", async ({
  page,
}) => {
  for (const path of ["/", "/contact"]) {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    for (const theme of ["dark", "light"]) {
      if (theme === "light")
        await page.getByRole("button", { name: "Toggle color theme" }).click();
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(result.violations).toEqual([]);
    }
    await page.getByRole("button", { name: "Toggle color theme" }).click();
  }
});
