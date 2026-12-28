import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { profile } from "../src/content/portfolio";
import { themeKey } from "../src/lib/theme";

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
  await expect(page.locator(".project-visual-link")).toHaveAccessibleName(
    "Read the VisionOps case study. COMPUTER VISION / CONCEPT STUDY Illustration · not project output FROM PIXELS TO UNDERSTANDING",
  );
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
    path: testInfo.outputPath(`home-${testInfo.project.name}.png`),
    fullPage: true,
    animations: "disabled",
    scale: "css",
  });
  await page.screenshot({
    path: testInfo.outputPath(`hero-${testInfo.project.name}.png`),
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
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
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
  const pause = page.getByRole("button", { name: "Pause motion", exact: true });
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
    page.getByRole("button", { name: "Resume motion", exact: true }),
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
    .getByRole("button", { name: "Resume motion", exact: true })
    .press("Enter");
  await expect(pause).toHaveAttribute("aria-pressed", "false");
  await expect
    .poll(() =>
      artwork.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL()),
    )
    .not.toBe(frozenFrame);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const artworkControl = page.getByRole("button", { name: "Static artwork" });
  await expect(artworkControl).toBeDisabled();
  await expect(artworkControl).toHaveAccessibleDescription(
    "Animation disabled by reduced motion preference",
  );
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

const themeButton = (page: Page) =>
  page.getByRole("button", { name: /^Switch to (Sand|Midnight)$/ });

async function expectTheme(page: Page, theme: "midnight" | "sand") {
  const midnight = theme === "midnight";
  const color = midnight ? "rgb(11, 16, 32)" : "rgb(247, 242, 236)";
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", theme);
  await expect(root).toHaveCSS("color-scheme", midnight ? "dark" : "light");
  await expect(page.locator("body")).toHaveCSS("background-color", color);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    "content",
    color,
  );
  await expect(themeButton(page)).toHaveAccessibleName(
    midnight ? "Switch to Sand" : "Switch to Midnight",
  );
  await expect(themeButton(page)).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => !!document.activeViewTransition)).toBe(
    false,
  );
}

test("first visit and keyboard theme change keep focus, page and scroll", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expectTheme(page, "midnight");
  await expect(page.locator("#mobile-navigation")).toBeHidden();
  const toggle = themeButton(page);
  for (
    let i = 0;
    i < 10 && !(await toggle.evaluate((el) => el === document.activeElement));
    i++
  ) {
    await page.keyboard.press("Tab");
  }
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveCSS("outline-style", "solid");
  const y = await page.evaluate(() => {
    window.scrollTo({
      top: document.getElementById("projects")!.offsetTop,
      behavior: "instant",
    });
    return window.scrollY;
  });
  expect(y).toBeGreaterThan(0);
  for (const [key, theme] of [
    ["Enter", "sand"],
    ["Space", "midnight"],
  ] as const) {
    await page.keyboard.press(key);
    await expectTheme(page, theme);
    await expect(toggle).toBeFocused();
    await expect(page).toHaveURL("/");
    expect(await page.evaluate(() => window.scrollY)).toBe(y);
  }
  await toggle.click();
  await expectTheme(page, "sand");
  expect(await page.evaluate(() => window.scrollY)).toBe(y);
});

test("saved theme survives reload, navigation and reopening a direct link without hydration errors", async ({
  page,
  context,
}) => {
  const errors: string[] = [];
  context.on("weberror", (error) => errors.push(error.error().message));
  context.on("console", (message) => {
    if (message.type() === "error" || /hydrat/i.test(message.text()))
      errors.push(message.text());
  });
  await page.goto("/");
  await expectTheme(page, "midnight");
  await themeButton(page).click();
  await expectTheme(page, "sand");
  await page.reload();
  await expectTheme(page, "sand");
  await page.getByRole("link", { name: "Explore the project" }).click();
  await expect(page).toHaveURL("/projects/visionops");
  await expectTheme(page, "sand");
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL("/#projects");
  await expectTheme(page, "sand");
  await page.close();
  const reopened = await context.newPage();
  await reopened.goto("/projects/visionops");
  await expectTheme(reopened, "sand");
  await themeButton(reopened).click();
  await expectTheme(reopened, "midnight");
  await reopened.reload();
  await expectTheme(reopened, "midnight");
  expect(errors).toEqual([]);
});

