import { test, expect } from "@playwright/test";
test("responsive pages and assets", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  for (const route of [
    "/",
    "/projects/queueless",
    "/projects/lost-and-found",
    "/resume",
    "/recruiter",
  ]) {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    if (route === "/")
      await expect(page.locator("nav [aria-current]")).toHaveText("Home");
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          route + " " + width,
        )
        .toBeLessThanOrEqual(width);
      if (route === "/" && [375, 1440].includes(width))
        await page.screenshot({ path: "test-results/" + width + ".png" });
    }
    await page.evaluate(async () =>
      Promise.all(
        Array.from(document.images, (img) => {
          img.loading = "eager";
          return img.decode();
        }),
      ),
    );
  }
  expect(errors).toEqual([]);
});
test("navigation, assistant and contact", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main h1")).toBeVisible();
  await page.setViewportSize({ width: 375, height: 810 });
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await button("Menu").click();
  for (const a of await page.locator("nav .links a").all()) {
    const id = (await a.getAttribute("href"))!.split("#")[1];
    await expect(page.locator("#" + id)).toHaveCount(1);
  }
  await page.locator("nav .links").getByText("About").click();
  await expect(page).toHaveURL(/#about/);
  await button("Switch theme").click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await button("Switch theme").click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await button("Database").click();
  await expect(page.locator(".explain")).toBeVisible();
  for (const a of await page.locator(".award").all()) {
    await a.click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
  }
  await page.getByRole("searchbox").fill("java");
  await expect(page.locator(".project")).toHaveCount(1);
  await button("Languages").click();
  await expect(page.locator("details")).toHaveCount(1);
  await button("Ask Anusha").click();
  await page.getByText("What is her current CGPA?").click();
  await expect(page.locator(".chat")).toContainText("8.83");
  await button("Minimize").click();
  await button("Ask Anusha").click();
  await expect(page.locator(".chat")).toContainText("8.83");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+k");
  const cmd = page.getByLabel("Command");
  await cmd.fill("queu");
  await cmd.press("Tab");
  await expect(cmd).toHaveValue("queueless");
  await cmd.press("Enter");
  await expect(page.locator(".chat")).toContainText("Spring Boot");
  await cmd.press("ArrowUp");
  await expect(cmd).toHaveValue("queueless");
  for (const c of [
    "help",
    "whoami",
    "about",
    "skills",
    "certifications",
    "servicenow",
    "java",
    "projects",
    "lostfound",
    "education",
    "experience",
    "leadership",
    "contact",
    "resume",
    "github",
    "theme",
    "clear",
  ]) {
    await cmd.fill(c);
    await cmd.press("Enter");
    await expect(cmd).toHaveValue("");
  }
  await page.keyboard.press("Escape");
  await button("Send message").click();
  await expect(page.locator("[aria-invalid=true]")).toHaveCount(1);
  for (const [key, v] of Object.entries({
    name: "Test",
    email: "test@example.org",
    subject: "Test message",
    message: "Testing draft fallback",
  }))
    await page.locator("[name=" + key + "]").fill(v);
  await button("Send message").click();
  await expect(page.getByText("Open email draft")).toBeVisible();
});
test("simulations and printing", async ({ page }) => {
  await page.goto("/projects/queueless");
  await page.getByText("WebSockets", { exact: true }).click();
  await expect(page.getByText(/STOMP/)).toBeVisible();
  await page.getByText("Join virtual queue").click();
  await page.getByText("Next customer").click();
  await expect(page.locator(".ticket")).toContainText("Position 3");
  await page.getByText("Reset simulation").click();
  await expect(page.locator(".ticket")).toContainText("Join");
  await page.goto("/projects/lost-and-found");
  await page.getByText("Administrator", { exact: true }).click();
  await page.getByText("Resolve", { exact: true }).first().click();
  await expect(page.getByText(/notebook.*Resolved/)).toBeVisible();
  await page.getByText("Student", { exact: true }).click();
  await expect(page.getByText("Resolve", { exact: true })).toHaveCount(0);
  await page.goto("/recruiter");
  await page.getByText("View Resume").click();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.getByText(/InternPe/)).toBeVisible();
});
test("metadata, routes and keyboard", async ({ page, request }) => {
  for (const path of [
    "/icon.svg",
    "/robots.txt",
    "/sitemap.xml",
    "/opengraph-image",
  ])
    expect((await request.get(path)).ok()).toBeTruthy();
  expect((await request.get("/missing")).status()).toBe(404);
  await page.goto("/");
  await expect(page.locator("main h1")).toBeVisible();
  for (const a of await page.locator("nav .links a").all()) {
    await a.click();
    await expect(page).toHaveURL(
      new RegExp((await a.getAttribute("href"))! + "$"),
    );
  }
  await page.locator(".award").first().focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("dialog button").first()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.locator("dialog a").filter({ hasText: "View Certification" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("dialog button").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator(".award").first()).toBeFocused();
});

test("palette persistence and public links", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(250, 248, 245)",
  );
  const link = page
    .locator(".project.queue .resource")
    .filter({ hasText: "View Source Code" });
  await expect(link).toHaveAttribute(
    "href",
    "https://github.com/Anusha12-hub/QueueLess",
  );
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  await page.getByLabel("Switch theme").click();
  await page.reload();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(36, 29, 48)",
  );
  await expect(page.locator("main h1")).toBeVisible();
  await page.screenshot({ path: "test-results/plum.png" });
  await page.locator(".project.campus a").first().click();
  await expect(page).toHaveURL(/lost-and-found/);
  await expect(page.getByText("Administrator", { exact: true })).toBeVisible();
});
