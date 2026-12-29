import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { profile, projects } from "../src/content/portfolio";
import { themeKey } from "../src/lib/theme";

const routes = [
  ["/", "Home", "Creative Intelligence"],
  ["/about", "About", "About me"],
  ["/projects", "Projects", "Projects"],
  ["/projects/visionops", "Projects", "VisionOps — Project study"],
  ["/contact", "Contact", "Contact"],
] as const;

async function navigation(page: Page) {
  const menu = page.getByRole("button", { name: "Open navigation" });
  if (await menu.isVisible()) await menu.click();
  return page.getByRole("navigation", { name: /^(Main|Mobile) navigation$/ });
}

async function goTo(page: Page, name: string) {
  const nav = await navigation(page);
  await nav.getByRole("link", { name, exact: true }).click();
  await expect(page.locator("#mobile-navigation")).toBeHidden();
}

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
  await expect(page).toHaveURL("/#selected-projects");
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
  if (await toggle.isVisible()) await goTo(page, "Contact");
  else await page.getByRole("link", { name: "Let’s talk" }).click();
  await expect(page).toHaveURL("/contact");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  const email = page.getByRole("link", { name: "Email me" });
  await expect(email).toBeInViewport();
  await expect(email).toHaveAttribute("href", `mailto:${profile.email}`);
  await expect(page.locator(".contact-copy")).toHaveCSS("opacity", "1");
  await expect(page.locator(".contact-copy > p")).toContainText("AI. Have", {
    useInnerText: true,
  });
  await page.goto("/about");
  await expect(page.locator(".skills-intro")).toContainText("ideas. Grounded", {
    useInnerText: true,
  });
  await page.goto("/");
  const fontSize = (selector: string) =>
    page
      .locator(selector)
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(await fontSize(".project-description")).toBeGreaterThanOrEqual(14);
  expect(await fontSize(".scene-disclaimer")).toBeGreaterThanOrEqual(11);
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL("/#top");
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
  const [from, to] = width < 760 ? [width, 768] : [759, 760];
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

  for (const size of [
    320, 360, 390, 600, 601, 640, 759, 760, 761, 768, 800, 801, 820, 1024, 1440,
    1600, 1920,
  ]) {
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
  await expect(page).toHaveURL("/projects");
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
  if ((page.viewportSize()?.width ?? 1000) < 760) {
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
    await expect(page).toHaveURL("/contact");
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
      top: document.getElementById("selected-projects")!.offsetTop,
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
  await expect(page).toHaveURL("/projects");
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
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("link", { name: "Start a conversation" }).click();
  await expect(page).toHaveURL("/contact");
  await expectTheme(page, "sand");
  for (const [label, path] of [
    ["About", "/about"],
    ["Projects", "/projects"],
    ["Home", "/"],
  ] as const) {
    await goTo(page, label);
    await expect(page).toHaveURL(path);
    await expectTheme(page, "sand");
  }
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
  test(`WCAG audit of all pages, 404s and mobile menus in ${theme}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(
      ({ key, theme }) => localStorage.setItem(key, theme),
      { key: themeKey, theme },
    );
    for (const route of [
      ...routes.map(([path]) => path),
      "/missing",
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
      if (page.viewportSize()!.width < 760) {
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
  for (const path of ["/missing", "/projects/does-not-exist"]) {
    const response = await page.goto(path);
    await expect(page.locator("header [aria-current]")).toHaveCount(0);
    await expect(
      page.locator('meta[name="robots"][content*="noindex"]').first(),
    ).toBeAttached();
    await expect(page).toHaveTitle(/Page not found/);
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: /This pattern leads/ }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Back to home", exact: true }).click();
    await expect(page).toHaveURL("/");
  }
  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain("example.com");
  const sitemapText = await sitemap.text();
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  const site =
    base && URL.canParse(base) && /^https?:$/i.test(new URL(base).protocol)
      ? new URL(base)
      : null;
  const urls = Array.from(
    sitemapText.matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => m[1],
  );
  const paths = [
    "/",
    "/about",
    "/projects",
    "/contact",
    ...projects.map((p) => `/projects/${p.slug}`),
  ];
  expect(urls.sort()).toEqual(
    site ? paths.map((p) => new URL(p, site).href).sort() : [],
  );
  expect(await robots.text()).toContain("Allow: /");
  if (site)
    expect(await robots.text()).toContain(new URL("/sitemap.xml", site).href);
  else expect(await robots.text()).not.toContain("Sitemap:");
  const social = await request.get("/opengraph-image");
  expect(social.ok()).toBe(true);
  expect(social.headers()["content-type"]).toContain("image/png");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    expectedTitle,
  );
});

test("direct pages, active links, reload, headings, metadata and local return to top", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" || /hydration/i.test(m.text()))
      errors.push(m.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [path, label, title] of routes) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(
      path === "/"
        ? expectedTitle
        : `${title} — ${profile.fullName ?? profile.name}`,
    );
    await expect(page.locator("meta[name=description]")).toHaveAttribute(
      "content",
      /\S/,
    );
    const base = process.env.NEXT_PUBLIC_SITE_URL;
    const canonical = page.locator("link[rel=canonical]");
    if (
      base &&
      URL.canParse(base) &&
      /^https?:$/i.test(new URL(base).protocol)
    ) {
      await expect(canonical).toHaveAttribute("href", new URL(path, base).href);
    } else await expect(canonical).toHaveCount(0);
    await page.reload();
    await expect(page).toHaveURL(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    const nav = await navigation(page);
    await expect(nav.getByRole("link")).toHaveCount(4);
    await expect(nav.locator('[aria-current="page"]')).toHaveAccessibleName(
      label,
    );
    if (await page.locator("#mobile-navigation").isVisible())
      await page.keyboard.press("Escape");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(
      page.locator("a[href='#'],a[href*='example.com'],a[href^='/'][target]"),
    ).toHaveCount(0);
    await page.getByRole("link", { name: "Back to top" }).click();
    await expect(page).toHaveURL(path + "#top");
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  }
  expect(errors).toEqual([]);
});

const sectionQuery = "?via=cv&tag=data&tag=ai";

async function openForSectionNavigation(page: Page, url: string) {
  // Even Contact needs room to scroll. Verify hydration with a real interaction.
  await page.setViewportSize({
    width: page.viewportSize()!.width,
    height: 490,
  });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await themeButton(page).click();
  await expectTheme(page, "sand");
}

for (const [path] of routes) {
  test(`repeated Back to top scrolls on ${path}`, async ({ page }) => {
    const url = path + sectionQuery;
    await openForSectionNavigation(page, url);
    const link = page.getByRole("link", { name: "Back to top" });
    const initial = await page.evaluate(() => ({
      history: history.length,
      document: performance.timeOrigin,
    }));

    for (let i = 0; i < 3; i++) {
      await page.evaluate(() =>
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "instant",
        }),
      );
      await expect(link).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
      await expect(page).toHaveURL(i === 0 ? url : url + "#top");
      await link.click({ scroll: "none" });
      await expect(page).toHaveURL(url + "#top");
      await expect(page.locator("#top")).toBeFocused();
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      expect(await page.evaluate(() => history.length)).toBe(
        initial.history + 1,
      );
      expect(await page.evaluate(() => performance.timeOrigin)).toBe(
        initial.document,
      );
    }

    // The shared SVG starts out pointing right. Its shaft must point straight up.
    await expect(link.locator("svg")).toHaveCSS(
      "transform",
      "matrix(0, -1, 1, 0, 0, 0)",
    );
  });
}

test("repeated keyboard return from a direct #top keeps the tab order with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const url = "/" + sectionQuery + "#top";
  await openForSectionNavigation(page, url);
  const entries = await page.evaluate(() => history.length);
  const link = page.getByRole("link", { name: "Back to top" });
  for (let i = 0; i < 2; i++) {
    await page.locator(".footer-signature").focus();
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport();
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);
    await page.keyboard.press("Enter");
    await expect(page.locator("#top")).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(page).toHaveURL(url);
    expect(await page.evaluate(() => history.length)).toBe(entries);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
  }
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

for (const [path, hash, names] of [
  ["/", "#selected-projects", ["View my work", "Scroll to explore"]],
  ["/about", "#skills", ["Explore my toolkit"]],
  ["/projects/visionops", "#architecture", ["Architecture"]],
  ["/projects/visionops", "#evidence", ["Evidence"]],
] as const) {
  test(`repeated section links return to ${hash} below the header`, async ({
    page,
  }) => {
    const url = path + sectionQuery;
    await openForSectionNavigation(page, url);
    const target = page.locator(hash);
    const entries = await page.evaluate(() => history.length);
    const distance = () =>
      target.evaluate((el) =>
        Math.abs(
          el.getBoundingClientRect().top -
            parseFloat(getComputedStyle(el).scrollMarginTop),
        ),
      );
    for (const name of names) {
      const link = page.getByRole("link", { name, exact: true });
      for (let i = 0; i < 2; i++) {
        // Move away first. Playwright must not scroll on behalf of the click.
        await link.evaluate((el) =>
          el.scrollIntoView({
            behavior: "instant",
            block: "center",
            inline: "center",
          }),
        );
        await expect(link).toBeInViewport({ ratio: 0.99 });
        expect(await distance()).toBeGreaterThan(1);
        if (i || name !== names[0]) await expect(page).toHaveURL(url + hash);
        await link.click({ scroll: "none" });
        await expect(page).toHaveURL(url + hash);
        await expect(target).toBeFocused();
        await expect.poll(distance).toBeLessThan(1);
        await expect(target.locator("h2")).toBeInViewport();
        expect((await target.boundingBox())!.y).toBeGreaterThan(
          (await page.getByRole("banner").boundingBox())!.height,
        );
        expect(await page.evaluate(() => history.length)).toBe(entries + 1);
      }
    }

    if (path === "/") {
      await page.getByRole("link", { name: "View projects" }).click();
      await expect(page).toHaveURL("/projects");
      await page.goBack();
      await expect(page).toHaveURL(url + hash);
      await expect(page.locator("#projects-heading")).toBeInViewport();
      await page.goForward();
      await expect(page).toHaveURL("/projects");
      await expect(
        page.getByRole("heading", { level: 1 }),
      ).toHaveAccessibleName("Projects.");
    }
  });
}

test("primary links and project round trip stay in this tab with Sand and working history", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await themeButton(page).click();
  for (const [name, path] of [
    ["About", "/about"],
    ["Contact", "/contact"],
    ["Home", "/"],
    ["Projects", "/projects"],
  ] as const) {
    await goTo(page, name);
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("main")).toBeFocused();
    await expectTheme(page, "sand");
  }
  await expect(page.getByRole("article")).toHaveCount(projects.length);
  await expect(page.locator(".project-visual-link")).toHaveAccessibleName(
    /Illustration · not project output/,
  );
  await page.getByRole("link", { name: "VisionOps", exact: true }).click();
  await expect(page).toHaveURL("/projects/visionops");
  await expectTheme(page, "sand");
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL("/projects");
  await page.goBack();
  await expect(page).toHaveURL("/projects/visionops");
  await page.goForward();
  await expect(page).toHaveURL("/projects");
  await expectTheme(page, "sand");
  await page.locator(".footer-signature").click();
  await expect(page).toHaveURL("/");
  await page.getByRole("link", { name: "Contact me", exact: true }).click();
  await expect(page).toHaveURL("/contact");
  await expect(page.locator("main a")).toHaveCount(1);
  await page.getByRole("link", { name: `L. ${profile.name} — home` }).click();
  await expect(page).toHaveURL("/");
  expect(context.pages()).toHaveLength(1);
});

test("selection, gallery and toolkit anchors stay visible on navigation and history", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Scroll to explore" }),
  ).toHaveAttribute("href", "#selected-projects");
  await page.getByRole("link", { name: "View my work" }).click();
  await expect(page.locator("#selected-projects")).toBeFocused();
  await expect(page.locator(".section-heading")).toHaveCSS("opacity", "1");
  await page.getByRole("link", { name: "View projects" }).click();
  await expect(page).toHaveURL("/projects");
  await page.goBack();
  await expect(page).toHaveURL("/#selected-projects");
  await expect(page.locator("#projects-heading")).toBeInViewport();
  await expect(page.locator(".section-heading")).toHaveCSS("opacity", "1");
  await page.getByRole("link", { name: "About me", exact: true }).click();
  await expect(page).toHaveURL("/about");
  await expect(
    page.getByText(profile.education.degree, { exact: false }).last(),
  ).toBeVisible();
  await page.getByRole("link", { name: "Explore my toolkit" }).click();
  await expect(page).toHaveURL("/about#skills");
  await expect(page.locator("#skills")).toBeFocused();
  await expect(page.locator("#skills-heading")).toBeInViewport();
  await expect(page.locator(".skills-intro")).toHaveCSS("opacity", "1");
  await expect(page.locator(".skills-grid")).toHaveCSS("opacity", "1");
  await page.reload();
  await expect(page.locator("#skills-heading")).toBeInViewport();
  await expect(
    (await navigation(page)).locator("[aria-current]"),
  ).toHaveAccessibleName("About");
});

test("bookmarks replace old home fragments without hijacking other pages or adding history", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [hash, path] of [
    ["home", "/"],
    ["about", "/about"],
    ["skills", "/about#skills"],
    ["projects", "/projects"],
    ["contact", "/contact"],
  ] as const) {
    await page.goto("/projects/visionops#architecture");
    await page.goto("/#" + hash, { waitUntil: "commit" });
    await expect(page).toHaveURL(path);
    await page.reload();
    await expect(page).toHaveURL(path);
    if (hash === "skills")
      await expect(page.locator("#skills-heading")).toBeInViewport();
    await page.goBack();
    await expect(page).toHaveURL("/projects/visionops#architecture");
    await page.goForward();
    await expect(page).toHaveURL(path);
  }
  await page.goto("/about#contact");
  await expect(page).toHaveURL("/about#contact");
  await page.goto("/");
  await themeButton(page).click();
  await page.evaluate(() => {
    location.hash = "skills";
  });
  await expect(page).toHaveURL("/about#skills");
  await expect(page.locator("#skills-heading")).toBeInViewport();
  await expectTheme(page, "sand");
});

for (const entry of ["initial", "hashchange"] as const) {
  test(`legacy bookmarks preserve the query and history on ${entry}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await themeButton(page).click();
    const query = "?origen=cv&tag=data&tag=ai&nombre=Data%20Science";
    for (const [hash, destination] of [
      ["home", `/${query}`],
      ["about", `/about${query}`],
      ["skills", `/about${query}#skills`],
      ["projects", `/projects${query}`],
      ["contact", `/contact${query}`],
    ]) {
      // After #home, opening #top is a same-document fragment edit. Back
      // must restore the Home content as well as its address.
      const previous =
        entry === "initial"
          ? "/projects/visionops#architecture"
          : `/${query}#top`;
      await page.goto(previous);
      await expect(page).toHaveURL(previous);
      if (entry === "initial") {
        await page.goto(`/${query}#${hash}`, { waitUntil: "commit" });
      } else {
        await page.evaluate((hash) => {
          location.hash = hash;
        }, hash);
      }
      await expect(page).toHaveURL(destination);
      await expectTheme(page, "sand");
      if (hash === "skills")
        await expect(page.locator("#skills-heading")).toBeInViewport();
      await page.goBack();
      await expect(page).toHaveURL(previous);
      if (entry === "hashchange")
        await expect(page.locator("#selected-projects")).toBeVisible();
      else await expect(page.locator("#architecture")).toBeVisible();
      await page.goForward();
      await expect(page).toHaveURL(destination);
      if (hash === "skills")
        await expect(page.locator("#skills-heading")).toBeInViewport();
      await page.reload();
      await expect(page).toHaveURL(destination);
      await expectTheme(page, "sand");
    }
  });
}