test("invalid saved theme falls back to Midnight and can be replaced", async ({
  page,
}) => {
  await page.addInitScript((key) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, "unknown");
  }, themeKey);
  await page.goto("/");
  await expectTheme(page, "midnight");
  await themeButton(page).click();
  await expectTheme(page, "sand");
  await page.reload();
  await expectTheme(page, "sand");
});

test("blocked storage still allows theme changes and client navigation", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage blocked", "SecurityError");
      },
    });
  });
  await page.goto("/");
  await expectTheme(page, "midnight");
  await themeButton(page).click();
  await expectTheme(page, "sand");
  await page.getByRole("link", { name: "Explore the project" }).click();
  await expect(page).toHaveURL("/projects/visionops");
  await expectTheme(page, "sand");
  await page.getByRole("link", { name: "Let’s talk" }).click();
  await expect(page).toHaveURL("/#contact");
  await expectTheme(page, "sand");
  await themeButton(page).click();
  await expectTheme(page, "midnight");
  expect(errors).toEqual([]);
});

test("both canvases recolor without moving or resuming paused artwork", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pause motion" }).click();
  const frame = () =>
    page
      .locator("canvas")
      .evaluateAll((canvases) =>
        canvases.map((canvas) => (canvas as HTMLCanvasElement).toDataURL()),
      );
  const before = await frame();
  await themeButton(page).click();
  await expectTheme(page, "sand");
  const after = await frame();
  expect(after[0]).not.toBe(before[0]);
  expect(after[1]).not.toBe(before[1]);
  await expect(
    page.getByRole("button", { name: "Resume motion" }),
  ).toHaveAttribute("aria-pressed", "true");
  await themeButton(page).click();
  await expectTheme(page, "midnight");
  expect(await frame()).toEqual(before);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const staticControl = page.getByRole("button", { name: "Static artwork" });
  await expect(staticControl).toBeDisabled();
  await expect(staticControl).not.toHaveAttribute("aria-pressed");
  await themeButton(page).click();
  await expect(themeButton(page).locator("svg").first()).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await expectTheme(page, "sand");
  expect(await frame()).toEqual(after);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(
    page.getByRole("button", { name: "Resume motion" }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(await frame()).toEqual(after);
});

test("the full focused project section link stays visible in both tab directions", async ({
  page,
}, testInfo) => {
  const { width, height } = page.viewportSize()!;
  if (width > 600) {
    await page.setViewportSize({
      width: testInfo.project.name === "tablet" ? 600 : 601,
      height,
    });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/visionops");
  await page.evaluate(() => document.fonts.ready);
  const links = page
    .getByRole("navigation", { name: "Project sections" })
    .getByRole("link");
  await expect(links).toHaveCount(9);
  const items = await links.all();
  await links.first().focus();
  for (const [key, order] of [
    ["Tab", items],
    ["Shift+Tab", [...items].reverse()],
  ] as const) {
    for (const link of order.slice(1)) {
      await page.keyboard.press(key);
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 0.99 });
    }
  }
});

async function audit(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const findings = results.violations.flatMap(({ id, nodes }) =>
    nodes.map(({ target, failureSummary }) => ({ id, target, failureSummary })),
  );
  expect(findings).toEqual([]);
}

for (const theme of ["midnight", "sand"] as const) {
  test(`WCAG audit of home, case study, 404 and mobile menus in ${theme}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(
      ({ key, theme }) => localStorage.setItem(key, theme),
      { key: themeKey, theme },
    );
    for (const route of [
      "/",
      "/projects/visionops",
      "/projects/does-not-exist",
    ]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await expectTheme(page, theme);
      await expect(page.locator(".wordmark")).toHaveAccessibleName(
        `L. ${profile.name} — home`,
      );
      await page.evaluate(() =>
        document
          .querySelectorAll("[data-reveal]")
          .forEach((el) => el.classList.add("is-visible")),
      );
      await audit(page);
      const menu = page.getByRole("button", { name: "Open navigation" });
      if (page.viewportSize()!.width <= 600) {
        await menu.tap();
        await expect(
          page.getByRole("navigation", { name: "Mobile navigation" }),
        ).toBeVisible();
        await audit(page);
        await themeButton(page).tap();
        await expectTheme(page, theme === "midnight" ? "sand" : "midnight");
        await expect(
          page.getByRole("navigation", { name: "Mobile navigation" }),
        ).toBeVisible();
        await page
          .getByRole("navigation", { name: "Mobile navigation" })
          .getByRole("link", { name: /Contact/ })
          .focus();
        await page.keyboard.press("Tab");
        await expect(menu).toBeVisible();
      }
    }
  });
}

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
