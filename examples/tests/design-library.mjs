import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = "test-results";
const url =
  (process.env.DESIGN_BASE_URL || "http://127.0.0.1:4185").replace(/\/$/, "") +
  "/design-library/index.html";
const browser = await chromium.launch(
  process.env.DESIGN_CHROME
    ? { executablePath: process.env.DESIGN_CHROME }
    : {},
);
const errors = [];
await mkdir(root, { recursive: true });

async function capture(page, filename) {
  for (const frame of page.frames().slice(1)) {
    await frame.locator("body").waitFor();
  }
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}/switchyard-${filename}.png` });
}

try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(url);
  assert.equal(await page.locator(".card:visible").count(), 8);
  await capture(page, "desktop");

  const search = page.getByRole("searchbox", { name: "Search components" });
  await page.keyboard.press("/");
  assert.equal(
    await search.evaluate((input) => input === document.activeElement),
    true,
  );
  await page.getByRole("button", { name: "Controls", exact: true }).click();
  assert.equal(await page.locator(".card:visible").count(), 3);
  await page.getByLabel("Input method").selectOption("Slide");
  assert.equal(
    await page.locator(".card:visible h2").innerText(),
    "Split view",
  );
  await search.fill("missing option");
  await page.getByRole("heading", { name: "No matching components" }).waitFor();
  await page.getByRole("button", { name: "Clear filters" }).click();
  assert.equal(await page.locator(".card:visible").count(), 8);
  assert.equal(
    await search.evaluate((input) => input === document.activeElement),
    true,
  );

  const demo = (name) => page.frameLocator(`iframe[title="${name} live demo"]`);
  const day = demo("Signal plot").getByRole("slider", { name: "Day of week" });
  await day.press("End");
  assert.match(await day.getAttribute("aria-valuetext"), /Sun, Nov 15, 85/);
  const release = demo("Release switch").getByRole("switch");
  await release.press("Space");
  assert.equal(await release.getAttribute("aria-checked"), "true");
  await demo("Release switch").getByText("Visible to everyone.").waitFor();
  const split = demo("Split view").getByRole("slider");
  await split.press("Home");
  assert.equal(await split.getAttribute("aria-valuetext"), "0 percent warm");

  const command = demo("Command finder");
  const query = command.getByRole("combobox");
  await query.fill("unknown");
  await command.getByText("No matching actions.").waitFor();
  await query.press("Escape");
  await query.fill("exp");
  await query.press("ArrowDown");
  assert.equal(await query.getAttribute("aria-activedescendant"), "action-0");
  await query.press("Enter");
  await command.getByText("Selected Export note.").waitFor();

  const priority = demo("Priority list");
  await priority.getByRole("button", { name: "Move Review up" }).press("Enter");
  await priority.getByText("Review moved to position 2.").waitFor();
  assert.match(
    await priority.getByRole("listitem").nth(1).innerText(),
    /Review/,
  );
  await priority
    .getByRole("listitem")
    .first()
    .locator(".grip")
    .dragTo(priority.getByRole("listitem").last());
  await priority.getByText("Outline moved to position 3.").waitFor();
  assert.match(
    await priority.getByRole("listitem").last().innerText(),
    /Outline/,
  );

  const notice = demo("Undo notice");
  await notice.getByRole("button", { name: "Archive" }).press("Enter");
  await notice.getByText("Field notes archived", { exact: true }).waitFor();
  await notice.getByRole("button", { name: "Undo" }).press("Enter");
  assert.equal(
    await notice
      .getByRole("button", { name: "Archive" })
      .evaluate((button) => button === document.activeElement),
    true,
  );

  const section = demo("Section reveal");
  await section
    .getByRole("button", { name: /Scroll to reveal/ })
    .press("Enter");
  assert.ok(
    await section
      .locator(".scroll")
      .evaluate((element) => element.scrollTop > 0),
  );
  await section.getByRole("button", { name: /Back to top/ }).press("Enter");
  assert.equal(
    await section.locator(".scroll").evaluate((element) => element.scrollTop),
    0,
  );
  const field = demo("Phase field");
  const phase = field.getByRole("slider", { name: /Phase/ });
  const image = field.locator("canvas");
  const initial = await image.evaluate((canvas) => canvas.toDataURL());
  await phase.press("End");
  assert.equal(await field.locator("output").innerText(), "100");
  const changed = await image.evaluate(
    (canvas) =>
      new Promise((done) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => done(canvas.toDataURL())),
        ),
      ),
  );
  assert.notEqual(changed, initial);

  const viewCode = page.getByRole("button", {
    name: "View source for Release switch",
  });
  await viewCode.click();
  const dialog = page.getByRole("dialog", { name: "Release switch" });
  await dialog.waitFor();
  await capture(page, "source");
  const expected = await dialog
    .getByRole("textbox", { name: "Standalone HTML source" })
    .inputValue();
  const downloadPromise = page.waitForEvent("download");
  await dialog.getByRole("link", { name: "Download HTML" }).click();
  const download = await downloadPromise;
  await download.saveAs(`${root}/switchyard-release.html`);
  assert.equal(
    await readFile(`${root}/switchyard-release.html`, "utf8"),
    expected,
  );
  await page.keyboard.press("Escape");
  assert.equal(await dialog.isVisible(), false);
  assert.equal(
    await viewCode.evaluate((button) => button === document.activeElement),
    true,
  );
  const standalone = await browser.newPage();
  await standalone.goto(
    pathToFileURL(`${process.cwd()}/${root}/switchyard-release.html`).href,
  );
  await standalone.getByRole("switch").click();
  await standalone.getByText("Visible to everyone.").waitFor();

  const phone = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  phone.on("pageerror", (error) => errors.push(error.message));
  await phone.goto(url);
  await phone.locator(".card").last().waitFor();
  await capture(phone, "mobile");
  for (const width of [320, 390, 600, 760]) {
    await phone.setViewportSize({ width, height: 844 });
    assert.equal(
      await phone.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
      `overflow at ${width}px`,
    );
  }
  await phone.getByRole("button", { name: "Motion", exact: true }).tap();
  assert.equal(await phone.locator(".card:visible").count(), 2);
  const phoneReveal = phone.frameLocator(
    'iframe[title="Section reveal live demo"]',
  );
  assert.equal(
    await phoneReveal
      .locator("#reveal")
      .evaluate((item) => getComputedStyle(item).transitionDuration),
    "0s",
  );
  assert.deepEqual(errors, []);
  console.log(
    "Switchyard: eight live demos, purpose and gesture filtering, empty recovery, standalone export, keyboard and touch, reduced motion, 320–1440 px.",
  );
} finally {
  await browser.close();
}