test("current and unknown fragments on Home stay intact", async ({ page }) => {
  await page.goto("/?origen=cv#main-content");
  await expect(page).toHaveURL("/?origen=cv#main-content");
  for (const hash of ["selected-projects", "top", "unknown"]) {
    await page.evaluate((hash) => {
      location.hash = hash;
    }, hash);
    await expect(page).toHaveURL(`/?origen=cv#${hash}`);
  }
});

test("compact bar keeps navigation fixed and transfers focus from the hidden action", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1600, height: 850 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const bar = page.getByRole("banner");
  const talk = page.getByRole("link", { name: "Let’s talk" });
  const coordinates = () =>
    page
      .locator(".desktop-nav a")
      .evaluateAll((links) => links.map((a) => a.getBoundingClientRect().left));
  const size = () => bar.evaluate((b) => b.getBoundingClientRect().height);
  const start = await coordinates();
  const x = (await themeButton(page).boundingBox())!.x;
  const scroll = async (y: number) =>
    page.evaluate(async (y) => {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    }, y);
  await expect.poll(size).toBe(87);
  await talk.focus();
  await scroll(150);
  await expect.poll(size).toBe(64);
  await expect(talk).toHaveCount(0);
  await expect(themeButton(page)).toBeFocused();
  expect((await themeButton(page).boundingBox())!.x).toBeGreaterThan(x);
  expect(await coordinates()).toEqual(start);
  expect(await page.evaluate(() => scrollY)).toBe(150);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "View my work" })).toBeFocused();
  for (const y of [100, 90, 98, 80]) {
    await scroll(y);
    await expect(bar).toHaveAttribute("data-compact", "true");
  }
  await scroll(0);
  await expect.poll(size).toBe(87);
  await expect(talk).toBeVisible();
  expect(await coordinates()).toEqual(start);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(bar).toHaveCSS("transition-duration", "0s");
  await scroll(150);
  await expect.poll(size).toBe(64);
});

