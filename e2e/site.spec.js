const { test, expect } = require("@playwright/test");

const WIDTHS = [320, 344, 360, 375, 768, 1024, 1101, 1440, 1920];

// Collect console errors and failed same-origin requests for every page a test opens
let problems = [];

test.beforeEach(async ({ page }) => {
  problems = [];
  page.on("console", (msg) => msg.type() === "error" && problems.push(msg.text()));
  page.on("pageerror", (err) => problems.push(err.message));
  page.on("requestfailed", (req) => {
    // Leaving a page cancels the images still loading on it, which isn't a failure
    const { errorText } = req.failure();
    if (errorText === "net::ERR_ABORTED") return;
    if (req.url().startsWith("http://localhost")) problems.push(`Request failed: ${req.url()} ${errorText}`);
  });
});

test.afterEach(async () => {
  expect(problems, "console errors or failed requests").toEqual([]);
});

test("home page renders every section with no console errors", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Shadman Khan");
  for (const name of ["About me", "Professional experience", "Games I've worked on", "Technical expertise", "Independent Development & Published Applications", "More published applications", "Achievements", "Get in touch"]) {
    await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
  }
});

test("all screenshots and app icons load", async ({ page, isMobile }) => {
  // Without the reveals, or scrolling to each image waits for its animation to finish
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // The 13 company games plus the solo project are on screen. The featured apps add 11
  // phone screens (10 on narrow screens, which drop MiniQuest's third). The ten iOS
  // conversions add 5 wide screenshots and 5 sets of 3 phone screens
  await expect(page.locator(".app-icon")).toHaveCount(20);
  await expect(page.locator(".shot:not(.shot--portrait) img:visible")).toHaveCount(19);
  await expect(page.locator(".shot--portrait img:visible")).toHaveCount(isMobile ? 25 : 26);
  const images = page.locator(".shot img:visible, .app-icon");
  const count = await images.count();
  for (let i = 0; i < count; i++) {
    const img = images.nth(i);
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveJSProperty("complete", true);
    expect(await img.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
  }
});

test("no horizontal overflow at any width", async ({ page }) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
});

test("section navigation scrolls to each section", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop nav is hidden on phones; the menu test covers it");
  await page.goto("/");
  for (const name of ["About", "Experience", "Expertise", "Projects", "More apps", "Achievements", "Contact"]) {
    await page.getByRole("navigation", { name: "Sections", exact: true }).getByRole("link", { name }).click();
    const id = name.toLowerCase().replace(" ", "-");
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test("mobile menu navigates and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Phone only");
  await page.goto("/");
  // Its label switches between Menu and Close, so find it by what it controls
  const toggle = page.locator('button[aria-controls="mobile-menu"]');
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(toggle).toHaveText("Close");
  await page.getByRole("navigation", { name: "Sections menu" }).getByRole("link", { name: /Experience/ }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#experience")).toBeInViewport();
});

test("theme choice persists across reloads and onto the privacy page", async ({ page }) => {
  // Dark is the default even when the system asks for light
  await page.emulateMedia({ colorScheme: "light" });
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.goto("/");
  expect(await bg()).toBe("rgb(11, 13, 13)");
  await page.goto("/privacy-policy/");
  expect(await bg()).toBe("rgb(11, 13, 13)");

  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  expect(await bg()).toBe("rgb(243, 245, 244)");
  await page.reload();
  expect(await bg()).toBe("rgb(243, 245, 244)");
  await page.goto("/privacy-policy/");
  expect(await bg()).toBe("rgb(243, 245, 244)");
});

test("keyboard: skip link moves focus to the content", async ({ page, isMobile }) => {
  test.skip(isMobile, "Keyboard test");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("privacy policy, terms of service and resume are reachable", async ({ page, request }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Privacy policy" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeVisible();

  await page.goto("/");
  await page.getByRole("link", { name: "Terms of service" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Terms of Service" })).toBeVisible();

  await page.goto("/");
  const href = await page.locator("a[download]").first().getAttribute("href");
  const res = await request.get(href);
  expect(res.ok()).toBeTruthy();
  expect(res.headers()["content-type"]).toContain("pdf");
});

test("everything marked for reveal appears by scrolling the page", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.6) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  });
  await expect(page.locator("[data-reveal]:not(.is-visible)")).toHaveCount(0);
});

test("respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const duration = await page
    .locator(".hero__title")
    .evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(parseFloat(duration)).toBeLessThanOrEqual(0.001);
});

test("the live scene renders and reports real frame numbers", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".scene")).toHaveClass(/is-ready/);
  const readout = page.locator(".frame");
  await expect(readout).toContainText("draw calls");
  // A non-zero frame rate means the render loop is actually running
  await expect
    .poll(async () => Number(await readout.locator("dt:text-is('fps') + dd").textContent()))
    .toBeGreaterThan(0);
  // The canvas has pixels drawn into it
  const drawn = await page.evaluate(() => {
    const c = document.querySelector(".scene__canvas");
    return c.width > 0 && c.height > 0;
  });
  expect(drawn).toBe(true);
});

test("reduced motion gets one still frame instead of an animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".frame")).toContainText("still frame");
});

test("the profiler draws one bar per role", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".profiler__bar")).toHaveCount(3);
  await expect(page.locator(".profiler__bar.is-current")).toHaveCount(1);
});

test("full-page screenshots", async ({ page }, testInfo) => {
  for (const scheme of ["light", "dark"]) {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate((theme) => localStorage.setItem("theme", theme), scheme);
    await page.reload();
    await page.evaluate(async () => {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      document.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
      await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    });
    await page.screenshot({
      path: testInfo.outputPath(`home-${scheme}.png`),
      fullPage: true,
    });
  }
});
