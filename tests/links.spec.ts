import { answers, ask } from "../src/lib/knowledge";
import { test, expect } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Credentials, Resources } from "../src/components/Resources";
import { projects, certs } from "../src/data/portfolio";
import { external, certificate } from "../src/lib/links";

test("public resource buttons and validation", async ({ page }) => {
  for (const value of [
    "",
    "javascript:void(0)",
    "#",
    "//example.org",
    "data:text/plain,hello",
    "https://user:secret@example.org",
    "https://queueless-backend-4j0q.onrender.com",
    "https://..",
  ])
    expect(external(value)).toBeUndefined();
  expect(certificate("/certificates/../private.pdf")).toBeUndefined();
  expect(certificate("/certificates/test.png")).toBe("/certificates/test.png");
  const item = {
    ...certs[0],
    verify: "https://example.org/badge",
    file: "/certificates/test.pdf",
  };
  const project = {
    ...projects[1],
    links: {
      ...projects[1].links,
      github: "https://example.org/code",
      documentation: "https://example.org/doc",
      liveDemo: "https://example.org/demo",
      demoVideo: "https://example.org/video",
      externalPage: "https://example.org/page",
    },
  };
  await page.setContent(
    renderToStaticMarkup(createElement(Credentials, { item })) +
      renderToStaticMarkup(createElement(Resources, { project })),
  );
  await expect(
    page.locator('a[target="_blank"][rel="noopener noreferrer"]'),
  ).toHaveCount(7);
  await expect(page.getByText("Verify Credential")).toHaveAttribute(
    "href",
    item.verify,
  );
  await expect(page.getByText("View Certification")).toHaveAttribute(
    "href",
    item.file,
  );
  await page.setContent(
    renderToStaticMarkup(
      createElement(Credentials, {
        item: { ...item, file: "", verify: "javascript:void(0)" },
      }),
    ),
  );
  await expect(page.locator("a")).toHaveCount(0);
});
test("contrast for primary buttons and body in both themes", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  for (const mode of ["light", "dark"]) {
    for (const selector of ["body", "nav .primary", ".intro .primary"]) {
      const ratio = await page.locator(selector).evaluate((el) => {
        function luminance(color: string) {
          const [r, g, b] = color
            .match(/\d+/g)!
            .map((v) => Number(v) / 255)
            .map((c) =>
              c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
            );
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        }
        const style = getComputedStyle(el),
          a = luminance(style.color),
          b = luminance(style.backgroundColor);
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      });
      expect(ratio, mode + " " + selector).toBeGreaterThanOrEqual(4.5);
    }
    await page.getByLabel("Switch theme").click();
  }
});

test("profile links, real certificates and QueueLess destinations", async ({
  page,
}) => {
  await page.goto("/");
  for (const area of [".intro", "#contact", "footer"]) {
    for (const url of [
      "https://github.com/Anusha12-hub",
      "https://www.linkedin.com/in/posa-sai-anusha-2aaa73300/",
    ]) {
      await expect(
        page.locator(
          area +
            ' a[href="' +
            url +
            '"][target="_blank"][rel="noopener noreferrer"]',
        ),
      ).toBeVisible();
    }
  }
  await expect(page.locator(".credential")).toHaveCount(3);
  for (const card of await page.locator(".credential").all()) {
    const file = await card
      .getByText("View Certification")
      .getAttribute("href");
    await card.locator(".award").click();
    await expect(page.locator("dialog img")).toHaveAttribute("src", file!);
    await page
      .locator("dialog img")
      .evaluate((img) => (img as HTMLImageElement).decode());
    await page.keyboard.press("Escape");
  }
  await expect(page.locator(".campus .resource")).toHaveCount(0);
  for (const route of ["/projects/queueless", "/recruiter"]) {
    await page.goto(route);
    await expect(
      page.getByText("Live Demo", { exact: false }).first(),
    ).toHaveAttribute("href", "https://queue-less-pi-teal.vercel.app/");
    await expect(page.getByText("View Source Code").first()).toHaveAttribute(
      "href",
      "https://github.com/Anusha12-hub/QueueLess",
    );
  }
});

test("assistant and console resolve real destinations", () => {
  for (const [query, command, href] of [
    [
      "linkedin",
      "linkedin",
      "https://www.linkedin.com/in/posa-sai-anusha-2aaa73300/",
    ],
    ["github profile", "github", "https://github.com/Anusha12-hub"],
    ["queueless live demo", "demo", "https://queue-less-pi-teal.vercel.app/"],
    ["queueless github", "source", "https://github.com/Anusha12-hub/QueueLess"],
    ["data foundations", "cis-df", "/certificates/cis-df.png"],
    ["csa", "csa", "/certificates/csa.png"],
    ["cad", "cad", "/certificates/cad.png"],
  ]) {
    expect(ask(query)[1]).toBe(href);
    expect(answers[command][1]).toBe(href);
  }
});