test("mobile menu, small height, focus in both directions and responsive boundary", async ({
  page,
}) => {
  await page.goto("/about");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const button = page.locator("#menu-toggle");
  const menu = page.locator("#mobile-navigation");
  const bar = page.getByRole("banner");
  for (const width of [390, 600, 601, 759, 760, 761, 768, 820]) {
    await page.setViewportSize({ width, height: 280 });
    await page.evaluate(() => document.fonts.ready);
    if (width >= 760) {
      await expect(button).toBeHidden();
      await expect(menu).toBeHidden();
      await expect(
        page.getByRole("link", { name: "Let’s talk" }),
      ).toBeVisible();
      const last = await bar
        .getByRole("link", { name: "Contact", exact: true })
        .boundingBox();
      expect(
        (await themeButton(page).boundingBox())!.x - last!.x - last!.width,
      ).toBeGreaterThan(12);
      continue;
    }
    await expect(bar).toHaveCSS("height", "59px");
    await expect(page.getByRole("link", { name: "Let’s talk" })).toHaveCount(0);
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(menu.getByRole("link")).toHaveText([
      "01Home",
      "02About",
      "03Projects",
      "04Contact",
    ]);
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(button).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toBeFocused();
    for (const control of [
      button,
      themeButton(page),
      bar.locator(".wordmark"),
    ]) {
      await expect(control).toBeFocused();
      await expect(control).toHaveCSS("outline-style", "solid");
      const clearance = await control.evaluate((element) => {
        const style = getComputedStyle(element);
        const ring =
          parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth);
        const box = element.getBoundingClientRect();
        return (
          Math.min(
            box.top,
            element.closest("header")!.getBoundingClientRect().bottom -
              box.bottom,
          ) - ring
        );
      });
      expect(clearance).toBeGreaterThanOrEqual(0);
      await page.keyboard.press("Shift+Tab");
    }
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await button.press("Space");
    const last = menu.getByRole("link", { name: "Contact" });
    for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press("Tab");
    await expect(menu).toBeHidden();
    const toolkit = page.getByRole("link", { name: "Explore my toolkit" });
    await expect(toolkit).toBeFocused();
    await expect(toolkit).toBeInViewport({ ratio: 0.99 });
    expect((await toolkit.boundingBox())!.y).toBeGreaterThan(59);
    await expect(bar).toHaveCSS("height", "59px");
    await page.evaluate(() => window.scrollTo(0, 0));
    if (width === 759) await button.click();
  }
});

