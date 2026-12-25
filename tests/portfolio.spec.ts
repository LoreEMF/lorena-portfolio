import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { profile } from "../src/content/portfolio";

const expectedTitle = `${profile.fullName ?? profile.name} — Creative Intelligence`;

test("home, section navigation and honest content", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page).toHaveTitle(expectedTitle);
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Turning data into meaningful impact.",
  );
  await expect(page.locator("canvas")).toHaveCount(2);
  await expect(page.locator(".project-card")).toHaveCount(1);
  await page.getByRole("link", { name: "View my work" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole("heading", { name: "Selected work." }),
  ).toBeInViewport();
  await expect(page.locator("a[href='#']")).toHaveCount(0);
  await expect(page.locator("a[href*='example.com']")).toHaveCount(0);
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasOverflow).toBe(false);
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const buttons = await page.locator(".hero .button-row").boundingBox();
  const bottom = await page.locator(".hero-bottom").boundingBox();
  expect(buttons).not.toBeNull();
  expect(bottom).not.toBeNull();
  expect(buttons!.y + buttons!.height).toBeLessThan(bottom!.y);
  if ((page.viewportSize()?.width ?? 1000) <= 600) {
    const artwork = await page.locator(".hero-art").boundingBox();
    expect(artwork!.y).toBeGreaterThan(buttons!.y + buttons!.height);
  }
  await page.evaluate(() =>
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => el.classList.add("is-visible")),
  );
  await page.screenshot({
    path: `test-results/home-${testInfo.project.name}.png`,
    fullPage: true,
    animations: "disabled",
    scale: "css",
  });
  await page.screenshot({
    path: `test-results/hero-${testInfo.project.name}.png`,
    scale: "css",
    animations: "disabled",
  });
  expect(errors).toEqual([]);
});

test("contact, readable copy and return to the full header", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const toggle = page.locator("#menu-toggle");
  if (await toggle.isVisible()) await toggle.click();
  await page.getByRole("link", { name: "Let’s talk" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  const email = page.getByRole("link", { name: "Email me" });
  await expect(email).toBeInViewport();
  await expect(email).toHaveAttribute("href", `mailto:${profile.email}`);
  await expect(page.locator(".contact-copy")).toHaveCSS("opacity", "1");
  await expect(page.locator(".contact-copy > p")).toContainText("AI. Have", {
    useInnerText: true,
  });
  await expect(page.locator(".skills-intro")).toContainText("ideas. Grounded", {
    useInnerText: true,
  });
  const fontSize = (selector: string) =>
    page
      .locator(selector)
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(await fontSize(".project-description")).toBeGreaterThanOrEqual(14);
  expect(await fontSize(".scene-disclaimer")).toBeGreaterThanOrEqual(11);
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#home$/);
  await expect(page.getByRole("banner")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#mobile-navigation")).toBeHidden();
});

test("mobile menu resets across breakpoints and artwork controls fit", async ({
  page,
}) => {
  const { width, height } = page.viewportSize()!;
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const toggle = page.locator("#menu-toggle");
  const menu = page.locator("#mobile-navigation");
  const [from, to] = width <= 600 ? [width, 768] : [600, 601];
  await page.setViewportSize({ width: from, height });
  await toggle.click();
  await expect(menu).toBeVisible();
  await page.setViewportSize({ width: to, height });
  await expect(page.locator(".desktop-nav")).toBeVisible();
  await expect(toggle).toBeHidden();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeHidden();
  await page.setViewportSize({ width: from, height });
  await expect(toggle).toBeVisible();
  await expect(menu).toBeHidden();

  for (const size of [320, 390, 600, 601, 640, 768, 800, 801, 1024, 1440]) {
    await page.setViewportSize({ width: size, height });
    const clipped = await page.evaluate(() => {
      const max = document.documentElement.clientWidth;
      return [
        ...document.querySelectorAll(
          ".art-label, .art-caption, .motion-toggle",
        ),
      ]
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return box.left < 0 || box.right > max;
        })
        .map((element) => element.className);
    });
    expect(clipped, `Artwork at ${size}px`).toEqual([]);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(size);
  }
});

test("real project route, future scope and missing evidence", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the project" }).click();
  await expect(page).toHaveURL(/\/projects\/visionops$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "VisionOps",
  );
  await expect(
    page.getByRole("heading", { name: "Planned · not implemented" }),
  ).toBeVisible();
  await expect(page.getByText("Real project video to be added.")).toBeVisible();
  await expect(page.locator(".status-panel-planned")).toContainText(
    "Multi-object tracking",
  );
  await expect(page.locator(".case-section")).toHaveCount(9);
  await page.getByRole("link", { name: "Architecture", exact: true }).click();
  await expect(page).toHaveURL(/#architecture$/);
  await expect(
    page.getByRole("heading", { name: "03 Technical architecture" }),
  ).toBeInViewport();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    ),
  ).toBe(false);
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  expect(errors).toEqual([]);
});

test("keyboard access, artwork controls and reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  const pause = page.getByRole("button", { name: "Pause artwork animation" });
  await pause.scrollIntoViewIfNeeded();
  const artwork = page.locator(".hero-art canvas");
  const liveFrame = await artwork.evaluate((canvas: HTMLCanvasElement) =>
    canvas.toDataURL(),
  );
  await expect
    .poll(() =>
      artwork.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL()),
    )
    .not.toBe(liveFrame);
  await pause.click();
  await expect(
    page.getByRole("button", { name: "Resume artwork animation" }),
  ).toHaveAttribute("aria-pressed", "true");
  const frozenFrame = await artwork.evaluate((canvas: HTMLCanvasElement) =>
    canvas.toDataURL(),
  );
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let count = 0;
        const tick = () => {
          if (++count >= 6) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
  expect(
    await artwork.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL()),
  ).toBe(frozenFrame);
  await page
    .getByRole("button", { name: "Resume artwork animation" })
    .press("Enter");
  await expect(pause).toHaveAttribute("aria-pressed", "false");
  await expect
    .poll(() =>
      artwork.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL()),
    )
    .not.toBe(frozenFrame);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(
    page.getByRole("button", {
      name: "Animation disabled by reduced motion preference",
    }),
  ).toBeDisabled();
  if ((page.viewportSize()?.width ?? 1000) <= 600) {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "Open navigation" }),
    ).toBeFocused();
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: /Contact/ })
      .click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeHidden();
  }
});

test("WCAG audit of home and case study", async ({ page }) => {
  for (const route of ["/", "/projects/visionops"]) {
    await page.goto(route);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.evaluate(() =>
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => el.classList.add("is-visible")),
    );
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map(({ id, nodes }) => ({
        id,
        elements: nodes.map(({ target }) => target),
      })),
    ).toEqual([]);
  }
});

test("404 and metadata endpoints", async ({ page, request }) => {
  const response = await page.goto("/projects/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /This pattern leads/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to home", exact: true }).click();
  await expect(page).toHaveURL("/");
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain("example.com");
  const social = await request.get("/opengraph-image");
  expect(social.ok()).toBe(true);
  expect(social.headers()["content-type"]).toContain("image/png");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    expectedTitle,
  );
});
