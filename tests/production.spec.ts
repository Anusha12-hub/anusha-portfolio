import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { profile, projects } from "../src/data/portfolio";

test("resume preview and download serve identical original bytes", async ({
  page,
  request,
}) => {
  const bytes = readFileSync("public" + profile.resume);
  const response = await request.get(profile.resume);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).equals(bytes)).toBe(true);
  for (const path of ["/resume", "/recruiter"]) {
    await page.goto(path);
    const open = page.getByText("Open PDF", { exact: true });
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(open).toHaveAttribute("href", profile.resume);
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByText("Download Resume", { exact: true }).click(),
    ]);
    expect(readFileSync(await download.path()).equals(bytes)).toBe(true);
  }
});

test("contact rejects invalid input and falls back locally without sending", async ({
  request,
  baseURL,
}) => {
  const path = "/api/contact";
  const headers = { origin: baseURL! };
  expect((await request.post(path, { headers, data: {} })).status()).toBe(400);
  expect((await request.post(path, { data: {} })).status()).toBe(403);
  expect(
    (
      await request.post(path, {
        headers,
        data: { message: "a".repeat(20001) },
      })
    ).status(),
  ).toBe(413);
  expect(
    (
      await request.post(path, {
        headers,
        data: {
          name: "Test",
          email: "test@example.org",
          subject: "Portfolio",
          message: "Test local draft only",
        },
      })
    ).status(),
  ).toBe(503);
});

test("project nodes, staff access and internal links", async ({
  page,
  request,
}) => {
  const checked = new Set<string>();
  for (const path of [
    "/",
    "/resume",
    "/recruiter",
    ...projects.map((p) => "/projects/" + p.slug),
  ]) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("main h1")).toBeVisible();
    const project = projects.find((p) => path === "/projects/" + p.slug);
    if (project) {
      for (const [label, detail] of project.nodes) {
        await page
          .locator(".map")
          .getByText(label, {exact:true})
          .click();
        await expect(page.getByText(detail, { exact: true })).toBeVisible();
      }
      if (project.kind === "campus") {
        await page.getByRole("button", { name: "Staff" }).click();
        const review = page.getByRole("button", {
          name: "Review",
          exact: true,
        });
        await expect(review).toHaveCount(2);
        await review.first().click();
        await expect(review.first()).toBeDisabled();
      }
    }
    for (const a of await page
      .locator("a")
      .evaluateAll((nodes) =>
        nodes.map((n) => ({
          href: n.getAttribute("href"),
          target: n.target,
          rel: n.rel,
        })),
      )) {
      expect(a.href).toBeTruthy();
      const href = a.href!;
      if (href.startsWith("https://")) {
        expect(a.target).toBe("_blank");
        expect(a.rel).toContain("noopener");
        expect(a.rel).toContain("noreferrer");
      } else if (!href.startsWith("mailto:")) {
        const dest = new URL(href, page.url());
        if (!checked.has(dest.pathname)) {
          expect((await request.get(dest.pathname)).ok(), dest.pathname).toBe(
            true,
          );
          checked.add(dest.pathname);
        }
        if (dest.hash && dest.pathname === path)
          await expect(page.locator(dest.hash)).toHaveCount(1);
      }
    }
  }
});