test("keyboard focus follows navigation across the responsive boundary", async ({
  page,
}) => {
  const resize = (width: number) =>
    page.setViewportSize({ width, height: 850 });
  await resize(759);
  await page.goto("/about");
  const menu = page.getByRole("button", { name: "Open navigation" });
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await themeButton(page).focus();
  await page.keyboard.press("Tab");
  await expect(menu).toBeFocused();
  await resize(760);
  await expect(nav.getByRole("link", { name: "About" })).toBeFocused();
  await resize(759);
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Close navigation" }),
  ).toBeFocused();
  await resize(820);
  await expect(nav.getByRole("link", { name: "About" })).toBeFocused();
  await resize(390);
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
  const projects = page.getByRole("link", { name: "Projects", exact: true });
  await expect(projects).toBeFocused();
  await resize(820);
  await expect(nav.getByRole("link", { name: "Projects" })).toBeFocused();
  await expect(projects).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "Contact" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(projects).toBeFocused();
  await themeButton(page).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Let’s talk" })).toBeFocused();
  await resize(390);
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("resizing preserves visible controls and never reclaims focus from content", async ({
  page,
}) => {
  await page.setViewportSize({ width: 759, height: 850 });
  await page.goto("/");
  const logo = page.getByRole("banner").getByRole("link", { name: /— home/ });
  const work = page.getByRole("link", { name: "View my work" });
  await logo.focus();
  await page.setViewportSize({ width: 760, height: 850 });
  await expect(logo).toBeFocused();
  await themeButton(page).focus();
  await page.setViewportSize({ width: 759, height: 850 });
  await expect(themeButton(page)).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(work).toBeFocused();
  for (const width of [760, 759]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(work).toBeFocused();
  }
});

test("all nine case study links expose the target below the sticky bar", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/visionops");
  const links = page
    .getByRole("navigation", { name: "Project sections" })
    .getByRole("link");
  await expect(links).toHaveCount(9);
  for (const link of await links.all()) {
    const href = await link.getAttribute("href");
    await link.click();
    await expect(page).toHaveURL("/projects/visionops" + href);
    const heading = page.locator(href + " h2");
    await expect(heading).toBeInViewport({ ratio: 0.99 });
    expect((await heading.boundingBox())!.y).toBeGreaterThan(
      (await page.getByRole("banner").boundingBox())!.height,
    );
  }
  await page.getByRole("link", { name: "Start a conversation" }).click();
  await expect(page).toHaveURL("/contact");
});
